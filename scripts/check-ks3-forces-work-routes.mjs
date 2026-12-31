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
      for (const name of ['Learn', 'Revise', 'Challenge']) {
        const target = new URL(await routes.getByRole('link', {name, exact: true}).getAttribute('href'));
        assert.equal(target.searchParams.get('guided'), '1', `${id}: ${name} keeps guided context`);
      }
      // Learn checks sit inline beside the teaching and are marked as questions.
      const inline = page.locator('.ks3-lesson [data-catchup-check]');
      // Forces has one extra check for its Big Picture Question.
      assert.equal(await inline.count(), id === 'forces' ? 3 : 2, `${id}: inline checks`);
      const second = inline.nth(1);
      assert.equal((await second.locator('.ks3-question-label').innerText()).trim(), 'Question');
      await second.locator('button[data-correct]').click();
      await second.getByRole('button', {name: 'Check', exact: true}).click();
      assert.equal(await second.locator('[data-learning-feedback=correct]').count(), 1, `${id}: inline answer checked`);
      if (id === 'forces') {
        await page.goto(url(id) + '&route=revise&task=3');
        const followUp = page.locator('.school-check');
        assert.match(await followUp.innerText(), /skateboard.*50 N.*20 N/i);
        await followUp.getByRole('radio', {name: 'It speeds up. The resultant force is 30 N to the right.', exact: true}).check();
        await followUp.getByRole('button', {name: 'Check', exact: true}).click();
        assert.match(await followUp.locator('.school-check-feedback').innerText(), /50 − 20 = 30/);
        await page.goto(url(id));
        // Pilot: "Back to the big question" is a written answer with point-by-point self-review.
        const plenary = page.locator('[data-ks3-big-question]');
        await plenary.getByRole('button', {name: 'Compare with the model points', exact: true}).click();
        assert.equal((await plenary.locator('.ks3-big-message').innerText()).trim(), 'Write your answer first.');
        assert.equal(await plenary.locator('.ks3-big-point').count(), 0, 'model points stay hidden until an answer is written');
        await plenary.getByLabel('Your answer').fill('The chair pushes up as hard as gravity pulls down.');
        await plenary.getByRole('button', {name: 'Compare with the model points', exact: true}).click();
        assert.equal(await plenary.locator('.ks3-big-point').count(), 3, 'three model points');
        await plenary.getByRole('checkbox').nth(0).check();
        await plenary.getByRole('button', {name: 'Finish self-review', exact: true}).click();
        assert.match(await plenary.locator('.ks3-big-result').innerText(), /You ticked 1 of 3 points/);
        await page.reload();
        assert.equal(await page.locator('[data-ks3-big-question] textarea').inputValue(), 'The chair pushes up as hard as gravity pulls down.', 'the answer is kept on return');
        assert.equal(await page.locator('[data-ks3-big-question] input:checked').count(), 1, 'the tick is kept on return');
      }
      await page.goto(url(id) + '&route=challenge');
      const writing = page.locator('[data-ks3-transfer]');
      assert.match(await writing.innerText(), new RegExp(writingPrompt));
      const draft = `My ${id} draft at ${width}`;
      await writing.getByLabel('Your answer').fill(draft);
      await writing.getByText('Compare your answer', {exact: true}).click();
      assert((await writing.innerText()).includes(model), `${id}: authored model`);
      await page.reload();
      assert.equal(await writing.getByLabel('Your answer').inputValue(), draft, `${id}: draft restored`);
      assert(await page.getByRole('heading', {name: 'Challenge', exact: true}).isVisible());
      await page.getByRole('button', {name: 'Back to Revise'}).click();
      assert.equal(new URL(page.url()).searchParams.get('guided'), '1');
      assert(await page.locator('.school-check').getByRole('button', {name: 'Check', exact: true}).isVisible());
    }

    // Revise asks new questions. Balanced forces on a moving bicycle.
    await page.goto(url('forces') + '&route=revise&task=1');
    let card = page.locator('.school-check');
    assert.match(await card.getByRole('heading').first().innerText(), /steady speed.*straight/i);
    await card.getByRole('radio', {name: 'The forward force must be bigger', exact: true}).check();
    await card.getByRole('button', {name: 'Check', exact: true}).click();
    assert.match(await card.locator('.school-check-feedback').innerText(), /speed up/i);
    await card.getByRole('radio', {name: 'The forward and backward forces balance', exact: true}).check();
    await card.getByRole('button', {name: 'Check', exact: true}).click();
    assert.match(await card.locator('.school-check-feedback').innerText(), /resultant force is zero/i);

    // The crate question: hint, then Reteach opens the unequal-force example
    // and returns to the same question.
    await page.goto(url('forces') + '&route=revise&task=2');
    card = page.locator('.school-check');
    assert.match(await card.getByRole('heading').first().innerText(), /crate.*70 N.*30 N/i);
    const hint = card.getByRole('button', {name: 'Hint', exact: true});
    await hint.focus();
    await page.keyboard.press('Enter');
    assert.match(await card.innerText(), /sizes of the forces/i);
    assert.equal(await card.locator('[data-learning-feedback=correct]').count(), 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'phone layout fits');
    await card.getByRole('button', {name: 'Reteach', exact: true}).press('Enter');
    const separateExample = page.locator('.school-worked-example').filter({hasText: 'A different unequal-force example'});
    assert.match(await separateExample.innerText(), /35 N.*25 N.*10 N/i);
    await page.getByRole('button', {name: 'Return to question', exact: true}).first().press('Enter');
    assert.match(await card.getByRole('heading').first().innerText(), /crate/i);
    assert.equal(await card.locator('[data-learning-feedback=correct]').count(), 0);

    // A checked response survives Learn, Reteach and Back. Focus moves to
    // the relevant heading when navigating via keyboard.
    await page.goto(url('work-done') + '&route=revise&task=1');
    card = page.locator('.school-check');
    assert.match(await card.getByRole('heading').first().innerText(), /2 m.*4 m/i);
    const answer = card.getByRole('radio', {name: 'It doubles', exact: true});
    await answer.focus(); await page.keyboard.press('Space');
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const prompt = await card.getByRole('heading').first().innerText();
    const feedback = await card.locator('.school-check-feedback').innerText();
    assert.match(feedback, /force × distance/);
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
    assert.match(await card.getByRole('heading').first().innerText(), /wall does not move/i);
    await card.getByRole('button', {name: 'Back', exact: true}).press('Enter');
    assert(await answer.isChecked());
    assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);

    // Every enabled route has task-specific hints, including the two original
    // lessons; directly linked tasks must not fall back to another topic's cue.
    await page.evaluate(() => sessionStorage.clear());
    const expectedHints = {
      'journey-speed': [/120\s*(?:÷\s*)?20/, /total distance/i, /in one second/i],
      'balanced-moments': [/12 × 1/, /20 × 1/, /moment for each side/i, /Multiply each force/i],
      forces: [/zero resultant force/i, /sizes of the forces/i, /Subtract the smaller force/i],
      'work-done': [/force × distance/i, /Does the wall move/i, /Multiply the force by the distance/i]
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
