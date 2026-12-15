const fs = require('fs');
const path = require('path');

const dirs = ['tools', 'guides', 'website-templates'];
let updated = 0;

for (const d of dirs) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.html')) continue;
    const p = path.join(d, f);
    let html = fs.readFileSync(p, 'utf8');
    if (html.includes('twitter:card')) continue;

    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    const title = (titleMatch ? titleMatch[1].trim() : 'RozgarTools').replace(/"/g, '&quot;');
    const desc = (descMatch ? descMatch[1].trim() : 'Free online tools and guides at RozgarTools.').replace(/"/g, '&quot;');

    const tags = `  <meta name="twitter:card" content="summary_large_image" />\n  <meta name="twitter:title" content="${title}" />\n  <meta name="twitter:description" content="${desc}" />\n  <meta name="twitter:image" content="https://www.rozgartools.store/assets/images/og-image.png" />\n</head>`;
    if (html.includes('</head>')) {
      html = html.replace('</head>', tags);
      fs.writeFileSync(p, html, 'utf8');
      updated++;
    }
  }
}
console.log('Updated files:', updated);
