import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { config } from '../config.js';
import type { AuditRequest } from '../schemas/audit.schema.js';
import { assertPublicEgressHost } from '../security/egress-policy.js';
import { startPinnedEgressProxy } from '../security/egress-proxy.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../security/redaction.js';
import { AuditResultCollector } from './results.js';
import { discoverDomLinks, fetchRobotsAndSitemap } from './discover.js';
import { classifyPage } from './classify.js';
import { runUiResponsiveMediaChecks } from './checks/ui-responsive.js';
import { runFormsAndLinksChecks } from './checks/forms-links.js';
import { runSeoContentSecurityChecks } from './checks/seo-content-security.js';
import { runFunctionalAndPerfChecks } from './checks/functional-perf.js';

const VIEWPORT_MAP: Record<string, { width: number; height: number; label: string; isMobile: boolean }> = {
  'mobile-320': { width: 320, height: 640, label: '320×640', isMobile: true },
  'mobile-390': { width: 390, height: 844, label: '390×844', isMobile: true },
  mobile: { width: 390, height: 844, label: '390×844', isMobile: true },
  'tablet-768': { width: 768, height: 1024, label: '768×1024', isMobile: true },
  'tablet-1024': { width: 1024, height: 768, label: '1024×768', isMobile: false },
  'desktop-1366': { width: 1366, height: 768, label: '1366×768', isMobile: false },
  desktop: { width: 1366, height: 768, label: '1366×768', isMobile: false },
  'desktop-1920': { width: 1920, height: 1080, label: '1920×1080', isMobile: false }
};

export async function runBoundedAudit(req: AuditRequest, abortSignal: AbortSignal) {
  const startMs = Date.now();
  const startedAt = new Date(startMs).toISOString();
  const softDeadlineMs = Math.max(20_000, config.maxJobMs - 10_000);
  const isNearDeadline = () => abortSignal.aborted || Date.now() - startMs >= softDeadlineMs;

  const targetUrl = new URL(req.url);
  await assertPublicEgressHost(targetUrl.hostname);

  const maxPages =
    req.scope === 'quick'
      ? config.maxPagesQuick
      : req.scope === 'deep'
        ? config.maxPagesDeep
        : config.maxPagesStandard;

  const collector = new AuditResultCollector();
  const checkedLinksCache = new Map<string, number>();
  const seenTitles = new Map<string, string>();
  let detectedSiteType = 'Unknown';

  // Robots & Sitemap discovery
  const discoveryMeta = await fetchRobotsAndSitemap(targetUrl.origin, maxPages);
  if (req.checks.includes('seo')) {
    collector.addTestCase({
      category: 'SEO',
      url: `${targetUrl.origin}/robots.txt`,
      viewport: 'N/A',
      scenario: 'Check robots.txt & sitemap.xml availability',
      outcome: discoveryMeta.robotsFound || discoveryMeta.sitemapFound ? 'Passed' : 'Needs Manual Review',
      result: `robots.txt: ${discoveryMeta.robotsStatus || 'N/A'}, sitemap.xml: ${discoveryMeta.sitemapStatus || 'N/A'}`,
      findingIds: []
    });
  }

  const localProxy = config.externalEgressProxyUrl ? null : await startPinnedEgressProxy();
  const proxyServerUrl = config.externalEgressProxyUrl || localProxy!.proxyUrl;

  const browser = await chromium.launch({
    headless: true,
    proxy: { server: proxyServerUrl },
    args: [
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-background-networking',
      '--force-webrtc-ip-handling-policy=disable_non_proxied_udp'
    ]
  });

  const uniquePagesAttempted = new Set<string>();
  const uniquePagesLoaded = new Set<string>();
  let viewportRuns = 0;

  try {
    const queue: Array<{ url: string; source: 'seed' | 'nav' | 'sitemap' | 'content' }> = [
      { url: targetUrl.toString(), source: 'seed' }
    ];
    for (const smUrl of discoveryMeta.sitemapUrls) {
      if (queue.length >= maxPages) break;
      if (!queue.some(q => q.url === smUrl)) {
        queue.push({ url: smUrl, source: 'sitemap' });
      }
    }

    const visitedPerVp = new Set<string>();

    for (const vpKey of req.viewports) {
      if (isNearDeadline()) break;
      const vp = VIEWPORT_MAP[vpKey] || VIEWPORT_MAP['desktop-1366'];
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        serviceWorkers: 'block',
        acceptDownloads: false,
        ignoreHTTPSErrors: false
      });

      try {
        let reqCount = 0;
        let totalBytes = 0;
        const slowResources: string[] = [];
        const largeResources: string[] = [];
        const failedResources: string[] = [];
        const reqTimings = new Map<any, number>();

        await context.route('**/*', async route => {
          const r = route.request();
          const m = r.method();
          if (m !== 'GET' && m !== 'HEAD') return route.abort('blockedbyclient');
          if (r.resourceType() === 'websocket' || reqCount >= config.maxNetworkRequests) {
            return route.abort('blockedbyclient');
          }
          try {
            const dest = new URL(r.url());
            if (dest.protocol !== 'https:' && dest.protocol !== 'http:') {
              return route.abort('blockedbyclient');
            }
            if (r.isNavigationRequest() && dest.origin !== targetUrl.origin) {
              return route.abort('blockedbyclient');
            }
            await assertPublicEgressHost(dest.hostname);
            reqCount++;
            reqTimings.set(r, Date.now());
            return route.continue();
          } catch {
            return route.abort('blockedbyclient');
          }
        });

        context.on('response', async res => {
          try {
            const r = res.request();
            const start = reqTimings.get(r);
            const dur = start ? Date.now() - start : 0;
            const lenHeader = Number(res.headers()['content-length'] || 0);
            totalBytes += lenHeader;
            const pathShort = sanitizeText(new URL(res.url()).pathname, 50);
            if (dur > 1500) slowResources.push(`${pathShort} (${dur}ms)`);
            if (lenHeader > 300_000) largeResources.push(`${pathShort} (${Math.round(lenHeader / 1024)}KB)`);
            if (res.status() >= 400 && !r.isNavigationRequest() && failedResources.length < 5) {
              failedResources.push(`${res.status()} ${pathShort}`);
            }
          } catch {}
        });

        for (let i = 0; i < queue.length && i < maxPages; i++) {
          if (isNearDeadline()) break;
          const entry = queue[i];
          const visitKey = `${vp.label}:${entry.url}`;
          if (visitedPerVp.has(visitKey)) continue;
          visitedPerVp.add(visitKey);

          // Respect robots.txt Disallow for non-seed URLs
          if (entry.source !== 'seed') {
            const pathname = new URL(entry.url).pathname;
            if (discoveryMeta.disallowedPrefixes.some(p => pathname.startsWith(p))) {
              collector.pageCoverage.push({
                url: sanitizeEvidenceUrl(entry.url),
                source: entry.source,
                status: 'Blocked',
                httpStatus: 0,
                pageType: 'N/A',
                reason: 'Disallowed by robots.txt'
              });
              continue;
            }
          }

          uniquePagesAttempted.add(entry.url);
          viewportRuns++;

          const page = await context.newPage();
          const pageErrors: string[] = [];
          page.on('pageerror', err => {
            if (pageErrors.length < 10) pageErrors.push(sanitizeText(err.message, 220));
          });

          const pageReqStart = reqCount;
          const pageBytesStart = totalBytes;

          try {
            const resp = await page.goto(entry.url, {
              waitUntil: 'domcontentloaded',
              timeout: config.navTimeoutMs
            });
            await page.waitForTimeout(300);

            const finalParsed = new URL(page.url());
            if (finalParsed.origin !== targetUrl.origin) {
              throw new Error('Blocked cross-origin redirect');
            }
            await assertPublicEgressHost(finalParsed.hostname);

            const status = resp?.status() ?? 0;
            const respHeaders = resp?.headers() || {};

            if (status >= 400 || status === 0) {
              const isBlocked = status === 401 || status === 403 || status === 429;
              collector.pageCoverage.push({
                url: sanitizeEvidenceUrl(entry.url),
                source: entry.source,
                status: isBlocked ? 'Blocked' : 'Failed',
                httpStatus: status,
                pageType: 'N/A',
                reason: `HTTP ${status}`
              });
              collector.addTestCase({
                category: 'Navigation',
                url: sanitizeEvidenceUrl(entry.url),
                viewport: vp.label,
                scenario: 'Page load status',
                outcome: isBlocked ? 'Blocked' : 'Failed',
                result: `HTTP ${status}`,
                findingIds: []
              });
              continue;
            }

            uniquePagesLoaded.add(entry.url);
            const profile = await classifyPage(page);
            if (entry.source === 'seed') detectedSiteType = profile.pageType;

            if (vpKey === req.viewports[0]) {
              collector.pageCoverage.push({
                url: sanitizeEvidenceUrl(entry.url),
                source: entry.source,
                status: 'Tested',
                httpStatus: status,
                pageType: profile.pageType,
                reason: 'Loaded and audited'
              });
            }

            collector.addTestCase({
              category: 'Navigation',
              url: sanitizeEvidenceUrl(entry.url),
              viewport: vp.label,
              scenario: 'Page load status',
              outcome: 'Passed',
              result: `HTTP ${status} (${profile.pageType})`,
              findingIds: []
            });

            // Discover more internal pages on first viewport
            if (vpKey === req.viewports[0] && queue.length < maxPages) {
              const discovered = await discoverDomLinks(page, targetUrl.origin);
              for (const d of discovered) {
                if (queue.length >= maxPages) break;
                if (!queue.some(q => q.url === d.url)) {
                  queue.push(d);
                }
              }
            }

            // Run modular checks
            await runUiResponsiveMediaChecks(page, entry.url, vp.label, vp.isMobile, req.checks, collector);
            await runFormsAndLinksChecks(page, entry.url, vp.label, targetUrl.origin, req.checks, collector, checkedLinksCache);

            if (vpKey === req.viewports[0]) {
              await runSeoContentSecurityChecks(page, entry.url, vp.label, respHeaders, req.checks, collector, seenTitles);
            }

            await runFunctionalAndPerfChecks(
              page,
              entry.url,
              vp.label,
              vp.isMobile,
              profile,
              req.checks,
              reqCount - pageReqStart,
              totalBytes - pageBytesStart,
              slowResources,
              largeResources,
              collector
            );

            // Console JS Exceptions
            if (req.checks.includes('console')) {
              if (pageErrors.length > 0) {
                const bid = collector.addFinding(`console:pageerror:${pageErrors[0]}`, {
                  title: 'Uncaught JavaScript runtime exception',
                  module: 'Console',
                  severity: 'Medium',
                  priority: 'P2',
                  url: sanitizeEvidenceUrl(entry.url),
                  browserViewport: `Chromium ${vp.label}`,
                  preconditions: `Open ${sanitizeEvidenceUrl(entry.url)}`,
                  steps: [`Load ${sanitizeEvidenceUrl(entry.url)}`, 'Monitor pageerror events'],
                  expected: 'Zero uncaught JavaScript exceptions',
                  actual: pageErrors[0],
                  selector: 'window',
                  evidence: { kind: 'pageerror', value: pageErrors[0] },
                  suggestedFix: 'Fix the runtime JavaScript error and verify null/undefined guards.',
                  reproducibility: 'Confirmed',
                  testCaseIds: []
                });
                collector.addTestCase({
                  category: 'Console',
                  url: sanitizeEvidenceUrl(entry.url),
                  viewport: vp.label,
                  scenario: 'Uncaught JS exception check',
                  outcome: 'Failed',
                  result: pageErrors[0],
                  findingIds: [bid]
                });
              } else {
                collector.addTestCase({
                  category: 'Console',
                  url: sanitizeEvidenceUrl(entry.url),
                  viewport: vp.label,
                  scenario: 'Uncaught JS exception check',
                  outcome: 'Passed',
                  result: '0 pageerror events',
                  findingIds: []
                });
              }
            }

            // Network failed subresources
            if (req.checks.includes('network') && failedResources.length > 0) {
              collector.addObservation({
                category: 'Network',
                url: sanitizeEvidenceUrl(entry.url),
                observation: `Failed subresource HTTP response(s): ${failedResources.join(', ')}`,
                verificationNeeded: 'Check whether the failing asset URL is broken or intentionally blocked.',
                recommendation: 'Fix missing JS/CSS/image subresource URLs.'
              });
            }

            // Accessibility scan via @axe-core/playwright
            if (req.checks.includes('accessibility') && vpKey === req.viewports[0]) {
              if (Date.now() - startMs >= config.maxJobMs - 12_000) {
                collector.addSkipped({
                  category: 'Accessibility',
                  url: sanitizeEvidenceUrl(entry.url),
                  scenario: 'Axe accessibility rule scan',
                  outcome: 'Not Tested',
                  reason: 'Skipped due to job time budget'
                });
              } else {
                const axeResults = await new AxeBuilder({ page: page as any }).analyze();
                const serious = axeResults.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
                if (serious.length > 0) {
                  const top = serious[0];
                  const bid = collector.addFinding(`axe:${top.id}:${entry.url}`, {
                    title: sanitizeText(top.help, 140),
                    module: 'Accessibility',
                    severity: top.impact === 'critical' ? 'High' : 'Medium',
                    priority: top.impact === 'critical' ? 'P1' : 'P2',
                    url: sanitizeEvidenceUrl(entry.url),
                    browserViewport: `Chromium ${vp.label}`,
                    preconditions: `Open ${sanitizeEvidenceUrl(entry.url)}`,
                    steps: [`Run @axe-core/playwright on ${sanitizeEvidenceUrl(entry.url)}`],
                    expected: 'Zero critical/serious accessibility violations',
                    actual: `${top.nodes.length} element(s) failed rule "${top.id}"`,
                    selector: top.nodes[0]?.target?.join(' ') || '',
                    evidence: { kind: 'axe-rule', value: top.id, selector: top.nodes[0]?.target?.join(' ') || '' },
                    suggestedFix: sanitizeText(top.helpUrl, 200),
                    reproducibility: 'Confirmed',
                    testCaseIds: []
                  });
                  collector.addTestCase({
                    category: 'Accessibility',
                    url: sanitizeEvidenceUrl(entry.url),
                    viewport: vp.label,
                    scenario: 'Axe accessibility scan',
                    outcome: 'Failed',
                    result: `${serious.length} serious/critical rule(s) failed`,
                    findingIds: [bid]
                  });
                } else {
                  collector.addTestCase({
                    category: 'Accessibility',
                    url: sanitizeEvidenceUrl(entry.url),
                    viewport: vp.label,
                    scenario: 'Axe accessibility scan',
                    outcome: 'Passed',
                    result: '0 critical/serious violations',
                    findingIds: []
                  });
                }
              }
            }
          } finally {
            await page.close();
          }
        }
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    if (localProxy) await localProxy.close();
  }

  const hitSoftDeadline = isNearDeadline();
  const limitations = [
    `Bounded read-only scan (${req.scope}, max ${maxPages} pages); no login, OTP, or live form submission.`,
    'Chromium viewport simulation; not real iOS/Android hardware. Automated checks cannot replace full manual QA or WCAG certification.'
  ];
  if (hitSoftDeadline) {
    limitations.unshift('Audit reached time budget; returning partial results for completed checks.');
  }

  const summary = {
    passed: collector.testCases.filter(t => t.outcome === 'Passed').length,
    failed: collector.testCases.filter(t => t.outcome === 'Failed').length,
    partial: collector.testCases.filter(t => t.outcome === 'Partial').length,
    blocked: collector.testCases.filter(t => t.outcome === 'Blocked').length + collector.skippedTests.filter(s => s.outcome === 'Blocked').length,
    confirmed: collector.findings.length,
    observations: collector.observations.length
  };

  return {
    schemaVersion: '2.0',
    target: sanitizeEvidenceUrl(targetUrl.toString()),
    siteProfile: { detectedType: detectedSiteType },
    startedAt,
    completedAt: new Date().toISOString(),
    status: hitSoftDeadline ? 'partial' : 'completed',
    environment: {
      browser: 'Chromium',
      viewports: req.viewports.map(v => (VIEWPORT_MAP[v] ? VIEWPORT_MAP[v].label : v)),
      mode: 'read-only'
    },
    coverage: {
      pagesAttempted: uniquePagesAttempted.size,
      pagesLoaded: uniquePagesLoaded.size,
      viewportRuns,
      maxPages
    },
    summary,
    findings: collector.findings,
    testCases: collector.testCases,
    observations: collector.observations,
    pageCoverage: collector.pageCoverage,
    performanceMetrics: collector.performanceMetrics,
    skippedTests: collector.skippedTests,
    limitations
  };
}
