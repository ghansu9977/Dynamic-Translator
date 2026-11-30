import fs from 'node:fs';

const dirs = ['.', 'tools', 'guides', 'website-templates'];
let fixed = 0;

for (const d of dirs) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.html') || f === 'legacy_react_index.html') continue;
    const p = d === '.' ? f : `${d}/${f}`;
    let h = fs.readFileSync(p, 'utf-8');
    const orig = h;
    h = h.replace(/href=(["'])([^"']*?)rozgar-photo-resizer\.html(["'])/g, 'href=$1$2govt-photo-resizer.html$3');
    h = h.replace(/href=(["'])([^"']*?)rozgar-age-calculator\.html(["'])/g, 'href=$1$2age-calculator.html$3');
    h = h.replace(/href=(["'])([^"']*?)rozgar-typing-test\.html(["'])/g, 'href=$1$2typing-test.html$3');
    if (h !== orig) {
      fs.writeFileSync(p, h);
      fixed++;
    }
  }
}
console.log('Fixed internal 301 links in files:', fixed);
