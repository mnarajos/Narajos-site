// Shared helpers for tests that drive the one-page Year 9, 10 and 11 lessons.
import assert from 'node:assert/strict';
import {openReadFirstQuestions, QUESTION_CARDS} from './read-first-helpers.mjs';

// Answer every question on the page correctly, in order, with Check.
// `surface` is a Page, a FrameLocator or a Locator. `answers` may list the
// expected correct answer text for each main question, to guard the data.
export async function completeInlineLesson(surface, answers = []) {
  await surface.locator('[data-catchup-check]').first().waitFor({state: 'attached'});
  await openReadFirstQuestions(surface);
  const cards = surface.locator(QUESTION_CARDS);
  const count = await cards.count();
  assert(count >= 1, 'the lesson has questions');
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const correct = card.locator('button[data-correct]');
    if (answers[i]) assert.equal((await correct.innerText()).trim(), answers[i], `question ${i + 1} correct answer`);
    await correct.press('Space');
    await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
    await card.locator('.ks3-feedback').filter({hasText: /\S/}).waitFor();
  }
  return count;
}

// Answer one question wrongly (the first distractor) and check.
export async function answerWrong(card) {
  const wrong = card.locator('button[data-feedback]:not([data-correct])').first();
  await wrong.press('Space');
  await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
  await card.locator('.ks3-feedback').filter({hasText: /Not quite/}).waitFor();
}
