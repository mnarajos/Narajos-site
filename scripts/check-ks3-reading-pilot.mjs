import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {})});
const paths = ['/ks3/lesson/?topic=fair-tests', '/ks3/cells/', '/ks3/lesson/?topic=states-of-matter', '/ks3/lesson/?topic=health-and-lifestyle', '/ks3/lesson/?topic=periodic-table', '/ks3/particles/'];
try {
  for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    for (const path of paths) {
      await page.goto(base + path);
      const model = page.locator('.ks3-lesson');
      const check = model.locator('[data-catchup-check]').first();
      await check.waitFor({state: 'visible'});
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${path}: ${width}px overflow`);
      assert.equal(await check.locator('h3[id]').count(), 1, `${path}: check needs a labelled heading`);
      assert.equal(await check.getByRole('radiogroup').count(), 1, `${path}: single-choice group semantics`);
      const reteach = check.getByRole('link', {name: /^Reteach:/});
      assert.equal(await reteach.count(), 1, `${path}: teaching link`);
      if (width === 390) {
        for (const card of await model.locator('[data-catchup-check]').all()) {
          if (!await card.isVisible()) continue;
          const link = card.getByRole('link', {name: /^Reteach:/});
          assert.equal(await link.count(), 1, `${path}: every visible inline check has teaching access`);
          const target = await link.getAttribute('href');
          assert.equal(await page.locator(target).count(), 1, `${path}: Reteach target exists`);
          const wrong = card.locator('button[data-feedback]:not([data-correct])').first();
          const expectedFeedback = await wrong.getAttribute('data-feedback');
          assert(expectedFeedback?.trim(), `${path}: each distractor has feedback`);
          await wrong.click(); await card.getByRole('button', {name: 'Check', exact: true}).click();
          // A wrong answer is named in words and colour, then explained (question box layout, 23 December 2026).
          const said = expectedFeedback.trim().replace(/^Not quite[.!:,]?\s*/i, '');
          assert.equal((await card.locator('.ks3-feedback').innerText()).trim().replace(/\s+/g, ' '), `Not quite. ${said}`.replace(/\s+/g, ' '), `${path}: feedback names the wrong answer and explains the selected distractor`);
          assert.equal(await card.locator('.ks3-feedback').getAttribute('data-checked'), 'wrong', `${path}: wrong feedback is marked`);
          assert.equal(await wrong.getAttribute('data-checked'), 'wrong', `${path}: the chosen option is marked wrong`);
          const row = await card.evaluate(el => { const box = s => { const e = el.querySelector(s); return e && e.offsetParent ? e.getBoundingClientRect().toJSON() : null; }; return {card: el.getBoundingClientRect().width, check: box('.ks3-check-button'), hint: box('.catchup-help > details > summary'), reteach: box('.catchup-help > a')}; });
          assert(row.check.width >= row.card * .8, `${path}: Check spans the question box`);
          if (row.hint && row.reteach) assert(Math.abs(row.hint.y - row.reteach.y) < 4 && Math.abs(row.hint.height - row.reteach.height) < 4, `${path}: Hint and Reteach share one row`);
          if (row.hint) assert(row.hint.height >= 44, `${path}: Hint is at least 44 px to touch`);
        }
      }
      if (width === 390) {
        const session = await page.context().newCDPSession(page);
        const tree = await session.send('Accessibility.getFullAXTree');
        const prompt = await check.locator('h3').innerText();
        assert(tree.nodes.some(n => n.role?.value === 'radiogroup' && n.name?.value === prompt), `${path}: named radio group in accessibility tree`);
        await session.detach();
      }
      await check.locator('button[data-correct]').focus();
      await page.keyboard.press('Enter');
      await check.getByRole('button', {name: 'Check', exact: true}).focus();
      await page.keyboard.press('Enter');
      const feedback = await check.locator('.ks3-feedback').innerText();
      assert(feedback.trim(), `${path}: feedback`);
      await page.getByRole('link', {name: 'Revise', exact: true}).click();
      await page.getByRole('link', {name: 'Learn', exact: true}).click();
      assert.equal(await check.locator('button[data-correct]').getAttribute('aria-checked'), 'true', `${path}: choice restored`);
      assert.equal(await check.locator('.ks3-feedback').innerText(), feedback, `${path}: feedback restored`);
      if (width === 390) {
        await page.reload();
        await check.waitFor({state: 'visible'});
        assert.equal(await check.locator('button[data-correct]').getAttribute('aria-checked'), 'true', `${path}: choice restored after reload`);
        assert.equal(await check.locator('.ks3-feedback').innerText(), feedback, `${path}: feedback restored after reload`);
        await page.goto(base + path + (path.includes('?') ? '&' : '?') + 'route=challenge');
        const writing = page.locator('[data-ks3-transfer] textarea').first();
        const draft = 'A sample answer for this task.';
        await writing.fill(draft);
        await page.reload();
        assert.equal(await writing.inputValue(), draft, `${path}: independent application draft restored`);
      }
    }
    await page.close();
  }
  const directPage = await browser.newPage({reducedMotion: 'reduce'});
  for (const [path, expected] of [
    [paths[0], 'rough and smooth ramps'],
    [paths[1], 'A new microscope image shows a dark nucleus'],
    [paths[2], 'starts to boil'],
    [paths[3], 'Two lunches provide the same amount of energy'],
    [paths[4], 'directly below sodium'],
    [paths[5], 'cylinder with a piston']
  ]) {
    const url = new URL(base + path);
    // The application question is the last of three Revise questions.
    url.searchParams.set('route', 'revise'); url.searchParams.set('task', '3');
    await directPage.goto(url.href);
    const panel = directPage.locator('.school-check-inline');
    assert((await panel.innerText()).includes(expected), `${path}: direct revision task`);
    const first = panel.locator('input[type=radio]').first();
    const selected = await first.getAttribute('value');
    await first.check();
    await panel.getByRole('button', {name: 'Reteach', exact: true}).click();
    await directPage.getByRole('button', {name: 'Return to question', exact: true}).first().click();
    assert.equal(await panel.locator('input[type=radio]:checked').getAttribute('value'), selected, `${path}: Reteach return`);
  }
  await directPage.goto(base + '/ks3/lesson/?topic=fair-tests');
  const ramp = directPage.locator('toy-ramp');
  assert.equal(await ramp.locator('[data-surface]').isVisible(), false, 'secondary ramp controls start hidden');
  await ramp.locator('[data-angle]').selectOption('10');
  await ramp.locator('[data-roll]').click();
  assert.match(await ramp.locator('[data-result]').innerText(), /Distance from the ramp/);
  await ramp.getByText('Explore other settings', {exact: true}).click();
  assert.equal(await ramp.locator('[data-surface]').isVisible(), true, 'secondary ramp controls remain available');
  await directPage.setViewportSize({width: 390, height: 844});
  await directPage.goto(base + '/ks3/lesson/?topic=health-and-lifestyle');
  assert.equal(await directPage.locator('.ks3-food-flow .ks3-flow').evaluate(node => getComputedStyle(node).flexDirection), 'column', 'food-to-cell sequence follows a readable vertical order on phones');
  await directPage.goto(base + '/ks3/particles/');
  assert.equal(await directPage.getByRole('img', {name: 'Blocked bicycle pump'}).count(), 1, 'pump diagram has an accessible name');
  assert.equal(await directPage.getByRole('button', {name: 'Explore freely'}).isVisible(), false, 'free exploration starts after the core explanation');
  await directPage.getByRole('button', {name: 'Start motion'}).click();
  await directPage.getByRole('button', {name: 'Next observation'}).click();
  await directPage.getByRole('button', {name: 'Make the box smaller'}).click();
  assert.match(await directPage.locator('#gas-result').innerText(), /Higher pressure/);
  await directPage.getByText('Explore the model further', {exact: true}).click();
  assert.equal(await directPage.getByLabel('Warmer gas').isVisible(), false, 'secondary conditions stay hidden until free exploration');
  await directPage.getByRole('button', {name: 'Explore freely'}).click();
  assert.equal(await directPage.getByLabel('Warmer gas').isVisible(), true, 'secondary gas controls remain available');
  await directPage.close();
  const page = await browser.newPage({reducedMotion: 'reduce'});
  await page.clock.install();
  await page.goto(base + '/ks3/lesson/?topic=states-of-matter');
  const model = page.locator('ks3-states-model');
  await model.locator('[data-heat]').click();
  await model.locator('[data-heat]').click();
  assert.match(await model.locator('[data-curve-caption]').innerText(), /flat part shows melting/);
  assert.equal(await model.locator('[data-curve-marker]').getAttribute('cy'), '65');
  assert.match(await model.locator('[data-particle-state]').innerText(), /Melting/);
  const explanation = page.locator('.ks3-explanation');
  const meltingHeading = explanation.getByRole('heading', {name: 'Melting at a steady temperature'});
  const betweenMeltingAndCheck = await meltingHeading.evaluate(node => {
    const text = [];
    for (let next = node.nextElementSibling; next && !next.matches('[data-catchup-check]'); next = next.nextElementSibling) text.push(next.textContent);
    return text.join(' ');
  });
  assert.doesNotMatch(betweenMeltingAndCheck, /Gas particles spread|More space between particles allows compression/, 'melting explanation must not show the unrelated compression figure');
  const card = page.locator('.ks3-lesson [data-catchup-check]').first();
  const firstRadio = card.getByRole('radio').first();
  await firstRadio.focus(); await page.keyboard.press('ArrowDown');
  assert.equal(await card.getByRole('radio').nth(1).getAttribute('aria-checked'), 'true', 'arrow keys select the next choice');
  await card.getByText('Hint', {exact: true}).click();
  // The browser dispatches the native details toggle asynchronously.
  await new Promise(resolve => setTimeout(resolve, 50));
  const help = card.getByText('Show answer', {exact: true});
  assert.equal(await help.isVisible(), false);
  await page.clock.fastForward(10000);
  assert.equal(await help.isVisible(), true);
  await help.click();
  assert.match(await card.innerText(), /fixed positions/);
  const cdp = await page.context().newCDPSession(page);
  const tree = await cdp.send('Accessibility.getFullAXTree');
  assert(tree.nodes.some(n => ['img', 'image'].includes(n.role?.value) && n.name?.value === 'Heating ice and water'), 'heating graph has an accessible name');
  assert(tree.nodes.some(n => n.role?.value === 'heading' && n.name?.value?.includes('Why doesn’t ice get warmer')), 'enquiry is exposed as a heading');
  await page.close();
  console.log('KS3 pilot widths, keyboard checks, route return and melting graph passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
