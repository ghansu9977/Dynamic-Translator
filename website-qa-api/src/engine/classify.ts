import type { Page } from 'playwright';

export interface PageProfile {
  pageType: 'E-commerce' | 'Real Estate' | 'Job Portal' | 'Service Booking' | 'Blog/News' | 'SaaS/Landing' | 'Utility Tool';
  hasSearch: boolean;
  hasTabs: boolean;
  hasAccordions: boolean;
  hasModals: boolean;
  hasForms: boolean;
  hasBreadcrumbs: boolean;
  hasHamburger: boolean;
}

export async function classifyPage(page: Page): Promise<PageProfile> {
  return page.evaluate(() => {
    const text = (document.body?.innerText || '').toLowerCase().slice(0, 6000);
    const hasCart = /add to cart|buy now|shopping cart|₹|\$\d/.test(text);
    const hasRealEstate = /\bbhk\b|sq\.?\s*ft|property|rent|buy.*flat|villa|plot/.test(text);
    const hasJob = /apply now|job opening|salary|experience|resume|vacancy|career/.test(text);
    const hasBooking = /book appointment|schedule|availability|slot|book now/.test(text);
    const hasBlog = Boolean(document.querySelector('article')) && /published|read more|author|comments/.test(text);
    const hasTool = Boolean(document.querySelector('canvas, input[type="file"], textarea')) && /calculator|converter|generator|resizer|checker/.test(text);

    let pageType: PageProfile['pageType'] = 'SaaS/Landing';
    if (hasTool) pageType = 'Utility Tool';
    else if (hasRealEstate) pageType = 'Real Estate';
    else if (hasCart) pageType = 'E-commerce';
    else if (hasJob) pageType = 'Job Portal';
    else if (hasBooking) pageType = 'Service Booking';
    else if (hasBlog) pageType = 'Blog/News';

    const hasSearch = Boolean(document.querySelector('input[type="search"], input[name*="search" i], input[placeholder*="search" i]'));
    const hasTabs = Boolean(document.querySelector('[role="tablist"], [data-tab], .tab-btn'));
    const hasAccordions = Boolean(document.querySelector('details, [aria-expanded], .accordion, .faq-question'));
    const hasModals = Boolean(document.querySelector('[role="dialog"], dialog, [data-modal]'));
    const hasForms = Boolean(document.querySelector('form'));
    const hasBreadcrumbs = Boolean(document.querySelector('nav[aria-label*="breadcrumb" i], .breadcrumb, .tool-breadcrumb'));
    const hasHamburger = Boolean(document.querySelector('.mobile-menu-btn, [aria-label*="menu" i], button[aria-expanded]'));

    return { pageType, hasSearch, hasTabs, hasAccordions, hasModals, hasForms, hasBreadcrumbs, hasHamburger };
  });
}
