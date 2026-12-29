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
  await page.getByRole('link', { name: 'Mark scheme to read or print' }).click();
  await page.locator('.ip-scheme').waitFor();
  assert.equal(await page.locator('.ip-scheme-part:not(.ip-scheme-model)').count(), shown.length);
  assert.ok(await fits(), 'mark scheme fits at 320 px'); await scan('mark scheme');
  assert.deepEqual(errors, []);
  console.log('Human Biology Independent Practice: sums, page, answer lines and mark scheme passed.');
} finally { await browser.close(); site.server.close(); }
}
