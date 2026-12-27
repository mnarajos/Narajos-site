// Browser check for the cell fractionation simulation (/teaching/simulations/cell-fractionation/, and ?course=hb).
// The model: which organelles each pellet holds, for every tissue, and what a poor solution does.
// The questions: every one can be answered, every wrong option gives its own feedback, the options are in mixed order,
// Reteach is there from the start and does not give the answer, and Show answer opens 10 seconds after Hint.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/cell-fractionation/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const GOOD = { temp: 'cold', wp: 'same', buf: 'yes' };
const errors = [];
async function open(query = '', width = 390, clock = false) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  if (clock) await page.clock.install();
  await page.goto(site.base + PAGE + query);
  await page.waitForFunction(() => window.__frac);
  return page;
}
const ctl = (page, act, v) => page.locator(`#ctl [data-act="${act}"]${v ? `[data-v="${v}"]` : ''}`).click();
async function prepare(page, tissue, sol = GOOD) {
  if (await page.locator('#ctl [data-act="back"]').count()) await ctl(page, 'back');
  if (await page.locator('#ctl [data-act="again"]').count()) await ctl(page, 'again');
  if (tissue) await ctl(page, 'tissue', tissue);
  for (const [k, v] of Object.entries(sol)) await ctl(page, 'sol', `${k}:${v}`);
  for (const act of ['next', 'run', 'next', 'run', 'next']) await ctl(page, act);
}
const tally = page => page.evaluate(() => { const c = window.__frac.tally(window.__frac.state.look.parts); return Object.fromEntries('NCMLREYF'.split('').map(k => [k, c[k] || { ok: 0, bad: 0 }])); });
async function pellet(page, g) { await ctl(page, 'spin', String(g)); await ctl(page, 'look', 'pellet'); const c = await tally(page); await ctl(page, 'back'); return c; }
async function series(page) { const out = {}; for (const g of [600, 2000, 10000, 100000]) { out[g] = await pellet(page, g); await ctl(page, 'keep', 'super'); } return out; }
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
try {
  // ---- the model
  let page = await open();
  assert.equal(await page.locator('#ctl [data-act="next"]').isDisabled(), true, 'nothing about the solution is chosen in advance');
  const T = {};
  for (const t of ['leaf', 'root', 'liver', 'muscle', 'pancreas', 'blood']) { await prepare(page, t); T[t] = await series(page); await fits(page, t); }
  for (const t of ['leaf', 'root', 'liver', 'muscle', 'pancreas']) {
    assert.ok(T[t][600].N.ok > 5, `${t}: nuclei are in the first pellet`);
    assert.equal(T[t][2000].N.ok + T[t][10000].N.ok, 0, `${t}: no intact nuclei are left for later pellets`);
    assert.ok(T[t][10000].M.ok > T[t][600].M.ok + T[t][2000].M.ok, `${t}: most mitochondria need 10 000 g`);
    assert.ok(T[t][100000].R.ok > T[t][10000].R.ok * 4, `${t}: most ribosomes need 100 000 g`);
  }
  assert.ok(T.leaf[2000].C.ok >= 15 && T.leaf[2000].C.ok > T.leaf[2000].M.ok * 2, 'leaf: chloroplasts at 2000 g');
  assert.equal(T.root[2000].C.ok, 0, 'root has no chloroplasts');
  assert.ok(T.pancreas[100000].E.ok > T.liver[100000].E.ok * 1.8 && T.muscle[100000].E.ok === 0, 'pancreas has the most rough endoplasmic reticulum');
  assert.ok(T.muscle[600].Y.ok > 20, 'muscle: protein filaments in the first pellet');
  for (const g of [600, 2000, 10000, 100000]) assert.equal('NCMLR'.split('').reduce((s, k) => s + T.blood[g][k].ok + T.blood[g][k].bad, 0), 0, 'red blood cells have no organelles');
  const at = async sol => { await prepare(page, 'liver', { ...GOOD, ...sol }); await ctl(page, 'spin', '600'); await ctl(page, 'keep', 'super'); return pellet(page, 10000); };
  const good = await at({});
  for (const sol of [{ wp: 'high' }, { wp: 'low' }, { temp: 'room' }]) assert.ok((await at(sol)).M.ok < good.M.ok * .6, JSON.stringify(sol) + ' leaves fewer intact mitochondria');
  assert.equal((await at({ buf: 'no' })).M.ok, good.M.ok, 'without a buffer the mitochondria still look intact');
  await ctl(page, 'look', 'pellet'); assert.match(await page.locator('#ctl').innerText(), /low\. Many of the enzymes are denatured/);
  // Keeping the pellet instead of the supernatant loses the mitochondria that were left in the liquid.
  await prepare(page, 'liver'); await ctl(page, 'spin', '600'); await ctl(page, 'keep', 'pellet'); assert.ok((await pellet(page, 10000)).M.ok < 10, 'keeping the first pellet loses the mitochondria');
  await page.context().close();

  // ---- the questions, on both courses
  for (const query of ['', '?course=hb']) {
    page = await open(query, 390, true);
    const hb = !!query, tasks = await page.evaluate(() => window.__frac.TASKS.map(t => ({ id: t.id, area: t.area, type: t.type, ans: t.ans, fixed: !!t.fixed, opts: t.opts && t.opts.map(o => ({ ok: !!o.ok, fb: o.fb, t: o.t })), teach: window.__frac.TEACH[t.id] })));
    assert.equal(tasks.length, hb ? 12 : 19);
    if (hb) { assert.equal(await page.locator('#ctl [data-act="tissue"]').count(), 0); assert.match(await page.locator('.brand').innerText(), /Human.Biology/i); assert.doesNotMatch(await page.evaluate(() => JSON.stringify(window.__frac.TASKS) + document.querySelector('main').innerText), /water potential|leaf\b|chloroplast/i); }
    // The model comes first; the questions stay folded until they are opened.
    assert.equal(await page.locator('#ask').getAttribute('open'), null);
    assert.equal(await page.locator('#tasks').isVisible(), false);
    assert.ok((await page.locator('#cv').boundingBox()).y < (await page.locator('#ask').boundingBox()).y, 'the model is above the questions');
    await page.locator('#ask summary').click();
    const first = [];
    for (const area of ['core', 'further', 'apply']) {
      await page.locator(`#tasks [data-area="${area}"]`).first().click();
      const list = tasks.filter(t => t.area === area);
      for (const [n, t] of list.entries()) {
        const where = `${hb ? 'HB ' : ''}${t.id}`, q = page.locator('#tasks');
        assert.match(await q.locator('.n').innerText(), new RegExp(`Question ${n + 1} of ${list.length}`), where);
        assert.ok(t.teach && await q.locator('.rt-row [data-act="teach"]').isVisible(), where + ': Reteach from the start');
        await q.locator('[data-act="teach"]').first().click(); assert.ok(await q.locator('#teach-' + t.id).isVisible()); await q.locator('.rt-row [data-act="teach"]').click();
        const words = JSON.stringify(t.teach).toLowerCase();
        if (t.opts) assert.ok(!words.includes(t.opts.find(o => o.ok).t.toLowerCase()), where + ': Reteach does not hold the answer');
        const ans = q.locator('.rt-ans');
        if (t.type === 'written') assert.equal(await ans.count(), 0); else assert.equal(await ans.isVisible(), false, where + ': no Show answer yet');
        await q.locator('.rt-row [data-act="hint"]').click();
        if (t.type !== 'written') { await page.clock.fastForward(9000); assert.equal(await ans.isVisible(), false); await page.clock.fastForward(1200); assert.ok(await ans.isVisible(), where + ': Show answer 10 s after Hint'); await ans.click(); assert.ok((await q.locator('#ans-' + t.id).innerText()).length > 20); assert.equal(await page.evaluate(id => !!window.__frac.saved.res[id], t.id), false, 'a shown answer does not mark the question'); await ans.click(); }
        if (t.type === 'mcq') {
          assert.equal(t.opts.length, 4, where); assert.equal(t.opts.filter(o => o.ok).length, 1, where);
          const shown = await q.locator('.opt input').evaluateAll(a => a.map(x => +x.value)); if (!t.fixed) first.push(shown.findIndex(i => t.opts[i].ok));
          for (const [i, o] of t.opts.entries()) if (!o.ok) { await q.locator(`.opt:has(input[value="${i}"])`).click(); await q.locator('[data-act="check"]').click(); assert.ok((await q.locator('.fb.bad').innerText()).includes(o.fb), where + ': feedback for ' + o.t); }
          await q.locator(`.opt:has(input[value="${t.opts.findIndex(o => o.ok)}"])`).click();
        } else if (t.type === 'num') { await q.locator('#num').fill('40'); await q.locator('[data-act="check"]').click(); assert.match(await q.locator('.fb.bad').innerText(), /intact/); await q.locator('#num').fill(String(t.ans)); }
        else if (t.type === 'written') { await q.locator('#wr').fill('<b>My answer</b>'); }
        else {
          await q.locator('[data-act="check"]').click(); assert.match(await q.locator('.fb.bad').innerText(), /Look at a sample|This sample is from leaf, not liver/);
          const leaf = t.id === 'c1'; await prepare(page, hb ? null : leaf ? 'leaf' : 'liver');
          await ctl(page, 'spin', leaf ? '2000' : '10000'); await ctl(page, 'look', 'pellet'); await ctl(page, 'checkit'); assert.match(await q.locator('.fb.bad').innerText(), /intact nuclei/, where + ': nuclei are still in the pellet'); await ctl(page, 'back');
          await prepare(page, hb ? null : leaf ? 'leaf' : 'liver'); await ctl(page, 'spin', '600'); await ctl(page, 'keep', 'super'); await ctl(page, 'spin', leaf ? '2000' : '10000'); await ctl(page, 'look', 'pellet');
        }
        await q.locator('[data-act="check"]').click();
        if (t.type === 'written') { assert.equal(await q.locator('.pts input').count(), 6); assert.equal(await q.locator('#wr').inputValue(), '<b>My answer</b>'); } else assert.ok(await q.locator('.fb.good').isVisible(), where + ' is answered');
        await fits(page, where);
        await q.locator('[data-act="next"]').click();
      }
      assert.match(await page.locator('#tasks').innerText(), new RegExp(`Answers checked: ${list.length} of ${list.length}`));
      assert.doesNotMatch(await page.locator('#tasks').innerText(), /first time|with support|hint/i);
    }
    assert.ok(new Set(first).size > 1, 'the correct option is not always in the same place: ' + first);
    await page.reload(); await page.waitForFunction(() => window.__frac); assert.equal(await page.evaluate(() => Object.keys(window.__frac.saved.res).length), tasks.length, 'answers are kept');
    await page.context().close();
  }

  // ---- spun in turn, each pellet from a good preparation holds one kind of organelle, as A-level teaches it
  page = await open();
  const turns = await page.evaluate(() => Object.entries(window.__frac.TISSUE).map(([name, t]) => {
    let left = Object.entries(t.n).flatMap(([k, n]) => Array.from({ length: n }, () => ({ t: k, d: '', h: .9 })));
    return [name, [600, 2000, 10000].map(G => { window.__frac.state.parts = left; window.__frac.settle(G); const down = left.filter(p => p.down); left = left.filter(p => !p.down); return [...new Set(down.map(p => p.t))].filter(k => 'NCM'.includes(k)).join(''); })];
  }));
  for (const [name, [first, second, third]] of turns) {
    const has = k => k === 'N' ? name !== 'blood' : k === 'C' ? name === 'leaf' : name !== 'blood';
    assert.deepEqual([first, second, third], ['N', 'C', 'M'].map(k => has(k) ? k : ''), name);
  }
  await page.context().close();

  // ---- with the questions folded, the model offers no check button
  page = await open(); await prepare(page, 'leaf'); await ctl(page, 'spin', '2000'); await ctl(page, 'look', 'pellet');
  assert.equal(await page.locator('#ctl [data-act="checkit"]').count(), 0);
  await page.locator('#ask summary').focus(); await page.keyboard.press('Enter');
  await page.locator('#ctl [data-act="checkit"]').waitFor(); await page.context().close();

  // ---- keyboard, narrow screen, and moving pictures
  page = await open('', 320);
  for (const x of ['temp:cold', 'wp:same', 'buf:yes']) { await page.locator(`#ctl [data-v="${x}"]`).focus(); await page.keyboard.press('Enter'); assert.equal(await page.evaluate(() => document.activeElement.dataset.v), x, 'focus stays on the choice'); }
  await page.locator('#ctl [data-act="next"]').focus(); await page.keyboard.press('Enter'); assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'run');
  await fits(page, '320 px'); for (const b of await page.locator('main button:visible').all()) assert.ok((await b.boundingBox()).height >= 44, 'a button is at least 44 px high');
  await page.emulateMedia({ reducedMotion: 'no-preference' }); await ctl(page, 'run'); await ctl(page, 'pause');
  const t0 = await page.evaluate(() => window.__frac.state.anim.t); await page.waitForTimeout(400); assert.equal(await page.evaluate(() => window.__frac.state.anim.t), t0, 'Pause stops the picture'); await ctl(page, 'skip'); assert.equal(await page.evaluate(() => window.__frac.state.anim), null);
  assert.ok((await page.locator('#cv').getAttribute('aria-label')).length > 40, 'the picture has a description'); await page.context().close();

  // ---- the ways in
  page = await browser.newPage({ viewport: { width: 1024, height: 900 } });
  await page.goto(site.base + '/teaching/simulations/'); assert.equal(await page.locator(`a.sim-card[href="${PAGE}"]`).count(), 1); assert.equal(await page.locator(`a[href="${PAGE}?course=hb"]`).count(), 1);
  await page.goto(site.base + '/alevel/#catchup-a2-fract'); await page.locator(`main a[href="${PAGE}"]`).first().waitFor();
  for (const id of ['f170/1.1.2', 'f173/3.4.centrifugation']) { await page.goto(site.base + '/human-biology/#catchup/' + id); await page.locator(`a[data-hb-simulation][href="${PAGE}?course=hb"]`).waitFor(); }
  assert.deepEqual(errors, []);
  console.log('Cell fractionation: six tissues, four solutions, 31 questions across two courses, keyboard, 320 px, and links checked');
} finally { await browser.close(); site.server.close(); }
