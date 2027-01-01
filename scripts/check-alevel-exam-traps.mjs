import assert from 'node:assert/strict';
const normaliseEquationText = text => text.replace(/[.,](?=\s|$)/g, '').replace(/\s+/g, '');
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Data: every trap is exam-style, has four options with feedback on each wrong one, and names its AQA source.
const window = {};
new Function('window', readFileSync(new URL('../public/alevel/exam-traps-data.js', import.meta.url), 'utf8'))(window);
const data = window.ALevelExamTraps;
for (const [key, traps] of Object.entries(data)) {
  assert(traps.length >= 1 && traps.length <= 3, `${key}: one to three traps`);
  for (const q of traps) {
    assert.equal(q.opts.length, 4, key); assert.equal(new Set(q.opts).size, 4, key);
    assert.equal(q.fb[q.a], null, key); assert(q.fb.every((f, i) => i === q.a || f?.length > 15), `${key}: feedback on each wrong option`);
    for (const field of ['exam', 'ask', 'hint', 'why', 'write', 'from']) assert(q[field]?.length > 10, `${key}: ${field}`);
    assert.match(q.from, /AQA .*(20\d\d)/, `${key}: names its source`); assert(q.marks >= 1, key);
  }
}
const { server, base } = await servePublic();
const cardWindow = {};
new Function('window', readFileSync(new URL('../public/alevel/lesson-cards-data.js', import.meta.url), 'utf8'))(cardWindow);
const cardKeys = new Set(Object.keys(cardWindow.ALevelCardLessons));
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  // Four pages at a time: the list covers more than a hundred lessons at two widths.
  const jobs = [320, 1280].flatMap(width => Object.entries(data).map(([key, traps]) => [width, key, traps]));
  const run = async () => { for (let job; (job = jobs.shift());) {
    const [width, key, traps] = job;
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), errors = [], failedRequests = [];
    page.on('pageerror', e => errors.push(`${key} at ${width}px: ${e.stack || e.message}`));
    page.on('requestfailed', request => failedRequests.push(`${request.url()}: ${request.failure()?.errorText || 'failed'}`));
    await page.route(/^https:\/\/fonts\./, route => route.abort());
    // Exam-trap tests exercise our lesson UI, not the independently hosted video player.
    await page.route(/^https:\/\/www\.youtube-nocookie\.com\/embed\//, route => route.fulfill({status: 200, contentType: 'text/html', body: '<!doctype html><title>Video placeholder</title>'}));
    // Question-card lessons warn in yellow boxes on Learn; their practice questions are on the lesson's question page.
    const route = cardKeys.has(key) ? 'lesson' : 'catchup';
    await page.goto(`${base}/alevel/#${route}-${key}`, {waitUntil:"domcontentloaded",timeout:60000});
    const own = route === 'lesson', label = (plain, trap) => own ? trap : plain;
    const box = page.locator('.exam-traps'), skip = page.getByRole('button', { name: 'Go straight to questions', exact: true });
    await box.waitFor({ state: 'attached' }); 
    // The panel shows at once, or waits behind the lesson's own controls: wait for whichever this lesson has.
    await page.waitForFunction(() => !document.querySelector('.exam-traps')?.hidden || document.querySelector('.al-contents') ||
      [...document.querySelectorAll('button')].some(b => /^(Go straight to questions|Skip the worked example)$/.test(b.textContent)));
    const example = page.getByRole('button', { name: 'Skip the worked example', exact: true });
    const contents = page.locator('.al-contents').getByRole('button', { name: 'Exam traps', exact: true, includeHidden: true });
    if (await skip.count() || (await box.isHidden() && await contents.count())) {
      assert.equal(await box.isVisible(), false, `${key}: waits until the teaching is done`);
      await page.locator('.al-contents > summary').first().click();
      await page.locator('.al-contents').getByRole('button', { name: 'Exam traps', exact: true }).click();
    } else if (await example.count()) {
      assert.equal(await box.isVisible(), false, `${key}: waits until the example is done`);
      await example.click();
    }
    await box.waitFor({ state: 'visible' });
    for (const [n, q] of traps.entries()) {
      assert.equal(await box.locator('.et-count').innerText(), `Question ${n + 1} of ${traps.length}`);
      await box.getByRole('button', { name: label('Check', 'Check exam trap'), exact: true }).click();
      assert.match(await box.locator('.et-fb').innerText(), /Choose an answer first/);
      const wrong = (q.a + 1) % 4;
      await box.locator(`input[value="${wrong}"]`).check();
      await box.getByRole('button', { name: label('Check', 'Check exam trap'), exact: true }).click();
      assert(normaliseEquationText(await box.locator('.et-fb').innerText()).includes(normaliseEquationText(q.fb[wrong])), `${key} ${n}: specific feedback`);
      await box.getByRole('button', { name: label('Hint', 'Exam trap hint'), exact: true }).click();
      assert(await box.locator('.et-hint').isVisible());
      await box.locator(`input[value="${q.a}"]`).check();
      await box.getByRole('button', { name: label('Check', 'Check exam trap'), exact: true }).press('Enter');
      const done = await box.locator('.et-fb').innerText();
      assert.match(done, /Correct\./); assert((q.write.includes('÷') || normaliseEquationText(done).includes(normaliseEquationText(q.write))) && !done.includes(q.from), `${key} ${n}: wording without learner-facing source`);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${key} ${n}: fits ${width}px`);
      if (width === 320) {
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        assert(await box.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= innerWidth + 1), `${key} ${n}: fits with 200% text`);
        await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
      }
      if (n < traps.length - 1) await box.getByRole('button', { name: label('Next question', 'Next exam trap'), exact: true }).click();
    }
    if (traps.length > 1) {
      await box.getByRole('button', { name: label('Previous question', 'Previous exam trap'), exact: true }).click();
      assert.match(await box.locator('.et-fb').innerText(), /Correct/, 'answers are kept when going back');
    } else assert.equal(await box.locator('.et-nav').count(), 0, `${key}: one question needs no paging`);
    await page.evaluate(() => { location.hash = '#flashcards'; });
    await page.waitForFunction(() => !document.querySelector('.exam-traps'));
    assert.deepEqual(errors, [], `${key} at ${width}px; failed requests: ${failedRequests.join('; ')}`); await page.close();
  } };
  await Promise.all([run(), run(), run(), run()]);
  console.log(`Exam traps: ${Object.values(data).flat().length} questions in ${Object.keys(data).length} lessons checked at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
