// Reteach on the Topic 8 simulation pages: on every task it is there from the start, opens in place,
// keeps the chosen option or typed answer, fits a phone, and closes back to the same question.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const GX = '/teaching/simulations/gene-expression-mutation/', GT = '/teaching/simulations/gene-technologies/';
const PANELS = [['mu', GX, 19], ['mu', GX + '?tab=mutation&year=12', 13], ['ca', GX + '?tab=cancer', 17], ['gt', GT, 17], ['ge', GT + '?tab=gel', 16], ['rc', GT + '?tab=rec', 17], ['pq', GT + '?tab=probe', 15]];
const errors = []; let read = 0;
try {
  for (const width of [320, 390]) for (const [px, path, expected] of PANELS) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(8000); page.on('pageerror', e => errors.push(`${path}: ${e.message}`));
    await page.goto(site.base + path);
    const id = name => page.locator(`#${px}-${name}`);
    let tasks = 0;
    for (const area of ['core', 'more', 'apply']) {
      // Core is the Guided mode; Investigate further and Apply are the two sets in Practice (see /assets/sim-modes.js).
      await page.locator(`button[data-sim-mode="${area === 'core' ? 'guided' : 'practice'}"]`).click();
      if (area !== 'core') await id('areas').locator(`[data-area="${area}"]`).click();
      const total = Number((await id('task').locator('.stepnum').textContent()).match(/of (\d+)/)[1]);
      for (let n = 1; n <= total; n++, tasks++) {
        const where = `${path} ${area} task ${n} at ${width}px`;
        const pick = id('task').locator('input[type=radio]').nth(1), text = id('w');
        const hasPick = await pick.count(), hasText = await text.count();
        if (hasPick) await pick.check();
        if (hasText) await text.fill('My draft answer');
        assert.equal(await id('teach').count(), 1, `${where}: has a Reteach explanation`);
        assert.equal(await id('teach').isHidden(), true, `${where}: starts closed`);
        await id('teachb').click();
        assert.equal(await id('teach').isVisible(), true, `${where}: opens before any attempt`);
        assert.equal(await page.evaluate(k => document.activeElement.id === k, `${px}-teach`), true, `${where}: focus moves to the explanation`);
        assert.equal(await id('teachb').getAttribute('aria-expanded'), 'true', `${where}: the button says it is open`);
        if (hasPick) assert.equal(await pick.isChecked(), true, `${where}: the chosen option is kept`);
        if (hasText) assert.equal(await text.inputValue(), 'My draft answer', `${where}: the written answer is kept`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${where}: fits`);
        assert.ok((await id('teach').innerText()).split(/\s+/).length <= 110, `${where}: the explanation is short`);
        await id('teachx').click();
        assert.equal(await id('teach').isHidden(), true, `${where}: closes`);
        assert.equal(await page.evaluate(k => document.activeElement.id === k, `${px}-teachb`), true, `${where}: focus returns`);
        if (await id('hintb').count()) {
          const [c, h, r] = await Promise.all(['check', 'hintb', 'teachb'].map(k => id(k).boundingBox()));
          assert.ok(Math.abs(h.y - r.y) < 2 && h.y > c.y && c.width > h.width * 1.8, `${where}: Hint and Reteach sit side by side under Check`);
          await id('hintb').click();
          assert.equal(await id('hint').isVisible(), true, `${where}: the hint opens`);
          if (hasPick) assert.equal(await pick.isChecked(), true, `${where}: the hint keeps the chosen option`);
        }
        if (n < total) await id('next').click();
      }
    }
    assert.equal(tasks, expected, `${path}: every task was read`);
    read += tasks; await page.close();
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log(`PASS: Reteach works on every task of the Topic 8 simulations (${read} task views at 320 and 390 px).`);
} finally { await browser.close(); site.server?.close?.(); }
