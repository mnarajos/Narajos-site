// Checks the shared Independent Practice component and the pages that use it.
//  1. Data: every problem set gives sensible numbers, the antimicrobial
//     answers are recalculated here from the plate values, and every mark
//     point is complete, with no unfilled {placeholder}.
//  2. Browser: start panel, default and chosen problem sets, values in the
//     tables and figure, questions opening in order, one-point marking,
//     answer-first calculations, saved progress, next steps, print layout,
//     accessibility and no overflow at 320 px.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const PAGES = ['antimicrobial-evidence', 'co-transport', 'lung-function', 'recombinant-dna'].map(name => ({
  path: `/alevel/independent-practice/${name}/`, dir: `public/alevel/independent-practice/${name}/`
}));
async function loadConfig(page) {
  const sandbox = { window: {} };
  vm.runInNewContext(await readFile(page.dir + 'marking.js', 'utf8'), sandbox);
  return sandbox.window.NARAJOS_IP;
}
const fill = (text, values) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in values ? values[k] : m));
const plain = html => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

// ---------- 1. data ----------
for (const page of PAGES) {
  const cfg = await loadConfig(page);
  const html = await readFile(page.dir + 'index.html', 'utf8');
  assert.ok(cfg && cfg.id && cfg.questions.length, `${page.dir}: config`);
  assert.deepEqual([...cfg.questions].map(q => q.n), [...cfg.questions].map((_, i) => i + 1), 'questions run in order');
  // The page shows the same parts and marks as the mark scheme.
  const shown = [...html.matchAll(/<h3>Q(\w+) <span class="ip-marks">\((\d) marks?\)/g)].map(m => `${m[1]}:${m[2]}`);
  assert.deepEqual(shown, [...cfg.questions].flatMap(q => [...q.parts].map(p => `${p.id}:${p.marks}`)), `${cfg.id}: parts and marks match the page`);
  for (const set of cfg.problemSets || [null]) {
    const values = cfg.derive ? cfg.derive(set) : {};
    for (const [k, v] of Object.entries(values)) {
      assert.equal(typeof v, 'string', `${cfg.id} ${set} ${k} is text`);
      assert.ok(!/NaN|Infinity|e[+-]/.test(v), `${cfg.id} ${set} ${k} = ${v}`);
    }
    for (const q of cfg.questions) {
      const wording = [...(q.model || [])];
      for (const p of q.parts) {
        const points = p.points || [];
        assert.ok(p.answer || p.pick || points.length >= p.marks, `${cfg.id} Q${p.id}: enough points for the marks`);
        if (p.pick) assert.ok(p.pick.credit.length >= p.marks, `${cfg.id} Q${p.id}: enough options`);
        for (const item of [p.answer, p.pick, ...points]) {
          if (!item) continue;
          assert.ok(!/[()]/.test(item.text), `${cfg.id} Q${p.id}: no brackets ("${item.text}")`);
          wording.push(item.text, ...(item.accept || []), ...(item.reject || []), ...(item.ignore || []), ...(item.credit || []));
        }
        if (p.learn) assert.match(p.learn.href, /^\/alevel\/#/);
      }
      for (const line of wording) {
        const filled = fill(line, values);
        assert.ok(filled.trim() && !/\{\w+\}/.test(filled), `${cfg.id} ${set} Q${q.n}: unfilled value in "${filled}"`);
      }
    }
    if (cfg.id === 'alevel/antimicrobial-evidence') {
      const n = k => Number(values[k]), sf3 = x => Number(x.toPrecision(3));
      const pen = [1, 2, 3, 4, 5].map(i => n('P' + i)), str = [1, 2, 3, 4, 5].map(i => n('S' + i));
      const mean = a => a.reduce((t, v) => t + v, 0) / a.length;
      const sd = a => Math.sqrt(a.reduce((t, v) => t + (v - mean(a)) ** 2, 0) / (a.length - 1));
      const area = d => 3.142 * (d / 2) ** 2;
      assert.ok(n('P') === pen[0] && n('S') === str[0] && n('S') > 6, `${set}: Table 1 is plate 1, and both zones are wider than the disc`);
      assert.equal(n('areaP'), sf3(area(pen[0]))); assert.equal(n('areaS'), sf3(area(str[0])));
      assert.equal(n('factor'), sf3(area(pen[0]) / area(str[0])));
      assert.equal(n('factor'), sf3(n('areaP') / n('areaS')), `${set}: rounded areas give the same factor`);
      assert.equal(n('meanP'), sf3(mean(pen))); assert.equal(n('meanS'), sf3(mean(str)));
      assert.equal(values.sdP, sd(pen).toFixed(1)); assert.equal(values.sdS, sd(str).toFixed(1));
      for (const [lo, hi, m, s] of [['loP', 'hiP', 'meanP', 'sdP'], ['loS', 'hiS', 'meanS', 'sdS']]) {
        assert.equal(values[lo], (n(m) - 2 * n(s)).toFixed(1)); assert.equal(values[hi], (n(m) + 2 * n(s)).toFixed(1));
      }
      assert.ok(n('hiS') > n('loP'), `${set}: the ranges overlap`);
      const t = (mean(pen) - mean(str)) / Math.sqrt(sd(pen) ** 2 / 5 + sd(str) ** 2 / 5);
      assert.ok(t < 2.306, `${set}: a t-test agrees that the difference is not significant`);
      assert.ok(str[1] > pen[1] && pen[3] === str[3] && [0, 2, 4].every(i => pen[i] > str[i]), `${set}: plates 2 and 4 fit the Q6 mark points`);
      for (const wrong of ['areaP1', 'diamP']) assert.notEqual(values[wrong], values.areaP);
    }
    if (set === 'A') {
      // Without JavaScript the page shows set A and a plain review: keep it in step with marking.js.
      for (const m of html.matchAll(/data-ip-v="(\w+)">([^<]*)</g)) assert.equal(m[2], values[m[1]], `${cfg.id} page value ${m[1]}`);
      const review = plain(html);
      for (const q of cfg.questions) for (const p of q.parts) for (const pt of p.points || []) assert.ok(review.includes(fill(pt.text, values).replace(/\?$/, '')), `${cfg.id}: no-JavaScript review has "${pt.text}"`);
    }
    if (cfg.id === 'alevel/lung-function') {
      // Recalculated here from the values the page shows.
      const n = k => Number(values[k]), sf3 = x => Number(x.toPrecision(3));
      assert.equal(n('pvr'), +(n('tv') * n('br')).toFixed(1));
      assert.equal(n('tvEx'), +(n('pvrEx') / n('brEx')).toFixed(1));
      const close = (a, b) => Math.abs(a - b) < 1e-9;
      assert.ok(close(n('pvrEx') / n('brEx'), n('tvEx')), `${set}: the tidal volume is exact`);
      assert.ok(close((n('pvrEx') - n('pvr')) / n('pvr') * 100, n('inc')), `${set}: a whole-number percentage increase`);
      assert.equal(n('dec'), sf3((n('hF') - n('pF')) / n('hF') * 100));
      assert.equal(n('pP'), sf3(n('pF') / n('pV') * 100)); assert.equal(n('qP'), sf3(n('qF') / n('qV') * 100)); assert.equal(n('hP'), sf3(n('hF') / n('hV') * 100));
      // The data must support the answer: Q has the low FVC and a near-normal percentage; P has a low percentage.
      assert.ok(n('qV') < 0.75 * n('hV') && Math.abs(n('qP') - n('hP')) < 3 && n('pP') < 50 && n('pV') > 0.9 * n('hV'), `${set}: P fits asthma and Q fits fibrosis`);
      for (const wrong of ['wrongInc', 'wrongInc2']) assert.notEqual(values[wrong], values.inc);
      assert.notEqual(values.wrongDec, values.dec);
    }
    if (cfg.id === 'alevel/recombinant-dna') {
      const n = k => Number(values[k]), total = n('start') * 2 ** n('cycles');
      const [mantissa, exponent] = total.toExponential(2).split('e+');
      const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹';
      assert.equal(values.total, `${mantissa} × 10${[...exponent].map(d => sup[d]).join('')}`);
      assert.equal(values.plain.replace(/\u202f/g, ''), String(total)); assert.equal(values.powVal.replace(/\u202f/g, ''), String(2 ** n('cycles')));
      assert.equal(n('colG') + n('colN'), n('colT')); assert.equal(n('pct'), +(n('colN') / n('colT') * 100).toFixed(1));
      assert.notEqual(values.wrongPct, values.pct);
    }
  }
  if (cfg.problemSets) assert.equal(new Set([...cfg.problemSets].map(s => JSON.stringify(cfg.derive(s)))).size, cfg.problemSets.length, `${cfg.id}: problem sets differ`);
}

// ---------- 2. browser ----------
const { server, base } = await servePublic();
let browser;
const quiet = page => page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, r => r.abort());
const openScheme = q => q.getByRole('button', { name: /^I've written my answers?$/ }).click();

// Marks one question. `right` chooses full marks; otherwise every step gets the lower choice.
async function markQuestion(page, q, values, right) {
  const box = page.locator(`#q${q.n}`), current = box.locator('.ip-point-current');
  await openScheme(box);
  for (const p of q.parts) {
    if (p.answer) {
      assert.equal(await current.locator('.ip-ask').innerText(), fill(p.answer.text, values));
      await current.getByRole('button', { name: right ? 'Yes' : 'No', exact: true }).click();
      if (right) continue;
    }
    if (p.pick) { await current.getByRole('button', { name: right ? `I got ${p.marks}` : 'I got none', exact: true }).click(); continue; }
    for (const [i, pt] of (p.points || []).entries()) {
      if (p.points.length > 1) assert.equal(await current.locator('.ip-point-count').innerText(), `Point ${i + 1} of ${p.points.length}`);
      assert.equal(await current.locator('.ip-point-text').innerText(), fill(pt.text, values));
      await current.getByRole('button', { name: right ? 'I got that' : "I didn't get that", exact: true }).click();
    }
  }
  assert.equal(await box.locator('.ip-summary strong').innerText(), q.parts.map(p => `Q${p.id}: ${right ? p.marks : 0}/${p.marks}`).join(', '));
  assert.equal(await box.locator('.model-answer').count(), q.model ? 1 : 0);
}

try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  for (const width of [1280, 320]) for (const def of PAGES) {
    const cfg = await loadConfig(def), qs = cfg.questions;
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await quiet(page);
    const set = cfg.problemSets ? 'C' : null, values = cfg.derive ? cfg.derive(set) : {};
    await page.goto(base + def.path + (set ? `?set=${set}` : ''));
    const startText = await page.locator('.ip-start').innerText();
    assert.match(startText, /You need:/);
    assert.match(startText, /Do now: write the title and date/);
    assert.match(await page.locator('.ip-title-line').innerText(), new RegExp(`^${cfg.title}${set ? ', problem set ' + set : ''} · \\d\\d/\\d\\d/\\d\\d$`));
    assert.equal(await page.locator('.ip-legacy:visible').count(), 0, 'no-JavaScript instructions hidden');
    assert.equal(await page.locator('details.answer').count(), 0, 'no-JavaScript reviews replaced');
    for (const cell of await page.locator('[data-ip-v]').all()) assert.equal(await cell.textContent(), values[await cell.getAttribute('data-ip-v')], 'the page shows the chosen set');
    if (cfg.id === 'alevel/antimicrobial-evidence') {
      assert.deepEqual(await page.locator('#q2 table tbody td').allTextContents(), [values.P, values.S, '0']);
      assert.equal(await page.locator('#plate-p').getAttribute('r'), String(Number(values.P) * 2), 'the figure is redrawn to scale');
      assert.equal(await page.locator('#plate-s-mm').textContent(), values.S + ' mm');
    }
    assert.equal(await page.locator('.ip-q:visible').count(), 1, 'only the first question is open');
    assert.equal(await page.locator('.ip-lock-note').count(), 1, 'one note says when the next question opens');

    const audit = async stage => {
      if (width !== 320) return;
      await page.addScriptTag({ content: axe.source });
      const bad = await page.evaluate(async () => (await window.axe.run(document.querySelector('#main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.filter(v => ['critical', 'serious'].includes(v.impact)).map(v => v.id + ': ' + v.nodes[0].html));
      assert.deepEqual(bad, [], `${def.path} ${stage}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `${def.path} overflow, ${stage}`);
    };
    await audit('start');

    // Print shows every question and no controls or mark scheme.
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.ip-q:visible').count(), qs.length, 'every question prints');
    assert.equal(await page.locator('.ip-review:visible, #main button:visible').count(), 0, 'no controls in print');
    await page.emulateMedia({ media: 'screen' });

    // The marking-colour reminder goes away when tapped, and stays away.
    const first = page.locator('#q1');
    await openScheme(first);
    const pen = first.getByRole('button', { name: 'Switch to a different colour for marking' });
    await pen.click(); assert.equal(await pen.count(), 0);
    await audit('marking');
    // A mark-scheme word opens its meaning.
    await first.locator('.ip-term').first().click();
    assert.equal(await first.locator('.ip-term-def:visible').count(), 1);
    await page.reload();
    assert.equal(await first.locator('.ip-point-current').count(), 1, 'the open mark scheme is kept after a reload');
    assert.equal(await pen.count(), 0);
    await page.evaluate(() => { localStorage.clear(); }); await page.reload();

    for (const [i, q] of qs.entries()) {
      await markQuestion(page, q, values, false);
      await audit(`Q${q.n} marked`);
      await page.locator(`#q${q.n}`).getByRole('button', { name: qs[i + 1] ? `Continue to Q${qs[i + 1].n}` : 'Finish', exact: true }).click();
      if (qs[i + 1]) assert.equal(await page.locator(`#q${qs[i + 1].n}`).isVisible(), true, 'the next question opens');
      if (i === 0) { await page.reload(); assert.equal(await page.locator('#q2').isVisible(), true, 'progress kept after a reload'); }
    }
    const end = page.locator('#ip-end');
    assert.match(await end.innerText(), /Go over these next/);
    for (const href of await end.locator('.ip-next a').evaluateAll(a => a.map(x => x.getAttribute('href')))) assert.match(href, /^\/alevel\/#/);
    await audit('end');
    // Tapping the other choice on a marked point changes it, with no separate Change control.
    await first.locator('.ip-point-done').first().getByRole('button', { name: 'I got that', exact: true }).click();
    assert.match(await first.locator('.ip-summary strong').innerText(), /^Q1a?: 1\//);
    assert.equal(await first.locator('.ip-point-done [aria-pressed="true"]').first().innerText(), 'I got that');
    assert.equal(await end.count(), 1, 'the total stays in view');
    assert.equal(await page.getByRole('button', { name: /^Change/ }).count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // Full marks, the default set, the switch, and partial credit.
  const cfg = await loadConfig(PAGES[0]), url = base + PAGES[0].path;
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await quiet(page);
  await page.goto(url);
  assert.equal(await page.locator('.ip-sets [aria-current]').innerText(), 'A', 'a first visit opens on set A');
  for (const q of cfg.questions) { await markQuestion(page, q, cfg.derive('A'), true); await page.locator(`#q${q.n} .ip-block-end button`).click(); }
  const end = page.locator('#ip-end');
  assert.match(await end.innerText(), /25\/25[\s\S]*You got every mark/);
  assert.equal(await end.getByRole('link', { name: cfg.next.practice.label }).getAttribute('href'), cfg.next.practice.href);
  // Changing a calculation's answer to No opens its method point; Yes closes it again.
  const q2a = page.locator('#q2 .ip-point-done').first();
  await q2a.getByRole('button', { name: 'No', exact: true }).click();
  assert.equal(await page.locator('#q2 .ip-point-current').count(), 1);
  assert.equal(await end.count(), 0, 'the end panel waits for the new point');
  await q2a.getByRole('button', { name: 'Yes', exact: true }).click();
  await page.locator('#q2 .ip-block-end button').click();
  assert.match(await end.innerText(), /25\/25/);
  assert.equal(await end.locator('a.ip-video').getAttribute('target'), '_blank');
  assert.match(await end.locator('a.ip-video').innerText(), /opens YouTube in a new tab/);

  await page.getByRole('link', { name: 'Problem set B', exact: true }).click();
  await page.locator('.ip-title-line', { hasText: 'problem set B' }).waitFor();
  assert.equal(await page.locator('#q1 .ip-point-done').count(), 0, 'each set keeps its own progress');
  await page.goto(url);
  assert.equal(await page.locator('.ip-sets [aria-current]').innerText(), 'B', 'the chosen set is remembered');
  const values = cfg.derive('B'), pick = async (n, names) => { await openScheme(page.locator(`#q${n}`)); for (const name of names) await page.locator(`#q${n} .ip-point-current`).getByRole('button', { name, exact: true }).click(); };
  const got = 'I got that', not = "I didn't get that";
  await pick(1, [got, not, got]);
  assert.equal(await page.locator('#q1 .ip-summary strong').innerText(), 'Q1a: 1/2, Q1b: 1/1');
  await page.locator('#q1 .ip-block-end button').click();
  await pick(2, ['No', got, 'No', got, 'Yes']); // a method mark, then error carried forward
  assert.equal(await page.locator('#q2 .ip-summary strong').innerText(), 'Q2a: 1/2, Q2b: 1/1, Q2c: 1/1');
  assert.match(await page.locator('#q2 .model-answer').innerText(), new RegExp(values.areaP + ' mm²'));
  assert.equal(await page.locator('#q2 .model-answer .frac').count(), 1, 'division is a stacked fraction');
  // A whole method carried forward is worth both marks; the lungs page uses this.
  {
    const lungs = await loadConfig(PAGES[2]), p2 = await (await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage();
    await quiet(p2); await p2.goto(base + PAGES[2].path);
    await markQuestion(p2, lungs.questions[0], lungs.derive('A'), true); await p2.locator('#q1 .ip-block-end button').click();
    await openScheme(p2.locator('#q2'));
    for (const name of ['No', 'Yes', 'No', "I didn't get that", 'I got that']) await p2.locator('#q2 .ip-point-current').getByRole('button', { name, exact: true }).click();
    assert.equal(await p2.locator('#q2 .ip-summary strong').innerText(), 'Q2a: 0/1, Q2b: 2/2, Q2c: 2/2');
    await p2.context().close();
  }
  for (const n of [2, 3, 4, 5]) {
    if (n > 2) await markQuestion(page, cfg.questions[n - 1], values, true);
    await page.locator(`#q${n} .ip-block-end button`).click();
  }
  await pick(6, [not, got, got, got]); // a one-sided evaluation cannot get full marks
  assert.equal(await page.locator('#q6 .ip-summary strong').innerText(), 'Q6: 2/3');
  await page.goto(url + '?set=A');
  assert.equal(await end.count(), 1, 'set A progress kept');
  await end.getByRole('button', { name: 'Clear my marking and start again' }).click();
  await page.locator('#q1 .ip-primary').waitFor();
  assert.equal(await end.count(), 0);

  // A link straight to a section opens its first question, not the ones after it.
  const direct = await (await browser.newContext()).newPage();
  await quiet(direct);
  await direct.goto(base + PAGES[1].path + '#kidney');
  assert.deepEqual(await direct.locator('.ip-q:visible').evaluateAll(a => a.map(x => x.id)), ['q1', 'q3']);

  // Without JavaScript every question and review is available, on set A.
  const still = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  for (const def of PAGES) {
    await still.goto(base + def.path);
    assert.equal(await still.locator('.ip-q:visible').count(), (await loadConfig(def)).questions.length);
    assert.ok(await still.locator('details.answer').count() >= 3);
  }
  console.log('Independent Practice passed: problem-set data, start panel, set switch, ordered questions, one-point and answer-first marking, saved progress, next steps, print, no-JavaScript and 320px accessibility.');
} finally {
  await browser?.close();
  server.close();
}
