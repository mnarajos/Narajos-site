import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {})});
const errors = [];
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, hasTouch: true, reducedMotion: 'reduce'});
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  await page.clock.install();
  await page.goto(base + '/ks3/');
  for (const id of ['journey-speed', 'balanced-moments']) {
    const lesson = page.locator(`a[href*="topic=${id}"]`).first();
    const href = await lesson.getAttribute('href');
    assert.equal(new URL(href, base).searchParams.get('guided'), '1', `${id}: topic link keeps guided mode`);
  }
  for (const id of ['journey-speed', 'balanced-moments']) {
    const url = base + '/ks3/lesson/?topic=' + id + '&guided=1';
    await page.goto(url);
    const routes = page.getByRole('navigation', {name: 'Learning routes'});
    assert.equal(await routes.getByRole('link', {name: 'Learn', exact: true}).getAttribute('aria-current'), 'page', `${id}: Learn defaults`);
    assert.equal(await page.getByRole('link', {name: 'KS3 topics', exact: true}).getAttribute('href'), '/ks3/');
    for (const label of ['Learn', 'Revise', 'Challenge']) {
      const target = new URL(await routes.getByRole('link', {name: label, exact: true}).getAttribute('href'), base);
      assert.equal(target.searchParams.get('guided'), '1', `${id}: ${label} retains guided mode`);
      assert.equal(target.searchParams.get('topic'), id);
    }
    await page.goto(url + '&route=revise');
    const card = page.locator('.school-check');
    await card.getByRole('heading').first().waitFor();
    assert(await card.getByRole('button', {name: 'Check', exact: true}).isVisible(), `${id}: direct Revise opens a question`);
    const heading = await card.getByRole('heading').first().innerText();
    const wrong = id === 'journey-speed' ? '0.17 m/s' : '6 m from the pivot';
    const correct = id === 'journey-speed' ? '6 m/s' : '2 m from the pivot';
    if (id === 'balanced-moments') assert(await card.locator('svg, img, figure, [role=img]').count(), 'Moments question has its visual');
    const radio = card.getByRole('radio', {name: wrong, exact: true});
    await radio.focus();
    await page.keyboard.press('Space');
    assert(await radio.isChecked(), `${id}: keyboard selection`);
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    const feedback = card.locator('.school-check-feedback');
    const checkedFeedback = await feedback.innerText();
    assert(checkedFeedback.trim(), `${id}: checked feedback`);
    await card.getByText('Reteach', {exact: true}).press('Enter');
    await page.getByRole('button', {name: 'Return to question', exact: true}).first().press('Enter');
    assert.equal(await card.getByRole('heading').first().innerText(), heading, `${id}: same question after Reteach`);
    assert(await radio.isChecked(), `${id}: selection preserved`);
    assert.equal(await feedback.innerText(), checkedFeedback, `${id}: feedback preserved`);
    await card.getByRole('button', {name: 'Hint', exact: true}).press('Enter');
    const help = card.getByRole('button', {name: 'Show answer'});
    assert.equal(await help.isVisible(), false, `${id}: Help waits after Hint`);
    await page.clock.fastForward(10000);
    await help.tap();
    assert.match(await card.innerText(), /Answer:/, `${id}: Show answer gives explanation`);
    const right = card.getByRole('radio', {name: correct, exact: true});
    await right.check();
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    assert.equal(await feedback.locator('[data-learning-feedback=correct]').count(), 1, `${id}: correct feedback`);
    if (id === 'balanced-moments') await feedback.locator('.frac-eq').first().waitFor();
    // Units formatting also runs after feedback is drawn; check the settled sentence.
    await page.waitForTimeout(500);
    const correctFeedback = await feedback.innerText();
    if (id === 'balanced-moments') assert.match(correctFeedback, /Moment = force × distance\. 12 × 1/, `${id}: the sentence keeps its layout after formatting`);
    await card.getByRole('button', {name: 'Reteach', exact: true}).press('Enter');
    await page.getByRole('button', {name: 'Return to question', exact: true}).first().press('Enter');
    assert(await right.isChecked(), `${id}: correct selection preserved`);
    if (id === 'balanced-moments') await feedback.locator('.frac-eq').first().waitFor();
    assert.equal(await feedback.innerText(), correctFeedback, `${id}: correct feedback preserved`);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${id}: phone page fits`);
    await page.goto(url + '&route=revise&task=2');
    const second = page.locator('.school-check');
    await second.getByRole('heading').first().waitFor();
    assert.notEqual(await second.getByRole('heading').first().innerText(), heading, `${id}: direct second question`);
    await page.getByRole('button', {name: 'Back', exact: true}).press('Enter');
    assert.equal(await page.locator('.school-check').getByRole('heading').first().innerText(), heading, `${id}: Back restores question`);
    assert(await page.locator('.school-check').getByRole('radio', {name: correct, exact: true}).isChecked(), `${id}: Back restores response`);
    await page.goto(url + '&route=challenge');
    assert(await page.getByRole('heading', {name: 'Challenge', exact: true}).isVisible());
    assert(await page.locator('[data-ks3-transfer] textarea').isVisible());
    assert.match(await page.locator('main').innerText(), /educator.*optional contribution.*neither requested nor accepted from students/i);
    await page.getByRole('button', {name: 'Back to Revise'}).press('Enter');
    await page.locator('.school-check').getByRole('heading').first().waitFor();
    assert.equal(new URL(page.url()).searchParams.get('guided'), '1');
  }
  assert.deepEqual(errors, []);
  console.log('KS3 Speed and Moments Learn/Revise routes, support, return, keyboard and phone checks passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
