/**
 * RozgarTools Website Studio — BusinessConfig v1.0 Schema & Normalizer (WS-03)
 * Provides a uniform, validated data model shared across all templates and the editor.
 */

import {
  sanitizeHexColor,
  sanitizeFont,
  sanitizeBorderRadius,
  sanitizeImageSrc,
  sanitizeUrl,
  sanitizeJsonValue
} from '../security/sanitizer.js';

export const SCHEMA_VERSION = '1.0';

export function createEmptyBusinessConfig(templateId = 'medical-modern-01') {
  return {
    schemaVersion: SCHEMA_VERSION,
    templateId,
    identity: {
      businessName: 'Your Business Name',
      tagline: 'Quality Products & Trusted Local Service',
      description: 'Demonstration website created with RozgarTools Website Studio.',
      logoDataUrl: '',
      faviconDataUrl: '',
      ownerName: '',
      ownerPhotoDataUrl: '',
      establishedYear: '2020'
    },
    contact: {
      mobile: '+91 98765 43210',
      altMobile: '',
      whatsapp: '919876543210',
      email: 'info@example.com',
      address: 'Shop 12, Main Market Road',
      city: 'Indore',
      state: 'Madhya Pradesh',
      pinCode: '452001',
      googleMapsUrl: '',
      workingHours: 'Mon–Sat: 9:00 AM – 9:00 PM'
    },
    branding: {
      primaryColor: '#0f766e',
      secondaryColor: '#0f172a',
      accentColor: '#f59e0b',
      backgroundColor: '#ffffff',
      headingFont: 'Outfit',
      bodyFont: 'Inter',
      buttonStyle: 'rounded',
      borderRadius: '10px',
      layoutVariant: 'modern-clean'
    },
    sections: {
      announcementBar: true,
      hero: true,
      categories: true,
      featuredProducts: true,
      services: true,
      offers: true,
      about: true,
      hours: true,
      faq: true,
      contact: true
    },
    pages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    categories: [],
    products: [],
    services: [],
    content: {
      announcementText: 'Welcome! Open Today • Call or WhatsApp for Product Availability',
      heroBadge: 'Local Store Demonstration',
      heroTitle: 'Trusted Quality & Personal Care',
      heroSubtitle: 'Explore our curated products and services. Contact us directly on WhatsApp for quick assistance.',
      heroBannerUrl: '',
      offers: [],
      aboutTitle: 'About Our Store',
      aboutText: 'We are committed to serving our local community with genuine products and transparent pricing.',
      gallery: [],
      faqs: [],
      testimonials: [],
      socialLinks: {
        instagram: '',
        facebook: '',
        youtube: ''
      },
      footerText: 'Demonstration website generated for client presentation.'
    }
  };
}

function normalizeProduct(item, idx) {
  const p = item && typeof item === 'object' ? item : {};
  const price = Number(p.price);
  const discountPrice = Number(p.discountPrice);
  return {
    id: String(p.id || `prod-${idx + 1}`).slice(0, 40),
    name: String(p.name || 'Product Item').slice(0, 120),
    description: String(p.description || '').slice(0, 400),
    image: sanitizeImageSrc(p.image),
    category: String(p.category || 'General').slice(0, 60),
    price: Number.isFinite(price) && price >= 0 ? price : 0,
    discountPrice: Number.isFinite(discountPrice) && discountPrice >= 0 ? discountPrice : 0,
    inStock: p.inStock !== false,
    featured: Boolean(p.featured)
  };
}

function normalizeService(item, idx) {
  const s = item && typeof item === 'object' ? item : {};
  return {
    id: String(s.id || `srv-${idx + 1}`).slice(0, 40),
    name: String(s.name || 'Store Service').slice(0, 120),
    description: String(s.description || '').slice(0, 400),
    image: sanitizeImageSrc(s.image),
    price: String(s.price || 'On Enquiry').slice(0, 60),
    enquiryText: String(s.enquiryText || 'Enquire on WhatsApp').slice(0, 60)
  };
}

/**
 * Merge partial/untrusted config onto template defaults and sanitize every field.
 * @param {object} rawInput
 * @param {object} [templateDefaults]
 * @returns {object}
 */
export function normalizeBusinessConfig(rawInput, templateDefaults = {}) {
  const base = createEmptyBusinessConfig(templateDefaults.templateId || 'medical-modern-01');
  const cleanDefaults = sanitizeJsonValue(templateDefaults) || {};
  const cleanInput = sanitizeJsonValue(rawInput) || {};

  const mergeObj = (a, b, c) => ({ ...(a || {}), ...(b || {}), ...(c || {}) });

  const identity = mergeObj(base.identity, cleanDefaults.identity, cleanInput.identity);
  const contact = mergeObj(base.contact, cleanDefaults.contact, cleanInput.contact);
  const branding = mergeObj(base.branding, cleanDefaults.branding, cleanInput.branding);
  const sections = mergeObj(base.sections, cleanDefaults.sections, cleanInput.sections);
  const content = mergeObj(base.content, cleanDefaults.content, cleanInput.content);
  content.socialLinks = mergeObj(
    base.content.socialLinks,
    cleanDefaults.content?.socialLinks,
    cleanInput.content?.socialLinks
  );

  // Sanitize sensitive visual/URL fields
  identity.logoDataUrl = sanitizeImageSrc(identity.logoDataUrl);
  identity.faviconDataUrl = sanitizeImageSrc(identity.faviconDataUrl);
  identity.ownerPhotoDataUrl = sanitizeImageSrc(identity.ownerPhotoDataUrl);

  contact.googleMapsUrl = contact.googleMapsUrl ? sanitizeUrl(contact.googleMapsUrl, '') : '';

  branding.primaryColor = sanitizeHexColor(branding.primaryColor, base.branding.primaryColor);
  branding.secondaryColor = sanitizeHexColor(branding.secondaryColor, base.branding.secondaryColor);
  branding.accentColor = sanitizeHexColor(branding.accentColor, base.branding.accentColor);
  branding.backgroundColor = sanitizeHexColor(branding.backgroundColor, base.branding.backgroundColor);
  branding.headingFont = sanitizeFont(branding.headingFont, 'Outfit');
  branding.bodyFont = sanitizeFont(branding.bodyFont, 'Inter');
  branding.borderRadius = sanitizeBorderRadius(branding.borderRadius, '10px');

  content.heroBannerUrl = sanitizeImageSrc(content.heroBannerUrl);
  content.socialLinks.instagram = content.socialLinks.instagram ? sanitizeUrl(content.socialLinks.instagram, '') : '';
  content.socialLinks.facebook = content.socialLinks.facebook ? sanitizeUrl(content.socialLinks.facebook, '') : '';
  content.socialLinks.youtube = content.socialLinks.youtube ? sanitizeUrl(content.socialLinks.youtube, '') : '';

  const rawProducts = Array.isArray(cleanInput.products)
    ? cleanInput.products
    : Array.isArray(cleanDefaults.products)
      ? cleanDefaults.products
      : [];

  const rawServices = Array.isArray(cleanInput.services)
    ? cleanInput.services
    : Array.isArray(cleanDefaults.services)
      ? cleanDefaults.services
      : [];

  const rawCategories = Array.isArray(cleanInput.categories)
    ? cleanInput.categories
    : Array.isArray(cleanDefaults.categories)
      ? cleanDefaults.categories
      : [];

  const rawFaqs = Array.isArray(content.faqs) ? content.faqs : [];
  const rawOffers = Array.isArray(content.offers) ? content.offers : [];

  content.faqs = rawFaqs.slice(0, 20).map((f) => ({
    q: String(f?.q || '').slice(0, 200),
    a: String(f?.a || '').slice(0, 600)
  })).filter((f) => f.q && f.a);

  content.offers = rawOffers.slice(0, 10).map((o) => ({
    title: String(o?.title || '').slice(0, 100),
    subtitle: String(o?.subtitle || '').slice(0, 200),
    badge: String(o?.badge || 'OFFER').slice(0, 30)
  })).filter((o) => o.title);

  return {
    schemaVersion: SCHEMA_VERSION,
    templateId: String(cleanInput.templateId || cleanDefaults.templateId || base.templateId),
    identity,
    contact,
    branding,
    sections,
    pages: Array.isArray(cleanDefaults.pages) ? cleanDefaults.pages : base.pages,
    categories: rawCategories.slice(0, 24).map((c, idx) => ({
      id: String(c?.id || `cat-${idx + 1}`),
      name: String(c?.name || 'Category').slice(0, 60),
      icon: String(c?.icon || '📦').slice(0, 8),
      description: String(c?.description || '').slice(0, 160)
    })),
    products: rawProducts.slice(0, 100).map(normalizeProduct),
    services: rawServices.slice(0, 50).map(normalizeService),
    content
  };
}
