import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const expected = [
  ['RRYY', 'RRYy', 'RrYY', 'RrYy'],
  ['RRYy', 'RRyy', 'RrYy', 'Rryy'],
  ['RrYY', 'RrYy', 'rrYY', 'rrYy'],
  ['RrYy', 'Rryy', 'rrYy', 'rryy']
];
// One entry per check in the one-page dihybrid lesson: [kind, a wrong answer, the right answer].
// The second section ("Two genes at once") teaches without a question, and the fifth check
// is the buildable square.
const checks = [
  ['choice', '½', '¼'], null, ['choice', 'RY', 'Rr'],
  ['number', '0.5', '0.25'], ['square', '', ''],
  ['choice', '1/4', '1/16'], ['choice', '1/16', '3/16'],
  ['number', '10', '30'], ['choice', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1']
];
const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    for (const route of ['exam-dihybrid', 'catchup-a7-dihybrid']) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
      await page.goto(base + '/alevel/#' + route);
      await page.locator('.al-scroll-lesson').waitFor();
      // The lesson is one page: no Next, Previous or Skip the worked example.
      for (const name of ['Next step', 'Previous step', 'Skip the worked example', 'Start step by step'])
        assert.equal(await page.getByRole('button', { name, exact: true }).count(), 0, name + ' is not on a one-page lesson');
      assert.equal(await page.evaluate(() => window.ALevelTeachingFamilies.dihybrid.checks[4].kind), 'square');
      assert.equal(await page.evaluate(() => window.ALevelTeachingFamilies.dihybrid.checks.length), checks.length);
      for (let i = 0; i < checks.length; i++) {
        // Sections follow the model: the first holds only the check of earlier learning.
        const section = page.locator(".al-scroll-section").nth(i);
        await section.waitFor({ state: 'visible' });
        if (i === 3) {
          const figure = section.locator('figure.kc-visual');
          await figure.waitFor({ state: 'visible' });
          assert.match(await figure.locator('figcaption').innerText(), /duplicated chromosome.*possible gamete types.*crossing over is omitted/);
          assert.match(await figure.locator('svg').getAttribute('aria-label'), /gamete types.*duplicated chromosome/);
        }
        if (i === 6) {
          // The grouped square is a worked figure: 16 boxes, legible labels, and a table alternative.
          const figure = section.locator('figure.kc-visual');
          await figure.waitFor({ state: 'visible' });
          const geometry = await figure.locator('svg').evaluate(svg => {
            const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
            const labels = [...svg.querySelectorAll('text')].map(t => {
              const r = t.getBBox(), v = svg.viewBox.baseVal;
              return { size: parseFloat(getComputedStyle(t).fontSize) * scale,
                inside: r.x >= 0 && r.y >= 0 && r.x + r.width <= v.width && r.y + r.height <= v.height };
            });
            const cells = [...svg.querySelectorAll('rect[width="52"]')];
            const genotypes = [...svg.querySelectorAll('text')].filter(t => /^[Rr]{2}[Yy]{2}$/.test(t.textContent));
            const fit = genotypes.every(t => cells.some(c => {
              const a = t.getBBox(), b = c.getBBox();
              return a.x > b.x && a.y > b.y && a.x + a.width < b.x + b.width && a.y + a.height < b.y + b.height;
            }));
            return { labels, cells: cells.length, values: genotypes.map(t => t.textContent), fit };
          });
          assert.equal(geometry.cells, 16);
          assert.ok(geometry.labels.every(t => t.size >= 14 && t.inside), 'Grid labels must fit and meet the 14px target');
          assert.ok(geometry.fit, 'Each genotype must fit inside its own box');
          assert.deepEqual(geometry.values, expected.flat(), 'The worked grouping shows the completed grid');
          await figure.getByText('Read the genotype table', { exact: true }).press('Enter');
          const table = figure.locator('table');
          await table.waitFor({ state: 'visible' });
          assert.equal(await table.locator('thead th[scope="col"]').count(), 4);
          assert.equal(await table.locator('tbody th[scope="row"]').count(), 4);
          assert.deepEqual(await table.locator('tbody td').allTextContents(), expected.flat());
          assert.match(await table.locator('caption').innerText(), /RrYy × RrYy/);
          assert.equal(await table.evaluate(t => t.scrollWidth > t.clientWidth + 1), false);
          await figure.getByText('Read the genotype table', { exact: true }).press('Enter');
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        const entry = checks[i];
        if (!entry) continue;
        const card = section.locator('.al-step-check');
        const [kind, wrong, right] = entry;
        if (kind === 'square') {
          // The static practice grid is a buildable square: four boxes are left to fill.
          const picks = card.locator('.gen-pick');
          assert.equal(await picks.count(), 8);
          assert.equal(await card.locator('.gen-given').count(), 24);
          await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
          assert.match(await card.locator('[role=status]').innerText(), /Fill every box/);
          const wanted = ['RR', 'yy', 'Rr', 'Yy', 'Rr', 'Yy', 'rr', 'YY'];
          for (let k = 0; k < wanted.length; k++) {
            for (let attempt = 0; attempt < 4 && (await picks.nth(k).innerText()).trim() !== wanted[k]; attempt++)
              await picks.nth(k).press('Enter');
            assert.equal((await picks.nth(k).innerText()).trim(), wanted[k]);
          }
          await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
          await card.locator('.al-feedback[data-kind="correct"]').waitFor();
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
          continue;
        }
        const answer = async value => {
          if (kind === 'choice') { await card.getByRole('radio', { name: value, exact: true }).focus(); await page.keyboard.press('Space'); }
          else await card.getByRole('textbox').fill(value);
        };
        await answer(wrong);
        await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
        await card.locator('.al-feedback').waitFor();
        assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(), 0);
        // A wrong answer stays in place, so the learner can see and change it.
        if (kind === 'choice') assert.ok(await card.getByRole('radio', { name: wrong, exact: true }).isChecked());
        else assert.equal(await card.getByRole('textbox').inputValue(), wrong);
        await answer(right);
        await card.getByRole('button', { name: /^(Check|Try again)$/ }).press('Enter');
        await card.locator('.al-feedback[data-kind="correct"]').waitFor();
      }
      await page.close();
    }
  }
  console.log('One-page dihybrid lesson: no step buttons, completed grid/table, legible labels, buildable square and every check passed in both routes.');
} finally { await browser.close(); server.close(); }
