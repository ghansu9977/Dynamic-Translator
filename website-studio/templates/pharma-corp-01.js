import { getPresetStyles, renderPresetPage } from '../renderer/layout-presets.js';

export const defaultConfig = {
  templateId: 'pharma-corp-01',
  identity: {
    businessName: 'Medivance Formulations Pvt. Ltd.',
    tagline: 'Quality Healthcare Formulations & Institutional Supply',
    description: 'Demonstration corporate website for pharmaceutical manufacturing and distribution.',
    establishedYear: '2014'
  },
  contact: {
    mobile: '+91 98260 11223',
    whatsapp: '919826011223',
    email: 'enquiry@medivance-demo.example',
    address: 'Plot 45, Pharma Industrial Area, Sector 3',
    city: 'Pithampur',
    state: 'Madhya Pradesh',
    pinCode: '454775',
    workingHours: 'Mon – Sat: 9:30 AM – 6:30 PM'
  },
  branding: { primaryColor: '#1d4ed8', secondaryColor: '#0f172a', accentColor: '#0284c7', headingFont: 'Outfit', bodyFont: 'Inter', borderRadius: '8px' },
  categories: [
    { id: 'ph-1', name: 'General Wellness Division', icon: '🧬', description: 'Tablets, capsules & daily nutritional formulations.' },
    { id: 'ph-2', name: 'Pediatric & Syrup Range', icon: '🍼', description: 'Formulated syrups & drops for child care.' },
    { id: 'ph-3', name: 'Hospital & Surgical Supply', icon: '🏥', description: 'Institutional bulk supply & sterile consumables.' }
  ],
  products: [
    { id: 'ph-p1', name: 'CalciCare-D3 Tablets (Demo)', description: 'Calcium & Vitamin D3 nutritional supplement formulation (10x15 blister pack).', category: 'General Wellness Division', price: 0, discountPrice: 0, featured: true },
    { id: 'ph-p2', name: 'VitaBoost Syrup 200ml (Demo)', description: 'B-Complex & Zinc oral liquid formulation for institutional supply.', category: 'Pediatric & Syrup Range', price: 0, discountPrice: 0, featured: true },
    { id: 'ph-p3', name: 'Sterile Dressing Roll Pack', description: 'Hospital-grade cotton & gauze consumable pack.', category: 'Hospital & Surgical Supply', price: 0, discountPrice: 0, featured: true }
  ],
  services: [
    { id: 'ph-s1', name: 'Third-Party Distribution Enquiry', description: 'Regional stockist and distributor onboarding support.', price: 'B2B Enquiry', enquiryText: 'Request Info' },
    { id: 'ph-s2', name: 'Institutional Bulk Supply', description: 'Dedicated dispatch desk for clinics and healthcare centres.', price: 'Custom Quote', enquiryText: 'Get Quote' }
  ],
  content: {
    announcementText: 'B2B Pharma Distribution & Institutional Supply • Connect with our Trade Desk',
    heroBadge: 'Corporate Healthcare Demo',
    heroTitle: 'Reliable Formulations. Consistent Quality Standards.',
    heroSubtitle: 'Partnering with regional distributors and healthcare institutions across India with transparent supply chains.',
    aboutTitle: 'About Medivance Formulations',
    aboutText: 'Fictional demonstration profile showcasing how a pharmaceutical company can present product divisions, quality focus, and distributor enquiry online.',
    faqs: [
      { q: 'How can distributors enquire for regional supply?', a: 'Use the WhatsApp enquiry button to connect with the B2B trade desk.' }
    ],
    footerText: 'Demonstration Website • Fictional Pharma Company Profile'
  }
};

export default {
  id: 'pharma-corp-01',
  defaultConfig,
  getStyles: (c) => getPresetStyles('corporate-b2b', c),
  renderPage: (c, ctx) => renderPresetPage('corporate-b2b', '🧬', c, ctx)
};
