import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'clothing-vogue-01',
  identity: {
    businessName: 'vastraLane Fashion & Boutique',
    tagline: 'Ethnic Wear, Casuals & Festive Collections',
    description: 'Clothing store and boutique lookbook demonstration website.',
    establishedYear: '2019'
  },
  contact: {
    mobile: '+91 98262 55667',
    whatsapp: '919826255667',
    email: 'hello@vastralane-demo.example',
    address: '102, Sapphire Arcade, MG Road',
    city: 'Jaipur',
    state: 'Rajasthan',
    pinCode: '302001',
    workingHours: 'Mon – Sun: 11:00 AM – 9:30 PM'
  },
  branding: { primaryColor: '#9f1239', secondaryColor: '#1f2937', accentColor: '#f59e0b', headingFont: 'Playfair Display', bodyFont: 'Inter', borderRadius: '10px' },
  categories: [
    { id: 'cl-1', name: 'Women’s Ethnic & Kurtis', icon: '👘', description: 'Handblock cotton kurtis, festive suits & dupattas.' },
    { id: 'cl-2', name: 'Men’s Casual & Formal', icon: '👔', description: 'Linen shirts, cotton chinos & Nehru jackets.' },
    { id: 'cl-3', name: 'Festive & Wedding Edit', icon: '✨', description: 'Curated celebration ensembles for the whole family.' }
  ],
  products: [
    { id: 'cl-p1', name: 'Jaipuri Cotton Printed Kurti Set', description: 'Breathable pure cotton 3-piece kurti, pant & mulmul dupatta.', category: 'Women’s Ethnic & Kurtis', price: 2199, discountPrice: 1699, featured: true },
    { id: 'cl-p2', name: 'Pure Linen Mandarin Collar Shirt', description: 'Tailored slim-fit summer linen shirt in pastel ivory.', category: 'Men’s Casual & Formal', price: 1899, discountPrice: 1499, featured: true },
    { id: 'cl-p3', name: 'Festive Silk-Blend Nehru Jacket', description: 'Classic textured waistcoat for weddings and celebrations.', category: 'Festive & Wedding Edit', price: 2999, discountPrice: 2499, featured: true },
    { id: 'cl-p4', name: 'Embroidered Festive Anarkali', description: 'Flowy celebration gown with delicate zari border.', category: 'Festive & Wedding Edit', price: 3999, discountPrice: 3299, featured: true }
  ],
  services: [
    { id: 'cl-s1', name: 'In-Store Size Alteration', description: 'Complimentary length and sleeve fitting on all store purchases.', price: 'Complimentary', enquiryText: 'Ask Store' },
    { id: 'cl-s2', name: 'Video Call Shopping Assist', description: 'Browse new arrivals live on WhatsApp video call from home.', price: 'By Appointment', enquiryText: 'Book Video Call' }
  ],
  content: {
    announcementText: 'New Festive Collection Live In-Store • Book a WhatsApp Video Showcase',
    heroBadge: 'Boutique & Apparel Demo',
    heroTitle: 'Timeless Fabrics & Everyday Festive Elegance',
    heroSubtitle: 'Discover handcrafted cottons, tailored menswear, and curated festive collections.',
    aboutTitle: 'Crafted for Comfort & Celebration',
    aboutText: 'Bringing breathable natural fabrics and contemporary silhouettes to your wardrobe.',
    faqs: [{ q: 'Can I check available sizes before visiting?', a: 'Yes! Message us on WhatsApp with the outfit name to confirm your size.' }],
    footerText: 'Demonstration Website • vastraLane Fashion & Boutique'
  }
};

export default {
  id: 'clothing-vogue-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('editorial-luxury', c),
  renderPage: (c, ctx) => renderPresetPage('editorial-luxury', '👕', c, ctx)
};
