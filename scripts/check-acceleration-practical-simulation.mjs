// Browser check for the acceleration practical simulation (/teaching/simulations/acceleration-practical/), AQA GCSE Physics RP7, Combined RP19.
// Five stages: set up, change the force, change the mass, write the method, exam checks.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/acceleration-practical/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, height = 700, motion = 'reduce') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // Time only moves when the test moves it.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(site.base + PAGE); await page.waitForFunction(() => window.__trolley); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
const inView = (page, q, what) => page.evaluate(q => [...document.querySelectorAll(q)].every(e => { const r = e.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; }), q).then(ok => assert.ok(ok, what + ': in view'));
// The right answer to the question on screen.
const right = page => page.evaluate(() => { const t = window.__trolley, m = t.S.mode, st = t.RUNS[m] ? t.RUNS[m].ask[t.run[m].step] : t.LISTS[m][t.at[m].item].steps[t.at[m].step]; return st && { opt: st.opts && st.opts.findIndex(o => !o[1]), wrong: st.opts && st.opts.findIndex(o => o[1]), ans: st.ans }; });
async function solve(page, what) {
  const a = await right(page);
  if (a.opt === undefined) { await page.fill('#wn', '999'); await page.click('[data-check]'); } else await page.click(`[data-pick="${a.wrong}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Not yet\.\s+\S/, what + ': a wrong answer is explained');
  await inView(page, '#work .q, #work .choices, #work .enter', what + ' after a wrong answer');
  if (a.opt === undefined) { await page.fill('#wn', String(a.ans)); await page.press('#wn', 'Enter'); } else await page.click(`[data-pick="${a.opt}"]`);
  assert.match(await page.locator('#wfb').innerText(), /Correct/, what);
}
try {
  for (const width of [320, 390, 1280]) {
    const page = await open(width);
    for (const mode of ['setup', 'repeat', 'method', 'exam']) {
      await page.click(`#modes [data-mode="${mode}"]`);
      const parts = await page.evaluate(m => window.__trolley.LISTS[m].map(p => p.steps.length), mode);
      for (const [i, n] of parts.entries()) {
        // Repeat readings: the questions wait for three releases; one reading is the anomaly.
        if (mode === 'repeat' && i === 0) {
          assert.equal(await page.locator('[data-pick]').count(), 0);
          for (let r = 0; r < 3; r++) { await inView(page, '#rig, [data-go]', `release ${r + 1} at ${width}`); await page.click('[data-go]'); }
          assert.deepEqual(await page.locator('table.res tbody tr td:last-child').allTextContents(), ['2.91', '2.97', '2.14']);
        }
        if (mode === 'repeat' && i === 1) assert.equal(await page.locator('.plot .pt').count(), 5);
        for (let k = 0; k < n; k++) await solve(page, `${mode} ${i + 1}.${k + 1} at ${width}`);
        await fits(page, mode + ' ' + width);
        if (i < parts.length - 1) await page.click('[data-item="1"]');
      }
    }
    for (const mode of ['force', 'mass']) {
      await page.click(`#modes [data-mode="${mode}"]`);
      assert.equal(await page.locator('[data-go]').count(), 0, mode + ': predict before running');
      await page.click('[data-pick="0"]');
      for (let i = 0; i < 5; i++) { await page.click(`[data-sel="${i}"]`); await page.click('[data-go]'); }
      // Five results: every point is plotted and tabled, and each acceleration is force ÷ total mass.
      assert.equal(await page.locator('#gr .pt').count(), 5);
      const rows = await page.locator('table.res tbody tr').evaluateAll(r => r.map(x => [...x.children].map(c => +c.textContent)));
      assert.equal(rows.length, 5);
      for (const [x, a] of rows) assert.ok(Math.abs(a - (mode === 'force' ? x / 1 : 1.96 / x)) < .006, `${mode} row ${x} ${a}`);
      const steps = await page.evaluate(m => window.__trolley.RUNS[m].ask.length, mode);
      for (let k = 0; k < steps; k++) await solve(page, `${mode} question ${k + 1} at ${width}`);
      assert.match(await page.locator('#work').innerText(), mode === 'force' ? /Your prediction: it doubles\. ✓/ : /Your prediction: it doubles\. ✗/);
      await fits(page, mode + ' ' + width);
    }
    await page.context().close();
  }
  // A run takes real time when motion is allowed: the result appears only when the trolley reaches gate B.
  const page = await open(390, 700, 'no-preference');
  await page.click('#modes [data-mode="force"]'); await page.click('[data-pick="0"]'); await page.click('[data-go]');
  await inView(page, '#rig, [data-go], [data-sel]', 'releasing the trolley');
  await page.evaluate(() => { for (let i = 0; i < 20; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res tbody tr').count(), 0); assert.equal(await page.locator('[data-go]').isDisabled(), true);
  await page.evaluate(() => { for (let i = 0; i < 20; i++) window.__trolley.step(.05); });
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  // Leaving a stage and coming back keeps the results.
  await page.click('#modes [data-mode="setup"]'); await page.click('#modes [data-mode="force"]');
  assert.equal(await page.locator('table.res tbody tr').count(), 1);
  await page.context().close();
  // The ways in: the list of simulations and the practical lesson.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  await list.goto(site.base + '/science-catch-up/lesson/?generic=1&topic=p5-accelrp&title=Acceleration%20practical&code=P5&year=10&from=gcse');
  await list.locator(`.hub-more a[href="${PAGE}"]`).first().waitFor();
  assert.deepEqual(errors, []);
  console.log('Acceleration practical: set up, both investigations, repeats, method and exam checks checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
