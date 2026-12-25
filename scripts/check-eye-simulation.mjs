// Browser check for the eye simulation (/teaching/simulations/eye/), AQA GCSE Biology 4.5.2.3 (Triple).
// The model: one state draws both pictures. Light changes only the pupil, distance changes only the lens, and the rays meet
// on the retina once the eye has responded, but not before. Every part can be added and removed.
// The questions: the same rules as the other simulations (Reteach from the start, Show answer 10 seconds after Hint).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const PAGE = '/teaching/simulations/eye/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
async function open(width = 390, clock = false, motion = 'reduce') {
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: motion });
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
  if (clock) await page.clock.install();
  await page.goto(site.base + PAGE); await page.waitForFunction(() => window.__eye && window.__eye.TASKS); return page;
}
const press = (page, act, v) => page.locator(`[data-act="${act}"][data-v="${v}"]`).click();
const setup = async (page, [light, dist]) => { await press(page, 'mode', 'focus'); await press(page, 'dist', dist); await press(page, 'mode', 'light'); await press(page, 'light', light); };
const model = page => page.evaluate(() => { const g = window.__eye.G(), s = window.__eye.S; return { pupil: g.pupil, ring: g.ciI, slack: g.slack, thick: g.lensT, spot: s.spot }; });
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
try {
  // ---- the model
  let page = await open();
  const M = {};
  for (const l of ['bright', 'dim']) for (const d of ['far', 'near']) { await setup(page, [l, d]); M[l + d] = await model(page); assert.ok(M[l + d].spot < 1e-9, `${l}, ${d}: the rays meet on the retina`); }
  assert.ok(M.dimfar.pupil > M.brightfar.pupil * 2 && M.dimfar.pupil === M.dimnear.pupil, 'light changes the pupil, and distance does not');
  assert.ok(M.brightnear.thick > M.brightfar.thick * 2 && M.brightnear.thick === M.dimnear.thick, 'distance changes the lens, and light does not');
  assert.ok(M.brightnear.ring < M.brightfar.ring && M.brightnear.slack === 1 && M.brightfar.slack === 0, 'near: the ring is narrower and the ligaments are loose');
  // The words say only what changes in the picture on screen, and the lens is drawn from the side, so its thickness shows.
  const said = page => page.locator('#say').innerText(), lens = page => page.locator('#v3 ellipse[fill="url(#gl)"]').evaluate(e => +e.getAttribute('rx') / +e.getAttribute('ry'));
  await press(page, 'mode', 'light'); await press(page, 'light', 'bright'); assert.match(await said(page), /Circular muscles in the iris contract.*smaller/); await press(page, 'light', 'dim'); assert.match(await said(page), /Radial muscles in the iris contract.*larger/);
  await press(page, 'mode', 'focus'); await press(page, 'dist', 'far'); assert.match(await said(page), /relax.*tighten.*thinner/); const thin = await lens(page); await press(page, 'dist', 'near'); assert.match(await said(page), /contract.*loosen.*thicker/); assert.ok(await lens(page) > thin * 3, 'the lens is plainly thicker for a near object');
  // One screen on a phone: the controls, one sentence, and both pictures. The parts and the questions stay folded until asked for.
  assert.equal(await page.locator('#tasks').isVisible(), false); assert.equal(await page.locator('#tis').isVisible(), false);
  assert.ok((await page.locator('#v2').evaluate(e => e.getBoundingClientRect().bottom + scrollY)) < 1010, 'the model stays short on a phone');
  await page.locator('#parts summary').click();
  // Each part leaves the layered view, and goes faint in the section.
  for (const k of ['sclera', 'cornea', 'iris', 'ciliary', 'lig', 'lens', 'retina', 'nerve']) {
    const b = page.locator(`[data-part="${k}"]`), was = await b.getAttribute('aria-pressed'), faint = () => page.locator('#v2 [opacity="0.16"]').count(), n = await faint();
    await b.click(); assert.notEqual(await b.getAttribute('aria-pressed'), was); assert.notEqual(await faint(), n, k + ' changes in the section'); assert.equal(await page.evaluate(() => document.activeElement.dataset.part), k); await b.click();
  }
  await page.context().close();
  // The object moves first, so the light is out of focus until the lens has changed.
  page = await open(390, false, 'no-preference'); await press(page, 'mode', 'focus'); await press(page, 'dist', 'near');
  await page.waitForFunction(() => window.__eye.S.anim && window.__eye.S.anim.t > .3); assert.ok((await model(page)).spot > .02, 'out of focus before the lens changes'); assert.match(await page.locator('#say').innerText(), /blurred/);
  await page.waitForFunction(() => !window.__eye.S.anim); assert.ok((await model(page)).spot < 1e-9); assert.match(await page.locator('#say').innerText(), /Ciliary muscles contract/); await page.context().close();

  // ---- the questions
  page = await open(390, true); await page.locator('#ask summary').click();
  {
    const tasks = await page.evaluate(() => window.__eye.TASKS.map(t => ({ id: t.id, area: t.area, type: t.type, ans: t.ans, fixed: !!t.fixed, opts: t.opts && t.opts.map(o => ({ ok: !!o.ok, fb: o.fb, t: o.t })), teach: window.__eye.TEACH[t.id] })));
    assert.equal(tasks.length, 14);
    const first = [];
    for (const area of ['core', 'further', 'apply']) {
      await page.locator(`#tasks [data-area="${area}"]`).first().click();
      const list = tasks.filter(t => t.area === area);
      for (const [n, t] of list.entries()) {
        const where = t.id, q = page.locator('#tasks');
        assert.match(await q.locator('.n').innerText(), new RegExp(`Question ${n + 1} of ${list.length}`), where);
        assert.ok(t.teach && await q.locator('.rt-row [data-act="teach"]').isVisible(), where + ': Reteach from the start');
        await q.locator('[data-act="teach"]').first().click(); assert.ok(await q.locator('#teach-' + t.id).isVisible()); await q.locator('.rt-row [data-act="teach"]').click();
        const words = JSON.stringify(t.teach).toLowerCase();
        if (t.opts) assert.ok(!words.includes(t.opts.find(o => o.ok).t.toLowerCase()), where + ': Reteach does not hold the answer');
        const ans = q.locator('.rt-ans');
        if (t.type === 'written') assert.equal(await ans.count(), 0); else assert.equal(await ans.isVisible(), false, where + ': no Show answer yet');
        await q.locator('.rt-row [data-act="hint"]').click();
        if (t.type !== 'written') { await page.clock.fastForward(9000); assert.equal(await ans.isVisible(), false); await page.clock.fastForward(1200); assert.ok(await ans.isVisible(), where + ': Show answer 10 s after Hint'); await ans.click(); assert.ok((await q.locator('#ans-' + t.id).innerText()).length > 20); assert.equal(await page.evaluate(id => !!window.__eye.saved.res[id], t.id), false, 'a shown answer does not mark the question'); await ans.click(); }
        if (t.type === 'mcq') {
          assert.equal(t.opts.length, 4, where); assert.equal(t.opts.filter(o => o.ok).length, 1, where);
          const shown = await q.locator('.opt input').evaluateAll(a => a.map(x => +x.value)); if (!t.fixed) first.push(shown.findIndex(i => t.opts[i].ok));
          for (const [i, o] of t.opts.entries()) if (!o.ok) { await q.locator(`.opt:has(input[value="${i}"])`).click(); await q.locator('[data-act="check"]').click(); assert.ok((await q.locator('.fb.bad').innerText()).includes(o.fb), where + ': feedback for ' + o.t); }
          await q.locator(`.opt:has(input[value="${t.opts.findIndex(o => o.ok)}"])`).click();
        } else if (t.type === 'num') { await q.locator('#num').fill('2'); await q.locator('[data-act="check"]').click(); assert.match(await q.locator('.fb.bad').innerText(), /diameter is 2 times smaller/); await q.locator('#num').fill(String(t.ans)); }
        else if (t.type === 'written') { await q.locator('#wr').fill('<b>My answer</b>'); }
        else {
          await setup(page, { c1: ['bright', 'far'], c4: ['bright', 'far']}[t.id]);
          await q.locator('[data-act="check"]').click(); assert.match(await q.locator('.fb.bad').innerText(), /at the moment/, where + ': says what the model shows');
          await setup(page, { c1: ['dim', 'far'], c4: ['bright', 'near']}[t.id]);
        }
        await q.locator('[data-act="check"]').click();
        if (t.type === 'written') { assert.equal(await q.locator('.pts input').count(), 4); assert.equal(await q.locator('#wr').inputValue(), '<b>My answer</b>'); } else assert.ok(await q.locator('.fb.good').isVisible(), where + ' is answered');
        await fits(page, where);
        await q.locator('[data-act="next"]').click();
      }
      assert.match(await page.locator('#tasks').innerText(), new RegExp(`Answers checked: ${list.length} of ${list.length}`));
      assert.doesNotMatch(await page.locator('#tasks').innerText(), /first time|with support|hint/i);
    }
    assert.ok(new Set(first).size > 1, 'the correct option is not always in the same place: ' + first);
    await page.reload(); await page.waitForFunction(() => window.__eye && window.__eye.TASKS); assert.equal(await page.evaluate(() => Object.keys(window.__eye.saved.res).length), tasks.length, 'answers are kept');
    await page.context().close();
  }

  // ---- narrow screen, keyboard, and label sizes
  page = await open(320);
  for (const [a, v] of [['mode', 'focus'], ['dist', 'near']]) { await page.locator(`[data-act="${a}"][data-v="${v}"]`).focus(); await page.keyboard.press('Enter'); assert.equal(await page.evaluate(() => document.activeElement.dataset.v), v, 'focus stays on the control'); }
  { const dot = await page.locator('#v2 circle').last().boundingBox(), pic = await page.locator('#v2').boundingBox(); assert.ok(dot.width < 14 && dot.x >= pic.x && dot.x + dot.width < pic.x + pic.width / 3, 'the near object is inside the picture'); }
  await fits(page, '320 px'); for (const b of await page.locator('main button:visible').all()) assert.ok((await b.boundingBox()).height >= 44, 'a button is at least 44 px high');
  for (const m of ['light', 'focus']) { await press(page, 'mode', m); for (const id of ['v3', 'v2']) {
    const boxes = await page.locator(`#${id} text`).evaluateAll(a => a.map(t => { const b = t.getBoundingClientRect(), s = t.ownerSVGElement.getBoundingClientRect(); return { n: t.textContent, x: b.x, y: b.y, r: b.right, b: b.bottom, h: b.height, l: s.x, sr: s.right, size: parseFloat(getComputedStyle(t).fontSize) }; }));
    assert.ok(boxes.length); for (const [i, p] of boxes.entries()) { assert.ok(p.size >= 14 && p.x >= p.l - 1 && p.r <= p.sr + 1, `${m} ${id}: ${p.n} fits`); for (const q of boxes.slice(i + 1)) assert.ok(p.r <= q.x || q.r <= p.x || p.b - 3 <= q.y || q.b - 3 <= p.y, `${m} ${id}: ${p.n} and ${q.n} do not overlap`); }
    assert.ok((await page.locator('#' + id).getAttribute('aria-label')).length > 40); } }
  await page.context().close();

  // ---- the ways in
  page = await browser.newPage({ viewport: { width: 1024, height: 900 } });
  await page.goto(site.base + '/teaching/simulations/'); assert.equal(await page.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  await page.goto(site.base + '/science-catch-up/lesson/?generic=1&topic=b5-eye&title=The%20eye%3A%20focusing%20and%20light&code=B5&year=10&from=gcse'); const link = page.locator(`.hub-more a[href="${PAGE}"]`).first(); await link.waitFor(); assert.equal(await link.getAttribute('target'), '_blank');
  assert.deepEqual(errors, []);
  console.log('The eye: both pictures, four states, eight parts, 14 questions, keyboard, 320 px, and links checked');
} finally { await browser.close(); site.server.close(); }
