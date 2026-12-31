import assert from 'node:assert/strict';
const normaliseEquationText = text => text.replace(/[.,](?=\s|$)/g, '').replace(/\s+/g, '');
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// GCSE exam traps use the A-level panel (public/assets/exam-traps.js) with their own data, keyed by lesson topic.
const window = {};
new Function('window', readFileSync(new URL('../public/assets/gcse-exam-traps-data.js', import.meta.url), 'utf8'))(window);
const data = window.GcseExamTraps;
for (const [key, traps] of Object.entries(data)) {
  assert(traps.length >= 1 && traps.length <= 3, `${key}: one to three traps`);
  for (const q of traps) {
    assert.equal(q.opts.length, 4, key); assert.equal(new Set(q.opts).size, 4, key);
    assert.equal(q.fb[q.a], null, key); assert(q.fb.every((f, i) => i === q.a || f?.length > 15), `${key}: feedback on each wrong option`);
    for (const field of ['exam', 'ask', 'hint', 'why', 'write', 'from']) assert(q[field]?.length > 10, `${key}: ${field}`);
    assert.match(q.from, /AQA .*(20\d\d)/, `${key}: names its source`); assert(q.marks >= 1, key);
    assert(q.higher === undefined || q.higher === true, `${key}: Higher tier label`);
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
    // Written lessons, such as c6-collision, open at the address that the GCSE topic page uses.
    // Without a route, respiration-exercise opens on Revise. The GCSE page links to its Learn route.
    const written = /^[bcp]\d+-/.test(key);
    await page.goto(`${base}/science-catch-up/lesson/?${written ? 'generic=1&' : ''}topic=${key}${written ? `&title=${key}&code=4.1&year=10` : ''}&from=gcse${key === 'respiration-exercise' ? '&route=learn' : ''}`);
    const box = page.locator('.exam-traps');
    await box.waitFor({ state: 'visible' });
    assert(await box.evaluate(el => el.nextElementSibling?.classList.contains('school-completion') ||
      (!document.querySelector('.school-completion') && el.previousElementSibling?.classList.contains('school-b4-pilot'))), `${key}: just before What next, or after the tasks of a staged lesson`);
    for (const [n, q] of traps.entries()) {
      assert.equal(await box.locator('.et-count').innerText(), `Question ${n + 1} of ${traps.length}`);
      assert.equal((await box.locator('.et-marks').allInnerTexts()).join(' '), `(${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}${q.higher ? ', Higher tier' : ''})`, `${key} ${n}: marks and tier`);
      const wrong = (q.a + 1) % 4;
      await box.locator(`input[value="${wrong}"]`).check();
      await box.getByRole('button', { name: 'Check', exact: true }).click();
      // The page sets a ÷ b as a stacked fraction, so text with ÷ is not compared word for word.
      assert(q.fb[wrong].includes('÷') || normaliseEquationText(await box.locator('.et-fb').innerText()).includes(normaliseEquationText(q.fb[wrong])), `${key} ${n}: specific feedback`);
      await box.getByRole('button', { name: 'Hint', exact: true }).click();
      assert(await box.locator('.et-hint').isVisible());
      await box.locator(`input[value="${q.a}"]`).check();
      await box.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      const done = await box.locator('.et-fb').innerText();
      assert.match(done, /Correct\./); assert((q.write.includes('÷') || normaliseEquationText(done).includes(normaliseEquationText(q.write))) && !done.includes(q.from), `${key} ${n}: wording without learner-facing source`);
      for (const size of width === 320 ? ['', '200%'] : ['']) {
        await page.evaluate(s => { document.documentElement.style.fontSize = s; }, size);
        assert(await box.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= innerWidth + 1), `${key} ${n}: fits at ${width}px ${size}`);
      }
      await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
      if (n < traps.length - 1) await box.getByRole('button', { name: 'Next question', exact: true }).click();
    }
    assert.deepEqual(errors, []); await page.close();
  } };
  await Promise.all([run(), run(), run(), run()]);
  // The panel belongs to the Learn page: not to a Revise route, and not to a question's Reteach window.
  const page = await browser.newPage();
  for (const address of ['?topic=mitosis&from=gcse&route=revise', '?topic=respiration-exercise&from=gcse', '?topic=mitosis&from=gcse&returnToQuestion=1']) {
    await page.goto(`${base}/science-catch-up/lesson/${address}`);
    await page.getByRole('heading', { level: 1 }).waitFor(); await page.waitForTimeout(400);
    assert.equal(await page.locator('.exam-traps').count(), 0, address);
  }
  console.log(`GCSE exam traps: ${new Set(Object.values(data).flat()).size} questions in ${Object.keys(data).length} lessons checked at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
