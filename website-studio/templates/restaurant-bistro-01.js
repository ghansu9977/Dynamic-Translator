import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'restaurant-bistro-01',
  identity: {
    businessName: 'Masala Courtyard Kitchen & Cafe',
    tagline: 'Fresh North Indian, Tandoor & Artisanal Coffee',
    description: 'Restaurant & cafe menu and table enquiry demonstration website.',
    establishedYear: '2021'
  },
  contact: {
    mobile: '+91 98931 22334',
    whatsapp: '919893122334',
    email: 'table@masalacourtyard-demo.example',
    address: 'Plot 9, Scheme 54, Near Meghdoot Garden',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452010',
    workingHours: 'Mon – Sun: 11:00 AM – 11:30 PM'
  },
  branding: { primaryColor: '#c2410c', secondaryColor: '#1c1917', accentColor: '#f59e0b', headingFont: 'Playfair Display', bodyFont: 'Inter', borderRadius: '10px' },
  categories: [
    { id: 'rs-1', name: 'Starters & Tandoor', icon: '🔥', description: 'Charcoal-grilled tikkas, kebabs & crispy platters.' },
    { id: 'rs-2', name: 'Main Course & Thalis', icon: '🍛', description: 'Signature curries, dal makhani & butter naan.' },
    { id: 'rs-3', name: 'Cafe & Desserts', icon: '☕', description: 'Cold brew, masala chai, brownies & gulab jamun.' }
  ],
  products: [
    { id: 'rs-p1', name: 'Smoky Paneer Tikka Platter', description: 'Charcoal-roasted cottage cheese marinated in hung curd & spices.', category: 'Starters & Tandoor', price: 290, discountPrice: 260, featured: true },
    { id: 'rs-p2', name: 'Signature Dal Makhani & 2 Butter Naan', description: 'Slow-simmered 12-hour black lentils with creamy butter finish.', category: 'Main Course & Thalis', price: 360, discountPrice: 320, featured: true },
    { id: 'rs-p3', name: 'Courtyard Special Veg Thali', description: '2 Sabzi, Dal, Pulao, 2 Roti, Raita, Salad & Sweet.', category: 'Main Course & Thalis', price: 340, discountPrice: 299, featured: true },
    { id: 'rs-p4', name: 'Classic Hazelnut Cold Coffee', description: 'Rich espresso blended with chilled milk and roasted hazelnut.', category: 'Cafe & Desserts', price: 180, discountPrice: 159, featured: true }
  ],
  services: [
    { id: 'rs-s1', name: 'Family Table Reservation Enquiry', description: 'Reserve tables for weekend dinners, birthdays, and small gatherings.', price: 'Free Booking', enquiryText: 'Reserve on WhatsApp' },
    { id: 'rs-s2', name: 'Party & Corporate Catering', description: 'Custom bulk food boxes and buffet catering for local events.', price: 'Per-Plate Quote', enquiryText: 'Enquire Catering' }
  ],
  content: {
    announcementText: 'Open Daily 11:00 AM – 11:30 PM • Family Dining & Weekend Table Reservations',
    heroBadge: 'Restaurant & Cafe Demo',
    heroTitle: 'Warm Hospitality, Fresh Spices & Memorable Evenings',
    heroSubtitle: 'Explore our dine-in menu, chef specials, and quick WhatsApp table reservation enquiry.',
    aboutTitle: 'Cooked Fresh, Served with Warmth',
    aboutText: 'A welcoming family dining kitchen and specialty coffee bar crafted for great conversations.',
    faqs: [{ q: 'Can we book a table for 10+ guests?', a: 'Yes, send your date and guest count on WhatsApp for quick confirmation.' }],
    footerText: 'Demonstration Website • Masala Courtyard Kitchen & Cafe'
  }
};

export default {
  id: 'restaurant-bistro-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('bistro-menu', c),
  renderPage: (c, ctx) => renderPresetPage('bistro-menu', '🍽️', c, ctx)
};
