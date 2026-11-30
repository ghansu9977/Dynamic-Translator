/**
 * RozgarTools Website Studio — Standalone Website ZIP Exporter (WS-08)
 * Packages compiled HTML/CSS/JS + local uploaded images + README + LICENSE into a ZIP.
 * Zero RozgarTools private code, ads, or tracking scripts included.
 */

import { compileWebsite } from '../renderer/site-compiler.js';
import { sanitizeFilename } from '../security/sanitizer.js';

function loadJSZip() {
  return new Promise((resolve, reject) => {
    if (window.JSZip) return resolve(window.JSZip);
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
    script.onload = () => (window.JSZip ? resolve(window.JSZip) : reject(new Error('JSZip failed to initialize.')));
    script.onerror = () => reject(new Error('Failed to load JSZip library.'));
    document.head.appendChild(script);
  });
}

function dataUrlToBinary(dataUrl) {
  const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl || '');
  if (!match) return null;
  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const binaryStr = atob(match[2]);
  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return { ext, bytes };
}

/**
 * Build and download a standalone static website ZIP package.
 * @param {object} templateModule
 * @param {object} rawConfig
 */
export async function exportWebsiteZip(templateModule, rawConfig) {
  const JSZip = await loadJSZip();
  const zip = new JSZip();

  // Extract embedded raster data URLs into assets/images/*
  const assetFileMap = {};
  let imgCounter = 1;
  const registerDataUrl = (dataUrl, prefix) => {
    if (!dataUrl || !dataUrl.startsWith('data:image/')) return;
    if (assetFileMap[dataUrl]) return;
    const decoded = dataUrlToBinary(dataUrl);
    if (!decoded) return;
    const filename = sanitizeFilename(`${prefix}-${imgCounter++}.${decoded.ext}`);
    const relPath = `assets/images/${filename}`;
    assetFileMap[dataUrl] = relPath;
    zip.file(relPath, decoded.bytes);
  };

  registerDataUrl(rawConfig?.identity?.logoDataUrl, 'logo');
  registerDataUrl(rawConfig?.content?.heroBannerUrl, 'hero');
  if (Array.isArray(rawConfig?.products)) {
    rawConfig.products.forEach((p, idx) => registerDataUrl(p?.image, `product-${idx + 1}`));
  }

  const compiled = compileWebsite(templateModule, rawConfig, {
    mode: 'export',
    assetFileMap
  });

  // Add HTML pages
  for (const [filename, html] of Object.entries(compiled.pages)) {
    zip.file(sanitizeFilename(filename, 'index.html'), html);
  }

  // Add CSS, JS, Config, License, and README
  zip.file('assets/css/theme.css', compiled.css);
  zip.file('assets/js/site.js', compiled.js);
  zip.file('business-config.json', JSON.stringify(compiled.config, null, 2));

  zip.file('LICENSE.txt', `RozgarTools Website Studio — Exported Template Package
Generated on: ${new Date().toISOString()}
Template ID: ${compiled.config.templateId}

This exported static website package (HTML/CSS/JS) is provided for client demonstration
and static web hosting. User-uploaded logos and product photos remain the property of
the respective business owner.
`);

  zip.file('README.md', `# ${compiled.config.identity.businessName} — Website Package

## How to Run Locally
Open \`index.html\` in any modern web browser, or serve the folder with any static web server:
\`\`\`bash
npx serve .
\`\`\`

## Hosting
Upload all files in this folder to any static host (Vercel, Netlify, GitHub Pages, cPanel public_html, or Cloudflare Pages).

## Demonstration Notice
- Cart, checkout, and enquiry forms in this static template are demonstration/WhatsApp-enquiry features only.
- Connect a backend or form service if you later require server-side order processing.
`);

  const blob = await zip.generateAsync({ type: 'blob' });
  const slug = sanitizeFilename(
    (compiled.config.identity.businessName || 'website-demo')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-'),
    'website-demo'
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-website.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
