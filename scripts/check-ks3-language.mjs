// Regression checks for the KS3 language and layout audit
// (docs/ks3-language-audit.md). For every Year 7 and 8 lesson:
// - Learn alternates teaching and checks on one page, and each check is
//   labelled as a question with a hint;
// - instructions ("Start here") do not ask questions, and predictions and
//   recall prompts are labelled;
// - the same diagram is not drawn twice;
// - Revise has at least three questions, none repeating a Learn check, each
//   with a question-specific hint;
// - controls use the agreed names (Check, Hint, Show answer, Reteach).
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { curriculum, motionLessons } from '../public/assets/ks3-lessons.js';

const genericHints = [/fits the change in the question/i, /Trace each label to the exact feature/i, /Look carefully at the information in the question/i];
const figureSelector = 'figure, .catchup-picture, .ks3-diagram, .ks3-illustration';

const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const lessons = [...curriculum['7'], ...curriculum['8'], ...motionLessons];
  for (const lesson of lessons) {
    const id = lesson.id || lesson.href;
    const learn = lesson.href ? lesson.href + '?guided=1' : `/ks3/lesson/?topic=${lesson.id}&guided=1`;
    await page.goto(base + learn);
    const model = page.locator('.ks3-lesson');
    await model.locator('[data-catchup-check]').first().waitFor();

    // Teaching and questions together; every visible check is a labelled question.
    const report = await model.evaluate((root, selector) => {
      const visible = element => element.getClientRects().length > 0;
      const checks = [...root.querySelectorAll('[data-catchup-check]')].filter(card => visible(card) && !card.closest('details'));
      const sign = figure => {
        const copy = figure.cloneNode(true);
        copy.querySelectorAll('button, [role=status], .ks3-model-report, .ks3-model-controls').forEach(node => node.remove());
        return copy.innerHTML.replace(/\s(id|class|style|aria-[a-z]+|role|tabindex|data-[a-z-]+)="[^"]*"/g, '').replace(/\s+/g, ' ').replace(/> </g, '><');
      };
      const figures = [...root.querySelectorAll(selector)].filter(figure => visible(figure) && !figure.parentElement.closest(selector) && !figure.closest('[data-catchup-check]'));
      const signatures = figures.map(sign);
      return {
        checks: checks.map(card => ({label: card.querySelector('.ks3-question-label')?.textContent || '', hint: !!card.querySelector('details > summary')?.textContent.match(/^Hint$/), reteach: !!card.querySelector('a[aria-label^="Reteach"]')})),
        teachingBeforeLastCheck: checks.length > 1 && [...root.querySelectorAll('p')].some(p => checks[0].compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING && p.compareDocumentPosition(checks.at(-1)) & Node.DOCUMENT_POSITION_FOLLOWING && !p.closest('[data-catchup-check], .school-worked-example')),
        repeatedFigures: signatures.filter((s, i) => signatures.indexOf(s) !== i).length,
        startHere: [...root.querySelectorAll('.ks3-instruction')].map(p => p.textContent),
        thinkBack: root.querySelector('.ks3-connection')?.textContent || '',
        prompts: checks.map(card => card.querySelector('h3')?.textContent.trim())
      };
    }, figureSelector);
    assert(report.checks.length >= 2, `${id}: at least two inline checks in Learn`);
    report.checks.forEach((check, index) => {
      assert.equal(check.label, `Question ${index + 1} of ${report.checks.length}`, `${id}: check ${index + 1} is labelled as a question`);
      assert(check.hint, `${id}: check ${index + 1} has Hint`);
      assert(check.reteach, `${id}: check ${index + 1} has Reteach`);
    });
    assert(report.teachingBeforeLastCheck, `${id}: teaching continues between the checks`);
    assert.equal(report.repeatedFigures, 0, `${id}: no diagram is drawn twice`);
    assert(report.startHere.length >= 1, `${id}: a Start here instruction`);
    report.startHere.forEach(text => assert(!text.includes('?'), `${id}: Start here gives instructions, not questions: ${text}`));
    assert.match(report.thinkBack, /^Think back: /, `${id}: Think back prompt`);
    assert(!(await page.locator('main').innerText()).match(/Help \(shows|I do ·|We do ·|You do ·|Need a clue\?/), `${id}: agreed control names only`);

    // Revise: at least three direct questions, with question-specific hints.
    const prompts = [];
    for (let task = 1; task < 10; task++) {
      await page.goto(base + learn + '&route=revise&task=' + task);
      const card = page.locator('.school-check');
      const prompt = (await card.getByRole('heading').first().innerText()).trim();
      if (prompts.includes(prompt)) break;
      prompts.push(prompt);
      await card.getByRole('button', {name: 'Hint', exact: true}).click();
      const hint = await card.locator('form > div p').first().innerText();
      genericHints.forEach(pattern => assert.doesNotMatch(hint, pattern, `${id} Revise ${task}: specific hint`));
      assert.equal(await card.locator('button').filter({hasText: /^Show answer$/}).count(), 1, `${id} Revise ${task}: Show answer control (appears after Hint)`);
    }
    assert(prompts.length >= 3, `${id}: at least three Revise questions (found ${prompts.length})`);
    for (const prompt of prompts) assert(!report.prompts.includes(prompt), `${id}: Revise does not repeat the Learn check "${prompt}"`);
  }
  assert.deepEqual(errors, []);
  console.log(`KS3 language checks passed for ${lessons.length} lessons: labelled inline questions, instructions, no repeated diagrams, Revise sets and control names.`);
} finally {
  await browser.close();
  server.close();
}
