// Writes the visible learner text of every KS3 Learn page and every Revise
// task to text files, for language audits. It reads the rendered page at
// phone width, so it captures what pupils see rather than the source data.
// Collapsed content (closed details, dialogs, hints) is not included.
//
// Usage: node scripts/dump-ks3-text.mjs [output-directory]
import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { curriculum, motionLessons } from '../public/assets/ks3-lessons.js';

const outDir = process.argv[2] || 'ks3-text-dump';
mkdirSync(outDir, {recursive: true});
const entries = [
  ...curriculum['7'].map(topic => [7, topic]),
  ...curriculum['8'].map(topic => [8, topic]),
  ...motionLessons.map(topic => [8, topic])
];
const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
let errors = [];
page.on('pageerror', error => errors.push(error.message));

async function grab(path, name) {
  errors = [];
  await page.goto(base + path);
  await page.waitForTimeout(500);
  const text = await page.locator('main').innerText();
  writeFileSync(`${outDir}/${name}.txt`, `URL: ${path}\n${text}${errors.length ? '\nPAGE ERRORS: ' + errors.join(' | ') : ''}\n`);
  return text;
}

const index = ['year\tpage\tunit\trevise tasks'];
try {
  for (const [year, topic] of entries) {
    const slug = topic.id || topic.href.replace(/\//g, '-').replace(/^-|-$/g, '');
    const learn = topic.href ? topic.href + '?guided=1' : `/ks3/lesson/?topic=${topic.id}&guided=1`;
    await grab(learn, `${year}-${slug}-learn`);
    const first = await grab(learn + '&route=revise&task=1', `${year}-${slug}-revise-1`);
    let tasks = 1;
    // An out-of-range task number falls back to task 1.
    for (let task = 2; task < 30; task++) {
      const text = await grab(learn + '&route=revise&task=' + task, `${year}-${slug}-revise-${task}`);
      if (text === first) { unlinkSync(`${outDir}/${year}-${slug}-revise-${task}.txt`); break; }
      tasks = task;
    }
    index.push(`${year}\t${slug}\t${topic.unit}\t${tasks}`);
  }
  writeFileSync(`${outDir}/INDEX.tsv`, index.join('\n') + '\n');
  console.log(`KS3 text written to ${outDir} for ${entries.length} pages.`);
} finally {
  await browser.close();
  server.close();
}
