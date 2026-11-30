/**
 * RozgarTools Website Studio — Lazy Template Registry (WS-09)
 * Keeps initial bundle lightweight even when scaling to 500+ templates.
 * Template source modules are dynamically imported ONLY when requested.
 */

import { getCategory } from '../categories/categories.js';

export const TEMPLATE_REGISTRY = [
  {
    id: 'medical-modern-01',
    name: 'Shree Healthcare Modern',
    categoryId: 'WS-C01',
    categorySlug: 'medical-store',
    layoutType: 'storefront-catalogue',
    description: 'Clean clinical pharmacy website with healthcare categories, OTC product catalogue, store services, working hours, FAQs, and WhatsApp enquiry.',
    thumbnail: '../website-studio/assets/thumbs/medical-modern-01.svg',
    modulePath: '../templates/medical-modern-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['medical', 'pharmacy', 'healthcare', 'chemist', 'wellness'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'pharma-corp-01',
    name: 'Medivance Pharma Corporate',
    categoryId: 'WS-C02',
    categorySlug: 'pharmaceutical-company',
    layoutType: 'corporate-b2b',
    description: 'Corporate pharmaceutical & healthcare distribution website featuring product divisions, institutional supply, and B2B trade enquiry.',
    thumbnail: '../website-studio/assets/thumbs/pharma-corp-01.svg',
    modulePath: '../templates/pharma-corp-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['pharma', 'pharmaceutical', 'b2b', 'corporate', 'distribution'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'hardware-pro-01',
    name: 'Vishwakarma Hardware Pro',
    categoryId: 'WS-C03',
    categorySlug: 'hardware-store',
    layoutType: 'industrial-grid',
    description: 'High-contrast industrial hardware & tools storefront with power tool specs, contractor bulk quotes, and WhatsApp enquiry.',
    thumbnail: '../website-studio/assets/thumbs/hardware-pro-01.svg',
    modulePath: '../templates/hardware-pro-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['hardware', 'tools', 'plumbing', 'construction', 'contractor'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'electrical-hub-01',
    name: 'Shakti Electricals & Lighting',
    categoryId: 'WS-C04',
    categorySlug: 'electrical-shop',
    layoutType: 'modern-retail',
    description: 'Modern electrical showroom website for LED lighting, copper wires, modular switches, BLDC fans, and wiring estimates.',
    thumbnail: '../website-studio/assets/thumbs/electrical-hub-01.svg',
    modulePath: '../templates/electrical-hub-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['electrical', 'lighting', 'switches', 'wires', 'fans'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: false
  },
  {
    id: 'kirana-fresh-01',
    name: 'Annapurna Super Kirana',
    categoryId: 'WS-C05',
    categorySlug: 'general-store',
    layoutType: 'modern-retail',
    description: 'Friendly neighbourhood grocery & kirana store website with daily staples, monthly ration combos, and WhatsApp list delivery.',
    thumbnail: '../website-studio/assets/thumbs/kirana-fresh-01.svg',
    modulePath: '../templates/kirana-fresh-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['kirana', 'general store', 'grocery', 'supermarket', 'ration'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'clothing-vogue-01',
    name: 'vastraLane Fashion Boutique',
    categoryId: 'WS-C06',
    categorySlug: 'clothing-store',
    layoutType: 'editorial-luxury',
    description: 'Editorial apparel & ethnic boutique website with seasonal collections, video-call shopping assist, and in-store sizing info.',
    thumbnail: '../website-studio/assets/thumbs/clothing-vogue-01.svg',
    modulePath: '../templates/clothing-vogue-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['clothing', 'fashion', 'boutique', 'ethnic', 'apparel'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'electronics-tech-01',
    name: 'TechZone Mobiles & Electronics',
    categoryId: 'WS-C07',
    categorySlug: 'electronics-store',
    layoutType: 'electronics-dark',
    description: 'Sleek dark-hero mobile & electronics showroom with 5G phones, audio gear, exchange valuation, and repair desk booking.',
    thumbnail: '../website-studio/assets/thumbs/electronics-tech-01.svg',
    modulePath: '../templates/electronics-tech-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['mobile', 'electronics', 'smartphone', 'laptop', 'repair'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'jewellery-royal-01',
    name: 'Swarna Mahal Jewellers',
    categoryId: 'WS-C08',
    categorySlug: 'jewellery-store',
    layoutType: 'editorial-luxury',
    description: 'Refined serif jewellery showroom website for bridal gold sets, daily wear, silver gifts, and private viewing appointments.',
    thumbnail: '../website-studio/assets/thumbs/jewellery-royal-01.svg',
    modulePath: '../templates/jewellery-royal-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['jewellery', 'gold', 'silver', 'bridal', 'showroom'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: false
  },
  {
    id: 'restaurant-bistro-01',
    name: 'Masala Courtyard Kitchen',
    categoryId: 'WS-C09',
    categorySlug: 'restaurant-cafe',
    layoutType: 'bistro-menu',
    description: 'Warm hospitality restaurant & cafe website featuring categorized menu rows, chef specials, catering, and table enquiry.',
    thumbnail: '../website-studio/assets/thumbs/restaurant-bistro-01.svg',
    modulePath: '../templates/restaurant-bistro-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['restaurant', 'cafe', 'food', 'menu', 'dining'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: true
  },
  {
    id: 'furniture-craft-01',
    name: 'WoodCraft Living & Furniture',
    categoryId: 'WS-C10',
    categorySlug: 'furniture-store',
    layoutType: 'modern-retail',
    description: 'Architectural home & office furniture showroom website with room categories, custom sizing enquiry, and delivery info.',
    thumbnail: '../website-studio/assets/thumbs/furniture-craft-01.svg',
    modulePath: '../templates/furniture-craft-01.js',
    supportedPages: ['home', 'about', 'products', 'product-details', 'services', 'contact'],
    tags: ['furniture', 'sofa', 'dining', 'wood', 'interiors'],
    schemaVersion: '1.0',
    status: 'ready',
    featured: false
  }
];

const _moduleCache = new Map();

export function registerTemplate(entry) {
  if (!entry || !entry.id || !entry.modulePath) {
    throw new Error('Invalid template registry entry: id and modulePath are required.');
  }
  const existingIdx = TEMPLATE_REGISTRY.findIndex((t) => t.id === entry.id);
  if (existingIdx >= 0) {
    TEMPLATE_REGISTRY[existingIdx] = entry;
  } else {
    TEMPLATE_REGISTRY.push(entry);
  }
}

const RELATED_SYNONYMS = {
  'medical-modern-01': 'dawa dawai chemist clinic health doctor hospital medicine pharmacy store',
  'pharma-corp-01': 'medicine company manufacturing b2b distributor pharma healthcare',
  'hardware-pro-01': 'loha tools drill plumbing pipe lock paint construction contractor',
  'electrical-hub-01': 'bijli light led fan wire cable switchboard mcb electrical',
  'kirana-fresh-01': 'dukan ration grocery supermarket atta rice dal oil general store',
  'clothing-vogue-01': 'kapda garment boutique kurti saree menswear fashion dress apparel',
  'electronics-tech-01': 'phone smartphone mobile laptop repair earbuds watch charger tech',
  'jewellery-royal-01': 'sona chandi gold silver diamond bridal ring necklace jewellery',
  'restaurant-bistro-01': 'hotel khana dhaba food menu cafe coffee dinner lunch catering',
  'furniture-craft-01': 'lakdi wood sofa bed dining table chair office home interior'
};

export function queryTemplates({ category = 'all', layoutType = 'all', search = '', onlyReady = false } = {}) {
  const q = String(search || '').trim().toLowerCase();
  const catObj = category !== 'all' ? getCategory(category) : null;
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  return TEMPLATE_REGISTRY.filter((tpl) => {
    if (onlyReady && tpl.status !== 'ready') return false;
    if (category !== 'all') {
      const matchesCat = tpl.categoryId === category || tpl.categorySlug === category || (catObj && tpl.categoryId === catObj.id);
      if (!matchesCat) return false;
    }
    if (layoutType !== 'all' && tpl.layoutType !== layoutType) return false;
    if (tokens.length) {
      const extra = RELATED_SYNONYMS[tpl.id] || '';
      const haystack = `${tpl.name} ${tpl.description} ${tpl.categorySlug} ${tpl.layoutType} ${(tpl.tags || []).join(' ')} ${extra} html css js business website template`.toLowerCase();
      const allMatch = tokens.every((tok) => haystack.includes(tok));
      if (!allMatch) return false;
    }
    return true;
  });
}

export function getTemplateMeta(templateId) {
  return TEMPLATE_REGISTRY.find((t) => t.id === templateId) || null;
}

export async function loadTemplateModule(templateId) {
  const meta = getTemplateMeta(templateId);
  if (!meta) {
    throw new Error(`Template "${templateId}" not found in registry.`);
  }
  if (_moduleCache.has(templateId)) {
    return _moduleCache.get(templateId);
  }
  const mod = await import(meta.modulePath);
  const templateObj = mod.default || mod;
  _moduleCache.set(templateId, templateObj);
  return templateObj;
}
