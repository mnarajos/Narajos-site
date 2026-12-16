// Regression checks for the Year 9, 10 and 11 language and layout audit
// (docs/gcse-language-audit.md). For every catch-up lesson with the shared
// one-page layout:
// - teaching and labelled questions alternate on one page;
// - every question has Check, a question-specific Hint, Show answer and Reteach;
// - the "Start here" instruction does not ask a question;
// - the same diagram is not drawn twice;
// - none of the old control names remain.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { year9 } from '../public/assets/school-catchup-year9.js';
import { gcseCatchup } from '../public/assets/gcse-catchup-data.js';
import { seniorHints } from '../public/assets/school-catchup-senior-hints.js';

const native = new Set(['photosynthesis-limits', 'salt-electrolysis', 'respiration-exercise']);
const oldControls = /Need a clue|I don’t know — explain it|Pause check|Save and pause|Resume check|Try the extra check|Lesson notes<\/button>|Help \(/;
const genericHints = [/fits the change in the question/i, /Trace each label to the exact feature/i, /Look for the option that fits/i];
const figureSelector = 'figure, .catchup-picture, .ks3-diagram, .ks3-illustration';

const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'});
  await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const entries = [...Object.entries(year9), ...Object.entries(gcseCatchup)].filter(([id]) => !native.has(id));
  assert(entries.length >= 57, 'all shared-layout lessons are covered');
  for (const [id, lesson] of entries) {
    const url = lesson.year === 9 ? `/science-catch-up/lesson/?topic=${id}` : `/science-catch-up/lesson/?topic=${id}&year=${lesson.year}`;
    await page.goto(base + url);
    const model = page.locator('.ks3-lesson');
    await model.locator('[data-catchup-check]').first().waitFor();
    const report = await model.evaluate((root, selector) => {
      const visible = element => element.getClientRects().length > 0;
      const checks = [...root.querySelectorAll('[data-catchup-check]')].filter(card => !card.closest('details'));
      const sign = figure => {
        const copy = figure.cloneNode(true);
        copy.querySelectorAll('button, [role=status], .ks3-model-report, .ks3-model-controls').forEach(node => node.remove());
        return copy.innerHTML.replace(/\s(id|class|style|aria-[a-z]+|role|tabindex|data-[a-z-]+)="[^"]*"/g, '').replace(/\s+/g, ' ').replace(/> </g, '><');
      };
      const figures = [...root.querySelectorAll(selector)].filter(figure => visible(figure) && !figure.parentElement.closest(selector) && !figure.closest('[data-catchup-check], .school-completion, .school-transfer') && !figure.closest('details'));
      const signatures = figures.map(sign);
      const before = checks.map((card, i) => {
        const previous = i ? checks[i - 1] : null;
        return [...root.querySelectorAll('section, p')].some(node => !node.closest('[data-catchup-check]') && (!previous || previous.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) && node.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      return {
        checks: checks.map(card => ({
          label: card.querySelector('.ks3-question-label')?.textContent || '',
          check: card.querySelector('button.ks3-check-button')?.textContent,
          hint: card.querySelector('details > summary')?.textContent,
          hintText: card.querySelector('details > p')?.textContent || '',
          answer: [...card.querySelectorAll('summary')].some(s => s.textContent === 'Show answer'),
          reteach: card.querySelector('a')?.textContent,
          choices: card.querySelectorAll('button[data-feedback]').length
        })),
        before,
        startHere: [...root.querySelectorAll('.ks3-instruction')].map(p => p.textContent),
        repeatedFigures: signatures.filter((s, i) => signatures.indexOf(s) !== i).length,
        html: root.innerHTML
      };
    }, figureSelector);
    const total = report.checks.length;
    assert(total >= 3 || id === 'energy-stores', `${id}: at least three questions`);
    report.checks.forEach((check, index) => {
      // A streamlined lesson (Enzymes sample) keeps its questions in one frame, which labels each "Question n of m".
      if (lesson.streamlined) assert.match(check.label, /^Question( \d+ of \d+)?$/, `${id}: question ${index + 1} is labelled`);
      else assert.equal(check.label, "Question", `${id}: question ${index + 1} is labelled`);
      assert.equal(check.check, 'Check', `${id}: question ${index + 1} has Check`);
      assert.equal(check.hint, 'Hint', `${id}: question ${index + 1} has Hint`);
      assert(check.hintText.length > 20, `${id}: question ${index + 1} has hint text`);
      assert(!genericHints.some(pattern => pattern.test(check.hintText)), `${id}: question ${index + 1} has a generic hint`);
      assert(check.answer, `${id}: question ${index + 1} has Show answer`);
      assert.equal(check.reteach, 'Reteach', `${id}: question ${index + 1} has Reteach`);
      assert(check.choices >= 2, `${id}: question ${index + 1} has choices`);
      assert(lesson.streamlined || index === total - 1 || report.before[index], `${id}: teaching or instruction comes before question ${index + 1}`);
    });
    // A streamlined lesson has no Start here line: the title, picture and key idea open it.
    assert.equal(report.startHere.length, lesson.streamlined ? 0 : 1, `${id}: Start here instruction`);
    if (!lesson.streamlined) assert(report.startHere[0].startsWith('Start here: ') && !report.startHere[0].includes('?'), `${id}: Start here is an instruction`);
    assert.equal(report.repeatedFigures, 0, `${id}: a diagram is repeated`);
    assert(!oldControls.test(report.html), `${id}: old control names remain`);
    assert.equal(seniorHints[id].steps.length, lesson.steps.length, `${id}: one hint for each question`);
  }
  assert.deepEqual(errors, []);
  console.log(`Year 9-11 language and layout checks passed for ${entries.length} lessons.`);
} finally {
  await browser.close();
  server.close();
}
