/**
 * RozgarTools Website Studio — Template: medical-modern-01
 * Original clinical storefront layout for Medical Store / Pharmacy (WS-C01).
 */

import { MEDICAL_DEFAULT_CONFIG } from '../data/medical-default.js';
import { escapeHtml, sanitizeUrl, buildWhatsAppUrl } from '../security/sanitizer.js';

function getStyles(config) {
  return `
    .med-announce {
      background: var(--ws-primary);
      color: #ffffff;
      font-size: 0.82rem;
      font-weight: 500;
      text-align: center;
      padding: 0.45rem 1rem;
    }
    .med-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
    }
    .med-nav-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      min-height: 68px;
      padding: 0.5rem 0;
    }
    .med-brand {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 800;
      font-size: clamp(0.95rem, 3.2vw, 1.15rem);
      color: var(--ws-secondary);
      min-width: 0;
      flex: 1;
    }
    .med-brand span:last-child {
      overflow-wrap: anywhere;
      line-height: 1.2;
    }
    .med-brand-mark {
      width: 38px;
      height: 38px;
      border-radius: var(--ws-radius);
      background: var(--ws-primary);
      color: #ffffff;
      display: grid;
      place-items: center;
      font-size: 1.25rem;
      flex-shrink: 0;
      overflow: hidden;
    }
    .med-brand-mark img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .med-nav-links {
      display: flex;
      align-items: center;
      gap: 1.35rem;
      list-style: none;
    }
    .med-nav-links a {
      font-size: 0.92rem;
      font-weight: 600;
      color: #334155;
      transition: color 0.15s;
    }
    .med-nav-links a:hover, .med-nav-links a.active {
      color: var(--ws-primary);
    }
    .med-nav-cta {
      background: var(--ws-primary);
      color: #ffffff !important;
      padding: 0.5rem 1rem;
      border-radius: var(--ws-radius);
      font-size: 0.86rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .med-hamburger {
      display: none;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0.4rem 0.65rem;
      font-size: 1.1rem;
      cursor: pointer;
    }
    @media (max-width: 820px) {
      .med-hamburger { display: inline-flex; }
      .med-nav-links {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: #ffffff;
        flex-direction: column;
        align-items: flex-start;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid #e2e8f0;
        gap: 0.85rem;
      }
      .med-nav-links.open { display: flex; }
    }
    .med-hero {
      background: linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%);
      padding: 3rem 0;
      border-bottom: 1px solid #e2e8f0;
    }
    .med-hero-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 2.25rem;
      align-items: center;
    }
    @media (max-width: 820px) {
      .med-hero-grid { grid-template-columns: 1fr; }
    }
    .med-badge {
      display: inline-block;
      background: #ccfbf1;
      color: #0f766e;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.3rem 0.8rem;
      border-radius: 999px;
      margin-bottom: 0.85rem;
    }
    .med-hero h1 {
      font-size: clamp(1.75rem, 3.6vw, 2.65rem);
      color: var(--ws-secondary);
      margin-bottom: 0.9rem;
    }
    .med-hero p {
      color: #475569;
      font-size: 1.02rem;
      margin-bottom: 1.4rem;
    }
    .med-btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .med-btn-primary {
      background: var(--ws-primary);
      color: #ffffff;
      padding: 0.75rem 1.35rem;
      border-radius: var(--ws-radius);
      font-weight: 700;
      font-size: 0.92rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .med-btn-outline {
      background: #ffffff;
      color: var(--ws-primary);
      border: 1.5px solid var(--ws-primary);
      padding: 0.72rem 1.25rem;
      border-radius: var(--ws-radius);
      font-weight: 700;
      font-size: 0.92rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .med-hero-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: calc(var(--ws-radius) + 4px);
      padding: 1.5rem;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    }
    .med-hero-banner-img {
      width: 100%;
      height: 240px;
      object-fit: cover;
      border-radius: var(--ws-radius);
      margin-bottom: 1rem;
    }
    .med-section {
      padding: 2.75rem 0;
    }
    .med-section-alt {
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      border-bottom: 1px solid #e2e8f0;
    }
    .med-sec-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .med-sec-head h2 {
      font-size: 1.55rem;
      color: var(--ws-secondary);
    }
    .med-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.25rem;
    }
    .med-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.15rem;
    }
    @media (max-width: 900px) {
      .med-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .med-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 560px) {
      .med-grid-4, .med-grid-3 { grid-template-columns: 1fr; }
    }
    .med-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: var(--ws-radius);
      padding: 1.15rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .med-prod-img {
      width: 100%;
      height: 155px;
      background: #f1f5f9;
      border-radius: 8px;
      display: grid;
      place-items: center;
      margin-bottom: 0.85rem;
      overflow: hidden;
      font-size: 2.25rem;
      color: var(--ws-primary);
    }
    .med-prod-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .med-price-row {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
      margin: 0.6rem 0;
    }
    .med-price-now {
      font-weight: 800;
      font-size: 1.05rem;
      color: var(--ws-primary);
    }
    .med-price-old {
      font-size: 0.82rem;
      color: #94a3b8;
      text-decoration: line-through;
    }
    .med-stock {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 0.18rem 0.55rem;
      border-radius: 999px;
      display: inline-block;
      margin-bottom: 0.45rem;
    }
    .med-stock.in { background: #dcfce7; color: #166534; }
    .med-stock.out { background: #fee2e2; color: #991b1b; }
    .med-filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-bottom: 1.25rem;
      align-items: center;
    }
    .med-search-input {
      flex: 1;
      min-width: 210px;
      padding: 0.6rem 0.9rem;
      border: 1px solid #cbd5e1;
      border-radius: var(--ws-radius);
      font-size: 0.9rem;
    }
    .med-cat-pill {
      padding: 0.45rem 0.85rem;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }
    .med-cat-pill.active {
      background: var(--ws-primary);
      color: #ffffff;
      border-color: var(--ws-primary);
    }
    .med-faq-item {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: var(--ws-radius);
      padding: 1rem 1.15rem;
      margin-bottom: 0.75rem;
    }
    .med-footer {
      background: var(--ws-secondary);
      color: #cbd5e1;
      padding: 2.5rem 0 1.5rem;
      margin-top: 2rem;
    }
    .med-footer-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr;
      gap: 2rem;
      margin-bottom: 1.5rem;
    }
    @media (max-width: 760px) {
      .med-footer-grid { grid-template-columns: 1fr; }
    }
  `;
}

function renderHeader(config, ctx) {
  const logoSrc = ctx.resolveImage(config.identity.logoDataUrl);
  const waHref = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, I have an enquiry.`);
  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'products', label: 'Products' },
    { key: 'services', label: 'Services' },
    { key: 'about', label: 'About Us' },
    { key: 'contact', label: 'Contact' }
  ];

  return `
    ${config.sections.announcementBar ? `<div class="med-announce">${escapeHtml(config.content.announcementText)}</div>` : ''}
    <header class="med-header">
      <div class="ws-container med-nav-row">
        <a href="${ctx.pageLink('home')}" data-ws-page="home" class="med-brand">
          <span class="med-brand-mark">
            ${logoSrc ? `<img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(config.identity.businessName)} logo">` : '✚'}
          </span>
          <span>${escapeHtml(config.identity.businessName)}</span>
        </a>
        <button type="button" id="ws-mobile-toggle" class="med-hamburger" aria-label="Toggle menu">☰</button>
        <ul id="ws-nav-links" class="med-nav-links">
          ${navItems.map((item) => `<li><a href="${ctx.pageLink(item.key)}" data-ws-page="${item.key}" class="${ctx.page === item.key ? 'active' : ''}">${item.label}</a></li>`).join('')}
          <li><a href="${waHref}" target="_blank" rel="noopener noreferrer" class="med-nav-cta">WhatsApp Enquiry</a></li>
        </ul>
      </div>
    </header>
  `;
}

function renderFooter(config, ctx) {
  const waHref = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, I would like to connect.`);
  return `
    <footer class="med-footer">
      <div class="ws-container">
        <div class="med-footer-grid">
          <div>
            <h3 style="color:#fff; margin-bottom:0.5rem;">${escapeHtml(config.identity.businessName)}</h3>
            <p style="font-size:0.88rem; color:#94a3b8;">${escapeHtml(config.identity.tagline)}</p>
            <p style="font-size:0.85rem; margin-top:0.75rem;">🕒 ${escapeHtml(config.contact.workingHours)}</p>
          </div>
          <div>
            <h4 style="color:#fff; margin-bottom:0.65rem;">Quick Links</h4>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:0.4rem; font-size:0.88rem;">
              <li><a href="${ctx.pageLink('home')}" data-ws-page="home">Home</a></li>
              <li><a href="${ctx.pageLink('products')}" data-ws-page="products">Healthcare Products</a></li>
              <li><a href="${ctx.pageLink('services')}" data-ws-page="services">Store Services</a></li>
              <li><a href="${ctx.pageLink('about')}" data-ws-page="about">About Us</a></li>
              <li><a href="${ctx.pageLink('contact')}" data-ws-page="contact">Contact & Hours</a></li>
            </ul>
          </div>
          <div>
            <h4 style="color:#fff; margin-bottom:0.65rem;">Store Contact</h4>
            <p style="font-size:0.86rem;">📍 ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)} - ${escapeHtml(config.contact.pinCode)}</p>
            <p style="font-size:0.86rem; margin-top:0.4rem;">📞 <a href="${sanitizeUrl(`tel:${config.contact.mobile}`)}">${escapeHtml(config.contact.mobile)}</a></p>
            <p style="font-size:0.86rem; margin-top:0.4rem;">💬 <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color:#5eead4;">Chat on WhatsApp</a></p>
          </div>
        </div>
        <div style="border-top:1px solid #334155; padding-top:1rem; font-size:0.8rem; color:#94a3b8; display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
          <span>© ${new Date().getFullYear()} ${escapeHtml(config.identity.businessName)}</span>
          <span>${escapeHtml(config.content.footerText)}</span>
        </div>
      </div>
    </footer>
  `;
}

function renderProductCard(prod, config, ctx) {
  const imgSrc = ctx.resolveImage(prod.image);
  const waHref = buildWhatsAppUrl(
    config.contact.whatsapp,
    `Hello ${config.identity.businessName}, I want to enquire about: ${prod.name}`
  );
  return `
    <article class="med-card" data-ws-product-card data-ws-cat-val="${escapeHtml(prod.category)}">
      <div>
        <div class="med-prod-img">
          ${imgSrc ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(prod.name)}">` : '💊'}
        </div>
        <span class="med-stock ${prod.inStock ? 'in' : 'out'}">${prod.inStock ? 'Available' : 'Ask Store'}</span>
        <h3 style="font-size:1rem; color:#0f172a; margin-bottom:0.35rem;">${escapeHtml(prod.name)}</h3>
        <p style="font-size:0.82rem; color:#64748b;">${escapeHtml(prod.description)}</p>
      </div>
      <div>
        <div class="med-price-row">
          <span class="med-price-now">₹${escapeHtml(prod.discountPrice || prod.price)}</span>
          ${prod.discountPrice && prod.discountPrice < prod.price ? `<span class="med-price-old">₹${escapeHtml(prod.price)}</span>` : ''}
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <a href="${ctx.pageLink('product-details', prod.id)}" data-ws-page="product-details" data-ws-product="${escapeHtml(prod.id)}" class="med-btn-outline" style="padding:0.45rem 0.7rem; font-size:0.78rem; flex:1; justify-content:center;">Details</a>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="med-btn-primary" style="padding:0.45rem 0.7rem; font-size:0.78rem; flex:1; justify-content:center;">Enquire</a>
        </div>
      </div>
    </article>
  `;
}

function renderPage(config, ctx) {
  const page = ctx.page || 'home';
  const waMain = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, I have a store enquiry.`);
  const heroImg = ctx.resolveImage(config.content.heroBannerUrl);

  let mainContent = '';

  if (page === 'home') {
    const featuredProducts = config.products.filter((p) => p.featured).slice(0, 4);
    const displayProducts = featuredProducts.length ? featuredProducts : config.products.slice(0, 4);

    mainContent = `
      ${config.sections.hero ? `
      <section class="med-hero">
        <div class="ws-container med-hero-grid">
          <div>
            <span class="med-badge">${escapeHtml(config.content.heroBadge)}</span>
            <h1>${escapeHtml(config.content.heroTitle)}</h1>
            <p>${escapeHtml(config.content.heroSubtitle)}</p>
            <div class="med-btn-row">
              <a href="${waMain}" target="_blank" rel="noopener noreferrer" class="med-btn-primary">💬 WhatsApp Store Enquiry</a>
              <a href="${ctx.pageLink('products')}" data-ws-page="products" class="med-btn-outline">Browse Products →</a>
            </div>
          </div>
          <div class="med-hero-card">
            ${heroImg ? `<img src="${escapeHtml(heroImg)}" alt="${escapeHtml(config.identity.businessName)}" class="med-hero-banner-img">` : ''}
            <h3 style="font-size:1.05rem; color:#0f172a; margin-bottom:0.5rem;">Store Quick Info</h3>
            <p style="font-size:0.88rem; color:#475569; margin-bottom:0.5rem;">📍 ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}</p>
            <p style="font-size:0.88rem; color:#475569; margin-bottom:0.5rem;">🕒 ${escapeHtml(config.contact.workingHours)}</p>
            <p style="font-size:0.88rem; color:#0f766e; font-weight:700;">📞 ${escapeHtml(config.contact.mobile)}</p>
          </div>
        </div>
      </section>` : ''}

      ${config.sections.categories && config.categories.length ? `
      <section class="med-section">
        <div class="ws-container">
          <div class="med-sec-head">
            <div>
              <h2>Healthcare & Wellness Categories</h2>
              <p style="color:#64748b; font-size:0.92rem;">Explore everyday pharmacy & personal care sections</p>
            </div>
            <a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:700; font-size:0.9rem;">View All Products →</a>
          </div>
          <div class="med-grid-3">
            ${config.categories.map((cat) => `
              <div class="med-card">
                <div style="font-size:1.75rem; margin-bottom:0.45rem;">${escapeHtml(cat.icon)}</div>
                <h3 style="font-size:1rem; margin-bottom:0.25rem;">${escapeHtml(cat.name)}</h3>
                <p style="font-size:0.84rem; color:#64748b;">${escapeHtml(cat.description)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.featuredProducts && displayProducts.length ? `
      <section class="med-section med-section-alt">
        <div class="ws-container">
          <div class="med-sec-head">
            <h2>Featured Store Products</h2>
            <a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:700; font-size:0.9rem;">All Products (${config.products.length}) →</a>
          </div>
          <div class="med-grid-4">
            ${displayProducts.map((p) => renderProductCard(p, config, ctx)).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.offers && config.content.offers.length ? `
      <section class="med-section">
        <div class="ws-container">
          <div class="med-sec-head"><h2>Store Offers & Highlights</h2></div>
          <div class="med-grid-3">
            ${config.content.offers.map((o) => `
              <div class="med-card" style="border-left:4px solid var(--ws-accent); background:#fffbeb;">
                <span style="font-size:0.72rem; font-weight:800; color:#b45309; margin-bottom:0.35rem;">${escapeHtml(o.badge)}</span>
                <h3 style="font-size:1.05rem; margin-bottom:0.3rem;">${escapeHtml(o.title)}</h3>
                <p style="font-size:0.85rem; color:#78350f;">${escapeHtml(o.subtitle)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.services && config.services.length ? `
      <section class="med-section med-section-alt">
        <div class="ws-container">
          <div class="med-sec-head">
            <h2>Customer Services</h2>
            <a href="${ctx.pageLink('services')}" data-ws-page="services" style="color:var(--ws-primary); font-weight:700; font-size:0.9rem;">All Services →</a>
          </div>
          <div class="med-grid-3">
            ${config.services.map((s) => `
              <div class="med-card">
                <div>
                  <h3 style="font-size:1.05rem; margin-bottom:0.4rem;">${escapeHtml(s.name)}</h3>
                  <p style="font-size:0.86rem; color:#64748b; margin-bottom:0.75rem;">${escapeHtml(s.description)}</p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; border-top:1px solid #f1f5f9; padding-top:0.75rem;">
                  <span style="font-size:0.8rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(s.price)}</span>
                  <a href="${buildWhatsAppUrl(config.contact.whatsapp, `Hello, I want to enquire about ${s.name}`)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem; font-weight:700; color:var(--ws-primary);">${escapeHtml(s.enquiryText)} →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>` : ''}

      ${config.sections.about ? `
      <section class="med-section">
        <div class="ws-container med-hero-grid">
          <div>
            <h2 style="font-size:1.6rem; margin-bottom:0.75rem;">${escapeHtml(config.content.aboutTitle)}</h2>
            <p style="color:#475569; margin-bottom:1rem;">${escapeHtml(config.content.aboutText)}</p>
            <a href="${ctx.pageLink('about')}" data-ws-page="about" class="med-btn-outline">Read More About Us</a>
          </div>
          ${config.sections.hours ? `
          <div class="med-hero-card">
            <h3 style="margin-bottom:0.65rem;">🕒 Working Hours & Location</h3>
            <p style="font-size:0.9rem; color:#334155; margin-bottom:0.5rem;">${escapeHtml(config.contact.workingHours)}</p>
            <p style="font-size:0.9rem; color:#475569; margin-bottom:0.85rem;">${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}, ${escapeHtml(config.contact.state)} - ${escapeHtml(config.contact.pinCode)}</p>
            ${config.contact.googleMapsUrl ? `<a href="${sanitizeUrl(config.contact.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="med-btn-primary">📍 Open in Google Maps</a>` : ''}
          </div>` : ''}
        </div>
      </section>` : ''}

      ${config.sections.faq && config.content.faqs.length ? `
      <section class="med-section med-section-alt">
        <div class="ws-container">
          <div class="med-sec-head"><h2>Frequently Asked Questions</h2></div>
          ${config.content.faqs.map((f) => `
            <div class="med-faq-item">
              <h3 style="font-size:0.98rem; color:#0f172a; margin-bottom:0.35rem;">${escapeHtml(f.q)}</h3>
              <p style="font-size:0.88rem; color:#475569;">${escapeHtml(f.a)}</p>
            </div>
          `).join('')}
        </div>
      </section>` : ''}
    `;
  } else if (page === 'products') {
    const uniqueCats = Array.from(new Set(config.products.map((p) => p.category).filter(Boolean)));
    mainContent = `
      <section class="med-section">
        <div class="ws-container">
          <div class="med-sec-head">
            <div>
              <h1>Healthcare & Wellness Catalogue</h1>
              <p style="color:#64748b; font-size:0.92rem;">Search products or filter by category. Click Enquire for WhatsApp availability.</p>
            </div>
          </div>
          <div class="med-filter-bar">
            <input type="search" id="ws-product-search" class="med-search-input" placeholder="Search products...">
            <button type="button" class="med-cat-pill active" data-ws-cat="all">All (${config.products.length})</button>
            ${uniqueCats.map((c) => `<button type="button" class="med-cat-pill" data-ws-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          </div>
          <div class="med-grid-4">
            ${config.products.map((p) => renderProductCard(p, config, ctx)).join('')}
          </div>
        </div>
      </section>
    `;
  } else if (page === 'product-details') {
    const prod = config.products.find((p) => p.id === ctx.activeProductId) || config.products[0];
    if (!prod) {
      mainContent = `<section class="med-section"><div class="ws-container"><p>No products configured.</p></div></section>`;
    } else {
      const imgSrc = ctx.resolveImage(prod.image);
      const waProd = buildWhatsAppUrl(config.contact.whatsapp, `Hello ${config.identity.businessName}, please confirm availability for ${prod.name}.`);
      mainContent = `
        <section class="med-section">
          <div class="ws-container">
            <p style="margin-bottom:1rem;"><a href="${ctx.pageLink('products')}" data-ws-page="products" style="color:var(--ws-primary); font-weight:600;">← Back to Products</a></p>
            <div class="med-hero-grid">
              <div class="med-prod-img" style="height:320px;">
                ${imgSrc ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(prod.name)}">` : '💊'}
              </div>
              <div>
                <span class="med-badge">${escapeHtml(prod.category)}</span>
                <h1 style="font-size:1.85rem; margin-bottom:0.65rem;">${escapeHtml(prod.name)}</h1>
                <div class="med-price-row">
                  <span class="med-price-now" style="font-size:1.5rem;">₹${escapeHtml(prod.discountPrice || prod.price)}</span>
                  ${prod.discountPrice && prod.discountPrice < prod.price ? `<span class="med-price-old">₹${escapeHtml(prod.price)}</span>` : ''}
                </div>
                <p style="color:#475569; margin:1rem 0 1.5rem;">${escapeHtml(prod.description)}</p>
                <a href="${waProd}" target="_blank" rel="noopener noreferrer" class="med-btn-primary">💬 Enquire on WhatsApp</a>
                <p style="font-size:0.8rem; color:#64748b; margin-top:1rem;">Note: Product listing is for store demonstration & availability enquiry.</p>
              </div>
            </div>
          </div>
        </section>
      `;
    }
  } else if (page === 'services') {
    mainContent = `
      <section class="med-section">
        <div class="ws-container">
          <div class="med-sec-head">
            <div>
              <h1>Pharmacy & Customer Services</h1>
              <p style="color:#64748b;">Helpful store assistance for your family’s routine wellness needs.</p>
            </div>
          </div>
          <div class="med-grid-3">
            ${config.services.map((s) => `
              <div class="med-card">
                <div>
                  <h2 style="font-size:1.15rem; margin-bottom:0.5rem;">${escapeHtml(s.name)}</h2>
                  <p style="font-size:0.9rem; color:#475569; margin-bottom:1rem;">${escapeHtml(s.description)}</p>
                </div>
                <a href="${buildWhatsAppUrl(config.contact.whatsapp, `Hello, enquiry about ${s.name}`)}" target="_blank" rel="noopener noreferrer" class="med-btn-primary" style="justify-content:center;">${escapeHtml(s.enquiryText)}</a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  } else if (page === 'about') {
    mainContent = `
      <section class="med-section">
        <div class="ws-container" style="max-width:860px;">
          <span class="med-badge">Est. ${escapeHtml(config.identity.establishedYear)}</span>
          <h1 style="font-size:2rem; margin-bottom:1rem;">${escapeHtml(config.content.aboutTitle)}</h1>
          <p style="color:#334155; font-size:1.02rem; margin-bottom:1.5rem;">${escapeHtml(config.content.aboutText)}</p>
          <div class="med-hero-card">
            <h3 style="margin-bottom:0.5rem;">Store Leadership & Hours</h3>
            ${config.identity.ownerName ? `<p style="font-size:0.92rem; margin-bottom:0.4rem;"><strong>Managed By:</strong> ${escapeHtml(config.identity.ownerName)}</p>` : ''}
            <p style="font-size:0.92rem; margin-bottom:0.4rem;"><strong>Working Hours:</strong> ${escapeHtml(config.contact.workingHours)}</p>
            <p style="font-size:0.92rem;"><strong>Location:</strong> ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}</p>
          </div>
        </div>
      </section>
    `;
  } else if (page === 'contact') {
    mainContent = `
      <section class="med-section">
        <div class="ws-container med-hero-grid">
          <div>
            <h1 style="font-size:1.9rem; margin-bottom:0.75rem;">Contact ${escapeHtml(config.identity.businessName)}</h1>
            <p style="color:#475569; margin-bottom:1.25rem;">Visit our store or reach out directly on phone/WhatsApp during working hours.</p>
            <div class="med-hero-card">
              <p style="margin-bottom:0.65rem;"><strong>📍 Address:</strong> ${escapeHtml(config.contact.address)}, ${escapeHtml(config.contact.city)}, ${escapeHtml(config.contact.state)} - ${escapeHtml(config.contact.pinCode)}</p>
              <p style="margin-bottom:0.65rem;"><strong>📞 Phone:</strong> <a href="${sanitizeUrl(`tel:${config.contact.mobile}`)}">${escapeHtml(config.contact.mobile)}</a></p>
              <p style="margin-bottom:0.65rem;"><strong>✉️ Email:</strong> ${escapeHtml(config.contact.email)}</p>
              <p style="margin-bottom:1rem;"><strong>🕒 Hours:</strong> ${escapeHtml(config.contact.workingHours)}</p>
              <div class="med-btn-row">
                <a href="${waMain}" target="_blank" rel="noopener noreferrer" class="med-btn-primary">💬 WhatsApp Enquiry</a>
                ${config.contact.googleMapsUrl ? `<a href="${sanitizeUrl(config.contact.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="med-btn-outline">📍 Google Maps</a>` : ''}
              </div>
            </div>
          </div>
          <div class="med-hero-card">
            <h2 style="font-size:1.25rem; margin-bottom:0.75rem;">Quick Store Enquiry (Demo)</h2>
            <p style="font-size:0.86rem; color:#64748b; margin-bottom:1rem;">This demonstration form redirects your enquiry to WhatsApp or shows a demo notice.</p>
            <a href="${waMain}" target="_blank" rel="noopener noreferrer" class="med-btn-primary" style="width:100%; justify-content:center;">Send Message on WhatsApp</a>
          </div>
        </div>
      </section>
    `;
  }

  return `${renderHeader(config, ctx)}<main>${mainContent}</main>${renderFooter(config, ctx)}`;
}

export default {
  id: 'medical-modern-01',
  name: 'Shree Healthcare Modern',
  categoryId: 'WS-C01',
  defaultConfig: MEDICAL_DEFAULT_CONFIG,
  getStyles,
  renderPage
};
