// Checks the shared Independent Practice component and the pages that use it.
//  1. Data: every problem set gives sensible numbers, the antimicrobial
//     answers are recalculated here from the plate values, and every mark
//     point is complete, with no unfilled {placeholder}.
//  2. Browser: start panel, default and chosen problem sets, values in the
//     tables and figure, questions opening in order, tick-box marking points,
//     Reject, Accept and Ignore opening their meanings without ticking a point,
//     model answers, saved progress, next steps, print layout,
//     accessibility and no overflow at 320 px.
//  3. The same flow on the pages whose questions and marking are held in index.html.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const PAGES = ['antimicrobial-evidence', 'co-transport', 'lung-function', 'recombinant-dna', 'gene-control', 'plant-transport-evidence',
  'haemoglobin-evidence', 'lipid-evidence', 'probe-screening',
  'stem-cell-evidence', 'fingerprint-evidence', 'heart-dissection-evidence',
  'adh-evidence', 'glucose-evidence', 'auxin-evidence',
  'muscle-fibre-evidence', 'neural-evidence', 'receptor-evidence',
  'population-evidence', 'transect-evidence',
  'fractionation-evidence', 'hiv-evidence', 'immunity-evidence',
  'enzyme-rate-evidence', 'polymer-evidence', 'replication-evidence'].map(name => ({
  path: `/alevel/independent-practice/${name}/`, dir: `public/alevel/independent-practice/${name}/`
}));
const HELD_IN_PAGE = ['diversity-evidence',
  'gene-expression-evidence',
  'nutrient-cycles',
  'productivity-evidence'].map(name => ({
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
// Owner rule, 24 December 2026: no graph drawing in Independent Practice, and nothing that needs a printed copy.
for (const page of [...PAGES, ...HELD_IN_PAGE]) {
  const html = await readFile(page.dir + 'index.html', 'utf8'), asked = html.replace(/<details[\s\S]*?<\/details>/g, '').replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
  assert.doesNotMatch(await readFile(page.dir + 'marking.js', 'utf8'), /graph paper/i, `${page.path}: no graph paper needed`);
  assert.doesNotMatch(asked, /\b(plot|draw|sketch)\b[^.]*\b(graph|curves?|axes)\b|\bprint(ed)? (out|copy|sheet)\b/i, `${page.path}: nothing to plot or print`);
}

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
      assert.ok(q.model && q.model.length, `${cfg.id} Q${q.n}: every question has a model answer`);
      const wording = [...q.model];
      for (const p of q.parts) {
        assert.ok(p.points.length >= p.marks, `${cfg.id} Q${p.id}: enough points for the marks`);
        if (p.points.length > p.marks) assert.ok(p.any, `${cfg.id} Q${p.id}: says how many points count`);
        for (const raw of p.points) {
          const pt = typeof raw === 'string' ? { short: raw } : raw;
          assert.ok(!/\s\/\s/.test(pt.short), `${cfg.id} Q${p.id}: "or", not "/", between alternatives`);
          assert.ok(pt.short.length <= 130, `${cfg.id} Q${p.id}: a short phrase ("${pt.short}")`);
          wording.push(pt.short, pt.small || '');
        }
        if (p.note) wording.push(p.note);
        if (p.learn) assert.match(p.learn.href, /^\/alevel\/#/);
      }
      for (const line of wording) {
        const filled = fill(line, values);
        assert.ok(!/\{\w+\}/.test(filled), `${cfg.id} ${set} Q${q.n}: unfilled value in "${filled}"`);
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
      assert.notEqual(values.diamP, values.areaP);
    }
    if (set === 'A') {
      // Without JavaScript the page shows set A and a plain review: keep it in step with marking.js.
      for (const m of html.matchAll(/data-ip-v="(\w+)">([^<]*)</g)) assert.equal(m[2], values[m[1]], `${cfg.id} page value ${m[1]}`);
      const review = plain(html);
      for (const q of cfg.questions) for (const p of q.parts) if (p.ask) assert.ok(review.includes(p.ask), `${cfg.id}: no-JavaScript review explains how to read Q${p.id}`);
      for (const q of cfg.questions) for (const p of q.parts) for (const pt of p.points) { const short = fill(pt.short || pt, values).replace(/__/g, ''); assert.ok(review.includes(short), `${cfg.id}: no-JavaScript review has "${short}"`); }
    }
    if (cfg.id === 'alevel/gene-control') {
      const n = k => Number(values[k]), close = (a, b) => Math.abs(a - b) < 1e-9;
      assert.ok(close((n('m1') - n('m0')) / n('m0') * 100, n('inc')), `${set}: a whole-number percentage increase`);
      assert.ok(close((n('r0') - n('r1')) / n('r0') * 100, n('dec')), `${set}: a whole-number percentage decrease`);
      assert.ok(n('mT') < n('m1') / 3 && n('mT') > n('m0'), `${set}: drug T blocks most, not all, of the effect of oestrogen`);
      assert.notEqual(values.wrongInc, values.inc); assert.notEqual(values.wrongDec, values.dec);
    }
    if (cfg.id === 'alevel/plant-transport-evidence') {
      const n = k => Number(values[k]), sf3 = x => Number(x.toPrecision(3));
      assert.equal(n('vStill'), sf3(3.142 * 0.25 * n('dStill')));
      assert.equal(n('vFan'), sf3(3.142 * 0.25 * n('dFan')));
      assert.equal(n('rate'), sf3(3.142 * 0.25 * n('dFan') / 5));
      // Rounding the volume first must give the same rate, so either route gets the mark.
      assert.equal(sf3(n('vFan') / 5), n('rate'), `${set}: rate is the same from the rounded volume`);
      assert.ok(n('dFan') > n('dStill'));
      // An evaluation needs a point from each side for full marks.
      const q6 = cfg.questions[5].parts[0];
      assert.deepEqual(JSON.parse(JSON.stringify(q6.needs.point)), [[0, 1], [2, 3]]);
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
      assert.notEqual(values.wrongInc, values.inc);
      assert.notEqual(values.wrongDec, values.dec);
      // With 3000 adults a test would find a significant difference even where mean ± 2 SD overlaps,
      // so the page gives no standard deviations for a learner to reach the wrong conclusion from.
      assert.ok(!/standard deviation/i.test(html + JSON.stringify(cfg.questions)), 'lungs Q5: no standard deviations with so large a sample');
    }
    if (cfg.id === 'alevel/haemoglobin-evidence') {
      const n = k => Number(values[k]), fall = (s, p) => n(s + p) - n(s + '3');
      assert.equal(n('cVol'), fall('c', 10) * 2); assert.equal(n('dVol'), fall('d', 10) * 2);
      assert.equal(n('cFallLow'), fall('c', 5)); assert.equal(n('dFallLow'), fall('d', 5));
      assert.equal(n('perMin'), n('cVol') * 5);
      assert.equal(n('flow'), Number((n('perMin') / n('dVol')).toPrecision(2)));
      assert.notEqual(values.flow, values.flow3);
      // The data must support the answers: D has the higher affinity throughout, but always releases less.
      assert.ok([10, 5, 3].every(p => n('d' + p) > n('c' + p)) && fall('c', 10) > fall('d', 10) && fall('c', 5) > fall('d', 5), `${set}: D loads more and releases less`);
      assert.ok([1, 2, 3].every(i => n('w' + i) - n('b' + i) === n('gap')), `${set}: the same gradient at each position`);
    }
    if (cfg.id === 'alevel/lipid-evidence') {
      const n = k => Number(values[k]);
      assert.ok(Math.abs((n('small') - n('large')) / n('large') * 100 - n('inc')) < 1e-9, `${set}: a whole-number percentage increase`);
      assert.equal(n('dec'), 100 - n('zOut'));
      assert.ok(n('zIn') > 100 && n('zOut') < 50, `${set}: with Z, label builds up inside the cells and less is released`);
      assert.notEqual(values.dec, values.zOut); assert.notEqual(values.inc, values.wrongInc);
    }
    if (cfg.id === 'alevel/probe-screening') {
      const n = k => Number(values[k]), pair = { A: 'T', T: 'A', C: 'G', G: 'C' };
      assert.equal(values.probe, [...values.target].map(b => pair[b]).join('')); assert.equal(values.probeRev, [...values.probe].reverse().join(''));
      assert.ok(new Set([values.target, values.probe, values.probeRev]).size === 3, `${set}: the two directions can be told apart`);
      assert.ok(n('rPos') > 2 && n('rX') > 2 && n('rNeg') < 2 && n('rY') < 2, `${set}: readings fit the 2.0 unit threshold`);
      assert.equal(n('tp') + n('fn') + n('fp') + n('tn'), n('total'));
      assert.ok(Math.abs(n('fn') / (n('tp') + n('fn')) * 100 - n('missed')) < 1e-9 && Math.abs(n('tp') / (n('tp') + n('fp')) * 100 - n('right')) < 1e-9, `${set}: whole-number percentages`);
      assert.equal(n('right') + n('wrongCalls'), 100);
      assert.notEqual(values.missed, values.wrongMissed); assert.notEqual(values.right, values.wrongRight);
    }
    if (cfg.id === 'alevel/stem-cell-evidence') {
      const n = k => Number(values[k]);
      assert.equal(n('aPct'), n('aN') * 100 / n('aAll')); assert.equal(n('bPct'), n('bN') * 100 / n('bAll'));
      assert.ok(n('aPct') > n('bPct') && n('bN') > n('aN') && n('bAll') > n('aAll'), `${set}: B has more cells with N, but A has the higher percentage`);
      const meaning = { totipotent: /placenta$/, pluripotent: /not the cells of the placenta$/, multipotent: /^Several/, unipotent: /^Heart muscle cells only$/ };
      const types = ['P', 'Q', 'R', 'S'].map(k => values['type' + k]); assert.equal(new Set(types).size, 4);
      types.forEach((t, i) => assert.match(values['forms' + 'PQRS'[i]], meaning[t]));
    }
    if (cfg.id === 'alevel/fingerprint-evidence') {
      const list = k => values[k].split(', '), two = k => { const a = list(k); return a.length === 1 ? [a[0], a[0]] : a; };
      const sizes = (site, locus) => new Set([1, 2, 3].flatMap(i => list(site + i + locus))).size;
      assert.ok(['p', 'q', 'r'].every(l => sizes('f', l) === 2 && sizes('w', l) === 3), `${set}: Wood has three lengths at each locus and Fen has two`);
      assert.equal(list('f3p').length, 1);
      const copies = [1, 2, 3].flatMap(i => two('f' + i + 'p')).filter(x => x === values.ask).length;
      assert.equal(values.copies, String(copies)); assert.equal(values.freq, (copies / 6).toFixed(2)); assert.notEqual(Number(values.freq), Number(values.wrongFreq));
      for (const l of ['p', 'q', 'r']) {
        assert.ok(list('f1' + l).includes(values[l + 'Egg']) && !list('f1' + l).includes(values[l + 'High']), `${set}: only the pollen can supply the high length at ${l}`);
        assert.ok(list('w1' + l).includes(values[l + 'High']) && list('w2' + l).includes(values[l + 'High']), `${set}: both Wood plants fit at ${l}`);
      }
      const lane = [0, 1, 2, 3].map(i => [Number(values['len' + i]), Number(values['dist' + i])]);
      const between = lane.findIndex(([, d]) => d < Number(values.moved));
      assert.deepEqual([values.below, values.above], [String(lane[between - 1][0]), String(lane[between][0])]);
    }
    if (cfg.id === 'alevel/heart-dissection-evidence') {
      const n = k => Number(values[k]), mean = s => (n(s + 1) + n(s + 2) + n(s + 3)) / 3;
      assert.ok(n('at1') > n('ve1') && n('ao1') > n('ve1'), `${set}: filling at time 1`);
      assert.ok(n('ve2') > n('at2') && n('ao2') > n('ve2'), `${set}: both valves closed at time 2`);
      assert.ok(n('ve3') > n('ao3') && n('ve3') > n('at3'), `${set}: ejection at time 3`);
      assert.equal(n('lMean'), mean('l')); assert.equal(n('rMean'), mean('r')); assert.equal(n('ratio'), mean('l') / mean('r'));
    }
    if (cfg.id === 'alevel/adh-evidence') {
      const n = k => Number(values[k].replace('−', '-'));
      for (const k of ['A', 'B', 'C']) assert.equal(n('gap' + k), -100 - n('out' + k));
      assert.equal(n('pct'), Math.round((n('rateB') - n('rateC')) / n('rateB') * 100)); assert.equal(n('drop').toFixed(1), (n('rateB') - n('rateC')).toFixed(1));
      // Rate rises with channel proteins at one gradient, and with the gradient at one number of channel proteins.
      assert.equal(n('gapA'), n('gapB')); assert.ok(Math.abs(n('rateB') / n('rateA') - n('chB') / n('chA')) < 1e-9, `${set}: A and B`);
      assert.equal(n('chB'), n('chC')); assert.ok(Math.abs(n('rateB') / n('rateC') - n('gapB') / n('gapC')) < 1e-9, `${set}: B and C`);
      assert.ok(n('chZ') > n('chA') && n('chZ') < n('chB'), `${set}: Z has a small response`);
      assert.notEqual(values.pct, values.wrongPct);
    }
    if (cfg.id === 'alevel/glucose-evidence') {
      const n = k => Number(values[k]);
      for (const g of ['c', 'y']) assert.equal(values[g + 'Pct'], ((n(g + '30') - n(g + '120')) / n(g + '30') * 100).toFixed(1));
      assert.equal(n('c0'), n('y0')); assert.ok(n('cPct') > n('yPct'), `${set}: glucose falls less in group Y`);
      assert.ok(n('t2') > 3 * n('t3') && n('t4') > 3 * n('t3') && n('t3') > n('t1'), `${set}: Z acts before cAMP`);
      const step = n('abs0') - n('abs2');
      for (const c of [2, 4, 6]) assert.ok(Math.abs(n('abs' + c) - n('abs' + (c + 2)) - step) < 1e-9 && step > 0, `${set}: absorbance falls in a straight line`);
      assert.equal(n('urine'), n('dilute') * (n('water') + 1)); assert.ok(n('dilute') < 8, `${set}: inside the calibration range`);
    }
    if (cfg.id === 'alevel/auxin-evidence') {
      const n = k => Number(values[k]), all = k => [0, 1, 2, 3, 4].map(i => n(k + i));
      assert.ok(all('root').every((x, i, a) => !i || x < a[i - 1]), `${set}: IAA inhibits roots`);
      const sh = all('shoot'); assert.ok(sh[1] > sh[0] && sh[2] > sh[1] && sh[3] < sh[2] && sh[4] < sh[0], `${set}: shoots peak at 0.04`);
      assert.ok(Math.abs((n('root0') - n('root2')) / n('root0') * 100 - n('pct')) < 1e-9, `${set}: whole-number percentage`);
      assert.equal(n('pct') + n('wrongPct'), 100); assert.notEqual(values.pct, values.wrongPct);
    }
    if (cfg.id === 'alevel/muscle-fibre-evidence') {
      const n = k => Number(values[k]);
      for (const f of ['p', 'q']) assert.ok(Math.abs((n(f + '0') - n(f + '60')) / n(f + '0') * 100 - n(f + 'Pct')) < 1e-9, `${set}: a whole-number percentage decrease`);
      assert.ok(n('pPct') < n('qPct') && n('pMito') > n('qMito') && n('p0') < n('q0'), `${set}: P fits a slow fibre and Q a fast fibre`);
      assert.equal(n('pcr') + n('pcrDrop'), 100); assert.equal(n('atp') + n('atpDrop'), 100); assert.notEqual(values.pcr, values.pcrDrop);
      assert.ok(n('atpDrop') < 6 && n('pcrDrop') > 50, `${set}: ATP stays almost constant while phosphocreatine falls`);
    }
    if (cfg.id === 'alevel/neural-evidence') {
      const n = k => Number(values[k].replace('−', '-'));
      assert.equal(n('one') + 70, n('change')); assert.equal(n('two') + 70, 2 * n('change'));
      assert.ok(n('two') < -55 && -70 + 3 * n('change') >= -55, `${set}: two stimuli stay below threshold and three reach it`);
    }
    if (cfg.id === 'alevel/fractionation-evidence') {
      const n = k => Number(values[k].replace(/\s/g, ''));
      assert.ok(n('o2') > 5 * n('o1') && n('o2') > 5 * n('o3'), `${set}: pellet 2 is clearly the mitochondrial one`);
      assert.equal(n('imageUm'), n('image') * 1000); assert.equal(n('real'), n('imageUm') / n('mag'));
      assert.equal(n('division'), 100 / n('eye')); assert.equal(n('length'), n('cell') * n('division'));
    }
    if (cfg.id === 'alevel/hiv-evidence') {
      const n = k => Number(values[k]);
      assert.ok(n('rna') > 90 && n('dna') < 40 && n('virus') < n('dna') && n('virus') > 0, `${set}: entry continues, viral DNA and new viruses fall`);
    }
    if (cfg.id === 'alevel/enzyme-rate-evidence') {
      const n = k => Number(values[k]);
      for (const i of [1, 2, 3]) assert.equal(values['r' + i], (1 / n('t' + i)).toPrecision(3), `${set}: 1 / time to three significant figures`);
      assert.ok(Math.abs(n('rate') - n('ty') / n('tx')) < 1e-9, `${set}: the gradient of the tangent`);
    }
    if (cfg.id === 'alevel/polymer-evidence') {
      const n = k => Number(values[k]);
      assert.equal(n('corr'), (100 - n('x15')) - (100 - n('b15')), `${set}: loss due to the enzymes`);
      assert.equal(n('per'), (100 - n('x5')) / 5);
      assert.ok(n('x5') > n('x10') && n('x10') > n('x15') && n('x5') - n('x10') < 100 - n('x5'), `${set}: the loss slows`);
      assert.equal(n('water') + 1, { Four: 4, Ten: 10, Six: 6 }[values.n], `${set}: one fewer water than monomers`);
    }
    if (cfg.id === 'alevel/replication-evidence') {
      const n = k => Number(values[k]), generations = { three: 3, four: 4, five: 5 }[values.gens];
      assert.equal(n('inter'), 200 / 2 ** generations, `${set}: two molecules keep an original strand`);
      assert.equal(n('inter') + n('heavy'), 100);
      assert.equal(n('g'), (100 - 2 * n('a')) / 2, `${set}: base pairing`);
    }
    if (cfg.id === 'alevel/immunity-evidence') {
      const n = k => Number(values[k]);
      assert.equal(n('times'), n('second') / n('first')); assert.ok(Number.isInteger(n('times')) && n('times') > 1, `${set}: a whole number of times`);
    }
    if (cfg.id === 'alevel/receptor-evidence') {
      const n = k => Number(values[k]);
      assert.ok(n('genLow') < n('thr') && n('genMed') > n('thr') && n('genHigh') > n('genMed'), `${set}: only low pressure stays below threshold`);
      assert.ok(n('apLow') === 0 && n('apMed') > 0 && n('apHigh') > n('apMed'), `${set}: higher pressure gives more frequent action potentials`);
      assert.equal(n('rise'), n('hr1') - n('hr0')); assert.ok(Math.abs(n('rise') / n('hr0') * 100 - n('pct')) < 1e-9, `${set}: a whole-number percentage increase`);
      assert.notEqual(values.pct, values.wrongPct);
    }
    if (cfg.id === 'alevel/population-evidence') {
      const n = k => Number(values[k].replace('−', '-')), near = (a, b) => Math.abs(a - b) < 1e-9;
      assert.equal(n('b0') + n('b1') + n('b2'), 50); assert.equal(n('a0') + n('a1') + n('a2'), 50);
      const freq = g => (2 * n(g + '0') + n(g + '1')) / 100, p = freq('a');
      assert.ok(near(freq('b'), n('p0')) && near(p, n('p5')) && near(1 - p, n('q5')), `${set}: allele frequencies match the genotypes`);
      assert.ok(near(2 * p * (1 - p), n('het')) && Math.round(100 * p * (1 - p)) === n('exp'), `${set}: expected heterozygous plants`);
      assert.ok(n('obs') === n('a1') && n('exp') - n('obs') >= 5, `${set}: observed and expected numbers clearly differ`);
      assert.ok(near(n('change1'), p - freq('b')) && Math.abs(n('change2')) <= 0.01 && n('change3') <= -0.1 && freq('b') + n('change3') > 0, `${set}: selection, little change, and drift`);
      assert.notEqual(values.wrongP, values.p0);
    }
    if (cfg.id === 'alevel/transect-evidence') {
      const n = k => Number(values[k].replace(/\s/g, '')), mean = k => [0, 1, 2, 3].reduce((t, i) => t + n(k + i), 0) / 4;
      for (const i of [1, 2, 3]) assert.ok(n('c' + i) > n('c' + (i - 1)) && n('f' + i) < n('f' + (i - 1)), `${set}: cover rises as the soil becomes less compacted`);
      assert.ok(Math.abs((n('c2') - n('c0')) / n('c0') * 100 - n('inc')) < 1e-9, `${set}: a whole-number percentage increase`);
      assert.ok(Math.abs(n('count') / (20 * 0.25) * n('field') - n('total')) < 1e-6 && n('total') === 4 * n('wrongTotal'), `${set}: estimate for the field`);
      assert.equal(mean('w'), n('meanW')); assert.equal(mean('o'), n('meanO'));
      const v = k => [0, 1, 2, 3].reduce((t, i) => t + (n(k + i) - mean(k)) ** 2, 0) / 3;
      assert.ok((mean('w') - mean('o')) / Math.sqrt((v('w') + v('o')) / 4) > 2.447, `${set}: a t-test agrees that the means differ`);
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
const pointsOf = p => [...p.points].map(pt => (typeof pt === 'string' ? { short: pt } : pt));

// Opens one question's marking points and ticks all of them (`all`) or none.
async function markQuestion(page, q, values, all) {
  const box = page.locator(`#q${q.n}`);
  await openScheme(box);
  const labels = box.locator('.model-points-check label');
  const shown = (await labels.locator(':scope > span').allTextContents()).map(t => t.trim());
  assert.deepEqual(shown, [...q.parts].flatMap(p => [...pointsOf(p)].map(pt => fill(pt.short, values).replace(/\*\*|__/g, ''))), `Q${q.n}: the points are shown as written`);
  assert.deepEqual(await box.locator('.model-points-group').allTextContents(), [...q.parts].map(p => `Q${p.id} · ${p.marks} mark${p.marks > 1 ? 's' : ''}${p.any ? ' · ' + p.any : ''}`));
  // The small lines and notes are shown as written, and every Reject, Accept or Ignore in them opens its meaning.
  const small = [...q.parts].flatMap(p => [...pointsOf(p).map(pt => pt.small), p.note]).filter(Boolean).map(t => fill(t, values));
  assert.deepEqual(await box.locator('.ip-small, .ip-part-note').allTextContents(), small, `Q${q.n}: the small lines are shown as written`);
  const words = small.flatMap(t => t.match(/\b(?:Accept|Reject|Ignore)\b/g) || []), terms = box.locator('.ip-term');
  assert.deepEqual(await terms.allTextContents(), words, `Q${q.n}: each mark-scheme word can be tapped`);
  if (words.length) {
    const word = terms.first(), meaning = page.locator('#' + await word.getAttribute('aria-controls'));
    const ticked = () => labels.locator('input:checked').count(), before = await ticked();
    assert.equal(await word.getAttribute('aria-expanded'), 'false'); assert.equal(await meaning.isVisible(), false);
    await word.click();
    assert.equal(await word.getAttribute('aria-expanded'), 'true');
    assert.match(await meaning.innerText(), new RegExp(`^${words[0]}: .+\\.$`));
    assert.equal(await ticked(), before, `Q${q.n}: opening a meaning does not tick a point`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `Q${q.n}: no overflow with a meaning open`);
    await word.press('Enter');
    assert.equal(await meaning.isVisible(), false, `Q${q.n}: the keyboard closes the meaning`);
  }
  if (all) for (const tick of await labels.locator('input').all()) await tick.check();
  assert.equal(await box.locator('.ip-summary strong').innerText(), q.parts.map(p => `Q${p.id}: ${all ? p.marks : 0}/${p.marks}`).join(', '));
  assert.equal(await box.locator('.ip-ask').count(), q.parts.filter(p => p.ask).length, `Q${q.n}: how to read the longer parts`);
  assert.equal(await box.locator('.model-answer li').count(), q.model.length, `Q${q.n}: model answer follows the points`);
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
      assert.equal(await page.locator('#plate-p').getAttribute('r'), String(Number(values.P) * 2), 'the figure is redrawn to scale');
      assert.equal(await page.locator('#plate-s-mm').textContent(), values.S + ' mm');
    }
    assert.equal(await page.locator('.ip-q:visible').count(), 1, 'only the first question is open');
    const stops = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.practice-card')].filter(c => c.querySelector('.ip-q'));
      return cards.length - 1 + (cards[0].querySelectorAll('.ip-q').length > 1 ? 1 : 0);
    });
    assert.equal(await page.locator('.ip-lock-note').count(), stops, 'each shut section says when it unlocks');
    for (const note of await page.locator('.ip-lock-note').all()) assert.match(await note.innerText(), /nlocks after you have marked Q\d+\.$/);
    assert.equal(await page.locator('.ip-lock-note svg.ip-padlock').count(), stops, 'with a padlock');

    const audit = async stage => {
      if (width !== 320) return;
      await page.addScriptTag({ content: axe.source });
      const bad = await page.evaluate(async () => (await window.axe.run(document.querySelector('#main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.filter(v => ['critical', 'serious'].includes(v.impact)).map(v => v.id + ': ' + v.nodes[0].html));
      assert.deepEqual(bad, [], `${def.path} ${stage}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `${def.path} overflow, ${stage}`);
    };
    await audit('start');

    // Print shows every question and no controls or marking points.
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.ip-q:visible').count(), qs.length, 'every question prints');
    assert.equal(await page.locator('.ip-review:visible, #main button:visible').count(), 0, 'no controls in print');
    await page.emulateMedia({ media: 'screen' });

    // The marking-colour reminder goes away when tapped, and stays away.
    const first = page.locator('#q1');
    await openScheme(first);
    const pen = first.getByRole('button', { name: 'Switch to a different colour for marking' });
    await pen.click(); assert.equal(await pen.count(), 0);
    assert.equal(await first.getByRole('button').filter({ hasText: /^(I got that|I didn't get that|Change)$/ }).count(), 0, 'points are tick boxes');
    await first.locator('.model-points-check input').first().check();
    if (await first.locator('.ip-term').count()) await first.locator('.ip-term').first().click();
    await audit('marking');
    await page.reload();
    assert.equal(await first.locator('.model-points-check input').first().isChecked(), true, 'ticks are kept after a reload');
    assert.equal(await pen.count(), 0);
    await page.evaluate(() => { localStorage.clear(); }); await page.reload();

    for (const [i, q] of qs.entries()) {
      await markQuestion(page, q, values, false);
      await page.locator(`#q${q.n}`).getByRole('button', { name: qs[i + 1] ? `Continue to Q${qs[i + 1].n}` : 'Finish', exact: true }).click();
      if (qs[i + 1]) assert.equal(await page.locator(`#q${qs[i + 1].n}`).isVisible(), true, 'the next question opens');
      if (i === 0) { await page.reload(); assert.equal(await page.locator('#q2').isVisible(), true, 'progress kept after a reload'); }
    }
    const end = page.locator('#ip-end'), total = qs.reduce((t, q) => t + q.parts.reduce((a, p) => a + p.marks, 0), 0);
    assert.match(await end.innerText(), new RegExp(`0/${total}[\\s\\S]*Go over these next`));
    for (const href of await end.locator('.ip-next a').evaluateAll(a => a.map(x => x.getAttribute('href')))) assert.match(href, /^\/alevel\/#/);
    await audit('end');
    // A tick after finishing updates the total straight away.
    await first.locator('.model-points-check input').first().check();
    assert.match(await end.innerText(), new RegExp(`1/${total}`));
    assert.deepEqual(errors, []);
    await context.close();
  }

  // ---------- 3. pages whose questions are held in index.html ----------
  const tidy = t => t.replace(/\s+/g, ' ').trim();
  for (const def of HELD_IN_PAGE) {
    const cfg = await loadConfig(def), context = await browser.newContext({ viewport: { width: 320, height: 900 }, reducedMotion: 'reduce' });
    // What the page holds, read without the shared component.
    const raw = await context.newPage(); await quiet(raw);
    await raw.route('**/assets/independent-practice.js', r => r.abort());
    await raw.goto(base + def.path);
    const held = await raw.locator('.ip-q').evaluateAll(all => all.map(sec => {
      const groups = [{ title: '', n: 0 }];
      for (const c of sec.querySelector('.model-points').children) c.matches('p') ? groups.push({ title: c.textContent.trim(), n: 0 }) : groups.at(-1).n += c.querySelectorAll('li').length;
      const used = groups.filter(g => g.n && g.title !== 'Creditworthy examples');
      return { id: sec.id, model: sec.querySelector('.model-answer').textContent, ticks: used.reduce((t, g) => t + g.n, 0),
        of: used.reduce((t, g) => t + (/any one/i.test(g.title) ? 1 : /any two/i.test(g.title) ? 2 : g.n), 0) };
    }));
    await raw.close();
    assert.deepEqual(held.map(q => q.id), held.map((_, i) => 'q' + (i + 1)), `${def.path} question order`);
    const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await quiet(page);
    await page.goto(base + def.path);
    const start = await page.locator('.ip-start').innerText();
    assert.match(start, /about \d+ to \d+ minutes/); assert.match(start, /Do now: write the title and date/); assert.ok(start.includes(cfg.title));
    assert.equal(await page.locator('.ip-legacy:visible, details.answer').count(), 0);
    assert.equal(await page.locator('.ip-q:visible').count(), 1, `${def.path} opens on Q1 only`);
    assert.ok(cfg.learn.length > 0, `${def.path} has a Learn link`);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.ip-q:visible').count(), held.length); assert.equal(await page.locator('#main button:visible').count(), 0);
    await page.emulateMedia({ media: 'screen' });
    let total = 0;
    for (const [i, q] of held.entries()) {
      const box = page.locator('#' + q.id); await openScheme(box);
      const ticks = box.locator('.model-points-check input');
      assert.equal(await ticks.count(), q.ticks, `${def.path} ${q.id}: every point can be ticked`);
      assert.equal(tidy(await box.locator('.model-answer').textContent()), tidy(q.model), `${def.path} ${q.id}: model answer unchanged`);
      assert.equal(await box.locator('.ip-summary strong').innerText(), `Q${i + 1}: 0/${q.of}`);
      if (i % 2 === 0) { for (const t of await ticks.all()) await t.check(); total += q.of; assert.equal(await box.locator('.ip-summary strong').innerText(), `Q${i + 1}: ${q.of}/${q.of}`); }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `${def.path} ${q.id} overflow`);
      if (i === 0) {
        await page.reload(); assert.equal(await box.locator('.model-points-check input:checked').count(), q.ticks, 'ticks kept after a reload');
        await page.addScriptTag({ content: axe.source });
        assert.deepEqual(await page.evaluate(async () => (await window.axe.run(document.querySelector('#main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(v => v.id + ': ' + v.nodes[0].html)), [], def.path);
      }
      await box.locator('.ip-block-end button').click();
    }
    const finish = await page.locator('#ip-end').innerText();
    assert.match(finish, new RegExp(`${total}/${held.reduce((t, q) => t + q.of, 0)}[\\s\\S]*Go over these next`));
    assert.deepEqual(errors, [], def.path);
    await context.close();
  }
  // Two pages follow the device's dark mode: the panel, tick boxes and model answers must stay readable.
  for (const def of [...HELD_IN_PAGE, ...PAGES].filter(d => /adh-evidence|heart-dissection/.test(d.path))) {
    const dark = await (await browser.newContext({ viewport: { width: 390, height: 900 }, colorScheme: 'dark', reducedMotion: 'reduce' })).newPage();
    await quiet(dark); await dark.goto(base + def.path);
    await openScheme(dark.locator('#q1')); await dark.locator('#q1 input').first().check();
    if (await dark.locator('#q1 .ip-term').count()) await dark.locator('#q1 .ip-term').first().click();
    await dark.addScriptTag({ content: axe.source });
    assert.deepEqual(await dark.evaluate(async () => (await window.axe.run(document.querySelector('#main'), { runOnly: ['color-contrast'] })).violations.flatMap(v => v.nodes.map(n => n.target[0]))), [], `${def.path} dark mode contrast`);
    await dark.context().close();
  }
  // Links from lessons into a section or a question open it straight away.
  for (const [path, ids] of [['glucose-evidence/#liver', ['q1', 'q2']], ['heart-dissection-evidence/#function', ['q1', 'q2']], ['haemoglobin-evidence/#fish-exchange', ['q1', 'q4']], ['stem-cell-evidence/#different-proteins', ['q1', 'q2']]]) {
    const linked = await (await browser.newContext()).newPage(); await quiet(linked);
    await linked.goto(base + '/alevel/independent-practice/' + path);
    assert.deepEqual(await linked.locator('.ip-q:visible').evaluateAll(a => a.map(x => x.id)), ids, path);
    await linked.context().close();
  }

  // Full marks, the default set, the switch, and the caps on marks.
  const cfg = await loadConfig(PAGES[0]), url = base + PAGES[0].path;
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await quiet(page);
  await page.goto(url);
  assert.equal(await page.locator('.ip-sets [aria-current]').innerText(), 'A', 'a first visit opens on set A');
  for (const q of cfg.questions) { await markQuestion(page, q, cfg.derive('A'), true); await page.locator(`#q${q.n} .ip-block-end button`).click(); }
  const end = page.locator('#ip-end');
  assert.match(await end.innerText(), /25\/25[\s\S]*You got every mark/);
  assert.equal(await end.getByRole('link', { name: cfg.next.practice.label }).getAttribute('href'), cfg.next.practice.href);
  assert.equal(await end.locator('a.ip-video').getAttribute('target'), '_blank');
  assert.match(await end.locator('a.ip-video').innerText(), /opens YouTube in a new tab/);
  assert.equal(await page.locator('#q2 .model-answer .frac').count(), 1, 'division is a stacked fraction');
  assert.equal(await page.locator('#q1 .model-points-check u').count() > 0, true, 'essential words are underlined');
  // "Any three, from both sides": a one-sided evaluation cannot get full marks, and extra ticks do not add marks.
  const q6 = page.locator('#q6 .model-points-check input');
  assert.equal(await page.locator('#q6 .ip-summary strong').innerText(), 'Q6: 3/3');
  await q6.nth(0).uncheck();
  assert.equal(await page.locator('#q6 .ip-summary strong').innerText(), 'Q6: 2/3');
  assert.match(await end.innerText(), /24\/25[\s\S]*Go over these next/);
  await q6.nth(0).check();

  // Xylem and phloem Q6: two points from one side only are capped at 2 of 3.
  {
    const plant = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })).newPage();
    await quiet(plant);
    await plant.goto(base + PAGES[5].path + '#tracers');
    await openScheme(plant.locator('#q6'));
    const t = plant.locator('#q6 .model-points-check input');
    await t.nth(0).check(); await t.nth(1).check();
    assert.equal(await plant.locator('#q6 .ip-summary strong').innerText(), 'Q6: 2/3');
    await t.nth(3).check();
    assert.equal(await plant.locator('#q6 .ip-summary strong').innerText(), 'Q6: 3/3');
    await t.nth(0).uncheck(); await t.nth(1).uncheck(); await t.nth(2).check();
    assert.equal(await plant.locator('#q6 .ip-summary strong').innerText(), 'Q6: 2/3');
    await plant.context().close();
  }

  await page.getByRole('link', { name: 'Problem set B', exact: true }).click();
  await page.locator('.ip-title-line', { hasText: 'problem set B' }).waitFor();
  assert.equal(await page.locator('#q1 .model-points-check').count(), 0, 'each set keeps its own progress');
  await page.goto(url);
  assert.equal(await page.locator('.ip-sets [aria-current]').innerText(), 'B', 'the chosen set is remembered');
  await page.goto(url + '?set=A');
  assert.equal(await end.count(), 1, 'set A progress kept');
  await end.getByRole('button', { name: 'Clear my marking and start again' }).click();
  await page.locator('#q1 .ip-primary').waitFor();
  assert.equal(await end.count(), 0);

  // Ticks saved before a page was edited: one for a point that has since been removed does not count.
  {
    const old = await (await browser.newContext()).newPage();
    await quiet(old);
    await old.goto(base + PAGES[2].path);
    await old.evaluate(() => localStorage.setItem('narajos-ip3:alevel/lung-function', JSON.stringify({ current: 'A', sets: { A: { started: '22/12/26', q: { 5: { open: true, pen: true, t: { 5: [true, false, false, false, true] } } } } } })));
    await old.reload();
    assert.equal(await old.locator('#q5 .ip-summary strong').innerText(), 'Q5: 1/3');
    await old.context().close();
  }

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
  console.log('Independent Practice passed: problem-set data, start panel, set switch, ordered questions, tick-box marking points with model answers, saved progress, next steps, print, no-JavaScript and 320px accessibility.');
} finally {
  await browser?.close();
  server.close();
}
