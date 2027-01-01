// Browser check for the Explore / Guided / Practice switch (/assets/sim-modes.js) on every simulation that has it.
// The rule is in docs/learning-and-ui-standards.md, "The three modes of a simulation" (rule U22 in docs/assessable-rules.md).
// For each page: a plain address opens Explore, where nothing asks for an answer; each mode says what to do in one short line;
// the mode is kept in the address with whatever else the address holds; a mode the page does not have opens Explore; the switch
// works from the keyboard and keeps the focus; and nothing scrolls sideways at 320 px.
// What each mode holds on a page is checked by that page's own script (for example check-falling-parachutes-simulation.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const ROOT = '/teaching/simulations/';
// [page, the rest of its address, the modes it has]. Two pages have no guided questions yet, so they have two modes.
const ALL = ['explore', 'guided', 'practice'], TWO = ['explore', 'practice'];
// Falling and parachutes is the trial of a simulation with no question sets (owner decision, 1 January 2027): Guided is
// predict, watch, explain, and the questions are in Revise. Its fourth entry is what its Guided button says.
const NO_QUESTIONS = ['explore', 'guided'];
const PAGES = [
  ['falling-and-parachutes', '', NO_QUESTIONS, { guided: 'Predict, watch, explain' }], ['acceleration-practical', '', ALL], ['motion-graphs', '', ALL], ['eye', '', ALL],
  ['cell-fractionation', '', ALL], ['cell-fractionation', 'course=hb', ALL],
  ['gene-control', '', ALL], ['lac-operon', '', ALL], ['mitosis-apoptosis', '', ALL],
  ['gene-technologies', '', ALL], ['gene-technologies', 'tab=gel', ALL], ['gene-expression-mutation', '', ALL], ['gene-expression-mutation', 'tab=cancer', ALL],
  ['enzyme-inhibition', '', TWO], ['enzyme-inhibition', 'board=ocr', TWO], ['cardiac-cycle', '', TWO], ['cardiac-cycle', 'board=ocr', TWO]];
const NAME = { explore: ['Explore', 'Try the model'], guided: ['Guided', 'Short checks'], practice: ['Practice', 'Question sets'] };
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
const address = (page, rest, mode) => ROOT + page + '/' + ([rest, mode && 'mode=' + mode].filter(Boolean).join('&').replace(/^(?=.)/, '?'));
const pressed = page => page.locator('#sim-modes [aria-pressed="true"]').evaluateAll(bs => bs.map(b => b.dataset.simMode));
// Anything on screen that asks for an answer: a Check button, a set of answers to choose from, or a box to write in.
const asks = page => page.evaluate(() => [...document.querySelectorAll('main button, main input[type=radio], main textarea, main select[data-gap], [data-pick], body > .wrap button, .app button, .read button')]
  .filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && !e.closest('#sim-modes'))
  .filter(e => e.matches('input[type=radio], textarea, select[data-gap], [data-pick], [data-check], [data-act="check"]') || /^(Check|Skip( this question| the predictions?)?)$/.test(e.textContent.trim()))
  .map(e => (e.id || e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 30)));
try {
  let seen = 0;
  for (const width of [320, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
    for (const [name, rest, modes, subs = {}] of PAGES) {
      const page = await context.newPage(), where = `${name}${rest ? ' (' + rest + ')' : ''} at ${width} px`;
      page.on('pageerror', e => errors.push(`${where}: ${e.message}`));
      const fits = async what => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${where}, ${what}: no sideways scroll`);
      const now = () => page.locator('#sim-now').innerText();

      // ---- a plain address opens Explore
      await page.goto(site.base + address(name, rest)); await page.locator('#sim-modes button').first().waitFor();
      const group = page.getByRole('group', { name: 'How to use this simulation' });
      assert.equal(await group.count(), 1, where + ': one named group of mode buttons');
      assert.deepEqual(await group.locator('button').evaluateAll(bs => bs.map(b => [b.dataset.simMode, b.querySelector('b').textContent, b.querySelector('span').textContent])), modes.map(m => [m, NAME[m][0], subs[m] || NAME[m][1]]), where + ': each mode has its name and what the student does in it');
      assert.deepEqual(await pressed(page), ['explore'], where + ': a plain address opens Explore');
      assert.equal(await page.evaluate(() => document.body.dataset.simMode), 'explore');
      assert.deepEqual(await asks(page), [], where + ': Explore asks for no answer');
      for (const b of await group.locator('button').all()) { const box = await b.boundingBox(); assert.ok(box.height >= 44 && box.width >= 44, where + ': a mode button is at least 44 px each way'); }
      const style = await group.locator('button').evaluateAll(bs => bs.map(b => { const s = getComputedStyle(b); return [s.borderTopWidth, s.backgroundColor, getComputedStyle(b.querySelector('b')).fontWeight].join(); }));
      assert.ok(new Set(style.slice(1)).size === 1 && style[0] !== style[1], where + ': the mode in use looks different from the others, and not by colour alone');
      await fits('Explore');

      // ---- every mode: one short line says what to do, and the address holds the mode with the rest of the address
      for (const mode of [...modes.slice(1), 'explore']) {
        await group.locator(`[data-sim-mode="${mode}"]`).click();
        assert.deepEqual(await pressed(page), [mode], `${where}: ${mode} is the one mode in use`);
        assert.equal(await page.evaluate(() => document.body.dataset.simMode), mode);
        const line = await now(), words = line.split(/\s+/).length;
        assert.ok(line.startsWith(NAME[mode][0] + ': ') && words >= 5 && words <= 24, `${where}: one short line says what to do in ${mode} (“${line}”)`);
        assert.doesNotMatch(line, /\b(click|tap|simply|just|optional)\b/i, where + ': house wording');
        const url = new URL(page.url());
        assert.equal(url.searchParams.get('mode'), mode === 'explore' ? null : mode, `${where}: the address holds ${mode}`);
        for (const [k, v] of new URLSearchParams(rest)) assert.equal(url.searchParams.get(k), v, `${where}: the address keeps ${k}=${v}`);
        if (mode === 'explore') assert.deepEqual(await asks(page), [], `${where}: back in Explore, nothing asks for an answer`);
        else assert.ok((await asks(page)).length > 0, `${where}: ${mode} has a question on screen`);
        await fits(mode); seen++;
      }

      // ---- the address opens the mode it names; a mode the page does not have opens Explore
      for (const [asked, want] of [['practice', modes.includes('practice') ? 'practice' : 'explore'], ['guided', modes.includes('guided') ? 'guided' : 'explore'], ['teacher', 'explore']]) {
        await page.goto(site.base + address(name, rest, asked)); await page.locator('#sim-modes button').first().waitFor();
        assert.deepEqual(await pressed(page), [want], `${where}: ?mode=${asked} opens ${want}`);
        assert.ok((await now()).startsWith(NAME[want][0] + ': '));
      }

      // ---- keyboard: Enter and Space choose a mode, and the focus stays on the button that was pressed
      if (width === 1280) {
        for (const [mode, key] of [[modes.at(-1), 'Enter'], ['explore', 'Space']]) {
          await group.locator(`[data-sim-mode="${mode}"]`).focus(); await page.keyboard.press(key);
          assert.deepEqual(await pressed(page), [mode], `${where}: ${key} chooses ${mode}`);
          assert.equal(await page.evaluate(() => document.activeElement.dataset.simMode), mode, where + ': the focus stays on the mode that was chosen');
        }
      }
      await page.close();
    }
    await context.close();
  }

  // ---- the ways in: the list of simulations opens Explore, and a lesson opens Guided where the page has it
  const guided = new Set(PAGES.filter(p => p[2].includes('guided')).map(p => p[0]));
  const list = readFileSync(new URL('../public/teaching/simulations/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(list, /[?&]mode=/, 'the list of simulations opens every simulation in Explore');
  let lessonLinks = 0;
  for (const file of ['gcse/lesson-extras.js', 'alevel/lesson-hub.js', 'assets/catchup-visuals.js', 'human-biology/companion.js']) {
    const text = readFileSync(new URL('../public/' + file, import.meta.url), 'utf8');
    for (const [, name, query] of text.matchAll(/"\/teaching\/simulations\/([a-z-]+)\/(\?[^"#]*)?"/g)) {
      const q = new URLSearchParams(query || '');
      // Control of gene expression (?view=) has no tasks, so its lesson links name the view and no mode.
      if (guided.has(name) && !q.has('view')) { assert.equal(q.get('mode'), 'guided', `${file}: the lesson link to ${name}${query || ''} opens Guided`); lessonLinks++; }
      else assert.equal(q.get('mode'), null, `${file}: ${name}${query || ''} has no Guided mode to open`);
    }
  }
  assert.ok(lessonLinks >= 20, 'the lesson links were found: ' + lessonLinks);
  assert.deepEqual(errors, [], 'no page errors');
  console.log(`Simulation modes: ${PAGES.length} addresses of ${new Set(PAGES.map(p => p[0])).size} simulations, ${seen} mode changes at 320 and 1280 px, the address of each mode, keyboard, and ${lessonLinks} lesson links checked`);
} finally { await browser.close(); site.server.close(); }
