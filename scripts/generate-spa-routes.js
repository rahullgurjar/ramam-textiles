import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('❌ dist/index.html not found. Run "vite build" first.');
  process.exit(1);
}


function clampTitle(rawTitle, siteSuffix = ' | Ramam Textiles') {
  if (!rawTitle) return 'Ramam Textiles | Luxury Indian Textiles Jaipur';
  let t = rawTitle.trim();
  // Strip existing suffix
  let clean = t.replace(/\s*(\||\•)\s*Ramam Textiles.*$/i, '').trim();
  let result = clean + siteSuffix;
  // If XML-escaped result is > 60 chars, trim clean further
  while (escapeXml(result).length > 60 && clean.length > 5) {
    clean = clean.substring(0, clean.length - 2).trim() + '…';
    result = clean + siteSuffix;
  }
  return result;
}

function clampDescription(rawDesc) {
  if (!rawDesc) return 'Authentic Jaipur luxury hand block prints, artisan apparel, quilted bags, and custom textiles direct from Rajasthan.';
  let d = rawDesc.trim();
  if (d.length <= 155) return d;
  const trimmed = d.substring(0, 151);
  const lastSpace = trimmed.lastIndexOf(' ');
  return (lastSpace > 110 ? trimmed.substring(0, lastSpace) : trimmed).trim() + '...';
}

const BASE_URL = 'https://ramamtextiles.shop';
const baseIndexHtml = fs.readFileSync(indexPath, 'utf-8');

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return String(unsafe).replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

function extractQuoted(text, field) {
  const dq = text.match(new RegExp(`${field}:\\s*"([^"]+)"`));
  if (dq) return dq[1];
  const sq = text.match(new RegExp(`${field}:\\s*'([^']+)'`));
  if (sq) return sq[1];
  return null;
}

// 1. Parse Categories & Products from src/data/products.ts
function parseProductsData() {
  const fileContent = fs.readFileSync(path.join(rootDir, 'src/data/products.ts'), 'utf-8');
  
  // Extract Categories
  const categories = [];
  const catBlocks = fileContent.match(/export\s+const\s+CATEGORIES:\s*CategoryInfo\[\]\s*=\s*\[([\s\S]*?)\];/);
  if (catBlocks) {
    const rawItems = catBlocks[1].split(/\{\s*id:/);
    for (let i = 1; i < rawItems.length; i++) {
      const item = rawItems[i];
      const id = extractQuoted(item, 'id') || (item.match(/^\s*['"]([^'"]+)['"]/) ? item.match(/^\s*['"]([^'"]+)['"]/)[1] : null);
      const slug = extractQuoted(item, 'slug') || id;
      const name = extractQuoted(item, 'name');
      const desc = extractQuoted(item, 'description');
      const image = extractQuoted(item, 'image');
      if (slug) {
        categories.push({
          id,
          slug,
          name: name || slug,
          description: desc || 'Authentic Jaipur handcrafted textiles and quilted accessories.',
          image: image ? (image.startsWith('http') ? image : `${BASE_URL}/${image.replace(/^(\.|\/)+/, '')}`) : `${BASE_URL}/logo.png`
        });
      }
    }
  }

  // Extract Products
  const products = [];
  const prodBlocks = fileContent.split(/\{\s*id:\s*['"]prod-/);
  for (let i = 1; i < prodBlocks.length; i++) {
    const b = prodBlocks[i];
    const slug = extractQuoted(b, 'slug');
    const name = extractQuoted(b, 'name');
    const sku = extractQuoted(b, 'sku') || `RT-PROD-${i}`;
    const desc = extractQuoted(b, 'description');
    const fabric = extractQuoted(b, 'fabric');
    const category = extractQuoted(b, 'category') || 'bags';
    const retailPriceMatch = b.match(/indicativeRetailInr:\s*(\d+)/);
    const retailPrice = retailPriceMatch ? parseInt(retailPriceMatch[1], 10) : 999;
    const imgMatch = b.match(/images:\s*\[\s*['"]([^'"]+)['"]/);
    const rawImg = imgMatch ? imgMatch[1] : '/logo.png';
    const image = rawImg.startsWith('http') ? rawImg : `${BASE_URL}/${rawImg.replace(/^(\.|\/)+/, '')}`;

    if (slug && name) {
      products.push({
        slug,
        name,
        sku,
        description: desc || 'Authentic handcrafted Jaipur luxury textile product by Ramam Textiles.',
        fabric: fabric || '100% Pure Jaipur Cotton',
        category,
        retailPrice,
        image
      });
    }
  }

  return { categories, products };
}

// 2. Parse Journal Articles from src/data/journal.ts
function parseJournalData() {
  const fileContent = fs.readFileSync(path.join(rootDir, 'src/data/journal.ts'), 'utf-8');
  const articles = [];
  const articleBlocks = fileContent.split(/\{\s*id:\s*['"][^'"]+['"],\s*slug:\s*['"]([^'"]+)['"]/);
  for (let i = 1; i < articleBlocks.length; i += 2) {
    const slug = articleBlocks[i];
    const rest = articleBlocks[i + 1] || '';
    const title = extractQuoted(rest, 'title');
    const excerpt = extractQuoted(rest, 'excerpt');
    const coverImage = extractQuoted(rest, 'coverImage');
    const rawImg = coverImage || '/logo.png';
    const image = rawImg.startsWith('http') ? rawImg : `${BASE_URL}/${rawImg.replace(/^(\.|\/)+/, '')}`;

    articles.push({
      slug,
      title: title || slug,
      excerpt: excerpt || 'Expert technical textile insights and artisanal craftsmanship guide from Ramam Textiles Jaipur.',
      image
    });
  }
  return articles;
}

const { categories, products } = parseProductsData();
const articles = parseJournalData();

// Core Static Page Definitions
const CORE_PAGE_SEO = {
  '/': {
    title: 'Ramam Textiles | Luxury Indian Textiles & Apparel Jaipur',
    description: 'Ramam Textiles in Jaipur crafts luxury hand block prints, artisan apparel, quilted bags, and custom textiles for global fashion brands.',
    h1: 'Ramam Textiles — Luxury Indian Hand Block Prints & Artisan Apparel Manufacturer Jaipur',
    snippet: 'Discover authentic Jaipur hand block prints, artisan apparel, quilted cotton duffle bags, and custom manufacturing direct from our Rajasthan atelier.'
  },
  '/shop': {
    title: 'Wholesale Catalog & Ready-To-Order SKUs | Ramam Textiles Jaipur',
    description: 'Explore artisan quilted travel duffles, vanity pouches, laptop sleeves, and pure cotton fabrics. Low MOQ wholesale orders direct from Jaipur craftsmen.',
    h1: 'Jaipur Handcrafted Wholesale Catalog & Collections',
    snippet: 'Order direct from our artisan workshop with low minimum order quantities (MOQ 25 units), worldwide express air cargo, and custom private-label branding.'
  },
  '/collections': {
    title: 'Curated Sets & Heritage Editions | Ramam Textiles Jaipur',
    description: 'Discover coordinated sets including quilted weekender bags, nesting cosmetic vanity trios, and artisan organizers block-printed with heritage Bagru and Sanganeri motifs.',
    h1: 'Curated Artisan Sets & Heritage Textile Editions',
    snippet: 'Coordinated lifestyle bags, cosmetic vanity organizers, and tech sleeves handcrafted using traditional Bagru mud-resist Dabu dyeing and Sanganer block prints.'
  },
  '/custom-manufacturing': {
    title: 'Custom Garment Manufacturing & Private Label OEM | Ramam Textiles Jaipur',
    description: 'Bespoke apparel production, custom wooden block carving, botanical dyeing, and private label packaging from our Jaipur atelier. Flexible minimums and global shipping.',
    h1: 'Custom Manufacturing & Private Label Atelier Jaipur',
    snippet: 'Full end-to-end manufacturing for global retail boutiques, fashion designers, and hospitality brands: custom woodblock carving, lab-dip color matching, and custom woven tags.'
  },
  
  '/bulk-enquiry': {
    title: 'Bulk Order & Wholesale Quote | Ramam Textiles',
    description: 'Submit wholesale inquiries for custom printing, apparel, and quilted bags with low MOQs and worldwide air dispatch from Jaipur.',
    h1: 'Request Wholesale Price Sheet & Bulk Order Quotation',
    snippet: 'Connect with our Jaipur export coordinators for tiered wholesale pricing, proto-sample strike-offs, and custom manufacturing tech packs.'
  },
  '/wholesale': {
    title: 'Wholesale Buyer Portal & Direct Atelier Terms | Ramam Textiles Jaipur',
    description: 'Access manufacturer FOB pricing, tiered volume discounts, fabric specifications, and custom branding services for retail boutiques and lifestyle brands.',
    h1: 'Direct Manufacturer Wholesale Terms & B2B Purchasing',
    snippet: 'Competitive FOB pricing, volume tier discounts, strict international export quality inspection, and air courier dispatch to USA, UK, Europe, Australia, and UAE.'
  },
  '/craftsmanship': {
    title: 'The Bagru & Sanganer Handblock Printing Heritage | Ramam Textiles Jaipur',
    description: 'Explore the 400-year-old artisanal process of hand block carving, botanical mud-resist Dabu dyeing, pure river washing, and traditional sun curing in Rajasthan.',
    h1: 'The Living Heritage of Hand Block Printing in Rajasthan',
    snippet: 'Preserving four centuries of artisanal technique: hand-carved teak woodblocks, natural botanical pigments, fermented indigo vats, and sun-cured pure Indian cotton.'
  },
  '/lookbook': {
    title: 'Editorial Lookbook & Lifestyle Catalog | Ramam Textiles Jaipur',
    description: 'High-fashion editorial showcase of handcrafted quilted cotton duffles, tote bags, and vanity pouches styled in Jaipur palatial architecture.',
    h1: 'Editorial Lifestyle Lookbook — Jaipur Royal Palaces',
    snippet: 'Visual style gallery showcasing our handcrafted quilted travel luggage, vanity cases, and resort lifestyle accessories in heritage Rajasthani architectural settings.'
  },
  '/blog': {
    title: 'Jaipur Artisan Textile Blog & Sourcing Guides | Ramam Textiles',
    description: 'Expert technical guides on authentic Jaipur hand block printing, Bagru Dabu indigo dyeing, pure mulmul cotton sourcing, and private label apparel manufacturing.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Comprehensive chronicles, natural dye chemistry, block vs screen print verification, and low-MOQ export guides for fashion founders.'
  },
  '/blogs': {
    title: 'Jaipur Artisan Textile Blog & Sourcing Guides | Ramam Textiles',
    description: 'Expert technical guides on authentic Jaipur hand block printing, Bagru Dabu indigo dyeing, pure mulmul cotton sourcing, and private label apparel manufacturing.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Comprehensive chronicles, natural dye chemistry, block vs screen print verification, and low-MOQ export guides for fashion founders.'
  },
  '/journal': {
    title: 'Textile Sourcing Journal & Artisan Insights | Ramam Textiles',
    description: 'Practical guides and deep dives on sourcing pure Indian cotton, discerning authentic woodblock prints, caring for botanical dyes, and private label best practices.',
    h1: 'Artisan Textile Insights & Global Sourcing Guides',
    snippet: 'Technical articles on pure 60x60 cotton mulmul, natural indigo vat chemistry, ethical textile manufacturing, and private-label brand development.'
  },
  '/about': {
    title: 'About Ramam Textiles | Authentic Jaipur Artisan Atelier & Workshop',
    description: 'Meet the heritage craftsmen and master printers behind Ramam Textiles. Preserving traditional Indian textile arts while meeting rigorous international export standards.',
    h1: 'Preserving Heritage Craftsmanship in the Pink City',
    snippet: 'Founded in Jaipur, Rajasthan, Ramam Textiles bridges centuries-old Indian artisan heritage with rigorous modern commercial quality standards for discerning global clients.'
  },
  '/contact': {
    title: 'Contact Jaipur Atelier & Production Workshop | Ramam Textiles',
    description: 'Direct communication desk for international buyers, retail store owners, and custom manufacturing inquiries. Visit our Jaipur workshop or schedule a video call.',
    h1: 'Contact Our Jaipur Atelier & Export Desk',
    snippet: 'Connect directly with our production coordinators for wholesale swatch requests, custom block printing inquiries, factory visits, or private-label quotes.'
  },
  '/faq': {
    title: 'Frequently Asked Questions & Buyer Knowledge Base | Ramam Textiles',
    description: 'Clear answers on minimum order quantities, physical swatch sampling, payment terms, international air cargo transit times, and custom brand labeling.',
    h1: 'Frequently Asked Questions & International Buyer Guide',
    snippet: 'Clear technical guidance on order minimums (MOQ), international delivery transit times (3-7 days via DHL/FedEx Express), sampling protocols, and payment terms.'
  },
  '/track': {
    title: 'Track Consignment & Production Dispatch | Ramam Textiles',
    description: 'Real-time production and international courier tracking for wholesale textile consignments and custom manufacturing orders dispatched from Jaipur.',
    h1: 'Track Consignment & International Air Freight Dispatch',
    snippet: 'Real-time tracking for wholesale orders, fabric consignments, and custom manufacturing dispatches shipped via international express cargo.'
  },
  '/shipping-returns': {
    title: 'Worldwide Shipping & Returns Policy | Ramam Textiles',
    description: 'International export shipping timelines, customs duties, insured air freight, and quality inspection policy.',
    h1: 'International Air Freight, Customs & Export Assurance',
    snippet: 'Comprehensive shipping guidelines: insured international air cargo, customs clearance documentation, quality inspection approvals, and buyer protection.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Ramam Textiles Jaipur',
    description: 'Privacy policy and client data protection standards at Ramam Textiles Jaipur.',
    h1: 'Privacy Policy & Buyer Data Protection',
    snippet: 'Our commitment to confidential client designs, proprietary block print patterns, and secure international transaction data protection.'
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Ramam Textiles Jaipur',
    description: 'Official commercial terms, production milestones, sampling policies, and wholesale agreements.',
    h1: 'Commercial Terms, Production Milestones & Supply Agreement',
    snippet: 'Clear and transparent commercial agreements for sampling approvals, production lead times, intellectual property protections, and international export delivery.'
  },
  '/admin': {
    title: 'Staff & Admin Portal | Blog Review & Publishing Suite | Ramam Textiles',
    description: 'Authorized personnel portal for reviewing and publishing artisan blogs, SEO authority calibration, and webhook gateways.',
    h1: 'Ramam Textiles Atelier Administration & Blog Review Suite',
    snippet: 'Review and publish scheduled artisan blogs, audit E-E-A-T depth, and manage daily editorial pipelines.'
  },
  '/staff': {
    title: 'Staff Portal & Editorial Desk | Ramam Textiles',
    description: 'Staff portal for daily blog publishing and review.',
    h1: 'Ramam Textiles Staff Portal',
    snippet: 'Staff portal for daily blog publishing and review.'
  }
};

// Route Generator
const allRoutes = [];

// 1. Core pages
Object.keys(CORE_PAGE_SEO).forEach(route => {
  if (route !== '/') {
    allRoutes.push({
      route,
      ...CORE_PAGE_SEO[route],
      image: `${BASE_URL}/logo.png`,
      schemaType: 'WebPage'
    });
  }
});

// 1B. Master SEO Clusters from WEBSITE CLUSTER SERP & METADATA DIRECTORY.xlsx
let allKeywordsMap = {};
try {
  const kwFile = fs.readFileSync(path.join(rootDir, 'src/data/allClusterKeywords.ts'), 'utf-8');
  const jsonMatch = kwFile.match(/export const ALL_CLUSTER_KEYWORDS:[^{]*=([\s\S]*?);/);
  if (jsonMatch) {
    allKeywordsMap = (new Function('return ' + jsonMatch[1]))();
  }
} catch (e) {
  console.warn('Could not load allClusterKeywords in generate-spa-routes:', e.message);
}

const SEO_MASTER_CLUSTERS = [
  {
    slug: 'block-print-fabrics',
    route: '/collections/block-print-fabrics',
    title: 'Hand Block Print Fabrics & Artisan Textiles | Buy Online',
    description: 'Explore authentic hand block print, Ajrakh, and Dabu artisan cotton fabrics. Ethical craftsmanship, vibrant natural dyes, and custom yardage. Shop today!',
    h1: 'Hand Block Print Fabrics & Artisan Textiles Direct from Jaipur',
    snippet: 'Explore authentic hand block print, Ajrakh, and Dabu artisan cotton fabrics. Ethical craftsmanship, vibrant natural dyes, and custom yardage. Shop today!',
    image: `${BASE_URL}/products/duffle-indigo.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['block-print-fabrics'] || []
  },
  {
    slug: 'apparel-ethnic-wear',
    route: '/collections/apparel-ethnic-wear',
    title: 'Block Print Apparel & Ethnic Wear Collections',
    description: 'Discover handcrafted block print kurtis, ethnic dresses, and breathable artisan garments. Premium organic cotton fabrics tailored for elegance. Browse now!',
    h1: 'Block Print Apparel & Handcrafted Ethnic Wear Collections',
    snippet: 'Discover handcrafted block print kurtis, ethnic dresses, and breathable artisan garments. Premium organic cotton fabrics tailored for elegance. Browse now!',
    image: `${BASE_URL}/products/duffle-kantha-patchwork.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['apparel-ethnic-wear'] || []
  },
  {
    slug: 'canvas-tote-bags',
    route: '/collections/canvas-tote-bags',
    title: 'Cotton Canvas Tote Bags in Bulk & Wholesale Custom Totes',
    description: 'Shop eco-friendly cotton canvas tote bags in bulk. Customizable block prints, heavy-duty fabric, and wholesale manufacturing pricing. Request your instant quote!',
    h1: 'Cotton Canvas Tote Bags Wholesale & Custom Printed Totes',
    snippet: 'Shop eco-friendly canvas tote bags in bulk. Customizable block prints, heavy-duty cotton, and wholesale manufacturing pricing. Request your instant quote!',
    image: `${BASE_URL}/products/tote-sanganeri-ruffle-lifestyle.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['canvas-tote-bags'] || []
  },
  {
    slug: 'wholesale-bulk-fabrics',
    route: '/collections/wholesale-bulk-fabrics',
    title: 'Wholesale Fabric Suppliers & Bulk Textile Manufacturing',
    description: 'Source wholesale apparel and artisan fabric direct from manufacturers. Low MOQs, global door-to-door delivery, and factory pricing. Partner with us today!',
    h1: 'Wholesale Fabric Suppliers & Bulk Textile Manufacturing in Jaipur',
    snippet: 'Source wholesale apparel and artisan fabric direct from manufacturers. Low MOQs, global door-to-door delivery, and factory pricing. Partner with us today!',
    image: `${BASE_URL}/products/duffle-pink-botanical.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['wholesale-bulk-fabrics'] || []
  },
  {
    slug: 'home-living-decor',
    route: '/collections/home-living-decor',
    title: 'Handcrafted Home Decor & Block Print Living Furnishings',
    description: 'Elevate your living space with artisanal block print cushion covers, throws, table linens, and heavy upholstery fabrics. Bring craft home—order online!',
    h1: 'Handcrafted Home Decor & Hand Block Print Living Furnishings',
    snippet: 'Elevate your living space with artisanal block print cushion covers, throws, table linens, and heavy upholstery fabrics. Bring craft home—order online!',
    image: `${BASE_URL}/products/yoga-safari.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['home-living-decor'] || []
  },
  {
    slug: 'craft-diy-supplies',
    route: '/collections/craft-diy-supplies',
    title: 'Carved Wooden Printing Blocks & Textile Craft Supplies',
    description: 'Shop hand-carved wooden textile printing blocks, felt sheets, and premium DIY fabric materials. Perfect for printmakers and artisans. Start crafting today!',
    h1: 'Carved Wooden Printing Blocks & DIY Textile Craft Supplies',
    snippet: 'Shop hand-carved wooden textile printing blocks, felt sheets, and premium DIY fabric materials. Perfect for printmakers and artisans. Start crafting today!',
    image: `${BASE_URL}/products/vanity-playing-cards.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['craft-diy-supplies'] || []
  }
];

SEO_MASTER_CLUSTERS.forEach(cluster => {
  allRoutes.push(cluster);
});

// 2. Categories
categories.forEach(cat => {
  const catProducts = products.filter(p => p.category === cat.id);
  allRoutes.push({
    route: `/category/${cat.slug}`,
    title: `${cat.name} | Jaipur Hand Block Prints | Ramam Textiles`,
    description: cat.description,
    h1: `${cat.name}`,
    snippet: `${cat.description} Explore ${catProducts.length} handcrafted wholesale SKUs.`,
    image: cat.image,
    schemaType: 'CollectionPage',
    categoryProducts: catProducts
  });
});

// 3. Products
products.forEach(prod => {
  allRoutes.push({
    route: `/product/${prod.slug}`,
    title: `${prod.name} | Ramam Textiles Jaipur`,
    description: prod.description,
    h1: `${prod.name}`,
    snippet: `Authentic Jaipur hand block printed: ${prod.fabric}. Direct wholesale & custom OEM inquiries from Jaipur.`,
    image: prod.image,
    schemaType: 'Product',
    productData: prod
  });
});

// 4. Articles (Dual generate /blog and /journal for maximum SEO indexing)
articles.forEach(art => {
  // Primary /blog route
  allRoutes.push({
    route: `/blog/${art.slug}`,
    title: `Ramam Textiles • ${art.title}`,
    description: art.excerpt,
    h1: `${art.title}`,
    snippet: art.excerpt,
    image: art.image,
    schemaType: 'BlogPosting',
    articleData: art
  });

  // Alias /blogs route
  allRoutes.push({
    route: `/blogs/${art.slug}`,
    title: `Ramam Textiles • ${art.title}`,
    description: art.excerpt,
    h1: `${art.title}`,
    snippet: art.excerpt,
    image: art.image,
    schemaType: 'BlogPosting',
    articleData: art
  });

  // Alias /journal route
  allRoutes.push({
    route: `/journal/${art.slug}`,
    title: `Ramam Textiles • ${art.title}`,
    description: art.excerpt,
    h1: `${art.title}`,
    snippet: art.excerpt,
    image: art.image,
    schemaType: 'BlogPosting',
    articleData: art
  });
});

// Check for manual overrides saved or exported to public/seo-published.json
let publishedOverrides = {};
const overridesFile = path.join(rootDir, 'public', 'seo-published.json');
if (fs.existsSync(overridesFile)) {
  try {
    publishedOverrides = JSON.parse(fs.readFileSync(overridesFile, 'utf-8'));
    console.log(`📄 Found and applied ${Object.keys(publishedOverrides).length} custom published SEO overrides from public/seo-published.json`);
  } catch (err) {
    console.warn(`Could not parse public/seo-published.json: ${err.message}`);
  }
}

console.log(`Generating ${allRoutes.length} static entrypoint pages in dist/ for Google indexing & HTTP 200...`);

allRoutes.forEach(entry => {
  const override = publishedOverrides[entry.route];
  const rawTitle = (override && override.seoTitle) ? override.seoTitle : entry.title;
  const title = clampTitle(rawTitle);
  const rawDesc = (override && override.metaDescription) ? override.metaDescription : entry.description;
  const description = clampDescription(rawDesc);
  let canonicalUrl = (override && override.canonicalUrl) ? override.canonicalUrl : `${BASE_URL}${entry.route}`;
  if (entry.route === '/' && !canonicalUrl.endsWith('/')) {
    canonicalUrl += '/';
  } else if (entry.route !== '/' && canonicalUrl.endsWith('/')) {
    canonicalUrl = canonicalUrl.slice(0, -1);
  }
  const image = (override && override.ogImage) ? override.ogImage : entry.image;
  let html = baseIndexHtml;

  // 1. Update Title Tag
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeXml(title)}</title>`);

  // 2. Update Meta Description
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapeXml(description)}" />`);

  // 3. Update Canonical Tag (strictly normalized absolute HTTPS)
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // 3.1 Synchronize Worldwide Hreflang Alternate Tags (x-default & en)
  for (const lang of ['x-default', 'en']) {
    const hreflangRe = new RegExp(`<link\\s+rel=["']alternate["']\\s+hreflang=["']${lang}["'][^>]*>`, 'i');
    const tag = `<link rel="alternate" hreflang="${lang}" href="${canonicalUrl}" />`;
    if (hreflangRe.test(html)) {
      html = html.replace(hreflangRe, tag);
    } else {
      html = html.replace('</head>', `  ${tag}\n</head>`);
    }
  }

  // 4. Update OpenGraph Tags
  html = html.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeXml(title)}" />`);
  html = html.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeXml(description)}" />`);
  html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${image}" />`);

  // 5. Update Twitter Tags
  html = html.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeXml(title)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeXml(description)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${image}" />`);

  // 5.1 Update Robots Directives if overridden
  if (override && override.robotsDirectives) {
    if (html.includes('<meta name="robots"')) {
      html = html.replace(/<meta\s+name=["']robots["'][^>]*>/i, `<meta name="robots" content="${escapeXml(override.robotsDirectives)}" />`);
    } else {
      html = html.replace('</head>', `  <meta name="robots" content="${escapeXml(override.robotsDirectives)}" />\n</head>`);
    }
  }

  // 6. Inject Schema.org JSON-LD
  let schemaJson = '';
  if (override && override.schemaJson && override.schemaJson.trim()) {
    schemaJson = override.schemaJson.trim();
  } else if (entry.schemaType === 'Product' && entry.productData) {
    const p = entry.productData;
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      image: [p.image],
      description: p.description,
      sku: p.sku,
      mpn: p.sku,
      brand: {
        '@type': 'Brand',
        name: 'Ramam Textiles'
      },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Organization',
          name: 'Ramam Textiles Jaipur'
        }
      }
    });
  } else if (entry.schemaType === 'BlogPosting' && entry.articleData) {
    const a = entry.articleData;
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: a.title,
      image: [a.image],
      description: a.excerpt,
      author: {
        '@type': 'Organization',
        name: 'Ramam Textiles Craft Archive'
      },
      publisher: {
        '@type': 'Organization',
        name: 'Ramam Textiles',
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/logo.png`
        }
      },
      mainEntityOfPage: canonicalUrl
    });
  } else if (entry.schemaType === 'WebSite' || entry.route === '/') {
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          name: 'Ramam Textiles',
          alternateName: [
            'Ramam Textiles Jaipur',
            'Ramam',
            'RamamTextiles',
            'Ramam Textiles Atelier'
          ],
          url: `${BASE_URL}/`,
          publisher: {
            '@id': `${BASE_URL}/#organization`
          }
        },
        {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'Ramam Textiles',
          legalName: 'Ramam Textiles Jaipur',
          url: `${BASE_URL}/`,
          logo: `${BASE_URL}/logo.png`,
          description: entry.description,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jaipur',
            addressRegion: 'Rajasthan',
            postalCode: '302020',
            addressCountry: 'IN'
          },
          sameAs: [
            'https://www.instagram.com/ramamtextiles'
          ]
        }
      ]
    });
  } else if (entry.schemaType === 'CollectionPage') {
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: entry.title,
      description: entry.description,
      url: canonicalUrl
    });
  }

  if (schemaJson) {
    const schemaTag = `\n    <script type="application/ld+json">\n    ${schemaJson}\n    </script>\n  </head>`;
    html = html.replace('</head>', schemaTag);
  }

  // 7. Inject Instant Branded Loader + Semantic Static Fallback inside <div id="root">
  let fallbackContent = `
    <div id="rt-initial-loader" role="status" aria-label="Loading Ramam Textiles" style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background-color:#F5EEE6;color:#241A16;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;text-align:center;padding:24px;">
      <div style="position:relative;width:56px;height:56px;margin-bottom:14px;">
        <div style="position:absolute;inset:0;border-radius:9999px;border:2px solid rgba(212,175,55,0.35);"></div>
        <div style="position:absolute;inset:0;border-radius:9999px;border:2px solid #9B332C;border-top-color:transparent;animation:rt-spin 0.8s linear infinite;"></div>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:13px;font-weight:700;color:#9B332C;">RT</div>
      </div>
      <div style="font-family:Georgia,serif;font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#241A16;">Ramam Textiles Jaipur</div>
    </div>
    <div id="seo-static-container" style="min-height:100vh;background-color:#FAF6F2;color:#241A16;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <header style="padding:20px 24px;border-bottom:1px solid #E8DFD8;background:#FDFCFA;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
      <a href="/" style="font-family:Georgia,serif;font-size:22px;font-weight:700;color:#9B332C;text-decoration:none;letter-spacing:1px;">RAMAM TEXTILES</a>
      <nav style="display:flex;gap:16px;font-size:14px;flex-wrap:wrap;font-weight:600;">
        <a href="/shop" style="color:#241A16;text-decoration:none;">Wholesale Catalog</a>
        <a href="/collections" style="color:#241A16;text-decoration:none;">Collections</a>
        <a href="/wholesale" style="color:#241A16;text-decoration:none;">Wholesale</a>
        <a href="/custom-manufacturing" style="color:#241A16;text-decoration:none;">Custom OEM</a>
        <a href="/about" style="color:#241A16;text-decoration:none;">About</a>
        <a href="/journal" style="color:#241A16;text-decoration:none;">Journal</a>
        <a href="/contact" style="color:#241A16;text-decoration:none;">Contact</a>
      </nav>
    </header>
    <main style="max-width:1100px;margin:40px auto;padding:0 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#241A16;line-height:1.7;">
      <h1 style="font-family:Georgia,serif;font-size:30px;color:#9B332C;margin-bottom:16px;line-height:1.3;">${escapeXml(entry.h1)}</h1>
      <p style="font-size:16px;color:#4A4039;max-width:850px;margin-bottom:24px;">${escapeXml(entry.snippet)}</p>

      <section style="margin:28px 0;padding:24px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">Authentic Jaipur Artisan Craftsmanship &amp; Heritage Printing</h2>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:0;">
          Rooted in Rajasthan's historic textile craft settlements of Sanganer and Bagru, Ramam Textiles upholds four centuries of authentic hand block printing heritage. Master woodcarvers hand-chisel seasoned Teak and Sheesham wood blocks with delicate floral bootis, imperial Mughal jals, and geometric trellises. Utilizing natural botanical mordanting, harda tannin priming, and certified AZO-free pigments or 30-day fermented natural indigo vats, our artisans stamp each meter of combed cotton with rhythmic accuracy and sustainable care. Every fabric piece undergoes sun drying and pure river wash treatments to ensure long-lasting colorfastness and luxurious softness.
        </p>
      </section>

      <section style="margin:28px 0;padding:24px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">Direct Atelier Wholesale Sourcing &amp; Custom Manufacturing</h2>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:16px;">
          Ramam Textiles provides full-package OEM manufacturing and wholesale supply to boutique retailers, fashion designers, and department stores across 40+ countries. We offer low minimum order quantities starting at just 25 units per style, custom wooden block carving in 5-7 business days, Pantone TCX color matching, pure cotton batting for channel-quilted luggage, and insured express door-to-door international air freight. Our dedicated export documentation team manages customs clearances, certificates of origin, and seamless logistics from Jaipur directly to your doorstep.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="/shop" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Browse Ready Catalog</a>
          <a href="/wholesale" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Wholesale Pricing Terms</a>
          <a href="/bulk-enquiry" style="display:inline-block;border:1px solid #241A16;color:#241A16;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Request Bulk Quotation</a>
          <a href="/contact" style="display:inline-block;border:1px solid #E8DFD8;color:#554D47;background:#FAF6F2;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;">Contact Jaipur Atelier</a>
        </div>
      </section>
  `;

  if (entry.productData) {
    const p = entry.productData;
    fallbackContent += `
      <div style="display:flex;gap:32px;flex-wrap:wrap;margin-top:24px;">
        <img src="${p.image}" alt="${escapeXml(p.name)}" style="width:340px;height:340px;object-fit:cover;border-radius:8px;border:1px solid #E8DFD8;" />
        <div style="flex:1;min-width:280px;">
          <p style="font-size:16px;font-weight:bold;color:#9B332C;">Wholesale &amp; Custom Batch Inquiries <span style="font-size:13px;color:#7A6E65;">(Direct Jaipur Atelier)</span></p>
          <p style="margin:12px 0;"><strong>SKU:</strong> ${escapeXml(p.sku)}</p>
          <p style="margin:12px 0;"><strong>Fabric:</strong> ${escapeXml(p.fabric)}</p>
          <p style="margin:16px 0;line-height:1.7;">${escapeXml(p.description)}</p>
          <div style="margin-top:24px;">
            <a href="/contact" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;margin-right:12px;">Request Wholesale Quote</a>
            <a href="/shop" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;">View All Products</a>
          </div>
        </div>
      </div>
    `;
  } else if (entry.categoryProducts && entry.categoryProducts.length > 0) {
    fallbackContent += `
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(240px, 1fr));gap:20px;margin-top:24px;">
        ${entry.categoryProducts.map(p => `
          <div style="border:1px solid #E8DFD8;border-radius:8px;padding:16px;background:#FFFFFF;">
            <img src="${p.image}" alt="${escapeXml(p.name)}" style="width:100%;height:180px;object-fit:cover;border-radius:4px;" />
            <h3 style="font-size:16px;margin:12px 0 6px 0;"><a href="/product/${p.slug}" style="color:#241A16;text-decoration:none;">${escapeXml(p.name)}</a></h3>
            <p style="font-size:13px;color:#7A6E65;">${escapeXml(p.fabric)}</p>
            <a href="/product/${p.slug}" style="font-size:13px;color:#9B332C;text-decoration:underline;">View Details →</a>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (entry.clusterKeywords && entry.clusterKeywords.length > 0) {
    fallbackContent += `
      <section style="margin-top:36px;padding:24px;border-radius:12px;background:#FDFCFA;border:1px solid #E8DFD8;">
        <h3 style="font-size:18px;color:#9B332C;margin-bottom:8px;">Target Technical Sourcing & Keyword Directory (${entry.clusterKeywords.length} Search Terms)</h3>
        <p style="font-size:13px;color:#7A6E65;margin-bottom:16px;">Authentic commercial textile search phrases and production categories directly supported by our Jaipur workshop:</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${entry.clusterKeywords.map(k => `
            <a href="/shop?query=${encodeURIComponent(k.keyword || k)}" style="display:inline-block;padding:6px 14px;background:#FAF6F2;border:1px solid #E0D5C7;border-radius:20px;font-size:12px;color:#241A16;text-decoration:none;">
              ${escapeXml(k.keyword || k)} ${k.monthlySearches ? `<span style="font-size:10px;color:#9B332C;margin-left:4px;">(${k.monthlySearches >= 1000 ? (k.monthlySearches/1000).toFixed(0)+'k' : k.monthlySearches}/mo)</span>` : ''}
            </a>
          `).join('')}
        </div>
      </section>
    `;
  }

  fallbackContent += `
    </main>
    <footer style="margin-top:60px;padding:36px 20px;border-top:1px solid #E8DFD8;background:#FAF6F2;text-align:center;font-size:13px;color:#7A6E65;">
      <div style="max-width:800px;margin:0 auto 16px auto;display:flex;justify-content:center;gap:18px;flex-wrap:wrap;">
        <a href="/shipping-returns" style="color:#7A6E65;text-decoration:none;">Shipping &amp; Returns</a>
        <span>&bull;</span>
        <a href="/privacy-policy" style="color:#7A6E65;text-decoration:none;">Privacy Policy</a>
        <span>&bull;</span>
        <a href="/terms-conditions" style="color:#7A6E65;text-decoration:none;">Terms &amp; Conditions</a>
        <span>&bull;</span>
        <a href="/faq" style="color:#7A6E65;text-decoration:none;">Buyer FAQ</a>
        <span>&bull;</span>
        <a href="/bulk-enquiry" style="color:#7A6E65;text-decoration:none;">Bulk Quotation</a>
      </div>
      <p style="margin:0;">&copy; ${new Date().getFullYear()} Ramam Textiles, Jaipur, Rajasthan, India. All rights reserved.</p>
      <p style="margin-top:6px;font-size:12px;color:#A0968E;">Authentic Hand Block Prints &bull; Quilted Bags &bull; Wholesale Apparel Export</p>
    </footer>
    </div>
  `;

  const rootStartIdx = html.indexOf('<div id="root"');
  const bodyEndIdx = html.indexOf('</body>');
  if (rootStartIdx !== -1 && bodyEndIdx !== -1) {
    const beforeRoot = html.substring(0, rootStartIdx);
    const afterBody = html.substring(bodyEndIdx);
    html = beforeRoot + '<div id="root" class="overflow-x-hidden w-full relative">\n' + fallbackContent + '\n    </div>\n  ' + afterBody;
  } else {
    html = html.replace(/<div id=["']root["'][^>]*>[\s\S]*?<\/div>/i, '<div id="root" class="overflow-x-hidden w-full relative">' + fallbackContent + '</div>');
  }

  // 1. Write to dist/[cleanRoute]/index.html (handles trailing slash: /route/)
  const cleanRoute = entry.route.replace(/^\//, '');
  const targetDir = path.join(distDir, cleanRoute);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  const targetIndex = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetIndex, html, 'utf-8');

  // 2. Also write to dist/[cleanRoute].html (handles non-trailing slash: /route with direct 200 OK)
  const targetHtmlFile = path.join(distDir, `${cleanRoute}.html`);
  const parentDir = path.dirname(targetHtmlFile);
  if (!fs.existsSync(parentDir)) {
    fs.mkdirSync(parentDir, { recursive: true });
  }
  fs.writeFileSync(targetHtmlFile, html, 'utf-8');
});

console.log(`✅ Successfully generated ${allRoutes.length} static entrypoint pages in dist/.`);
console.log(`🚀 All routes will now respond with HTTP 200 OK and customized SEO tags on GitHub Pages.`);
