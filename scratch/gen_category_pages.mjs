import fs from 'node:fs';
import path from 'node:path';
import { WEBSITE_CATEGORIES } from '../website-studio/categories/categories.js';
import { TEMPLATE_REGISTRY } from '../website-studio/registry/templates-registry.js';
import { escapeHtml } from '../website-studio/security/sanitizer.js';

const INDUSTRY_FEATURES = {
  'medical-store': ['Healthcare & OTC product categories', 'Store working hours & local pickup info', 'WhatsApp availability enquiry', 'Mobile-first pharmacy layout'],
  'pharmaceutical-company': ['Product division showcase', 'Institutional & B2B trade enquiry', 'Corporate leadership & quality overview', 'Multi-page company profile'],
  'hardware-store': ['Power tools & construction catalogue', 'Contractor bulk quotation enquiry', 'Brand & category filter search', 'High-contrast industrial design'],
  'electrical-shop': ['LED lighting, cables & switchboard showcase', 'Electrician material estimation enquiry', 'BLDC fan & appliance highlights', 'Direct WhatsApp order inquiry'],
  'general-store': ['Daily staples, atta, rice & oil categories', 'Monthly family ration combo cards', 'WhatsApp grocery list delivery enquiry', 'Neighbourhood store hours'],
  'clothing-store': ['Men, women & festive lookbook grid', 'Video-call shopping appointment CTA', 'In-store alteration service section', 'Editorial fashion typography'],
  'electronics-store': ['5G smartphones & audio catalogue', 'Old phone exchange valuation enquiry', 'Same-day repair service booking info', 'Dark-hero tech showroom layout'],
  'jewellery-store': ['Bridal gold, daily wear & silver collections', 'Private showroom appointment enquiry', 'Elegant serif luxury typography', 'Custom design request CTA'],
  'restaurant-cafe': ['Categorized food menu rows', 'Chef specials & combo highlights', 'Table reservation & catering enquiry', 'Warm bistro hospitality design'],
  'furniture-store': ['Living room, bedroom & dining categories', 'Custom size & wood polish enquiry', 'Local delivery & assembly details', 'Clean showroom catalogue layout']
};

const LONG_TAIL_KEYWORDS = {
  'medical-store': [
    'medical store website template free download html css',
    'pharmacy website design demo with whatsapp enquiry',
    'chemist shop website maker online free',
    'how to make a medical store website demo for client',
    'local pharmacy wellness store website template'
  ],
  'pharmaceutical-company': [
    'pharmaceutical company website template free html css',
    'pharma distributor b2b website demo maker',
    'medicine manufacturing company website design template',
    'healthcare formulations corporate website template free'
  ],
  'hardware-store': [
    'hardware store website template free download html',
    'building material and power tools shop website demo',
    'hardware shop website maker for contractors',
    'plumbing and tools store website template free'
  ],
  'electrical-shop': [
    'electrical shop website template free html css',
    'lighting and switches showroom website demo',
    'electrical supplies store website design free',
    'bldc fan and led light shop website template'
  ],
  'general-store': [
    'kirana store website template free download',
    'general store grocery website demo with whatsapp order',
    'supermarket and ration shop website maker online free',
    'local grocery store website html css template'
  ],
  'clothing-store': [
    'clothing store website template free html css',
    'boutique and ethnic wear website demo maker',
    'fashion apparel shop website design free download',
    'garment showroom website template for clients'
  ],
  'electronics-store': [
    'mobile and electronics store website template free',
    'smartphone repair and accessories shop website demo',
    'electronics showroom website html css template free',
    'mobile shop website maker with exchange enquiry'
  ],
  'jewellery-store': [
    'jewellery store website template free html css',
    'gold and bridal jewellery showroom website demo',
    'silver and diamond jewellery shop website design free',
    'jewellery boutique website template for clients'
  ],
  'restaurant-cafe': [
    'restaurant and cafe website template free html css',
    'hotel food menu website demo with table enquiry',
    'cafe menu website maker online free',
    'local restaurant website template zip download'
  ],
  'furniture-store': [
    'furniture store website template free html css',
    'home and office furniture showroom website demo',
    'sofa and wooden furniture shop website design free',
    'custom furniture store website template for clients'
  ]
};

for (const cat of WEBSITE_CATEGORIES) {
  const tpls = TEMPLATE_REGISTRY.filter((t) => t.categoryId === cat.id);
  const features = INDUSTRY_FEATURES[cat.slug] || [];
  const longTails = LONG_TAIL_KEYWORDS[cat.slug] || [];
  const otherCats = WEBSITE_CATEGORIES.filter((c) => c.id !== cat.id);
  const canonical = `https://www.rozgartools.store/website-templates/${cat.slug}.html`;

  const shortTitle = `${cat.shortName} Website Template Free | RozgarTools`;
  const shortDesc = `${cat.shortName} HTML & CSS website template demo. Customize business name, logo, products & WhatsApp enquiry free in browser, or export ZIP.`;
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(shortTitle)}</title>
  <meta name="description" content="${escapeHtml(shortDesc)}">
  <meta name="keywords" content="${escapeHtml(longTails.join(', '))}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="../assets/logo.png">

  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(cat.seoTitle)}">
  <meta property="og:description" content="${escapeHtml(cat.description)}">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">
  <style>
    .ws-tag-chip {
      background: var(--bg-card);
      color: var(--text-muted);
      border: 1px solid var(--border);
      border-radius: 999px;
      padding: 0.38rem 0.85rem;
      font-size: 0.8rem;
      font-weight: 500;
      white-space: normal;
      word-break: break-word;
      max-width: 100%;
      line-height: 1.35;
    }
    .ws-mobile-nav-strip {
      display: none;
      gap: 0.5rem;
      padding: 0.55rem 1rem;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .ws-mobile-nav-strip::-webkit-scrollbar { display: none; }
    .ws-mobile-nav-strip a {
      font-size: 0.82rem;
      font-weight: 600;
      white-space: nowrap;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-main);
    }
    @media (max-width: 992px) { .ws-mobile-nav-strip { display: flex; } }
    @media (max-width: 600px) { .glass-card { padding: 1.25rem !important; } }
  </style>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rozgartools.store/" },
          { "@type": "ListItem", "position": 2, "name": "Website Templates", "item": "https://www.rozgartools.store/website-templates/index.html" },
          { "@type": "ListItem", "position": 3, "name": "${escapeHtml(cat.name)}", "item": "${canonical}" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I customize this ${escapeHtml(cat.shortName)} website template for my client?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! Click Customize Template to edit business name, logo, colors, products, services, and WhatsApp number in real time without coding."
            }
          },
          {
            "@type": "Question",
            "name": "Can I export the customized ${escapeHtml(cat.shortName)} website as a ZIP?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, RozgarTools Website Studio exports a standalone HTML/CSS/JS ZIP package that runs independently on any web host."
            }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="../index.html" class="brand-logo">
        <img src="../assets/logo.png" alt="RozgarTools Logo" class="brand-icon-img" width="38" height="38">
        <div class="brand-text">Rozgar<span>Tools</span></div>
      </a>
      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-links">
          <li><a href="../index.html">Home</a></li>
          <li><a href="index.html" class="active">Website Templates</a></li>
          <li><a href="../tools/website-demo-builder.html">Live Studio Editor</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle-btn" id="theme-toggle-btn" aria-label="Toggle theme"><span id="theme-icon">🌙</span></button>
      </div>
    </div>
  </header>
  <nav class="ws-mobile-nav-strip" aria-label="Mobile Navigation">
    <a href="../index.html">🏠 Home</a>
    <a href="/website-templates/index.html">🌐 Templates</a>
    <a href="/tools/website-demo-builder.html">🎨 Live Studio</a>
  </nav>

  <main class="container" style="padding-top:1.5rem; padding-bottom:3rem;">
    <nav class="tool-breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html">Home</a><span>›</span>
      <a href="index.html">Website Templates</a><span>›</span>
      <span style="color:var(--primary);">${escapeHtml(cat.name)}</span>
    </nav>

    <section class="glass-card" style="padding:2rem; margin-bottom:2rem;">
      <span class="badge-new" style="display:inline-block; margin-bottom:0.6rem;">${escapeHtml(cat.icon)} ${escapeHtml(cat.id)} • Free Client Demo</span>
      <h1 style="font-size:clamp(1.65rem, 3.5vw, 2.4rem); margin-bottom:0.75rem;">${escapeHtml(cat.name)} Website Templates</h1>
      <p style="color:var(--text-muted); max-width:760px; margin-bottom:1.25rem;">${escapeHtml(cat.description)}</p>
      <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
        ${tpls[0] ? `<a href="../tools/website-demo-builder.html?template=${encodeURIComponent(tpls[0].id)}" class="btn btn-primary">🎨 Customize ${escapeHtml(cat.shortName)} Template</a>` : ''}
        ${tpls[0] ? `<a href="demo.html?template=${encodeURIComponent(tpls[0].id)}" class="btn btn-secondary">👁️ View Live Demo</a>` : ''}
      </div>
    </section>

    <section style="margin-bottom:2.25rem;">
      <h2 style="font-size:1.4rem; margin-bottom:1rem;">Available Templates for ${escapeHtml(cat.name)}</h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap:1.25rem;">
        ${tpls.map((t) => `
          <article class="glass-card" style="overflow:hidden; padding:0; display:flex; flex-direction:column;">
            <img src="${escapeHtml(t.thumbnail)}" alt="${escapeHtml(t.name)}" style="width:100%; height:190px; object-fit:cover; display:block;">
            <div style="padding:1.15rem; flex:1; display:flex; flex-direction:column; gap:0.55rem;">
              <h3 style="font-size:1.15rem; margin:0;">${escapeHtml(t.name)}</h3>
              <p style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(t.description)}</p>
              <p style="font-size:0.78rem; color:var(--text-dim);">Pages: ${escapeHtml(t.supportedPages.join(', '))}</p>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-top:auto; padding-top:0.5rem;">
                <a href="/website-templates/demo.html?template=${encodeURIComponent(t.id)}#${encodeURIComponent(t.id)}" class="btn btn-secondary btn-sm" style="justify-content:center;">👁️ Live Demo</a>
                <a href="/tools/website-demo-builder.html?template=${encodeURIComponent(t.id)}#${encodeURIComponent(t.id)}" class="btn btn-primary btn-sm" style="justify-content:center;">🎨 Customize</a>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="glass-card" style="padding:1.75rem; margin-bottom:2rem;">
      <h2 style="font-size:1.3rem; margin-bottom:0.85rem;">Included Features & Customization</h2>
      <ul style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.65rem; list-style:none;">
        ${features.map((f) => `<li style="font-size:0.9rem; color:var(--text-muted);">✅ ${escapeHtml(f)}</li>`).join('')}
      </ul>
    </section>

    <section style="margin-bottom:2rem;">
      <h2 style="font-size:1.15rem; margin-bottom:0.7rem;">Popular Searches for ${escapeHtml(cat.shortName)} Websites</h2>
      <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
        ${longTails.map((kw) => `<span class="ws-tag-chip">${escapeHtml(kw)}</span>`).join('')}
      </div>
    </section>

    <section>
      <h2 style="font-size:1.25rem; margin-bottom:0.85rem;">Explore Other Business Categories</h2>
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
        ${otherCats.map((c) => `<a href="/website-templates/${escapeHtml(c.slug)}.html" class="ws-tag-chip" style="text-decoration:none;">${escapeHtml(c.icon)} ${escapeHtml(c.shortName)}</a>`).join('')}
      </div>
    </section>
  </main>

  <script src="../assets/js/theme.js"></script>
</body>
</html>`;

  fs.writeFileSync(path.join('website-templates', `${cat.slug}.html`), html);
}
console.log('Generated 10 SEO category landing pages in website-templates/');
