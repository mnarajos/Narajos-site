// Every data-driven lesson Challenge (public/alevel/lesson-challenges/) is reachable from its
// topic card, opens with a choice question, mixes formats, accepts its own answers, shows mark
// points for written tasks, ends with a written evaluation, returns to Revise, and reflows at 320px.
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const axe = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {});
try {
  const probe = await browser.newPage();
  await probe.goto(`${base}/alevel/#topic-a1`);
  const registered = await probe.evaluate(() => window.ALevelLessonChallenges ? window.ALevelLessonChallenges.list() : []);
  await probe.close();
  assert(registered.length > 0, 'at least one lesson Challenge is registered');
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    for (const [t, id] of registered) {
      await page.goto(`${base}/alevel/#topic-${t}`);
      const card = page.locator('.concept').filter({has: page.locator(`a[href="#challenge-${t}-${id}"]`)});
      assert.equal(await card.count(), 1, `${t}-${id}: topic card links to its Challenge`);
      await page.goto(`${base}/alevel/#challenge-${t}-${id}`);
      const pilot = page.locator('#lesson-challenge-pilot');
      await pilot.locator('#osm-task-heading').waitFor();
      const tasks = await page.evaluate(([t, id]) => { const s = window.ALevelLessonChallenges.set(t, id); return s.ids.map(k => ({id: k, kind: s.tasks[k].kind, answer: s.tasks[k].answer, title: s.tasks[k].title})); }, [t, id]);
      assert(tasks.length >= 6, `${t}-${id}: at least six tasks`);
      assert.equal(tasks[0].kind, 'choice', `${t}-${id}: opens with a choice question`);
      assert(tasks.some(x => x.kind === 'number') && tasks.some(x => x.kind === 'written'), `${t}-${id}: mixed formats`);
      assert.equal(tasks.at(-1).kind, 'written', `${t}-${id}: ends with a written evaluation`);
      assert.deepEqual(await pilot.locator('.osm-routes a').allInnerTexts(), ['Learn', 'Revise', 'Challenge']);
      assert.equal(await pilot.locator('.osm-routes a', {hasText: 'Revise'}).getAttribute('href'), `#lesson-${t}-${id}`);
      for (const [i, task] of tasks.entries()) {
        if (i) { await page.goto(`${base}/alevel/#challenge-${t}-${id}?task=${task.id}`); await pilot.getByRole('heading', {name: task.title, exact: true}).waitFor(); }
        assert.match(await pilot.locator('.osm-eyebrow').innerText(), new RegExp(`Challenge · ${i + 1} of ${tasks.length}`));
        if (task.kind === 'choice') { await pilot.locator(`input[type=radio][value="${task.answer}"]`).check(); await pilot.getByRole('button', {name: 'Check answer'}).click(); assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'), 'correct', `${t}-${id} ${task.id}`); }
        else if (task.kind === 'number') { await pilot.locator('#osmosis-answer').fill(String(task.answer)); await pilot.getByRole('button', {name: 'Check answer'}).click(); assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'), 'correct', `${t}-${id} ${task.id}`); }
        else { await pilot.locator('textarea').fill('A short answer to compare with the mark points.'); await pilot.getByRole('button', {name: 'Review answer'}).click(); assert.match(await pilot.locator('.osm-criteria').innerText(), /Mark points/, `${t}-${id} ${task.id}: mark points`); }
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${t}-${id} ${task.id}: reflows at ${width}px`);
      }
      if (width === 320) { await page.addScriptTag({content: axe}); assert.deepEqual(await page.evaluate(async () => (await window.axe.run('#lesson-challenge-pilot', {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa']}})).violations.map(v => v.id)), [], `${t}-${id}: axe`); }
    }
    // A question answered in Revise is restored after a Challenge detour.
    const [t, id] = registered[0];
    await page.goto(`${base}/alevel/#lesson-${t}-${id}`);
    await page.locator('#qf').waitFor();
    const first = page.locator('#qf input[type=radio]').first();
    if (await first.count()) {
      await first.check(); const value = await first.inputValue();
      await page.locator('.learning-routes').getByRole('link', {name: 'Challenge', exact: true}).click();
      await page.locator('#lesson-challenge-pilot #osm-task-heading').waitFor();
      await page.getByRole('link', {name: 'Return to your question', exact: true}).click();
      assert.equal(await page.locator('#qf input[type=radio]:checked').inputValue(), value, 'Revise answer restored');
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log(`Lesson Challenges: ${registered.length} lessons checked for structure, answers, mark points, returns, axe and 320/1280px.`);
} finally { await browser.close(); await new Promise(r => server.close(r)); }
