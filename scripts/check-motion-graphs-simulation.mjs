// Browser check for the motion graphs simulation (/teaching/simulations/motion-graphs/), AQA GCSE Physics 6.5.4.1 (Combined numbering).
// The model: one drive draws both graphs. The questions: Reteach from the start, Show answer 10 seconds after Hint.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/motion-graphs/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, clock = false) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  // Time only moves when the test moves it, so real animation frames cannot add to a journey.
  await context.addInitScript(() => { window.requestAnimationFrame = () => 1; });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  if (clock) await page.clock.install();
  await page.goto(site.base + PAGE); await page.waitForFunction(() => window.__motion && window.__motion.TASKS); return page;
}
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
// Runs the model for some seconds without waiting for real time.
const run = (page, seconds) => page.evaluate(s => { const m = window.__motion; for (let i = 0; i < s * 20; i++) m.step(.05); return { t: m.S.t, v: m.S.v, d: m.S.d }; }, seconds);
const near = (a, b) => Math.abs(a - b) < .6;
try {
  for (const width of [320, 390, 1280]) {
    const page = await open(width);
    // Predict first: each journey, with a right prediction.
    for (const [i, d, v, dist, speed] of [[0, 'steeper', 'up', 36, 12], [1, 'line', 'flat', 60, 10], [2, 'levels', 'down', 50, 0]]) {
      await page.click(`[data-task="${i}"]`); assert.equal(await page.locator('[data-go]').isDisabled(), true);
      await page.click(`[data-shape="d"][data-key="${d}"]`); await page.click(`[data-shape="v"][data-key="${v}"]`); await page.click('[data-go]');
      const s = await run(page, 6.2); assert.ok(near(s.d, dist) && near(s.v, speed), `journey ${i}: ${JSON.stringify(s)}`);
      assert.match(await page.locator('#pfb').innerText(), /Both correct/); await fits(page, 'predict ' + width);
    }
    // Free drive: speed up, hold, brake to rest, and the distance then stays the same.
    await page.click('[data-mode="drive"]');
    await page.click('#ctl [data-act="up"]'); let s = await run(page, 5); assert.ok(near(s.v, 10) && near(s.d, 25), JSON.stringify(s));
    await page.click('#ctl [data-act="hold"]'); s = await run(page, 4); assert.ok(near(s.v, 10) && near(s.d, 65), JSON.stringify(s));
    await page.click('#ctl [data-act="brake"]'); s = await run(page, 4); assert.ok(near(s.v, 0) && near(s.d, 77.5), JSON.stringify(s));
    s = await run(page, 20); assert.ok(near(s.t, 20) && near(s.d, 77.5), 'stops at 20 s'); assert.equal(await page.locator('#ctl [data-act="up"]').isDisabled(), true);
    await fits(page, 'drive ' + width);
    // Gradient and area: the area under each section matches the rise of the distance graph.
    await page.click('[data-mode="read"]');
    for (const [i, gradient, area] of [[0, /2 m\/s²/, /= 25 m/], [1, /not\s+stationary/, /= 60 m/], [2, /−2 m\/s²/, /= 25 m/], [3, /stationary/, /is 0 m/]]) {
      await page.click(`[data-sec="${i}"]`); await page.click('[data-tool="gradient"]'); assert.match(await page.locator('#working').innerText(), gradient);
      await page.click('[data-tool="area"]'); assert.match(await page.locator('#working').innerText(), area); await fits(page, 'read ' + width);
    }
    await page.context().close();
  }
  // The questions.
  const page = await open(390, true); await page.locator('#ask summary').click();
  const tasks = await page.evaluate(() => window.__motion.TASKS.map(t => ({ id: t.id, area: t.area, type: t.type, ans: t.ans, opts: t.opts && t.opts.map(o => ({ ok: !!o.ok, t: o.t, fb: o.fb })), teach: !!window.__motion.TEACH[t.id] })));
  for (const area of ['core', 'further', 'higher']) {
    await page.click(`#tasks [data-area="${area}"]`);
    for (const t of tasks.filter(x => x.area === area)) {
      const q = page.locator('#tasks'); assert.ok(t.teach, t.id);
      assert.ok(await q.locator('#qfig polyline').count() === 1, t.id + ': has its graph');
      await q.locator('.rt-row [data-act="hint"]').click();
      if (t.type !== 'written') { const ans = q.locator('.rt-ans'); assert.equal(await ans.isVisible(), false); await page.clock.fastForward(10200); assert.ok(await ans.isVisible(), t.id + ': Show answer 10 s after Hint'); }
      if (t.type === 'mcq') {
        assert.equal(t.opts.length, 4); assert.equal(t.opts.filter(o => o.ok).length, 1);
        const wrong = t.opts.findIndex(o => !o.ok); await q.locator(`.opt:has(input[value="${wrong}"])`).click(); await q.locator('[data-act="check"]').click(); assert.ok((await q.locator('.fb.bad').innerText()).includes(t.opts[wrong].fb));
        await q.locator(`.opt:has(input[value="${t.opts.findIndex(o => o.ok)}"])`).click();
      } else if (t.type === 'num') {
        await q.locator('#num').fill('999'); await q.locator('[data-act="check"]').click(); assert.ok(await q.locator('.fb.bad').isVisible());
        await q.locator('#num').fill(String(t.ans));
      } else await q.locator('#wr').fill('My answer');
      await q.locator('[data-act="check"]').click();
      if (t.type !== 'written') assert.ok(await q.locator('.fb.good').isVisible(), t.id); else assert.equal(await q.locator('.pts input').count(), 4);
      assert.doesNotMatch(await q.innerText(), /[⟦⟧]/, t.id + ': fractions are drawn'); await fits(page, t.id);
      await q.locator('[data-act="next"]').click();
    }
  }
  await page.context().close();
  // The way in from the list of simulations.
  const list = await browser.newPage(); await list.goto(site.base + '/teaching/simulations/'); assert.equal(await list.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  // And from both motion graph lessons.
  for (const topic of ['p5-dtgraph', 'p5-vtgraph']) {
    await list.goto(site.base + `/science-catch-up/lesson/?generic=1&topic=${topic}&title=Motion%20graphs&code=P5&year=10&from=gcse`);
    await list.locator(`.hub-more a[href="${PAGE}"]`).first().waitFor();
  }
  assert.deepEqual(errors, []);
  console.log('Motion graphs: three predictions, free drive, gradient and area, and the questions checked at 320 to 1280 px');
} finally { await browser.close(); site.server.close(); }
