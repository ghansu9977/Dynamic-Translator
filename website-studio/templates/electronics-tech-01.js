import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'electronics-tech-01',
  identity: {
    businessName: 'TechZone Mobiles & Electronics',
    tagline: 'Smartphones, Laptops, Audio & Quick Repair Hub',
    description: 'Mobile & electronics retail showroom demonstration website.',
    establishedYear: '2017'
  },
  contact: {
    mobile: '+91 98265 99001',
    whatsapp: '919826599001',
    email: 'sales@techzone-demo.example',
    address: 'Ground Floor, Orbit Mall Road, Vijay Nagar',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452010',
    workingHours: 'Mon – Sun: 10:30 AM – 9:30 PM'
  },
  branding: { primaryColor: '#4338ca', secondaryColor: '#0f172a', accentColor: '#06b6d4', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '10px' },
  categories: [
    { id: 'ec-1', name: '5G Smartphones', icon: '📱', description: 'Latest Android & flagship phones with exchange help.' },
    { id: 'ec-2', name: 'Audio & Smartwatches', icon: '🎧', description: 'TWS earbuds, neckbands, speakers & fitness bands.' },
    { id: 'ec-3', name: 'Chargers & Accessories', icon: '🔌', description: 'Fast GaN chargers, tempered glass & MagSafe cases.' }
  ],
  products: [
    { id: 'ec-p1', name: 'ProView 5G Smartphone (8GB/128GB)', description: 'AMOLED 120Hz display, 50MP OIS camera & 5000mAh fast-charge battery (Demo Item).', category: '5G Smartphones', price: 24999, discountPrice: 21999, featured: true },
    { id: 'ec-p2', name: 'ANC Wireless Earbuds Pro', description: 'Active noise cancellation with 36-hour charging case.', category: 'Audio & Smartwatches', price: 3499, discountPrice: 2499, featured: true },
    { id: 'ec-p3', name: 'AMOLED Calling Smartwatch', description: 'Bluetooth calling, step tracker & 7-day battery backup.', category: 'Audio & Smartwatches', price: 4999, discountPrice: 2999, featured: true },
    { id: 'ec-p4', name: '65W GaN Fast Dual-Port Adapter', description: 'Compact USB-C PD charger for phones and laptops.', category: 'Chargers & Accessories', price: 2499, discountPrice: 1799, featured: true }
  ],
  services: [
    { id: 'ec-s1', name: 'Old Phone Exchange Valuation', description: 'Bring your old smartphone for instant exchange value check.', price: 'Instant Check', enquiryText: 'Check Value' },
    { id: 'ec-s2', name: 'Screen & Battery Replacement', description: 'Same-day mobile repair desk for screens, batteries, and ports.', price: '1-Hour Service', enquiryText: 'Book Repair' }
  ],
  content: {
    announcementText: 'Zero-Cost EMI Assistance & Instant Old Phone Exchange Available In-Store',
    heroBadge: 'Mobile & Electronics Demo',
    heroTitle: 'Upgrade to the Latest Smartphones & Smart Tech',
    heroSubtitle: 'Authorized multi-brand mobiles, accessories, smartwatches, and trusted same-day repair desk.',
    aboutTitle: 'Your Neighbourhood Tech Destination',
    aboutText: 'Helping customers choose the right phone and accessories with transparent pricing and local warranty support.',
    faqs: [{ q: 'Can I check phone exchange price on WhatsApp?', a: 'Yes, share your phone model and condition on WhatsApp for an estimate.' }],
    footerText: 'Demonstration Website • TechZone Mobiles & Electronics'
  }
};

export default {
  id: 'electronics-tech-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('electronics-dark', c),
  renderPage: (c, ctx) => renderPresetPage('electronics-dark', '📱', c, ctx)
};
