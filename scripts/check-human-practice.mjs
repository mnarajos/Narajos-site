// Human Biology Independent Practice: recalculates every problem set, then checks
// the page, its answer-line layout and its separate mark scheme in a browser.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const pages = {
  'asthma-copd': (set, v, n, sf3, html) => {
  const readings = [1, 2, 3, 4, 5].map(i => n('pf' + i));
  assert.equal(n('mean'), readings.reduce((a, b) => a + b, 0) / 5);
  assert.equal(n('pct'), sf3(readings[2] / n('best') * 100));
  assert.equal(n('line'), n('best') * 0.8);
  assert.deepEqual(readings.map(x => x < n('line')), [false, false, true, true, false], `${set}: only Wednesday and Thursday are below 80%`);
  assert.equal(n('dP'), sf3(n('dF') / n('dV') * 100));
  assert.equal(n('dec'), sf3((n('eF') - n('dF')) / n('eF') * 100));
  assert.ok(n('dP') < 60 && n('eP') >= 75, `${set}: the man's result is clearly low`);
  assert.ok(n('t2') > n('t1'));
  },
  'cells-microscopy': (set, v, n) => {
    const num = k => Number(v[k].replace(/\s/g, ''));
    assert.equal(num('tot'), num('ob') * 10);
    assert.equal(num('um'), num('img') * 1000);
    assert.equal(num('act'), num('um') / num('mag'));
    assert.ok(num('act') >= 10 && num('act') <= 15, `${set}: a sensible width for a white blood cell`);
    for (const i of [1, 2, 3]) {
      const row = [1, 2, 3].map(j => n(`r${i}${j}`));
      assert.equal(row.reduce((a, b) => a + b), 100, `${set}: row ${i} adds up to 100%`);
      assert.equal(row.indexOf(Math.max(...row)), i - 1, `${set}: rough ER, then Golgi, then vesicles`);
    }
  },
  'treating-disease': (set, v, n) => {
    assert.equal(n('rad') * 2, n('d')); assert.equal(n('area'), Math.round(3.14 * n('rad') ** 2));
    assert.equal(n('wrong'), Math.round(3.14 * n('d') ** 2));
    assert.equal(n('add'), n('m') * 3); assert.equal(n('y'), n('m') * 3 + n('c'));
  },
  'immune-response': (set, v, n) => {
    assert.equal(n('times'), n('b1') / n('a1')); assert.ok(n('a2') < n('a1') && n('b2') < n('b1') && n('b2') > n('a1'));
    assert.equal(n('fall'), n('c0') - n('c1')); assert.ok(Math.abs(n('pc') - n('fall') / n('c0') * 100) < 1e-9); assert.ok(n('v1') < n('v0'));
  },
  'diagnosis-monitoring': (set, v, n) => {
    assert.ok(Math.abs(n('h2') - n('ht') ** 2) < 1e-9); assert.ok(Math.abs(n('bmi') - n('mass') / n('h2')) < 1e-6);
    assert.ok(n('ox') < 95 && n('pulse') > 100 && n('temp') > 37.2, `${set}: outside the normal ranges`);
    assert.equal(n('tp') + n('fp') + n('fn') + n('tn'), 1000); assert.equal(n('cond'), n('tp') + n('fn'));
    assert.ok(Math.abs(n('pc') - n('tp') / n('cond') * 100) < 1e-9);
    const sorted = [0, 1, 2, 3, 4, 5, 6].map(i => n('b' + i)).sort((a, b) => a - b);
    assert.equal(v.order, sorted.join(', ')); assert.equal(n('med'), sorted[3]); assert.equal(n('big'), sorted[6]);
  },
  'using-evidence': (set, v, n) => {
    const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${set}: ${a} is ${b}`);
    near(n('pc'), n('n') / n('t') * 100); near(n('sr'), n('sc') / n('sn') * 100); near(n('ar'), n('ac') / n('an') * 100);
    assert.ok(n('ac') > n('sc') && n('ar') < n('sr'), `${set}: more cases but a lower percentage in the active group`);
    assert.equal(n('sum'), n('s0') + n('s1') + n('s2') + n('s3')); assert.equal(n('mean'), n('sum') / 4); near(n('wrong'), n('sum') / 5);
  },
  'organs-systems': (set, v, n, sf3, html) => {
    const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${set}: ${a} is ${b}`);
    assert.equal((html.match(/l5 -56 l5 64/g) || []).length, 6, 'the ECG shows six beats');
    near(n('hr'), 6 / n('sec') * 60);
    near(n('pv'), n('tv') * n('br')); near(n('pv2'), n('tv2') * n('br2')); near(n('times'), n('pv2') / n('pv'));
  },
  'hormones-nerves-reproduction': (set, v, n) => {
    const mv = k => Number(v[k].replace('−', '-')), row = (k, count) => Array.from({ length: count }, (_, i) => n(k + i));
    assert.equal(Math.max(...row('p', 4)), n('p1'), `${set}: healthy person highest at 30 minutes`);
    assert.ok(Math.abs(n('p3') - n('p0')) < 0.3 && n('q3') > n('q0') + 3, `${set}: only the healthy person is back near the start`);
    assert.ok(Math.abs(n('q2') - n('q0') - n('rise')) < 1e-9 && Math.abs(n('rise') / n('q0') * 100 - n('pc')) < 1e-9);
    assert.equal(mv('change'), mv('m2') - mv('m0'));
    assert.ok(mv('m1') > mv('m0') && mv('m3') < mv('m2') && mv('m4') < mv('m0'), `${set}: rises, falls, then goes below rest`);
    assert.equal(Math.max(...row('l', 5)), n('l2')); assert.equal(v.d2, v.day);
  },
  'microbes': (set, v, n) => {
    assert.equal(n('min'), n('h') * 60); assert.equal(n('div'), n('min') / n('g'));
    assert.equal(n('n'), n('n0') * 2 ** n('div')); assert.notEqual(v.n, v.wrong);
    assert.deepEqual(v.path.split(' → ').map(Number), Array.from({ length: n('div') + 1 }, (_, i) => n('n0') * 2 ** i));
    assert.equal(n('rise'), n('b1') - n('b0')); assert.equal(n('pc'), n('rise') / n('b0') * 100);
  },
  'fertility-pregnancy': (set, v, n, sf3) => {
    assert.equal(n('day'), n('cyc') - 7);
    assert.ok(n('prog') < 30, `${set}: the result is below the ovulation level`);
    assert.equal(n('fall'), n('hb0') - n('hb1'));
    assert.equal(n('dec'), sf3(n('fall') / n('hb0') * 100));
    assert.ok(n('hb0') >= 110 && n('hb1') < 105, `${set}: haemoglobin has become low`);
  },
  'genetic-testing': (set, v) => {
    assert.ok(['cystic fibrosis', 'sickle cell anaemia', 'albinism'].includes(v.cond), `${set}: an autosomal recessive condition`);
  },
  'laboratory-results': (set, v, n, sf3) => {
    assert.equal(n('one'), n('um') / n('epu'));
    assert.equal(n('size'), n('cell') * n('one'));
    assert.equal(n('pct'), sf3(0.5 / n('vol') * 100));
    assert.equal(n('pip'), sf3(0.05 / n('vol') * 100));
    const readings = [1, 2, 3, 4].map(i => n('r' + i)), odd = Number(v.odd.split(' ')[1]) - 1;
    const rest = readings.filter((x, i) => i !== odd), mean = rest.reduce((a, b) => a + b, 0) / 3;
    assert.equal(n('mean'), Number(mean.toFixed(2)));
    assert.ok(rest.every(x => Math.abs(x - mean) < 0.05) && Math.abs(readings[odd] - mean) > 0.2, `${set}: one clear anomaly`);
  },
  'specialised-diets': (set, v, n, sf3) => {
    assert.equal(n('need'), Math.round(n('mass') * 14) / 10);
    assert.equal(n('pc'), sf3(n('eat') / n('need') * 100));
    assert.equal(n('vpc'), sf3(n('vc') / 40 * 100));
    assert.ok(n('eat') < n('need') && n('vc') < 40);
  }
};

for (const [name, sums] of Object.entries(pages)) {
const path = `/human-biology/independent-practice/${name}/`;
const dir = 'public' + path;
const sandbox = { window: {} };
vm.runInNewContext(await readFile(dir + 'marking.js', 'utf8'), sandbox);
const cfg = sandbox.window.NARAJOS_IP;
const html = await readFile(dir + 'index.html', 'utf8');
if (['genetic-testing', 'laboratory-results', 'specialised-diets', 'fertility-pregnancy'].includes(name)) {
  // Coursework units use OCR's command words for assignments (Appendix B, non examined assessment).
  const asked = html.replace(/<details class="answer">.*?<\/details>/gs, '<h3>').split(/<h3>(?=Q\d)/).slice(1).map(part => part.split('</h3>')[1].split('<h3>')[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  assert.ok(asked.length, `${name}: questions found`);
  for (const q of asked) {
    assert.match(q, /\b(adapt|analyse|assess|calculate|classify|compare|conclude|describe|discuss|evaluate|examine|explain|interpret|investigate|justify|research|summarise)\b/i, `${name}: use an assignment command word: ${q}`);
    assert.doesNotMatch(q, /(^|[.?!] )(State|Outline|Identify|Name|Suggest|What|Which|Why|How|Give(?! your answer))\b/, `${name}: not an assignment command word: ${q}`);
  }
}
const shown = [...html.matchAll(/<h3>Q(\w+) <span class="ip-marks">\((\d) marks?\)/g)].map(m => `${m[1]}:${m[2]}`);
assert.deepEqual(shown, [...cfg.questions].flatMap(q => [...q.parts].map(p => `${p.id}:${p.marks}`)), 'parts and marks match the page');
for (const set of cfg.problemSets) {
  const v = cfg.derive(set), n = k => Number(v[k]), sf3 = x => Number(x.toPrecision(3));
  sums(set, v, n, sf3, html);
  const wording = [...cfg.questions].flatMap(q => [...q.model, ...q.parts.flatMap(p => p.points.map(x => `${x.short || x} ${x.small || ''}`))]);
  for (const line of wording) assert.doesNotMatch(line.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m), /\{\w+\}|NaN/, `${set}: ${line}`);
  if (set === 'A') for (const m of html.matchAll(/data-ip-v="(\w+)">([^<]*)</g)) assert.equal(m[2], v[m[1]], `page value ${m[1]}`);
}

const site = await servePublic(), browser = await chromium.launch(), errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  page.on('pageerror', e => errors.push(e.message));
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  const scan = async label => {
    await page.addScriptTag({ content: axe.source });
    const found = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + ' ' + v.nodes[0].target));
    assert.deepEqual(found, [], label);
  };
  await page.goto(site.base + path);
  assert.equal(await page.getByRole('button', { name: 'Print with answer lines' }).count(), 1);
  assert.equal(await page.locator('.ip-lines').count(), shown.length, 'every part has answer lines ready');
  assert.equal(await page.locator('.ip-lines').first().isVisible(), false, 'answer lines are for print only');
  assert.ok(await fits(), 'page fits at 320 px'); await scan('questions');
  // A 6- or 9-mark question: the student chooses a level and a mark.
  const long = [...cfg.questions].find(q => q.parts[0].levels);
  assert.equal(!!long, cfg.course.endsWith('F171'), `${name}: F171 sets end with a long question`);
  if (long) {
    const marks = long.parts[0].marks;
    await page.goto(site.base + path + '#q' + long.n); await page.reload();
    const card = page.locator('#q' + long.n);
    await card.locator('.ip-primary').click();
    assert.equal(await card.locator('.ip-level-marks input').count(), marks);
    await card.locator(`.ip-level-marks input[value="${marks - 1}"]`).check();
    await card.getByText(`Q${long.n}: ${marks - 1}/${marks}`).waitFor();
    assert.ok(await fits(), 'levels fit at 320 px'); await scan('levels');
  }
  await page.getByRole('link', { name: 'Mark scheme to read or print' }).click();
  await page.locator('.ip-scheme').waitFor();
  assert.equal(await page.locator('.ip-scheme-part:not(.ip-scheme-model)').count(), shown.length);
  assert.ok(await fits(), 'mark scheme fits at 320 px'); await scan('mark scheme');
  assert.deepEqual(errors, []);
  console.log('Human Biology Independent Practice: sums, page, answer lines and mark scheme passed.');
} finally { await browser.close(); site.server.close(); }
}
