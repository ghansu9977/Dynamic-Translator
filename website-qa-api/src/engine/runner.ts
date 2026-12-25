import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { config } from '../config.js';
import type { AuditRequest } from '../schemas/audit.schema.js';
import { assertPublicEgressHost } from '../security/egress-policy.js';
import { startPinnedEgressProxy } from '../security/egress-proxy.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../security/redaction.js';

export interface Finding {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  category: string;
  title: string;
  url: string;
  steps: string[];
  expected: string;
  actual: string;
  evidence: Record<string, string>;
  suggestedFix: string;
  classification: 'confirmed';
  testCaseIds: string[];
}

export interface TestCase {
  id: string;
  category: string;
  url: string;
  scenario: string;
  outcome: 'Pass' | 'Fail' | 'Partial' | 'Blocked';
  result: string;
  findingIds: string[];
}

export interface Observation {
  id: string;
  category: string;
  url: string;
  observation: string;
  verificationNeeded: string;
  recommendation: string;
}

const SKIP_ROUTE_RE = /\/(login|signin|signup|logout|admin|cart|checkout|payment|delete|otp|account)\b/i;

export async function runBoundedAudit(req: AuditRequest, abortSignal: AbortSignal) {
  const startMs = Date.now();
  const startedAt = new Date(startMs).toISOString();
  const softDeadlineMs = Math.max(20_000, config.maxJobMs - 10_000);
  const isNearDeadline = () => abortSignal.aborted || (Date.now() - startMs) >= softDeadlineMs;
  const targetUrl = new URL(req.url);
  await assertPublicEgressHost(targetUrl.hostname);

  const maxPages = req.scope === 'quick' ? config.maxPagesQuick : config.maxPagesStandard;
  const findings: Finding[] = [];
  const testCases: TestCase[] = [];
  const observations: Observation[] = [];
  const dedupKeys = new Set<string>();

  let bugSeq = 1;
  let tcSeq = 1;
  let obsSeq = 1;

  function addFinding(key: string, f: Omit<Finding, 'id' | 'classification'>) {
    if (dedupKeys.has(key)) return null;
    dedupKeys.add(key);
    const id = `BUG-${String(bugSeq++).padStart(3, '0')}`;
    findings.push({ id, classification: 'confirmed', ...f });
    return id;
  }

  function addTc(tc: Omit<TestCase, 'id'>) {
    const id = `TC-${String(tcSeq++).padStart(3, '0')}`;
    testCases.push({ id, ...tc });
    return id;
  }

  function addObs(obs: Omit<Observation, 'id'>) {
    const id = `OBS-${String(obsSeq++).padStart(3, '0')}`;
    observations.push({ id, ...obs });
    return id;
  }

  // Use external Docker egress proxy if configured (network-isolated VPS), else start local pinned-IP proxy.
  const localProxy = config.externalEgressProxyUrl ? null : await startPinnedEgressProxy();
  const proxyServerUrl = config.externalEgressProxyUrl || localProxy!.proxyUrl;

  // Note: Run Chromium with default sandbox enabled (no --no-sandbox).
  // --disable-dev-shm-usage prevents /dev/shm crashes on 512 MB containers.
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
  let pagesAttempted = 0;
  let pagesLoaded = 0;

  const viewportMap = {
    desktop: { width: 1366, height: 768 },
    mobile: { width: 390, height: 844 }
  };

  try {
    const pagesToVisit: string[] = [targetUrl.toString()];
    const visited = new Set<string>();

    for (const vpName of req.viewports) {
      if (isNearDeadline()) break;
      const vp = viewportMap[vpName];
      const context = await browser.newContext({
        viewport: vp,
        serviceWorkers: 'block',
        acceptDownloads: false,
        ignoreHTTPSErrors: false
      });

      try {
        let reqCount = 0;
        await context.route('**/*', async route => {
          const r = route.request();
          const rType = r.resourceType();
          const m = r.method();
          if (m !== 'GET' && m !== 'HEAD') {
            return route.abort('blockedbyclient');
          }
          if (rType === 'websocket' || reqCount >= config.maxNetworkRequests) {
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
            return route.continue();
          } catch {
            return route.abort('blockedbyclient');
          }
        });

        for (let i = 0; i < pagesToVisit.length && i < maxPages; i++) {
          if (isNearDeadline()) break;
          const pageUrl = pagesToVisit[i];
          const visitKey = `${vpName}:${pageUrl}`;
          if (visited.has(visitKey)) continue;
          visited.add(visitKey);
          pagesAttempted++;

          const page = await context.newPage();
          const pageErrors: string[] = [];
          page.on('pageerror', err => {
            if (pageErrors.length < 10) pageErrors.push(sanitizeText(err.message, 220));
          });

          try {
            const resp = await page.goto(pageUrl, {
              waitUntil: 'domcontentloaded',
              timeout: config.navTimeoutMs
            });
            await page.waitForTimeout(300);
            // Verify final redirected URL is still same-origin and public
            const finalParsed = new URL(page.url());
            if (finalParsed.origin !== targetUrl.origin) {
              throw new Error('Blocked cross-origin redirect');
            }
            await assertPublicEgressHost(finalParsed.hostname);
            const status = resp?.status() ?? 0;

            if (status >= 400 || status === 0) {
              const isBlocked = status === 401 || status === 403 || status === 429;
              addTc({
                category: 'Navigation',
                url: sanitizeEvidenceUrl(pageUrl),
                scenario: `Load page (${vpName})`,
                outcome: isBlocked ? 'Blocked' : 'Fail',
                result: `HTTP ${status}`,
                findingIds: []
              });
              continue;
            }

            pagesLoaded++;
            addTc({
              category: 'Navigation',
              url: sanitizeEvidenceUrl(pageUrl),
              scenario: `Load page (${vpName})`,
              outcome: 'Pass',
              result: `HTTP ${status} rendered`,
              findingIds: []
            });

            // Discover safe same-origin nav links on desktop homepage
            if (vpName === req.viewports[0] && i === 0 && pagesToVisit.length < maxPages) {
              const links = await page.$$eval('nav a[href], header a[href]', els =>
                els.map(a => (a as HTMLAnchorElement).href).filter(Boolean)
              );
              for (const href of links) {
                if (pagesToVisit.length >= maxPages) break;
                try {
                  const u = new URL(href);
                  u.hash = '';
                  if (u.origin === targetUrl.origin && !SKIP_ROUTE_RE.test(u.pathname) && !pagesToVisit.includes(u.toString())) {
                    pagesToVisit.push(u.toString());
                  }
                } catch {}
              }
            }

            // Responsive overflow check
            if (req.checks.includes('responsive')) {
              const overflow = await page.evaluate(() => ({
                scrollW: document.documentElement.scrollWidth,
                innerW: window.innerWidth
              }));
              if (overflow.scrollW > overflow.innerW + 2) {
                const bid = addFinding(`responsive:${vpName}:${pageUrl}`, {
                  severity: vpName === 'mobile' ? 'High' : 'Medium',
                  priority: vpName === 'mobile' ? 'P1' : 'P2',
                  category: 'Responsive',
                  title: `Horizontal overflow detected on ${vpName} (${vp.width}×${vp.height})`,
                  url: sanitizeEvidenceUrl(pageUrl),
                  steps: [`Open ${sanitizeEvidenceUrl(pageUrl)} at ${vp.width}×${vp.height}`, 'Compare scrollWidth vs innerWidth'],
                  expected: `Document fits within ${vp.width}px width`,
                  actual: `scrollWidth ${overflow.scrollW}px > ${overflow.innerW}px`,
                  evidence: { kind: 'layout-overflow', value: `${overflow.scrollW}px > ${overflow.innerW}px` },
                  suggestedFix: 'Constrain wide tables/media with max-width: 100% and overflow-x: auto containers.',
                  testCaseIds: []
                });
                addTc({
                  category: 'Responsive',
                  url: sanitizeEvidenceUrl(pageUrl),
                  scenario: `${vpName} overflow check`,
                  outcome: 'Fail',
                  result: `${overflow.scrollW}px > ${overflow.innerW}px`,
                  findingIds: bid ? [bid] : []
                });
              } else {
                addTc({
                  category: 'Responsive',
                  url: sanitizeEvidenceUrl(pageUrl),
                  scenario: `${vpName} overflow check`,
                  outcome: 'Pass',
                  result: `No horizontal overflow (${overflow.scrollW}px)`,
                  findingIds: []
                });
              }
            }

            // Console JS errors
            if (req.checks.includes('console')) {
              if (pageErrors.length > 0) {
                const bid = addFinding(`console:${pageUrl}:${pageErrors[0]}`, {
                  severity: 'Medium',
                  priority: 'P2',
                  category: 'Console',
                  title: 'Uncaught JavaScript exception observed',
                  url: sanitizeEvidenceUrl(pageUrl),
                  steps: [`Load ${sanitizeEvidenceUrl(pageUrl)}`, 'Monitor browser pageerror events'],
                  expected: 'Zero uncaught runtime JavaScript exceptions',
                  actual: pageErrors[0],
                  evidence: { kind: 'pageerror', value: pageErrors[0] },
                  suggestedFix: 'Inspect the failing script and guard null/undefined references.',
                  testCaseIds: []
                });
                addTc({
                  category: 'Console',
                  url: sanitizeEvidenceUrl(pageUrl),
                  scenario: 'Uncaught JS exception check',
                  outcome: 'Fail',
                  result: pageErrors[0],
                  findingIds: bid ? [bid] : []
                });
              } else {
                addTc({
                  category: 'Console',
                  url: sanitizeEvidenceUrl(pageUrl),
                  scenario: 'Uncaught JS exception check',
                  outcome: 'Pass',
                  result: '0 pageerror events',
                  findingIds: []
                });
              }
            }

            // SEO metadata check (once per page)
            if (req.checks.includes('seo') && vpName === req.viewports[0]) {
              const seo = await page.evaluate(() => ({
                title: document.title.trim(),
                desc: document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '',
                h1Count: document.querySelectorAll('h1').length
              }));
              if (!seo.title || !seo.desc || seo.h1Count === 0) {
                addObs({
                  category: 'SEO',
                  url: sanitizeEvidenceUrl(pageUrl),
                  observation: `Missing SEO metadata (title: ${Boolean(seo.title)}, description: ${Boolean(seo.desc)}, h1Count: ${seo.h1Count}).`,
                  verificationNeeded: 'Confirm intended SEO metadata for this route.',
                  recommendation: 'Add a unique <title>, <meta name="description">, and single visible <h1>.'
                });
              }
            }

            // Accessibility scan via @axe-core/playwright (skip if <12s remains so partial report returns cleanly)
            if (req.checks.includes('accessibility') && vpName === req.viewports[0]) {
              if ((Date.now() - startMs) >= (config.maxJobMs - 12_000)) {
                addTc({
                  category: 'Accessibility',
                  url: sanitizeEvidenceUrl(pageUrl),
                  scenario: 'Axe accessibility rule scan',
                  outcome: 'Partial',
                  result: 'Skipped due to time budget; run Quick check for full Axe scan',
                  findingIds: []
                });
              } else {
                const axeResults = await new AxeBuilder({ page: page as any }).analyze();
                const serious = axeResults.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
                if (serious.length > 0) {
                  const top = serious[0];
                  const bid = addFinding(`axe:${top.id}:${pageUrl}`, {
                    severity: top.impact === 'critical' ? 'High' : 'Medium',
                    priority: top.impact === 'critical' ? 'P1' : 'P2',
                    category: 'Accessibility',
                    title: sanitizeText(top.help, 140),
                    url: sanitizeEvidenceUrl(pageUrl),
                    steps: [`Run axe-core scan on ${sanitizeEvidenceUrl(pageUrl)}`],
                    expected: 'Zero critical/serious accessibility violations',
                    actual: `${top.nodes.length} element(s) failed rule "${top.id}"`,
                    evidence: { kind: 'axe-rule', value: top.id, selector: top.nodes[0]?.target?.join(' ') || '' },
                    suggestedFix: sanitizeText(top.helpUrl, 200),
                    testCaseIds: []
                  });
                  addTc({
                    category: 'Accessibility',
                    url: sanitizeEvidenceUrl(pageUrl),
                    scenario: 'Axe accessibility rule scan',
                    outcome: 'Fail',
                    result: `${serious.length} serious/critical rule(s) failed`,
                    findingIds: bid ? [bid] : []
                  });
                } else {
                  addTc({
                    category: 'Accessibility',
                    url: sanitizeEvidenceUrl(pageUrl),
                    scenario: 'Axe accessibility rule scan',
                    outcome: 'Pass',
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

  const summary = {
    passed: testCases.filter(t => t.outcome === 'Pass').length,
    failed: testCases.filter(t => t.outcome === 'Fail').length,
    partial: testCases.filter(t => t.outcome === 'Partial').length,
    blocked: testCases.filter(t => t.outcome === 'Blocked').length,
    confirmed: findings.length,
    observations: observations.length
  };

  const hitSoftDeadline = isNearDeadline();
  const limitations = [
    `Bounded read-only scan (max ${maxPages} public pages); no login, OTP, or live form submission.`,
    'Chromium desktop/mobile viewport simulation; not real iOS/Android hardware.'
  ];
  if (hitSoftDeadline) {
    limitations.unshift('Audit reached time budget; returning partial results for completed checks.');
  }

  return {
    schemaVersion: '1.0',
    target: sanitizeEvidenceUrl(targetUrl.toString()),
    startedAt,
    completedAt: new Date().toISOString(),
    status: hitSoftDeadline ? 'partial' : 'completed',
    environment: {
      browser: 'Chromium',
      viewports: req.viewports.map(v => (v === 'desktop' ? '1366×768' : '390×844')),
      mode: 'read-only'
    },
    coverage: { pagesAttempted, pagesLoaded, maxPages },
    summary,
    findings,
    testCases,
    observations,
    limitations
  };
}
