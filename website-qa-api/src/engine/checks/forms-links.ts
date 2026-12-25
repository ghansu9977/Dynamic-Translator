import type { Page } from 'playwright';
import type { AuditResultCollector } from '../results.js';
import { sanitizeEvidenceUrl, sanitizeText } from '../../security/redaction.js';
import { assertPublicEgressHost } from '../../security/egress-policy.js';

export async function runFormsAndLinksChecks(
  page: Page,
  pageUrl: string,
  vpLabel: string,
  baseOrigin: string,
  checks: string[],
  collector: AuditResultCollector,
  checkedLinksCache: Map<string, number>
) {
  const safeUrl = sanitizeEvidenceUrl(pageUrl);

  if (checks.includes('forms')) {
    const formAudit = await page.evaluate(() => {
      const forms = document.querySelectorAll('form').length;
      const unlabeled: string[] = [];
      const dupIds: string[] = [];
      const idCounts = new Map<string, number>();

      for (const el of Array.from(document.querySelectorAll('[id]'))) {
        const id = el.id;
        idCounts.set(id, (idCounts.get(id) || 0) + 1);
      }
      for (const [id, count] of idCounts.entries()) {
        if (count > 1) dupIds.push(`#${id} (${count}x)`);
      }

      for (const inp of Array.from(document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), select, textarea'))) {
        const s = getComputedStyle(inp);
        if (s.display === 'none' || s.visibility === 'hidden') continue;
        const hasAria = inp.hasAttribute('aria-label') || inp.hasAttribute('aria-labelledby');
        const id = inp.id;
        const hasLabelFor = id ? Boolean(document.querySelector(`label[for="${CSS.escape(id)}"]`)) : false;
        const wrappedInLabel = Boolean(inp.closest('label'));
        if (!hasAria && !hasLabelFor && !wrappedInLabel) {
          unlabeled.push(id ? `#${id}` : inp.getAttribute('name') || inp.tagName.toLowerCase());
        }
      }
      return { forms, unlabeled: unlabeled.slice(0, 6), dupIds: dupIds.slice(0, 6) };
    });

    if (formAudit.unlabeled.length > 0) {
      const bid = collector.addFinding(`forms:unlabeled:${safeUrl}`, {
        title: `Form input(s) missing accessible <label> or aria-label`,
        module: 'Forms',
        severity: 'Medium',
        priority: 'P2',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Open ${safeUrl}`,
        steps: [`Inspect visible form controls on ${safeUrl}`],
        expected: 'Every visible input/select/textarea has an associated <label for="..."> or aria-label',
        actual: `${formAudit.unlabeled.length} unlabeled control(s): ${formAudit.unlabeled.join(', ')}`,
        selector: formAudit.unlabeled[0],
        evidence: { kind: 'dom-markup', value: formAudit.unlabeled.join(', ') },
        suggestedFix: 'Associate a <label for="id"> or add a descriptive aria-label to each control.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
      collector.addTestCase({
        category: 'Forms',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Form label & ID structure audit',
        outcome: 'Failed',
        result: `${formAudit.unlabeled.length} unlabeled input(s)`,
        findingIds: [bid]
      });
    } else if (formAudit.forms > 0) {
      collector.addTestCase({
        category: 'Forms',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Form label & ID structure audit',
        outcome: 'Passed',
        result: 'All visible form controls properly labeled',
        findingIds: []
      });
    } else {
      collector.addSkipped({
        category: 'Forms',
        url: safeUrl,
        scenario: 'Form label & ID structure audit',
        outcome: 'Not Applicable',
        reason: 'No <form> element present on this page'
      });
    }

    if (formAudit.dupIds.length > 0) {
      collector.addFinding(`dom:dup-ids:${safeUrl}`, {
        title: 'Duplicate HTML element IDs detected',
        module: 'Forms',
        severity: 'Low',
        priority: 'P3',
        url: safeUrl,
        browserViewport: `Chromium ${vpLabel}`,
        preconditions: `Open ${safeUrl}`,
        steps: [`Inspect DOM IDs on ${safeUrl}`],
        expected: 'All HTML id attributes on a page are unique',
        actual: `Duplicate IDs found: ${formAudit.dupIds.join(', ')}`,
        selector: formAudit.dupIds[0].split(' ')[0],
        evidence: { kind: 'duplicate-id', value: formAudit.dupIds.join(', ') },
        suggestedFix: 'Ensure every id attribute is unique within the document.',
        reproducibility: 'Confirmed',
        testCaseIds: []
      });
    }
  }

  if (checks.includes('links')) {
    const linkData = await page.evaluate(() => {
      const placeholderHrefs: string[] = [];
      const brokenAnchors: string[] = [];
      const sameOriginHrefs: string[] = [];

      for (const a of Array.from(document.querySelectorAll('a[href]'))) {
        const raw = a.getAttribute('href') || '';
        if (raw === '' || raw === '#' || /^javascript:/i.test(raw)) {
          placeholderHrefs.push(raw || '(empty)');
          continue;
        }
        if (raw.startsWith('#') && raw.length > 1) {
          const targetId = raw.slice(1);
          if (!document.getElementById(targetId) && !document.querySelector(`[name="${CSS.escape(targetId)}"]`)) {
            brokenAnchors.push(raw);
          }
          continue;
        }
        sameOriginHrefs.push((a as HTMLAnchorElement).href);
      }
      return {
        placeholderCount: placeholderHrefs.length,
        brokenAnchors: brokenAnchors.slice(0, 5),
        sameOriginHrefs: Array.from(new Set(sameOriginHrefs)).slice(0, 12)
      };
    });

    if (linkData.placeholderCount > 0) {
      collector.addObservation({
        category: 'Links',
        url: safeUrl,
        observation: `${linkData.placeholderCount} link(s) use empty, "#", or javascript: href values.`,
        verificationNeeded: 'Confirm whether these are JS-handled buttons that should use <button type="button"> instead of <a>.',
        recommendation: 'Replace non-navigating <a href="#"> elements with <button type="button">.'
      });
    }

    if (linkData.brokenAnchors.length > 0) {
      collector.addObservation({
        category: 'Links',
        url: safeUrl,
        observation: `In-page anchor link(s) target missing IDs: ${linkData.brokenAnchors.join(', ')}`,
        verificationNeeded: 'Verify whether target sections are rendered dynamically or missing.',
        recommendation: 'Ensure each #anchor href matches an existing element ID.'
      });
    }

    let brokenCount = 0;
    for (const href of linkData.sameOriginHrefs) {
      try {
        const u = new URL(href);
        if (u.origin !== baseOrigin) continue;
        u.hash = '';
        const cleanHref = u.toString();

        let status = checkedLinksCache.get(cleanHref);
        if (status === undefined) {
          await assertPublicEgressHost(u.hostname);
          const resp = await fetch(cleanHref, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(4000) });
          status = resp.status;
          if (status === 405) {
            const getResp = await fetch(cleanHref, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(4000) });
            status = getResp.status;
          }
          checkedLinksCache.set(cleanHref, status);
        }

        if (status === 404 || status === 410 || status >= 500) {
          brokenCount++;
          const bid = collector.addFinding(`links:http-${status}:${cleanHref}`, {
            title: `Broken internal link returns HTTP ${status}`,
            module: 'Links',
            severity: status >= 500 ? 'High' : 'Medium',
            priority: status >= 500 ? 'P1' : 'P2',
            url: safeUrl,
            browserViewport: `Chromium ${vpLabel}`,
            preconditions: `Open ${safeUrl}`,
            steps: [`Inspect link pointing to ${sanitizeEvidenceUrl(cleanHref)}`, 'Issue HEAD/GET request'],
            expected: 'Internal destination returns HTTP 200 (or valid 301/308 redirect)',
            actual: `Returned HTTP ${status}`,
            selector: `a[href*="${sanitizeText(u.pathname, 60)}"]`,
            evidence: { kind: 'http-status', value: String(status), targetUrl: sanitizeEvidenceUrl(cleanHref) },
            suggestedFix: 'Fix the broken URL or restore the missing destination route.',
            reproducibility: 'Confirmed',
            testCaseIds: []
          });
          collector.addTestCase({
            category: 'Links',
            url: safeUrl,
            viewport: vpLabel,
            scenario: `Verify internal link ${sanitizeText(u.pathname, 40)}`,
            outcome: 'Failed',
            result: `HTTP ${status}`,
            findingIds: [bid]
          });
        }
      } catch {}
    }

    if (brokenCount === 0 && linkData.sameOriginHrefs.length > 0) {
      collector.addTestCase({
        category: 'Links',
        url: safeUrl,
        viewport: vpLabel,
        scenario: 'Verify sampled internal links',
        outcome: 'Passed',
        result: `${linkData.sameOriginHrefs.length} sampled internal link(s) healthy`,
        findingIds: []
      });
    }
  }
}
