import type { Page } from 'playwright';
import type { AuditResultCollector } from '../results.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../../security/redaction.js';

export async function runSeoContentSecurityChecks(
  page: Page,
  pageUrl: string,
  vpLabel: string,
  responseHeaders: Record<string, string>,
  checks: string[],
  collector: AuditResultCollector,
  seenTitles: Map<string, string>
) {
  const safeUrl = sanitizeEvidenceUrl(pageUrl);

  if (checks.includes('seo')) {
    const seo = await page.evaluate(() => {
      const title = document.title.trim();
      const desc = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() || '';
      const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content')?.trim() || '';
      const h1s = document.querySelectorAll('h1').length;
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim() || '';
      const lang = document.documentElement.getAttribute('lang')?.trim() || '';
      const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(s => s.textContent || '');
      return { title, desc, canonical, robots, h1s, ogTitle, lang, ldScripts };
    });

    if (!seo.title || !seo.desc || seo.h1s === 0) {
      collector.addObservation({
        category: 'SEO',
        url: safeUrl,
        observation: `Incomplete SEO metadata (title: ${Boolean(seo.title)}, description: ${Boolean(seo.desc)}, h1Count: ${seo.h1s}, canonical: ${Boolean(seo.canonical)}, og:title: ${Boolean(seo.ogTitle)}).`,
        verificationNeeded: 'Confirm intended SEO tags for this route.',
        recommendation: 'Include a unique <title>, <meta name="description">, canonical link, and one visible <h1>.'
      });
    } else {
      collector.addTestCase({
        category: 'SEO',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'SEO title, meta description & H1 check',
        outcome: 'Passed',
        result: `Title (${seo.title.length} chars), description (${seo.desc.length} chars), ${seo.h1s} H1`,
        findingIds: []
      });
    }

    if (seo.title) {
      const prevUrl = seenTitles.get(seo.title);
      if (prevUrl && prevUrl !== safeUrl) {
        collector.addObservation({
          category: 'SEO',
          url: safeUrl,
          observation: `Duplicate <title> "${sanitizeText(seo.title, 60)}" also used on ${prevUrl}.`,
          verificationNeeded: 'Ensure distinct pages have unique titles.',
          recommendation: 'Customize <title> per route to avoid keyword cannibalization.'
        });
      } else {
        seenTitles.set(seo.title, safeUrl);
      }
    }

    for (const rawLd of seo.ldScripts) {
      try {
        JSON.parse(rawLd);
      } catch (e: any) {
        collector.addFinding(`seo:invalid-jsonld:${safeUrl}`, {
          title: 'Invalid JSON-LD structured data syntax',
          module: 'SEO',
          severity: 'Low',
          priority: 'P3',
          url: safeUrl,
          browserViewport: `Chromium ${vpLabel}`,
          preconditions: `Open ${safeUrl}`,
          steps: ['Parse <script type="application/ld+json"> blocks'],
          expected: 'Valid JSON-LD syntax',
          actual: sanitizeText(e?.message || 'JSON parse error', 140),
          selector: 'script[type="application/ld+json"]',
          evidence: { kind: 'json-ld-error', value: sanitizeText(e?.message || 'Parse error', 140) },
          suggestedFix: 'Fix syntax error in JSON-LD script block.',
          reproducibility: 'Confirmed',
          testCaseIds: []
        });
      }
    }
  }

  if (checks.includes('content')) {
    const contentCheck = await page.evaluate(() => {
      const text = (document.body?.innerText || '').trim();
      const emptyBody = text.length < 40;
      const hasLorem = /lorem ipsum/i.test(text);
      const hasTemplate = /\{\{[^}]{1,40}\}\}/.test(text);
      const hasLiteralUndef = /\b(undefined|NaN)\b/.test(text);
      return { emptyBody, hasLorem, hasTemplate, hasLiteralUndef };
    });

    if (contentCheck.emptyBody) {
      collector.addFinding(`content:empty:${safeUrl}`, {
        title: 'Blank or near-empty visible page content',
        module: 'Content',
        severity: 'High',
        priority: 'P1',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Open ${safeUrl}`,
        steps: [`Navigate to ${safeUrl}`, 'Inspect visible document.body.innerText'],
        expected: 'Page renders meaningful visible content',
        actual: 'Visible text length is under 40 characters',
        selector: 'body',
        evidence: { kind: 'empty-content', value: 'innerText < 40 chars' },
        suggestedFix: 'Check for failed client-side rendering or missing page content.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
    } else if (contentCheck.hasLorem || contentCheck.hasTemplate || contentCheck.hasLiteralUndef) {
      collector.addObservation({
        category: 'Content',
        url: safeUrl,
        observation: `Potential placeholder/unrendered text detected (lorem: ${contentCheck.hasLorem}, template: ${contentCheck.hasTemplate}, undefined/NaN: ${contentCheck.hasLiteralUndef}).`,
        verificationNeeded: 'Verify visible UI text to confirm whether this is intentional documentation or an unrendered value.',
        recommendation: 'Remove placeholder copy and guard undefined/NaN bindings.'
      });
    }
  }

  if (checks.includes('security')) {
    const isHttps = pageUrl.startsWith('https://');
    const missingHeaders = ['x-content-type-options', 'x-frame-options', 'strict-transport-security'].filter(
      h => !responseHeaders[h]
    );
    const mixedContent = await page.evaluate(() => {
      if (location.protocol !== 'https:') return 0;
      return Array.from(document.querySelectorAll('img[src^="http://"], script[src^="http://"], link[href^="http://"]')).length;
    });

    if (!isHttps || mixedContent > 0) {
      collector.addFinding(`security:transport:${safeUrl}`, {
        title: !isHttps ? 'Page served over unencrypted HTTP' : 'Mixed-content HTTP subresources on HTTPS page',
        module: 'Security',
        severity: 'Medium',
        priority: 'P2',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Open ${safeUrl}`,
        steps: ['Inspect page protocol and subresource URLs'],
        expected: 'Page and all subresources load over HTTPS',
        actual: !isHttps ? 'Protocol is http://' : `${mixedContent} http:// subresource(s) found`,
        selector: 'document',
        evidence: { kind: 'transport', value: !isHttps ? 'http://' : `mixedContent=${mixedContent}` },
        suggestedFix: 'Serve all pages and assets over HTTPS.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
    }

    if (missingHeaders.length > 0) {
      collector.addObservation({
        category: 'Security',
        url: safeUrl,
        observation: `Security response header(s) not observed: ${missingHeaders.join(', ')}.`,
        verificationNeeded: 'Review CDN/reverse-proxy header configuration.',
        recommendation: 'Configure X-Content-Type-Options: nosniff, X-Frame-Options, and HSTS.'
      });
    }
  }
}
