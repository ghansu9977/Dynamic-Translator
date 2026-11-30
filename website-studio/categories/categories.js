/**
 * RozgarTools Website Studio — Business Categories Registry (WS-02)
 * Initial 10 categories (WS-C01 to WS-C10), extensible to 50+ categories.
 * Pure ES Module — zero external dependencies.
 */

export const WEBSITE_CATEGORIES = [
  {
    id: 'WS-C01',
    slug: 'medical-store',
    name: 'Medical Store / Pharmacy',
    shortName: 'Medical Store',
    icon: '💊',
    description: 'Clean, trustworthy pharmacy & wellness store websites with healthcare categories, OTC product catalogue, store timings, and WhatsApp enquiry.',
    seoTitle: 'Medical Store & Pharmacy Website Templates Free Demo',
    defaultPrimaryColor: '#0f766e',
    featured: true,
    order: 1
  },
  {
    id: 'WS-C02',
    slug: 'pharmaceutical-company',
    name: 'Pharmaceutical Company',
    shortName: 'Pharma Company',
    icon: '🧬',
    description: 'Corporate pharmaceutical & healthcare distribution websites featuring product divisions, quality standards overview, and B2B enquiry.',
    seoTitle: 'Pharmaceutical Company Website Templates Free Demo',
    defaultPrimaryColor: '#1d4ed8',
    featured: true,
    order: 2
  },
  {
    id: 'WS-C03',
    slug: 'hardware-store',
    name: 'Hardware Store',
    shortName: 'Hardware Store',
    icon: '🛠️',
    description: 'Industrial & retail hardware shop websites showcasing power tools, fasteners, plumbing, construction supplies, and bulk quotation requests.',
    seoTitle: 'Hardware Store Website Templates Free Demo',
    defaultPrimaryColor: '#b45309',
    featured: true,
    order: 3
  },
  {
    id: 'WS-C04',
    slug: 'electrical-shop',
    name: 'Electrical Shop',
    shortName: 'Electrical Shop',
    icon: '⚡',
    description: 'Modern electrical supplies & lighting showroom websites for switches, cables, LED fixtures, fans, and electrician enquiry.',
    seoTitle: 'Electrical Shop Website Templates Free Demo',
    defaultPrimaryColor: '#0369a1',
    featured: false,
    order: 4
  },
  {
    id: 'WS-C05',
    slug: 'general-store',
    name: 'General Store / Kirana Store',
    shortName: 'Kirana / General',
    icon: '🛒',
    description: 'Friendly neighbourhood grocery & kirana store websites with daily essentials categories, combo offers, and WhatsApp home-order enquiry.',
    seoTitle: 'General Store & Kirana Website Templates Free Demo',
    defaultPrimaryColor: '#15803d',
    featured: true,
    order: 5
  },
  {
    id: 'WS-C06',
    slug: 'clothing-store',
    name: 'Clothing Store',
    shortName: 'Clothing Store',
    icon: '👕',
    description: 'Stylish apparel & boutique websites with men, women, and kids collections, seasonal lookbooks, and store visit details.',
    seoTitle: 'Clothing Store & Boutique Website Templates Free Demo',
    defaultPrimaryColor: '#9f1239',
    featured: true,
    order: 6
  },
  {
    id: 'WS-C07',
    slug: 'electronics-store',
    name: 'Mobile & Electronics Store',
    shortName: 'Mobile & Electronics',
    icon: '📱',
    description: 'High-impact mobile & electronics showroom websites highlighting smartphones, accessories, repair services, and exchange enquiries.',
    seoTitle: 'Mobile & Electronics Store Website Templates Free Demo',
    defaultPrimaryColor: '#4338ca',
    featured: true,
    order: 7
  },
  {
    id: 'WS-C08',
    slug: 'jewellery-store',
    name: 'Jewellery Store',
    shortName: 'Jewellery Store',
    icon: '💎',
    description: 'Elegant gold, silver, and bridal jewellery showcase websites with curated collections, appointment booking demo, and showroom locator.',
    seoTitle: 'Jewellery Store Website Templates Free Demo',
    defaultPrimaryColor: '#92400e',
    featured: false,
    order: 8
  },
  {
    id: 'WS-C09',
    slug: 'restaurant-cafe',
    name: 'Restaurant & Cafe',
    shortName: 'Restaurant & Cafe',
    icon: '🍽️',
    description: 'Appetizing restaurant & cafe websites featuring categorized food menus, chef specials, photo gallery, and table enquiry.',
    seoTitle: 'Restaurant & Cafe Website Templates Free Demo',
    defaultPrimaryColor: '#c2410c',
    featured: true,
    order: 9
  },
  {
    id: 'WS-C10',
    slug: 'furniture-store',
    name: 'Furniture Store',
    shortName: 'Furniture Store',
    icon: '🛋️',
    description: 'Architectural home & office furniture showroom websites with room-wise catalogues, custom order enquiry, and delivery info.',
    seoTitle: 'Furniture Store Website Templates Free Demo',
    defaultPrimaryColor: '#57534e',
    featured: false,
    order: 10
  }
];

/**
 * Lookup a category by ID (e.g. 'WS-C01') or slug (e.g. 'medical-store').
 * @param {string} idOrSlug
 * @returns {object|null}
 */
export function getCategory(idOrSlug) {
  if (!idOrSlug) return null;
  return WEBSITE_CATEGORIES.find(
    (c) => c.id === idOrSlug || c.slug === idOrSlug
  ) || null;
}
