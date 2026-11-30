import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'kirana-fresh-01',
  identity: {
    businessName: 'Annapurna Super Kirana',
    tagline: 'Daily Groceries, Grains, Dairy & Household Essentials',
    description: 'Neighbourhood general and kirana store demonstration website with WhatsApp home-order enquiry.',
    establishedYear: '2015'
  },
  contact: {
    mobile: '+91 98261 77889',
    whatsapp: '919826177889',
    email: 'orders@annapurnakirana-demo.example',
    address: 'Shop 3, Gulmohar Colony Main Road',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    pinCode: '462039',
    workingHours: 'Mon – Sun: 7:30 AM – 10:00 PM'
  },
  branding: { primaryColor: '#15803d', secondaryColor: '#14532d', accentColor: '#f59e0b', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '12px' },
  categories: [
    { id: 'kr-1', name: 'Atta, Rice & Pulses', icon: '🌾', description: 'Fresh chakki atta, basmati rice & unpolished dals.' },
    { id: 'kr-2', name: 'Cooking Oils & Spices', icon: '🫙', description: 'Cold-pressed oils, pure masalas & dry fruits.' },
    { id: 'kr-3', name: 'Snacks, Dairy & Beverages', icon: '🥛', description: 'Fresh milk, tea, biscuits & family snacks.' }
  ],
  products: [
    { id: 'kr-p1', name: 'Sharbati Whole Wheat Atta (10 Kg)', description: 'Freshly milled MP Sharbati wheat flour for soft rotis.', category: 'Atta, Rice & Pulses', price: 460, discountPrice: 415, featured: true },
    { id: 'kr-p2', name: 'Premium Basmati Rice (5 Kg)', description: 'Aged long-grain aromatic basmati rice.', category: 'Atta, Rice & Pulses', price: 650, discountPrice: 575, featured: true },
    { id: 'kr-p3', name: 'Pure Mustard Oil (1 Litre)', description: 'Kachi ghani mustard oil bottle.', category: 'Cooking Oils & Spices', price: 185, discountPrice: 165, featured: true },
    { id: 'kr-p4', name: 'Monthly Family Ration Combo', description: 'Curated monthly staple pack — enquire for custom list.', category: 'Atta, Rice & Pulses', price: 2499, discountPrice: 2199, featured: true }
  ],
  services: [
    { id: 'kr-s1', name: 'WhatsApp List Home Delivery', description: 'Send your handwritten or typed grocery list on WhatsApp for local delivery.', price: 'Free above ₹500', enquiryText: 'Send Grocery List' },
    { id: 'kr-s2', name: 'Monthly Ration Subscription', description: 'Schedule your monthly staple pack at fixed family rates.', price: 'Monthly Plan', enquiryText: 'Enquire Now' }
  ],
  content: {
    announcementText: 'Fresh Morning Groceries • Send Your List on WhatsApp for Quick Local Delivery',
    heroBadge: 'Neighbourhood Kirana Demo',
    heroTitle: 'Fresh Groceries & Monthly Ration Delivered to Your Door',
    heroSubtitle: 'Quality grains, pulses, spices, dairy, and household essentials at honest neighbourhood prices.',
    aboutTitle: 'Your Friendly Local Kirana Store',
    aboutText: 'Serving local families with handpicked staples, clean packaging, and fast neighbourhood service.',
    faqs: [{ q: 'How do I send my grocery list?', a: 'Click WhatsApp Enquiry and send a photo or text list of items.' }],
    footerText: 'Demonstration Website • Annapurna Super Kirana'
  }
};

export default {
  id: 'kirana-fresh-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('modern-retail', c),
  renderPage: (c, ctx) => renderPresetPage('modern-retail', '🛒', c, ctx)
};
