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

function formatTitle(rawTitle) {
  if (!rawTitle) return 'Wholesale Hand Block Print Quilted Bags Manufacturer in Jaipur | Ramam Textiles';
  return String(rawTitle).trim();
}

function formatDescription(rawDesc) {
  if (!rawDesc) return 'Ramam Textiles, Jaipur — manufacturer of hand block print quilted bags, pouches and home textiles. Private label available, export to all countries. Ask for our wholesale catalogue.';
  return String(rawDesc).trim();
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

// Core Static Page Definitions
const CORE_PAGE_SEO = {
  '/': {
    title: 'Wholesale Hand Block Print Quilted Bags Manufacturer in Jaipur | Ramam Textiles',
    description: 'Ramam Textiles, Jaipur — manufacturer of hand block print quilted bags, pouches and home textiles. Private label available, export to all countries. Ask for our wholesale catalogue.',
    h1: 'Wholesale Hand Block Print Quilted Bags, Made in Jaipur',
    snippet: 'Ramam Textiles manufactures hand block print quilted bags, pouches and home textiles in Jaipur with private label options and export to all countries.'
  },
  '/shop': {
    title: 'Wholesale Hand Block Print Bags, Pouches & Home Textiles Catalog | Ramam Textiles',
    description: 'Explore hand block print quilted tote bags, sling bags, vanity pouches, and home textiles. MOQ differs per product in our wholesale catalogue — direct from Jaipur manufacturer.',
    h1: 'Handcrafted Textile Catalog — Bags, Pouches & Home Textiles',
    snippet: 'Explore quilted tote bags, sling bags, pouches, and home textiles in our 27-product wholesale catalogue. MOQ is different for every product — it is clearly mentioned with each product in our catalogue.'
  },
  '/collections': {
    title: 'Wholesale Hand Block Print Collections — Jaipur Manufacturer | Ramam Textiles',
    description: 'Wholesale hand block print quilted bags, pouches, and home textiles from our Jaipur manufacturer studio for boutiques, resellers, and private label brands worldwide.',
    h1: 'Wholesale Hand Block Print Collections',
    snippet: 'Coordinated quilted bags, vanity pouches, and home textiles handcrafted in Jaipur for boutiques, resellers, and private label brands.'
  },
  '/custom-manufacturing': {
    title: 'Custom Private Label Quilted Bags & Pouches Manufacturer Jaipur | Ramam Textiles',
    description: 'Custom hand block print quilted bags, pouches, and home textiles manufacturing with custom wooden block carving, own logo tags, and private label packaging in Jaipur.',
    h1: 'Custom Hand Block Quilted Bags, Pouches & Home Textiles in Jaipur',
    snippet: 'Custom quilted tote bags, pouches, and home textiles with your own design, custom wooden block carving, and private label tags.'
  },
  '/bulk-enquiry': {
    title: 'Bulk Order & Wholesale Quotation Request | Ramam Textiles',
    description: 'Submit wholesale requirements for bulk hand block print quilted bags, pouches, and home textiles. MOQ differs per product — request catalogue and quote from Jaipur.',
    h1: 'Request Wholesale Catalogue & Bulk Order Quotation',
    snippet: 'Submit your bulk order inquiry for hand block print quilted bags, pouches, and home textiles. MOQ is different for every product — it is clearly mentioned with each product in our catalogue.'
  },
  '/wholesale': {
    title: 'Wholesale Block Print Bags & Pouches — Bulk Order, Private Label | Ramam Textiles Jaipur',
    description: 'Wholesale hand block print quilted bags and pouches direct from Jaipur manufacturer for boutiques, resellers and brands. MOQ differs per product, private label available.',
    h1: 'Wholesale Hand Block Print Bags, Direct from Jaipur Manufacturer',
    snippet: 'Ramam Textiles manufactures hand block print quilted bags, pouches and home textiles in Jaipur. Boutiques, resellers and brands can order in bulk at manufacturer pricing — no middleman.',
    isWholesalePage: true
  },
  '/craftsmanship': {
    title: 'Bagru & Sanganer Hand Block Printing Heritage | Ramam Textiles',
    description: 'Explore the 400-year-old artisanal process of hand block carving, botanical mud-resist Dabu dyeing, river washing, and sun curing for quilted bags and home textiles in Jaipur.',
    h1: 'The Living Heritage of Hand Block Printing in Rajasthan',
    snippet: 'Preserving four centuries of artisanal technique: hand-carved teak woodblocks, natural botanical pigments, fermented indigo vats, and sun-cured pure Indian cotton.'
  },
  '/lookbook': {
    title: 'Editorial Lookbook — Quilted Bags, Pouches & Home Textiles | Ramam Textiles',
    description: 'Visual lookbook of handcrafted quilted cotton tote bags, sling bags, vanity pouches, and home textiles styled in Jaipur.',
    h1: 'Editorial Lifestyle Lookbook — Jaipur Hand Block Prints',
    snippet: 'Visual gallery showcasing handcrafted quilted tote bags, sling bags, vanity pouches, and home textiles crafted in Jaipur.'
  },
  '/blog': {
    title: 'Jaipur Artisan Textile Blog & Sourcing Guides | Ramam Textiles',
    description: 'Expert technical guides on Jaipur hand block printing, Bagru Dabu indigo dyeing, pure cotton quilting, and wholesale sourcing for boutiques and brands.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Guides on natural indigo dyeing, wooden block printing, cotton quilting, and wholesale sourcing from Jaipur.'
  },
  '/blogs': {
    title: 'Jaipur Artisan Textile Blog Archive | Ramam Textiles',
    description: 'Archive index of Ramam Textiles Jaipur technical guides on hand block printing, Bagru Dabu indigo dyeing, quilted bags, and wholesale sourcing.',
    h1: 'Jaipur Artisan Textile Blog & Technical Sourcing Guides',
    snippet: 'Archive of Jaipur hand block printing guides and sourcing chronicles.',
    canonicalRoute: '/blog',
    robots: 'noindex, follow'
  },
  '/journal': {
    title: 'Artisan Textile Sourcing Journal | Ramam Textiles',
    description: 'Practical guides and deep dives on sourcing pure Indian cotton, discerning authentic woodblock prints, caring for botanical dyes, and private label wholesale ordering.',
    h1: 'Artisan Textile Insights & Global Sourcing Guides',
    snippet: 'Technical articles on pure Indian cotton, natural indigo vat chemistry, and wholesale textile sourcing from Jaipur.',
    canonicalRoute: '/blog',
    robots: 'noindex, follow'
  },
  '/about': {
    title: 'About Ramam Textiles | Hand Block Print Manufacturer in Jaipur',
    description: 'Meet the Jaipur artisans and block printers behind Ramam Textiles, manufacturing hand block print quilted bags, pouches, and home textiles for global boutiques.',
    h1: 'Preserving Hand Block Craftsmanship in Jaipur',
    snippet: 'Ramam Textiles manufactures hand block print quilted bags, pouches, and home textiles in Jaipur, Rajasthan.'
  },
  '/contact': {
    title: 'Contact Jaipur Manufacturer — WhatsApp & Wholesale Desk | Ramam Textiles',
    description: 'Contact Ramam Textiles in Jaipur, Rajasthan for wholesale quilted bags, pouches, and home textiles. Reach us on WhatsApp +91 70143 05557 or ramamtextiles@gmail.com.',
    h1: 'Contact Our Jaipur Manufacturing Desk',
    snippet: 'WhatsApp: +91 70143 05557 | Email: ramamtextiles@gmail.com | Hours: Mon-Sat 9 AM-7 PM | Location: Jaipur, Rajasthan.',
    isContactPage: true
  },
  '/faq': {
    title: 'Wholesale FAQ & Buyer Guide — MOQ, Catalogue & Export | Ramam Textiles',
    description: 'Answers on product-wise catalogue MOQ, custom designs, private label tags, payment terms, and worldwide shipping from our Jaipur workshop.',
    h1: 'Frequently Asked Questions & Buyer Guide',
    snippet: 'Answers on MOQ, wholesale catalogue prices, custom designs, payment terms, and international export from Jaipur.'
  },
  '/track': {
    title: 'Track Wholesale Consignment & Dispatch | Ramam Textiles',
    description: 'Production and courier dispatch tracking for wholesale quilted bags, pouches, and home textiles shipped from Jaipur.',
    h1: 'Track Consignment & International Dispatch',
    snippet: 'Real-time tracking for wholesale orders and custom manufacturing dispatches shipped from Jaipur.',
    robots: 'noindex, nofollow'
  },
  '/track-order': {
    title: 'Track Order & Consignment Status | Ramam Textiles',
    description: 'Order status and dispatch tracking portal for Ramam Textiles wholesale consignments shipped from Jaipur.',
    h1: 'Track Consignment & International Dispatch',
    snippet: 'Track wholesale consignments and export air courier dispatches from Jaipur.',
    canonicalRoute: '/track',
    robots: 'noindex, nofollow'
  },
  '/shipping-returns': {
    title: 'Worldwide Shipping & Returns Policy | Ramam Textiles',
    description: 'International export shipping timelines, customs clearance, air freight dispatch, and wholesale quality inspection policy for Ramam Textiles.',
    h1: 'International Air Freight, Customs & Export Assurance',
    snippet: 'Worldwide courier delivery, export documentation, quality inspection approvals, and buyer protection.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Ramam Textiles',
    description: 'Privacy policy and client design confidentiality safeguards at Ramam Textiles Jaipur.',
    h1: 'Privacy Policy & Buyer Data Protection',
    snippet: 'Protection for confidential buyer designs, custom prints, and wholesale order inquiries.'
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Ramam Textiles',
    description: 'Commercial wholesale terms, production milestones, custom sampling agreements, and export conditions at Ramam Textiles.',
    h1: 'Commercial Terms, Production Milestones & Supply Agreement',
    snippet: 'Commercial terms for sampling approvals, production lead times, and international export.'
  },
  '/admin': {
    title: 'Staff & Admin Portal | Ramam Textiles',
    description: 'Authorized personnel portal for reviewing and publishing artisan blogs and catalog operations at Ramam Textiles.',
    h1: 'Ramam Textiles Atelier Administration & Blog Review Suite',
    snippet: 'Authorized administration portal for Ramam Textiles.',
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
    title: 'Wholesale Hand Block Print Fabrics — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print cotton fabrics direct from our Jaipur manufacturer for boutiques, resellers, and private label brands. Pure Indian cotton yardage exported globally.',
    h1: 'Wholesale Hand Block Print Fabrics, Direct from Jaipur Manufacturer',
    snippet: 'Hand block print, Ajrakh, and Dabu cotton fabrics stamped in Jaipur for boutiques, resellers, and private label collections.',
    image: `${BASE_URL}/products/duffle-indigo.jpg`,
    schemaType: 'CollectionPage'
  },
  {
    slug: 'apparel-ethnic-wear',
    route: '/collections/apparel-ethnic-wear',
    title: 'Wholesale Artisanal Pouches & Soft Carryalls — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print quilted pouches, toiletry organizers, and travel sets from our Jaipur manufacturer for boutiques, resellers, and private label collections.',
    h1: 'Wholesale Hand Block Print Pouches & Quilted Accessories',
    snippet: 'Quilted pouches, vanity organizers, and travel accessories handcrafted with hand block prints in Jaipur for boutiques and resellers.',
    image: `${BASE_URL}/products/duffle-kantha-patchwork.jpg`,
    schemaType: 'CollectionPage'
  },
  {
    slug: 'canvas-tote-bags',
    route: '/collections/canvas-tote-bags',
    title: 'Wholesale Quilted Tote & Sling Bags — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print quilted tote bags, sling bags, and cotton carryalls from our Jaipur manufacturer for boutiques, resellers, and private label brands.',
    h1: 'Wholesale Quilted Tote & Sling Bags, Made in Jaipur',
    snippet: 'Handcrafted quilted cotton tote bags, sling bags, and travel duffles with Jaipur hand block prints and private label options.',
    image: `${BASE_URL}/products/tote-sanganeri-ruffle-lifestyle.jpg`,
    schemaType: 'CollectionPage'
  },
  {
    slug: 'wholesale-bulk-fabrics',
    route: '/collections/wholesale-bulk-fabrics',
    title: 'Wholesale Bulk Hand Block Print Textiles — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print quilted bags, pouches, and home textiles direct from Jaipur manufacturer for boutiques, resellers, and private label sourcing worldwide.',
    h1: 'Wholesale Quilted Bags, Pouches & Home Textiles — Jaipur Manufacturer',
    snippet: 'Wholesale quilted bags, pouches, and home textiles direct from our Jaipur workshop with private label options and export to all countries.',
    image: `${BASE_URL}/products/duffle-pink-botanical.jpg`,
    schemaType: 'CollectionPage'
  },
  {
    slug: 'home-living-decor',
    route: '/collections/home-living-decor',
    title: 'Wholesale Block Print Home Textiles — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand block print home textiles — cushion covers, table runners, placemats, and napkins from our Jaipur manufacturer for boutiques, resellers, and private label stores.',
    h1: 'Wholesale Hand Block Print Home Textiles — Cushion Covers & Table Linens',
    snippet: 'Artisanal block print cushion covers, quilted table runners, placemats, and napkins crafted with pure Indian cotton in Jaipur.',
    image: `${BASE_URL}/products/yoga-safari.jpg`,
    schemaType: 'CollectionPage'
  },
  {
    slug: 'craft-diy-supplies',
    route: '/collections/craft-diy-supplies',
    title: 'Wholesale Carved Wooden Printing Blocks — Hand Block Print | Ramam Textiles',
    description: 'Wholesale hand-carved wooden printing blocks and craft kits from our Jaipur manufacturer for boutiques, resellers, craft studios, and private label printmakers.',
    h1: 'Wholesale Carved Wooden Printing Blocks & Textile Craft Supplies',
    snippet: 'Hand-carved Sheesham and Teak woodblock stamps and artisanal textile craft supplies directly from Jaipur workshops.',
    image: `${BASE_URL}/products/vanity-playing-cards.jpg`,
    schemaType: 'CollectionPage'
  }
];

SEO_MASTER_CLUSTERS.forEach((cluster) => {
  allRoutes.push(cluster);
});

// 2. Categories (Collection Views)
CATEGORIES.forEach((cat) => {
  const catProducts = PRODUCTS.filter((p) => p.category === cat.id);
  allRoutes.push({
    route: `/category/${cat.slug}`,
    title: `Wholesale ${cat.name} — Hand Block Print | Ramam Textiles`,
    description: `Wholesale ${cat.name.toLowerCase()} direct from our Jaipur manufacturer for boutiques, resellers, and private label brands. ${cat.description}`,
    h1: cat.name,
    snippet: `${cat.description} Explore ${catProducts.length} handcrafted wholesale SKUs.`,
    image: toAbsoluteUrl(cat.image),
    schemaType: 'CollectionPage',
    categoryProducts: catProducts
  });
});

// 3. Products
PRODUCTS.forEach((prod) => {
  const sizeLabel = Array.isArray(prod.sizes) && prod.sizes.length ? prod.sizes[0] : 'Standard size';
  const leadTimeLabel = prod.leadTime || '12-18 Days';
  allRoutes.push({
    route: `/product/${prod.slug}`,
    title: `${prod.name} Wholesale — Hand Block Print, Jaipur Manufacturer | Ramam Textiles`,
    description: `Order ${prod.name} (${prod.sku}) in bulk directly from our Jaipur hand block print workshop. View size (${sizeLabel}), MOQ & ${leadTimeLabel} lead time on page — get wholesale catalogue on WhatsApp.`,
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
    description: `Editorial archive copy — ${art.excerpt}`,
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
    description: `Jaipur craft journal mirror — ${art.excerpt}`,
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

  const textHint = `${art.title || ''} ${art.category || ''} ${(art.tags || []).join(' ')}`.toLowerCase();
  const relProduct = (art.featuredProductSlug && PRODUCTS.find((p) => p.slug === art.featuredProductSlug)) ||
    PRODUCTS.find((p) => textHint.includes('indigo') ? p.slug.includes('indigo') : textHint.includes('pouch') ? p.slug.includes('pouch') : p.slug === 'tote-bag') ||
    PRODUCTS[0];
  const col1 = textHint.includes('bag') || textHint.includes('tote') || textHint.includes('pouch') || textHint.includes('duffle')
    ? { href: '/collections/canvas-tote-bags', label: 'Wholesale Quilted Tote & Sling Bags Collection' }
    : { href: '/collections/block-print-fabrics', label: 'Wholesale Hand Block Print Fabrics Collection' };
  const col2 = textHint.includes('cushion') || textHint.includes('home') || textHint.includes('linen') || textHint.includes('table')
    ? { href: '/collections/home-living-decor', label: 'Wholesale Hand Block Print Home Textiles Collection' }
    : { href: '/collections/wholesale-bulk-fabrics', label: 'Wholesale Bulk Hand Block Print Textiles' };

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
    <div style="margin:28px 0;padding:22px;background:#FAF5EE;border:1px solid #D4AF37;border-radius:12px;">
      <p style="margin:0 0 10px 0;font-weight:700;color:#241A16;font-size:15px;">Explore Related Wholesale Hand Block Print Collections</p>
      <ul style="margin:0 0 16px 0;padding-left:20px;color:#9B332C;font-size:14px;">
        ${relProduct ? `<li style="margin-bottom:6px;"><a href="/product/${escapeXml(relProduct.slug)}" style="color:#9B332C;font-weight:600;text-decoration:underline;">${escapeXml(relProduct.name)} — Wholesale Jaipur Manufacturer</a></li>` : ''}
        <li style="margin-bottom:6px;"><a href="${col1.href}" style="color:#9B332C;font-weight:600;text-decoration:underline;">${col1.label}</a></li>
        <li style="margin-bottom:6px;"><a href="${col2.href}" style="color:#9B332C;font-weight:600;text-decoration:underline;">${col2.label}</a></li>
      </ul>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#FFFFFF;padding:12px 22px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:13px;">Get Wholesale Catalogue on WhatsApp</a>
        <a href="/contact" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:12px 20px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:13px;">Contact Atelier / Start Sourcing &rarr;</a>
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
        <p style="font-size:15px;font-weight:700;color:#9B332C;">Wholesale &amp; Private Label Inquiries &bull; Direct Jaipur Manufacturer</p>
        <p style="margin:8px 0;"><strong>SKU:</strong> ${escapeXml(p.sku)}</p>
        <p style="margin:8px 0;"><strong>Collection:</strong> ${escapeXml(p.collection)}</p>
        <p style="margin:8px 0;"><strong>Fabric / Material:</strong> ${escapeXml(p.fabric)}</p>
        <p style="margin:8px 0;"><strong>Craft Technique:</strong> ${escapeXml(p.printTechnique)}</p>
        <p style="margin:8px 0;"><strong>Minimum Order Quantity (MOQ):</strong> MOQ is different for every product — it is clearly mentioned with each product in our catalogue.</p>
        <p style="margin:8px 0;"><strong>Lead Time:</strong> ${escapeXml(p.leadTime || '12-18 Days')}</p>
        ${Array.isArray(p.colors) && p.colors.length ? `<p style="margin:8px 0;"><strong>Available Variants / Print Shades:</strong> ${escapeXml(p.colors.join(', '))}</p>` : ''}
        ${Array.isArray(p.sizes) && p.sizes.length ? `<p style="margin:8px 0;"><strong>Available Sizes:</strong> ${escapeXml(p.sizes.join(', '))}</p>` : ''}
        <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
          <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#FFFFFF;padding:12px 24px;border-radius:9999px;text-decoration:none;font-weight:bold;">Get Catalogue on WhatsApp</a>
          <a href="/contact" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold;">Request Wholesale Quote</a>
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
  const title = formatTitle(rawTitle);

  const hasCleanDescOverride = override && override.metaDescription && !override.metaDescription.endsWith('...');
  const rawDesc = hasCleanDescOverride ? override.metaDescription : entry.description;
  const description = formatDescription(rawDesc);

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
  } else if (entry.isWholesalePage) {
    bodyContent = `
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">What We Make</h2>
        <ul style="padding-left:20px;color:#554D47;font-size:15px;line-height:1.7;">
          <li>Quilted tote bags, sling bags, pouches &amp; vanity sets, and home textiles.</li>
          <li>Our catalogue has 27 products and we make many more custom quilted items.</li>
          <li>Own design welcome for bulk wholesale and private label production.</li>
        </ul>
      </section>
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">MOQ &amp; Private Label</h2>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:10px;">MOQ is different for every product — it is clearly mentioned with each product in our catalogue.</p>
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:0;">Private label available with your own brand logo, woven neck/inside labels, hangtags, and boutique packaging.</p>
      </section>
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">How to Order</h2>
        <ol style="padding-left:20px;color:#554D47;font-size:15px;line-height:1.8;">
          <li>Ask for catalogue on WhatsApp</li>
          <li>Choose product and print</li>
          <li>Price confirmed per product</li>
          <li>Production in Jaipur</li>
          <li>Packing and dispatch — export to all countries</li>
        </ol>
      </section>
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:10px;font-weight:600;">FAQ</h2>
        <p style="font-size:15px;color:#241A16;margin-bottom:6px;"><strong>Where do I get prices?</strong></p>
        <p style="font-size:15px;color:#554D47;margin-bottom:12px;">In the catalogue / on WhatsApp as per product.</p>
        <p style="font-size:15px;color:#241A16;margin-bottom:6px;"><strong>Can I send my own design?</strong></p>
        <p style="font-size:15px;color:#554D47;margin-bottom:16px;">Yes.</p>
        <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#FFFFFF;padding:14px 28px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:15px;">Get Catalogue on WhatsApp</a>
      </section>
    `;
  } else if (entry.isContactPage) {
    bodyContent = `
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;color:#241A16;margin-bottom:12px;font-weight:600;">Direct Jaipur Manufacturer Contact</h2>
        <p style="font-size:15px;color:#554D47;margin:6px 0;"><strong>WhatsApp:</strong> <a href="https://wa.me/917014305557" style="color:#059669;font-weight:bold;text-decoration:none;">+91 70143 05557</a></p>
        <p style="font-size:15px;color:#554D47;margin:6px 0;"><strong>Email:</strong> <a href="mailto:ramamtextiles@gmail.com" style="color:#9B332C;text-decoration:none;">ramamtextiles@gmail.com</a></p>
        <p style="font-size:15px;color:#554D47;margin:6px 0;"><strong>Hours:</strong> Mon-Sat 9 AM-7 PM</p>
        <p style="font-size:15px;color:#554D47;margin:6px 0 16px 0;"><strong>Location:</strong> Jaipur, Rajasthan</p>
        <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#FFFFFF;padding:12px 24px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:14px;">Get Catalogue on WhatsApp</a>
      </section>
    `;
  } else {
    bodyContent = `
      <section style="margin:24px 0;padding:22px;background:#FFFFFF;border:1px solid #E8DFD8;border-radius:10px;">
        <p style="font-size:15px;color:#554D47;line-height:1.7;margin-bottom:14px;">
          MOQ is different for every product — it is clearly mentioned with each product in our catalogue. Ask on WhatsApp for wholesale quilted bags, pouches, and home textiles with private label options and export to all countries.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#059669;color:#FFFFFF;padding:10px 20px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:13px;">Get Catalogue on WhatsApp</a>
          <a href="/shop" style="display:inline-block;background:#9B332C;color:#FFFFFF;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Browse Ready Catalog</a>
          <a href="/wholesale" style="display:inline-block;border:1px solid #9B332C;color:#9B332C;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:13px;">Wholesale Terms</a>
          <a href="/contact" style="display:inline-block;border:1px solid #E8DFD8;color:#554D47;background:#FAF6F2;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:13px;">Contact Manufacturer</a>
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
        <p style="margin-top:6px;font-size:12px;color:#A0968E;">Authentic Jaipur hand block print quilted bags, pouches &amp; home textiles.<br />Direct wholesale manufacturer sourcing, private label options &amp; export to all countries.</p>
      </footer>
      <a href="https://wa.me/917014305557" target="_blank" rel="noopener noreferrer" aria-label="Get Catalogue on WhatsApp" style="position:fixed;bottom:20px;right:20px;z-index:9999;background:#059669;color:#FFFFFF;padding:12px 18px;border-radius:9999px;font-weight:700;font-size:13px;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,0.2);">WhatsApp Catalogue</a>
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
