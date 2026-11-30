import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'furniture-craft-01',
  identity: {
    businessName: 'WoodCraft Living & Furniture',
    tagline: 'Solid Sheesham Wood, Sofas & Modular Home Interiors',
    description: 'Furniture showroom and custom order enquiry demonstration website.',
    establishedYear: '2011'
  },
  contact: {
    mobile: '+91 98272 66778',
    whatsapp: '919827266778',
    email: 'studio@woodcraftliving-demo.example',
    address: 'Plot 12, Furniture Market, Dewas Naka',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452010',
    workingHours: 'Mon – Sun: 10:30 AM – 8:30 PM'
  },
  branding: { primaryColor: '#57534e', secondaryColor: '#1c1917', accentColor: '#b45309', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '8px' },
  categories: [
    { id: 'fn-1', name: 'Living Room & Sofas', icon: '🛋️', description: 'L-shape loungers, 3+2 sofa sets & coffee tables.' },
    { id: 'fn-2', name: 'Bedroom & Wardrobes', icon: '🛏️', description: 'Hydraulic storage beds, bedside tables & dressers.' },
    { id: 'fn-3', name: 'Dining & Office', icon: '🪑', description: '6-seater dining sets, study desks & ergonomic chairs.' }
  ],
  products: [
    { id: 'fn-p1', name: 'Teak Finish 6-Seater Dining Set', description: 'Solid wood dining table with 6 cushioned chairs.', category: 'Dining & Office', price: 42000, discountPrice: 35999, featured: true },
    { id: 'fn-p2', name: 'Nordic L-Shape Fabric Sofa', description: 'High-density foam 5-seater sectional sofa in stain-resistant fabric.', category: 'Living Room & Sofas', price: 38500, discountPrice: 32500, featured: true },
    { id: 'fn-p3', name: 'King Size Hydraulic Storage Bed', description: 'Engineered & solid wood frame with smooth hydraulic lift storage.', category: 'Bedroom & Wardrobes', price: 31000, discountPrice: 26900, featured: true },
    { id: 'fn-p4', name: 'Work-From-Home Study Desk', description: 'Minimalist solid-top desk with 2 side drawers.', category: 'Dining & Office', price: 9500, discountPrice: 7999, featured: true }
  ],
  services: [
    { id: 'fn-s1', name: 'Custom Size & Polish Selection', description: 'Customize sofa fabric shades and wood polish to match your home.', price: 'Made to Order', enquiryText: 'Discuss Design' },
    { id: 'fn-s2', name: 'Local Delivery & Assembly', description: 'Careful room-of-choice delivery and carpenter installation.', price: 'Citywide', enquiryText: 'Check Delivery' }
  ],
  content: {
    announcementText: 'Custom Wood Polish & Fabric Shades Available • Visit Our 2-Floor Showroom',
    heroBadge: 'Home & Office Furniture Demo',
    heroTitle: 'Handcrafted Furniture Designed for Everyday Living',
    heroSubtitle: 'Solid wood dining sets, comfortable sofas, and smart storage beds built to last.',
    aboutTitle: 'Craftsmanship Meets Comfort',
    aboutText: 'Creating functional, long-lasting furniture pieces tailored for modern Indian homes.',
    faqs: [{ q: 'Can I customize sofa dimensions for my living room?', a: 'Yes, share your wall measurements on WhatsApp for custom sizing.' }],
    footerText: 'Demonstration Website • WoodCraft Living & Furniture'
  }
};

export default {
  id: 'furniture-craft-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('modern-retail', c),
  renderPage: (c, ctx) => renderPresetPage('modern-retail', '🛋️', c, ctx)
};
