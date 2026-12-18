import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const route of ['4.2.1', 'a4']) {
    for (const width of [320, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      // Exercise the real fallback, not an isolated copy of the diagram.
      await page.route('**/human-biology/teaching-sequence.js', request => request.abort());
      await page.goto(base + '/human-biology/#catchup/f171/' + route);
      const host = page.locator('diagram-practice[topic=screening]');
      const question = host.locator('.dp-question').first();
      await question.locator('summary').click();
      const figure = question.locator('.dp-screening');
      assert.equal(await figure.getAttribute('role'), 'region');
      assert.ok((await figure.locator('.dp-stage').boundingBox()).width >= 600);
      await figure.focus();
      if (width === 320) {
        await figure.press('ArrowRight');
        await page.waitForFunction(() => document.querySelector('diagram-practice[topic=screening] .dp-question[open] .dp-screening').scrollLeft > 0);
      }
      await question.getByRole('button', { name: 'True positive', exact: true }).dragTo(question.locator('[data-target=A]'));
      assert.match(await question.locator('.dp-placements').innerText(), /A · True positive/);
      for (const [key, label] of [['B', 'False positive'], ['C', 'False negative'], ['D', 'True negative']]) {
        await question.getByRole('button', { name: label, exact: true }).press('Enter');
        await question.locator(`[data-target=${key}]`).press('Enter');
      }
      await question.getByRole('button', { name: 'Check answer', exact: true }).press('Enter');
      assert.match(await question.locator('.dp-status').innerText(), /Correct|right/i);
      for (const target of await question.locator('.dp-marker').all()) {
        const box = await target.boundingBox();
        assert.ok(box.width >= 44 && box.height >= 44);
      }
      await question.getByRole('button', { name: 'Enlarge diagram', exact: true }).press('Enter');
      const dialog = page.getByRole('dialog', { name: 'Enlarged diagram · Fictional results' });
      await dialog.waitFor({ state: 'visible' });
      await dialog.getByRole('button', { name: 'Close enlarged diagram' }).press('Enter');
      await dialog.waitFor({ state: 'detached' });
      assert.equal(await question.getByRole('button', { name: 'Enlarge diagram' }).evaluate(el => document.activeElement === el), true);
      const point = host.locator('.dp-question').nth(1);
      await point.locator('summary').click();
      await point.locator('[data-target=C]').press('Enter');
      await point.getByRole('button', { name: 'Check answer', exact: true }).press('Enter');
      assert.match(await point.locator('.dp-status').innerText(), /Correct|right/i);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.close();
    }
    const normal = await browser.newPage({ viewport: { width: 320, height: 900 } });
    await normal.goto(base + '/human-biology/#catchup/f171/' + route);
    await normal.locator('[data-hb-seq-card]').first().waitFor({ state: 'visible' });
    assert.equal(await normal.locator('diagram-practice[topic=screening]').count(), 0);
    await normal.close();
  }
  const neighbour = await browser.newPage({ viewport: { width: 320, height: 900 } });
  await neighbour.route('**/human-biology/teaching-sequence.js', request => request.abort());
  await neighbour.goto(base + '/human-biology/#catchup/f171/4.2.2');
  await neighbour.locator('diagram-practice[topic=cuff]').waitFor({ state: 'visible' });
  assert.equal(await neighbour.locator('.dp-screening').count(), 0);
  await neighbour.close();
} finally {
  await browser.close();
  server.close();
}
