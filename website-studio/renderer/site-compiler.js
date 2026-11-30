/**
 * RozgarTools Website Studio — Common Template Rendering Engine (WS-03)
 * Compiles any registered template + normalized BusinessConfig into:
 *   1. Preview Mode: Isolated srcdoc HTML with virtual multi-page navigation
 *   2. Export Mode: Standalone multi-page HTML/CSS/JS bundle for ZIP packaging
 */

import { normalizeBusinessConfig } from '../schemas/business-config.js';
import { escapeHtml, ALLOWED_FONTS } from '../security/sanitizer.js';

const PAGE_FILE_MAP = {
  home: 'index.html',
  about: 'about.html',
  products: 'products.html',
  'product-details': 'product-details.html',
  services: 'services.html',
  contact: 'contact.html'
};

/**
 * Build Google Fonts stylesheet link tag for selected heading & body fonts.
 */
function buildGoogleFontsTag(headingFont, bodyFont) {
  const fonts = new Set();
  if (ALLOWED_FONTS.has(headingFont)) fonts.add(headingFont);
  if (ALLOWED_FONTS.has(bodyFont)) fonts.add(bodyFont);
  if (fonts.size === 0) return '';
  const families = Array.from(fonts)
    .map((f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700;800`)
    .join('&');
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${families}&display=swap" rel="stylesheet">`;
}

/**
 * Build base CSS custom properties and responsive resets for any rendered website.
 */
function buildThemeCss(config, templateCss = '') {
  const b = config.branding;
  return `:root {
  --ws-primary: ${b.primaryColor};
  --ws-secondary: ${b.secondaryColor};
  --ws-accent: ${b.accentColor};
  --ws-bg: ${b.backgroundColor};
  --ws-font-heading: '${b.headingFont}', system-ui, sans-serif;
  --ws-font-body: '${b.bodyFont}', system-ui, sans-serif;
  --ws-radius: ${b.borderRadius};
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--ws-font-body);
  background: var(--ws-bg);
  color: #0f172a;
  line-height: 1.6;
  overflow-x: hidden;
}
h1, h2, h3, h4, h5 { font-family: var(--ws-font-heading); line-height: 1.25; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
.ws-container { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 1.25rem; }
.ws-demo-notice {
  background: #fef3c7;
  color: #92400e;
  font-size: 0.78rem;
  text-align: center;
  padding: 0.35rem 1rem;
  border-bottom: 1px solid #fde68a;
}
${templateCss}`;
}

/**
 * Build interactive client-side script for the generated site (mobile menu,
 * product search/filter, and preview-mode virtual page routing).
 */
function buildSiteScript({ mode = 'preview', initialPage = 'home' } = {}) {
  const previewRouter = mode === 'preview'
    ? `
  document.addEventListener('click', function(e) {
    var link = e.target.closest('a[data-ws-page]');
    if (!link) return;
    e.preventDefault();
    var targetPage = link.getAttribute('data-ws-page');
    var productId = link.getAttribute('data-ws-product') || '';
    window.parent.postMessage({ type: 'WS_NAVIGATE', page: targetPage, productId: productId }, '*');
  });`
    : '';

  return `(function() {
  var menuBtn = document.getElementById('ws-mobile-toggle');
  var navMenu = document.getElementById('ws-nav-links');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', function() {
      navMenu.classList.toggle('open');
    });
  }
  var searchInput = document.getElementById('ws-product-search');
  var catBtns = document.querySelectorAll('[data-ws-cat]');
  var activeCat = 'all';
  function filterProducts() {
    var q = searchInput ? searchInput.value.toLowerCase().trim() : '';
    document.querySelectorAll('[data-ws-product-card]').forEach(function(card) {
      var cat = card.getAttribute('data-ws-cat-val') || '';
      var text = card.textContent.toLowerCase();
      var okCat = activeCat === 'all' || cat === activeCat;
      var okSearch = !q || text.includes(q);
      card.style.display = (okCat && okSearch) ? '' : 'none';
    });
  }
  if (searchInput) searchInput.addEventListener('input', filterProducts);
  catBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      catBtns.forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-ws-cat') || 'all';
      filterProducts();
    });
  });
  ${previewRouter}
})();`;
}

/**
 * Compile a complete website from a template module and user config.
 * @param {object} templateModule - Module exported by templates/*.js
 * @param {object} rawConfig - User BusinessConfig
 * @param {object} [options]
 * @param {'preview'|'export'} [options.mode='preview']
 * @param {string} [options.activePage='home']
 * @param {string} [options.activeProductId='']
 * @param {Record<string,string>} [options.assetFileMap] - Used in export mode to map asset:// or blob: URLs to relative paths
 * @returns {{ config: object, css: string, js: string, pages: Record<string, string>, activeHtml: string }}
 */
export function compileWebsite(templateModule, rawConfig = {}, options = {}) {
  if (!templateModule || typeof templateModule.renderPage !== 'function') {
    throw new Error('Invalid templateModule: renderPage(config, context) is required.');
  }

  const mode = options.mode === 'export' ? 'export' : 'preview';
  const activePage = options.activePage || 'home';
  const activeProductId = options.activeProductId || '';
  const assetFileMap = options.assetFileMap || {};

  const config = normalizeBusinessConfig(rawConfig, templateModule.defaultConfig || {});
  const templateCss = typeof templateModule.getStyles === 'function' ? templateModule.getStyles(config) : '';
  const css = buildThemeCss(config, templateCss);
  const js = buildSiteScript({ mode, initialPage: activePage });
  const fontsTag = buildGoogleFontsTag(config.branding.headingFont, config.branding.bodyFont);

  const resolveImage = (src) => {
    if (!src) return '';
    if (mode === 'export' && assetFileMap[src]) return assetFileMap[src];
    return src;
  };

  const pageLink = (pageKey, productId = '') => {
    const file = PAGE_FILE_MAP[pageKey] || 'index.html';
    if (mode === 'export') {
      return productId ? `${file}#${encodeURIComponent(productId)}` : file;
    }
    return `#${pageKey}`;
  };

  const pagesToBuild = mode === 'export' ? config.pages : [activePage];
  const pages = {};

  for (const pageKey of pagesToBuild) {
    const bodyHtml = templateModule.renderPage(config, {
      page: pageKey,
      mode,
      activeProductId,
      pageLink,
      resolveImage
    });

    const pageTitle = `${escapeHtml(config.identity.businessName)} — ${escapeHtml(
      pageKey === 'home' ? config.identity.tagline : pageKey.replace('-', ' ').toUpperCase()
    )}`;

    const headAssets = mode === 'export'
      ? `<link rel="stylesheet" href="assets/css/theme.css">`
      : `<style>${css}</style>`;

    const bodyScript = mode === 'export'
      ? `<script src="assets/js/site.js"></script>`
      : `<script>${js}</script>`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle}</title>
  <meta name="description" content="${escapeHtml(config.identity.description)}">
  ${fontsTag}
  ${headAssets}
</head>
<body>
  ${bodyHtml}
  ${bodyScript}
</body>
</html>`;

    pages[PAGE_FILE_MAP[pageKey] || `${pageKey}.html`] = html;
  }

  const activeFile = PAGE_FILE_MAP[activePage] || 'index.html';
  return {
    config,
    css,
    js,
    pages,
    activeHtml: pages[activeFile] || Object.values(pages)[0] || ''
  };
}
