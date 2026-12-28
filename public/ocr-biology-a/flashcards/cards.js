/* OCR Biology A flashcard wording. This file is data only; the engine is flashcards.js and /assets/flashcard-*.js.
   How to fill it in: docs/flashcard-wording-instructions.md (same card shape as AQA A-level).

   groups: [{title, topics: [{id, label, learn?}]}]. An id uses only a-z, 0-9 and hyphens and never changes.
           learn is the lesson address offered when a student keeps missing a card.
   cards:  topic id -> [[clue, answer, [extra accepted answers], note, {was: [first clue, first answer]}]]. The last three may be left out.
   rules:  {alts: {ok, avoid, reject}, strict, twins, hintAuto, flip}, all optional. */
window.OcrFlashcards = {
  groups: [],
  cards: {},
  rules: {}
};
