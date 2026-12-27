import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { transformSync } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('❌ dist/index.html not found. Run "vite build" first.');
  process.exit(1);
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

function clampTitle(rawTitle, siteSuffix = ' | Ramam Textiles') {
  if (!rawTitle) return 'Ramam Textiles | Luxury Indian Textiles Jaipur';
  let clean = String(rawTitle)
    .trim()
    .replace(/^Ramam Textiles\s*(\||\•|—|-)\s*/i, '')
    .replace(/\s*(\||\•)\s*Ramam Textiles.*$/i, '')
    .trim();

  if (!clean) clean = 'Jaipur Handcrafted Textiles';
  let result = clean + siteSuffix;

  if (result.length > 60) {
    const maxClean = Math.max(18, 60 - siteSuffix.length - 1);
    let cut = clean.substring(0, maxClean);
    const lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > 14) {
      cut = cut.substring(0, lastSpace);
    }
    clean = cut.replace(/[,:;—\-\s]+$/, '') + '…';
    result = clean + siteSuffix;
  }
  return result;
}

function clampDescription(rawDesc) {
  if (!rawDesc) return 'Authentic Jaipur luxury hand block prints, artisan apparel, quilted bags, and custom textiles direct from Rajasthan.';
  const d = String(rawDesc).trim();
  if (d.length <= 155) return d;
  const trimmed = d.substring(0, 151);
  const lastSpace = trimmed.lastIndexOf(' ');
  return (lastSpace > 110 ? trimmed.substring(0, lastSpace) : trimmed).trim() + '...';
}

function toAbsoluteUrl(imgPath) {
  if (!imgPath) return `${BASE_URL}/logo.png`;
  if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) return imgPath;
  return `${BASE_URL}/${String(imgPath).replace(/^(\.|\/)+/, '')}`;
}

async function loadTsModule(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const { code } = transformSync(fs.readFileSync(fullPath, 'utf-8'), {
    loader: 'ts',
    format: 'esm',
  });
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const { CATEGORIES = [], PRODUCTS = [] } = await loadTsModule('src/data/products.ts');
const { JOURNAL_ARTICLES = [] } = await loadTsModule('src/data/journal.ts');
let allKeywordsMap = {};
try {
  const kwMod = await loadTsModule('src/data/allClusterKeywords.ts');
  allKeywordsMap = kwMod.ALL_CLUSTER_KEYWORDS || {};
} catch (e) {
  console.warn('Could not load allClusterKeywords in generate-spa-routes:', e.message);
}

// Core Static Page Definitions
const CORE_PAGE_SEO = {
  '/': {
    title: 'Ramam Textiles | Luxury Indian Textiles & Apparel Jaipur',
    description: 'Ramam Textiles in Jaipur crafts luxury hand block prints, artisan apparel, quilted bags, and custom textiles for global fashion brands.',
    h1: 'Ramam Textiles — Luxury Indian Hand Block Prints & Artisan Apparel Manufacturer Jaipur',
    snippet: 'Discover authentic Jaipur hand block prints, artisan apparel, quilted cotton duffle bags, and custom manufacturing direct from our Rajasthan atelier.'
  },
  '/shop': {
    title: 'Wholesale Catalog & Ready-To-Order SKUs | Ramam Textiles',
    description: 'Explore artisan quilted travel duffles, vanity pouches, laptop sleeves, and pure cotton fabrics. Low MOQ wholesale orders direct from Jaipur craftsmen.',
    h1: 'Jaipur Handcrafted Wholesale Catalog & Collections',
    snippet: 'Order direct from our artisan workshop with low minimum order quantities (MOQ 20–25 units), worldwide express air cargo, and custom private-label branding.'
  },
  '/collections': {
    title: 'Curated Sets & Heritage Editions | Ramam Textiles',
    description: 'Discover coordinated sets including quilted weekender bags, nesting cosmetic vanity trios, and artisan organizers block-printed with heritage Bagru and Sanganeri motifs.',
    h1: 'Curated Artisan Sets & Heritage Textile Editions',
    snippet: 'Coordinated lifestyle bags, cosmetic vanity organizers, and tech sleeves handcrafted using traditional Bagru mud-resist Dabu dyeing and Sanganer block prints.'
  },
  '/custom-manufacturing': {
    title: 'Custom Garment Manufacturing & OEM | Ramam Textiles',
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
    title: 'Wholesale Buyer Portal & Terms | Ramam Textiles',
    description: 'Access manufacturer FOB pricing, tiered volume discounts, fabric specifications, and custom branding services for retail boutiques and lifestyle brands.',
    h1: 'Direct Manufacturer Wholesale Terms & B2B Purchasing',
    snippet: 'Competitive FOB pricing, volume tier discounts, strict international export quality inspection, and air courier dispatch to USA, UK, Europe, Australia, and UAE.'
  },
  '/craftsmanship': {
    title: 'Bagru & Sanganer Handblock Heritage | Ramam Textiles',
    description: 'Explore the 400-year-old artisanal process of hand block carving, botanical mud-resist Dabu dyeing, pure river washing, and traditional sun curing in Rajasthan.',
    h1: 'The Living Heritage of Hand Block Printing in Rajasthan',
    snippet: 'Preserving four centuries of artisanal technique: hand-carved teak woodblocks, natural botanical pigments, fermented indigo vats, and sun-cured pure Indian cotton.'
  },
  '/lookbook': {
    title: 'Editorial Lookbook & Lifestyle Catalog | Ramam Textiles',
    description: 'High-fashion editorial showcase of handcrafted quilted cotton duffles, tote bags, and vanity pouches styled in Jaipur palatial architecture.',
    h1: 'Editorial Lifestyle Lookbook — Jaipur Royal Palaces',
    snippet: 'Visual style gallery showcasing our handcrafted quilted travel luggage, vanity cases, and resort lifestyle accessories in heritage Rajasthani architectural settings.'
  },
  '/blog': {
    title: 'Jaipur Artisan Textile Blog & Guides | Ramam Textiles',
    description: 'Expert technical guides on authentic Jaipur hand block printing, Bagru Dabu indigo dyeing, pure mulmul cotton sourcing, and private label apparel manufacturing.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Comprehensive chronicles, natural dye chemistry, block vs screen print verification, and low-MOQ export guides for fashion founders.'
  },
  '/blogs': {
    title: 'Jaipur Artisan Textile Blog & Guides | Ramam Textiles',
    description: 'Expert technical guides on authentic Jaipur hand block printing, Bagru Dabu indigo dyeing, pure mulmul cotton sourcing, and private label apparel manufacturing.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Comprehensive chronicles, natural dye chemistry, block vs screen print verification, and low-MOQ export guides for fashion founders.',
    canonicalRoute: '/blog',
    robots: 'noindex, follow'
  },
  '/journal': {
    title: 'Jaipur Artisan Textile Blog & Guides | Ramam Textiles',
    description: 'Practical guides and deep dives on sourcing pure Indian cotton, discerning authentic woodblock prints, caring for botanical dyes, and private label best practices.',
    h1: 'Artisan Textile Insights & Global Sourcing Guides',
    snippet: 'Technical articles on pure 60x60 cotton mulmul, natural indigo vat chemistry, ethical textile manufacturing, and private-label brand development.',
    canonicalRoute: '/blog',
    robots: 'noindex, follow'
  },
  '/about': {
    title: 'About Ramam Textiles | Jaipur Atelier | Ramam Textiles',
    description: 'Meet the heritage craftsmen and master printers behind Ramam Textiles. Preserving traditional Indian textile arts while meeting rigorous international export standards.',
    h1: 'Preserving Heritage Craftsmanship in the Pink City',
    snippet: 'Founded in Jaipur, Rajasthan, Ramam Textiles bridges centuries-old Indian artisan heritage with rigorous modern commercial quality standards for discerning global clients.'
  },
  '/contact': {
    title: 'Contact Jaipur Atelier & Workshop | Ramam Textiles',
    description: 'Direct communication desk for international buyers, retail store owners, and custom manufacturing inquiries. Visit our Jaipur workshop or schedule a video call.',
    h1: 'Contact Our Jaipur Atelier & Export Desk',
    snippet: 'Connect directly with our production coordinators for wholesale swatch requests, custom block printing inquiries, factory visits, or private-label quotes.'
  },
  '/faq': {
    title: 'Frequently Asked Questions & Buyer Guide | Ramam Textiles',
    description: 'Clear answers on minimum order quantities, physical swatch sampling, payment terms, international air cargo transit times, and custom brand labeling.',
    h1: 'Frequently Asked Questions & International Buyer Guide',
    snippet: 'Clear technical guidance on order minimums (MOQ), international delivery transit times (3-7 days via DHL/FedEx Express), sampling protocols, and payment terms.'
  },
  '/track': {
    title: 'Track Consignment & Dispatch | Ramam Textiles',
    description: 'Real-time production and international courier tracking for wholesale textile consignments and custom manufacturing orders dispatched from Jaipur.',
    h1: 'Track Consignment & International Air Freight Dispatch',
    snippet: 'Real-time tracking for wholesale orders, fabric consignments, and custom manufacturing dispatches shipped via international express cargo.',
    robots: 'noindex, nofollow'
  },
  '/track-order': {
    title: 'Track Consignment & Dispatch | Ramam Textiles',
    description: 'Real-time production and international courier tracking for wholesale textile consignments and custom manufacturing orders dispatched from Jaipur.',
    h1: 'Track Consignment & International Air Freight Dispatch',
    snippet: 'Real-time tracking for wholesale orders, fabric consignments, and custom manufacturing dispatches shipped via international express cargo.',
    canonicalRoute: '/track',
    robots: 'noindex, nofollow'
  },
  '/shipping-returns': {
    title: 'Worldwide Shipping & Returns Policy | Ramam Textiles',
    description: 'International export shipping timelines, customs duties, insured air freight, and quality inspection policy.',
    h1: 'International Air Freight, Customs & Export Assurance',
    snippet: 'Comprehensive shipping guidelines: insured international air cargo, customs clearance documentation, quality inspection approvals, and buyer protection.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Ramam Textiles',
    description: 'Privacy policy and client data protection standards at Ramam Textiles Jaipur.',
    h1: 'Privacy Policy & Buyer Data Protection',
    snippet: 'Our commitment to confidential client designs, proprietary block print patterns, and secure international transaction data protection.'
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Ramam Textiles',
    description: 'Official commercial terms, production milestones, sampling policies, and wholesale agreements.',
    h1: 'Commercial Terms, Production Milestones & Supply Agreement',
    snippet: 'Clear and transparent commercial agreements for sampling approvals, production lead times, intellectual property protections, and international export delivery.'
  },
  '/admin': {
    title: 'Staff & Admin Portal | Ramam Textiles',
    description: 'Authorized personnel portal for reviewing and publishing artisan blogs, SEO authority calibration, and webhook gateways.',
    h1: 'Ramam Textiles Atelier Administration & Blog Review Suite',
    snippet: 'Review and publish scheduled artisan blogs, audit E-E-A-T depth, and manage daily editorial pipelines.',
    robots: 'noindex, nofollow'
  },
  '/staff': {
    title: 'Staff Portal & Editorial Desk | Ramam Textiles',
    description: 'Authorized editorial and catalog administration portal for Ramam Textiles Jaipur staff members.',
    h1: 'Ramam Textiles Staff Portal',
    snippet: 'Authorized editorial and catalog administration portal for Ramam Textiles Jaipur staff members.',
    robots: 'noindex, nofollow'
  }
};

// Route Generator
const allRoutes = [];

// 1. Core pages
Object.keys(CORE_PAGE_SEO).forEach((route) => {
  if (route !== '/') {
    allRoutes.push({
      route,
      ...CORE_PAGE_SEO[route],
      image: `${BASE_URL}/logo.png`,
      schemaType: route === '/blog' ? 'Blog' : 'WebPage'
    });
  }
});

// 1B. Master SEO Clusters
const SEO_MASTER_CLUSTERS = [
  {
    slug: 'block-print-fabrics',
    route: '/collections/block-print-fabrics',
    title: 'Hand Block Print Fabrics & Textiles | Ramam Textiles',
    description: 'Explore authentic hand block print, Ajrakh, and Dabu artisan cotton fabrics. Ethical craftsmanship, vibrant natural dyes, and custom yardage. Shop today!',
    h1: 'Hand Block Print Fabrics & Artisan Textiles Direct from Jaipur',
    snippet: 'Explore authentic hand block print, Ajrakh, and Dabu artisan cotton fabrics. Ethical craftsmanship, vibrant natural dyes, and custom yardage directly from Jaipur artisans.',
    image: `${BASE_URL}/products/duffle-indigo.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['block-print-fabrics'] || []
  },
  {
    slug: 'apparel-ethnic-wear',
    route: '/collections/apparel-ethnic-wear',
    title: 'Block Print Apparel & Ethnic Wear | Ramam Textiles',
    description: 'Discover handcrafted block print kurtis, ethnic dresses, and breathable artisan garments. Premium organic cotton fabrics tailored for elegance. Browse now!',
    h1: 'Block Print Apparel & Handcrafted Ethnic Wear Collections',
    snippet: 'Discover handcrafted block print kurtis, jackets, and breathable artisan cotton garments crafted in Jaipur for global fashion boutiques.',
    image: `${BASE_URL}/products/duffle-kantha-patchwork.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['apparel-ethnic-wear'] || []
  },
  {
    slug: 'canvas-tote-bags',
    route: '/collections/canvas-tote-bags',
    title: 'Quilted Cotton Bags & Canvas Totes | Ramam Textiles',
    description: 'Shop handcrafted quilted cotton duffle bags, totes, and cosmetic pouches in bulk. Customizable block prints, cotton batting, and wholesale manufacturing pricing.',
    h1: 'Quilted Cotton Bags & Canvas Totes Wholesale Jaipur',
    snippet: 'Shop handcrafted quilted cotton duffle bags, everyday totes, and vanity pouches in bulk with customizable Jaipur hand block prints and low MOQs.',
    image: `${BASE_URL}/products/tote-sanganeri-ruffle-lifestyle.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['canvas-tote-bags'] || []
  },
  {
    slug: 'wholesale-bulk-fabrics',
    route: '/collections/wholesale-bulk-fabrics',
    title: 'Wholesale Textile Suppliers & Bulk | Ramam Textiles',
    description: 'Source wholesale apparel, quilted bags, and artisan fabric direct from manufacturers. Low MOQs, global door-to-door delivery, and factory pricing.',
    h1: 'Wholesale Textile Suppliers & Bulk Manufacturing in Jaipur',
    snippet: 'Source wholesale quilted bags, apparel, and artisan fabric direct from Jaipur manufacturers with low MOQs and worldwide air courier delivery.',
    image: `${BASE_URL}/products/duffle-pink-botanical.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['wholesale-bulk-fabrics'] || []
  },
  {
    slug: 'home-living-decor',
    route: '/collections/home-living-decor',
    title: 'Block Print Home Decor & Linens | Ramam Textiles',
    description: 'Elevate your living space with artisanal block print cushion covers, quilted mats, table runners, placemats, and napkins direct from Jaipur.',
    h1: 'Handcrafted Home Decor & Hand Block Print Living Furnishings',
    snippet: 'Artisanal block print cushion covers, quilted table runners, placemats, and napkins crafted with pure Indian cotton in Jaipur.',
    image: `${BASE_URL}/products/yoga-safari.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['home-living-decor'] || []
  },
  {
    slug: 'craft-diy-supplies',
    route: '/collections/craft-diy-supplies',
    title: 'Carved Wooden Blocks & Craft Supplies | Ramam Textiles',
    description: 'Shop hand-carved wooden textile printing blocks, felt sheets, and premium DIY fabric materials. Perfect for printmakers and ateliers.',
    h1: 'Carved Wooden Printing Blocks & DIY Textile Craft Supplies',
    snippet: 'Hand-carved Sheesham and Teak woodblock stamps and artisanal textile craft supplies directly from Jaipur workshops.',
    image: `${BASE_URL}/products/vanity-playing-cards.jpg`,
    schemaType: 'CollectionPage',
    clusterKeywords: allKeywordsMap['craft-diy-supplies'] || []
  }
];

SEO_MASTER_CLUSTERS.forEach((cluster) => {
  allRoutes.push(cluster);
});

// 2. Categories
CATEGORIES.forEach((cat) => {
  const catProducts = PRODUCTS.filter((p) => p.category === cat.id);
  allRoutes.push({
    route: `/category/${cat.slug}`,
    title: `${cat.name} | Ramam Textiles`,
    description: cat.description,
    h1: cat.name,
    snippet: `${cat.description} Explore ${catProducts.length} handcrafted wholesale SKUs.`,
    image: toAbsoluteUrl(cat.image),
    schemaType: 'CollectionPage',
    categoryProducts: catProducts
  });
});

// 3. Products
PRODUCTS.forEach((prod) => {
  allRoutes.push({
    route: `/product/${prod.slug}`,
    title: `${prod.name} | Ramam Textiles`,
    description: prod.description,
    h1: prod.name,
    snippet: `${prod.description}`,
    image: toAbsoluteUrl(prod.images && prod.images[0]),
    schemaType: 'Product',
    productData: prod
  });
});

// 4. Articles (/blog canonical; /blogs & /journal consolidated via canonical + noindex,follow)
JOURNAL_ARTICLES.forEach((art) => {
  const imgUrl = toAbsoluteUrl(art.coverImage);

  allRoutes.push({
    route: `/blog/${art.slug}`,
    title: `${art.title} | Ramam Textiles`,
    description: art.excerpt,
    h1: art.title,
    snippet: art.excerpt,
    image: imgUrl,
    schemaType: 'BlogPosting',
    articleData: art
  });

  allRoutes.push({
    route: `/blogs/${art.slug}`,
    title: `${art.title} | Ramam Textiles`,
    description: art.excerpt,
    h1: art.title,
    snippet: art.excerpt,
    image: imgUrl,
    schemaType: 'BlogPosting',
    articleData: art,
    canonicalRoute: `/blog/${art.slug}`,
    robots: 'noindex, follow'
  });

  allRoutes.push({
    route: `/journal/${art.slug}`,
    title: `${art.title} | Ramam Textiles`,
    description: art.excerpt,
    h1: art.title,
    snippet: art.excerpt,
    image: imgUrl,
    schemaType: 'BlogPosting',
    articleData: art,
    canonicalRoute: `/blog/${art.slug}`,
    robots: 'noindex, follow'
  });
});

// Load optional overrides from public/seo-published.json (filtering out stale truncated titles / INR prices)
let publishedOverrides = {};
const overridesFile = path.join(rootDir, 'public', 'seo-published.json');
if (fs.existsSync(overridesFile)) {
  try {
    publishedOverrides = JSON.parse(fs.readFileSync(overridesFile, 'utf-8'));
    console.log(`📄 Loaded ${Object.keys(publishedOverrides).length} records from public/seo-published.json`);
  } catch (err) {
    console.warn(`Could not parse public/seo-published.json: ${err.message}`);
  }
}

console.log(`Generating ${allRoutes.length} static entrypoint pages in dist/ for Google indexing & HTTP 200...`);

function buildRichStaticArticleHtml(art) {
  let html = '';

  if (art.author && art.author.name) {
    html += `
      <div style="margin:0 0 20px 0;padding:14px 18px;background:#FDFCFA;border-left:4px solid #9B332C;border-radius:6px;font-size:14px;color:#4A4039;">
        <strong>By ${escapeXml(art.author.name)}</strong>${art.author.role ? ` — ${escapeXml(art.author.role)}` : ''}${art.publishedDate ? ` &bull; ${escapeXml(art.publishedDate)}` : ''}${art.readTime ? ` &bull; ${escapeXml(art.readTime)}` : ''}
        ${art.author.bio ? `<p style="margin:6px 0 0 0;font-size:13px;color:#554D47;">${escapeXml(art.author.bio)}</p>` : ''}
      </div>
    `;
  }

  if (art.coverImage) {
    html += `
      <figure style="margin:0 0 24px 0;">
        <img src="${escapeXml(toAbsoluteUrl(art.coverImage))}" alt="${escapeXml(art.title)}" style="max-width:100%;height:auto;border-radius:10px;border:1px solid #E8DFD8;" />
      </figure>
    `;
  }

  if (Array.isArray(art.contentSections)) {
    for (const sec of art.contentSections) {
      html += '<section style="margin:24px 0;">';
      if (sec.heading) {
        html += `<h2 style="font-family:Georgia,serif;font-size:22px;color:#241A16;margin-bottom:8px;font-weight:600;">${escapeXml(sec.heading)}</h2>`;
      }
      if (sec.subheading) {
        html += `<h3 style="font-family:Georgia,serif;font-size:17px;color:#9B332C;margin-bottom:8px;font-weight:600;">${escapeXml(sec.subheading)}</h3>`;
      }
      if (sec.quote) {
        html += `<blockquote style="margin:12px 0;padding:12px 18px;border-left:3px solid #D4AF37;background:#FDFCFA;font-style:italic;color:#4A4039;">${escapeXml(sec.quote)}</blockquote>`;
      }
      if (sec.body) {
        const paras = String(sec.body).split(/\n\n+/).filter(Boolean);
        for (const p of paras) {
          html += `<p style="font-size:15px;color:#4A4039;margin-bottom:12px;">${escapeXml(p)}</p>`;
        }
      }
      if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
        html += '<ul style="margin:12px 0;padding-left:22px;color:#4A4039;">';
        for (const b of sec.bullets) {
          html += `<li style="margin-bottom:6px;font-size:15px;">${escapeXml(b)}</li>`;
        }
        html += '</ul>';
      }
      html += '</section>';
    }
  }

  if (art.table && Array.isArray(art.table.headers) && Array.isArray(art.table.rows)) {
    html += `
      <section style="margin:28px 0;">
        ${art.table.caption ? `<h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;">${escapeXml(art.table.caption)}</h2>` : ''}
        <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #E8DFD8;font-size:14px;">
          <thead>
            <tr style="background:#FAF6F2;">
              ${art.table.headers.map((h) => `<th style="text-align:left;padding:10px 12px;border:1px solid #E8DFD8;color:#241A16;">${escapeXml(h)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${art.table.rows.map((row) => `
              <tr>
                ${row.map((cell) => `<td style="padding:10px 12px;border:1px solid #E8DFD8;color:#4A4039;">${escapeXml(cell)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    `;
  }

  if (Array.isArray(art.faqs) && art.faqs.length > 0) {
    html += `
      <section style="margin:28px 0;padding:20px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:22px;color:#241A16;margin-bottom:14px;">Frequently Asked Questions</h2>
        ${art.faqs.map((f) => `
          <div style="margin-bottom:14px;">
            <h3 style="font-size:16px;color:#9B332C;margin-bottom:4px;font-weight:600;">${escapeXml(f.question)}</h3>
            <p style="font-size:15px;color:#4A4039;margin:0;">${escapeXml(f.answer)}</p>
          </div>
        `).join('')}
      </section>
    `;
  }

  html += `
    <div style="margin:28px 0;padding:20px;background:#FDFCFA;border:1px solid #E8DFD8;border-radius:10px;">
      <p style="margin:0 0 12px 0;font-weight:600;color:#241A16;">Ready to source authentic Jaipur hand block textiles and quilted accessories?</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="/contact" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Contact Atelier / Start Sourcing &rarr;</a>
        <a href="/shop" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Browse Wholesale Catalog</a>
        <a href="/collections/block-print-fabrics" style="display:inline-block;border:1px solid #241A16;color:#241A16;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Hand Block Print Collections</a>
      </div>
    </div>
  `;

  return html;
}

function buildRichStaticProductHtml(p) {
  const specs = p.specifications || {};
  const primaryImg = toAbsoluteUrl((p.images && p.images[0]) || '/logo.png');
  return `
    <div style="display:flex;gap:32px;flex-wrap:wrap;margin-top:20px;">
      <img src="${escapeXml(primaryImg)}" alt="${escapeXml(p.name)}" style="width:340px;height:425px;object-fit:cover;border-radius:10px;border:1px solid #E8DFD8;" />
      <div style="flex:1;min-width:280px;">
        <p style="font-size:15px;font-weight:700;color:#9B332C;">Wholesale &amp; Custom Batch Inquiries &bull; Direct Jaipur Atelier</p>
        <p style="margin:8px 0;"><strong>SKU:</strong> ${escapeXml(p.sku)}</p>
        <p style="margin:8px 0;"><strong>Collection:</strong> ${escapeXml(p.collection)}</p>
        <p style="margin:8px 0;"><strong>Fabric / Material:</strong> ${escapeXml(p.fabric)}</p>
        <p style="margin:8px 0;"><strong>Craft Technique:</strong> ${escapeXml(p.printTechnique)}</p>
        <p style="margin:8px 0;"><strong>Minimum Order Quantity (MOQ):</strong> ${p.moq || 25} pieces</p>
        <p style="margin:8px 0;"><strong>Lead Time:</strong> ${escapeXml(p.leadTime || '10-14 Days')}</p>
        ${Array.isArray(p.colors) && p.colors.length ? `<p style="margin:8px 0;"><strong>Available Variants / Print Shades:</strong> ${escapeXml(p.colors.join(', '))}</p>` : ''}
        ${Array.isArray(p.sizes) && p.sizes.length ? `<p style="margin:8px 0;"><strong>Available Sizes:</strong> ${escapeXml(p.sizes.join(', '))}</p>` : ''}
        <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
          <a href="/contact" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;">Request Wholesale Price &amp; Quote</a>
          <a href="/shop" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;">Browse Full Wholesale Catalog</a>
        </div>
      </div>
    </div>
    ${Array.isArray(p.highlights) && p.highlights.length > 0 ? `
      <section style="margin:28px 0;padding:20px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;">Craftsmanship &amp; Construction Highlights</h2>
        <ul style="padding-left:20px;color:#4A4039;margin:0;">
          ${p.highlights.map((hl) => `<li style="margin-bottom:6px;font-size:15px;">${escapeXml(hl)}</li>`).join('')}
        </ul>
      </section>
    ` : ''}
    <section style="margin:24px 0;padding:20px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
      <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;">Technical Export Specifications</h2>
      <ul style="list-style:none;padding:0;margin:0;color:#4A4039;font-size:14px;">
        ${specs.fabric ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Base Textile:</strong> ${escapeXml(specs.fabric)}</li>` : ''}
        ${specs.gsm ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Weight / GSM:</strong> ${escapeXml(specs.gsm)}</li>` : ''}
        ${specs.dimensions ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Dimensions:</strong> ${escapeXml(specs.dimensions)}</li>` : ''}
        ${specs.dyeType ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Dyeing Method:</strong> ${escapeXml(specs.dyeType)}</li>` : ''}
        ${specs.washCare ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Care Instructions:</strong> ${escapeXml(specs.washCare)}</li>` : ''}
        ${specs.hsCode ? `<li style="padding:6px 0;border-bottom:1px solid #F0E8DF;"><strong>Export HS Code:</strong> ${escapeXml(specs.hsCode)}</li>` : ''}
        ${specs.origin ? `<li style="padding:6px 0;"><strong>Origin:</strong> ${escapeXml(specs.origin)}</li>` : ''}
      </ul>
    </section>
  `;
}

allRoutes.forEach((entry) => {
  const override = publishedOverrides[entry.route];
  const hasCleanTitleOverride = override && override.seoTitle && !override.seoTitle.includes('…') && !override.seoTitle.includes('Ramam Textiles •');
  const rawTitle = hasCleanTitleOverride ? override.seoTitle : entry.title;
  const title = clampTitle(rawTitle);

  const hasCleanDescOverride = override && override.metaDescription && !override.metaDescription.endsWith('...');
  const rawDesc = hasCleanDescOverride ? override.metaDescription : entry.description;
  const description = clampDescription(rawDesc);

  const targetCanonicalPath = entry.canonicalRoute || entry.route;
  let canonicalUrl = `${BASE_URL}${targetCanonicalPath}`;
  if (entry.route === '/' && !canonicalUrl.endsWith('/')) {
    canonicalUrl += '/';
  } else if (targetCanonicalPath !== '/' && canonicalUrl.endsWith('/')) {
    canonicalUrl = canonicalUrl.slice(0, -1);
  }

  const image = (override && override.ogImage) ? toAbsoluteUrl(override.ogImage) : toAbsoluteUrl(entry.image);
  let html = baseIndexHtml;

  // 1. Update Title Tag
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeXml(title)}</title>`);

  // 2. Update Meta Description
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapeXml(description)}" />`);

  // 3. Update Canonical Tag
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // 3.1 Synchronize Worldwide Hreflang Alternate Tags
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
  html = html.replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeXml(image)}" />`);

  // 5. Update Twitter Tags
  html = html.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeXml(title)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeXml(description)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeXml(image)}" />`);

  // 5.1 Update Robots / Googlebot / Bingbot Directives (private & alias pages always enforce noindex rules)
  const effectiveRobots = entry.robots || (override && override.robotsDirectives) || null;
  if (effectiveRobots) {
    for (const bot of ['robots', 'googlebot', 'bingbot']) {
      const botRe = new RegExp(`<meta\\s+name=["']${bot}["'][^>]*>`, 'i');
      const botTag = `<meta name="${bot}" content="${escapeXml(effectiveRobots)}" />`;
      if (botRe.test(html)) {
        html = html.replace(botRe, botTag);
      } else {
        html = html.replace('</head>', `  ${botTag}\n</head>`);
      }
    }
  }

  // 6. Inject Route-Specific Schema.org JSON-LD (using clean Product/BlogPosting/FAQPage/BreadcrumbList graphs)
  let schemaJson = '';
  const hasInvalidOfferOverride = override && override.schemaJson && override.schemaJson.includes('AggregateOffer');

  if (entry.schemaType === 'Product' && entry.productData) {
    const p = entry.productData;
    const prodImages = (p.images && p.images.length > 0 ? p.images : ['/logo.png']).slice(0, 6).map(toAbsoluteUrl);
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          '@id': `${canonicalUrl}#product`,
          name: p.name,
          url: canonicalUrl,
          image: prodImages,
          description: p.description,
          sku: p.sku,
          mpn: p.sku,
          material: p.fabric,
          category: p.subcategory || p.category,
          color: Array.isArray(p.colors) && p.colors.length ? p.colors[0] : undefined,
          size: Array.isArray(p.sizes) && p.sizes.length ? p.sizes[0] : undefined,
          countryOfOrigin: {
            '@type': 'Country',
            name: 'India'
          },
          brand: {
            '@type': 'Brand',
            name: 'Ramam Textiles'
          },
          manufacturer: {
            '@type': 'Organization',
            '@id': `${BASE_URL}/#organization`,
            name: 'Ramam Textiles Jaipur'
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Wholesale Catalog', item: `${BASE_URL}/shop` },
            { '@type': 'ListItem', position: 3, name: p.name, item: canonicalUrl }
          ]
        }
      ]
    });
  } else if (entry.schemaType === 'BlogPosting' && entry.articleData) {
    const a = entry.articleData;
    const graph = [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        headline: a.title,
        image: [toAbsoluteUrl(a.coverImage)],
        description: a.excerpt,
        author: {
          '@type': 'Person',
          name: (a.author && a.author.name) || 'Ramam Textiles Craft Archive',
          jobTitle: (a.author && a.author.role) || 'Textile Specialist'
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'Ramam Textiles',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/logo.png`
          }
        },
        keywords: Array.isArray(a.tags) ? a.tags.join(', ') : 'Jaipur hand block print',
        mainEntityOfPage: canonicalUrl
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Artisan Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: a.title, item: canonicalUrl }
        ]
      }
    ];
    if (Array.isArray(a.faqs) && a.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: a.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer
          }
        }))
      });
    }
    schemaJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  } else if (override && override.schemaJson && override.schemaJson.trim() && !hasInvalidOfferOverride) {
    schemaJson = override.schemaJson.trim();
  } else if (entry.schemaType === 'CollectionPage') {
    schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: title,
          description: description,
          url: canonicalUrl
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: entry.h1, item: canonicalUrl }
          ]
        }
      ]
    });
  }

  if (schemaJson) {
    const schemaTag = `\n    <script type="application/ld+json">\n    ${schemaJson}\n    </script>\n  </head>`;
    html = html.replace('</head>', schemaTag);
  }

  // 7. Inject Instant Branded Loader + Route-Specific Semantic Static Fallback inside <div id="root">
  let bodyContent = '';
  if (entry.articleData) {
    bodyContent = buildRichStaticArticleHtml(entry.articleData);
  } else if (entry.productData) {
    bodyContent = buildRichStaticProductHtml(entry.productData);
  } else {
    bodyContent = `
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">Authentic Jaipur Artisan Craftsmanship &amp; Heritage Printing</h2>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:0;">
          Rooted in Rajasthan's historic textile settlements of Sanganer and Bagru, Ramam Textiles upholds four centuries of authentic hand block printing heritage using hand-carved Sheesham woodblocks, natural botanical mordants, fermented indigo vats, and combed Indian cotton.
        </p>
      </section>
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">Direct Atelier Wholesale Sourcing &amp; Worldwide Export</h2>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:16px;">
          We supply boutique retailers, fashion houses, and lifestyle brands globally with low minimum order quantities (20–25 units per style), custom woodblock development, Pantone matching, and insured express DHL/FedEx air freight.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="/shop" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Browse Ready Catalog</a>
          <a href="/wholesale" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Wholesale Terms</a>
          <a href="/bulk-enquiry" style="display:inline-block;border:1px solid #241A16;color:#241A16;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Request Bulk Quotation</a>
          <a href="/contact" style="display:inline-block;border:1px solid #E8DFD8;color:#554D47;background:#FAF6F2;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;">Contact Jaipur Atelier</a>
        </div>
      </section>
    `;
  }

  if (entry.categoryProducts && entry.categoryProducts.length > 0) {
    bodyContent += `
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(240px, 1fr));gap:20px;margin-top:24px;">
        ${entry.categoryProducts.map((p) => `
          <div style="border:1px solid #E8DFD8;border-radius:8px;padding:16px;background:#FFFFFF;">
            <img src="${escapeXml(toAbsoluteUrl((p.images && p.images[0]) || '/logo.png'))}" alt="${escapeXml(p.name)}" style="width:100%;height:220px;object-fit:cover;border-radius:4px;" />
            <h3 style="font-size:16px;margin:12px 0 6px 0;"><a href="/product/${escapeXml(p.slug)}" style="color:#241A16;text-decoration:none;">${escapeXml(p.name)}</a></h3>
            <p style="font-size:13px;color:#7A6E65;">${escapeXml(p.fabric)}</p>
            <a href="/product/${escapeXml(p.slug)}" style="font-size:13px;color:#9B332C;text-decoration:underline;">View Product &amp; Enquire Price &rarr;</a>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (entry.clusterKeywords && entry.clusterKeywords.length > 0) {
    bodyContent += `
      <section style="margin-top:36px;padding:24px;border-radius:12px;background:#FDFCFA;border:1px solid #E8DFD8;">
        <h3 style="font-size:18px;color:#9B332C;margin-bottom:8px;">Target Technical Sourcing Directory (${entry.clusterKeywords.length} Search Terms)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${entry.clusterKeywords.slice(0, 60).map((k) => `
            <a href="/shop?query=${encodeURIComponent(k.keyword || k)}" style="display:inline-block;padding:6px 14px;background:#FAF6F2;border:1px solid #E0D5C7;border-radius:20px;font-size:12px;color:#241A16;text-decoration:none;">
              ${escapeXml(k.keyword || k)}
            </a>
          `).join('')}
        </div>
      </section>
    `;
  }

  const fallbackContent = `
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
          <a href="/blog" style="color:#241A16;text-decoration:none;">Artisan Blog</a>
          <a href="/contact" style="color:#241A16;text-decoration:none;">Contact</a>
        </nav>
      </header>
      <main style="max-width:1100px;margin:40px auto;padding:0 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#241A16;line-height:1.7;">
        <article>
          <h1 style="font-family:Georgia,serif;font-size:30px;color:#9B332C;margin-bottom:16px;line-height:1.3;">${escapeXml(entry.h1)}</h1>
          <p style="font-size:16px;color:#4A4039;max-width:850px;margin-bottom:24px;">${escapeXml(entry.snippet)}</p>
          ${bodyContent}
        </article>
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
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');

  // 2. Also write to dist/[cleanRoute].html (handles non-trailing slash: /route with direct 200 OK)
  const targetHtmlFile = path.join(distDir, `${cleanRoute}.html`);
  const parentDir = path.dirname(targetHtmlFile);
  if (!fs.existsSync(parentDir)) {
    fs.mkdirSync(parentDir, { recursive: true });
  }
  fs.writeFileSync(targetHtmlFile, html, 'utf-8');
});

console.log(`✅ Successfully generated ${allRoutes.length} static entrypoint pages in dist/.`);
console.log(`🚀 All routes will now respond with HTTP 200 OK and clean canonical SEO metadata.`);
