const fs = require('fs');
const path = require('path');

function getStats(file) {
  if (!fs.existsSync(file)) return null;
  const content = fs.readFileSync(file, 'utf8');
  const textOnly = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = textOnly.split(/\s+/).filter(Boolean).length;
  const hasAds = content.includes('ca-pub-8683798796115175');
  const hasSchema = content.includes('application/ld+json');
  const robotsMatch = content.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const robots = robotsMatch ? robotsMatch[1] : 'index, follow';
  const headings = (content.match(/<h[1-4]/gi) || []).length;
  const faqs = (content.match(/class=["'][^"']*faq[^"']*["']/gi) || []).length;
  return { file, wordCount, hasAds, hasSchema, robots, headings, faqs };
}

console.log('=== GUIDES ===');
fs.readdirSync('guides').forEach(f => {
  if (f.endsWith('.html')) {
    const s = getStats('guides/' + f);
    console.log(f.padEnd(50), `Words: ${String(s.wordCount).padStart(5)} | Schema: ${s.hasSchema} | Headings: ${s.headings}`);
  }
});

console.log('\n=== INDEX & LEGAL PAGES ===');
['index.html', 'about-us.html', 'privacy-policy.html', 'terms.html', 'disclaimer.html', 'contact-us.html'].forEach(f => {
  const s = getStats(f);
  console.log(f.padEnd(30), `Words: ${String(s.wordCount).padStart(5)} | Ads: ${s.hasAds} | Schema: ${s.hasSchema}`);
});

console.log('\n=== TOOLS (Indexed in sitemap) ===');
const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const toolUrls = [...sitemap.matchAll(/<loc>https:\/\/www\.rozgartools\.store\/(tools\/[^<]+)<\/loc>/g)].map(m => m[1]);
toolUrls.forEach(t => {
  const s = getStats(t);
  if (s) {
    console.log(t.padEnd(45), `Words: ${String(s.wordCount).padStart(5)} | Headings: ${s.headings} | Schema: ${s.hasSchema}`);
  }
});
