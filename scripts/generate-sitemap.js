import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { transformSync } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://ramamtextiles.shop';
const FALLBACK_BASELINE_DATE = '2026-12-27';

let hasGitHistory = false;
try {
  const countStr = execSync('git rev-list --count HEAD', {
    cwd: rootDir,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
  hasGitHistory = Number(countStr) > 1;
} catch {}

const gitLastModCache = new Map();
function getGitLastMod(relPath, fallbackDate = FALLBACK_BASELINE_DATE) {
  if (!hasGitHistory || !relPath) return fallbackDate;
  const normalized = String(relPath).replace(/^(\.|\/)+/, '');
  if (gitLastModCache.has(normalized)) return gitLastModCache.get(normalized);
  let dateStr = fallbackDate;
  try {
    const out = execSync(`git log -1 --format=%cs -- "${normalized}"`, {
      cwd: rootDir,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) {
      dateStr = out;
    }
  } catch {}
  gitLastModCache.set(normalized, dateStr);
  return dateStr;
}

const MONTH_MAP = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

function parseArticleDate(rawDate, fallbackDate = FALLBACK_BASELINE_DATE) {
  if (!rawDate) return fallbackDate;
  const s = String(rawDate).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const fullMatch = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (fullMatch) {
    const mm = MONTH_MAP[fullMatch[1].toLowerCase()];
    const dd = fullMatch[2].padStart(2, '0');
    const yyyy = fullMatch[3];
    if (mm) return `${yyyy}-${mm}-${dd}`;
  }

  const monthYearMatch = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const mm = MONTH_MAP[monthYearMatch[1].toLowerCase()];
    const yyyy = monthYearMatch[2];
    if (mm) return `${yyyy}-${mm}-01`;
  }

  return fallbackDate;
}

// Static Canonical Core Pages with real source files for accurate lastmod resolution
const CORE_PAGES = [
  { url: '/', sourceFile: 'src/pages/HomePage.tsx', fallbackDate: '2027-01-01', changefreq: 'daily', priority: '1.0' },
  { url: '/shop', sourceFile: 'src/pages/ShopPage.tsx', fallbackDate: '2027-01-01', changefreq: 'daily', priority: '0.9' },
  { url: '/collections', sourceFile: 'src/pages/CollectionsPage.tsx', fallbackDate: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { url: '/collections/block-print-fabrics', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.95' },
  { url: '/collections/apparel-ethnic-wear', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.90' },
  { url: '/collections/canvas-tote-bags', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.90' },
  { url: '/collections/wholesale-bulk-fabrics', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.95' },
  { url: '/collections/home-living-decor', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.85' },
  { url: '/collections/craft-diy-supplies', sourceFile: 'src/data/seoClusters.ts', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.85' },
  { url: '/custom-manufacturing', sourceFile: 'src/pages/CustomManufacturingPage.tsx', fallbackDate: '2027-01-01', changefreq: 'monthly', priority: '0.9' },
  { url: '/wholesale', sourceFile: 'src/pages/WholesalePage.tsx', fallbackDate: '2027-01-01', changefreq: 'weekly', priority: '0.9' },
  { url: '/craftsmanship', sourceFile: 'src/pages/CraftsmanshipPage.tsx', fallbackDate: '2026-12-24', changefreq: 'monthly', priority: '0.8' },
  { url: '/lookbook', sourceFile: 'src/pages/LookbookPage.tsx', fallbackDate: '2026-12-24', changefreq: 'weekly', priority: '0.8' },
  { url: '/blog', sourceFile: 'src/data/journal.ts', fallbackDate: '2027-01-01', changefreq: 'daily', priority: '0.85' },
  { url: '/about', sourceFile: 'src/pages/AboutPage.tsx', fallbackDate: '2027-01-01', changefreq: 'monthly', priority: '0.7' },
  { url: '/contact', sourceFile: 'src/pages/ContactPage.tsx', fallbackDate: '2027-01-01', changefreq: 'monthly', priority: '0.7' },
  { url: '/faq', sourceFile: 'src/data/faqs.ts', fallbackDate: '2027-01-01', changefreq: 'monthly', priority: '0.6' },
  { url: '/shipping-returns', sourceFile: 'src/pages/LegalPage.tsx', fallbackDate: '2026-11-24', changefreq: 'monthly', priority: '0.5' },
  { url: '/privacy-policy', sourceFile: 'src/pages/LegalPage.tsx', fallbackDate: '2026-11-24', changefreq: 'yearly', priority: '0.4' },
  { url: '/terms-conditions', sourceFile: 'src/pages/LegalPage.tsx', fallbackDate: '2026-11-24', changefreq: 'yearly', priority: '0.4' },
];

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

function toAbsoluteImageUrl(img) {
  if (!img) return null;
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  const clean = String(img).replace(/^(\.|\/)+/, '');
  return `${BASE_URL}/${clean}`;
}

async function loadTsModule(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const { code } = transformSync(fs.readFileSync(fullPath, 'utf-8'), {
    loader: 'ts',
    format: 'esm',
  });
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

async function extractDataFromFiles() {
  const { CATEGORIES = [], PRODUCTS = [] } = await loadTsModule('src/data/products.ts');
  const { JOURNAL_ARTICLES = [] } = await loadTsModule('src/data/journal.ts');

  const productsDataDate = getGitLastMod('src/data/products.ts', FALLBACK_BASELINE_DATE);

  return {
    categories: CATEGORIES.map((c) => {
      const imgFile = c.image ? `public/${String(c.image).replace(/^(\.|\/)+/, '')}` : null;
      return {
        id: c.id,
        slug: c.slug,
        name: c.name,
        image: c.image || null,
        lastmod: getGitLastMod(imgFile, productsDataDate),
      };
    }),
    products: PRODUCTS.map((p) => {
      const primaryImg = p.images && p.images[0];
      const imgFile = primaryImg ? `public/${String(primaryImg).replace(/^(\.|\/)+/, '')}` : null;
      const defaultDate = primaryImg && primaryImg.includes('/catalog/') ? '2026-12-27' : '2026-11-18';
      return {
        slug: p.slug,
        name: p.name,
        image: primaryImg || null,
        lastmod: getGitLastMod(imgFile, defaultDate),
      };
    }),
    articles: JOURNAL_ARTICLES.map((a) => ({
      slug: a.slug,
      title: a.title,
      image: a.coverImage || null,
      lastmod: parseArticleDate(a.publishedDate, getGitLastMod('src/data/journal.ts', FALLBACK_BASELINE_DATE)),
    })),
  };
}

async function generateSitemapXml() {
  const { categories, products, articles } = await extractDataFromFiles();

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
  xml += '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';

  // 1. Core Pages
  for (const page of CORE_PAGES) {
    const lastmod = getGitLastMod(page.sourceFile, page.fallbackDate);
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}${page.url}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += '  </url>\n';
  }

  // 2. Category Pages
  for (const cat of categories) {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}/category/${escapeXml(cat.slug)}</loc>\n`;
    xml += `    <lastmod>${cat.lastmod}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.85</priority>\n`;
    if (cat.image) {
      const imgUrl = toAbsoluteImageUrl(cat.image);
      xml += '    <image:image>\n';
      xml += `      <image:loc>${escapeXml(imgUrl)}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(cat.name)}</image:title>\n`;
      xml += '    </image:image>\n';
    }
    xml += '  </url>\n';
  }

  // 3. Product Pages
  for (const prod of products) {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}/product/${escapeXml(prod.slug)}</loc>\n`;
    xml += `    <lastmod>${prod.lastmod}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.80</priority>\n`;
    if (prod.image) {
      const imgUrl = toAbsoluteImageUrl(prod.image);
      xml += '    <image:image>\n';
      xml += `      <image:loc>${escapeXml(imgUrl)}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(prod.name)}</image:title>\n`;
      xml += '    </image:image>\n';
    }
    xml += '  </url>\n';
  }

  // 4. Canonical Blog Pages (/blog/:slug only — real article publishedDate)
  for (const art of articles) {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}/blog/${escapeXml(art.slug)}</loc>\n`;
    xml += `    <lastmod>${art.lastmod}</lastmod>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.80</priority>\n`;
    if (art.image) {
      const imgUrl = toAbsoluteImageUrl(art.image);
      xml += '    <image:image>\n';
      xml += `      <image:loc>${escapeXml(imgUrl)}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(art.title)}</image:title>\n`;
      xml += '    </image:image>\n';
    }
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';
  return { xml, count: CORE_PAGES.length + categories.length + products.length + articles.length, categories, products, articles };
}

const { xml, count, categories, products, articles } = await generateSitemapXml();

const targetPath = path.join(rootDir, 'public/sitemap.xml');
fs.writeFileSync(targetPath, xml, 'utf-8');

console.log(`✅ Sitemap successfully generated at: ${targetPath}`);
console.log(`📊 Total canonical indexed URLs: ${count}`);
console.log(`   - Core Pages: ${CORE_PAGES.length}`);
console.log(`   - Category Pages: ${categories.length} (${categories.map(c => c.slug).join(', ')})`);
console.log(`   - Product Pages: ${products.length}`);
console.log(`   - Blog Articles: ${articles.length}`);
