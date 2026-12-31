import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {})});
  for (const [width, height] of [[390, 844], [1280, 800]]) {
    const page = await browser.newPage({viewport: {width, height}, hasTouch: width < 500, reducedMotion: 'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    const url = id => `${base}/ks3/lesson/?topic=${id}&guided=1`;
    // The written task is visible in Learn, after the inline checks.
    for (const [id, prompt, model] of [
      ['energy-transfers', /another lamp/i, /4 J.*3 J/i],
      ['electricity', /electromagnet/i, /current.*magnetic field/i],
      ['light-and-sound', /fireworks/i, /more distant firework/i]
    ]) {
      await page.goto(url(id));
      const routes = page.getByRole('navigation', {name: 'Learning routes'});
      assert.equal(await routes.getByRole('link', {name: 'Learn', exact: true}).getAttribute('aria-current'), 'page', `${id}: Learn default`);
      if (id === 'electricity') {
        const teachingB = page.locator('#catchup-evidence .ks3-circuit').filter({hasText: 'Circuit B'}).first();
        assert.equal(await teachingB.locator('circle[cx="136"]').getAttribute('fill'), '#ffdf82', 'Learn shows the closed-circuit lamp lit');
      }
      for (const name of ['Learn', 'Revise', 'Challenge']) {
        assert.equal(new URL(await routes.getByRole('link', {name, exact: true}).getAttribute('href')).searchParams.get('guided'), '1');
      }
      await page.goto(url(id) + '&route=challenge');
      const writing = page.locator('[data-ks3-transfer]');
      if (await page.locator('[data-ks3-challenge]').count()) {
        // Light and sound has an authored step-by-step Challenge (see check-ks3-challenges.mjs).
        // Its written task stays in Learn.
        assert(await page.locator('[data-ks3-challenge]').isVisible(), `${id}: guided Challenge shown`);
        await page.goto(url(id));
        assert.match(await writing.innerText(), prompt, `${id}: original written task in Learn`);
        await writing.getByLabel('Your answer').fill(`${id} draft ${width}`);
        await writing.getByText('Compare your answer', {exact: true}).click();
        assert.match(await writing.innerText(), model, `${id}: original model`);
        await page.goto(url(id) + '&route=challenge');
        assert(await page.getByRole('heading', {name: 'Challenge', exact: true}).isVisible());
        await page.getByRole('button', {name: 'Back to Revise'}).click();
        assert.equal(new URL(page.url()).searchParams.get('guided'), '1');
        assert(await page.locator('.school-check').getByRole('button', {name: 'Check', exact: true}).isVisible());
        continue;
      }
      assert.match(await writing.innerText(), prompt, `${id}: original written task`);
      const draft = `${id} draft ${width}`;
      await writing.getByLabel('Your answer').fill(draft);
      await writing.getByText('Compare your answer', {exact: true}).click();
      assert.match(await writing.innerText(), model, `${id}: original model`);
      await page.reload();
      assert.equal(await writing.getByLabel('Your answer').inputValue(), draft, `${id}: draft restored`);
      assert(await page.getByRole('heading', {name: 'Challenge', exact: true}).isVisible());
      await page.getByRole('button', {name: 'Back to Revise'}).click();
      assert.equal(new URL(page.url()).searchParams.get('guided'), '1');
      assert(await page.locator('.school-check').getByRole('button', {name: 'Check', exact: true}).isVisible());
    }

    // Every task is directly addressable and has a question-specific cue.
    const hints = {
      'energy-transfers': [/light/i, /hot|gone/i, /fan|heating|sound|other effects/i],
      electricity: [/circuit|switch|gap|loop/i, /gap|loop|path/i, /coil|current|circuit/i],
      'light-and-sound': [/faster|travel/i, /sound.*further|further/i, /air|particles|sound|vacuum/i]
    };
    for (const [id, expected] of Object.entries(hints)) {
      for (let i = 0; i < expected.length; i++) {
        await page.goto(url(id) + `&route=revise&task=${i + 1}`);
        const card = page.locator('.school-check');
        assert(await card.getByRole('radio').count() > 0, `${id} task ${i + 1}: direct question`);
        assert(await card.getByRole('button', {name: 'Check', exact: true}).isVisible());
        await card.getByRole('button', {name: 'Hint', exact: true}).click();
        assert(await card.locator('form p').filter({hasText: expected[i]}).first().isVisible(), `${id} task ${i + 1}: relevant hint`);
        assert.equal(await card.locator('[data-learning-feedback=correct]').count(), 0);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${id}: no page overflow`);
      }
    }
    // The lamp comparison keeps its bar chart in Revise.
    await page.goto(url('energy-transfers') + '&route=revise&task=1');
    const lampFigure = page.locator('.school-check figure').first();
    assert(await lampFigure.isVisible(), 'lamp comparison figure visible');
    assert.match((await lampFigure.innerText()) + ' ' + await lampFigure.ariaSnapshot(), /3\s*J[\s\S]*7\s*J[\s\S]*5\s*J/i, 'lamp comparison values');

    // Use keyboard on phone and desktop to preserve a checked answer via Learn.
    await page.goto(url('electricity') + '&route=revise&task=2');
    const card = page.locator('.school-check');
    const answer = card.getByRole('radio', {name: 'Both lamps go out.', exact: true});
    await answer.focus(); await page.keyboard.press('Space');
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const prompt = await card.getByRole('heading').first().innerText();
    const feedback = await card.locator('.school-check-feedback').innerText();
    assert.match(feedback, /gap in the only loop/i);
    await page.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Learn', exact: true}).press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Learn');
    await page.getByRole('button', {name: 'Return to question', exact: true}).press('Enter');
    assert.equal(await card.getByRole('heading').first().innerText(), prompt);
    assert(await answer.isChecked());
    assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), prompt);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('KS3 Energy transfers, Electricity and Light and sound routes passed direct entry, diagrams, hints, written drafts and phone/keyboard return checks.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
