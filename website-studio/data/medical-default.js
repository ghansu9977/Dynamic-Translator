/**
 * RozgarTools Website Studio — Default Demo Data for WS-C01 (Medical Store / Pharmacy)
 * Clearly labelled fictional demonstration data. No prescription drugs or medical claims.
 */

export const MEDICAL_DEFAULT_CONFIG = {
  templateId: 'medical-modern-01',
  identity: {
    businessName: 'Shree Healthcare Pharmacy',
    tagline: 'Trusted Neighbourhood Pharmacy & Wellness Store',
    description: 'Serving families with genuine wellness products, personal care essentials, healthcare devices, and friendly store assistance.',
    logoDataUrl: '',
    faviconDataUrl: '',
    ownerName: 'Rajesh Sharma',
    ownerPhotoDataUrl: '',
    establishedYear: '2016'
  },
  contact: {
    mobile: '+91 98765 43210',
    altMobile: '+91 98765 43211',
    whatsapp: '919876543210',
    email: 'care@shreehealthcare-demo.example',
    address: 'Shop 14, Ground Floor, Health Plaza, MG Road',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pinCode: '452001',
    googleMapsUrl: 'https://maps.google.com/?q=Indore+Madhya+Pradesh',
    workingHours: 'Mon – Sun: 8:00 AM – 10:30 PM (Open All 7 Days)'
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
    layoutVariant: 'clinical-clean'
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
  categories: [
    { id: 'cat-wellness', name: 'Daily Wellness & Vitamins', icon: '🌿', description: 'Multivitamins, immunity boosters & nutrition.' },
    { id: 'cat-devices', name: 'Healthcare Devices', icon: '🩺', description: 'BP monitors, digital thermometers & oximeters.' },
    { id: 'cat-baby', name: 'Baby & Mother Care', icon: '🍼', description: 'Gentle baby lotions, wipes, diapers & nutrition.' },
    { id: 'cat-firstaid', name: 'First Aid & Surgical', icon: '🩹', description: 'Bandages, antiseptics, cotton & dressing kits.' },
    { id: 'cat-personal', name: 'Personal & Skin Care', icon: '🧴', description: 'Sunscreens, moisturizers, oral & hygiene care.' },
    { id: 'cat-ayurveda', name: 'Ayurvedic & Herbal', icon: '🍃', description: 'Chyawanprash, herbal teas & natural balms.' }
  ],
  products: [
    {
      id: 'med-p1',
      name: 'Digital Automatic BP Monitor',
      description: 'Easy one-touch upper arm blood pressure monitor with large LCD display and memory storage for home tracking.',
      image: '',
      category: 'Healthcare Devices',
      price: 2199,
      discountPrice: 1699,
      inStock: true,
      featured: true
    },
    {
      id: 'med-p2',
      name: 'Complete Family First Aid Kit (28 Pcs)',
      description: 'Compact travel-ready box with sterile gauze, adhesive bandages, antiseptic wipes, scissors, and crepe bandage.',
      image: '',
      category: 'First Aid & Surgical',
      price: 549,
      discountPrice: 449,
      inStock: true,
      featured: true
    },
    {
      id: 'med-p3',
      name: 'Daily Multivitamin & Zinc Tablets (60N)',
      description: 'General wellness nutritional supplement supporting daily energy and routine dietary balance.',
      image: '',
      category: 'Daily Wellness & Vitamins',
      price: 450,
      discountPrice: 375,
      inStock: true,
      featured: true
    },
    {
      id: 'med-p4',
      name: 'Infrared Non-Contact Thermometer',
      description: 'Fast 1-second temperature reading with fever alert backlight, suitable for children and adults.',
      image: '',
      category: 'Healthcare Devices',
      price: 1499,
      discountPrice: 1150,
      inStock: true,
      featured: true
    },
    {
      id: 'med-p5',
      name: 'Gentle Baby Care Gift Hamper',
      description: 'Dermatologically tested baby wash, moisturizing lotion, and alcohol-free soothing wipes.',
      image: '',
      category: 'Baby & Mother Care',
      price: 799,
      discountPrice: 679,
      inStock: true,
      featured: false
    },
    {
      id: 'med-p6',
      name: 'Classic Herbal Chyawanprash (1 Kg)',
      description: 'Traditional herbal wellness jam made with amla and botanicals for seasonal family wellness.',
      image: '',
      category: 'Ayurvedic & Herbal',
      price: 395,
      discountPrice: 345,
      inStock: true,
      featured: false
    }
  ],
  services: [
    {
      id: 'med-s1',
      name: 'Local Store Pickup & Home Enquiry',
      description: 'Check product availability on WhatsApp before visiting or request local neighbourhood delivery.',
      price: 'Same-Day Assistance',
      enquiryText: 'Check Availability'
    },
    {
      id: 'med-s2',
      name: 'Healthcare Device Guidance',
      description: 'In-store demonstration on how to properly use BP monitors, glucometers, and nebulizers at home.',
      price: 'Complimentary In-Store',
      enquiryText: 'Ask Store Team'
    },
    {
      id: 'med-s3',
      name: 'Monthly Wellness Refill Reminder',
      description: 'Share your routine wellness & personal care list for timely monthly availability alerts.',
      price: 'Free Store Service',
      enquiryText: 'Join Reminder'
    }
  ],
  content: {
    announcementText: 'Open All 7 Days (8:00 AM – 10:30 PM) • WhatsApp for Quick Product Availability Enquiry',
    heroBadge: 'Trusted Local Pharmacy Demo',
    heroTitle: 'Caring for Your Family’s Everyday Health & Wellness',
    heroSubtitle: 'Browse wellness essentials, healthcare devices, baby care, and first-aid supplies. Message us on WhatsApp for instant availability and local store assistance.',
    heroBannerUrl: '',
    offers: [
      { badge: 'WELLNESS OFFER', title: 'Up to 15% Off on Healthcare Devices', subtitle: 'Valid on digital BP monitors, thermometers & vaporizers (Demo Offer).' },
      { badge: 'FAMILY CARE', title: 'Combo Savings on Baby & First-Aid Kits', subtitle: 'Ask at our store counter or enquire via WhatsApp.' }
    ],
    aboutTitle: 'Serving Our Neighbourhood Since 2016',
    aboutText: 'Shree Healthcare Pharmacy is dedicated to providing authentic wellness products, personal care items, and home healthcare devices with polite, transparent service. Every product is sourced through authorized distributors with proper batch and expiry checks.',
    faqs: [
      { q: 'How can I check if an item is available at the store?', a: 'Simply click any "Enquire on WhatsApp" button or call our store number directly for immediate stock confirmation.' },
      { q: 'What are your store opening hours?', a: 'We are open Monday through Sunday from 8:00 AM to 10:30 PM.' },
      { q: 'Do you accept UPI and card payments at the counter?', a: 'Yes, all major UPI apps, debit/credit cards, and cash are accepted at our store.' },
      { q: 'Is online payment or prescription ordering active on this website?', a: 'No — this is a store demonstration website designed to showcase products, services, and direct WhatsApp enquiry.' }
    ],
    socialLinks: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      youtube: ''
    },
    footerText: 'Demonstration Website • Shree Healthcare Pharmacy (Fictional Demo Data)'
  }
};
