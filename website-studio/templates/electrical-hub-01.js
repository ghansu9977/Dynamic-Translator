import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'electrical-hub-01',
  identity: {
    businessName: 'Shakti Electricals & Lighting',
    tagline: 'Wires, Modular Switches, LED Lights & Fans Showroom',
    description: 'Electrical supplies showroom and contractor enquiry demonstration website.',
    establishedYear: '2012'
  },
  contact: {
    mobile: '+91 98270 33445',
    whatsapp: '919827033445',
    email: 'info@shaktielectricals-demo.example',
    address: '21, Maharani Road, Near Tower Square',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452007',
    workingHours: 'Mon – Sat: 10:00 AM – 8:30 PM'
  },
  branding: { primaryColor: '#0369a1', secondaryColor: '#0f172a', accentColor: '#eab308', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '8px' },
  categories: [
    { id: 'el-1', name: 'LED & Decorative Lighting', icon: '💡', description: 'Panel lights, profile strips & outdoor floodlights.' },
    { id: 'el-2', name: 'Wires, Cables & MCBs', icon: '⚡', description: 'FR/FRLS copper house wires & distribution boards.' },
    { id: 'el-3', name: 'BLDC Fans & Appliances', icon: '🌀', description: 'Energy-saving ceiling fans, geysers & irons.' }
  ],
  products: [
    { id: 'el-p1', name: '15W Slim LED Panel Light (Warm/Cool)', description: 'High-lumen glare-free ceiling downlight with surge protection.', category: 'LED & Decorative Lighting', price: 420, discountPrice: 299, featured: true },
    { id: 'el-p2', name: '1.5 Sq.mm FR Copper Wire (90m Coil)', description: 'Flame-retardant multi-strand copper wiring coil for home circuits.', category: 'Wires, Cables & MCBs', price: 1850, discountPrice: 1590, featured: true },
    { id: 'el-p3', name: 'Remote BLDC Ceiling Fan 1200mm', description: '28W energy-efficient silent ceiling fan with 5-speed remote.', category: 'BLDC Fans & Appliances', price: 3800, discountPrice: 3199, featured: true },
    { id: 'el-p4', name: '6-Module Glass Modular Switch Plate', description: 'Sleek toughened glass finish switchboard set.', category: 'Wires, Cables & MCBs', price: 950, discountPrice: 780, featured: true }
  ],
  services: [
    { id: 'el-s1', name: 'Home Wiring Material Estimation', description: 'Bring your room plan or electrician list for complete switch & wire estimation.', price: 'Free Estimate', enquiryText: 'Send Plan' },
    { id: 'el-s2', name: 'Lighting Consultation', description: 'Choose the right warm/neutral/cool wattage for living rooms and offices.', price: 'In-Store Help', enquiryText: 'Book Visit' }
  ],
  content: {
    announcementText: 'Energy-Saving BLDC Fans & Architectural LED Lighting Now in Stock',
    heroBadge: 'Electrical Showroom Demo',
    heroTitle: 'Safe Wiring & Bright Modern Lighting for Every Space',
    heroSubtitle: 'Complete range of modular switches, copper cables, MCB protection, and designer LED lights.',
    aboutTitle: 'About Shakti Electricals',
    aboutText: 'Supplying homeowners, interior designers, and electricians with genuine electrical fittings.',
    faqs: [{ q: 'Can electricians send material lists on WhatsApp?', a: 'Yes, send a photo of your list for instant availability and pricing.' }],
    footerText: 'Demonstration Website • Shakti Electricals & Lighting'
  }
};

export default {
  id: 'electrical-hub-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('modern-retail', c),
  renderPage: (c, ctx) => renderPresetPage('modern-retail', '⚡', c, ctx)
};
