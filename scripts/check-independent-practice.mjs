// Checks the shared Independent Practice component and the pages that use it.
//  1. Data: every problem set gives sensible numbers, and every mark point is
//     complete, with no unfilled {placeholder} after its set's values go in.
//  2. Browser: start panel, problem set from ?set=, values in the tables,
//     blocks opening in order, commit then one point at a time, saved progress
//     after a reload, next steps at the end, print layout, accessibility and
//     no overflow at 320 px.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const PAGES = [
  { path: '/alevel/independent-practice/antimicrobial-evidence/', data: 'public/alevel/independent-practice/antimicrobial-evidence/marking.js' },
  { path: '/alevel/independent-practice/co-transport/', data: 'public/alevel/independent-practice/co-transport/marking.js' }
];

async function loadConfig(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(await readFile(file, 'utf8'), sandbox);
  return sandbox.window.NARAJOS_IP;
}
const fill = (text, values) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in values ? values[k] : m));

// ---------- 1. data ----------
for (const page of PAGES) {
  const cfg = await loadConfig(page.data);
  assert.ok(cfg && cfg.id && cfg.blocks.length, `${page.data}: config`);
  const sets = cfg.problemSets || [null];
  for (const set of sets) {
    const values = cfg.derive ? cfg.derive(set) : {};
    for (const [k, v] of Object.entries(values)) {
      assert.equal(typeof v, 'string', `${cfg.id} ${set} ${k} is text`);
      assert.ok(!/NaN|Infinity|e[+-]/.test(v), `${cfg.id} ${set} ${k} = ${v}`);
    }
    const seenN = new Set();
    for (const block of cfg.blocks) {
      for (const q of block.questions) {
        assert.ok(!seenN.has(q.n), `${cfg.id}: question ${q.n} appears once`); seenN.add(q.n);
        assert.ok(q.marks >= 1 && q.marks <= q.points.length, `${cfg.id} Q${q.n}: marks fit the points`);
        for (const p of q.points) {
          const lines = [p.text, ...(p.accept || []), ...(p.reject || []), ...(p.ignore || [])];
          for (const line of lines) {
            const filled = fill(line, values);
            assert.ok(filled.trim().length > 0, `${cfg.id} Q${q.n}: empty line`);
            assert.ok(!/\{\w+\}/.test(filled), `${cfg.id} ${set} Q${q.n}: unfilled value in "${filled}"`);
            assert.ok(!/[()]/.test(p.text), `${cfg.id} Q${q.n}: mark points use no brackets ("${p.text}")`);
          }
          if (p.learn) assert.match(p.learn.href, /^\/alevel\/#/, `${cfg.id} Q${q.n}: learn link`);
        }
      }
    }
    if (cfg.id === 'alevel/antimicrobial-evidence') {
      const n = k => Number(values[k]);
      assert.ok(n('Y') > 8 && n('X') > n('Y'), `${set}: X larger than Y, both larger than the well`);
      assert.equal(n('meet'), n('Y') + 2, `${set}: ranges touch`);
      assert.equal(Number(n('areaX').toPrecision(3)), n('areaX'), `${set}: area X to 3 sf`);
      assert.ok(Math.abs(n('factor') - n('areaX') / n('areaY')) < 0.006, `${set}: factor matches the areas`);
      const exact = (r) => 3.142 * (r * r - 16);
      assert.ok(Math.abs(exact(n('X') / 2) - n('areaX')) < 1, `${set}: area X from the rule`);
      for (const wrong of ['sqdiffX', 'nowellX', 'areaX1']) assert.notEqual(values[wrong], values.areaX, `${set}: ${wrong} differs from the answer`);
    }
  }
  // Different problem sets must give different answers.
  if (cfg.problemSets && cfg.problemSets.length > 1) {
    const answers = cfg.problemSets.map(s => JSON.stringify(cfg.derive(s)));
    assert.equal(new Set(answers).size, answers.length, `${cfg.id}: problem sets differ`);
  }
}

// ---------- 2. browser ----------
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  for (const width of [1280, 320]) {
    for (const def of PAGES) {
      const cfg = await loadConfig(def.data);
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, r => r.abort());
      const set = cfg.problemSets ? cfg.problemSets[cfg.problemSets.length - 1] : null;
      await page.goto(base + def.path + (set ? `?set=${set}` : ''));
      const start = page.locator('.ip-start');
      await start.waitFor();
      const startText = await start.innerText();
      assert.match(startText, /You need:/);
      assert.match(startText, /Do now:/);
      assert.match(startText, /\d\d\/\d\d\/\d\d/);
      if (set) assert.match(startText, new RegExp(`problem set ${set}\\b`));
      assert.equal(await page.locator('.ip-legacy:visible').count(), 0, 'legacy instructions hidden');
      if (set) {
        const v = cfg.derive(set);
        assert.deepEqual(await page.locator('#measure table tbody td').allTextContents(), [v.X, v.Y, '8']);
      }
      // Later blocks are closed until the earlier one is marked.
      assert.equal(await page.locator('.practice-card.ip-locked').count(), cfg.blocks.length - 1);
      assert.equal(await page.locator('details.answer').count(), 0, 'old reviews replaced');

      if (width === 320) {
        await page.addScriptTag({ content: axe.source });
        const bad = await page.evaluate(async () => (await window.axe.run(document.querySelector('#main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.filter(v => ['critical', 'serious'].includes(v.impact)).map(v => v.id + ': ' + v.help));
        assert.deepEqual(bad, []);
      }

      // Print shows every block's questions and no mark scheme.
      await page.emulateMedia({ media: 'print' });
      for (const b of cfg.blocks) assert.equal(await page.locator(`#${b.section} ol`).first().isVisible(), true, `${b.section} questions print`);
      assert.equal(await page.locator('.ip-review button:visible').count(), 0, 'no controls in print');
      await page.emulateMedia({ media: 'screen' });

      // Mark every block: first point of each question "I didn't get that", the rest "I got that".
      let reloaded = false;
      for (const [bi, block] of cfg.blocks.entries()) {
        const card = page.locator(`#${block.section}`);
        await card.getByRole('button', { name: "I've written my answers" }).click();
        for (const q of block.questions) {
          for (let i = 0; i < q.points.length; i++) {
            const current = card.locator('.ip-point-current');
            assert.match(await current.locator('.ip-point-count').innerText(), new RegExp(`Point ${i + 1} of ${q.points.length}`));
            const values = cfg.derive ? cfg.derive(set) : {};
            assert.equal(await current.locator('.ip-point-text').innerText(), fill(q.points[i].text, values));
            await current.getByRole('button', { name: i === 0 ? "I didn't get that" : 'I got that', exact: true }).click();
          }
          const summary = card.locator('.ip-summary').last();
          const met = Math.min(q.points.length - 1, q.marks);
          assert.match(await summary.innerText(), new RegExp(`Write ${met}/${q.marks} next to question ${q.n}`));
        }
        if (bi === 0 && !reloaded) {
          await page.reload();
          await page.locator('.ip-start').waitFor();
          assert.equal(await card.locator('.ip-point-done').count(), block.questions.reduce((a, q) => a + q.points.length, 0), 'ratings kept after reload');
          reloaded = true;
        }
        const next = cfg.blocks[bi + 1];
        await card.getByRole('button', { name: next ? `Continue to ${next.label.toLowerCase()}` : 'Finish' }).click();
        if (next) assert.equal(await page.locator(`#${next.section}`).evaluate(el => el.classList.contains('ip-locked')), false, 'next block opens');
      }
      const end = page.locator('#ip-end');
      await end.waitFor();
      assert.match(await end.innerText(), /Go over these next/);
      for (const href of await end.locator('.ip-next a').evaluateAll(a => a.map(x => x.getAttribute('href')))) assert.match(href, /^\/alevel\/#/);
      if (cfg.problemSets) assert.equal(await end.getByRole('link', { name: /^Try problem set / }).count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, `${def.path} overflow at ${width}px`);

      // Changing a rating asks the rest of that question again, in order.
      const first = page.locator(`#${cfg.blocks[0].section}`);
      await first.getByRole('button', { name: /Change your rating for question \d+, point 1$/ }).first().click();
      assert.equal(await first.locator('.ip-point-current').count(), 1);
      assert.equal(await page.locator('#ip-end').count(), 0, 'end panel waits for the change');

      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // All points included: the next steps offer practice and, where there is one, the video.
  const cfg = await loadConfig(PAGES[0].data);
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(base + PAGES[0].path + '?set=A');
  for (const block of cfg.blocks) {
    const card = page.locator(`#${block.section}`);
    await card.getByRole('button', { name: "I've written my answers" }).click();
    for (const q of block.questions) for (let i = 0; i < q.points.length; i++) await card.locator('.ip-point-current').getByRole('button', { name: 'I got that', exact: true }).click();
    await card.locator('.ip-block-end button').click();
  }
  const end = page.locator('#ip-end');
  assert.match(await end.innerText(), /You included every point/);
  assert.equal(await end.getByRole('link', { name: cfg.next.practice.label }).getAttribute('href'), cfg.next.practice.href);
  const video = end.locator('a.ip-video');
  assert.equal(await video.getAttribute('target'), '_blank');
  assert.match(await video.innerText(), /opens YouTube in a new tab/);
  // A teacher link to another set keeps each set's progress apart.
  await page.goto(base + PAGES[0].path + '?set=B');
  assert.equal(await page.locator('.ip-point-done').count(), 0);
  await page.goto(base + PAGES[0].path + '?set=A');
  assert.ok(await page.locator('#ip-end').count() === 1, 'set A progress kept');
  await context.close();
  console.log('Independent Practice passed: problem-set data, start panel, ordered blocks, one-point marking, saved progress, next steps, print and 320px accessibility.');
} finally {
  await browser?.close();
  server.close();
}
