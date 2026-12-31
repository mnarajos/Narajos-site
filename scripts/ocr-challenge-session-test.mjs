import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

export async function checkChallenge(lesson, legacySlug) {
  const {server, base} = await servePublic();
  let browser;
  try {
    const context = {window:{}};
    vm.runInNewContext(readFileSync(`public/ocr-biology-a/module2/${lesson}/challenge.js`, 'utf8'), context);
    const data = context.window.OcrCellChallenge;
    assert.equal(Object.keys(data.tasks).length, 7);
    browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
    for (const width of [390, 1280]) {
      const page = await browser.newPage({viewport:{width,height:844}}), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/ocr-biology-a/module2/${lesson}/#challenge`);
      await page.locator('.osm-task').waitFor();
      await page.evaluate(() => localStorage.setItem('keystone-aqa-alevel-biology-v1', '{"sentinel":true}'));
      for (const [id, task] of Object.entries(data.tasks)) {
        await page.goto(`${base}/ocr-biology-a/module2/${lesson}/#ocr-${lesson}-challenge?route=challenge&task=${id}`);
        await page.locator('.osm-task').waitFor();
        assert.equal(await page.locator('.osm-task h2').innerText(), task.title);
        if (task.kind === 'choice') {
          const wrong = task.choices.find(([value]) => value !== task.answer)[0];
          await page.locator(`input[name="osmosis-answer"][value="${wrong}"]`).check();
          await page.locator('.osm-task button[type="submit"]').click();
          assert.equal(await page.locator('.osm-feedback').getAttribute('data-outcome'), 'retry');
          await page.getByRole('button', {name:'Try again'}).click();
          await page.locator(`input[name="osmosis-answer"][value="${task.answer}"]`).check();
        } else await page.locator('#osmosis-answer').fill(task.kind === 'number' ? String(task.answer) : 'My response.');
        await page.locator('.osm-task button[type="submit"]').click();
        assert.equal(await page.locator('.osm-feedback').getAttribute('data-outcome'), task.kind === 'written' ? 'review' : 'correct');
        if (task.next) assert.equal(await page.locator('.osm-next-link').count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      }
      await page.goto(`${base}/ocr-biology-a/cells/revise/?lesson=${legacySlug}`);
      await page.waitForURL(`**/ocr-biology-a/module2/${lesson}/#ocr-${lesson}-challenge**`);
      await page.locator('.osm-task').waitFor();
      assert.equal(await page.evaluate(() => localStorage.getItem('keystone-aqa-alevel-biology-v1')), '{"sentinel":true}');
      assert.deepEqual(errors, []);
      console.log(`${lesson}: seven Challenge questions, old-link redirect and AQA isolation passed at ${width}px.`);
      await page.close();
    }
  } finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
}
