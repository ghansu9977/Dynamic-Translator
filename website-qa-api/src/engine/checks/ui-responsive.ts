import type { Page } from 'playwright';
import type { AuditResultCollector } from '../results.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../../security/redaction.js';

export async function runUiResponsiveMediaChecks(
  page: Page,
  pageUrl: string,
  vpLabel: string,
  isMobile: boolean,
  checks: string[],
  collector: AuditResultCollector
) {
  const safeUrl = sanitizeEvidenceUrl(pageUrl);

  if (checks.includes('responsive') || checks.includes('ui')) {
    const layout = await page.evaluate((mobile) => {
      const scrollW = document.documentElement.scrollWidth;
      const innerW = window.innerWidth;
      let offendingSelector = '';
      if (scrollW > innerW + 2) {
        for (const el of Array.from(document.querySelectorAll('body *'))) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.right > innerW + 4) {
            const tag = el.tagName.toLowerCase();
            const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
            offendingSelector = el.id ? `#${el.id}` : cls ? `${tag}.${cls}` : tag;
            break;
          }
        }
      }

      // Check clipped visible text containers & tiny touch targets on mobile
      let clippedCount = 0;
      let smallTargets = 0;
      let firstSmallSel = '';
      for (const el of Array.from(document.querySelectorAll('a, button, input:not([type="hidden"]), select'))) {
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        if (r.width === 0 || r.height === 0 || style.display === 'none' || style.visibility === 'hidden') continue;
        if (mobile && (r.width < 32 || r.height < 32) && el.closest('main')) {
          smallTargets++;
          if (!firstSmallSel) {
            firstSmallSel = el.id ? `#${el.id}` : el.tagName.toLowerCase();
          }
        }
      }
      for (const el of Array.from(document.querySelectorAll('h1, h2, h3, p, button, a'))) {
        const s = getComputedStyle(el);
        if (s.overflowX === 'hidden' && el.scrollWidth > el.clientWidth + 6 && el.clientWidth > 20) {
          clippedCount++;
        }
      }

      return { scrollW, innerW, offendingSelector, clippedCount, smallTargets, firstSmallSel };
    }, isMobile);

    if (layout.scrollW > layout.innerW + 2) {
      const bid = collector.addFinding(`responsive:overflow:${vpLabel}:${safeUrl}`, {
        title: `Horizontal overflow detected at ${vpLabel}`,
        module: 'Responsive',
        severity: isMobile ? 'High' : 'Medium',
        priority: isMobile ? 'P1' : 'P2',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Open ${safeUrl} at viewport ${vpLabel}`,
        steps: [`Navigate to ${safeUrl}`, `Set viewport to ${vpLabel}`, 'Measure documentElement.scrollWidth vs window.innerWidth'],
        expected: `Page content fits within ${layout.innerW}px without horizontal scrolling`,
        actual: `scrollWidth measured ${layout.scrollW}px (${layout.scrollW - layout.innerW}px overflow)`,
        selector: layout.offendingSelector || 'document.documentElement',
        evidence: { kind: 'layout-overflow', value: `${layout.scrollW}px > ${layout.innerW}px`, selector: layout.offendingSelector },
        suggestedFix: 'Constrain wide containers/tables with max-width: 100%, box-sizing: border-box, and overflow-x: auto.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
      collector.addTestCase({
        category: 'Responsive',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Horizontal overflow check',
        outcome: 'Failed',
        result: `${layout.scrollW}px > ${layout.innerW}px`,
        findingIds: [bid]
      });
    } else {
      collector.addTestCase({
        category: 'Responsive',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Horizontal overflow check',
        outcome: 'Passed',
        result: `No horizontal overflow (${layout.scrollW}px <= ${layout.innerW}px)`,
        findingIds: []
      });
    }

    if (layout.clippedCount > 0) {
      collector.addObservation({
        category: 'UI',
        url: safeUrl,
        observation: `${layout.clippedCount} text/button element(s) have overflow-x: hidden with scrollWidth > clientWidth at ${vpLabel}.`,
        verificationNeeded: 'Check visually whether text is intentionally truncated with ellipsis or unintentionally clipped.',
        recommendation: 'Ensure buttons/headings wrap cleanly on narrow viewports.'
      });
    }

    if (isMobile && layout.smallTargets > 0) {
      collector.addObservation({
        category: 'Responsive',
        url: safeUrl,
        observation: `${layout.smallTargets} interactive element(s) inside <main> measured under 32×32px (e.g., ${layout.firstSmallSel}) at ${vpLabel}.`,
        verificationNeeded: 'Review mobile tap-target spacing and padding.',
        recommendation: 'Increase tap target padding to at least 44×44px for mobile usability.'
      });
    }
  }

  if (checks.includes('media') || checks.includes('ui')) {
    const media = await page.evaluate(() => {
      const brokenImgs: Array<{ src: string; sel: string }> = [];
      const missingAlt: string[] = [];
      const distorted: string[] = [];
      let totalVisibleImgs = 0;

      for (const img of Array.from(document.querySelectorAll('img'))) {
        const s = getComputedStyle(img);
        const r = img.getBoundingClientRect();
        if (s.display === 'none' || s.visibility === 'hidden') continue;
        if (r.width === 0 && r.height === 0 && !img.complete) continue;
        totalVisibleImgs++;

        const sel = img.id ? `#${img.id}` : img.alt ? `img[alt="${img.alt.slice(0, 25)}"]` : 'img';
        if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
          brokenImgs.push({ src: img.getAttribute('src') || '', sel });
        }
        if (!img.hasAttribute('alt')) {
          missingAlt.push(sel);
        }
        if (img.naturalWidth > 0 && img.naturalHeight > 0 && r.width > 20 && r.height > 20) {
          const natRatio = img.naturalWidth / img.naturalHeight;
          const renRatio = r.width / r.height;
          if (Math.abs(natRatio - renRatio) / natRatio > 0.35) {
            distorted.push(sel);
          }
        }
      }
      return { totalVisibleImgs, brokenImgs: brokenImgs.slice(0, 5), missingAlt: missingAlt.slice(0, 5), distorted: distorted.slice(0, 5) };
    });

    if (media.brokenImgs.length > 0) {
      const first = media.brokenImgs[0];
      const bid = collector.addFinding(`media:broken-img:${first.src}`, {
        title: 'Broken visible image (naturalWidth === 0)',
        module: 'Media',
        severity: 'Medium',
        priority: 'P2',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Load ${safeUrl}`,
        steps: [`Open ${safeUrl}`, `Inspect image ${first.sel}`],
        expected: 'Visible image loads with naturalWidth > 0',
        actual: `Image failed to load (${sanitizeText(first.src, 120)})`,
        selector: first.sel,
        evidence: { kind: 'broken-image', value: sanitizeText(first.src, 140), selector: first.sel },
        suggestedFix: 'Fix the image path/URL or restore the missing asset.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
      collector.addTestCase({
        category: 'Media',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Visible image load check',
        outcome: 'Failed',
        result: `${media.brokenImgs.length} broken image(s)`,
        findingIds: [bid]
      });
    } else if (media.totalVisibleImgs > 0) {
      collector.addTestCase({
        category: 'Media',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Visible image load check',
        outcome: 'Passed',
        result: `${media.totalVisibleImgs} visible image(s) loaded`,
        findingIds: []
      });
    }

    if (media.distorted.length > 0) {
      collector.addObservation({
        category: 'Media',
        url: safeUrl,
        observation: `Aspect ratio distortion (>35%) detected on ${media.distorted.join(', ')}.`,
        verificationNeeded: 'Verify image CSS uses object-fit: cover/contain or height: auto.',
        recommendation: 'Set height: auto or object-fit: cover to prevent stretched images.'
      });
    }
  }
}
