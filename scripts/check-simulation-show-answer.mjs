// Show answer in the Topic 8 and antibiotic simulations (site rule U3). It appears 10 seconds after Hint is opened, not
// before, opens in place, keeps the response and does not mark the task. For tasks done in the model, this follows the
// shown answer press by press and confirms the task is then correct.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const GX = '/teaching/simulations/gene-expression-mutation/', GT = '/teaching/simulations/gene-technologies/';
const RESTART = '↺ Start again', PCR = ['Heat to 95 °C', 'Reduce to 55 °C', 'Increase to 72 °C'], JOIN = ['Recognition site 1', 'Add ligase'], GROW = ['Add bacteria', 'Add the antibiotic'];
// What the shown answer tells the student to press, in task order. "Triplet" entries are bases on the DNA row.
const PRESS = {
  mu: { core: { 1: ['Substitution', '=A', 'Triplet 3, base 3'], 2: ['Substitution', '=A', 'Triplet 7, base 2'], 4: ['Deletion', '#1', 'Triplet 7, base 1'], 6: ['Deletion', '#3', 'Triplet 7, base 1'], 8: ['Substitution', '=T', 'Triplet 16, base 2'] },
    more: { 1: ['Addition', 'Triplet 9, base 1'], 2: ['Duplication', '#3', 'Triplet 10, base 1'], 3: ['Inversion', '#4', 'Triplet 10, base 1'], 4: ['Translocation', 'Triplet 10, base 1'] } },
  ca: { core: { 1: [RESTART, 'tsg:more'], 4: [RESTART, 'onc:fewer'], 7: [RESTART, 'High oestrogen concentration'] }, more: { 1: [RESTART, 'tsg:fewer'], 5: [RESTART, 'High oestrogen concentration', 'Block the oestrogen receptor'] } },
  gt: { core: { 1: ['DNA fragment', 'Primers', 'DNA nucleotides', 'DNA polymerase', 'Start PCR'], 3: [PCR[0]], 5: [PCR[1]], 7: [PCR[2]] },
    more: { 1: [RESTART, 'DNA fragment', 'DNA nucleotides', 'DNA polymerase', 'Start PCR', ...PCR], 2: [RESTART, 'DNA fragment', 'Primers', 'DNA polymerase', 'Start PCR', ...PCR] } },
  ge: { core: { 1: ['Negative electrode', 'Switch on the current'] }, more: { 1: ['↺ Reset the gel', 'Positive electrode', 'Switch on the current'] } },
  rc: { core: { 1: ['Reverse transcriptase'], 5: ['Recognition site 1'], 7: ['Add ligase'], 9: GROW },
    more: { 1: [RESTART, 'Reverse transcriptase', 'Recognition site 2', 'Add ligase'], 2: [RESTART, 'Restriction endonuclease', 'Promoter', ...JOIN, ...GROW], 3: [RESTART, 'Reverse transcriptase', ...JOIN, ...GROW] } },
  pq: { core: { 1: ['GGACACCTC', 'Add a label'], 3: ['Heat the DNA', 'Add the probe'], 5: ['Wash'] }, more: { 1: [RESTART, 'GGACACCTC', 'Add the probe'], 2: [RESTART, 'GGACTCCTC', 'Add a label', 'Heat the DNA', 'Add the probe', 'Wash'] } }
};
const PANELS = [['mu', '#mut', GX], ['ca', '#can', GX + '?tab=cancer'], ['gt', null, GT], ['ge', null, GT + '?tab=gel'], ['rc', null, GT + '?tab=rec'], ['pq', null, GT + '?tab=probe']];
const errors = []; let shown = 0, followed = 0;
try {
  for (const [px, , path] of PANELS) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(8000); page.on('pageerror', e => errors.push(`${path}: ${e.message}`));
    await page.clock.install(); await page.goto(site.base + path);
    const id = name => page.locator(`#${px}-${name}`), run = ms => page.clock.runFor(ms);
    const press = async step => {
      const g = step.match(/^(tsg|onc):(\w+)$/);
      if (g) return page.locator(`[data-g="${g[1]}"][data-me="${g[2]}"]`).click();
      if (step[0] === '#') { // number of bases
        const ok = await page.evaluate(n => { const f = document.querySelector('#mut select, #mut input[type=number], #mut input[type=range]'); if (f) { f.value = n; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); return true; } const b = [...document.querySelectorAll('#mut button')].find(x => x.offsetParent && x.textContent.trim() === String(n)); if (b) { b.click(); return true; } return false; }, step.slice(1));
        assert.ok(ok, 'number of bases can be set'); return;
      }
      if (step[0] === '=') return page.locator('#mut button').filter({ hasText: new RegExp(`^${step[1]}$`) }).first().click();
      if (step.startsWith('Triplet')) { for (let n = 0; n < 24 && !(await page.locator(`button[aria-label^="${step},"]`).count()); n++) await page.getByRole('button', { name: /^Show (later|earlier) triplets$/ }).nth(n < 5 ? 1 : 0).click(); return page.locator(`button[aria-label^="${step},"]`).first().click(); }
      const named = page.getByRole('button', { name: step, exact: true }); if (await named.count()) return named.first().click();
      await page.locator('button:visible').filter({ hasText: new RegExp(`^\\s*${step.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`) }).first().click();
    };
    for (const area of ['core', 'more', 'apply']) {
      // Core is the Guided mode; Investigate further and Apply are the two sets in Practice (see /assets/sim-modes.js).
      await page.locator(`button[data-sim-mode="${area === 'core' ? 'guided' : 'practice'}"]`).click();
      if (area !== 'core') await id('areas').locator(`[data-area="${area}"]`).click();
      const total = Number((await id('task').locator('.stepnum').textContent()).match(/of (\d+)/)[1]);
      for (let n = 1; n <= total; n++) {
        const where = `${path} ${area} task ${n}`;
        if (await id('w').count()) assert.equal(await id('ansb').count(), 0, `${where}: a written task has marking points instead`);
        else {
          assert.equal(await id('ansb').isHidden(), true, `${where}: Show answer is not there at first`);
          await page.clock.fastForward(15000); assert.equal(await id('ansb').isHidden(), true, `${where}: waiting without a hint does not bring it`);
          await id('hintb').click(); await page.clock.fastForward(9000);
          assert.equal(await id('ansb').isHidden(), true, `${where}: not there after 9 seconds`);
          await page.clock.fastForward(1200); assert.equal(await id('ansb').isVisible(), true, `${where}: there after 10 seconds`);
          const [h, a] = [await id('hintb').boundingBox(), await id('ansb').boundingBox()];
          assert.ok(a.y > h.y && a.width > h.width * 1.8, `${where}: on its own line, at full width`);
          const pick = id('task').locator('input[type=radio]').nth(1), has = await pick.count(); if (has) await pick.check();
          await id('ansb').click(); shown++;
          const text = await id('ans').innerText(); assert.ok(text.length > 40 && !/undefined/.test(text), `${where}: an answer is shown`);
          assert.equal(await page.evaluate(k => document.activeElement.id === k, `${px}-ans`), true, `${where}: focus moves to the answer`);
          if (has) assert.equal(await pick.isChecked(), true, `${where}: the response is kept`);
          assert.equal(await id('fb').count(), 0, `${where}: showing the answer does not mark the task`);
          const steps = PRESS[px][area]?.[n];
          assert.equal(!!steps, !has, `${where}: this test knows how to do every task in the model`);
          if (has) await id('task').locator('input[value="0"]').check();
          else for (const s of steps) { if (!/^[#=T]|^tsg|^onc/.test(s) && px !== 'mu') assert.ok(text.toLowerCase().includes(s.replace('↺ ', '').replace(/ (oestrogen )?concentration$/, '').toLowerCase()) || /After|through|High/.test(text), `${where}: the answer mentions ${s}`); await press(s); await run(6000); }
          await id('check').click(); await run(200);
          assert.match(await id('fb').innerText(), /^Correct\./, `${where}: the shown answer is correct`); followed++;
          assert.equal(await id('ansb').count(), 0, `${where}: gone once the task is correct`);
        }
        if (n < total) await id('next').click();
      }
    }
    await page.close();
  }
  // Antibiotic simulations: a question with a hint, and (Human Biology) one without, which offers it after a wrong answer.
  for (const [path, key, state, qid] of [['/alevel/antimicrobial-agar/', 'nj-rp6-v1', { area: 'core', n: 3 }, 'c4'], ['/human-biology/bacteria-antibiotics/', 'nj-hb-micro-v1', { area: 'core', n: 19 }, 'c20']]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); page.on('pageerror', e => errors.push(`${path}: ${e.message}`));
    const ids = Array.from({ length: state.n }, (_, i) => 'c' + (i + 1));
    await page.addInitScript(([k, ids]) => localStorage.setItem(k, JSON.stringify({ st: { area: 'core', adv: Object.fromEntries(ids.map(i => [i, true])), res: Object.fromEntries(ids.map(i => [i, 'ind'])) }, runs: [], cid: 0 })), [key, ids]);
    await page.clock.install(); await page.goto(site.base + path); await page.clock.runFor(500);
    const b = page.locator(`#tasks .rt-ans[data-id="${qid}"]`);
    await page.locator(`#tasks .rt-row [data-act="hint"][data-id="${qid}"]`).click(); await page.clock.fastForward(9000);
    assert.equal(await b.isHidden(), true, `${path}: not there after 9 seconds`);
    await page.clock.fastForward(1200); assert.equal(await b.isVisible(), true, `${path}: there after 10 seconds`);
    await b.click(); const right = (await page.locator(`#ans-${qid} p b`).first().innerText()).trim(); shown++;
    await page.locator('#tasks label.opt').filter({ hasText: right }).locator('input').check();
    await page.locator('#tasks [data-act="check"]').click(); await page.clock.runFor(200);
    assert.match(await page.locator('#tasks .fb.good').first().innerText(), /Correct\./, `${path}: the shown answer is correct`);
    await page.close();
  }
  // Every question in both antibiotic simulations has a hint, and the shown answer is right when it is given. Questions that
  // use the student's own runs are checked for the hint only.
  for (const [path, key] of [['/alevel/antimicrobial-agar/', 'nj-rp6-v1'], ['/human-biology/bacteria-antibiotics/', 'nj-hb-micro-v1']]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); page.setDefaultTimeout(8000); page.on('pageerror', e => errors.push(`${path}: ${e.message}`));
    await page.addInitScript(k => { if (window.name.startsWith('seed:')) { localStorage.setItem(k, window.name.slice(5)); window.name = ''; } }, key);
    await page.clock.install(); await page.goto(site.base + path); await page.clock.runFor(300);
    const list = await page.evaluate(() => window.__rp6.SECTIONS.flatMap((s, sec) => s.tasks.map((t, n) => ({ id: t.id, type: t.type, sec, area: s.area, own: !!t.m, before: s.tasks.slice(0, n).map(x => x.id), hint: t.hint || (t.v && t.v[0].hint) || '' }))).filter(t => !['info', 'run'].includes(t.type)));
    for (const q of list) {
      const where = `${path} ${q.id}`; assert.ok(q.hint.length > 20, `${where}: there is a hint`);
      if (q.area === 'core' || q.own || !['mcq', 'multi', 'num'].includes(q.type)) continue;
      const st = { area: q.area, sec: q.sec, adv: Object.fromEntries(q.before.map(i => [i, true])), res: Object.fromEntries(q.before.map(i => [i, 'ind'])) };
      await page.evaluate(v => { window.name = 'seed:' + v; }, JSON.stringify({ st, runs: [], cid: 0 })); await page.goto(site.base + path); await page.clock.runFor(300);
      const task = page.locator(`#task-${q.id}`), act = a => task.locator(`.rt-row [data-act="${a}"]`);
      assert.equal(await act('ans').isHidden(), true, `${where}: Show answer is not there at first`);
      await act('hint').click(); await page.clock.fastForward(10500); await act('ans').click(); shown++;
      const right = await page.evaluate(id => { const t = window.__rp6.find(id); return t.type === 'num' ? String((t.v ? t.v[0] : t).ans(null)) : (t.v ? t.v[0].opts : t.opts).flatMap((o, i) => o.ok ? [i] : []); }, q.id);
      if (q.type === 'num') { const text = (await page.locator(`#ans-${q.id}`).innerText()).replace(/(\d)[\s,](?=\d{3}\b)/g, '$1'), [m, e] = Number(right).toExponential().split('e+'); assert.ok(text.includes(right) || text.includes(`${m} × 10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[e]}`), `${where}: the answer gives ${right}`); await task.locator(`#in-${q.id}`).fill(right); }
      else for (const i of right) await task.locator(`input[value="${i}"]`).first().check();
      await task.locator(`[data-act="${q.type === 'mcq' ? 'check' : q.type}"]`).click(); await page.clock.runFor(200);
      assert.equal(await task.locator('.fb.good').count(), 1, `${where}: the shown answer is correct`); followed++;
    }
    await page.close();
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log(`PASS: Show answer follows Hint by 10 seconds and is right (${shown} answers shown, ${followed} followed and checked).`);
} finally { await browser.close(); site.server?.close?.(); }
