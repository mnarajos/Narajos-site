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
    for (const [id, writingPrompt, model] of [
      ['forces', '70 N', '40 N to the right'],
      ['work-done', '50 N', '150 J']
    ]) {
      await page.goto(url(id));
      if (id === 'work-done') {
        const worked = page.locator('.school-worked-example').filter({hasText: 'Find the work done on Trolley A'});
        assert.match(await worked.innerText(), /Both trolleys are pushed with 10 N/);
        assert.match(await worked.innerText(), /Trolley A · 2 m/);
        assert.match(await worked.innerText(), /Trolley B · 4 m/);
        assert.doesNotMatch(await worked.innerText(), /1 m travelled/);
      }
      const routes = page.getByRole('navigation', {name: 'Learning routes'});
      assert.equal(await routes.getByRole('link', {name: 'Learn', exact: true}).getAttribute('aria-current'), 'page');
      for (const name of ['Learn', 'Revise', 'Challenge (in development)']) {
        const target = new URL(await routes.getByRole('link', {name, exact: true}).getAttribute('href'));
        assert.equal(target.searchParams.get('guided'), '1', `${id}: ${name} keeps guided context`);
      }
      await page.getByText('More practice', {exact: true}).click();
      const guided = page.locator('[data-ks3-guided-practice]');
      assert(await guided.locator('.school-guided-prompt').isVisible(), `${id}: authored guided cue`);
      await guided.locator('button[data-correct]').click();
      await guided.getByRole('button', {name: 'Check', exact: true}).click();
      assert.equal(await guided.locator('[data-learning-feedback=correct]').count(), 1, `${id}: guided answer checked`);
      if (id === 'forces') {
        const followUp = page.locator('[data-ks3-follow-up]');
        assert.match(await followUp.innerText(), /skateboard.*50 N.*20 N/i);
        await followUp.getByRole('button', {name: 'It speeds up. The resultant force is 30 N to the right.', exact: true}).click();
        await followUp.getByRole('button', {name: 'Check', exact: true}).click();
        assert.match(await followUp.getByRole('status').innerText(), /50 − 20 = 30/);
      }
      const writing = page.locator('[data-ks3-transfer]');
      assert.match(await writing.innerText(), new RegExp(writingPrompt));
      const draft = `My ${id} draft at ${width}`;
      await writing.getByLabel('Your answer').fill(draft);
      await writing.getByText('Compare your answer', {exact: true}).click();
      assert((await writing.innerText()).includes(model), `${id}: authored model`);
      await page.reload();
      await page.getByText('More practice', {exact: true}).click();
      assert.equal(await writing.getByLabel('Your answer').inputValue(), draft, `${id}: draft restored`);
      await page.goto(url(id) + '&route=challenge');
      assert(await page.getByRole('heading', {name: 'Site in development'}).isVisible());
      await page.getByRole('button', {name: 'Back to Revise'}).click();
      assert.equal(new URL(page.url()).searchParams.get('guided'), '1');
      assert(await page.locator('.school-check').getByRole('button', {name: 'Check', exact: true}).isVisible());
    }

    // Zero resultant does not mean an already-moving cyclist stops.
    await page.goto(url('forces') + '&route=revise&task=1');
    let card = page.locator('.school-check');
    await card.getByRole('radio', {name: 'The cyclist stops.', exact: true}).check();
    await card.getByRole('button', {name: 'Check', exact: true}).click();
    assert.match(await card.locator('.school-check-feedback').innerText(), /already moving|motion stays the same/i);
    await card.getByRole('radio', {name: 'It stays the same.', exact: true}).check();
    await card.getByRole('button', {name: 'Check', exact: true}).click();
    assert.match(await card.locator('.school-check-feedback').innerText(), /equal.*does not speed up or slow down/i);

    // Directly open the changed-force question: its own diagram must show the
    // force magnitudes and travel direction without revealing the solution.
    await page.goto(url('forces') + '&route=revise&task=2');
    card = page.locator('.school-check');
    assert.match(await card.getByRole('heading').first().innerText(), /forward force drops to 20 N/i);
    const forceFigure = card.locator('figure').first();
    assert(await forceFigure.isVisible());
    const forceText = await forceFigure.innerText();
    const forceAlt = await forceFigure.locator('[role=img], svg, img').first().getAttribute('aria-label') || '';
    assert.match(forceText + forceAlt, /40\s*(?:N|newton)/i);
    assert.match(forceText + forceAlt, /20\s*(?:N|newton)/i);
    assert.match(forceText + forceAlt, /direction of travel|moving right/i);
    const hint = card.getByRole('button', {name: 'Hint', exact: true});
    await hint.focus();
    await page.keyboard.press('Enter');
    assert.match(await card.innerText(), /compare|subtract|direction/i);
    assert.equal(await card.locator('[data-learning-feedback=correct]').count(), 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'phone layout fits');
    await card.getByRole('button', {name: 'Reteach', exact: true}).press('Enter');
    const separateExample = page.locator('.school-worked-example').filter({hasText: 'A different unequal-force example'});
    assert.match(await separateExample.innerText(), /35 N.*25 N.*10 N/i);
    await page.getByRole('button', {name: 'Return to question', exact: true}).first().press('Enter');
    assert.match(await card.getByRole('heading').first().innerText(), /forward force drops to 20 N/i);
    assert.equal(await card.locator('[data-learning-feedback=correct]').count(), 0);

    // A checked cart response survives Learn, Reteach and Back. Focus moves to
    // the relevant heading when navigating via keyboard.
    await page.goto(url('work-done') + '&route=revise&task=1');
    card = page.locator('.school-check');
    const cartFigure = card.locator('figure').first();
    assert(await cartFigure.isVisible());
    const cartText = await cartFigure.innerText();
    const cartDiagram = cartFigure.locator('[role=img], svg, img').first();
    const cartAlt = await cartDiagram.count() ? await cartDiagram.getAttribute('aria-label') || '' : '';
    assert.match(cartText + cartAlt, /10\s*N/i);
    assert.match(cartText + cartAlt, /4\s*m/i);
    assert.match(await card.innerText(), /direction|along|push/i);
    const answer = card.getByRole('radio', {name: '40 J', exact: true});
    await answer.focus(); await page.keyboard.press('Space');
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const prompt = await card.getByRole('heading').first().innerText();
    const feedback = await card.locator('.school-check-feedback').innerText();
    assert.match(feedback, /40 J/);
    await page.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Learn', exact: true}).press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Learn', 'focus moves to Learn');
    await page.getByRole('button', {name: 'Return to question', exact: true}).press('Enter');
    assert.equal(await card.getByRole('heading').first().innerText(), prompt);
    assert(await answer.isChecked());
    assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), prompt, 'focus returns to question');
    await card.getByRole('button', {name: 'Reteach'}).press('Enter');
    await page.getByRole('button', {name: 'Return to question', exact: true}).first().press('Enter');
    assert(await answer.isChecked());
    assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);
    await card.getByRole('button', {name: 'Continue', exact: true}).press('Enter');
    assert.match(await card.innerText(), /10 N.*direction.*Trolley A moves 2 m.*Trolley B moves 4 m/i, 'direct cart comparison retains context');
    assert(await card.locator('figure').first().isVisible(), 'cart comparison keeps diagram');
    await card.getByRole('button', {name: 'Back', exact: true}).press('Enter');
    assert(await answer.isChecked());
    assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);

    // Every enabled route has task-specific hints, including the two original
    // lessons; directly linked tasks must not fall back to another topic's cue.
    await page.evaluate(() => sessionStorage.clear());
    const expectedHints = {
      'journey-speed': [/15 m distance/i, /taking less time/i, /20 ÷ 4/i],
      'balanced-moments': [/distance from the pivot/i, /left moment/i, /40 × 1/i],
      forces: [/zero resultant/i, /20 N forwards.*40 N backwards/i, /30 N friction.*70 N pull/i],
      'work-done': [/Trolley B.s distance.*joules/i, /same force.*distances/i, /12 N.*5 m.*joules/i]
    };
    for (const [id, hints] of Object.entries(expectedHints)) {
      for (const [index, expected] of hints.entries()) {
        await page.goto(url(id) + `&route=revise&task=${index + 1}`);
        const question = page.locator('.school-check');
        await question.getByRole('button', {name: 'Hint', exact: true}).click();
        assert(await question.locator('form p').filter({hasText: expected}).first().isVisible(), `${id} task ${index + 1}: specific hint`);
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Forces and Work done routes passed desktop and phone direct entry, diagrams, support, keyboard, return and draft checks.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
