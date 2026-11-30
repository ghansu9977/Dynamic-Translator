/**
 * RozgarTools Website Studio — Industry Layout Presets Engine (WS-09)
 * Provides genuinely distinct structural website layouts (not just color swaps):
 *  - 'corporate-b2b': Executive split header, division pillars, B2B enquiry focus
 *  - 'industrial-grid': High-contrast utility header, spec cards, bulk quote bar
 *  - 'editorial-luxury': Centered serif brand header, asymmetric showcase, appointment CTA
 *  - 'bistro-menu': Warm dark/cream hospitality hero, categorized food menu rows, table enquiry
 *  - 'modern-retail': Clean retail storefront with search, offers strip, and fast WhatsApp order
 */

import { escapeHtml, sanitizeUrl, buildWhatsAppUrl } from '../security/sanitizer.js';

export function getPresetStyles(variant, config) {
  const isDarkHero = variant === 'bistro-menu' || variant === 'industrial-grid' || variant === 'electronics-dark';
  const isCenteredBrand = variant === 'editorial-luxury';
  const heroBg = variant === 'bistro-menu'
    ? 'linear-gradient(135deg, #1c1917 0%, #292524 100%)'
    : variant === 'electronics-dark'
      ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)'
      : variant === 'industrial-grid'
        ? 'linear-gradient(135deg, #18181b 0%, #27272a 100%)'
        : variant === 'editorial-luxury'
          ? 'linear-gradient(180deg, #fffbeb 0%, #ffffff 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)';

  return `
    .ws-announce { background: var(--ws-primary); color: #fff; font-size: 0.82rem; text-align: center; padding: 0.45rem 1rem; font-weight: 500; }
    .ws-header { position: sticky; top: 0; z-index: 40; background: #ffffff; border-bottom: 1px solid #e2e8f0; }
    .ws-nav-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 68px; padding: 0.5rem 0; ${isCenteredBrand ? 'flex-wrap: wrap;' : ''} }
    .ws-brand { display: flex; align-items: center; gap: 0.65rem; font-weight: 800; font-size: clamp(0.95rem, 3.2vw, 1.18rem); color: var(--ws-secondary); min-width: 0; flex: 1; }
    .ws-brand span:last-child { overflow-wrap: anywhere; line-height: 1.2; }
    .ws-brand-mark { width: 38px; height: 38px; border-radius: var(--ws-radius); background: var(--ws-primary); color: #fff; display: grid; place-items: center; font-size: 1.15rem; overflow: hidden; flex-shrink: 0; }
    .ws-brand-mark img { width: 100%; height: 100%; object-fit: cover; }
    .ws-nav-links { display: flex; align-items: center; gap: 1.3rem; list-style: none; }
    .ws-nav-links a { font-size: 0.92rem; font-weight: 600; color: #334155; }
    .ws-nav-links a:hover, .ws-nav-links a.active { color: var(--ws-primary); }
    .ws-nav-cta { background: var(--ws-primary); color: #fff !important; padding: 0.5rem 1rem; border-radius: var(--ws-radius); font-size: 0.85rem; }
    .ws-hamburger { display: none; background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.4rem 0.65rem; font-size: 1.1rem; cursor: pointer; }
    @media (max-width: 820px) {
      .ws-hamburger { display: inline-flex; }
      .ws-nav-links { display: none; position: absolute; top: 100%; left: 0; right: 0; background: #fff; flex-direction: column; align-items: flex-start; padding: 1rem 1.25rem; border-bottom: 1px solid #e2e8f0; gap: 0.85rem; }
      .ws-nav-links.open { display: flex; }
    }
    .ws-hero { background: ${heroBg}; color: ${isDarkHero ? '#f8fafc' : '#0f172a'}; padding: 3.25rem 0; border-bottom: 1px solid #e2e8f0; }
    .ws-hero-grid { display: grid; grid-template-columns: ${isCenteredBrand ? '1fr' : '1.15fr 0.85fr'}; gap: 2rem; align-items: center; ${isCenteredBrand ? 'text-align: center; max-width: 820px; margin: 0 auto;' : ''} }
    @media (max-width: 820px) { .ws-hero-grid { grid-template-columns: 1fr; } }
    .ws-badge { display: inline-block; background: ${isDarkHero ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.07)'}; color: ${isDarkHero ? '#fde68a' : 'var(--ws-primary)'}; font-size: 0.78rem; font-weight: 700; padding: 0.3rem 0.85rem; border-radius: 999px; margin-bottom: 0.85rem; }
    .ws-hero h1 { font-size: clamp(1.8rem, 3.8vw, 2.75rem); margin-bottom: 0.85rem; color: ${isDarkHero ? '#ffffff' : 'var(--ws-secondary)'}; }
    .ws-hero p { font-size: 1.02rem; opacity: 0.88; margin-bottom: 1.4rem; }
    .ws-btn-row { display: flex; flex-wrap: wrap; gap: 0.75rem; ${isCenteredBrand ? 'justify-content: center;' : ''} }
    .ws-btn-primary { background: var(--ws-primary); color: #fff; padding: 0.75rem 1.35rem; border-radius: var(--ws-radius); font-weight: 700; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.4rem; }
    .ws-btn-outline { background: ${isDarkHero ? 'transparent' : '#fff'}; color: ${isDarkHero ? '#fff' : 'var(--ws-primary)'}; border: 1.5px solid ${isDarkHero ? 'rgba(255,255,255,0.45)' : 'var(--ws-primary)'}; padding: 0.72rem 1.25rem; border-radius: var(--ws-radius); font-weight: 700; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.4rem; }
    .ws-hero-card { background: ${isDarkHero ? 'rgba(255,255,255,0.06)' : '#fff'}; border: 1px solid ${isDarkHero ? 'rgba(255,255,255,0.16)' : '#cbd5e1'}; border-radius: calc(var(--ws-radius) + 4px); padding: 1.4rem; }
    .ws-hero-banner-img { width: 100%; height: 230px; object-fit: cover; border-radius: var(--ws-radius); margin-bottom: 0.9rem; }
    .ws-section { padding: 2.75rem 0; }
    .ws-section-alt { background: #f8fafc; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }
    .ws-sec-head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem; }
    .ws-sec-head h2 { font-size: 1.55rem; color: var(--ws-secondary); }
    .ws-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
    .ws-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.15rem; }
    .ws-menu-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    @media (max-width: 900px) { .ws-grid-4, .ws-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ws-menu-list { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .ws-grid-4, .ws-grid-3 { grid-template-columns: 1fr; } }
    .ws-card { background: #fff; border: 1px solid #e2e8f0; border-radius: var(--ws-radius); padding: 1.15rem; display: flex; flex-direction: column; justify-content: space-between; min-width: 0; overflow-wrap: anywhere; }
    .ws-menu-row { background: #fff; border: 1px solid #e7e5e4; border-left: 4px solid var(--ws-primary); border-radius: var(--ws-radius); padding: 1rem 1.15rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; min-width: 0; overflow-wrap: anywhere; }
    .ws-prod-img { width: 100%; height: ${variant === 'editorial-luxury' ? '210px' : '155px'}; background: #f1f5f9; border-radius: 8px; display: grid; place-items: center; margin-bottom: 0.85rem; overflow: hidden; font-size: 2.1rem; color: var(--ws-primary); }
    .ws-prod-img img { width: 100%; height: 100%; object-fit: cover; }
    .ws-price-row { display: flex; align-items: baseline; gap: 0.5rem; margin: 0.55rem 0; }
    .ws-price-now { font-weight: 800; font-size: 1.05rem; color: var(--ws-primary); }
    .ws-price-old { font-size: 0.82rem; color: #94a3b8; text-decoration: line-through; }
    .ws-filter-bar { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.25rem; align-items: center; }
    .ws-search-input { flex: 1; min-width: 210px; padding: 0.6rem 0.9rem; border: 1px solid #cbd5e1; border-radius: var(--ws-radius); font-size: 0.9rem; }
    .ws-cat-pill { padding: 0.45rem 0.85rem; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; font-size: 0.82rem; font-weight: 600; cursor: pointer; }
    .ws-cat-pill.active { background: var(--ws-primary); color: #fff; border-color: var(--ws-primary); }
    .ws-faq-item { background: #fff; border: 1px solid #e2e8f0; border-radius: var(--ws-radius); padding: 1rem 1.15rem; margin-bottom: 0.75rem; }
    .ws-footer { background: var(--ws-secondary); color: #cbd5e1; padding: 2.5rem 0 1.5rem; margin-top: 2rem; }
    .ws-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 2rem; margin-bottom: 1.5rem; }
    @media (max-width: 760px) { .ws-footer-grid { grid-template-columns: 1fr; } }
  `;
}

export function renderPresetPage(variant, fallbackIcon, config, ctx) {
  const page = ctx.page || 'home';
  const waMain = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, I have an enquiry.`);
  const logoSrc = ctx.resolveImage(config.identity.logoDataUrl);
  const heroImg = ctx.resolveImage(config.content.heroBannerUrl);

  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'products', label: variant === 'bistro-menu' ? 'Menu' : 'Products' },
    { key: 'services', label: 'Services' },
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact' }
  ];

  const headerHtml = `
    ${config.sections.announcementBar ? `<div class="ws-announce">${escapeHtml(config.content.announcementText)}</div>` : ''}
    <header class="ws-header">
      <div class="ws-container ws-nav-row">
        <a href="${ctx.pageLink('home')}" data-ws-page="home" class="ws-brand">
          <span class="ws-brand-mark">${logoSrc ? `<img src="${escapeHtml(logoSrc)}" alt="Logo">` : escapeHtml(fallbackIcon)}</span>
          <span>${escapeHtml(config.identity.businessName)}</span>
        </a>
        <button type="button" id="ws-mobile-toggle" class="ws-hamburger" aria-label="Toggle menu">☰</button>
        <ul id="ws-nav-links" class="ws-nav-links">
          ${navItems.map((i) => `<li><a href="${ctx.pageLink(i.key)}" data-ws-page="${i.key}" class="${page === i.key ? 'active' : ''}">${i.label}</a></li>`).join('')}
          <li><a href="${waMain}" target="_blank" rel="noopener noreferrer" class="ws-nav-cta">WhatsApp</a></li>
        </ul>
      </div>
    </header>
  `;

  const renderItemCard = (prod) => {
    const imgSrc = ctx.resolveImage(prod.image);
    const waHref = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, enquiry for: ${prod.name}`);
    if (variant === 'bistro-menu') {
      return `
        <article class="ws-menu-row" data-ws-product-card data-ws-cat-val="${escapeHtml(prod.category)}">
          <div>
            <span style="font-size:0.72rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(prod.category)}</span>
            <h3 style="font-size:1.02rem; margin:0.15rem 0;">${escapeHtml(prod.name)}</h3>
            <p style="font-size:0.82rem; color:#57534e;">${escapeHtml(prod.description)}</p>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <div class="ws-price-now">₹${escapeHtml(prod.discountPrice || prod.price)}</div>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem; font-weight:700; color:var(--ws-primary);">Order / Ask →</a>
          </div>
        </article>
      `;
    }
    return `
      <article class="ws-card" data-ws-product-card data-ws-cat-val="${escapeHtml(prod.category)}">
        <div>
          <div class="ws-prod-img">${imgSrc ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(prod.name)}">` : escapeHtml(fallbackIcon)}</div>
          <span style="font-size:0.72rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(prod.category)}</span>
          <h3 style="font-size:1rem; margin:0.2rem 0 0.35rem;">${escapeHtml(prod.name)}</h3>
          <p style="font-size:0.82rem; color:#64748b;">${escapeHtml(prod.description)}</p>
        </div>
        <div>
          <div class="ws-price-row">
            <span class="ws-price-now">${prod.price > 0 ? `₹${escapeHtml(prod.discountPrice || prod.price)}` : 'On Request'}</span>
            ${prod.discountPrice && prod.discountPrice < prod.price ? `<span class="ws-price-old">₹${escapeHtml(prod.price)}</span>` : ''}
          </div>
          <div style="display:flex; gap:0.45rem;">
            <a href="${ctx.pageLink('product-details', prod.id)}" data-ws-page="product-details" data-ws-product="${escapeHtml(prod.id)}" class="ws-btn-outline" style="padding:0.42rem 0.65rem; font-size:0.78rem; flex:1; justify-content:center; color:var(--ws-primary); border-color:var(--ws-primary);">Details</a>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary" style="padding:0.42rem 0.65rem; font-size:0.78rem; flex:1; justify-content:center;">Enquire</a>
          </div>
        </div>
      </article>
    `;
  };

  let mainHtml = '';
  if (page === 'home') {
    const featured = config.products.filter((p) => p.featured).slice(0, 4);
    const displayProds = featured.length ? featured : config.products.slice(0, 4);
    mainHtml = `
      ${config.sections.hero ? `
      <section class="ws-hero">
        <div class="ws-container ws-hero-grid">
          <div>
            <span class="ws-badge">${escapeHtml(config.content.heroBadge)}</span>
            <h1>${escapeHtml(config.content.heroTitle)}</h1>
            <p>${escapeHtml(config.content.heroSubtitle)}</p>
            <div class="ws-btn-row">
              <a href="${waMain}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary">💬 WhatsApp Enquiry</a>
              <a href="${ctx.pageLink('products')}" data-ws-page="products" class="ws-btn-outline">${variant === 'bistro-menu' ? 'Explore Full Menu' : 'Browse Catalogue'} →</a>
            </div>
          </div>
          ${variant !== 'editorial-luxury' ? `
          <div class="ws-hero-card">
            ${heroImg ? `<img src="${escapeHtml(heroImg)}" alt="${escapeHtml(config.identity.businessName)}" class="ws-hero-banner-img">` : ''}
            <h3 style="font-size:1.02rem; margin-bottom:0.45rem;">Visit or Connect</h3>
            <p style="font-size:0.86rem; opacity:0.85; margin-bottom:0.4rem;">📍 ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}</p>
            <p style="font-size:0.86rem; opacity:0.85; margin-bottom:0.4rem;">🕒 ${escapeHtml(config.contact.workingHours)}</p>
            <p style="font-size:0.88rem; font-weight:700;">📞 ${escapeHtml(config.contact.mobile)}</p>
          </div>` : (heroImg ? `<img src="${escapeHtml(heroImg)}" alt="${escapeHtml(config.identity.businessName)}" class="ws-hero-banner-img">` : '')}
        </div>
      </section>` : ''}

      ${config.sections.categories && config.categories.length ? `
      <section class="ws-section">
        <div class="ws-container">
          <div class="ws-sec-head">
            <h2>Explore Categories</h2>
            <a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:700; font-size:0.9rem;">View All →</a>
          </div>
          <div class="ws-grid-3">
            ${config.categories.map((cat) => `
              <div class="ws-card">
                <div style="font-size:1.7rem; margin-bottom:0.4rem;">${escapeHtml(cat.icon)}</div>
                <h3 style="font-size:1rem; margin-bottom:0.25rem;">${escapeHtml(cat.name)}</h3>
                <p style="font-size:0.84rem; color:#64748b;">${escapeHtml(cat.description)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.featuredProducts && displayProds.length ? `
      <section class="ws-section ws-section-alt">
        <div class="ws-container">
          <div class="ws-sec-head">
            <h2>${variant === 'bistro-menu' ? 'Chef Specials & Popular Dishes' : 'Featured Catalogue'}</h2>
            <a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:700; font-size:0.9rem;">View All (${config.products.length}) →</a>
          </div>
          <div class="${variant === 'bistro-menu' ? 'ws-menu-list' : 'ws-grid-4'}">
            ${displayProds.map(renderItemCard).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.services && config.services.length ? `
      <section class="ws-section">
        <div class="ws-container">
          <div class="ws-sec-head"><h2>Our Services</h2></div>
          <div class="ws-grid-3">
            ${config.services.map((s) => `
              <div class="ws-card">
                <div>
                  <h3 style="font-size:1.05rem; margin-bottom:0.35rem;">${escapeHtml(s.name)}</h3>
                  <p style="font-size:0.85rem; color:#64748b; margin-bottom:0.75rem;">${escapeHtml(s.description)}</p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #f1f5f9; padding-top:0.65rem;">
                  <span style="font-size:0.8rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(s.price)}</span>
                  <a href="${buildWhatsAppUrl(config.contact.whatsapp, `Enquiry: ${s.name}`)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(s.enquiryText)} →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.about ? `
      <section class="ws-section ws-section-alt">
        <div class="ws-container ws-hero-grid">
          <div>
            <h2 style="font-size:1.55rem; margin-bottom:0.65rem;">${escapeHtml(config.content.aboutTitle)}</h2>
            <p style="color:#475569; margin-bottom:1rem;">${escapeHtml(config.content.aboutText)}</p>
            <a href="${ctx.pageLink('about')}" data-ws-page="about" class="ws-btn-outline" style="color:var(--ws-primary); border-color:var(--ws-primary);">About Us</a>
          </div>
          <div class="ws-card">
            <h3 style="margin-bottom:0.5rem;">🕒 Hours & Location</h3>
            <p style="font-size:0.88rem; color:#334155; margin-bottom:0.4rem;">${escapeHtml(config.contact.workingHours)}</p>
            <p style="font-size:0.88rem; color:#475569; margin-bottom:0.8rem;">${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)} - ${escapeHtml(config.contact.pinCode)}</p>
            ${config.contact.googleMapsUrl ? `<a href="${sanitizeUrl(config.contact.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary">📍 Google Maps</a>` : ''}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.faq && config.content.faqs.length ? `
      <section class="ws-section">
        <div class="ws-container">
          <div class="ws-sec-head"><h2>Frequently Asked Questions</h2></div>
          ${config.content.faqs.map((f) => `<div class="ws-faq-item"><h3 style="font-size:0.98rem; margin-bottom:0.3rem;">${escapeHtml(f.q)}</h3><p style="font-size:0.86rem; color:#475569;">${escapeHtml(f.a)}</p></div>`).join('')}
        </div>
      </section>` : ''}
    `;
  } else if (page === 'products') {
    const cats = Array.from(new Set(config.products.map((p) => p.category).filter(Boolean)));
    mainHtml = `
      <section class="ws-section">
        <div class="ws-container">
          <div class="ws-sec-head"><h1>${variant === 'bistro-menu' ? 'Full Menu' : 'Product Catalogue'}</h1></div>
          <div class="ws-filter-bar">
            <input type="search" id="ws-product-search" class="ws-search-input" placeholder="Search...">
            <button type="button" class="ws-cat-pill active" data-ws-cat="all">All (${config.products.length})</button>
            ${cats.map((c) => `<button type="button" class="ws-cat-pill" data-ws-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          </div>
          <div class="${variant === 'bistro-menu' ? 'ws-menu-list' : 'ws-grid-4'}">
            ${config.products.map(renderItemCard).join('')}
          </div>
        </div>
      </section>
    `;
  } else if (page === 'product-details') {
    const prod = config.products.find((p) => p.id === ctx.activeProductId) || config.products[0];
    mainHtml = prod ? `
      <section class="ws-section">
        <div class="ws-container">
          <p style="margin-bottom:1rem;"><a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:600;">← Back</a></p>
          <div class="ws-hero-grid">
            <div class="ws-prod-img" style="height:300px;">${ctx.resolveImage(prod.image) ? `<img src="${escapeHtml(ctx.resolveImage(prod.image))}" alt="${escapeHtml(prod.name)}">` : escapeHtml(fallbackIcon)}</div>
            <div>
              <span class="ws-badge">${escapeHtml(prod.category)}</span>
              <h1 style="font-size:1.85rem; margin-bottom:0.6rem;">${escapeHtml(prod.name)}</h1>
              <div class="ws-price-row"><span class="ws-price-now" style="font-size:1.4rem;">${prod.price > 0 ? `₹${escapeHtml(prod.discountPrice || prod.price)}` : 'Price on Request'}</span></div>
              <p style="color:#475569; margin:1rem 0 1.4rem;">${escapeHtml(prod.description)}</p>
              <a href="${buildWhatsAppUrl(config.contact.whatsapp, `Enquiry about ${prod.name}`)}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary">💬 Enquire on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>` : '<section class="ws-section"><div class="ws-container"><p>Item not found.</p></div></section>';
  } else if (page === 'services') {
    mainHtml = `
      <section class="ws-section"><div class="ws-container"><div class="ws-sec-head"><h1>Services</h1></div><div class="ws-grid-3">${config.services.map((s) => `<div class="ws-card"><div><h2 style="font-size:1.1rem; margin-bottom:0.4rem;">${escapeHtml(s.name)}</h2><p style="font-size:0.88rem; color:#475569; margin-bottom:1rem;">${escapeHtml(s.description)}</p></div><a href="${buildWhatsAppUrl(config.contact.whatsapp, `Service enquiry: ${s.name}`)}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary" style="justify-content:center;">${escapeHtml(s.enquiryText)}</a></div>`).join('')}</div></div></section>
    `;
  } else if (page === 'about') {
    mainHtml = `
      <section class="ws-section"><div class="ws-container" style="max-width:860px;"><span class="ws-badge">Est. ${escapeHtml(config.identity.establishedYear)}</span><h1 style="font-size:2rem; margin-bottom:1rem;">${escapeHtml(config.content.aboutTitle)}</h1><p style="color:#334155; font-size:1.02rem; margin-bottom:1.5rem;">${escapeHtml(config.content.aboutText)}</p><div class="ws-card"><p><strong>Hours:</strong> ${escapeHtml(config.contact.workingHours)}</p><p style="margin-top:0.4rem;"><strong>Address:</strong> ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}</p></div></div></section>
    `;
  } else if (page === 'contact') {
    mainHtml = `
      <section class="ws-section"><div class="ws-container ws-hero-grid"><div><h1 style="font-size:1.9rem; margin-bottom:0.75rem;">Contact ${escapeHtml(config.identity.businessName)}</h1><div class="ws-card"><p style="margin-bottom:0.5rem;"><strong>📍 Address:</strong> ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)} - ${escapeHtml(config.contact.pinCode)}</p><p style="margin-bottom:0.5rem;"><strong>📞 Phone:</strong> ${escapeHtml(config.contact.mobile)}</p><p style="margin-bottom:0.5rem;"><strong>✉️ Email:</strong> ${escapeHtml(config.contact.email)}</p><p style="margin-bottom:1rem;"><strong>🕒 Hours:</strong> ${escapeHtml(config.contact.workingHours)}</p><a href="${waMain}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary">💬 WhatsApp Enquiry</a></div></div><div class="ws-card"><h2 style="font-size:1.2rem; margin-bottom:0.5rem;">Direct Enquiry (Demo)</h2><p style="font-size:0.86rem; color:#64748b; margin-bottom:1rem;">Connect directly on WhatsApp for quick response.</p><a href="${waMain}" target="_blank" rel="noopener noreferrer" class="ws-btn-primary" style="justify-content:center;">Send WhatsApp Message</a></div></div></section>
    `;
  }

  const footerHtml = `
    <footer class="ws-footer">
      <div class="ws-container">
        <div class="ws-footer-grid">
          <div><h3 style="color:#fff; margin-bottom:0.4rem;">${escapeHtml(config.identity.businessName)}</h3><p style="font-size:0.86rem; color:#94a3b8;">${escapeHtml(config.identity.tagline)}</p></div>
          <div><h4 style="color:#fff; margin-bottom:0.5rem;">Pages</h4><ul style="list-style:none; display:flex; flex-direction:column; gap:0.35rem; font-size:0.86rem;">${navItems.map((i) => `<li><a href="${ctx.pageLink(i.key)}" data-ws-page="${i.key}">${i.label}</a></li>`).join('')}</ul></div>
          <div><h4 style="color:#fff; margin-bottom:0.5rem;">Contact</h4><p style="font-size:0.85rem;">${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}</p><p style="font-size:0.85rem; margin-top:0.3rem;">${escapeHtml(config.contact.mobile)}</p></div>
        </div>
        <div style="border-top:1px solid #334155; padding-top:1rem; font-size:0.78rem; color:#94a3b8; display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
          <span>© ${new Date().getFullYear()} ${escapeHtml(config.identity.businessName)}</span>
          <span>${escapeHtml(config.content.footerText)}</span>
        </div>
      </div>
    </footer>
  `;

  return `${headerHtml}<main>${mainHtml}</main>${footerHtml}`;
}
