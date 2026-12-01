import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * Returns today's date formatted in Asia/Kolkata timezone (e.g., "December 1, 2026").
 */
export function getFormattedTodayIST() {
  return new Date().toLocaleDateString('en-US', {
    timeZone: 'Asia/Kolkata',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Serializes a JS value into clean TypeScript object literal syntax.
 */
function toTsLiteral(value) {
  return JSON.stringify(value, null, 6).replace(/"([^"]+)":/g, '$1:');
}

/**
 * Formats an article payload into a valid TypeScript entry for src/data/journal.ts.
 */
export function buildArticleTsEntry(article, publishedDate) {
  let extraFields = '';
  if (article.table) {
    extraFields += `,\n    table: ${toTsLiteral(article.table)}`;
  }
  if (article.infographic) {
    extraFields += `,\n    infographic: ${toTsLiteral(article.infographic)}`;
  }
  if (article.faqs && article.faqs.length > 0) {
    extraFields += `,\n    faqs: ${toTsLiteral(article.faqs)}`;
  }
  if (article.leadCta) {
    extraFields += `,\n    leadCta: ${toTsLiteral(article.leadCta)}`;
  }

  return `  {\n` +
    `    id: ${JSON.stringify(article.id)},\n` +
    `    slug: ${JSON.stringify(article.slug)},\n` +
    `    title: ${JSON.stringify(article.title)},\n` +
    `    category: ${JSON.stringify(article.category)},\n` +
    `    readTime: ${JSON.stringify(article.readTime)},\n` +
    `    publishedDate: ${JSON.stringify(publishedDate)},\n` +
    `    excerpt: ${JSON.stringify(article.excerpt)},\n` +
    `    coverImage: ${JSON.stringify(article.coverImage)},\n` +
    `    author: {\n` +
    `      name: ${JSON.stringify(article.author.name)},\n` +
    `      role: ${JSON.stringify(article.author.role)}${article.author.bio ? `,\n      bio: ${JSON.stringify(article.author.bio)}` : ''}\n` +
    `    },\n` +
    `    contentSections: ${toTsLiteral(article.contentSections)},\n` +
    `    tags: ${JSON.stringify(article.tags)}${extraFields}\n` +
    `  },\n`;
}

/**
 * Marks the matching day/title/slug row in DAILY_BLOG_CALENDAR.md as **PUBLISHED**.
 */
function syncMarkdownCalendar(calendarPath, article, dayNum) {
  if (!fs.existsSync(calendarPath)) return false;

  const cal = fs.readFileSync(calendarPath, 'utf-8');
  const lines = cal.split(/\r?\n/);
  const eol = cal.includes('\r\n') ? '\r\n' : '\n';
  let updated = false;

  for (let i = 0; i < lines.length; i++) {
    const matchesDay = dayNum && lines[i].includes(`**Day ${dayNum}**`);
    const matchesTitleOrSlug = lines[i].includes(article.title) || lines[i].includes(article.slug);
    if ((matchesDay || matchesTitleOrSlug) && lines[i].includes('Queued')) {
      lines[i] = lines[i].replace(/Queued/g, '**PUBLISHED**');
      updated = true;
      break;
    }
  }

  if (updated) {
    fs.writeFileSync(calendarPath, lines.join(eol), 'utf-8');
    console.log('✅ Updated DAILY_BLOG_CALENDAR.md (marked as **PUBLISHED**)');
  }
  return updated;
}

/**
 * Syncs src/data/blogCalendarData.ts status & linkedArticleId for the Admin Portal dashboard.
 */
function syncCalendarTs(calendarTsPath, article, dayNum) {
  if (!fs.existsSync(calendarTsPath)) return false;

  let content = fs.readFileSync(calendarTsPath, 'utf-8');
  let updated = false;

  // Match the object block for the specific day or linkedArticleId/title
  const matcher = dayNum
    ? new RegExp(`(\\{\\s*day:\\s*${dayNum},[\\s\\S]*?status:\\s*)'Queued'([\\s\\S]*?linkedArticleId:\\s*')([^']*)('[\\s\\S]*?\\})`)
    : null;

  if (matcher && matcher.test(content)) {
    content = content.replace(matcher, `$1'PUBLISHED'$2${article.slug}$4`);
    updated = true;
  } else {
    // Fallback: match by title prefix within a calendar entry block
    const safePrefix = article.title.slice(0, 28).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const titleMatcher = new RegExp(`(title:\\s*['"]${safePrefix}[^'"]*['"][\\s\\S]*?status:\\s*)'Queued'([\\s\\S]*?linkedArticleId:\\s*')([^']*)(')`);
    if (titleMatcher.test(content)) {
      content = content.replace(titleMatcher, `$1'PUBLISHED'$2${article.slug}$4`);
      updated = true;
    }
  }

  if (updated) {
    fs.writeFileSync(calendarTsPath, content, 'utf-8');
    console.log('✅ Synced status in src/data/blogCalendarData.ts');
  }
  return updated;
}

/**
 * Updates TOTAL_JOURNAL_COUNT in src/data/featuredJournal.ts to match journal.ts.
 */
function syncFeaturedCount(featuredPath, journalContent) {
  if (!fs.existsSync(featuredPath)) return;
  const slugMatches = journalContent.match(/slug:\s*['"][^'"]+['"]/g);
  const count = slugMatches ? slugMatches.length : 0;
  if (count <= 0) return;

  const content = fs.readFileSync(featuredPath, 'utf-8');
  const updated = content.replace(/export const TOTAL_JOURNAL_COUNT = \d+;/, `export const TOTAL_JOURNAL_COUNT = ${count};`);
  if (updated !== content) {
    fs.writeFileSync(featuredPath, updated, 'utf-8');
    console.log(`✅ Updated TOTAL_JOURNAL_COUNT to ${count} in src/data/featuredJournal.ts`);
  }
}

/**
 * Injects an article into src/data/journal.ts, updates all calendars/counts,
 * and rebuilds sitemap.xml, rss.xml, and dist/ routes if present.
 */
export function publishArticleToRepo(article, { dayNum = null, rootDir }) {
  const journalTsPath = path.join(rootDir, 'src/data/journal.ts');
  const calendarPath = path.join(rootDir, 'DAILY_BLOG_CALENDAR.md');
  const calendarTsPath = path.join(rootDir, 'src/data/blogCalendarData.ts');
  const featuredPath = path.join(rootDir, 'src/data/featuredJournal.ts');
  const sitemapScriptPath = path.join(rootDir, 'scripts/generate-sitemap.js');
  const rssScriptPath = path.join(rootDir, 'scripts/generate-rss.js');
  const spaRoutesScriptPath = path.join(rootDir, 'scripts/generate-spa-routes.js');

  const journalContent = fs.readFileSync(journalTsPath, 'utf-8');
  if (journalContent.includes(`'${article.slug}'`) || journalContent.includes(`"${article.slug}"`)) {
    console.log(`ℹ️ Article "${article.slug}" already exists in src/data/journal.ts; skipping duplicate injection.`);
    return false;
  }

  const todayStr = article.publishedDate || getFormattedTodayIST();
  const codeBlock = buildArticleTsEntry(article, todayStr);

  const updatedJournal = journalContent.replace(
    /export const JOURNAL_ARTICLES:\s*JournalArticle\[\]\s*=\s*\[\r?\n/,
    `export const JOURNAL_ARTICLES: JournalArticle[] = [\n${codeBlock}`
  );

  if (updatedJournal === journalContent) {
    throw new Error('Failed to inject article: JOURNAL_ARTICLES array declaration not matched in journal.ts');
  }

  fs.writeFileSync(journalTsPath, updatedJournal, 'utf-8');
  console.log('✅ Successfully injected new article into src/data/journal.ts');

  syncMarkdownCalendar(calendarPath, article, dayNum);
  syncCalendarTs(calendarTsPath, article, dayNum);
  syncFeaturedCount(featuredPath, updatedJournal);

  try {
    console.log('\n🔄 Regenerating sitemap.xml and rss.xml with new URL...');
    execSync(`node "${sitemapScriptPath}"`, { stdio: 'inherit' });
    execSync(`node "${rssScriptPath}"`, { stdio: 'inherit' });
  } catch (err) {
    console.error('⚠️ Sitemap/RSS generation warning:', err.message);
  }

  if (fs.existsSync(path.join(rootDir, 'dist/index.html'))) {
    try {
      console.log('\n🔄 Updating static pre-rendered entrypoints in dist/...');
      execSync(`node "${spaRoutesScriptPath}"`, { stdio: 'inherit' });
    } catch (err) {
      console.error('⚠️ SPA routes generation warning:', err.message);
    }
  }

  return true;
}

