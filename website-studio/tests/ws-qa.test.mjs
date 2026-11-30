import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { WEBSITE_CATEGORIES } from '../categories/categories.js';
import { TEMPLATE_REGISTRY, loadTemplateModule } from '../registry/templates-registry.js';
import { compileWebsite } from '../renderer/site-compiler.js';
import { sanitizeFilename, sanitizeJsonValue, sanitizeImageSrc, sanitizeUrl } from '../security/sanitizer.js';

test('WS-12.1: All 10 categories and 10 ready templates are registered', () => {
  assert.equal(WEBSITE_CATEGORIES.length, 10);
  assert.equal(TEMPLATE_REGISTRY.length, 10);
  for (const cat of WEBSITE_CATEGORIES) {
    const match = TEMPLATE_REGISTRY.find((t) => t.categoryId === cat.id && t.status === 'ready');
    assert.ok(match, `Missing ready template for category ${cat.id}`);
  }
});

test('WS-12.2: Security sanitizers block XSS, SVG, unsafe URLs, path traversal & prototype pollution', () => {
  assert.equal(sanitizeImageSrc('data:image/svg+xml;base64,PHN2Zz4='), '');
  assert.equal(sanitizeUrl('javascript:alert(1)', '#'), '#');
  assert.equal(sanitizeFilename('../../etc/passwd'), 'passwd');
  const malicious = Object.defineProperty({ ok: 1 }, '__proto__', { value: { admin: true }, enumerable: true });
  const clean = sanitizeJsonValue(malicious);
  assert.equal(Object.prototype.hasOwnProperty.call(clean, '__proto__'), false);
});

test('WS-12.3: All 10 templates compile 6 pages and neutralize XSS/CSS injection', async () => {
  const xssPayload = '<script>alert("xss")</script>';
  for (const entry of TEMPLATE_REGISTRY) {
    const mod = await loadTemplateModule(entry.id);
    const res = compileWebsite(mod, {
      identity: {
        businessName: xssPayload,
        logoDataUrl: 'data:image/svg+xml;base64,PHN2Zz4='
      },
      branding: {
        primaryColor: 'red;background:url(evil)'
      },
      contact: {
        googleMapsUrl: 'javascript:alert(1)'
      },
      products: [
        { id: 'x1', name: xssPayload, description: 'Safe desc', category: 'Test', price: 100, discountPrice: 90, featured: true }
      ]
    }, { mode: 'export' });

    assert.equal(Object.keys(res.pages).length, 6, `${entry.id} must export 6 pages`);
    for (const [pageFile, html] of Object.entries(res.pages)) {
      assert.equal(html.includes(xssPayload), false, `${entry.id}/${pageFile} leaked unescaped script tag`);
      assert.equal(html.includes('javascript:alert(1)'), false, `${entry.id}/${pageFile} leaked javascript: URL`);
      assert.equal(html.includes('data:image/svg+xml'), false, `${entry.id}/${pageFile} leaked SVG data URL`);
    }
    assert.equal(res.css.includes('url(evil)'), false, `${entry.id} CSS leaked injected url(evil)`);
  }
});

test('WS-12.4: Static SEO pages, editor, and dist build outputs exist', () => {
  assert.ok(fs.existsSync('tools/website-demo-builder.html'));
  assert.ok(fs.existsSync('dist/tools/website-demo-builder.html'));
  assert.ok(fs.existsSync('website-templates/index.html'));
  assert.ok(fs.existsSync('website-templates/demo.html'));
  assert.ok(fs.existsSync('dist/website-templates/index.html'));

  const sitemap = fs.readFileSync('sitemap.xml', 'utf-8');
  for (const cat of WEBSITE_CATEGORIES) {
    const rel = path.join('website-templates', `${cat.slug}.html`);
    assert.ok(fs.existsSync(rel), `Missing ${rel}`);
    assert.ok(fs.existsSync(path.join('dist', rel)), `Missing dist/${rel}`);
    assert.ok(sitemap.includes(`https://www.rozgartools.store/website-templates/${cat.slug}.html`), `Missing sitemap entry for ${cat.slug}`);
  }
});
