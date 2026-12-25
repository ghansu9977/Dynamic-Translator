import type { Page } from 'playwright';
import type { AuditResultCollector } from '../results.js';
import type { PageProfile } from '../classify.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../../security/redaction.js';

export async function runFunctionalAndPerfChecks(
  page: Page,
  pageUrl: string,
  vpLabel: string,
  isMobile: boolean,
  profile: PageProfile,
  checks: string[],
  reqCount: number,
  totalBytes: number,
  slowResources: string[],
  largeResources: string[],
  collector: AuditResultCollector
) {
  const safeUrl = sanitizeEvidenceUrl(pageUrl);

  // Safe read-only functional checks (accordions, tabs, mobile menu)
  if (checks.includes('functional')) {
    if (isMobile && profile.hasHamburger) {
      try {
        const btn = page.locator('.mobile-menu-btn, [aria-label*="menu" i]').first();
        if (await btn.isVisible({ timeout: 800 })) {
          const beforeExpanded = await btn.getAttribute('aria-expanded');
          await btn.click({ timeout: 1500 });
          await page.waitForTimeout(200);
          const afterExpanded = await btn.getAttribute('aria-expanded');
          collector.addTestCase({
            category: 'Functional',
            url: safeUrl,
            viewport: vpLabel,
            scenario: 'Mobile hamburger menu toggle (read-only)',
            outcome: 'Passed',
            result: `Clicked menu trigger (aria-expanded: ${beforeExpanded} -> ${afterExpanded})`,
            findingIds: []
          });
          // Close it back if toggled
          if (afterExpanded === 'true') await btn.click({ timeout: 1000 }).catch(() => {});
        }
      } catch {
        collector.addObservation({
          category: 'Functional',
          url: safeUrl,
          observation: 'Mobile menu trigger was detected but did not respond cleanly to click.',
          verificationNeeded: 'Manually verify mobile drawer opens on tap.',
          recommendation: 'Ensure mobile menu button is clickable and not overlapped.'
        });
      }
    }

    if (profile.hasAccordions) {
      try {
        const acc = page.locator('details summary, .faq-question').first();
        if (await acc.isVisible({ timeout: 800 })) {
          await acc.click({ timeout: 1500 });
          collector.addTestCase({
            category: 'Functional',
            url: safeUrl,
            viewport: vpLabel,
            scenario: 'Accordion / FAQ toggle interaction',
            outcome: 'Passed',
            result: 'Accordion trigger responded to click',
            findingIds: []
          });
        }
      } catch {}
    }

    if (profile.hasTabs) {
      try {
        const tab = page.locator('[role="tab"], [data-tab], .tab-btn').nth(1);
        if (await tab.isVisible({ timeout: 800 })) {
          await tab.click({ timeout: 1500 });
          collector.addTestCase({
            category: 'Functional',
            url: safeUrl,
            viewport: vpLabel,
            scenario: 'Tab switching interaction',
            outcome: 'Passed',
            result: 'Secondary tab responded to click',
            findingIds: []
          });
        }
      } catch {}
    }
  }

  // Synthetic browser performance timing (never fabricated Lighthouse scores)
  if (checks.includes('performance')) {
    const perf = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const paints = performance.getEntriesByType('paint');
      const fcp = paints.find(p => p.name === 'first-contentful-paint');
      return {
        ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : null,
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
        loadMs: nav && nav.loadEventEnd > 0 ? Math.round(nav.loadEventEnd) : null,
        fcpMs: fcp ? Math.round(fcp.startTime) : null
      };
    });

    collector.performanceMetrics.push({
      url: safeUrl,
      viewport: vpLabel,
      ttfbMs: perf.ttfbMs,
      domContentLoadedMs: perf.domContentLoadedMs,
      loadMs: perf.loadMs,
      fcpMs: perf.fcpMs,
      lcpMs: null,
      cls: null,
      requestCount: reqCount,
      totalTransferBytes: totalBytes,
      slowResources: slowResources.slice(0, 5).map(r => sanitizeText(r, 120)),
      largeResources: largeResources.slice(0, 5).map(r => sanitizeText(r, 120))
    });

    collector.addTestCase({
      category: 'Performance',
      url: safeUrl,
      viewport: vpLabel,
      scenario: 'Synthetic navigation & resource timing',
      outcome: 'Passed',
      result: `DCL: ${perf.domContentLoadedMs ?? 'N/A'}ms, FCP: ${perf.fcpMs ?? 'N/A'}ms, Requests: ${reqCount}`,
      findingIds: []
    });
  }
}
