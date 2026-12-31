# Chromatography: OCR working review

The complete overlapping AQA leaf-pigment chromatography lesson is pinned in
`chromat-source.json` with all 18 source question positions and its photo
question. The associated practical Learn, Revise and Challenge pilot,
simulation, practical activity and credited chromatogram image are pinned in
`chromatography-support-source.json`. The lesson and linked activities are copied and adapted in the hidden OCR
working version, including the original questions, photograph, simulation,
worked practice, vocabulary and Learn/Revise/Challenge activity.

OCR Biology A H420 v4.1 2.1.2(s) requires principles and uses of paper and
thin-layer chromatography, Rf calculations and practical investigation in
contexts including proteins, carbohydrates, vitamins and nucleic acids. The AQA
leaf-pigment context is one example; do not imply it is an OCR prescribed
method. Individual source, scientific, accessibility and progress checks remain
open.

All 21 working Revise positions have had a first scientific and OCR-scope
comparison. Preparation steps that can occur in either order are no longer
marked as a single compulsory order, and the separation explanations mention
both phases. The photo question asks only for the observed Rf and does not
infer why the spot stayed at the origin. The worked-practice tasks, diagram and credited photograph have had a first
review, and the simulation has had an initial wording, journey and model check.
Further simulation and wider teaching review remain open; the lesson remains
In development. Paper and thin-layer setups are distinguished in Learn and
Take home, with an additional OCR-specific practice question.

The OCR H420/01 June 2025 Q16(b)(ii)–(v) mark scheme credits drying and re-spotting at the origin, marking the solvent front promptly, finding the centre of a spot, and comparing with known pigments under the same conditions. The copied lesson and practice retain drying between spots, marking the front and the same-conditions comparison. They treat an Rf match as evidence for a possible identity, rather than proof. This is a check against those particular marking points, not a claim that every answer is an official OCR response.

## Learn page reworked, 31 December 2026 (owner request)

Pilot for the other Module 2 lessons that show text and pictures with no question.

- Opens with one question (candidates: "Why does black ink spread into different colours when the paper gets wet?", "How could you find out what is in a green leaf?", "Why do felt-tip colours run?"). The first was chosen: it is familiar, uses no lesson term, and the first section answers it.
- Four sections, each with a short explanation, a picture and one question: why substances separate, setting up, calculating Rf, identifying a substance.
- Take home messages come once, after the last question and before the return to the opening question. The first no longer says that chromatography separates only plant pigments.
- Pictures: two of Mr Meade's photographs (`meade-b1-105`, `meade-b1-005`), the leaf-pigment plate already used in the practice, and a new distances drawing with lower-case labels and no equation inside it.
- The point about pigments absorbing different wavelengths is no longer shown here, because it belongs to photosynthesis (5.2.1). It stays in the lesson data.
- Question cards: `public/ocr-biology-a/lesson-checks.js`. A lesson opts in by adding `sections` and `big` to its data. `scripts/check-ocr-lesson-checks.mjs` checks every lesson that does.
