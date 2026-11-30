import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'hardware-pro-01',
  identity: {
    businessName: 'Vishwakarma Hardware & Tools',
    tagline: 'Power Tools, Fasteners, Plumbing & Construction Supplies',
    description: 'Complete retail and contractor hardware store demonstration website.',
    establishedYear: '2008'
  },
  contact: {
    mobile: '+91 98930 44556',
    whatsapp: '919893044556',
    email: 'sales@vishwakarmahardware-demo.example',
    address: '88, Loha Mandi Main Road',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452001',
    workingHours: 'Mon – Sat: 9:00 AM – 8:30 PM'
  },
  branding: { primaryColor: '#b45309', secondaryColor: '#18181b', accentColor: '#f59e0b', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '6px' },
  categories: [
    { id: 'hw-1', name: 'Power & Hand Tools', icon: '🛠️', description: 'Drills, angle grinders, wrenches & toolkits.' },
    { id: 'hw-2', name: 'Plumbing & Sanitary', icon: '🚰', description: 'CPVC/UPVC pipes, brass valves & fittings.' },
    { id: 'hw-3', name: 'Doors, Locks & Fasteners', icon: '🔩', description: 'Mortise locks, hinges, screws & anchors.' }
  ],
  products: [
    { id: 'hw-p1', name: '13mm Impact Drill Machine 650W', description: 'Heavy-duty reversible hammer drill with auxiliary handle and depth gauge.', category: 'Power & Hand Tools', price: 2890, discountPrice: 2350, featured: true },
    { id: 'hw-p2', name: '4-Inch Angle Grinder 800W', description: 'Compact metal & tile cutting grinder with protective guard.', category: 'Power & Hand Tools', price: 2450, discountPrice: 1990, featured: true },
    { id: 'hw-p3', name: 'Stainless Steel Mortise Lock Set', description: 'Satin-finish main door lock handle set with 3 brass keys.', category: 'Doors, Locks & Fasteners', price: 1250, discountPrice: 980, featured: true },
    { id: 'hw-p4', name: '24-Piece Socket & Ratchet Kit', description: 'Chrome-vanadium steel socket set in blow-molded case.', category: 'Power & Hand Tools', price: 1600, discountPrice: 1299, featured: true }
  ],
  services: [
    { id: 'hw-s1', name: 'Contractor Bulk Quotations', description: 'Send your site material list on WhatsApp for fast rate estimates.', price: 'Same-Day Quote', enquiryText: 'Send List' },
    { id: 'hw-s2', name: 'Tool Demonstration & Warranty Help', description: 'In-store testing before purchase and authorized service guidance.', price: 'Free Support', enquiryText: 'Ask Store' }
  ],
  content: {
    announcementText: 'Contractor & Retail Hardware Store • Bulk Site Quotes Available on WhatsApp',
    heroBadge: 'Industrial & Retail Hardware',
    heroTitle: 'Built Tough for Contractors, Workshops & Homes',
    heroSubtitle: 'Genuine power tools, architectural hardware, fasteners, and plumbing supplies at fair market rates.',
    aboutTitle: 'Trusted Hardware Partner Since 2008',
    aboutText: 'Serving builders, carpenters, plumbers, and homeowners with reliable tools and building fittings.',
    faqs: [{ q: 'Do you supply bulk orders for construction sites?', a: 'Yes, share your requirement list on WhatsApp for contractor pricing.' }],
    footerText: 'Demonstration Website • Vishwakarma Hardware & Tools'
  }
};

export default {
  id: 'hardware-pro-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('industrial-grid', c),
  renderPage: (c, ctx) => renderPresetPage('industrial-grid', '🛠️', c, ctx)
};
