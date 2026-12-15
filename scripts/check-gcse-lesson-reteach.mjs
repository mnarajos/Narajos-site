import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Every GCSE Revise lesson question offers Reteach. A question with its own reviewed teaching link keeps #question-learn.
// Any other question gets #lesson-learn, which opens the lesson's Learn page in the question dialog and returns to the question.
const lessons = [
  ['b1-pro', 'Eukaryotes, prokaryotes, and cell size'], ['b3-defence', 'Human defence systems'], ['b4-glucose', 'Uses of glucose'],
  ['b6-fossils', 'Evidence for evolution: fossils and extinction'], ['b7-adapt', null], ['c2-giantcov', 'Giant covalent structures and carbon'],
  ['c3-limiting', 'Limiting reactants'], ['c4-strong', 'Strong and weak acids'], ['c9-today', null], ['c10-waste', null],
  ['p1-resources', 'Energy resources'], ['p5-newton3', null], ['p6-types', null], ['p7-fields', 'Magnetic fields']
];
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:320,height:800}, hasTouch:true, reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [id, title] of lessons) {
    await page.goto(base + '/gcse/#lesson-' + id, {waitUntil:'domcontentloaded'});
    await page.locator('#qf').waitFor();
    const own = await page.locator('#question-learn').count();
    const lesson = await page.locator('#lesson-learn').count();
    assert.equal(own + lesson, 1, id + ' has exactly one Reteach button on its first question');
    const button = page.locator(own ? '#question-learn' : '#lesson-learn');
    assert.equal((await button.innerText()).trim(), 'Reteach', id + ' button says Reteach');
    await button.click();
    const dialog = page.locator('dialog#gcse-learn-dialog[open]');
    await dialog.waitFor();
    const heading = (await dialog.locator('#gcse-learn-title').innerText()).trim();
    assert(heading.startsWith('Learn: '), id + ' dialog is a Learn page: ' + heading);
    if (title && !own) assert.equal(heading, 'Learn: ' + title, id + ' opens its own lesson');
    const frame = dialog.locator('iframe');
    if (await frame.count()) {
      const src = await frame.getAttribute('src');
      assert.match(src, /returnToQuestion=1/, id + ' marks the return to the question');
      if (!own && /generic=1/.test(src)) {
        const inner = page.frameLocator('#gcse-learn-dialog iframe');
        await inner.locator('h2', {hasText: 'Key idea'}).waitFor();
        assert.equal(await inner.locator('h2', {hasText: 'Key idea'}).count(), 1, id + ' generic Learn page shows its written text');
      }
    }
    await dialog.getByRole('button', {name:'Return to question'}).click();
    assert.equal(await page.locator('#qf').count(), 1, id + ' returns to the same question');
    assert.equal(await page.locator('dialog#gcse-learn-dialog').count(), 0, id + ' dialog closes');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert(overflow <= 1, id + ' has no sideways scrolling at 320px: ' + overflow);
  }
  assert.deepEqual(errors, [], 'No page errors');
  console.log('GCSE lesson Reteach: ' + lessons.length + ' lessons open their Learn page and return to the question at 320px.');
} finally {
  await browser?.close();
  server.close();
}
