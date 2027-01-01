/* OCR A Learn lessons with question cards: teaching, then a question, in every section; messages once, near the end. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const lessons = ['cells', 'module2'].flatMap(folder => readdirSync('public/ocr-biology-a/' + folder).filter(name => existsSync('public/ocr-biology-a/' + folder + '/' + name + '/learn.js')).map(name => {
  const context = { window: {} };
  vm.runInNewContext(readFileSync('public/ocr-biology-a/' + folder + '/' + name + '/learn.js', 'utf8'), context);
  const data = context.window.OcrLearn;
  return { name, path: folder + '/' + name, data, questions: data.sections.flatMap(section => [section.question, ...(section.also || [])]).filter(Boolean) };
}));
assert.equal(lessons.length, 32, 'Every Module 2 lesson has question cards.');
for (const { name, data } of lessons) {
  assert(data.takeHome.length >= 2 && data.takeHome.length <= 4, name + ': two to four take home messages');
  assert(data.big.ask.endsWith('?') && data.big.model, name + ': an opening question and its model answer');
  let longest = 0;
  const choices = data.sections.filter(section => section.question?.options);
  for (const { title, question } of choices) {
    const where = name + ' / ' + title;
    assert.equal(question.options.length, 4, where + ': four options');
    assert.equal(question.options.filter(option => option.right).length, 1, where + ': one right answer');
    assert(question.hint && question.why, where + ': a hint and an explanation');
    for (const option of question.options) assert(option.right || option.why, where + ': every wrong option says why');
    const right = question.options.find(option => option.right).text.length;
    if (question.options.every(option => option.right || option.text.length < right)) longest++;
  }
  assert(longest <= choices.length / 2, name + ': the right answer must not usually be the longest');
}
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  /* Every lesson is answered on a phone. The other widths check layout, colours and accessibility. */
  for (const { name, path, data, questions } of lessons) for (const [width, colorScheme] of [[390, 'light'], [320, 'dark'], [1280, 'light']]) {
    const full = width === 390, waits = full && path === lessons.find(lesson => lesson.questions[0].options).path;
    const page = await browser.newPage({ viewport: { width, height: 844 }, colorScheme, reducedMotion: 'reduce' }), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(base + '/ocr-biology-a/' + path + '/');
    const cards = page.locator('.ocr-check');
    await cards.first().waitFor();
    assert.equal(await cards.count(), questions.length);
    assert.equal(await page.locator('.ocr-section details').filter({has: page.locator('.ocr-check')}).count(), 0, name + ': no question is hidden in a disclosure');
    assert.equal(await page.locator('#take-home').count(), 1);
    await page.waitForFunction(() => {
      const messages = document.querySelector('#take-home').closest('section'), back = document.querySelector('.ocr-return');
      return messages && back.previousElementSibling === messages;
    });
    assert.equal(await page.locator('.ocr-section .kc-visual, .ocr-section .ocr-photo').count() >= 1, true, name + ' has pictures');
    if (full) for (let i = 0; i < questions.length; i++) {
      const card = cards.nth(i), question = questions[i];
      if (question.points) {
        await card.getByRole('button', { name: 'Show model answer' }).click();
        assert(await card.locator('.ocr-model').isVisible());
        continue;
      }
      const check = card.getByRole('button', { name: 'Check', exact: true });
      await check.click();
      assert.match(await card.getByRole('status').innerText(), question.options ? /Choose an answer first/ : /Enter a number/);
      const right = question.options?.findIndex(option => option.right);
      if (question.options) await card.locator('input[value="' + question.options.findIndex(option => !option.right) + '"]').check();
      else await card.locator('input[type="text"]').fill('999999');
      await check.click();
      assert.match(await card.getByRole('status').innerText(), /Not quite\..*Try again\./s);
      await card.getByRole('button', { name: 'Hint', exact: true }).click();
      assert(await card.locator('.ocr-check-hint').isVisible());
      assert(!(await card.getByRole('button', { name: 'Show answer' }).isVisible()), 'Show answer waits for 10 seconds after Hint.');
      if (i || !waits) {
        if (question.options) await card.locator('input[value="' + right + '"]').check();
        else await card.locator('input[type="text"]').fill(String(question.number));
        await check.click();
        assert(await card.locator('.is-right .learning-feedback').isVisible(), path + ' card ' + i);
      }
    }
    if (waits) {
    await cards.first().getByRole('button', { name: 'Show answer' }).waitFor({ timeout: 15000 });
    await cards.first().getByRole('button', { name: 'Show answer' }).click();
    assert.match(await cards.first().getByRole('status').innerText(), /^Answer:/);
    }
    if (full) {
    await page.locator('.ocr-return textarea').fill('Ink is a mixture.');
    await page.getByRole('button', { name: 'Show model answer' }).click();
    assert(await page.locator('.ocr-return .ocr-model').isVisible());
    /* Pressing Learn again keeps the answers. */
    await page.locator('[data-route="learn"]').click();
    assert.equal(await page.locator('.ocr-return textarea').inputValue(), 'Ink is a mixture.');
    assert.equal(await page.locator('.ocr-check-feedback.is-right').count(), questions.filter(question => !question.points).length);
    }
    await page.locator('#take-home').waitFor();
    /* The fraction script must not split a sentence or a symbol such as Q₁₀. */
    assert.deepEqual(await page.locator('.companion-chunk p').evaluateAll(nodes => nodes.filter(node => /^(Q|C=C)$/m.test(node.innerText)).map(node => node.innerText)), [], name + ': an equation is split');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ' fits ' + width + 'px');
    await page.addScriptTag({ content: axe.source });
    assert.deepEqual(await page.evaluate(async () => (await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => v.id + ': ' + v.nodes[0].html.slice(0, 160))), []);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(name + ' question cards passed at ' + width + 'px, ' + colorScheme + '.');
  }
} finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
