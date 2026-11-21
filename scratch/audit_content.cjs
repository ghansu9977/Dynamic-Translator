const fs = require('fs');
const path = require('path');

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>https:\/\/www\.rozgartools\.store\/(.*?)<\/loc>/g)].map(m => m[1] || 'index.html');

console.log('File | WordCount | H2 Count | Has AdSense | Meta Robots');
urls.forEach(u => {
  const filePath = (u === '' || u === '/') ? 'index.html' : u;
  if (!fs.existsSync(filePath)) {
    console.log(filePath + ' -> DOES NOT EXIST!');
    return;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  const clean = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
                    .replace(/<[^>]+>/g, ' ');
  const words = clean.split(/\s+/).filter(w => w.length > 0).length;
  const h2s = (html.match(/<h2/gi) || []).length;
  const hasAdSense = html.includes('ca-pub-8683798796115175');
  const robotsMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const robots = robotsMatch ? robotsMatch[1] : 'none';
  console.log(`${filePath.padEnd(52)} | Words: ${String(words).padStart(5)} | H2s: ${h2s} | AdSense: ${hasAdSense} | Robots: ${robots}`);
});
