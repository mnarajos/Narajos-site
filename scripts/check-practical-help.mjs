// Hint, Reteach and Show answer in the A-level practical simulations that load assets/sim-help.js, on every question.
// Reteach is there from the start (U4) and its example does not give the answer (L5). Show answer appears 10 seconds after
// Hint is opened (U3), keeps the response and does not mark the question. The shown answer is then given, and must be right.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
// hook: the page's test hook. runs: finished runs for the questions that use the student's own results.
const setGraph = async (page, name, value) => { const d = page.locator('#graph-options'); if (!await d.evaluate(e => e.open)) await d.locator('summary').click(); await d.locator(`label:has(input[name="${name}"][value="${value}"])`).click(); };
const PAGES = {
  'enzyme-rate': { key: 'nj-rp1-v1', hook: '__rp1', runs: () => {
    const x = window.__rp1;
    for (const scen of ['core']) { x.cApply({ scen }); for (const T of x.BATHS) { const c = x.cr(); c.sel = T; for (let i = 0; i < 3; i++) { x.doStep(); for (let j = 0; j < 50; j++) x.cStep(.05); } for (let j = 0; j < 2500 && !c.baths[T].tubes.filter(t => t.kind === 'rep').every(t => t.done); j++) x.cStep(.05); } }
    return x.runs();
  }, control: { c10: async page => {
    for (const li of await page.locator('#ans-c10 li').allInnerTexts()) { const m = li.match(/^(\d+) °C: mean time ([\d.]+) s, rate ([\d.]+)/); if (!m) { assert.match(li, /no tube cleared/); continue; } await page.locator(`[data-cell="${m[1]}m"]`).fill(m[2]); await page.locator(`[data-cell="${m[1]}r"]`).fill(m[3]); }
    await page.locator('#dcheck').click();
  } } },
  'water-potential': { key: 'nj-rp3-v1', hook: '__rp3', runs: () => {
    const x = window.__rp3, needs = x.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need));
    return [...new Set(needs)].map((n, i) => ({ ...x.simRun(JSON.parse(n)), id: i + 1 }));
  }, control: { c7: page => setGraph(page, 'gline', 'curve'), r2: page => setGraph(page, 'geb', 'sd') } },
  'species-distribution': { key: 'nj-rp12-v1', hook: '__rp12', runs: () => {
    const x = window.__rp12, needs = [...new Set(x.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
    for (const n of needs) { x.cApply(JSON.parse(n)); for (let i = 0; i < 200 && x.cr().status !== 'done'; i++) document.getElementById('pfwd').click(); }
    return x.runs();
  } },
  'root-tip-mitosis': { key: 'kst-rp2-v1', hook: '__rp2', runs: () => {
    const x = window.__rp2, needs = [...new Set(x.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
    return needs.map((n, i) => { const run = { id: i + 1, s: { ...x.CSTD, ...JSON.parse(n) }, seed: 4321 + i }; run.fields = x.autoFields(x.slideOf(run), 3, 7); return run; });
  }, custom: {
    calib: async (page, id, task) => { await task.locator('[data-a="mic"]').click(); await page.clock.runFor(300); await task.locator('[data-a="line"]').click(); await page.clock.runFor(2000); await page.evaluate(par => { const m = window.__rp2.MS; m.f = par[m.obj]; }, {4:0,10:3,40:2}); /* in focus */ const [d, e] = await page.locator(`#ans-${id} b`).allInnerTexts(); await task.locator(`#in-${id}-d`).fill(d); await task.locator(`#in-${id}-e`).fill(e.replace(/[^\d.]/g, '')); },
    c15: async (page, id, task) => { const [e, u] = await page.locator('#ans-c15 b').allInnerTexts(); await task.locator('#in-c15-e').fill(e); await task.locator('#in-c15-u').fill(u.replace(/[^\d.]/g, '')); },
  } },
  'glucose-calibration': { key: 'kst-rp11-v3', hook: '__rp11', query: () => '?activity=practice', runs: () => {
    const x = window.__rp11, needs = [...new Set(x.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
    return needs.map((n, i) => ({ ...x.simRun({ ...x.CSTD, ...JSON.parse(n) }, 11 + i), id: i + 1 }));
  }, control: { c5: page => page.locator('label:has(input[name="gline"][value="curve"])').click() } },
  'beetroot': { key: 'kst-rp4-v1', hook: '__rp4', query: q => `?activity=${q.secId}`, runs: () => {
    const x = window.__rp4, needs = [...new Set(x.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
    return needs.map((n, i) => ({ ...x.simRun({ ...x.CSTD, ...JSON.parse(n) }, 11 + i), id: i + 1 }));
  } },
  'chromatography': { key: 'kst-rp7-v2', hook: '__rp7', open: page => page.locator('#legacy-work > summary').click(),
    save: (st, runs) => ({ version: 2, state: { ...st, evidence: { 'standard-measurement': runs[0] }, seen: { ...st.seen, ...(st.seen.l8 ? { l8: runs.at(-1) } : {}) } }, cRuns: runs, cId: runs.length }), runs: () => {
      const run = (s, front) => ({ s, Ftrue: front, front, whyF: '', tMin: 9, overlap: false, spots: [['car', .95], ['xan', .71], ['cha', .65], ['chb', .45]].map(([p, rf]) => ({ p, d: Math.round(rf * front), r: 3, a: .8, visible: true, outlined: true })) });
      const needs = [...new Set(window.__rp7.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))].map(n => JSON.parse(n));
      return [...needs.map(s => run(s, 90)), run(needs[0], 45)].map((r, i) => ({ id: i + 1, ...r })); // the last is a short run
    } },
  'respiration': { key: 'kst-rp9-v3', hook: '__rp9', save: (st, runs) => ({ version: 3, state: { ...st, evidence: { mb5: runs[1], 'gas-calculation': runs[3] } }, mbRuns: runs.filter(r => r.mb), runs: runs.filter(r => !r.mb), mbId: 9, runId: 9 }), runs: () => {
      const need = window.__rp9.SECTIONS.flatMap(s => s.tasks).find(t => t.id === 'g3').need, tube = (id, temp, time) => ({ mb: 1, id, s: { temp, tube: 'test' }, time, valid: true });
      return [tube(1, 35, 128), tube(2, 20, 278), tube(3, 10, null), { id: 1, s: { ...need }, readings: Array.from({ length: 11 }, (_, i) => 60 - 3 * i) }];
    } },
  'choice-chamber': { key: 'nj-rp10-v1', hook: '__rp10', runs: () => {
      const one = { dampN: 8, dryN: 2, dark: 8, light: 2, dd: 5, dl: 2, yd: 2, yl: 1 }, needs = [...new Set(window.__rp10.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
      return needs.map((n, i) => { const s = JSON.parse(n); return { id: i + 1, s, d: { ...one, reps: Array(s.ev === 'all5' ? 5 : s.ev === 'quad4' ? 4 : 1).fill(one) } }; });
    } },
  'muscle-contraction': { key: 'nj-muscle-v1', hook: '__mc', runs: () => {
      const needs = [...new Set(window.__mc.SECTIONS.flatMap(s => s.tasks).filter(t => t.need).map(t => JSON.stringify(t.need)))];
      return needs.map((n, i) => ({ id: i + 1, s: { ...JSON.parse(n), s: 100, atp: .95 } }));
    }, custom: { order: async (page, id, task) => {
      const right = (await page.locator(`#ans-${id} li`).allInnerTexts()).map(x => x.trim());
      for (let want = 0; want < right.length; want++) for (let guard = 0; guard < 9; guard++) {
        const at = (await task.locator('.ordl .otext').allInnerTexts()).map(x => x.trim()).indexOf(right[want]); if (at === want) break;
        await task.locator(`button[data-act="up"][data-pos="${at}"]`).click();
      }
      await task.locator('[data-act="order"]').click();
    } } },
};
const using = readdirSync('public/alevel').filter(d => existsSync(`public/alevel/${d}/index.html`) && readFileSync(`public/alevel/${d}/index.html`, 'utf8').includes('/assets/sim-help.js'));
assert.deepEqual(using.sort(), Object.keys(PAGES).sort(), 'every practical that uses the shared help is tested here');
const only = process.env.ONLY?.split(','); // while writing: ONLY=beetroot
const errors = []; let asked = 0, answered = 0;
try {
  for (const [name, P] of Object.entries(PAGES)) {
    if (only && !only.includes(name)) continue;
    const path = `/alevel/${name}/`, page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(8000); page.on('pageerror', e => errors.push(`${path}: ${e.message}`));
    await page.addInitScript(k => { if (window.name.startsWith('seed:')) { localStorage.setItem(k, window.name.slice(5)); window.name = ''; } }, P.key); // set the saved progress before the page reads it
    await page.clock.install(); await page.goto(site.base + path); await page.clock.runFor(300);
    if (P.query) { await page.goto(site.base + path + '?activity=' + (name === 'beetroot' ? 'prep' : 'practice')); await page.clock.runFor(300); }
    const runs = await page.evaluate(P.runs);
    const list = await page.evaluate(h => window[h].SECTIONS.flatMap((s, i) => s.tasks.map((t, n) => ({ id: t.id, type: t.type, hint: !!t.hint || !!t.v?.some(v => v.hint), answer: !!t.answer, own: !!t.m, dp: t.decimals, area: s.area, sec: i, secId: s.id, tol: t.tol ?? null, rel: t.rel ?? null, before: s.tasks.slice(0, n).map(x => x.id), needs: s.tasks.slice(0, n).filter(x => x.need && ['predict', 'run'].includes(x.type)).map(x => [x.id, x.need]), variants: t.v ? t.v.length : 1 }))), P.hook);
    const open = async (q, extra = {}) => {
      const st = { area: q.area, sec: q.sec, adv: Object.fromEntries(q.before.map(i => [i, true])), seen: Object.fromEntries(q.needs.map(([i, need]) => [i, runs.find(r => Object.keys(need).every(k => r.s[k] === need[k]))])), ...extra };
      await page.evaluate(v => { window.name = 'seed:' + v; }, JSON.stringify(P.save ? P.save(st, runs) : { revision: 2, st, runs, cid: runs.length }));
      await page.goto(site.base + path + (P.query ? P.query(q) : '')); await page.clock.runFor(300); if (P.open) { await P.open(page); await page.clock.runFor(200); }
    };
    for (const q of list.filter(t => t.type !== 'info' && t.type !== 'run')) for (let vi = 0; vi < (q.type === 'mcq' || q.type === 'num' ? q.variants : 1); vi++) {
      const where = `${path} ${q.id}${vi ? ` (fresh question ${vi})` : ''}`; asked++;
      await open(q, vi ? { vr: { [q.id]: vi } } : {});
      const task = page.locator(`#task-${q.id}`), act = a => task.locator(`.rt-row [data-act="${a}"]`), ans = act('ans');
      assert.equal(await act('teach').isVisible(), true, `${where}: Reteach is there from the start`);
      assert.equal(await act('hint').count(), q.hint ? 1 : 0, `${where}: Hint`);
      assert.doesNotMatch(await task.innerText(), /counts? as help|undefined/, `${where}: wording`);
      if (q.hint) { const [h, r] = [await act('hint').boundingBox(), await act('teach').boundingBox()]; assert.ok(Math.abs(h.y - r.y) < 2 && Math.abs(h.width - r.width) < 2, `${where}: Hint and Reteach side by side`); }
      const pick = task.locator('input[type=radio]:enabled, input[type=checkbox]:enabled').first(), has = await pick.count(); if (has) await pick.check();
      await act('teach').click();
      const taught = await page.locator(`#teach-${q.id}`).innerText(); assert.ok(taught.length > 120, `${where}: an explanation is shown`);
      assert.equal(await page.evaluate(i => document.activeElement.id === i, `teach-${q.id}`), true, `${where}: focus moves to the explanation`);
      await page.locator(`#teach-${q.id} [data-act="teach"]`).click(); assert.equal(await page.locator(`#teach-${q.id}`).isHidden(), true, `${where}: Back closes it`);
      if (has) assert.equal(await pick.isChecked(), true, `${where}: the response is kept`);
      if (q.type === 'predict' || q.type === 'write' || (q.type === 'custom' || q.type === 'order') && !q.answer) { if (q.hint) await act('hint').click(); await page.clock.fastForward(11000); assert.equal(await ans.count(), 0, `${where}: settled by the run or the checklist`); continue; }
      await page.clock.fastForward(12000); assert.equal(await ans.isHidden(), true, `${where}: waiting does not bring Show answer`);
      if (q.hint) { await act('hint').click(); await page.clock.fastForward(9000); assert.equal(await ans.isHidden(), true, `${where}: not there after 9 seconds`); await page.clock.fastForward(1200); }
      else { await task.locator('[data-act="ctl"]').click(); await page.clock.runFor(100); }
      assert.equal(await ans.isVisible(), true, `${where}: Show answer is there`);
      const bad = await task.locator('.fb').count();
      await ans.click(); const shown = await page.locator(`#ans-${q.id}`).innerText(); assert.ok(shown.length > 25 && !/undefined|NaN|null(?! hypothesis| model)/.test(shown), `${where}: an answer is shown`);
      assert.equal(await task.locator('.fb').count(), bad, `${where}: showing the answer does not mark the question`);
      if (q.type === 'mcq') { const right = await page.evaluate(([h, id, v]) => window[h].SECTIONS.flatMap(s => s.tasks).find(t => t.id === id).v[v].opts.findIndex(o => o.ok), [P.hook, q.id, vi]); await task.locator(`input[value="${right}"]`).check(); await task.locator('[data-act="check"]').click(); }
      else if (q.type === 'multi') {
        const right = (await page.locator(`#ans-${q.id} li`).allInnerTexts()).map(x => x.trim()); if (has) await pick.uncheck();
        for (const label of await task.locator('label.opt').all()) if (right.includes((await label.locator('.otext').innerText()).trim())) await label.locator('input').check();
        await task.locator('[data-act="multi"]').click();
      } else if (q.type === 'num') {
        const a = await page.evaluate(([h, id, v, runs]) => { const t = window[h].SECTIONS.flatMap(s => s.tasks).find(x => x.id === id), V = t.v ? t.v[v] : t; return V.ans(!t.m ? null : window[h].run ? window[h].run(t) : [...runs].reverse().find(r => Object.keys(t.need).every(k => r.s[k] === t.need[k]) && (!t.filt || t.filt(r)))); }, [P.hook, q.id, vi, runs]);
        const plain = x => x.replace(/−/g, '-').replace(/([\d.]+) × 10(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (m, n, neg, d) => `${m} ${Number(`${n}e${neg ? '-' : ''}${'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)}`)}`).replace(/(\d)[\s,](?=\d{3}\b)/g, '$1'), nums = plain(shown).match(/-?\d+(\.\d+)?/g).map(Number);
        const given = q.dp == null ? nums.filter(n => Math.abs(n - a) <= Math.max(Math.abs(a) * .002, q.tol ?? Math.abs(a) * q.rel)).sort((x, y) => Math.abs(x - a) - Math.abs(y - a))[0] : nums.find(n => n === Number(a.toFixed(q.dp)));
        assert.ok(given !== undefined, `${where}: the shown answer gives ${a}`);
        if (!q.own) assert.ok(!(plain(taught).match(/-?\d+(\.\d+)?/g) || []).map(Number).some(n => n === given && Math.abs(n) !== 1), `${where}: the Reteach example does not give ${a}`);
        await task.locator(`#in-${q.id}`).fill(q.dp == null ? String(given) : given.toFixed(q.dp)); await task.locator('[data-act="num"]').click();
      } else if (q.type === 'order') { await P.custom.order(page, q.id, task);
      } else if (q.type === 'custom') { await (P.custom[q.id] || P.custom.calib)(page, q.id, task); await task.locator('[data-act="cust"][data-a="check"]').click();
      } else { await P.control[q.id](page); await page.clock.runFor(100); await task.locator('[data-act="ctl"]').click(); }
      await page.clock.runFor(200);
      assert.equal(await task.locator('.fb.good').count(), 1, `${where}: the shown answer is correct`); answered++;
      assert.equal(await ans.count(), 0, `${where}: Show answer has gone`); assert.equal(await act('teach').isVisible(), true, `${where}: Reteach stays for checking`);
    }
    { // After a wrong answer, Reteach is still there; a fresh question starts with everything closed.
      const q = list.find(t => t.type === 'mcq' && t.variants > 1); await open(q); const task = page.locator(`#task-${q.id}`);
      const wrong = await page.evaluate(([h, id]) => window[h].SECTIONS.flatMap(s => s.tasks).find(t => t.id === id).v[0].opts.findIndex(o => !o.ok), [P.hook, q.id]);
      await task.locator('.rt-row [data-act="hint"]').click(); await page.clock.fastForward(10500);
      await task.locator(`input[value="${wrong}"]`).check(); await task.locator('[data-act="check"]').click();
      assert.match(await task.innerText(), /Not quite\./); assert.equal(await task.locator('.rt-row [data-act="teach"]').isVisible(), true, `${path}: Reteach after a wrong answer`);
      await task.locator('.rt-row [data-act="teach"]').click(); await task.locator('[data-act="freshq"]').click();
      assert.equal(await page.locator(`#teach-${q.id}, #hint-${q.id}, #ans-${q.id}`).filter({ visible: true }).count(), 0, `${path}: a fresh question starts closed`);
      assert.equal(await task.locator('.rt-ans').isHidden(), true, `${path}: and Show answer waits again`);
    }
    for (const width of [320, 390, 1280]) { await page.setViewportSize({ width, height: 844 }); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path}: no sideways scrolling at ${width} px`); }
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log(`Practical help: Reteach on ${asked} questions, and ${answered} shown answers given and marked correct, in ${using.length} practicals.`);
} finally { await browser.close(); site.server.close(); }
