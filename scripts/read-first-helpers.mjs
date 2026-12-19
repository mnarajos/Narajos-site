// Year 9 to 11 Learn lessons read first: a question after a passage waits behind an
// "Answer this question" button and the opening check sits in a closed disclosure.
// Tests that need every question call this once the lesson has loaded.
export async function openReadFirstQuestions(surface) {
  // `surface` is a Page, a FrameLocator or a Locator.
  const root = typeof surface.evaluate === 'function' ? surface : surface.locator(':root');
  await root.evaluate(() => {
    document.querySelectorAll('details.school-prior-check').forEach(details => { details.open = true; });
    document.querySelectorAll('.school-open-question button').forEach(button => button.click());
  });
}
// Counts every question card, including the opening check, but not cards in other disclosures.
export const QUESTION_CARDS = '[data-catchup-check]:not(details:not(.school-prior-check) *)';
