const fs = require('fs');
const path = require('path');

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/www\.rozgartools\.store\/(.*?)<\/loc>/g)].map(m => m[1] || 'index.html');

console.log(`Checking all ${locs.length} sitemap URLs for AdSense readiness...\n`);

let missingAds = [];
let missingFiles = [];
let noindexFound = [];
let canonicalIssues = [];
let brokenInternalLinks = [];

locs.forEach(loc => {
  const file = (loc === '' || loc === '/') ? 'index.html' : loc;
  if (!fs.existsSync(file)) {
    missingFiles.push(file);
    return;
  }
  const html = fs.readFileSync(file, 'utf8');
  
  // 1. AdSense code
  if (!html.includes('ca-pub-8683798796115175')) {
    missingAds.push(file);
  }

  // 2. Robots
  const rob = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  if (rob && rob[1].toLowerCase().includes('noindex')) {
    noindexFound.push(`${file} (${rob[1]})`);
  }

  // 3. Canonical
  const can = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  if (!can) {
    canonicalIssues.push(`${file} (MISSING CANONICAL)`);
  }

  // 4. Broken internal links
  const links = [...html.matchAll(/href=["']([^"']+)["']/g)].map(m => m[1]);
  const baseDir = path.dirname(file);
  links.forEach(l => {
    if (l.startsWith('http://') || l.startsWith('https://') || l.startsWith('#') || l.startsWith('mailto:') || l.startsWith('tel:') || l.startsWith('javascript:')) {
      return;
    }
    // Clean query/hash
    const cleanLink = l.split('?')[0].split('#')[0];
    if (!cleanLink) return;
    const resolvedPath = path.normalize(path.join(baseDir, cleanLink));
    if (!fs.existsSync(resolvedPath)) {
      brokenInternalLinks.push(`${file} -> ${l} (Resolved: ${resolvedPath})`);
    }
  });
});

console.log(`1. Files Existence: ${missingFiles.length === 0 ? '✅ All files exist' : '❌ Missing: ' + missingFiles.join(', ')}`);
console.log(`2. AdSense Script Tag: ${missingAds.length === 0 ? '✅ Present on all 44 URLs' : '❌ Missing on: ' + missingAds.join(', ')}`);
console.log(`3. Meta Robots Check: ${noindexFound.length === 0 ? '✅ All URLs allow indexing' : '❌ Noindex found on: ' + noindexFound.join(', ')}`);
console.log(`4. Canonical Tags: ${canonicalIssues.length === 0 ? '✅ All present' : '❌ Issues: ' + canonicalIssues.join(', ')}`);
console.log(`5. Internal Links: ${brokenInternalLinks.length === 0 ? '✅ No broken links' : '⚠️ Broken links found:\n   ' + brokenInternalLinks.slice(0, 10).join('\n   ')}`);

// 6. Check for placeholders
console.log('\n--- SCANNING FOR PLACEHOLDERS (Lorem ipsum, etc.) ---');
let placeholderFound = [];
locs.forEach(loc => {
  const file = (loc === '' || loc === '/') ? 'index.html' : loc;
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, 'utf8');
  if (/lorem ipsum/i.test(html)) {
    placeholderFound.push(file + ' (Lorem Ipsum)');
  }
});
console.log(`Placeholders: ${placeholderFound.length === 0 ? '✅ No dummy text' : '❌ Found: ' + placeholderFound.join(', ')}`);
