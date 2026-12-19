import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {year9} from '../public/assets/school-catchup-year9.js';
import {openReadFirstQuestions, QUESTION_CARDS} from './read-first-helpers.mjs';

const ids = ['cell-structures', 'osmosis', 'active-transport', 'mitosis', 'atomic-number', 'periodic-table', 'energy-stores', 'energy-transfer', 'gas-exchange'];
const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    await page.clock.install();
    await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    for (const id of ids) {
      await page.goto(`${base}/science-catch-up/lesson/?topic=${id}`);
      const lesson = page.locator('.ks3-lesson');
      if (year9[id].sectioned) {
        // Model layout: the page opens with its title only; the key idea comes with the sections.
        await lesson.locator('[data-catchup-check]').first().waitFor({state: 'attached'});
      } else {
        await lesson.getByRole('heading', {name: year9[id].hook, exact: true}).waitFor();
        const intro = lesson.locator('p').filter({hasText: year9[id].idea}).first();
        assert(await intro.isVisible(), `${id}: key idea visible`);
        assert(await intro.evaluate(el => !!(el.compareDocumentPosition(el.parentElement.querySelector('.school-evidence-visual')) & Node.DOCUMENT_POSITION_FOLLOWING)), `${id}: idea precedes its opening model`);
      }
      await openReadFirstQuestions(page);
      // Key points (text between ** in the lesson data) show as bold, underlined text, never as asterisks.
      const wanted = year9[id].steps.filter(step => step.teach?.[1].includes('**')).length;
      if (wanted) assert((await lesson.locator('strong.key-point').count()) >= wanted, `${id}: key points shown`);
      assert.equal(await lesson.evaluate(el => el.textContent.includes('**')), false, `${id}: no stray asterisks`);
      assert.equal(await lesson.locator('strong.key-point').first().evaluate(el => getComputedStyle(el).textDecorationLine).catch(() => 'underline'), 'underline', `${id}: key point underlined`);
      const cards = lesson.locator(QUESTION_CARDS);
      assert.equal(await cards.count(), year9[id].steps.length, `${id}: checks retained`);
      for (const [index, card] of (await cards.all()).entries()) {
        await card.locator('button[data-feedback]:not([data-correct])').first().focus(); await page.keyboard.press('Enter');
        await card.getByRole('button', {name: 'Check', exact: true}).click();
        assert.match(await card.locator('.ks3-feedback').innerText(), /Not quite/i, `${id}: incorrect feedback`);
        const hint = card.locator('summary').filter({hasText: /^Hint$/});
        await hint.evaluate(el => el.closest('details').addEventListener('toggle', event => { event.currentTarget.dataset.testToggled = 'true'; }, {once: true}));
        await hint.focus(); await page.keyboard.press('Enter');
        await card.locator('details[data-test-toggled="true"]').waitFor();
        const answer = card.locator('summary').filter({hasText: /^Show answer$/});
        assert.equal(await answer.isVisible(), false, `${id}: answer initially concealed`);
        if (index === 0) { await page.clock.fastForward(10000); assert(await answer.isVisible(), `${id}: answer follows Hint`); }
        await card.getByRole('link', {name: /^Reteach/}).click();
        assert.match(await card.locator('.ks3-feedback').innerText(), /Not quite/i, `${id}: Reteach retains response and feedback`);
        await card.locator('button[data-correct]').click(); await card.getByRole('button', {name: 'Check', exact: true}).click();
        assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1, `${id}: retry`);
      }
      const selected = await cards.first().locator('[aria-checked=true]').innerText();
      if (id === 'gas-exchange') {
        const practice = lesson.locator('[data-ks3-transfer]');
        assert(await practice.isVisible());
        await practice.getByLabel('Your answer').fill('An independent explanation');
        assert.equal(await practice.locator('details').filter({hasText: 'Compare your explanation'}).evaluate(el => el.open), false);
        const areaModel = lesson.getByText('Alveoli give a large surface area', {exact: true});
        assert(await areaModel.evaluate(el => {
          const first = document.querySelector('#catchup-q1').closest('[data-catchup-check]');
          const second = document.querySelector('#catchup-q2').closest('[data-catchup-check]');
          return !!(first.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) &&
            !!(el.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
        }), 'surface-area model follows the first check and precedes its application');
      }
      if (id === 'cell-structures') {
        const input = lesson.locator('.school-transfer textarea');
        await input.fill('Ribosomes make proteins.');
        assert.equal(await lesson.locator('.model-answer').count(), 0);
        await lesson.getByRole('button', {name: 'Show model answer'}).click();
        assert(await lesson.locator('.model-answer').first().isVisible());
      }
      if (id === 'periodic-table') {
        const reference = lesson.locator('details').filter({hasText: 'Explore the full periodic table (optional)'});
        assert.equal(await reference.evaluate(el => el.open), false);
        assert(await reference.locator('.catchup-element').count() === 118);
        await reference.locator('summary').focus(); await page.keyboard.press('Enter');
        assert.equal(await reference.evaluate(el => el.open), true);
      }
      await page.reload();
      assert.equal(await cards.first().locator('[aria-checked=true]').innerText(), selected, `${id}: checked response restored`);
      if (id === 'gas-exchange') assert.equal(await lesson.locator('[data-ks3-transfer]').getByLabel('Your answer').inputValue(), 'An independent explanation');
      if (id === 'cell-structures') assert.equal(await lesson.locator('.school-transfer textarea').first().inputValue(), 'Ribosomes make proteins.');
      const breadcrumb = page.locator('.school-breadcrumb');
      await breadcrumb.evaluate(link => link.scrollIntoView({block: 'center', behavior: 'instant'}));
      await breadcrumb.click();
      await page.waitForURL(base + '/science-catch-up/?year=9');
      await page.goBack();
      assert.equal(await cards.first().locator('[aria-checked=true]').innerText(), selected, `${id}: return retains response`);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${id}: no page overflow at ${width}`);
    }
    assert.deepEqual(errors, []); await page.close();
  }
  console.log('Nine Year 9 enquiries, opening models, checks, support, retry and restoration passed at 390 and 1280 px.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
