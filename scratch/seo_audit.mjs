import fs from 'node:fs';

const dirs = ['.', 'tools', 'guides', 'website-templates'];
const files = [];
for (const d of dirs) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (f.endsWith('.html') && f !== 'legacy_react_index.html') {
      files.push(d === '.' ? f : `${d}/${f}`);
    }
  }
}

const sitemap = fs.readFileSync('sitemap.xml', 'utf-8');
const sitemapLocs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
const missingInRepo = sitemapLocs.filter((loc) => {
  const rel = loc.replace('https://www.rozgartools.store/', '');
  const f = rel === '' ? 'index.html' : rel;
  return !fs.existsSync(f);
});

const issues = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf-8');
  const title = (html.match(/<title>(.*?)<\/title>/is)?.[1] || '').trim();
  const desc = (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/is)?.[1] || '').trim();
  const canon = (html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/is)?.[1] || '').trim();
  const robots = (html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/is)?.[1] || '').trim();
  const vp = /<meta[^>]*name=["']viewport["']/i.test(html);
  const expectedUrl = f === 'index.html' ? 'https://www.rozgartools.store/' : `https://www.rozgartools.store/${f}`;
  const inSitemap = sitemapLocs.includes(expectedUrl);
  const noindex = robots.toLowerCase().includes('noindex');
  const rowIssues = [];
  if (!title || title.length < 20 || title.length > 75) rowIssues.push(`title_len:${title.length}`);
  if (!desc || desc.length < 70 || desc.length > 170) rowIssues.push(`desc_len:${desc.length}`);
  if (!canon) rowIssues.push('missing_canonical');
  else if (canon !== expectedUrl) rowIssues.push(`canon_mismatch:${canon}`);
  if (!vp) rowIssues.push('missing_viewport');
  if (!noindex && !inSitemap) rowIssues.push('not_in_sitemap');
  if (noindex && inSitemap) rowIssues.push('noindex_in_sitemap');
  if (rowIssues.length) issues.push({ file: f, noindex, issues: rowIssues });
}

console.log('Total HTML files:', files.length);
console.log('Sitemap URLs:', sitemapLocs.length);
console.log('Sitemap URLs missing on disk:', missingInRepo);
console.log('Files with SEO issues:', issues.length);
console.log(JSON.stringify(issues, null, 2));
