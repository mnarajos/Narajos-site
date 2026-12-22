// Shared helpers for tests that drive the one-page Year 9, 10 and 11 lessons.
import assert from 'node:assert/strict';

// Answer every question on the page correctly, in order, with Check.
// `surface` is a Page, a FrameLocator or a Locator. `answers` may list the
// expected correct answer text for each main question, to guard the data.
export async function completeInlineLesson(surface, answers = []) {
  await surface.locator('[data-catchup-check]').first().waitFor();
  const cards = surface.locator('[data-catchup-check]:not(details *)');
  const count = await cards.count();
  assert(count >= 1, 'the lesson has questions');
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const correct = card.locator('button[data-correct]');
    // A division shows as a stacked fraction, so its text has line breaks and no division sign.
    const plain = (text) => text.replace(/÷/g, '').replace(/\s+/g, ' ').trim();
    if (answers[i]) assert.equal(plain(await correct.innerText()), plain(answers[i]), `question ${i + 1} correct answer`);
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
