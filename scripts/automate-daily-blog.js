import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { getFormattedTodayIST, publishArticleToRepo } from './blog-sync-utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const journalTsPath = path.join(rootDir, 'src/data/journal.ts');
const queuePath = path.join(rootDir, 'src/data/blogQueue.json');

async function runDailyBlogAutomation() {
  console.log('══════════════════════════════════════════════════════════════');
  console.log('🤖 RAMAM TEXTILES — AUTOMATED DAILY SEO BLOG PUBLISHER');
  console.log('══════════════════════════════════════════════════════════════');

  if (!fs.existsSync(journalTsPath)) {
    console.error(`❌ journal.ts not found at: ${journalTsPath}`);
    process.exit(1);
  }

  if (!fs.existsSync(queuePath)) {
    console.error(`❌ blogQueue.json not found at: ${queuePath}`);
    process.exit(1);
  }

  const journalContent = fs.readFileSync(journalTsPath, 'utf-8');
  const queue = JSON.parse(fs.readFileSync(queuePath, 'utf-8'));

  // Find next unpublished article in queue
  const nextArticle = queue.find(item => !journalContent.includes(`'${item.slug}'`) && !journalContent.includes(`"${item.slug}"`));

  if (!nextArticle) {
    console.log('✨ All queued articles in blogQueue.json are already published!');
    console.log('📖 Generating next scheduled post from DAILY_BLOG_CALENDAR.md using Claude 3.7 Sonnet...');
    try {
      execSync(`node "${path.join(rootDir, 'scripts/generate-blog-with-claude.js')}" --next --publish`, { stdio: 'inherit' });
    } catch (err) {
      console.error('❌ Claude auto-generation failed or ANTHROPIC_API_KEY secret is not configured:', err.message);
      process.exit(1);
    }
    return;
  }

  const todayStr = getFormattedTodayIST();
  nextArticle.publishedDate = todayStr;

  console.log(`\n📝 Publishing Today's Scheduled SEO Article:`);
  console.log(`   • Title: "${nextArticle.title}"`);
  console.log(`   • Category: ${nextArticle.category}`);
  console.log(`   • Slug: ${nextArticle.slug}`);
  console.log(`   • Date: ${todayStr}`);

  publishArticleToRepo(nextArticle, {
    dayNum: nextArticle.targetDay || null,
    rootDir
  });

  console.log('\n══════════════════════════════════════════════════════════════');
  console.log(`🎉 SUCCESS! Today's blog post is now live and indexed:`);
  console.log(`🌐 Live URL: https://ramamtextiles.shop/blog/${nextArticle.slug}`);
  console.log('══════════════════════════════════════════════════════════════\n');
}

runDailyBlogAutomation();
