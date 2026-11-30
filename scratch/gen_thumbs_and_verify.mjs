import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { TEMPLATE_REGISTRY, loadTemplateModule } from '../website-studio/registry/templates-registry.js';
import { compileWebsite } from '../website-studio/renderer/site-compiler.js';

const specs = [
  ['pharma-corp-01', '#1d4ed8', '#eff6ff', 'PHARMA CORPORATE'],
  ['hardware-pro-01', '#b45309', '#18181b', 'HARDWARE PRO'],
  ['electrical-hub-01', '#0369a1', '#f0f9ff', 'ELECTRICALS'],
  ['kirana-fresh-01', '#15803d', '#f0fdf4', 'KIRANA FRESH'],
  ['clothing-vogue-01', '#9f1239', '#fff1f2', 'FASHION BOUTIQUE'],
  ['electronics-tech-01', '#4338ca', '#0f172a', 'MOBILES & TECH'],
  ['jewellery-royal-01', '#92400e', '#fffbeb', 'FINE JEWELLERY'],
  ['restaurant-bistro-01', '#c2410c', '#1c1917', 'BISTRO & CAFE'],
  ['furniture-craft-01', '#57534e', '#fafaf9', 'WOODCRAFT LIVING']
];

for (const [id, c1, hero, label] of specs) {
  const dark = ['#18181b', '#0f172a', '#1c1917'].includes(hero);
  const txt = dark ? '#cbd5e1' : '#64748b';
  const h1 = dark ? '#ffffff' : '#0f172a';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
  <rect width="640" height="400" fill="#f8fafc"/>
  <rect width="640" height="22" fill="${c1}"/>
  <rect y="22" width="640" height="44" fill="#ffffff"/>
  <rect x="32" y="34" width="120" height="18" rx="4" fill="#0f172a"/>
  <rect x="528" y="32" width="80" height="22" rx="8" fill="${c1}"/>
  <rect x="32" y="82" width="576" height="126" rx="12" fill="${hero}" stroke="#e2e8f0"/>
  <rect x="56" y="106" width="150" height="14" rx="7" fill="${c1}"/>
  <rect x="56" y="132" width="280" height="18" rx="4" fill="${h1}"/>
  <rect x="56" y="162" width="110" height="26" rx="6" fill="${c1}"/>
  <text x="570" y="188" text-anchor="end" font-family="sans-serif" font-size="13" font-weight="700" fill="${txt}">${label}</text>
  <rect x="32" y="226" width="180" height="148" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="230" y="226" width="180" height="148" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="428" y="226" width="180" height="148" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="46" y="240" width="152" height="74" rx="6" fill="#f1f5f9"/>
  <rect x="244" y="240" width="152" height="74" rx="6" fill="#f1f5f9"/>
  <rect x="442" y="240" width="152" height="74" rx="6" fill="#f1f5f9"/>
</svg>`;
  fs.writeFileSync(path.join('website-studio/assets/thumbs', `${id}.svg`), svg);
}

// Verify all 10 templates load & compile all 6 pages
assert.equal(TEMPLATE_REGISTRY.length, 10);
for (const entry of TEMPLATE_REGISTRY) {
  const mod = await loadTemplateModule(entry.id);
  const res = compileWebsite(mod, {}, { mode: 'export' });
  assert.equal(Object.keys(res.pages).length, 6, `${entry.id} should compile 6 pages`);
  assert.ok(fs.existsSync(path.join('website-studio/assets/thumbs', `${entry.id}.svg`)), `Missing thumb for ${entry.id}`);
}
console.log('WS-09 VERIFIED: All 10 templates & thumbnails compiled 6 pages each!');
