import assert from 'node:assert/strict';
const normaliseEquationText = text => text.replace(/[.,](?=\s|$)/g, '').replace(/\s+/g, '');
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Human Biology exam traps use the shared panel (public/assets/exam-traps.js) with their own data, keyed by the lesson address after #catchup/.
const window = {};
new Function('window', readFileSync(new URL('../public/human-biology/exam-traps-data.js', import.meta.url), 'utf8'))(window);
const data = window.HumanExamTraps;
for (const [key, traps] of Object.entries(data)) {
  assert(traps.length >= 1 && traps.length <= 3, `${key}: one to three traps`);
  for (const q of traps) {
    assert.equal(q.opts.length, 4, key); assert.equal(new Set(q.opts).size, 4, key);
    assert.equal(q.fb[q.a], null, key); assert(q.fb.every((f, i) => i === q.a || f?.length > 15), `${key}: feedback on each wrong option`);
    for (const field of ['exam', 'ask', 'hint', 'why', 'write', 'from']) assert(q[field]?.length > 10, `${key}: ${field}`);
    assert.match(q.from, /OCR .*(20\d\d)/, `${key}: names its source`); assert(q.marks >= 1, key);
  }
}
const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  const jobs = [320, 1280].flatMap(width => Object.entries(data).map(([key, traps]) => [width, key, traps]));
  const run = async () => { for (let job; (job = jobs.shift());) {
    const [width, key, traps] = job;
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/^https:\/\/fonts\./, route => route.abort());
    await page.goto(`${base}/human-biology/#catchup/${key}`, {waitUntil:"domcontentloaded",timeout:60000});
    const box = page.locator('.exam-traps');
    await box.waitFor({ state: 'visible', timeout: 90000 });
    assert(await box.evaluate(el => el.nextElementSibling?.classList.contains('hb-next-steps')), `${key}: just before Next steps`);
    assert.match(await box.locator('.et-intro').innerText(), /detail needed to earn the marks/);
    for (const [n, q] of traps.entries()) {
      assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0, `${key}: Human Biology lessons show no question counter`);
      assert((await box.locator('.et-exam').innerText()).includes(q.exam.split('÷')[0].slice(0, 40)), `${key} ${n}: shows this question`);
      const wrong = (q.a + 1) % 4;
      await box.locator(`input[value="${wrong}"]`).check();
      await box.getByRole('button', { name: 'Check', exact: true }).click();
      assert(normaliseEquationText(await box.locator('.et-fb').innerText()).includes(normaliseEquationText(q.fb[wrong])), `${key} ${n}: specific feedback`);
      await box.getByRole('button', { name: 'Hint', exact: true }).click();
      assert(await box.locator('.et-hint').isVisible());
      await box.locator(`input[value="${q.a}"]`).check();
      await box.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      const done = await box.locator('.et-fb').innerText();
      assert.match(done, /Correct\./); assert(normaliseEquationText(done).includes(normaliseEquationText(q.write)) && !done.includes(q.from), `${key} ${n}: wording without learner-facing source`);
      for (const size of width === 320 ? ['', '200%'] : ['']) {
        await page.evaluate(s => { document.documentElement.style.fontSize = s; }, size);
        // units-together.js re-wraps a number and its unit just after the text size changes, so allow the layout to settle before judging it.
        const fits = await page.waitForFunction(() => { const el = document.querySelector('.exam-traps'); return el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= innerWidth + 1; }, null, { timeout: 3000 }).then(() => true, () => false);
        assert(fits, `${key} ${n}: fits at ${width}px ${size}`);
      }
      await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
      if (n < traps.length - 1) await box.getByRole('button', { name: 'Next question', exact: true }).click();
    }
    assert.deepEqual(errors, []); await page.close();
  } };
  await Promise.all([run(), run(), run(), run()]);
  // The panel belongs to the whole Learn page of a lesson with traps: not to one step of it, and not to other lessons.
  // The app redraws the page when the address changes, so the panel must follow the address.
  const page = await browser.newPage();
  await page.goto(`${base}/human-biology/#catchup/f170/1.1.3`);
  await page.locator('.exam-traps[data-traps="f170/1.1.3"]').waitFor();
  for (const address of ['#catchup/f170/1.1.3/1', '#catchup/f170/1.2.1', '#catchup/f170']) {
    await page.evaluate(a => { location.hash = a; }, address);
    await page.getByRole('heading', { level: 1 }).waitFor(); await page.waitForTimeout(500);
    assert.equal(await page.locator('.exam-traps').count(), 0, address);
  }
  await page.evaluate(() => { location.hash = '#catchup/f171/2.1'; });
  await page.locator('.exam-traps[data-traps="f171/2.1"]').waitFor();
  assert.equal(await page.locator('.exam-traps').count(), 1);
  console.log(`Human Biology exam traps: ${Object.values(data).flat().length} questions in ${Object.keys(data).length} lessons checked at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
