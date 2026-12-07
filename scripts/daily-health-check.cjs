const fs = require('fs');
const path = require('path');
const https = require('https');

const rootDir = path.resolve(__dirname, '..');
const BASE_URL = 'https://ramamtextiles.shop';

function fetchUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'RamamTextiles-HealthMonitor/1.0 (+https://ramamtextiles.shop/)',
          'Cache-Control': 'no-cache'
        },
        timeout: 12000
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({ url, status: res.statusCode, body });
        });
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve({ url, status: 0, error: 'Timeout (12s)' });
    });
    req.on('error', (err) => {
      resolve({ url, status: 0, error: err.message });
    });
  });
}

function checkLocalDataAndAssets() {
  const issues = [];
  const publicDir = path.join(rootDir, 'public');

  // 1. Verify CNAME, sitemap.xml, rss.xml, _headers exist
  for (const requiredFile of ['CNAME', 'sitemap.xml', 'rss.xml', '_headers', 'logo.png', 'logo.webp', 'logo.avif']) {
    if (!fs.existsSync(path.join(publicDir, requiredFile))) {
      issues.push(`Missing critical file in public/: ${requiredFile}`);
    }
  }

  // 2. Verify all product & blog cover images exist in public/
  const filesToScan = [
    path.join(rootDir, 'src/data/products.ts'),
    path.join(rootDir, 'src/data/journal.ts'),
    path.join(rootDir, 'src/data/collections.ts')
  ];

  for (const filePath of filesToScan) {
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, 'utf-8');
    const matches = [...content.matchAll(/['"](\/products\/[^'"]+)['"]/g)].map((m) => m[1]);
    for (const relAsset of new Set(matches)) {
      const diskPath = path.join(publicDir, relAsset.replace(/^\/+/, ''));
      if (!fs.existsSync(diskPath)) {
        issues.push(`Missing image asset referenced in ${path.basename(filePath)}: ${relAsset}`);
      }
    }
  }

  // 3. Verify journal.ts count matches featuredJournal.ts & rss.xml
  const journalContent = fs.readFileSync(path.join(rootDir, 'src/data/journal.ts'), 'utf-8');
  const publishedSlugs = [...journalContent.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  const featuredContent = fs.readFileSync(path.join(rootDir, 'src/data/featuredJournal.ts'), 'utf-8');
  const countMatch = featuredContent.match(/TOTAL_JOURNAL_COUNT\s*=\s*(\d+)/);
  if (countMatch && Number(countMatch[1]) !== publishedSlugs.length) {
    issues.push(`featuredJournal.ts TOTAL_JOURNAL_COUNT (${countMatch[1]}) != journal.ts count (${publishedSlugs.length})`);
  }

  const rssPath = path.join(publicDir, 'rss.xml');
  if (fs.existsSync(rssPath)) {
    const rssContent = fs.readFileSync(rssPath, 'utf-8');
    const rssItemCount = (rssContent.match(/<item>/g) || []).length;
    if (rssItemCount !== publishedSlugs.length) {
      issues.push(`public/rss.xml item count (${rssItemCount}) != journal.ts count (${publishedSlugs.length})`);
    }
  }

  // 4. Verify blogQueue.json remaining count
  const queuePath = path.join(rootDir, 'src/data/blogQueue.json');
  const queue = JSON.parse(fs.readFileSync(queuePath, 'utf-8'));
  const unpublishedQueue = queue.filter((q) => !publishedSlugs.includes(q.slug));

  return {
    issues,
    publishedArticlesCount: publishedSlugs.length,
    remainingQueueCount: unpublishedQueue.length,
    nextQueuedSlug: unpublishedQueue[0]?.slug || null
  };
}

async function checkLiveWebsite() {
  const routes = [
    '/',
    '/shop',
    '/about',
    '/contact',
    '/wholesale',
    '/custom-manufacturing',
    '/collections/block-print-fabrics',
    '/blog',
    '/lookbook',
    '/faq',
    '/sitemap.xml',
    '/rss.xml'
  ];

  const liveIssues = [];
  const results = await Promise.all(routes.map((r) => fetchUrl(`${BASE_URL}${r}`)));

  for (const res of results) {
    if (res.status !== 200) {
      liveIssues.push(`HTTP ${res.status || 'ERR'} on ${res.url}${res.error ? ` (${res.error})` : ''}`);
      continue;
    }

    if (res.url.endsWith('.xml')) {
      if (!res.body.includes('<urlset') && !res.body.includes('<rss')) {
        liveIssues.push(`Invalid XML payload returned at ${res.url}`);
      }
      continue;
    }

    if (!res.body.includes('viewport-fit=cover')) {
      liveIssues.push(`Missing mobile viewport-fit=cover meta on ${res.url}`);
    }
    if (!/<title>[^<]+<\/title>/i.test(res.body)) {
      liveIssues.push(`Missing <title> tag on ${res.url}`);
    }
    if (!res.body.includes('application/ld+json')) {
      liveIssues.push(`Missing JSON-LD Schema markup on ${res.url}`);
    }
  }

  return { liveIssues, checkedCount: results.length };
}

async function main() {
  console.log('==============================================================');
  console.log('RAMAM TEXTILES - DAILY WEBSITE HEALTH & INTEGRITY CHECK');
  console.log('==============================================================\n');

  const localResult = checkLocalDataAndAssets();
  console.log(`Local Integrity:`);
  console.log(`  - Published Journal Articles : ${localResult.publishedArticlesCount}`);
  console.log(`  - Upcoming Free Blog Queue   : ${localResult.remainingQueueCount} remaining`);
  if (localResult.nextQueuedSlug) {
    console.log(`  - Next Queued Article        : ${localResult.nextQueuedSlug}`);
  }
  console.log(`  - Local Issues Found         : ${localResult.issues.length}`);
  localResult.issues.forEach((i) => console.log(`    [!] ${i}`));

  const liveResult = await checkLiveWebsite();
  console.log(`\nLive Site Check (${BASE_URL}):`);
  console.log(`  - Endpoints Checked          : ${liveResult.checkedCount}`);
  console.log(`  - Live Issues Found          : ${liveResult.liveIssues.length}`);
  liveResult.liveIssues.forEach((i) => console.log(`    [!] ${i}`));

  const totalIssues = localResult.issues.length + liveResult.liveIssues.length;
  console.log('\n==============================================================');
  if (totalIssues > 0) {
    console.error(`HEALTH CHECK FAILED: ${totalIssues} issue(s) detected.`);
    process.exit(1);
  } else {
    console.log('ALL HEALTH CHECKS PASSED (0 ISSUES FOUND).');
  }
}

main().catch((err) => {
  console.error('Health check crashed:', err);
  process.exit(1);
});
