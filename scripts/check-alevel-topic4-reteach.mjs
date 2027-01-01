import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/chromium'});
  for (const width of [320, 1280]) for (const lesson of ['dnachrom', 'rnas', 'chromut', 'meiosis', 'meiosisvar', 'natsel', 'species', 'investdiv', 'sampling']) {
    const page = await browser.newPage({viewport: {width, height: 900}}), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${base}/alevel/#challenge-a4-${lesson}`);
    const tasks = await page.evaluate(lesson => {
      const set = window.ALevelLessonChallenges.set('a4', lesson);
      return set.ids.map(id => ({id, title: set.tasks[id].title, teaching: set.tasks[id].teaching}));
    }, lesson);
    assert.equal(tasks.length, lesson === 'meiosis' ? 8 : 7);
    for (const task of tasks) {
      assert(task.teaching?.includes('<li>'), `${task.id}: task-specific teaching`);
      await page.goto(`${base}/alevel/#challenge-a4-${lesson}?task=${task.id}`);
      await page.waitForFunction(title => document.querySelector('#osm-task-heading')?.textContent === title, task.title);
      const button = page.getByRole('button', {name: 'Reteach', exact: true});
      await button.click();
      const expected = await page.evaluate(html => {const element = document.createElement('div'); element.innerHTML = html; return element.textContent;}, task.teaching);
      assert.equal(await page.locator('#osm-teaching').textContent(), expected, `${task.id}: Reteach text`);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${task.id}: reflows`);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`AQA ${lesson}: ${tasks.length} task-specific Reteach controls passed at ${width}px.`);
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
