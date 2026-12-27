import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { transformSync } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://ramamtextiles.shop';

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

async function generateRss() {
  const journalTsPath = path.join(rootDir, 'src/data/journal.ts');
  const publicDir = path.join(rootDir, 'public');
  const distDir = path.join(rootDir, 'dist');

  if (!fs.existsSync(journalTsPath)) {
    console.error('journal.ts not found');
    return;
  }

  const { code } = transformSync(fs.readFileSync(journalTsPath, 'utf-8'), {
    loader: 'ts',
    format: 'esm',
  });
  const { JOURNAL_ARTICLES = [] } = await import(
    'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
  );

  const now = new Date().toUTCString();

  const itemsXml = JOURNAL_ARTICLES.map((a) => {
    const itemUrl = `${BASE_URL}/blog/${a.slug}`;
    const rawImg = a.coverImage || '/logo.png';
    const coverImage = rawImg.startsWith('http')
      ? rawImg
      : `${BASE_URL}/${rawImg.replace(/^(\.|\/)+/, '')}`;
    const pubDate = a.publishedDate && new Date(a.publishedDate).toUTCString() !== 'Invalid Date'
      ? new Date(a.publishedDate).toUTCString()
      : now;

    return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${itemUrl}</link>
      <guid isPermaLink="true">${itemUrl}</guid>
      <description>${escapeXml(a.excerpt || '')}</description>
      <category>${escapeXml(a.category || 'Textiles')}</category>
      <pubDate>${pubDate}</pubDate>
      <author>ramamtextiles@gmail.com (Ramam Textiles Jaipur)</author>
      <enclosure url="${escapeXml(coverImage)}" type="image/jpeg" length="102400" />
    </item>`;
  }).join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Ramam Textiles • Artisan Blog &amp; Sourcing Journal</title>
    <link>${BASE_URL}/blog</link>
    <description>Authentic Jaipur hand block printing, Bagru Dabu mud-resist dyeing, fabric GSM calculation, and wholesale sourcing guides.</description>
    <language>en-us</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${BASE_URL}/logo.png</url>
      <title>Ramam Textiles</title>
      <link>${BASE_URL}</link>
    </image>
${itemsXml}
  </channel>
</rss>`;

  fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssXml, 'utf-8');
  console.log(`✅ RSS Feed successfully generated at: ${path.join(publicDir, 'rss.xml')} (${JOURNAL_ARTICLES.length} articles)`);

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf-8');
    console.log('✅ Synced RSS Feed to dist/rss.xml');
  }
}

await generateRss();
