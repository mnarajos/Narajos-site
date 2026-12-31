// Browser check for the two course pages of the bacteria-and-antibiotics simulation:
//   AQA A-level Biology, required practical 6   /alevel/antimicrobial-agar/
//   Cambridge OCR AAQ Human Biology, F170 4.1 and F171 2.1   /human-biology/bacteria-antibiotics/
// Both pages are built from one shared source (sim-src/bacteria-antibiotics/). The simulation exposes test hooks
// on window.__rp6 that run the bench and read the model; the animation steps are accelerated through them.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const COURSES = {
  alevel: {
    path: '/alevel/antimicrobial-agar/', brand: 'AQA A-level Biology', titleHas: 'AQA A-level', chip: 'AQA A-level Biology',
    spec: 'Required practical 6', back: '/alevel/#practical-6',
    further: ['/human-biology/bacteria-antibiotics/', 'Cambridge OCR AAQ Human Biology'],
    discs: ['B', 'E', 'H'], counts: {core: 17, explore: 23, apply: 7}, lawnTask: 'c2', growTask: null,
    storage: 'nj-rp6-v1',
  },
  human: {
    path: '/human-biology/bacteria-antibiotics/', brand: 'Cambridge OCR AAQ Human Biology', titleHas: 'Cambridge OCR Human Biology', chip: 'Cambridge OCR AAQ Human Biology',
    spec: 'Unit F170 Topic Area 4', back: '/human-biology/#catchup/f170/4.1.4',
    further: ['/alevel/antimicrobial-agar/', 'AQA A-level Biology'],
    discs: ['A', 'S', 'T'], counts: {core: 21, explore: 33, apply: 6}, lawnTask: 'c7', growTask: 'c14',
    storage: 'nj-hb-micro-v1',
  },
};

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH} : {})});

const STEP = n => { const R = window.__rp6; for (let k = 0; k < n; k++) { if (R.cr().step > 5) break; R.doStep(); let g = 0; while (R.cr().anim && g++ < 3000) R.cStep(.05); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Leader lines on the bench and diagrams must touch the edge of a label, never run through its text.
const CLASH = () => {
  const out = [];
  document.querySelectorAll('svg').forEach(sv => {
    if (!sv.getBoundingClientRect().width) return;
    const T = [...sv.querySelectorAll('text')].map(t => { const b = t.getBBox(); return {s: t.textContent, x0: b.x - 1, y0: b.y - 1, x1: b.x + b.width + 1, y1: b.y + b.height + 1}; });
    sv.querySelectorAll('.ldr').forEach(p => {
      const L = p.getTotalLength();
      for (let k = 0; k <= 60; k++) {
        const q = p.getPointAtLength(L * k / 60);
        for (const t of T) if (q.x > t.x0 && q.x < t.x1 && q.y > t.y0 && q.y < t.y1 && Math.min(q.x - t.x0, t.x1 - q.x, q.y - t.y0, t.y1 - q.y) > 2.5) out.push((sv.id || 'svg') + ': ' + t.s);
      }
    });
  });
  return out;
};

async function open(name, c, viewport, opts = {}) {
  const page = await browser.newPage({viewport, ...opts});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base + c.path);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(300);
  return {page, errors};
}
// Reteach: on every question, just before its answer is checked, it is there, starts closed, opens in place,
// keeps the answer already given, and closes back to the button. Runs once for each question.
const retaught = new Map();
async function tryReteach(page) {
  const r = await page.evaluate(() => {
    const t = window.__rp6.at(), btn = t && document.querySelector(`#tasks .rt-row button[data-act="teach"][data-id="${t.id}"]`), box = t && document.querySelector(`#teach-${t.id}`);
    if (!btn || !box) return {title: t && t.title, missing: true};
    const given = () => JSON.stringify([...document.querySelectorAll('#tasks input, #tasks textarea')].map(e => [e.checked, e.value]));
    const before = given(), closed = box.hidden; btn.click();
    const open = !box.hidden && btn.getAttribute('aria-expanded') === 'true' && document.activeElement === box, words = box.innerText.split(/\s+/).length, kept = given() === before;
    box.querySelector('button').click();
    // Show answer: hidden until Hint has been open for 10 seconds (timing: check-simulation-show-answer.mjs); written answers have a checklist.
    const ab = document.querySelector(`#tasks .rt-ans[data-id="${t.id}"]`), ax = document.querySelector(`#ans-${t.id}`), hinted = !!window.__rp6.st().hint[t.id];
    const answer = t.type === 'write' ? (ab ? 'unexpected' : 'none') : !ab || !ax ? 'missing' : !hinted && !ab.hidden && !Object.keys(window.__rp6.st().wr).some(k => k.startsWith(t.id)) ? 'too early' : /undefined|NaN|null/.test(ax.textContent) || ax.textContent.length < 45 ? 'broken: ' + ax.textContent : 'ok';
    return {answer, title: t.title, course: location.pathname, closed, open, kept, words, back: box.hidden && document.activeElement === btn};
  });
  assert.ok(!r.missing, `${r.title}: no Reteach explanation (add one in sim-src/bacteria-antibiotics/shared/teach.js)`);
  assert.deepEqual([r.closed, r.open, r.kept, r.back], [true, true, true, true], `${r.title}: Reteach starts closed, opens with focus, keeps the answer, closes back`);
  assert.ok(['ok', 'none'].includes(r.answer), `${r.title}: Show answer is ${r.answer}`);
  assert.ok(r.words <= 115, `${r.title}: the explanation is short (${r.words} words)`);
  retaught.set(r.course, (retaught.get(r.course) || new Set()).add(r.title));
}
const act = async (page, a) => { if (['check', 'multi', 'meas', 'write', 'num'].includes(a)) await tryReteach(page); const sel = `#tasks button[data-act="${a}"]`; await page.waitForSelector(sel, {state: 'attached', timeout: 4000}); await page.evaluate(s => document.querySelector(s).click(), sel); await page.waitForTimeout(80); };
const tick = async (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (e && !e.checked) e.click(); }, sel);
const W = async (page, sel) => { if (sel.includes('data-act="num"')) await tryReteach(page); await page.waitForSelector(sel, {state: 'attached', timeout: 4000}); await page.evaluate(s => document.querySelector(s).click(), sel); await page.waitForTimeout(60); };
const current = page => page.evaluate(() => { const t = window.__rp6.at(); return t ? t.id : null; });
const TI = (page, id, body) => page.evaluate(([i, b]) => { const t = window.__rp6.find(i); return new Function('t', b)(t); }, [id, body]);
const result = (page, id) => page.evaluate(i => window.__rp6.st().res[i], id);
const GOOD = new Set(['ind', 'seen', 'sup']);

// Every Core question, multi-select, calculation and measurement offers a Hint. Using it keeps keyboard focus on the hint,
// and a right answer afterwards is recorded as supported, not independent.
async function tryHint(page, t, typ, used) {
  if (used.has(typ)) return;
  const btn = page.locator(`#tasks button[data-act="hint"][data-id="${t}"]`);
  assert.equal(await btn.count(), 1, `${t}: a Hint button is offered`);
  assert.equal((await btn.innerText()).trim(), 'Hint');
  await btn.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(80);
  assert.match(await page.locator(`#hint-${t}`).innerText(), /^Hint: \S/, `${t}: hint text shown`);
  assert.equal(await page.evaluate(i => document.activeElement && document.activeElement.id, t), `hint-${t}`, `${t}: focus moves to the hint`);
  assert.equal(await btn.getAttribute('aria-expanded'), 'true', `${t}: the Hint button reports that the hint is open`);
  used.add(typ); used.add(t);
}

async function doMcq(page, t) {
  const vi = await page.evaluate(i => window.__rp6.st().vr[i] || 0, t);
  const i = await TI(page, t, `return t.v[${vi}].opts.findIndex(o=>o.ok)`);
  await tick(page, `input[name="${t}:${vi}"][value="${i}"]`); await act(page, 'check'); await act(page, 'adv');
}
async function doMulti(page, t) {
  const oks = await TI(page, t, 'return t.opts.map(o=>o.ok)');
  for (const [i, ok] of oks.entries()) if (ok) await tick(page, `input[data-multi="${t}"][value="${i}"]`);
  await act(page, 'multi'); await act(page, 'adv');
}
async function doNum(page, t, withRun) {
  const v = await TI(page, t, withRun ? 'const r=t.m?window.__rp6.latestRun(t.m,t.need,t.filt):null;return String(Math.round(t.ans(r)*100)/100)' : 'return String(t.ans(null))');
  await page.fill(`#in-${t}`, v);
  await tryReteach(page);
  await page.evaluate(() => document.querySelector('#tasks button[data-act="num"]').click());
  await page.waitForTimeout(80);
  assert.ok(await page.locator('#tasks button[data-act="adv"]').count(), `numerical task ${t}: the correct value ${v} was not accepted`);
  await act(page, 'adv');
}

async function core(name, c) {
  const {page, errors} = await open(name, c, {width: 1400, height: 1000});
  const log = [], usedHints = new Set();
  // structural: every Core question, in every variant, carries a hint
  const missing = await page.evaluate(() => window.__rp6.SECTIONS.filter(s => s.area === 'core').flatMap(s => s.tasks).filter(t => ['mcq', 'multi', 'num', 'measure'].includes(t.type)).filter(t => !(t.v ? t.v.every(v => v.hint || t.hint) : t.hint)).map(t => t.id));
  assert.deepEqual(missing, [], `${name}: Core tasks without a hint`);
  for (let g = 0; g < 40; g++) {
    const t = await current(page);
    if (!t) break;
    const typ = await TI(page, t, 'return t.type');
    if (['mcq', 'multi', 'num', 'measure'].includes(typ)) await tryHint(page, t, typ, usedHints);
    if (typ === 'info') await act(page, 'adv');
    else if (typ === 'run') {
      if (t === c.growTask) {
        await page.evaluate(() => window.__rp6.setPanel('close')); await page.waitForTimeout(300);
        await page.evaluate(() => document.querySelector('#clplay').click()); await page.waitForTimeout(2500);
        await page.waitForTimeout(11000);
        await page.evaluate(() => document.querySelector('#p-close button[data-gs=log]').click()); await page.waitForTimeout(200);
      } else if (t === c.lawnTask) await page.evaluate(STEP, 3);
      else { await page.evaluate(STEP, 3); await page.evaluate(() => window.__rp6.setPanel('plate')); await page.waitForTimeout(4500); }
      await act(page, 'adv');
    } else if (typ === 'mcq') await doMcq(page, t);
    else if (typ === 'multi') await doMulti(page, t);
    else if (typ === 'measure') {
      await page.evaluate(() => window.__rp6.setPanel('plate')); await page.click('button[data-pv="measure"]'); await page.waitForTimeout(150);
      const vals = await page.evaluate(letters => { const R = window.__rp6, r = R.latestRun('x', {ev: 'plate'}), p = R.makePlate(r.d.seed), o = {}; for (const L of letters) { const z = R.zoneOf(p, L); o[L + 1] = z.d1; o[L + 2] = z.d2; } return o; }, c.discs);
      // one deliberate mistake first: the radius instead of the diameter
      await page.fill(`input[data-meas="${c.discs[0]}1"]`, String(vals[c.discs[0] + '1'] / 2)); await act(page, 'meas');
      const msg = await page.locator('#tasks .mfb').count() ? await page.innerText('#tasks .mfb') : '';
      assert.match(msg, /radius/i, 'the radius mistake should be named');
      for (const [k, v] of Object.entries(vals)) if (await page.locator(`input[data-meas="${k}"]`).count()) await page.fill(`input[data-meas="${k}"]`, String(v));
      await act(page, 'meas'); await act(page, 'adv');
    } else if (typ === 'num') await doNum(page, t, true);
    log.push([t, await result(page, t)]);
  }
  for (const t of [...usedHints].filter(x => !['mcq', 'multi', 'num', 'measure'].includes(x))) assert.equal(await result(page, t), 'sup', `${name}: ${t} answered after a hint is recorded as supported`);
  const bad = log.filter(([, r]) => !GOOD.has(r));
  assert.equal(log.length, c.counts.core, `${name}: Core tasks walked`);
  assert.deepEqual(bad, [], `${name}: Core results`);
  await page.reload(); await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => Object.keys(window.__rp6.st().adv).length), c.counts.core, `${name}: progress restored after reload`);
  assert.equal(await page.evaluate(() => !!window.__rp6.cr().plate), true, `${name}: plate restored after reload`);
  assert.deepEqual(errors, [], `${name}: console errors in Core`);
  await page.close();
}

async function investigate(name, c) {
  const {page, errors} = await open(name, c, {width: 1400, height: 1000});
  await page.evaluate(() => window.__rp6.goArea('explore')); await page.waitForTimeout(100);
  // Hub cards must stack their content (a class clash once made the first card a four-column grid with a ringed label).
  const cards = await page.evaluate(() => [...document.querySelectorAll('.hub .vcard')].map(c => [getComputedStyle(c).display, [...c.querySelectorAll('*')].some(e => getComputedStyle(e).borderRadius === '50%') ? 'ring' : 'none']));
  assert.ok(cards.length >= 1, `${name}: hub shows its cards`);
  for (const [d, r] of cards) { assert.equal(d, 'flex', `${name}: hub card is a stacked flex column`); assert.equal(r, 'none', `${name}: nothing in a hub card is drawn as a ring`); }
  // Cards sit under headings, in the order Start here, Lab skills, Going wider, and every card is inside one.
  const groups = await page.evaluate(() => [...document.querySelectorAll('section.hubgroup')].map(g => [g.querySelector('h3').textContent, g.getAttribute('aria-labelledby') === g.querySelector('h3').id, g.querySelectorAll('.vcard').length]));
  assert.deepEqual(groups.map(g => g[0]), ['Start here', 'Lab skills', 'Going wider'].filter(t => groups.some(g => g[0] === t)), `${name}: hub group headings in order`);
  assert.ok(groups.every(g => g[1] && g[2] > 0), `${name}: each hub group is labelled and not empty`);
  assert.equal(groups.reduce((n, g) => n + g[2], 0), await page.locator('.hub .vcard').count(), `${name}: every hub card is inside a group`);
  assert.equal(await page.locator('.hub .vcard').first().locator('p').count(), 1, `${name}: a hub card holds a title, one line and a button`);
  const secs = await page.evaluate(() => window.__rp6.SECTIONS.map((s, i) => [i, s.id, s.area]).filter(x => x[2] === 'explore'));
  const log = [];
  for (const [i] of secs) {
    await page.evaluate(() => window.__rp6.goArea('explore')); await page.waitForTimeout(60);
    await W(page, `#tasks button[data-act="open"][data-sec="${i}"]`);
    for (let g = 0; g < 12; g++) {
      const t = await current(page);
      if (!t) break;
      const typ = await TI(page, t, 'return t.type');
      if (typ === 'info') await act(page, 'adv');
      else if (typ === 'multi') await doMulti(page, t);
      else if (typ === 'run') {
        if (t === 'e1') { await W(page, '#wk button[data-cs="spreader"]'); await W(page, '#wk button[data-cs="invert"]'); await W(page, '#wk button[data-wact="cinc"]'); await sleep(3600); }
        if (t === 's1') { await W(page, '#wk button[data-wact="dmake"]'); await sleep(5200); }
        if (t === 's3') {
          await W(page, '#wk button[data-tube="5"]'); await W(page, '#wk button[data-wact="dinc"]'); await sleep(3600);
          await W(page, '#wk button[data-tube="6"]'); await W(page, '#wk button[data-wact="dinc"]'); await sleep(3600);
          const hits = page.locator('#wk .hit'), n = await hits.count();
          for (let k = 0; k < Math.min(6, n); k++) await hits.nth(k).click({force: true});
        }
        if (t === 'w2') {
          await page.evaluate(() => { const r = document.querySelector('#wdep'); r.value = '1.2'; r.dispatchEvent(new Event('input', {bubbles: true})); }); await W(page, '#wk button[data-wact="wfill"]');
          await page.evaluate(() => { const r = document.querySelector('#wdep'); r.value = '2'; r.dispatchEvent(new Event('input', {bubbles: true})); }); await W(page, '#wk button[data-wact="wfill"]');
        }
        if (t === 'k2') { await W(page, '#wk button[data-wact="kinc"]'); await sleep(3600); }
        if (t === 'r1') {
          for (let rep = 0; rep < 8; rep++) {
            await W(page, '#wk button[data-wact="rdose"]'); await sleep(1300); await W(page, '#wk button[data-wact="rgrow"]'); await sleep(1300);
            if (await page.locator('#tasks button[data-act="adv"]').count()) break;
          }
        }
        assert.ok(await page.locator('#tasks button[data-act="adv"]').count(), `run task ${t} did not complete`);
        await act(page, 'adv');
      } else if (typ === 'mcq') {
        let vi = await page.evaluate(i => window.__rp6.st().vr[i] || 0, t);
        if (t === 'e2') {
          // a wrong answer first: the mystery plate must change to a different variant
          const wi = await TI(page, t, `return t.v[${vi}].opts.findIndex(o=>!o.ok)`);
          await tick(page, `input[name="${t}:${vi}"][value="${wi}"]`); await act(page, 'check'); await act(page, 'freshq'); await page.waitForTimeout(100);
          const vi2 = await page.evaluate(i => window.__rp6.st().vr[i] || 0, t);
          assert.notEqual(vi2, vi, 'a fresh mystery plate should follow a wrong answer'); vi = vi2;
        }
        const ok = await TI(page, t, `return t.v[${vi}].opts.findIndex(o=>o.ok)`);
        await tick(page, `input[name="${t}:${vi}"][value="${ok}"]`); await act(page, 'check'); await act(page, 'adv');
      } else if (typ === 'num') {
        const v = await TI(page, t, 'const r=t.m?window.__rp6.latestRun(t.m,t.need,t.filt):null;return String(t.ans(r))');
        await page.fill(`#in-${t}`, v); await tryReteach(page); await page.evaluate(() => document.querySelector('#tasks button[data-act="num"]').click()); await page.waitForTimeout(80);
        assert.ok(await page.locator('#tasks button[data-act="adv"]').count(), `numerical task ${t}: ${v} not accepted`);
        await act(page, 'adv');
      }
      log.push([t, await result(page, t)]);
    }
  }
  assert.equal(log.length, c.counts.explore, `${name}: Investigate further tasks walked`);
  assert.deepEqual(log.filter(([, r]) => !GOOD.has(r)), [], `${name}: Investigate further results`);
  assert.deepEqual(errors, [], `${name}: console errors in Investigate further`);
  await page.close();
}

async function apply(name, c) {
  const {page, errors} = await open(name, c, {width: 1400, height: 1000});
  await page.evaluate(() => window.__rp6.goArea('apply'));
  const log = [];
  for (let g = 0; g < 12; g++) {
    const t = await current(page);
    if (!t) break;
    const typ = await TI(page, t, 'return t.type');
    if (typ === 'write') {
      await page.fill(`#wr-${t}`, 'Flame the neck of the bottle and lift the lid only at an angle near a roaring Bunsen flame.'); await act(page, 'write');
      const n = await TI(page, t, 'return t.crit.length');
      for (let i = 0; i < n; i++) await tick(page, `input[data-self="${t}"][value="${i}"]`);
      await act(page, 'selfdone'); await act(page, 'adv');
    } else if (typ === 'mcq') await doMcq(page, t);
    else if (typ === 'num') await doNum(page, t, false);
    log.push([t, await result(page, t)]);
  }
  assert.equal(log.length, c.counts.apply, `${name}: Apply tasks walked`);
  assert.deepEqual(log.filter(([, r]) => !(GOOD.has(r) || /^self:/.test(String(r)))), [], `${name}: Apply results`);
  assert.deepEqual(errors, [], `${name}: console errors in Apply`);
  await page.close();
}

async function benchLabels(name, c) {
  const {page, errors} = await open(name, c, {width: 1400, height: 1000});
  await page.evaluate(() => { window.__labHold = true; window.__rp6.setPanel('lab'); });
  const clashes = [];
  for (let k = 0; k < 6; k++) {
    await page.evaluate(() => { const R = window.__rp6; R.doStep(); let g = 0; while (R.cr().anim && R.cr().anim.t < R.cr().anim.dur * .6 && g++ < 3000) R.cStep(.05); });
    await page.waitForTimeout(60); clashes.push(...await page.evaluate(CLASH));
    await page.evaluate(() => { const R = window.__rp6; let g = 0; while (R.cr().anim && g++ < 3000) R.cStep(.05); });
  }
  await page.waitForTimeout(4200); await page.evaluate(() => window.__rp6.setPanel('plate')); await page.click('button[data-pv="exam"]'); await page.waitForTimeout(100);
  clashes.push(...await page.evaluate(CLASH));
  assert.deepEqual(clashes, [], `${name}: leader lines run through labels`);
  assert.deepEqual(errors, [], `${name}: console errors on the bench`);
  await page.close();
  // phone width: the bench zooms to each step; labels must still clear their leader lines
  const phone = await open(name, c, {width: 390, height: 844}, {hasTouch: true, isMobile: true});
  await phone.page.evaluate(() => { window.__labHold = true; window.__rp6.setPanel('lab'); });
  const pc = [];
  for (let k = 0; k < 6; k++) {
    await phone.page.evaluate(() => { const R = window.__rp6; R.doStep(); let g = 0; while (R.cr().anim && R.cr().anim.t < R.cr().anim.dur * .6 && g++ < 3000) R.cStep(.05); });
    pc.push(...await phone.page.evaluate(CLASH));
    await phone.page.evaluate(() => { const R = window.__rp6; let g = 0; while (R.cr().anim && g++ < 3000) R.cStep(.05); });
  }
  assert.deepEqual(pc, [], `${name}: phone bench leader lines`);
  await phone.page.close();
}

async function fadingLabels(name, c) {
  // bench labels appear with each step, fade after about five seconds, and return when the bench is tapped
  const {page} = await open(name, c, {width: 1000, height: 900});
  const labels = () => page.evaluate(() => document.querySelectorAll('#bench .lab-t').length);
  assert.ok(await labels() > 0, `${name}: labels visible at the start`);
  await page.waitForTimeout(6800);
  assert.equal(await labels(), 0, `${name}: labels fade after a few seconds`);
  await page.evaluate(() => document.querySelector('#benchwrap').click()); await page.waitForTimeout(200);
  assert.ok(await labels() > 0, `${name}: labels return when the bench is tapped`);
  await page.close();
}

async function pageIdentity(name, c) {
  // it must be obvious which course the page is for, with the other course reachable as "Going further"
  for (const width of [320, 1280]) {
    const {page, errors} = await open(name, c, {width, height: 900});
    const banner = await page.locator('.course-banner').innerText();
    assert.ok(banner.includes(c.chip) && banner.includes(c.spec), `${name}: course banner names the course and specification`);
    assert.equal(await page.locator('.course-banner .cb-back').getAttribute('href'), c.back, `${name}: route back to the topic`);
    assert.ok((await page.title()).includes(c.titleHas), `${name}: page title names the course`);
    const further = page.locator('.going-further');
    assert.equal(await further.count(), 1);
    assert.equal(await further.locator('a').getAttribute('href'), c.further[0], `${name}: Going further link`);
    assert.ok((await further.innerText()).includes(c.further[1]));
    assert.doesNotMatch(await page.locator('main').innerText(), /\boptional\b/i, `${name}: the word "optional" is not used`);
    const footer = page.locator('footer');
    assert.match(await footer.innerText(), /Use this simulation alongside hands-on practical work/);
    assert.doesNotMatch(await footer.innerText(), /not produced or endorsed/i);
    assert.equal(await footer.getByRole('link', {name: 'About', exact: true}).getAttribute('href'), '/about/');
    assert.match(await page.locator('main').innerText(), /simulated/i);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://narajos.com' + c.path);
    const overflow = await page.evaluate(() => ({width: document.documentElement.scrollWidth, viewport: innerWidth}));
    assert.ok(overflow.width <= overflow.viewport, `${name}: sideways scroll at ${width}: ${JSON.stringify(overflow)}`);
    assert.deepEqual(errors, [], `${name}: console errors at ${width}`);
    await page.close();
  }
}

async function lessonLinks() {
  // Human Biology lessons that open the simulation: a labelled new-tab link, and no link on other lessons
  const page = await browser.newPage({viewport: {width: 390, height: 900}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [route, expected] of [['f170/4.1.3', 1], ['f170/4.1.4', 1], ['f171/a2', 1], ['f170/3.3.2', 0], ['f171/a3', 0]]) {
    await page.goto(`${base}/human-biology/#catchup/${route}`);
    await page.waitForSelector('main h1');
    const link = page.getByRole('link', {name: /^Open simulation/});
    assert.equal(await link.count(), expected, `${route}: Open simulation link count`);
    if (expected) {
      assert.equal(await link.getAttribute('href'), '/human-biology/bacteria-antibiotics/');
      assert.equal(await link.getAttribute('target'), '_blank');
      assert.match(await link.getAttribute('rel'), /noopener/);
      assert.equal((await link.textContent()).trim(), 'Open simulation (opens in a new tab)');
      assert.ok(await link.isVisible(), `${route}: link visible`);
    }
  }
  // The F170 unit overview also lists the simulation, once, under the last bacteria lesson.
  await page.goto(`${base}/human-biology/#catchup/f170`);
  await page.waitForSelector('main h1');
  const row = page.locator('a[data-hb-simulation-row]');
  assert.equal(await row.count(), 1, 'F170 overview: one simulation row');
  assert.equal(await row.getAttribute('href'), '/human-biology/bacteria-antibiotics/');
  assert.equal(await row.getAttribute('target'), '_blank');
  assert.match(await row.getAttribute('rel'), /noopener/);
  assert.match((await row.textContent()).replace(/\s+/g, ' '), /Simulation ?Bacteria and antibiotics: open simulation \(opens in a new tab\)/);
  assert.match(await row.evaluate(e => (e.previousElementSibling && e.previousElementSibling.getAttribute('href')) || ''), /^#catchup\/f170\/4\.1\.4(\.|$)/, 'row sits directly under lesson 4.1.4 and its In context lessons');
  // And once on the F171 overview, in Area 2 (treating disease), after the Area 2 lesson buttons.
  await page.goto(`${base}/human-biology/#catchup/f171`);
  await page.waitForSelector('main h1');
  const row171 = page.locator('a[data-hb-simulation-row]');
  assert.equal(await row171.count(), 1, 'F171 overview: one simulation row');
  assert.equal(await row171.getAttribute('href'), '/human-biology/bacteria-antibiotics/');
  assert.equal(await row171.getAttribute('target'), '_blank');
  assert.match(await row171.getAttribute('rel'), /noopener/);
  assert.equal(await row171.evaluate(e => e.previousElementSibling && e.previousElementSibling.textContent.includes('Choosing a treatment')), true, 'F171 row sits with the Area 2 lesson buttons');
  assert.deepEqual(errors, [], 'console errors on the lesson pages');
  await page.close();
}

try {
  await lessonLinks();
  for (const [name, c] of Object.entries(COURSES)) {
    await pageIdentity(name, c);
    await core(name, c);
    await investigate(name, c);
    await apply(name, c);
    await benchLabels(name, c);
    await fadingLabels(name, c);
    {
      const {page} = await open(name, c, {width: 320, height: 800});
      const titles = await page.evaluate(() => window.__rp6.SECTIONS.flatMap(s => s.tasks).filter(t => !['info', 'run'].includes(t.type)).map(t => t.title));
      const seen = retaught.get(c.path) || new Set();
      assert.deepEqual([...new Set(titles)].filter(t => !seen.has(t)), [], `${name}: every question's Reteach was opened`);
      await page.close();
    }
    console.log(`${name}: course banner, Going further link, Core (${c.counts.core}), Investigate further (${c.counts.explore}), Apply (${c.counts.apply}), bench labels and persistence passed.`);
  }
} finally {
  await browser.close();
  await new Promise(r => server.close(r));
}
