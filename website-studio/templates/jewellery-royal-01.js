import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'jewellery-royal-01',
  identity: {
    businessName: 'Swarna Mahal Jewellers',
    tagline: 'Fine Gold, Silver & Bridal Jewellery Showroom',
    description: 'Elegant jewellery showroom demonstration website.',
    establishedYear: '1998'
  },
  contact: {
    mobile: '+91 98260 88776',
    whatsapp: '919826088776',
    email: 'showroom@swarnamahal-demo.example',
    address: '18, Sarafa Bazaar Main Road',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452002',
    workingHours: 'Tue – Sun: 11:30 AM – 8:30 PM (Monday Closed)'
  },
  branding: { primaryColor: '#92400e', secondaryColor: '#1c1917', accentColor: '#d97706', headingFont: 'Cinzel', bodyFont: 'Inter', borderRadius: '6px' },
  categories: [
    { id: 'jw-1', name: 'Bridal Gold Sets', icon: '👑', description: 'Traditional necklaces, chokers & wedding sets.' },
    { id: 'jw-2', name: 'Daily Wear & Rings', icon: '💍', description: 'Lightweight chains, bangles, tops & rings.' },
    { id: 'jw-3', name: 'Silver & Gift Articles', icon: '🪙', description: 'Silver coins, puja thalis & auspicious gifts.' }
  ],
  products: [
    { id: 'jw-p1', name: 'Heritage Kundan Bridal Necklace', description: 'Handcrafted bridal choker set with matching jhumkas (Design Showcase).', category: 'Bridal Gold Sets', price: 0, discountPrice: 0, featured: true },
    { id: 'jw-p2', name: 'Minimalist Daily Gold Bangles (Pair)', description: '22K-style classic filigree bangles for everyday elegance.', category: 'Daily Wear & Rings', price: 0, discountPrice: 0, featured: true },
    { id: 'jw-p3', name: 'Pure Silver Ganesh-Lakshmi Coin (10g)', description: 'Auspicious festive gifting silver coin in velvet box.', category: 'Silver & Gift Articles', price: 1250, discountPrice: 1150, featured: true }
  ],
  services: [
    { id: 'jw-s1', name: 'Private Bridal Appointment', description: 'Book a dedicated showroom session for wedding jewellery selection.', price: 'By Appointment', enquiryText: 'Book Visit' },
    { id: 'jw-s2', name: 'Custom Design Order', description: 'Bring your reference design for custom craftsmanship.', price: 'Custom Quote', enquiryText: 'Enquire' }
  ],
  content: {
    announcementText: 'Book a Private Bridal Jewellery Viewing • Visit Our Sarafa Showroom',
    heroBadge: 'Fine Jewellery Showcase',
    heroTitle: 'Timeless Craftsmanship for Life’s Precious Moments',
    heroSubtitle: 'Explore bridal heritage sets, lightweight daily wear, and auspicious silver gifts.',
    aboutTitle: 'A Legacy of Trust Since 1998',
    aboutText: 'Celebrating family traditions with transparent billing and bespoke bridal collections.',
    faqs: [{ q: 'How can I enquire about today’s rates or custom orders?', a: 'Click WhatsApp Enquiry or call our showroom desk directly.' }],
    footerText: 'Demonstration Website • Swarna Mahal Jewellers'
  }
};

export default {
  id: 'jewellery-royal-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('editorial-luxury', c),
  renderPage: (c, ctx) => renderPresetPage('editorial-luxury', '💎', c, ctx)
};
