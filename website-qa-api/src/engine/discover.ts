import type { Page } from 'playwright';
import { assertPublicEgressHost } from '../security/egress-policy.js';

const SKIP_ROUTE_RE = /\/(login|signin|signup|register|logout|signout|admin|wp-admin|cart|checkout|payment|billing|delete|remove|otp|account|profile|settings)\b/i;
const PAGINATION_LOOP_RE = /([?&](page|p|paged|offset|start)=\d+|\/page\/\d+\/?$|\/\d{4}\/\d{2}\/\d{2}\/?)/i;
const TRACKING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid', 'ref'];

export function normalizeUrl(raw: string, baseOrigin: string): { ok: true; url: string } | { ok: false; reason: string } {
  try {
    const u = new URL(raw, baseOrigin);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') {
      return { ok: false, reason: 'Non-HTTP protocol' };
    }
    if (u.origin !== baseOrigin) {
      return { ok: false, reason: 'External origin' };
    }
    u.hash = '';
    for (const tp of TRACKING_PARAMS) u.searchParams.delete(tp);
    if (/\.(pdf|zip|exe|dmg|apk|png|jpg|jpeg|webp|svg|gif|mp4|mp3|woff2?)$/i.test(u.pathname)) {
      return { ok: false, reason: 'Binary/media asset URL' };
    }
    if (SKIP_ROUTE_RE.test(u.pathname)) {
      return { ok: false, reason: 'Auth/mutation/admin route skipped for safety' };
    }
    if (PAGINATION_LOOP_RE.test(u.pathname + u.search)) {
      return { ok: false, reason: 'Pagination/calendar loop avoided' };
    }
    return { ok: true, url: u.toString() };
  } catch {
    return { ok: false, reason: 'Malformed URL' };
  }
}

export async function fetchRobotsAndSitemap(
  origin: string,
  maxSitemapUrls = 20
): Promise<{
  robotsFound: boolean;
  robotsStatus: number;
  disallowedPrefixes: string[];
  sitemapFound: boolean;
  sitemapStatus: number;
  sitemapUrls: string[];
}> {
  const disallowedPrefixes: string[] = [];
  let robotsFound = false;
  let robotsStatus = 0;
  let sitemapFound = false;
  let sitemapStatus = 0;
  const sitemapUrls: string[] = [];
  let advertisedSitemap = `${origin}/sitemap.xml`;

  try {
    const parsedOrigin = new URL(origin);
    await assertPublicEgressHost(parsedOrigin.hostname);

    const rRes = await fetch(`${origin}/robots.txt`, { signal: AbortSignal.timeout(4000), redirect: 'manual' });
    robotsStatus = rRes.status;
    if (rRes.ok) {
      robotsFound = true;
      const txt = await rRes.text();
      let inWildcard = false;
      for (const line of txt.split(/\r?\n/)) {
        const clean = line.split('#')[0].trim();
        if (/^user-agent:\s*\*/i.test(clean)) inWildcard = true;
        else if (/^user-agent:/i.test(clean)) inWildcard = false;
        else if (inWildcard && /^disallow:\s*/i.test(clean)) {
          const p = clean.replace(/^disallow:\s*/i, '').trim();
          if (p && p !== '/') disallowedPrefixes.push(p);
        } else if (/^sitemap:\s*/i.test(clean)) {
          const sm = clean.replace(/^sitemap:\s*/i, '').trim();
          try {
            const smUrl = new URL(sm);
            if (smUrl.origin === origin) advertisedSitemap = smUrl.toString();
          } catch {}
        }
      }
    }
  } catch {}

  try {
    const smRes = await fetch(advertisedSitemap, { signal: AbortSignal.timeout(4500), redirect: 'manual' });
    sitemapStatus = smRes.status;
    if (smRes.ok) {
      sitemapFound = true;
      const xml = await smRes.text();
      const locs = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(m => m[1].trim());
      for (const loc of locs) {
        if (sitemapUrls.length >= maxSitemapUrls) break;
        const norm = normalizeUrl(loc, origin);
        if (norm.ok && !sitemapUrls.includes(norm.url)) {
          sitemapUrls.push(norm.url);
        }
      }
    }
  } catch {}

  return { robotsFound, robotsStatus, disallowedPrefixes, sitemapFound, sitemapStatus, sitemapUrls };
}

export async function discoverDomLinks(
  page: Page,
  baseOrigin: string
): Promise<Array<{ url: string; source: 'nav' | 'content' }>> {
  const rawLinks = await page.evaluate(() => {
    const out: Array<{ href: string; isNav: boolean }> = [];
    for (const a of Array.from(document.querySelectorAll('a[href]'))) {
      const href = (a as HTMLAnchorElement).href;
      if (!href) continue;
      const isNav = Boolean(a.closest('nav, header, footer, aside, [role="navigation"]'));
      out.push({ href, isNav });
    }
    return out;
  });

  const seen = new Set<string>();
  const navFirst: Array<{ url: string; source: 'nav' | 'content' }> = [];
  const contentLinks: Array<{ url: string; source: 'nav' | 'content' }> = [];

  for (const item of rawLinks) {
    const norm = normalizeUrl(item.href, baseOrigin);
    if (!norm.ok || seen.has(norm.url)) continue;
    seen.add(norm.url);
    if (item.isNav) navFirst.push({ url: norm.url, source: 'nav' });
    else contentLinks.push({ url: norm.url, source: 'content' });
  }

  return [...navFirst, ...contentLinks];
}
