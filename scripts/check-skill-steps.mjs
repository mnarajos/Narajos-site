import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// "One step at a time": the first level of the GCSE and A-level calculation skills (public/assets/skill-steps.js).
const load = course => { const window = {};
  for (const folder of ['assets', course]) new Function('window', readFileSync(new URL(`../public/${folder}/skill-steps.js`, import.meta.url), 'utf8'))(window);
  return window.SkillSteps; };
const courses = { gcse: load('gcse'), alevel: load('alevel') };
assert.deepEqual(courses.gcse.ids().sort(), ['accel', 'charge', 'conc', 'density', 'eff', 'epe', 'epower', 'halflife', 'ke', 'mag', 'moles', 'mr', 'ohm', 'pct', 'pmass', 'power', 'ram', 'rate', 'rmass', 'sav', 'shc']);
assert.deepEqual(courses.alevel.ids().sort(), ['arate', 'basefreq', 'chi', 'chromo', 'dil', 'dilb', 'gratio', 'hw', 'indiv', 'logs', 'magu', 'mitidx', 'mrr', 'nerve', 'pct', 'perr', 'prodeff', 'respvol', 'savc', 'sdbar', 'ventco', 'zone']);
// Every line of working that is plain arithmetic must be true, for many random sets of values.
const sums = (line, key) => {
  const plain = line.replace(/(\d) (?=\d{3})/g, '$1').replace(/⟦([^|⟧]*)\|([^⟧]*)⟧/g, '(($1)/($2))');
  const m = /(?:^|[=:] )([\d.()+\-−×÷/ %²^]*[+\-−×÷/][\d.()+\-−×÷/ %²^]*) = ×?(-?[\d.]+)/.exec(plain); if (!m) return 0;
  const value = Function(`return ${m[1].replace(/100%/g, '100').replace(/×/g, '*').replace(/−/g, '-').replace(/÷/g, '/').replace(/²/g, '**2').replace(/\^/g, '**')}`)();
  const places = (m[2].split('.')[1] || '').length, rounded = /\.\d/.test(m[2]);
  assert(Math.abs(value - Number(m[2])) < (rounded ? 0.51 * 10 ** -places : 1e-6 * Math.max(1, value)), `${key}: ${line}`); return 1;
};
let checked = 0;
for (const [course, steps] of Object.entries(courses)) for (const name of steps.ids()) for (let i = 0; i < 400; i++) {
  const id = `${course} ${name}`;
  const q = steps.make(name, i % 2 === 1);
  assert(q.q && q.steps.length >= 2, id); assert.doesNotMatch(JSON.stringify(q), /NaN|undefined|Infinity|e-\d/, id);
  // "Resistance = 12/0.4" and then "Resistance = 30 Ω": the answer line must follow from the line above it.
  for (const [n, s] of q.steps.entries()) {
    const label = s.line.split(' = ')[0], sum = s.line.slice(label.length + 3), next = q.steps[n + 1]?.line;
    if (next?.startsWith(`${label} = `) && /^(\d|⟦\d|\()/.test(sum) && !sum.includes(' = ') && !next.slice(label.length + 3).includes(' = ')) { const done = sums(`${s.line} = ${next.slice(label.length + 3)}`, id); assert(done, `${id}: ${s.line} was not checked`); checked += done; }
  }
  // Skills that use an equation follow the order taught in class: equation, rearrange, units, numbers in, answer.
  if (course === 'gcse' && !['halflife', 'mr', 'ram', 'rmass', 'sav'].includes(name)) {
    assert.match(q.steps[0].ask, /^Start with the equation/, id);
    const order = [/^Rearrange/, /^Check the units/, /^Put the numbers/].map(p => q.steps.findIndex(s => p.test(s.ask))).filter(n => n >= 0);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), id); assert(order.length >= 1, id);
  }
  if (course === 'alevel' && ['arate', 'dil', 'logs', 'magu', 'mitidx', 'mrr', 'nerve', 'pct', 'perr', 'respvol', 'ventco', 'zone'].includes(name)) {
    assert.match(q.steps[0].ask, /^Start with the equation/, id); assert(q.steps.some(s => /^Substitute the values/.test(s.ask)), id);
    const moved = q.steps.findIndex(s => /^Rearrange/.test(s.ask)); assert(moved < q.steps.findIndex(s => /^Substitute/.test(s.ask)), id);
  }
  for (const s of q.steps) {
    assert(s.hint.length > 10 && s.line, id); checked += sums(s.line, id);
    if (s.opts) { const shown = s.opts.map((o, n) => n ? o[0] : o); assert.equal(new Set(shown).size, 4, `${id}: ${shown}`); assert(s.opts.slice(1).every(o => o[1].length > 15), id); }
    else for (const [value, text] of s.slips) assert(Math.abs(value - s.a) > (s.tol || Math.abs(s.a) * 0.001) && text.length > 15, `${id}: slip ${value} is the answer`);
  }
}
assert(checked > 20000, `only ${checked} calculations were checked`);

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const [course, steps] of Object.entries(courses)) for (const id of width === 320 ? steps.ids() : steps.ids().slice(0, 1)) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), errors = [], where = `${course} ${id}`, alevel = course === 'alevel';
    page.on('pageerror', e => errors.push(e.message));
    // Keep each question as it is made, so the check knows its answers. No waits before a hint.
    await page.addInitScript(() => { window.name = 'kstest'; window.__hintWaitOff = true; let api; Object.defineProperty(window, 'SkillSteps', { get: () => api, set: v => { const make = v.make; v.make = (x, higher) => (window.__q = make(x, higher)); api = v; } }); });
    const box = page.locator('#steps'), act = page.locator('#act'), msg = page.locator('#msg'), level = page.locator(alevel ? '#qf .badge' : '.lvtag');
    const open = async () => { await page.goto('about:blank'); await page.goto(`${base}/${course}/#practice-${id}`); if (alevel) await page.locator('#tryone').click(); await box.waitFor(); return page.evaluate(() => window.__q); };
    let q = await open();
    assert.match(await level.innerText(), /Level 1 of [345]: One step at a time/, where);
    const fits = async () => { for (const size of width === 320 ? ['', '200%'] : ['']) {
      await page.evaluate(s => { document.documentElement.style.fontSize = s; }, size);
      const wide = await page.evaluate(() => [...document.querySelectorAll('#steps *, #msg *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.sr-only, .frac-sr')).map(e => `${e.tagName}.${e.className} ${e.textContent.slice(0, 40)}`).slice(0, 5).join('; '));
      assert.equal(wide, '', `${where}: fits at ${width}px ${size}`);
    } await page.evaluate(() => { document.documentElement.style.fontSize = ''; }); };
    const answer = async s => { if (s.opts) await box.locator('input[value="0"]').check(); else await box.locator('#stepin').fill(`${s.a} ${s.unit}`.trim()); await act.click(); };
    for (const [n, s] of q.steps.entries()) {
      assert.equal(await box.locator('.stepcount').innerText(), `Step ${n + 1} of ${q.steps.length}`);
      assert.equal(await box.locator('.stepwork li').count(), n, `${where}: finished steps stay as working`);
      await act.click(); assert.match(await msg.innerText(), /first\./);
      if (s.opts) await box.locator('input[value="2"]').check(); else await box.locator('#stepin').fill(String(s.slips.length ? s.slips[0][0] : 987654));
      await act.click(); assert.match(await msg.innerText(), /^Not quite\.\s+.{15,}\s+Try again\.$/s, `${where} step ${n + 1}`); await fits();
      await answer(s);
    }
    assert.equal(await box.locator('.stepwork li').count(), q.steps.length, `${where}: full working at the end`);
    assert.match(await page.locator('#fb').innerText(), alevel ? /Next: Level 2/ : /Level up! Next: With the method shown/, where);
    await act.click(); assert.match(await level.innerText(), /Level 2 of/); assert.equal(await box.count(), 0);
    // Hints, shown steps and Show answer belong to the engine, so one skill in each course is enough.
    if (width === 1280) {
      // Every step has its own hint. A shown step counts as help: the pupil gets another question at this level.
      q = await open();
      for (let i = 0; i < 2; i++) { if (q.steps[0].opts) await box.locator('input[value="1"]').check(); else await box.locator('#stepin').fill('987654'); await act.click(); }
      if (!alevel) await page.locator('#question-help summary').click();
      for (const n of [0, 1]) {
        await page.waitForFunction(() => { const b = document.querySelector('#hint'); return b && !b.hidden && !b.disabled; }, null, { timeout: 25000 });
        await page.locator('#hint').click(); assert((await page.locator('#hintbox').innerText()).length > 12, `${where}: hint for step ${n + 1}`);
        if (n === 0) { await box.getByRole('button', { name: 'Show this step' }).click(); assert(await page.locator('#hintbox').isHidden(), `${where}: old hint is cleared`); }
      }
      for (const s of q.steps.slice(1)) await answer(s);
      assert.doesNotMatch(await page.locator('#fb').innerText(), /Level up/, `${where}: help does not move the level up`);
      await act.click(); await box.waitFor(); q = await page.evaluate(() => window.__q);
      if (alevel) await page.evaluate(() => document.querySelector('#idk').click()); else { await page.locator('#question-help summary').click(); await page.locator('#dk').click(); }
      assert.equal(await page.locator('#fb .stepwork li').count(), q.steps.length, `${where}: Show answer gives the working`);
    }
    assert.deepEqual(errors, [], where); await page.close();
  }
  // Learn sends pupils to the matching skill at the end of the lesson.
  const page = await browser.newPage();
  for (const [topic, name, skill] of [['c3-moles', 'Moles', 'moles'], ['b1-osmosis', 'Percentage change in mass', 'pct'], ['c4-neutral', 'Naming salts', 'salts'], ['p1-shc', 'Specific heat capacity', 'shc'], ['p2-power', 'Electrical power', 'epower'], ['b1-micro', 'Magnification', 'mag']]) {
    await page.goto(`${base}/science-catch-up/lesson/?generic=1&topic=${topic}&title=T&code=4.1&year=10&from=gcse`);
    const link = page.locator('.school-completion').getByRole('link', { name: `Practise: ${name}`, exact: true });
    await link.waitFor(); assert.match(await link.getAttribute('href'), new RegExp(`#practice-${skill}$`));
    assert.equal(await page.locator('.your-turn').count(), 0);
  }
  console.log(`One step at a time: ${Object.values(courses).reduce((n, c) => n + c.ids().length, 0)} skills and ${checked} calculations checked, at phone and desktop widths.`);
} finally { await browser.close(); server.close(); }
