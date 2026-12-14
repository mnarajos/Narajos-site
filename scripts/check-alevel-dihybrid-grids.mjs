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
const checks = [
  ['choice', 'RY', 'RrYy'], ['choice', 'RY', 'Rr'],
  ['number', '0.5', '0.25'], ['square', '', ''],
  ['choice', '1/4', '1/16']
];
const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    for (const route of ['exam-dihybrid', 'catchup-a7-dihybrid']) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
      await page.goto(base + '/alevel/#' + route);
      await page.getByRole('button', { name: 'Start step by step', exact: true }).press('Enter');
      const buildsSquare = await page.evaluate(() => window.ALevelTeachingFamilies.dihybrid.checks[4].kind === 'square');
      for (let step = 0; step < 5; step++) {
        await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
        if (step === 3 && buildsSquare) {
          // Main #611 replaced the static practice grid with a buildable square.
          const card = page.locator('.al-step-check');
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
          await page.getByRole('button', { name: 'Previous step', exact: true }).press('Enter');
          await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
          assert.deepEqual(await picks.allTextContents(), wanted);
          await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
          await card.locator('.al-feedback[data-kind="correct"]').waitFor();
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
          continue;
        }
        const figure = page.locator('.al-model-visual figure.kc-visual');
        await figure.waitFor({ state: 'visible' });
        if (step === 2) {
          assert.match(await figure.locator('figcaption').innerText(), /duplicated chromosome.*possible gamete types.*crossing over is omitted/);
          assert.match(await figure.locator('svg').getAttribute('aria-label'), /gamete types.*duplicated chromosome/);
        }
        if (step >= 3) {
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
          assert.deepEqual(geometry.values, step === 3 ? ['RRYY'] : expected.flat(), 'Keep practice blanks; complete the later worked grouping');
          if (step === 4) {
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
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        const card = page.locator('.al-step-check'), [kind, wrong, right] = step === 3 ? ['number', '8', '16'] : checks[step];
        const answer = async value => {
          if (kind === 'choice') { await card.getByRole('radio', { name: value, exact: true }).focus(); await page.keyboard.press('Space'); }
          else await card.getByRole('textbox').fill(value);
        };
        await answer(wrong);
        await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
        await card.locator('.al-feedback').waitFor();
        assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(), 0);
        await page.getByRole('button', { name: 'Previous step', exact: true }).press('Enter');
        await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
        if (kind === 'choice') assert.ok(await card.getByRole('radio', { name: wrong, exact: true }).isChecked());
        else assert.equal(await card.getByRole('textbox').inputValue(), wrong);
        await answer(right);
        await card.getByRole('button', { name: /^(Check|Try again)$/ }).press('Enter');
        await card.locator('.al-feedback[data-kind="correct"]').waitFor();
      }
      await page.close();
    }
  }
  console.log('Dihybrid model limits, practice blanks, completed grid/table, legible labels, five checks and step returns passed in both routes.');
} finally { await browser.close(); server.close(); }
