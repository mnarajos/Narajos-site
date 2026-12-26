// Browser check for the eye simulation (/teaching/simulations/eye/), AQA GCSE Biology 4.5.2.3 (Triple).
// The model: one state draws both pictures. Light changes only the pupil. In the accommodation reflex the ciliary muscles change
// first, the suspensory ligaments follow closely, and the lens changes after a clear gap. In myopia and hyperopia the light misses the retina until glasses are on.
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
const setup = async (page, [light, dist]) => { await press(page, 'mode', 'acc'); await press(page, 'dist', dist); await press(page, 'mode', 'light'); await press(page, 'light', light); };
const model = page => page.evaluate(() => { const g = window.__eye.G(), s = window.__eye.S; return { pupil: g.pupil, ring: g.ciI, slack: g.slack, thick: g.lensT, spot: s.spot, focus: s.focus }; });
const list = page => page.locator('#steps li').allInnerTexts();
const fits = async (page, what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), what + ': no sideways scroll');
try {
  // ---- the model
  let page = await open();
  const M = {};
  for (const l of ['bright', 'dim']) { await press(page, 'mode', 'light'); await press(page, 'light', l); M[l] = await model(page); }
  for (const d of ['far', 'near']) { await press(page, 'mode', 'acc'); await press(page, 'dist', d); M[d] = await model(page); M[d].lens = await page.locator('#lens').evaluate(e => +e.getAttribute('rx') / +e.getAttribute('ry')); }
  for (const k in M) assert.ok(M[k].spot < 1e-9, k + ': the rays meet on the retina');
  assert.ok(M.dim.pupil > M.bright.pupil * 2 && M.far.pupil === M.near.pupil, 'light changes the pupil, and distance does not');
  assert.ok(M.near.ring < M.far.ring && M.near.slack === 1 && M.far.slack === 0, 'near: the ring is narrower and the ligaments are loose');
  assert.ok(M.near.lens > M.far.lens * 3, 'the cut face of the lens is plainly thicker for a near object');
  // The names and the order of the steps.
  const STEPS = [
    ['light', 'light', 'bright', ['Circular muscles of the iris contract', 'Radial muscles of the iris relax', 'Pupil gets smaller, so less light enters']],
    ['light', 'light', 'dim', ['Circular muscles of the iris relax', 'Radial muscles of the iris contract', 'Pupil gets larger, so more light enters']],
    ['acc', 'dist', 'near', ['Ciliary muscles contract', 'Suspensory ligaments become loose', 'Lens becomes thick']],
    ['acc', 'dist', 'far', ['Ciliary muscles relax', 'Suspensory ligaments become taut', 'Lens becomes thin']]];
  for (const [m, a, v, want] of STEPS) { await press(page, 'mode', m); await press(page, a, v); assert.deepEqual(await list(page), want); assert.equal(await page.locator('#say').textContent(), want.join('. ') + '.'); await fits(page, v); }
  assert.deepEqual(await page.locator('#modes button').allInnerTexts(), ['Light reflex', 'Accommodation reflex', 'Myopia and hyperopia']);
  assert.doesNotMatch(await page.evaluate(() => JSON.stringify(window.__eye.TASKS) + JSON.stringify(window.__eye.TEACH)), /(circular|radial) muscles(?! of the iris)/i, 'the iris muscles always have their full names');
  assert.equal(await page.locator('[data-part]').count(), 0); assert.equal(await page.locator('#tasks').isVisible(), false, 'the questions stay folded until asked for');
  // Myopia and hyperopia: the light misses the retina until the right glasses are on.
  await press(page, 'mode', 'sight'); assert.equal(await page.locator('#v3').isVisible(), false, 'one picture only');
  let s = await model(page); assert.ok(s.spot > .02 && s.focus < 0, 'myopia: focus is in front of the retina');
  await press(page, 'wear', 'on'); s = await model(page); assert.ok(s.spot < 1e-9); assert.match((await list(page))[0], /concave/); await fits(page, 'myopia');
  await press(page, 'eye', 'hyperopia'); assert.equal(await page.locator('[data-act="wear"][data-v="off"]').getAttribute('aria-pressed'), 'true', 'a new eye starts without glasses');
  s = await model(page); assert.ok(s.spot > .02 && s.focus > 0, 'hyperopia: focus is behind the retina');
  await press(page, 'wear', 'on'); s = await model(page); assert.ok(s.spot < 1e-9); assert.match((await list(page))[0], /convex/); await fits(page, 'hyperopia');
  await page.context().close();
  // Glasses move the focal point onto the retina. It is marked and labelled the whole way, and a ring stays where it was.
  for (const [eye, way, words] of [['myopia', 1, /Focal point moves back onto the retina/], ['hyperopia', -1, /Focal point moves forward onto the retina/]]) {
    page = await open(390, false, 'no-preference'); await press(page, 'mode', 'sight'); await press(page, 'eye', eye); assert.match((await list(page))[1], way > 0 ? /in front of/ : /behind/);
    await page.evaluate(() => { window.log = []; const f = () => { const e = document.querySelector('#focal'); window.log.push([+e.getAttribute('cx'), [...document.querySelectorAll('#v2 text')].some(t => t.textContent === 'Focal point')]); requestAnimationFrame(f); }; f(); });
    await press(page, 'wear', 'on'); await page.waitForFunction(() => window.__eye.S.gls === 1 && !window.__eye.S.anim, null, { timeout: 15000 });
    const log = await page.evaluate(() => window.log), xs = log.map(l => l[0]);
    assert.ok((xs.at(-1) - xs[0]) * way > 20, eye + ': the focal point plainly moves the right way'); assert.ok(xs.every((x, i) => !i || (x - xs[i - 1]) * way >= -.01), 'it moves smoothly in one direction');
    assert.ok(new Set(xs).size > 20 && log.every(l => l[1]), 'the movement can be seen, with its label'); assert.equal(await page.locator('#moved').count(), 1); assert.match((await list(page))[1], words); await page.context().close();
  }
  // Labels and their lines stay while the eye changes, on half-transparent backings, and each word changes as its part starts to move.
  for (const [m, a, v0, v1, words] of [['acc', 'dist', 'far', 'near', [/relax/, /contract/, /taut/, /loose/, /Thin lens/, /Thick lens/]], ['light', 'light', 'bright', 'dim', [/Circular muscles\s*of the iris contract/, /Circular muscles\s*of the iris relax/]]]) {
    page = await open(390, false, 'no-preference'); await press(page, 'mode', m);
    const now = () => page.evaluate(() => ['v3', 'v2'].map(id => [...document.querySelectorAll('#' + id + ' text')].map(t => [...t.children].map(c => c.textContent).join(' '))));
    const before = await now(); await page.evaluate(() => { window.log = []; const f = () => { if (window.__eye.S.anim) window.log.push({ step: window.__eye.S.anim.step, v3: [...document.querySelectorAll('#v3 text')].map(t => [...t.children].map(c => c.textContent).join(' ')), v2: document.querySelectorAll('#v2 text').length, lines: document.querySelectorAll('#v3 .lead').length, plates: document.querySelectorAll('#v3 .plate[fill-opacity=".5"]').length }); requestAnimationFrame(f); }; f(); });
    await press(page, a, v1); await page.waitForFunction(() => window.log.length > 5 && !window.__eye.S.anim, null, { timeout: 15000 });
    const log = await page.evaluate(() => window.log), n = before[0].length;
    assert.ok(log.every(r => r.v3.length === n && r.lines === n && r.plates === n && r.v2 === before[1].length), m + ': every label and line stays through the change');
    assert.deepEqual(log[0].v3, before[0], m + ': the words are the old ones until a part starts to change');
    const all = log.map(r => r.v3.join(' | ')).join('\n'); for (const w of words) assert.match(all, w, m + ': shows both states');
    if (m === 'acc') assert.ok(log.some(r => /contract/.test(r.v3[0]) && /loose/.test(r.v3[1]) && /Thin/.test(r.v3[2])), 'the lens is still thin once the muscles contract and the ligaments are loose');
    await page.context().close();
  }
  // The parts change in order: muscles, then ligaments, then lens.
  for (const v of ['near', 'far']) {
    page = await open(390, false, 'no-preference'); await press(page, 'mode', 'acc');
    if (v === 'far') { await press(page, 'dist', 'near'); await page.waitForFunction(() => !window.__eye.S.anim); }
    await page.evaluate(() => { window.log = []; const f = () => { const s = window.__eye.S; if (s.anim) window.log.push([s.anim.t, s.cil, s.slk, s.len, document.querySelectorAll('#steps .wait').length]); requestAnimationFrame(f); }; f(); });
    await press(page, 'dist', v); await page.waitForFunction(() => window.log.length > 5 && !window.__eye.S.anim, null, { timeout: 15000 });
    const log = await page.evaluate(() => window.log), from = v === 'near' ? 0 : 1, start = i => log.findIndex(r => Math.abs(r[i] - from) > .001), end = i => log.findIndex(r => Math.abs(r[i] - from) > .999);
    const T = i => log[i][0], gap = T(start(2)) - T(start(1)), wait = T(start(3)) - T(start(2));
    assert.ok(gap > 0 && start(2) < end(1), v + ': the ligaments follow the ciliary muscles closely, but not at the same moment');
    assert.ok(start(3) > end(2) && end(2) > 0 && wait > gap * 4, v + ': the lens changes later, once the ligaments have finished');
    assert.deepEqual([...new Set(log.map(r => r[4]))], [3, 2, 1, 0], v + ': the steps light up in order'); assert.ok((await model(page)).spot < 1e-9); await page.context().close();
  }

  // ---- the questions
  page = await open(390, true); await page.locator('#ask summary').click();
  {
    const tasks = await page.evaluate(() => window.__eye.TASKS.map(t => ({ id: t.id, area: t.area, type: t.type, ans: t.ans, fixed: !!t.fixed, opts: t.opts && t.opts.map(o => ({ ok: !!o.ok, fb: o.fb, t: o.t })), teach: window.__eye.TEACH[t.id] })));
    assert.equal(tasks.length, 16);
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
  for (const [a, v] of [['mode', 'acc'], ['dist', 'near']]) { await page.locator(`[data-act="${a}"][data-v="${v}"]`).focus(); await page.keyboard.press('Enter'); assert.equal(await page.evaluate(() => document.activeElement.dataset.v), v, 'focus stays on the control'); }
  { const dot = await page.locator('#dot').boundingBox(), pic = await page.locator('#v2').boundingBox(); assert.ok(dot.width < 14 && dot.x >= pic.x && dot.x + dot.width < pic.x + pic.width / 3, 'the near object is inside the picture'); }
  await fits(page, '320 px'); for (const b of await page.locator('main button:visible').all()) assert.ok((await b.boundingBox()).height >= 44, 'a button is at least 44 px high');
  for (const m of ['light', 'acc', 'sight']) { await press(page, 'mode', m); if (m === 'sight') await press(page, 'wear', 'on'); for (const id of m === 'sight' ? ['v2'] : ['v3', 'v2']) {
    const boxes = await page.locator(`#${id} text`).evaluateAll(a => a.map(t => { const b = t.getBoundingClientRect(), s = t.ownerSVGElement.getBoundingClientRect(); return { n: t.textContent, x: b.x, y: b.y, r: b.right, b: b.bottom, h: b.height, l: s.x, sr: s.right, size: parseFloat(getComputedStyle(t).fontSize) }; }));
    assert.ok(boxes.length); for (const [i, p] of boxes.entries()) { assert.ok(p.size >= 14 && p.x >= p.l - 1 && p.r <= p.sr + 1, `${m} ${id}: ${p.n} fits`); for (const q of boxes.slice(i + 1)) assert.ok(p.r <= q.x || q.r <= p.x || p.b - 3 <= q.y || q.b - 3 <= p.y, `${m} ${id}: ${p.n} and ${q.n} do not overlap`); }
    assert.ok((await page.locator('#' + id).getAttribute('aria-label')).length > 40); } }
  await page.context().close();

  // ---- the ways in
  page = await browser.newPage({ viewport: { width: 1024, height: 900 } });
  await page.goto(site.base + '/teaching/simulations/'); assert.equal(await page.locator(`a.sim-card[href="${PAGE}"]`).count(), 1);
  await page.goto(site.base + '/science-catch-up/lesson/?generic=1&topic=b5-eye&title=The%20eye%3A%20focusing%20and%20light&code=B5&year=10&from=gcse'); const link = page.locator(`.hub-more a[href="${PAGE}"]`).first(); await link.waitFor(); assert.equal(await link.getAttribute('target'), '_blank');
  assert.deepEqual(errors, []);
  console.log('The eye: both reflexes in order, myopia and hyperopia, 16 questions, keyboard, 320 px, and links checked');
} finally { await browser.close(); site.server.close(); }
