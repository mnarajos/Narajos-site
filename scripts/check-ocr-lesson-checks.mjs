/* OCR A Learn lessons with question cards: teaching, then a question, in every section; messages once, near the end. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const root = 'public/ocr-biology-a/module2/';
const lessons = readdirSync(root).filter(name => existsSync(root + name + '/lesson.js')).flatMap(name => {
  const context = { window: {} };
  vm.runInNewContext(readFileSync(root + name + '/lesson.js', 'utf8'), context);
  const data = Object.values(context.window).find(value => value?.sections?.[0]?.question);
  return data ? [{ name, data }] : [];
});
assert(lessons.length > 0, 'At least one lesson uses question cards.');
for (const { name, data } of lessons) {
  assert(data.takeHome.length >= 2 && data.takeHome.length <= 4, name + ': two to four take home messages');
  assert(data.big.ask.endsWith('?') && data.big.model, name + ': an opening question and its model answer');
  let longest = 0;
  for (const { title, question } of data.sections) {
    const where = name + ' / ' + title;
    assert.equal(question.options.length, 4, where + ': four options');
    assert.equal(question.options.filter(option => option.right).length, 1, where + ': one right answer');
    assert(question.hint && question.why, where + ': a hint and an explanation');
    for (const option of question.options) assert(option.right || option.why, where + ': every wrong option says why');
    const right = question.options.find(option => option.right).text.length;
    if (question.options.every(option => option.right || option.text.length < right)) longest++;
  }
  assert(longest <= data.sections.length / 2, name + ': the right answer must not usually be the longest');
}
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  for (const { name, data } of lessons) for (const [width, colorScheme] of [[320, 'light'], [390, 'dark'], [1280, 'light']]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, colorScheme, reducedMotion: 'reduce' }), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(base + '/ocr-biology-a/module2/' + name + '/');
    const cards = page.locator('.ocr-check');
    await cards.first().waitFor();
    assert.equal(await cards.count(), data.sections.length);
    assert.equal(await page.locator('#take-home').count(), 1);
    await page.waitForFunction(() => {
      const messages = document.querySelector('#take-home').closest('section'), back = document.querySelector('.ocr-return');
      return messages && back.previousElementSibling === messages;
    });
    for (let i = 0; i < data.sections.length; i++) {
      const card = cards.nth(i), options = data.sections[i].question.options;
      const check = card.getByRole('button', { name: 'Check', exact: true });
      await check.click();
      assert.match(await card.getByRole('status').innerText(), /Choose an answer first/);
      const wrong = options.findIndex(option => !option.right), right = options.findIndex(option => option.right);
      await card.locator('input[value="' + wrong + '"]').check();
      await check.click();
      assert.match(await card.getByRole('status').innerText(), /Not quite\..*Try again\./s);
      await card.getByRole('button', { name: 'Hint', exact: true }).click();
      assert(await card.locator('.ocr-check-hint').isVisible());
      assert(!(await card.getByRole('button', { name: 'Show answer' }).isVisible()), 'Show answer waits for 10 seconds after Hint.');
      if (i) { await card.locator('input[value="' + right + '"]').check(); await check.click(); assert(await card.locator('.is-right .learning-feedback').isVisible()); }
    }
    await cards.first().getByRole('button', { name: 'Show answer' }).waitFor({ timeout: 15000 });
    await cards.first().getByRole('button', { name: 'Show answer' }).click();
    assert.match(await cards.first().getByRole('status').innerText(), /^Answer:/);
    await page.locator('.ocr-return textarea').fill('Ink is a mixture.');
    await page.getByRole('button', { name: 'Show model answer' }).click();
    assert(await page.locator('.ocr-model').isVisible());
    /* Pressing Learn again keeps the answers. */
    await page.locator('[data-route="learn"]').click();
    assert.equal(await page.locator('.ocr-return textarea').inputValue(), 'Ink is a mixture.');
    assert.equal(await page.locator('.ocr-check-option.is-right').count(), data.sections.length);
    assert(await page.locator('#take-home').isVisible());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ' fits ' + width + 'px');
    await page.addScriptTag({ content: axe.source });
    assert.deepEqual(await page.evaluate(async () => (await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => v.id + ': ' + v.nodes[0].html.slice(0, 160))), []);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(name + ' question cards passed at ' + width + 'px, ' + colorScheme + '.');
  }
} finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
