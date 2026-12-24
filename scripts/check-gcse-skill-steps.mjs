import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// "One step at a time": the first level of the GCSE calculation skills (public/gcse/skill-steps.js).
const window = {};
new Function('window', readFileSync(new URL('../public/gcse/skill-steps.js', import.meta.url), 'utf8'))(window);
const steps = window.GcseSkillSteps;
assert.deepEqual(steps.ids.sort(), ['conc', 'density', 'eff', 'mr', 'moles', 'pct', 'rmass', 'shc', 'ohm', 'charge', 'epower', 'mag'].sort());
// Every line of working that is plain arithmetic must be true, for many random sets of values.
const sums = (line, key) => {
  const plain = line.replace(/(\d) (?=\d{3})/g, '$1').replace(/⟦([^|⟧]*)\|([^⟧]*)⟧/g, '(($1)/($2))');
  const m = /= ([\d.()+\-−×/ %]*[+\-−×/][\d.()+\-−×/ %]*) = ([\d.]+)/.exec(' ' + plain) || /: ([\d.]+ × [\d.]+) = ([\d.]+)/.exec(plain); if (!m) return 0;
  const value = Function(`return ${m[1].replace(/100%/g, '100').replace(/×/g, '*').replace(/−/g, '-')}`)();
  assert(Math.abs(value - Number(m[2])) < 1e-6 * Math.max(1, value), `${key}: ${line}`); return 1;
};
let checked = 0;
for (const id of steps.ids) for (let i = 0; i < 400; i++) {
  const q = steps.make(id, i % 2 === 1);
  assert(q.q && q.steps.length >= 2, id); assert.doesNotMatch(JSON.stringify(q), /NaN|undefined|Infinity|e-\d/, id);
  // "Resistance = 12/0.4" and then "Resistance = 30 Ω": the answer line must follow from the line above it.
  for (const [n, s] of q.steps.entries()) {
    const name = s.line.split(' = ')[0], next = q.steps[n + 1]?.line; if (next?.startsWith(name + ' = ') && /^[\d⟦(]/.test(s.line.slice(name.length + 3)) && !s.line.slice(name.length + 3).includes(' = ')) { const done = sums(`${s.line} = ${next.slice(name.length + 3)}`, id); assert(done, `${id}: ${s.line} was not checked`); checked += done; }
  }
  if (!['mr', 'rmass'].includes(id)) { assert.match(q.steps[0].ask, /^Start with the equation/); const order = [/^Rearrange/, /^Check the units/, /^Put the numbers/].map(p => q.steps.findIndex(s => p.test(s.ask))).filter(n => n >= 0); assert.deepEqual(order, [...order].sort((a, b) => a - b), id); assert(q.steps.some(s => /^Put the numbers/.test(s.ask)), id); }
  for (const s of q.steps) {
    assert(s.hint.length > 10 && s.line, id); checked += sums(s.line, id);
    if (s.opts) { const shown = s.opts.map((o, n) => n ? o[0] : o); assert.equal(new Set(shown).size, 4, `${id}: ${shown}`); assert(s.opts.slice(1).every(o => o[1].length > 15), id); }
    else for (const [value, text] of s.slips) assert(Math.abs(value - s.a) > Math.abs(s.a) * 0.001 && text.length > 15, `${id}: slip ${value} is the answer`);
  }
}
assert(checked > 5000, `only ${checked} calculations were checked`);

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const id of steps.ids) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    // Keep each question as it is made, so the check knows its answers.
    await page.addInitScript(() => { let api; Object.defineProperty(window, 'GcseSkillSteps', { get: () => api, set: v => { const make = v.make; v.make = (x, higher) => (window.__q = make(x, higher)); api = v; } }); });
    await page.goto(`${base}/gcse/#practice-${id}`);
    const box = page.locator('#steps'), act = page.locator('#act'), msg = page.locator('#msg');
    await box.waitFor();
    assert.match(await page.locator('.lvtag').innerText(), /Level 1 of [34]: One step at a time/);
    const fits = async () => { for (const size of width === 320 ? ['', '200%'] : ['']) {
      await page.evaluate(s => { document.documentElement.style.fontSize = s; }, size);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 ? "" : [...document.querySelectorAll("main *")].filter(e => e.getBoundingClientRect().right > innerWidth + 1).map(e => `${e.tagName}.${e.className} ${e.textContent.slice(0, 40)}`).slice(0, 5).join("; ")); assert.equal(wide, "", `${id}: fits at ${width}px ${size}`);
    } await page.evaluate(() => { document.documentElement.style.fontSize = ''; }); };
    const answer = async s => { if (s.opts) await box.locator('input[value="0"]').check(); else await box.locator('#stepin').fill(`${s.a} ${s.unit}`); await act.click(); };
    let q = await page.evaluate(() => window.__q);
    for (const [n, s] of q.steps.entries()) {
      assert.equal(await box.locator('.stepcount').innerText(), `Step ${n + 1} of ${q.steps.length}`);
      assert.equal(await box.locator('.stepwork li').count(), n, `${id}: finished steps stay as working`);
      await act.click(); assert.match(await msg.innerText(), /first\./);
      if (s.opts) await box.locator('input[value="2"]').check(); else await box.locator('#stepin').fill(String(s.slips.length ? s.slips[0][0] : 987654));
      await act.click(); assert.match(await msg.innerText(), /^Not quite\. .{15,} Try again\.$/s); await fits();
      await answer(s);
    }
    assert.equal(await box.locator('.stepwork li').count(), q.steps.length, `${id}: full working at the end`);
    assert.match(await page.locator('#fb').innerText(), /Level up! Next: With the method shown/, id);
    await act.click(); assert.match(await page.locator('.lvtag').innerText(), /Level 2 of/); assert(await page.locator('#numin').isVisible());
    // A shown step counts as help: the pupil gets another question at this level.
    await page.goto('about:blank'); await page.goto(`${base}/gcse/#practice-${id}`); await box.waitFor(); q = await page.evaluate(() => window.__q);
    for (let i = 0; i < 2; i++) { await box.locator('#stepin, input[value="1"]').first().waitFor(); if (q.steps[0].opts) await box.locator('input[value="1"]').check(); else await box.locator('#stepin').fill('987654'); await act.click(); }
    await box.getByRole('button', { name: 'Show this step' }).click();
    for (const s of q.steps.slice(1)) await answer(s);
    assert.doesNotMatch(await page.locator('#fb').innerText(), /Level up/, `${id}: help does not move the level up`);
    await act.click(); await box.waitFor(); q = await page.evaluate(() => window.__q);
    await page.locator('#question-help summary').click(); await page.locator('#dk').click();
    assert.equal(await page.locator('#fb .stepwork li').count(), q.steps.length, `${id}: Show answer gives the working`);
    assert.deepEqual(errors, []); await page.close();
  }
  // Learn sends pupils to the matching skill at the end of the lesson.
  const page = await browser.newPage();
  for (const [topic, name, skill] of [['c3-moles', 'Moles', 'moles'], ['b1-osmosis', 'Percentage change in mass', 'pct'], ['c4-neutral', 'Naming salts', 'salts'], ['p1-shc', 'Specific heat capacity', 'shc'], ['p2-power', 'Electrical power', 'epower'], ['b1-micro', 'Magnification', 'mag']]) {
    await page.goto(`${base}/science-catch-up/lesson/?generic=1&topic=${topic}&title=T&code=4.1&year=10&from=gcse`);
    const link = page.locator('.school-completion').getByRole('link', { name: `Practise: ${name}`, exact: true });
    await link.waitFor(); assert.match(await link.getAttribute('href'), new RegExp(`#practice-${skill}$`));
    assert.equal(await page.locator('.your-turn').count(), 0);
  }
  console.log(`One step at a time: ${steps.ids.length} skills and ${checked} calculations checked at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
