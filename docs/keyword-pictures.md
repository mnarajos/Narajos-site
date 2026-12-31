# Pictures with keyword definitions

A keyword's definition can show one picture, in the lesson pop-up and in the Science Dictionary. Added 23 December 2026.

## Decisions (Dr Narajos, 23 December 2026)

- **The definition is the caption.** A picture carries only its credit. This is an agreed exception to the caption in [V1](assessable-rules.md), so a picture must be clear from the definition alone.
- **By course.** The same word can have a different picture in each course.
- **Which picture:** the owner's photographs where they teach the word well, then any other photograph, diagram or image already used on the site.
- Not every word needs one. Use a picture only where it fits.
- *Acid rain* shows the owner's photograph of a weathered stone lion, and *deforestation* shows the forest from space. *Fractional distillation* shows the standard labelled fractionating column (`diagram-bank/fractionating-column.svg`), not a photograph of a refinery.
- On the Science Dictionary page, students choose their course before they look up a word. "All sciences" shows a student's saved cards together in My flashcards.

## Choices made while building (not yet confirmed by Dr Narajos)

- Flashcards show no pictures beside a definition, because a picture could give the answer away. Photo cards, where the photo is the question, are separate: see 5i in the [flashcard standard](flashcard-standard.md).
- In a question that has not been answered yet, the pop-up shows the definition without its picture, for the same reason. The engine passes `picture: false`.

## Where things are

| What | Where |
| --- | --- |
| The list: file, size, description, credit and words | `public/assets/keyword-pictures.js`, loaded the first time a definition opens |
| Drawings captured from lessons, and crops | `public/assets/keyword-pictures/` |
| Where each capture and crop came from | [keyword-pictures-sources.json](keyword-pictures-sources.json) |
| Pop-up and page | `vocabulary-panel.js`, `vocabulary-engine.js`, `public/dictionary/app.js` |
| Check | `scripts/check-keyword-pictures.mjs` |

The words themselves are Codex's: `source.xlsx`, `data.json`, `vocabulary-school-data.js` and the A-level `vocabulary-*.js` files. Pictures only point to their IDs.

## Adding or changing a picture

1. Read the definition for that course, then choose. Ask whether a student could match the picture to the word with no other text. For example, a bronze lion does not explain "alloy", because nothing says it is bronze.
2. Labels must be readable at 320 px, and must use words that the course uses. Crop a drawing to the part that shows the word.
3. Add the word to an existing row if that picture fits, or add a row. Use the lesson keyword ID (`gcse-osmosis`), and the Dictionary word with its course (`SCI-0622@gcse`).
4. Give every photograph its credit and every picture a description. A bank photograph needs an edited copy first (see [own-photo-bank.md](own-photo-bank.md)).
5. Run `node scripts/check-keyword-pictures.mjs`. It fails if a word has gone, or is no longer in that course. When a course gets its own Dictionary entry for a word, move the picture to the new ID.

**When a lesson drawing is corrected,** its captured copy does not change by itself. Run `node scripts/capture-keyword-drawings.mjs --check` to list copies whose original has changed, then run it with the picture names to retake them.

## Checked and left out

Every picture was looked at beside its word, definition and course on 23 December 2026. These were left out because they were not clear without a caption, or because their labels were too small on a phone: alloy, alpha particle, beta particle, attract, anode, cathode, macronutrient, biopsy, catalyst, delocalised electron, potable water, non-metal, compound, ionic compound, finite resource, inflammation, greenhouse effect, greenhouse gas, particulate, random sampling and ultraviolet.
