import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
    await page.goto(base + '/alevel/#catchup-a7-genterms');
    await page.getByRole('button', { name: 'Start step by step', exact: true }).press('Enter');
    for (let step = 0; step < 7; step++) {
      await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
      if (step < 5) continue;
      const figure = page.locator('.al-model-visual figure'), table = figure.locator('table');
      await table.waitFor({ state: 'visible' });
      const geometry = await table.evaluate(table => {
        const luminance = color => {
          const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(c => c / 255);
          const linear = rgb.map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
          return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
        };
        const cells = [...table.querySelectorAll('tbody td')];
        const labels = [...table.querySelectorAll('caption, th, td span, td small')];
        return {
          values: cells.map(c => [...c.querySelectorAll('span')].map(s => s.textContent).join('')),
          sizes: labels.map(e => parseFloat(getComputedStyle(e).fontSize)),
          contrasts: cells.map(e => {
            const s = getComputedStyle(e), a = luminance(s.borderTopColor), b = luminance(s.backgroundColor);
            return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
          }),
          clipped: cells.some(e => e.scrollWidth > e.clientWidth + 1) || table.scrollWidth > table.clientWidth + 1
        };
      });
      assert.deepEqual(geometry.values, ['TT', 'Tt', 'Tt', 'tt']);
      assert.ok(geometry.sizes.every(s => s >= 14), 'Every table label must meet the 14px target');
      assert.ok(geometry.contrasts.every(c => c >= 3), 'Essential cell boundaries must have at least 3:1 contrast');
      assert.equal(geometry.clipped, false);
      assert.equal(await table.locator('thead th[scope="col"]').count(), 2);
      assert.equal(await table.locator('tbody th[scope="row"]').count(), 2);
      if (step === 5) assert.match(await figure.locator('figcaption').innerText(), /Each box has probability ¼/);
      else assert.deepEqual(await table.locator('small').allTextContents(), ['tall', 'tall', 'tall', 'dwarf']);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const card = page.locator('.al-step-check');
      await card.getByRole('textbox').fill('0.25');
      await card.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      await card.locator('.al-feedback').waitFor();
      assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(), 0);
      await page.getByRole('button', { name: 'Previous step', exact: true }).press('Enter');
      await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
      assert.equal(await card.getByRole('textbox').inputValue(), '0.25', 'Step return retains the draft');
      await card.getByRole('textbox').fill(step === 5 ? '0.5' : '0.75');
      await card.getByRole('button', { name: /^(Check|Try again)$/ }).press('Enter');
      await card.locator('.al-feedback[data-kind="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('Monohybrid static table labels, contrasts, values, native headers, keyboard feedback and step returns passed.');
} finally { await browser.close(); server.close(); }
