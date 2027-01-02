import { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export const DEFAULT_SEO: Record<string, { title: string; description: string; path?: string }> = {
  home: {
    title: 'Wholesale Hand Block Print Quilted Bags Manufacturer in Jaipur | Ramam Textiles',
    description: 'Ramam Textiles, Jaipur — manufacturer of hand block print quilted bags, pouches and home textiles. Private label available, export to all countries. Ask for our wholesale catalogue.',
    path: '/'
  },
  shop: {
    title: 'Wholesale Hand Block Print Bags, Pouches & Home Textiles Catalog | Ramam Textiles',
    description: 'Explore hand block print quilted tote bags, sling bags, vanity pouches, and home textiles. MOQ differs per product in our wholesale catalogue — direct from Jaipur manufacturer.',
    path: '/shop'
  },
  collections: {
    title: 'Wholesale Hand Block Print Collections — Jaipur Manufacturer | Ramam Textiles',
    description: 'Wholesale hand block print quilted bags, pouches, and home textiles from our Jaipur manufacturer studio for boutiques, resellers, and private label brands worldwide.',
    path: '/collections'
  },
  customManufacturing: {
    title: 'Custom Private Label Quilted Bags & Pouches Manufacturer Jaipur | Ramam Textiles',
    description: 'Custom hand block print quilted bags, pouches, and home textiles manufacturing with custom wooden block carving, own logo tags, and private label packaging in Jaipur.',
    path: '/custom-manufacturing'
  },
  bulkEnquiry: {
    title: 'Bulk Order & Wholesale Quotation Request | Ramam Textiles',
    description: 'Submit wholesale requirements for bulk hand block print quilted bags, pouches, and home textiles. MOQ differs per product — request catalogue and quote from Jaipur.',
    path: '/bulk-enquiry'
  },
  wholesale: {
    title: 'Wholesale Block Print Bags & Pouches — Bulk Order, Private Label | Ramam Textiles Jaipur',
    description: 'Wholesale hand block print quilted bags and pouches direct from Jaipur manufacturer for boutiques, resellers and brands. MOQ differs per product, private label available.',
    path: '/wholesale'
  },
  craftsmanship: {
    title: 'Bagru & Sanganer Hand Block Printing Heritage | Ramam Textiles',
    description: 'Explore the 400-year-old artisanal process of hand block carving, botanical mud-resist Dabu dyeing, river washing, and sun curing for quilted bags and home textiles in Jaipur.',
    path: '/craftsmanship'
  },
  about: {
    title: 'About Ramam Textiles | Hand Block Print Manufacturer in Jaipur',
    description: 'Meet the Jaipur artisans and block printers behind Ramam Textiles, manufacturing hand block print quilted bags, pouches, and home textiles for global boutiques.',
    path: '/about'
  },
  lookbook: {
    title: 'Editorial Lookbook — Quilted Bags, Pouches & Home Textiles | Ramam Textiles',
    description: 'Visual lookbook of handcrafted quilted cotton tote bags, sling bags, vanity pouches, and home textiles styled in Jaipur.',
    path: '/lookbook'
  },
  blog: {
    title: 'Jaipur Artisan Textile Blog & Sourcing Guides | Ramam Textiles',
    description: 'Expert technical guides on Jaipur hand block printing, Bagru Dabu indigo dyeing, pure cotton quilting, and wholesale sourcing for boutiques and brands.',
    path: '/blog'
  },
  journal: {
    title: 'Textile Sourcing Journal & Artisan Insights | Ramam Textiles',
    description: 'Practical guides on sourcing pure Indian cotton, verifying authentic woodblock prints, caring for natural dyes, and private label wholesale ordering.',
    path: '/blog'
  },
  contact: {
    title: 'Contact Jaipur Manufacturer — WhatsApp & Wholesale Desk | Ramam Textiles',
    description: 'Contact Ramam Textiles in Jaipur, Rajasthan for wholesale quilted bags, pouches, and home textiles. Reach us on WhatsApp +91 70143 05557 or ramamtextiles@gmail.com.',
    path: '/contact'
  },
  trackOrder: {
    title: 'Track Wholesale Consignment & Dispatch | Ramam Textiles',
    description: 'Production and courier dispatch tracking for wholesale quilted bags, pouches, and home textiles shipped from Jaipur.',
    path: '/track'
  },
  faq: {
    title: 'Wholesale FAQ & Buyer Guide — MOQ, Catalogue & Export | Ramam Textiles',
    description: 'Answers on product-wise catalogue MOQ, custom designs, private label tags, payment terms, and worldwide shipping from our Jaipur workshop.',
    path: '/faq'
  },
  legal: {
    title: 'Customer Protection, Shipping Terms & Policies | Ramam Textiles',
    description: 'Guidelines on international shipping, wholesale order policies, quality checks, and customer privacy at Ramam Textiles Jaipur.',
    path: '/privacy-policy'
  },
  admin: {
    title: 'Atelier Staff Console & Admin Portal | Ramam Textiles',
    description: 'Authorized staff portal for catalog administration, editorial publishing, and order inquiry management at Ramam Textiles.',
    path: '/admin'
  },
  // Master SEO Clusters
  clusterBlockPrintFabrics: {
    title: 'Wholesale Hand Block Print Fabrics — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print cotton fabrics direct from our Jaipur manufacturer workshop for boutiques, resellers, and brands with private label and custom block printing.',
    path: '/collections/block-print-fabrics'
  },
  clusterApparelEthnicWear: {
    title: 'Wholesale Handcrafted Cotton Layers & Artisanal Styles — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print cotton pouches, quilted accessories, and artisanal layers direct from Jaipur manufacturer for boutiques and resellers with private label options.',
    path: '/collections/apparel-ethnic-wear'
  },
  clusterCanvasToteBags: {
    title: 'Wholesale Quilted Tote & Sling Bags — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print quilted tote bags, sling bags, and cotton carryalls from our Jaipur manufacturer for boutiques, resellers, and private label brands.',
    path: '/collections/canvas-tote-bags'
  },
  clusterWholesaleBulkFabrics: {
    title: 'Wholesale Bulk Hand Block Print Textiles — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print quilted bags, pouches, and home textiles direct from Jaipur manufacturer for boutiques, resellers, and bulk private label sourcing.',
    path: '/collections/wholesale-bulk-fabrics'
  },
  clusterHomeLivingDecor: {
    title: 'Wholesale Block Print Home Textiles — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print home textiles including cushion covers, table runners, placemats, and napkins from our Jaipur manufacturer for boutiques, resellers, and private label stores.',
    path: '/collections/home-living-decor'
  },
  clusterCraftDiySupplies: {
    title: 'Wholesale Carved Wooden Printing Blocks & Craft Kits — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand-carved wooden printing blocks and craft kits direct from our Jaipur manufacturer for boutiques, studios, resellers, and private label workshops.',
    path: '/collections/craft-diy-supplies'
  }
};

const PUBLISHED_SEO_STORAGE_KEY = 'ramam_seo_published_v1';

function getPublishedSEORecord(path: string): any {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(PUBLISHED_SEO_STORAGE_KEY);
    if (!raw) return null;
    const published = JSON.parse(raw);
    const cleanPath = path ? (path.startsWith('/') ? path : '/' + path) : '/';
    return published[cleanPath] || null;
  } catch {
    return null;
  }
}

/**
 * Builds a technically perfect canonical URL strictly following Google Search Central standards:
 * 1. Absolute HTTPS URL with the official domain: https://ramamtextiles.shop
 * 2. Strips all query parameters (?utm_..., ?ref=..., ?sort=..., etc.)
 * 3. Strips all URL hash fragments (#...)
 * 4. Normalizes root domain to have a trailing slash: https://ramamtextiles.shop/
 * 5. Normalizes subpaths to have NO trailing slash: https://ramamtextiles.shop/shop
 * 6. Consolidates alias/redirect routes to their canonical target:
 *    - /blogs/ -> /blog/
 *    - /journal/ -> /blog/
 *    - /bulk-order -> /bulk-enquiry
 * 7. Enforces lowercase ASCII paths
 */
export function getCanonicalUrl(rawPath: string = ''): string {
  const BASE_URL = 'https://ramamtextiles.shop';
  
  if (!rawPath || rawPath === '/' || rawPath === '') {
    return `${BASE_URL}/`;
  }

  let pathOnly = rawPath;
  if (pathOnly.startsWith('http://') || pathOnly.startsWith('https://')) {
    try {
      const parsed = new URL(pathOnly);
      pathOnly = parsed.pathname;
    } catch {
      pathOnly = pathOnly.replace(/^https?:\/\/[^\/]+/, '');
    }
  }

  // Strip repository base if present, query strings, hash anchors, and static file extensions
  pathOnly = pathOnly.split('?')[0].split('#')[0].toLowerCase();
  if (pathOnly.startsWith('/ramam-textiles')) {
    pathOnly = pathOnly.slice('/ramam-textiles'.length) || '/';
  }
  pathOnly = pathOnly.replace(/\/index\.html$/, '/').replace(/\.html$/, '');

  // Ensure leading slash
  if (!pathOnly.startsWith('/')) {
    pathOnly = '/' + pathOnly;
  }

  // Remove trailing slash for non-root paths before alias matching
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) {
    pathOnly = pathOnly.slice(0, -1);
  }

  // Consolidate aliases to primary canonical paths
  if (pathOnly.startsWith('/blogs/')) {
    pathOnly = pathOnly.replace('/blogs/', '/blog/');
  } else if (pathOnly === '/blogs' || pathOnly === '/journal') {
    pathOnly = '/blog';
  } else if (pathOnly.startsWith('/journal/')) {
    pathOnly = pathOnly.replace('/journal/', '/blog/');
  } else if (pathOnly.startsWith('/bulk-order')) {
    pathOnly = pathOnly.replace('/bulk-order', '/bulk-enquiry');
  } else if (
    pathOnly === '/shipping' ||
    pathOnly === '/delivery' ||
    pathOnly === '/returns' ||
    pathOnly === '/refunds'
  ) {
    pathOnly = '/shipping-returns';
  } else if (pathOnly === '/privacy') {
    pathOnly = '/privacy-policy';
  } else if (pathOnly === '/terms') {
    pathOnly = '/terms-conditions';
  } else if (pathOnly === '/track-order') {
    pathOnly = '/track';
  } else if (pathOnly === '/staff') {
    pathOnly = '/admin';
  }

  // Check root
  if (pathOnly === '/' || pathOnly === '') {
    return `${BASE_URL}/`;
  }

  return `${BASE_URL}${pathOnly}`;
}

/**
 * Updates or injects the <link rel="canonical"> tag in document.head.
 * Guarantees:
 * - Exactly ONE canonical tag exists in <head> (removes any accidental duplicates)
 * - href is absolute, HTTPS, clean, and self-referencing
 * - Synchronizes <meta property="og:url"> in tandem
 */
export function updateCanonicalTag(path?: string, customCanonical?: string): string {
  if (typeof document === 'undefined') return '';

  const finalUrl = customCanonical && customCanonical.startsWith('https://')
    ? (customCanonical === 'https://ramamtextiles.shop' ? 'https://ramamtextiles.shop/' : customCanonical)
    : getCanonicalUrl(path || (typeof window !== 'undefined' ? window.location.pathname : '/'));

  // Remove any duplicate canonical tags to strictly prevent Googlebot invalidation
  const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
  if (existingCanonicals.length > 1) {
    for (let i = 1; i < existingCanonicals.length; i++) {
      existingCanonicals[i].parentNode?.removeChild(existingCanonicals[i]);
    }
  }

  let canonical = existingCanonicals[0] as HTMLLinkElement | undefined;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', finalUrl);

  // Synchronize global hreflang alternate tags (x-default + en) for worldwide search visibility
  for (const lang of ['x-default', 'en']) {
    let altLink = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`) as HTMLLinkElement | null;
    if (!altLink) {
      altLink = document.createElement('link');
      altLink.setAttribute('rel', 'alternate');
      altLink.setAttribute('hreflang', lang);
      document.head.appendChild(altLink);
    }
    altLink.setAttribute('href', finalUrl);
  }

  // Synchronize OpenGraph URL with canonical URL
  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', finalUrl);

  return finalUrl;
}

/**
 * Updates document title, meta descriptions, and OpenGraph metadata dynamically,
 * incorporating any manual published SEO overrides from the SEO Admin Panel.
 */
export function setPageSEO({ title, description, path = '', image = '/logo.png' }: SEOProps): void {
  if (typeof document === 'undefined') return;

  const fallbackPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const rawPath = path || fallbackPath;
  const cleanPath = rawPath.startsWith('/') ? rawPath : '/' + rawPath;
  const effectiveCanonicalFromPath = getCanonicalUrl(cleanPath);
  const isPrivateRoute =
    effectiveCanonicalFromPath.endsWith('/admin') ||
    effectiveCanonicalFromPath.endsWith('/track');

  // Check if a published manual SEO override exists for this route
  let effectiveTitle = title;
  let effectiveDesc = description;
  let effectiveCanonical = effectiveCanonicalFromPath;
  let effectiveRobots = isPrivateRoute
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  let effectiveOgTitle = title;
  let effectiveOgDesc = description;
  let effectiveOgImage = image;
  let effectiveTwCard = 'summary_large_image';
  let effectiveTwTitle = title;
  let effectiveTwDesc = description;
  let effectiveTwImage = image;
  let customJsonLd: string | null = null;
  let imageAltOverrides: Record<string, string> = {};

  try {
    const override = getPublishedSEORecord(cleanPath);
    if (override) {
      if (override.seoTitle) effectiveTitle = override.seoTitle;
      if (override.metaDescription) effectiveDesc = override.metaDescription;
      if (override.canonicalUrl) {
        effectiveCanonical = override.canonicalUrl === 'https://ramamtextiles.shop' 
          ? 'https://ramamtextiles.shop/' 
          : override.canonicalUrl;
      }
      if (override.robotsDirectives) effectiveRobots = override.robotsDirectives;
      if (override.ogTitle) effectiveOgTitle = override.ogTitle;
      if (override.ogDescription) effectiveOgDesc = override.ogDescription;
      if (override.ogImage) effectiveOgImage = override.ogImage;
      if (override.twitterCard) effectiveTwCard = override.twitterCard;
      if (override.twitterTitle) effectiveTwTitle = override.twitterTitle;
      if (override.twitterDescription) effectiveTwDesc = override.twitterDescription;
      if (override.twitterImage) effectiveTwImage = override.twitterImage;
      if (override.jsonLd) customJsonLd = override.jsonLd;
      
      if (override.images && override.images.length > 0) {
        override.images.forEach((img: any) => {
          if (img.src && img.alt) {
            imageAltOverrides[img.src] = img.alt;
            if (img.filename) imageAltOverrides[img.filename] = img.alt;
          }
        });
      }
    }
  } catch (e) {
    // Graceful fallback to default props
  }

  // 1. Update Title
  document.title = effectiveTitle;

  // 2. Update Meta Description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', effectiveDesc);

  // 3. Update Canonical Link (strictly unique, normalized and verified)
  updateCanonicalTag(cleanPath, effectiveCanonical);

  // 4. Update Meta Robots
  let robotsMeta = document.querySelector('meta[name="robots"]');
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta');
    robotsMeta.setAttribute('name', 'robots');
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.setAttribute('content', effectiveRobots);

  // 5. Update OpenGraph Tags
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', effectiveOgTitle);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', effectiveOgDesc);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) {
    ogUrl.setAttribute('content', effectiveCanonical);
  }

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage && effectiveOgImage) {
    const fullImage = effectiveOgImage.startsWith('http') 
      ? effectiveOgImage 
      : `https://ramamtextiles.shop${effectiveOgImage.startsWith('/') ? effectiveOgImage : '/' + effectiveOgImage}`;
    ogImage.setAttribute('content', fullImage);
  }

  // 6. Update Twitter Card Tags
  let twCardTag = document.querySelector('meta[name="twitter:card"]');
  if (!twCardTag) {
    twCardTag = document.createElement('meta');
    twCardTag.setAttribute('name', 'twitter:card');
    document.head.appendChild(twCardTag);
  }
  twCardTag.setAttribute('content', effectiveTwCard);

  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', effectiveTwTitle);

  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', effectiveTwDesc);

  let twImage = document.querySelector('meta[name="twitter:image"]');
  if (!twImage) {
    twImage = document.createElement('meta');
    twImage.setAttribute('name', 'twitter:image');
    document.head.appendChild(twImage);
  }
  const fullTwImg = effectiveTwImage.startsWith('http')
    ? effectiveTwImage
    : `https://ramamtextiles.shop${effectiveTwImage.startsWith('/') ? effectiveTwImage : '/' + effectiveTwImage}`;
  twImage.setAttribute('content', fullTwImg);

  // 7. Inject / Update Custom JSON-LD Structured Data
  if (customJsonLd) {
    try {
      // Validate JSON syntax before injecting
      JSON.parse(customJsonLd);
      let schemaScript = document.getElementById('rt-custom-page-schema') as HTMLScriptElement;
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'rt-custom-page-schema';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = customJsonLd;
    } catch {}
  }

  // 8. Apply image alt overrides to visible DOM images if available
  if (Object.keys(imageAltOverrides).length > 0) {
    setTimeout(() => {
      document.querySelectorAll('img').forEach(img => {
        const src = img.getAttribute('src') || '';
        const filename = src.split('/').pop() || '';
        if (imageAltOverrides[src]) {
          img.setAttribute('alt', imageAltOverrides[src]);
        } else if (imageAltOverrides[filename]) {
          img.setAttribute('alt', imageAltOverrides[filename]);
        }
      });
    }, 100);
  }
}

/**
 * React hook to set page SEO on component mount or prop change
 */
export function usePageSEO(seo: SEOProps): void {
  useEffect(() => {
    setPageSEO(seo);
  }, [seo.title, seo.description, seo.path, seo.image]);
}

