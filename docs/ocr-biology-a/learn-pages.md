# Module 2 Learn pages with question cards (31 December 2026)

Owner decisions, 31 December 2026: check the pages against the site guidance on take home messages, supporting pictures and check for understanding questions (00:39); after seeing Chromatography, do the other 21 before launch (00:58).

**Scope:** all 32 Module 2 lessons. The first 22 had no question on Learn. The owner then asked (31 December, 02:40) for the 10 step-by-step lessons to be rebuilt the same way, so their one-step-at-a-time screens are gone: every step is now an open section with its question card, the former written practice sits under **More practice questions**, and Exam traps has its own button. Cell specialisation and cell differentiation open with a photograph (`OPENING` in `lesson-screen.js`).

**Each page:** one opening question; short sections, each with an explanation, a picture where one helps, and usually one question card; take home messages once, after the last question; the opening question again, with a model answer.

**Where things are**

- `module2/<lesson>/learn.js`: everything the page teaches. Edit this file to change a lesson.
- `lesson-checks.js` and `lesson-checks.css`: the shared page and question card.
- `lesson.js`: still used by Revise, Challenge and the comparison with AQA. Its `key` and `takeHome` text is no longer shown on these Learn pages. **A science correction there may also be needed in `learn.js`.**
- `scripts/check-ocr-lesson-checks.mjs`: checks all 32 pages.

**Pictures:** photographs come from the site's own bank, with their existing credits. Existing drawings are reused with shorter captions. New drawings: peptide bond, saturated and unsaturated chains, chromatography distances.

**No longer on Learn:** pigments and wavelengths of light (chromatography; OCR 5.2.1); the binary fission and virus assembly drawings (mitosis; the text still covers both); part 1 content that part 2 of enzyme activity repeated.

**Limits:** wording is based on the OCR H420 specification v4.1 and the evidence already recorded in the review files here. No new mark schemes were read for these questions. Answers are kept only while the page is open. Not tested on a physical phone.

**Sampled by the owner, 31 December 2026:** the stem cell ethics wording ("because they see the embryo as a potential human life"), the displayed peptide bond drawing with the atoms that form water circled, the fatty acid drawing, and the cyanide question on non-competitive inhibition.
