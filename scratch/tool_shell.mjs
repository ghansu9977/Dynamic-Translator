import fs from 'node:fs';
import path from 'node:path';

export function buildToolPage({ slug, title, desc, keywords, badge, h1, subtitle, extraHead = '', bodyHtml, scriptHtml, faqs = [] }) {
  const canonical = `https://www.rozgartools.store/tools/${slug}.html`;
  const faqJson = faqs.length ? `,
      {
        "@type": "FAQPage",
        "mainEntity": ${JSON.stringify(faqs.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })))}
      }` : '';

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="keywords" content="${keywords}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="../assets/logo.png">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "${h1}",
        "url": "${canonical}",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
      }${faqJson}
    ]
  }
  </script>
  <style>
    .t3-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1.5rem; align-items: start; margin-top: 1.5rem; }
    @media (max-width: 900px) { .t3-grid { grid-template-columns: minmax(0, 1fr); } }
    .t3-card { background: var(--bg-card, #131c31); border: 1px solid var(--border, rgba(255,255,255,0.1)); border-radius: 16px; padding: 1.5rem; min-width: 0; max-width: 100%; }
    .t3-field { margin-bottom: 1rem; }
    .t3-field label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.35rem; }
    .t3-input { width: 100%; background: var(--bg-surface, #0f172a); color: var(--text-main, #f8fafc); border: 1px solid var(--border, rgba(255,255,255,0.12)); border-radius: 9px; padding: 0.6rem 0.85rem; font-size: 0.92rem; font-family: inherit; }
    .t3-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    @media (max-width: 560px) { .t3-row-2 { grid-template-columns: 1fr; } .t3-card { padding: 1.1rem; } }
    .t3-stat { background: var(--bg-surface, #0f172a); border: 1px solid var(--border); border-radius: 12px; padding: 1rem; text-align: center; }
    .t3-stat strong { display: block; font-size: 1.45rem; color: var(--primary); }
    .t3-stat span { font-size: 0.78rem; color: var(--text-muted); }
    .t3-mobile-nav { display: none; gap: 0.5rem; padding: 0.5rem 1rem; background: var(--bg-surface); border-bottom: 1px solid var(--border); overflow-x: auto; }
    .t3-mobile-nav a { font-size: 0.8rem; white-space: nowrap; padding: 0.28rem 0.65rem; border-radius: 999px; background: var(--bg-card); border: 1px solid var(--border); }
    @media (max-width: 992px) { .t3-mobile-nav { display: flex; } }
    @media print { .no-print, .site-header, .t3-mobile-nav, .tool-breadcrumb, .tool-header-wrap, .t3-faq-wrap { display: none !important; } body { background: #fff !important; color: #000 !important; } }
  </style>
  ${extraHead}
</head>
<body>
  <header class="site-header no-print">
    <div class="container nav-wrap">
      <a href="../index.html" class="brand-logo">
        <img src="../assets/logo.png" alt="RozgarTools Logo" class="brand-icon-img" width="38" height="38">
        <div class="brand-text">Rozgar<span>Tools</span></div>
      </a>
      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-links">
          <li><a href="../index.html">Home</a></li>
          <li><a href="govt-photo-resizer.html">Photo Resizer</a></li>
          <li><a href="cgpa-calculator.html">CGPA</a></li>
          <li><a href="qr-generator.html">UPI QR</a></li>
          <li><a href="../website-templates/index.html">Website Studio</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle-btn" id="theme-toggle-btn" aria-label="Toggle theme"><span id="theme-icon">🌙</span></button>
      </div>
    </div>
  </header>
  <nav class="t3-mobile-nav no-print" aria-label="Mobile Navigation">
    <a href="../index.html">🏠 Home</a>
    <a href="govt-photo-resizer.html">📸 Photo Resizer</a>
    <a href="qr-generator.html">📱 UPI QR</a>
    <a href="../website-templates/index.html">🌐 Website Studio</a>
  </nav>

  <main class="container" style="padding-top:1.5rem; padding-bottom:3rem;">
    <nav class="tool-breadcrumb no-print" aria-label="Breadcrumb">
      <a href="../index.html">Home</a><span>›</span><a href="../index.html#tools-container">Tools</a><span>›</span><span style="color:var(--primary);">${h1}</span>
    </nav>
    <div class="tool-header-wrap no-print" style="margin-bottom:1.25rem;">
      <span class="badge-new" style="display:inline-block; margin-bottom:0.5rem;">${badge}</span>
      <h1 class="tool-page-title">${h1}</h1>
      <p class="tool-page-subtitle">${subtitle}</p>
    </div>

    ${bodyHtml}

    ${faqs.length ? `<section class="t3-card t3-faq-wrap no-print" style="margin-top:2rem;">
      <h2 style="font-size:1.3rem; margin-bottom:1rem;">Frequently Asked Questions</h2>
      ${faqs.map(([q, a]) => `<div style="margin-bottom:0.85rem;"><h3 style="font-size:0.98rem; margin-bottom:0.25rem;">${q}</h3><p style="font-size:0.88rem; color:var(--text-muted);">${a}</p></div>`).join('')}
    </section>` : ''}
  </main>

  <script src="../assets/js/theme.js"></script>
  <script>${scriptHtml}</script>
</body>
</html>`;
}
