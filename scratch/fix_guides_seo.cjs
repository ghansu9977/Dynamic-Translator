const fs = require('fs');
const path = require('path');

const files = [
  'disclaimer.html',
  'guides/banking-ibps-sbi-handwritten-declaration-format.html',
  'guides/client-side-browser-privacy-security-tools.html',
  'guides/epf-gratuity-hra-exemption-calculation-guide.html',
  'guides/how-ocr-works-image-to-text-guide.html',
  'guides/how-to-compress-pdf-without-losing-text-clarity.html',
  'guides/how-to-write-ats-friendly-resume.html',
  'guides/in-hand-salary-calculation-new-tax-regime.html',
  'guides/index.html',
  'guides/railway-rrb-ntpc-group-d-document-specifications.html',
  'guides/rozgar-tools-hindi-guide-sarkari-form-photo-pdf.html',
  'guides/sarkari-photo-signature-guidelines-2026.html',
  'guides/sip-and-power-of-compounding-guide.html',
  'guides/ssc-cgl-chsl-photo-signature-resizer-guide.html',
  'guides/upsc-civil-services-photo-upload-rules.html'
];

function shortenTitle(title, maxLen = 65) {
  if (title.length <= maxLen) return title;
  const suffix = ' | RozgarTools';
  let core = title.replace(/\s*\|\s*RozgarTools\s*$/i, '').trim();
  const avail = maxLen - suffix.length;
  if (core.length > avail) {
    core = core.slice(0, avail).replace(/\s+\S*$/, '').replace(/[-:,–—]+$/, '').trim();
  }
  return core + suffix;
}

function shortenDesc(desc, maxLen = 155) {
  if (desc.length <= maxLen) return desc;
  let cut = desc.slice(0, maxLen - 1).replace(/\s+\S*$/, '').replace(/[,;:\-–—]+$/, '').trim();
  if (!cut.endsWith('.')) cut += '.';
  return cut;
}

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let html = fs.readFileSync(f, 'utf8');
  let changed = false;

  html = html.replace(/<title>([\s\S]*?)<\/title>/i, (m, t) => {
    const clean = t.replace(/\s+/g, ' ').trim();
    const next = shortenTitle(clean, 65);
    if (next !== clean) changed = true;
    return `<title>${next}</title>`;
  });

  html = html.replace(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']\s*\/?>/i, (m, d) => {
    const clean = d.replace(/\s+/g, ' ').trim();
    const next = shortenDesc(clean, 155);
    if (next !== clean) changed = true;
    return `<meta name="description" content="${next}">`;
  });

  if (changed) {
    fs.writeFileSync(f, html, 'utf8');
    console.log('Updated:', f);
  }
}
