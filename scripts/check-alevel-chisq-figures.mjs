import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const checks = [
  ['choice', 'Two means', 'Observed and expected counts'],
  ['choice', 'The tall allele is dominant', 'There is no significant difference between the observed and expected numbers'],
  ['number', '60', '30'], ['number', '0.2', '0.4'], ['number', '4', '3'],
  ['choice', 'The difference is significant', /not significant/]
];
const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    for (const route of ['exam-a7chisq', 'catchup-a7-chisq']) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
      await page.goto(base + '/alevel/#' + route);
      await page.getByRole('button', { name: 'Start step by step', exact: true }).press('Enter');
      for (let step = 0; step < 6; step++) {
        await page.getByRole('button', { name: 'Next step', exact: true }).press('Enter');
        const figure = page.locator('.al-model-visual figure.kc-visual');
        await figure.waitFor({ state: 'visible' });
        if (step === 5) {
          const alternative = await figure.locator('svg').getAttribute('aria-label');
          assert.match(alternative, /do not reject the null hypothesis.*does not prove/);
          assert.doesNotMatch(alternative, /difference is due to chance/);
        }
        if (step === 3) assert.equal((await figure.locator('svg text').allTextContents()).filter(t => t.includes('?')).length, 2,
          'Keep the unfinished contribution and sum for the calculation task');
        if (step === 4) assert.ok((await figure.locator('svg text').allTextContents()).some(t => t.endsWith('?')), 'Keep the degrees-of-freedom task unanswered');
        const geometry = await figure.locator('svg').evaluate(svg => {
          const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
          const labels = [...svg.querySelectorAll('text')].map(t => {
            const r = t.getBBox(), v = svg.viewBox.baseVal;
            return { size: parseFloat(getComputedStyle(t).fontSize) * scale,
              x: r.x, y: r.y, w: r.width, h: r.height,
              inside: r.x >= 0 && r.y >= 0 && r.x + r.width <= v.width && r.y + r.height <= v.height };
          });
          const overlaps = labels.some((a, i) => labels.slice(i + 1).some(b =>
            Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 1 &&
            Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 1));
          return { labels, overlaps };
        });
        assert.ok(geometry.labels.every(t => t.size >= 14 && t.inside), 'Labels must fit and meet the 14px target');
        assert.equal(geometry.overlaps, false, 'Scientific labels must not overlap');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        const card = page.locator('.al-step-check'), [kind, wrong, right] = checks[step];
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
  console.log('Chi-squared figures: legible labels, qualified interpretation, retained tasks and six checked-step returns passed in both routes.');
} finally { await browser.close(); server.close(); }
