import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// "Your turn" on GCSE Learn pages: guided steps, then one question alone (public/assets/your-turn.js).
const window = {};
new Function('window', readFileSync(new URL('../public/assets/your-turn-data.js', import.meta.url), 'utf8'))(window);
const data = window.GcseYourTurn;
const choice = (list, key) => { assert.equal(list.length, 4, key); assert.equal(new Set(list.map((o, i) => i ? o[0] : o)).size, 4, key);
  assert(list.slice(1).every(o => o.length === 2 && o[1].length > 15), `${key}: feedback on each wrong choice`); };
const typed = (a, wrong, key) => { assert.equal(typeof a, 'number', key); assert(Object.entries(wrong).length, key);
  for (const [value, text] of Object.entries(wrong)) assert(Number(value) !== a && text.length > 15, `${key}: ${value}`); };
// Every line of working that is plain arithmetic must be true.
const sums = (line, key) => { const plain = line.replace(/⟦([^|⟧]*)\|([^⟧]*)⟧/g, '(($1)/($2))');
  const m = /(?:= |^)([\d.()+\-−×/ %]*[+\-−×/][\d.()+\-−×/ %]*) = (-?[\d.]+)/.exec(plain); if (!m) return 0;
  const value = Function(`return ${m[1].replace(/100%/g, '100').replace(/×/g, '*').replace(/−/g, '-')}`)();
  assert(Math.abs(value - Number(m[2])) < 1e-9, `${key}: ${line}`); return 1; };
let checkedSums = 0;
for (const [key, d] of Object.entries(data)) {
  assert(d.q && d.steps.length >= 3 && d.own.hint && d.own.lines.length, key);
  for (const s of d.steps) { if (s[0] === 'n') typed(s[2], s[5], key); else choice(s[2], key); checkedSums += sums(s[0] === 'n' ? s[4] : s[3], key); assert(s.at(-1).length > 10, `${key}: hint`); }
  if (d.own.pick) choice(d.own.pick, key); else if (d.own.write) assert(d.own.write.length >= 3, key); else typed(d.own.a, d.own.wrong, key);
  for (const line of d.own.lines) checkedSums += sums(line, key);
}
assert(checkedSums > 25, `only ${checkedSums} calculations were checked`);

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const [key, d] of Object.entries(data)) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${base}/science-catch-up/lesson/?generic=1&topic=${key}&title=${key}&code=4.1&year=10&from=gcse`);
    const box = page.locator('.your-turn'), main = box.locator('[data-yt="check"]');
    await box.waitFor({ state: 'visible' });
    await page.locator('.exam-traps').waitFor({ state: 'visible' });
    assert(await box.evaluate(el => el.nextElementSibling?.classList.contains('exam-traps')), `${key}: just before Exam traps`);
    const fits = async where => { for (const size of width === 320 ? ['', '200%'] : ['']) {
      await page.evaluate(s => { document.documentElement.style.fontSize = s; }, size);
      assert(await box.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= innerWidth + 1), `${key} ${where}: fits at ${width}px ${size}`);
    } await page.evaluate(() => { document.documentElement.style.fontSize = ''; }); };
    const heard = async (text, where) => assert(/[÷⟦/]/.test(text) || (await box.locator('.yt-fb').innerText()).includes(text), `${key} ${where}: specific feedback`);
    const answer = async (t, where) => {
      if (t.pick) {
        await box.locator('input[value="2"]').check(); await main.click(); await heard(t.pick[2][1], where);
        await fits(where);
        await box.locator('input[value="0"]').check(); await main.click();
      } else {
        const [value, text] = Object.entries(t.wrong)[0];
        await box.locator('#yt-in').fill(value); await main.click(); await heard(text, where);
        await fits(where);
        await box.locator('#yt-in').fill(`${t.a} ${t.unit}`); await box.locator('#yt-in').press('Enter');
      }
    };
    for (const [n, s] of d.steps.entries()) {
      assert.equal(await box.locator('.yt-count').innerText(), `Step ${n + 1} of ${d.steps.length}`);
      assert.equal(await box.locator('.yt-work li').count(), n, `${key}: finished steps stay as working`);
      await box.getByRole('button', { name: 'Hint', exact: true }).click(); assert(await box.locator('.yt-hint').isVisible());
      await answer(s[0] === 'n' ? { a: s[2], unit: s[3], wrong: s[5] } : { pick: s[2] }, `step ${n + 1}`);
    }
    await box.getByRole('heading', { name: 'On your own' }).waitFor();
    if (d.own.write) { await box.locator('#yt-in').fill('My answer <b>here</b>'); await main.click();
      assert.equal(await box.locator('.yt-mine').innerText(), 'My answer <b>here</b>'); assert.equal(await box.locator('[data-tick]').count(), d.own.write.length); }
    else { await answer(d.own, 'alone'); assert.match(await box.locator('.yt-done').innerText(), /Correct\./); }
    await fits('end');
    await box.getByRole('button', { name: 'Start again' }).click();
    // Two wrong tries offer the step itself, so nobody is stuck.
    for (let i = 0; i < 2; i++) { if (d.steps[0][0] === 'n') await box.locator('#yt-in').fill('987654'); else await box.locator('input[value="1"]').check(); await main.click(); }
    await box.getByRole('button', { name: 'Show this step' }).click();
    assert.equal(await box.locator('.yt-count').innerText(), `Step 2 of ${d.steps.length}`);
    assert.deepEqual(errors, []); await page.close();
  }
  const page = await browser.newPage();
  await page.goto(`${base}/science-catch-up/lesson/?generic=1&topic=c3-moles&title=T&code=4.1&year=10&from=gcse&returnToQuestion=1`);
  await page.getByRole('heading', { level: 1 }).waitFor(); await page.waitForTimeout(400);
  assert.equal(await page.locator('.your-turn').count(), 0, 'not in a Reteach window');
  console.log(`Your turn: ${Object.keys(data).length} lessons and ${checkedSums} calculations checked at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
