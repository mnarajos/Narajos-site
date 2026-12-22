import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Every A-level step lesson can be walked backwards, and its questions can send the
// learner back into the steps, so earlier information is never lost.
// The lesson routes come from the catch-up map, which is what the pages use.
const source = readFileSync(new URL('../public/alevel/exam-skills.js', import.meta.url), 'utf8');
const mapBlock = source.slice(source.indexOf('const catchupMap = {'));
const routeFor = Object.fromEntries([...mapBlock.slice(0, mapBlock.indexOf('};')).matchAll(/"([a-z0-9-]+)":\s*"([a-z0-9]+)"/g)].map(m => [m[2], m[1]]));
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}) });
  const probe = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await probe.goto(`${base}/alevel/`);
  const families = await probe.evaluate(() => Object.values(window.ALevelTeachingFamilies)
    .filter(f => f.checks && f.model).map(f => ({ id: f.id, catchup: f.catchup || null, steps: f.model.length })));
  await probe.close();
  assert.ok(families.length > 30, 'step lessons found: ' + families.length);
  let tested = 0;
  for (const width of [320, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    for (const family of families) {
      const route = routeFor[family.id] ? `catchup-${routeFor[family.id]}` : `exam-${family.id}`;
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/alevel/#${route}`);
      await page.evaluate(() => localStorage.clear());
      await page.goto(`${base}/alevel/#${route}`);
      await page.reload();
      const start = page.getByRole('button', { name: 'Start step by step' });
      if (!(await start.count())) { await page.close(); continue; }
      page.setDefaultTimeout(8000);
      await start.click();
      const heading = () => page.locator('.al-step').first().innerText();
      const seen = [];
      for (let i = 0; i < family.steps - 1; i++) {
        seen.push(await heading());
        try { await page.getByRole('button', { name: 'Next step', exact: true }).click(); }
        catch (e) { console.log(family.id, 'forward', i, await page.getByRole('button').allInnerTexts()); throw e; }
      }
      // Walk back one step at a time: each step is the one that was shown before.
      for (let i = family.steps - 2; i >= 0; i--) {
        const previous = page.getByRole('button', { name: /^(Previous step|Key idea)$/ });
        assert.ok(await previous.isEnabled(), `${family.id}: Previous step is enabled at step ${i + 2}`);
        await previous.click();
        assert.equal(await heading(), seen[i], `${family.id}: going back from step ${i + 2} shows step ${i + 1}`);
      }
      // The contents list names every step, marks the current one and opens any of them.
      const contents = page.locator('.al-model > .al-contents-host details');
      assert.equal(await contents.locator('summary').innerText(), `Contents: step 1 of ${family.steps}`, family.id);
      assert.equal(await contents.evaluate(el => el.open), false, `${family.id}: contents start closed`);
      await contents.locator('summary').click();
      const entries = contents.locator('li > button');
      const traps = await page.evaluate(() => window.ALevelExamTrapPanel.available()) ? 1 : 0;
      assert.equal(await entries.count(), family.steps + 2 + traps, `${family.id}: key idea, every step and the questions`);
      assert.equal(await contents.locator('[aria-current="step"]').count(), 1, family.id);
      await entries.nth(family.steps).click();
      assert.equal(await page.locator('.al-model > .al-contents-host summary').innerText(), `Contents: step ${family.steps} of ${family.steps}`, family.id);
      assert.ok(await page.evaluate(() => /al-step-heading|al-step-check-label/.test(document.activeElement.className)), `${family.id}: focus moves to the chosen step`);
      await page.locator('.al-model > .al-contents-host summary').click();
      await page.locator('.al-model > .al-contents-host li > button').nth(1).click();
      // Previous sits to the left of Next, on the same row or above it.
      const order = await page.locator('.al-model > .al-controls > button').evaluateAll(all => all.map(b => b.getBoundingClientRect()).map(r => [r.left, r.top]));
      assert.ok(order[0][1] < order[1][1] || order[0][0] < order[1][0], `${family.id}: Previous comes before Next`);
      // Finish the steps, then use the way back from the questions.
      for (let i = 0; i < family.steps - 1; i++) await page.getByRole('button', { name: 'Next step', exact: true }).click();
      await page.locator('.al-model > .al-controls').getByRole('button').filter({ hasNotText: /Previous step|Key idea/ }).first().click();
      const back = page.getByRole('button', { name: 'Back to the steps', exact: true });
      assert.equal(await back.count(), 1, `${family.id}: the questions offer a way back to the steps`);
      await back.click();
      assert.equal(await page.getByRole('button', { name: 'Previous step', exact: true }).isEnabled(), true, `${family.id}: steps reopened with Previous step`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${family.id}: no horizontal scroll at ${width}px`);
      assert.deepEqual(errors, [], family.id);
      tested++;
      await page.close();
    }
    await context.close();
  }
  console.log(`A-level step lessons: Previous step and Back to the steps verified for ${tested / 2} lessons at phone and desktop widths.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
