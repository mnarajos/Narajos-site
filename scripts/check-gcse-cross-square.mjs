import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// The GCSE "square" question type: empty, wrong and right squares, reveal and reflow.
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, r => r.abort());
    const page = await context.newPage();
    await page.addInitScript(() => { window.name = 'kstest'; });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const wanted = [['alleles', 'F'], ['alleles', 'HT'], ['disorders', 'HT'], ['disorders', 'F']];
    for (const [concept, tier] of wanted) {
      for (const mode of ['empty', 'wrong', 'right', 'reveal']) {
        await page.goto(`${base}/gcse/#lesson-b6-${concept}`);
        const index = await page.evaluate(([t]) => window.__k.ev(`L.c.qs.findIndex(q=>q.t==="square"&&q.tier==="${t}")`), [tier]);
        assert(index >= 0, `${concept} ${tier}: a square question exists`);
        await page.evaluate(i => window.__k.ev(`L.queue=[L.c.qs[${i}]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`), index);
        assert(await page.locator('#sqhost .gen-table').isVisible(), `${concept} ${tier}: builder visible`);
        const picks = page.locator('#sqhost .gen-pick');
        const count = await picks.count();
        assert(count >= 2);
        if (mode === 'empty') {
          await page.locator('#act').press('Enter');
          assert.match(await page.locator('#msg').innerText(), /Fill every empty box first/);
          assert.equal(await page.locator('#sqhost .gen-wrong').count(), 0);
        }
        if (mode === 'wrong' || mode === 'right') {
          const q = JSON.parse(await page.evaluate(i => window.__k.ev(`JSON.stringify(L.c.qs[${i}])`), index));
          const open = [];
          q.side.forEach((s, i) => q.top.forEach((t, j) => { if (!(q.given || []).some(([a, b]) => a === i && b === j)) open.push([s, t]); }));
          assert.equal(open.length, count, 'one button per open box');
          for (let k = 0; k < count; k++) {
            const [s, t] = open[k];
            const want = q.mode ? [s, t].sort().join('') : [s, t].sort((a, b) => (a === a.toUpperCase() ? 0 : 1) - (b === b.toUpperCase() ? 0 : 1)).join('');
            const target = mode === 'wrong' && k === 0 ? (want === q.genes[0][0] + q.genes[0][0] ? q.genes[0] : q.genes[0][0] + q.genes[0][0]) : want;
            for (let n = 0; n < 4 && (await picks.nth(k).innerText()).replace(/\s/g, '') !== target; n++) await picks.nth(k).click();
            assert.equal((await picks.nth(k).innerText()).replace(/\s/g, ''), target);
          }
          await page.locator('#act').press('Enter');
          if (mode === 'wrong') {
            assert.equal(await page.locator('#sqhost .gen-wrong').count(), 1, 'only the wrong box is flagged');
            assert.match(await page.locator('#fb').innerText(), /1 box to check/);
            assert.match(await page.locator('#fb').innerText(), q.mode ? /one sex chromosome from the row/ : /capital letter first/);
            assert.equal(await page.locator('#sqhost .gen-pick:not([disabled])').count(), 0, 'square locked after checking');
            assert.equal(await page.evaluate(() => window.__k.ev('L.queue.length')), 2, 'a wrong square is asked again');
          } else {
            assert.equal(await page.locator('#sqhost .gen-wrong').count(), 0);
            assert.equal(await page.evaluate(() => window.__k.ev('L.queue.length')), 1, 'a right square is not repeated');
          }
        }
        if (mode === 'reveal') {
          await page.evaluate(() => window.__k.ev('dontKnow()'));
          assert(await page.locator('#fb table.gen-table').isVisible(), 'the completed square is shown');
        }
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${concept} ${tier} ${mode}: no horizontal scroll at ${width}px`);
      }
    }
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log('GCSE build-it Punnett squares: empty, wrong, right and reveal verified at phone and desktop widths.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
