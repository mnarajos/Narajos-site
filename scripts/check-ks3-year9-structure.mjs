import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {year9} from '../public/assets/school-catchup-year9.js';
import {openReadFirstQuestions, QUESTION_CARDS} from './read-first-helpers.mjs';

const ids = ['enzymes', 'ionic-conduction', 'molecular-melting'];
const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    await page.clock.install();
    await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const id of ids) {
      await page.goto(`${base}/science-catch-up/lesson/?topic=${id}`);
      const lesson = page.locator('.ks3-lesson');
      await lesson.getByRole('heading', {name: year9[id].hook, exact: true}).waitFor();
      await openReadFirstQuestions(page);
      const cards = lesson.locator(QUESTION_CARDS);
      assert.equal(await cards.count(), year9[id].steps.length, `${id}: guided checks retained`);
      const practice = lesson.locator('[data-ks3-transfer]');
      assert.equal(await practice.count(), 1);
      assert(await practice.getByText('Try it yourself', {exact: true}).isVisible());
      assert(await practice.evaluate(el => !!(el.compareDocumentPosition(el.parentElement.querySelector('.school-completion')) & Node.DOCUMENT_POSITION_FOLLOWING)));
      const compare = practice.locator('details').filter({hasText: 'Compare your explanation'});
      assert.equal(await compare.evaluate(el => el.open), false, `${id}: model concealed`);
      const draft = `My independent explanation for ${id}`;
      await practice.getByLabel('Your answer').fill(draft);
      for (const [index, card] of (await cards.all()).entries()) {
        const wrong = card.locator('button[data-feedback]:not([data-correct])').first();
        await wrong.focus(); await page.keyboard.press('Enter');
        await card.getByRole('button', {name: 'Check', exact: true}).click();
        assert.match(await card.locator('.ks3-feedback').innerText(), /Not quite/i, `${id}: wrong feedback`);
        const hint = card.locator('summary').filter({hasText: /^Hint$/});
        await hint.evaluate(el => el.closest('details').addEventListener('toggle', event => { event.currentTarget.dataset.testToggled = 'true'; }, {once: true}));
        await hint.focus(); await page.keyboard.press('Enter');
        await card.locator('details[data-test-toggled="true"]').waitFor();
        assert(await card.locator('details').first().evaluate(el => el.open));
        assert.equal(await card.locator('summary').filter({hasText: /^Show answer$/}).isVisible(), false);
        if (index === 0) {
          await page.clock.fastForward(10000);
          const answer = card.locator('summary').filter({hasText: /^Show answer$/});
          assert(await answer.isVisible(), `${id}: answer available after Hint`);
          await answer.focus(); await page.keyboard.press('Enter');
          assert(await answer.locator('..').evaluate(el => el.open), `${id}: answer opens by keyboard`);
        }
        await card.getByRole('link', {name: /^Reteach/}).click();
        assert((await page.evaluate(() => location.hash)).startsWith('#'), `${id}: Reteach targets teaching`);
        assert.match(await card.locator('.ks3-feedback').innerText(), /Not quite/i, `${id}: feedback retained during Reteach`);
        await card.locator('button[data-correct]').click();
        await card.getByRole('button', {name: 'Check', exact: true}).click();
        assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1, `${id}: retry checked`);
        // Questions in one frame show one at a time: Continue brings in the next.
        const proceed = card.getByRole('button', {name: 'Continue', exact: true});
        if (await proceed.isVisible()) await proceed.click();
      }
      const savedAnswer = await cards.first().locator('[role=radio][aria-checked=true]').innerText();
      await page.reload();
      assert.equal(await lesson.locator(QUESTION_CARDS).first().locator('[role=radio][aria-checked=true]').innerText(), savedAnswer, `${id}: check restored`);
      assert.equal(await practice.getByLabel('Your answer').inputValue(), draft, `${id}: draft restored`);
      assert.equal(await compare.evaluate(el => el.open), false, `${id}: model remains concealed after reload`);
      await page.locator('.school-breadcrumb').click();
      await page.goBack();
      assert.equal(await practice.getByLabel('Your answer').inputValue(), draft, `${id}: draft retained on return`);
      await compare.locator('summary').focus(); await page.keyboard.press('Enter');
      assert.equal(await compare.evaluate(el => el.open), true, `${id}: keyboard review`);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${id}: no page overflow at ${width}`);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Year 9 lesson enquiries, independent writing, checks, support, retry and restoration passed at 390 and 1280 px.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
