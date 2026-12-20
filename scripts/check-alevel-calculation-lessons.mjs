import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Index of diversity, production and efficiency, and dilutions: every step takes
// its right answer, and a typical wrong answer gets specific feedback.
const lessons = [['a4', 'biodiv', 'a4biodiv'], ['a5', 'productivity', 'a5prodeff'], ['a6', 'glucal', 'a6dilution'], ['a6', 'muscle', 'a6sarcomere'], ['a6', 'taxes', 'a6taxes'], ['a7', 'linkage', 'a7linkage']];
const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 1280]) {
    for (const [topic, concept, family] of lessons) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/alevel/#catchup-${topic}-${concept}`);
      const host = page.locator('.al-catchup-journey');
      await host.getByRole('heading', { name: 'Key idea' }).waitFor();
      await host.getByRole('button', { name: 'Start step by step' }).click();
      const data = await page.evaluate(id => {
        const f = window.ALevelTeachingFamilies[id];
        return { model: f.model.length, headings: f.stepHeadings.length, figures: f.stepFigures.length, checks: f.checks.map(c => ({ kind: c.kind, answer: c.answer, options: c.options?.length, feedback: c.numberFeedback ? Object.keys(c.numberFeedback)[0] : null })) };
      }, family);
      assert.equal(data.model, data.checks.length, `${family}: one check per step`);
      assert.equal(data.model, data.headings);
      assert.equal(data.model, data.figures);
      for (let i = 0; i < data.checks.length; i++) {
        const c = data.checks[i];
        const box = host.locator('.al-step-check');
        assert.ok(await box.count() === 1, `${family} step ${i}: a check is shown`);
        assert.ok(await host.locator('figure').count() <= 1, `${family} step ${i}: at most one figure`);
        if (c.kind === 'number' && c.feedback) {
          await box.locator('input[name=number]').fill(c.feedback);
          await box.getByRole('button', { name: 'Check', exact: true }).click();
          const wrong = await box.locator('[role=status]').innerText();
          assert.doesNotMatch(wrong, /^\s*(Correct|✓)/, `${family} step ${i}: typical slip is not accepted`);
          assert.ok(wrong.length > 20, `${family} step ${i}: the slip gets feedback`);
        }
        if (c.kind === 'choice') await box.locator(`input[type="radio"][value="${c.answer}"]`).check();
        else await box.locator('input[name=number]').fill(String(c.answer));
        await box.getByRole('button', { name: /^(Check|Try again)$/ }).click();
        const status = await box.locator('[role=status]').innerText();
        assert.doesNotMatch(status, /Review and improve|Not quite|Try again/i, `${family} step ${i}: right answer accepted (${status.slice(0, 80)})`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${family} step ${i}: no horizontal scroll at ${width}px`);
        if (i < data.checks.length - 1) await host.getByRole('button', { name: 'Next step', exact: true }).click();
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  console.log('A-level calculation lessons: index of diversity, production and efficiency, dilutions, sarcomeres and choice-chamber data verified at phone and desktop widths.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
