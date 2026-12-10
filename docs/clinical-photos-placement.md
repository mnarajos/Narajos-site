# Clinical photographs in Human Biology Learn pages

Photographs live in `public/assets/clinical-photos/` (640 px WebP). `public/human-biology/clinical-photos-teaching-figures.js` attaches them to lessons after a named explanation paragraph and loads last in `public/human-biology/index.html`, so it appends to figures other scripts attach. They show no visible credit line. A photograph is captioned only when it is not self-explanatory; Revise questions carry no photograph or caption yet.

| Photograph | Lesson (paragraph index) |
| --- | --- |
| Dietitian with foods | F174 `f174/a1` (0) |
| Baby with stethoscope | also F171 `f171/2.3` (1), under the new well-child visits paragraph |
| Pool exercise class | F171 `f171/2.3` (0) and new F174 lesson `f174/3.1.2` (4) |
| Baby examined with a stethoscope | F171 `f171/4.1` (0) auscultation; `f171/4.2.1`, above the monitoring-contexts table (child development) |
| Arms-outstretched neurological test | F171 `f171/1.2.1.movement` (2) Parkinson's; `f171/4.2.2`, above the monitoring-methods table (clinical scores) |
| Handheld spirometry | F171 `f171/4.1` (3) |
| Pulse oximeter | F171 `f171/4.1` (3) |
| Urine test strip | F171 `f171/4.1`, above the further-investigations table |
| Spirometry in clinic | F171 `f171/1.2.1.airways` (2) |
| Inhaler with spacer | F171 `f171/1.2.1.airways` (1), `f171/4.2.2` (1) |
| Grip-strength test | F171 `f171/a1` (3), `f171/1.2.1.movement` (1) |
| Hospital bedside with family | F171 `f171/a1` (1) social health; `f171/1.2.1.movement` (3) family impact; `f171/2.1` (1) supportive and palliative care |
| Cast consultation; fracture fixation X-rays | F171 `f171/2.1` (0) |
| Physiotherapy with resistance band; haemodialysis | F171 `f171/2.2` (0, 1) |
| Pool exercise class | F171 `f171/2.3` (0) |
| Vaccination (no caption) | F171 `f171/3.2.2` (0), `f171/a3` (1) |
| Reflux symptoms, four scenes | F171 `f171/1.2.1.hiatus` (1), `f171/1.2.1.digestive` (2) |
| Handwashing scrub | F171 `f171/1.3.1.bacteria` (0) |
| Stream foraging | F171 `f171/1.3.1.worms` (0) |

Lesson ids `f171/a2` and `f171/a4` share lesson objects with `f171/2.1` and `f171/4.2.2`, so those pages show the same photographs once.

## Not placed yet

- Aseptic streak plate (already labelled): for the A-level and GCSE aseptic-technique practicals.
- Revise and Challenge questions: no photographs added; the question photo field expects a credit line.


New teaching text in this PR (questions not yet written): well-child visits paragraph in `f171/2.3`; F174 lesson `f174/3.1.2` (physical activity, energy needs and lifestyle change), in `f174-physical-activity-lesson.js`. Its Revise practice uses the existing F174 area 3 questions until lesson-specific ones are written.

## Second batch (17 photos; 16 placed)

| Photo | Page (paragraph index) |
|---|---|
| Blood pressure check | F171 `f171/4.1` (1) |
| Peak flow meter | F171 `f171/4.2.2` (1); replaces the inhaler photo there |
| Everyday tasks panels | F171 `f171/4.2.2` (0) |
| Colon lining (endoscopy) | F171 `f171/4.2.1`, above the comparison |
| Hiatus hernia diagram | F171 `f171/1.2.1.hiatus` (0) |
| Candida illustration; fungal culture plate | F171 `f171/1.3.1.fungi` (0) |
| Tick on skin | F171 `f171/1.3.1.bacteria` (0) |
| Watercress and fluke eggs; farmer with dog | F171 `f171/1.3.1.worms` (0), beside the stream photo |
| Oral polio vaccine | F171 `f171/3.2.2` (0) |
| Occupational therapy; speech therapy cards | F171 `f171/2.2` (3), under the new therapies paragraph |
| Rollator | F171 `f171/1.2.1.movement` (3) |
| Counselling | F171 `f171/2.3` (2), under the new meal plans and counselling paragraph |

New teaching text: therapies paragraph in `f171/2.2` (spec 2.2-r09), meal plans and counselling paragraph in `f171/2.3` (2.3-r04). No questions yet.

Held: handwashing at home with a dog (options: worms lesson, GCSE or KS3 hygiene); bacteria joined by a pilus (conjugation is not named in the specification; antibiotic resistance, 2.1-r02, has no lesson text yet).
Also worth considering later: counselling in F172 genetic counselling (3.1.1-r01) and F174 4.3.3-r01; the speech cards for F171 neurological testing.

## Enzyme animation (video, not a photo)

`enzyme-binding` (lock and key beside induced fit; substrate, products, release). Registered in `lesson-animation.js`; silent, still until tapped, with caption and screen-reader text.
- Year 9 / GCSE catch-up `enzymes` lesson: shown first in the notes (`lesson-animation-placements.js`). The GCSE Enzymes Learn page links to this lesson.
- A-level catch-up `a1/enzymes` (Induced fit figure): added through main's `alevel/lesson-animations.js` map.
- Human Biology F174 `f174/a3`: new enzymes and hydrolysis paragraph (spec 1.3.1-r02), animation beneath it.
- Not placed: KS3 (its enzyme link goes to a simulation).
- `check-lesson-animations.mjs` has two new pages, but needs Playwright, which is not installed here.

## Still to do in the A-level, GCSE and KS3 pass
Photos for these pages need a photo mechanism first: the GCSE and A-level catch-up figures are SVG and have no photo support without a credit.

## Photo questions (`photo-questions.js`)

Single-choice questions with the photo above the stem, no credit and no caption. Knowledge checks only; the NEA units carry no assessed-task or case content.
- Coursework units first: F172 3.1.1 counselling role; F174 4.3.3 counselling evidence, 4.1.2 endoscopy, 4.2.1 growth chart, 4.2.2 urine strip, 2.1.1 dietary reference values, 3.1.2 physical activity and energy.
- F171: blood pressure, peak flow, hiatus hernia diagram, tick and Lyme, vaccine contents, hydatid hygiene, fluke risk, occupational therapy, speech therapy, rollator, endoscopy, daily-task scenes, baby checks.
- Not yet covered: F173 and F175 (no suitable photo yet; F175 needs an antenatal or ultrasound photo), and the animation.
- Changes outside the new file: `challenge.js` shows a photo without a credit line as picture only; `check-human-challenges.mjs` loads the file and now needs at least (not exactly) the old number of questions per unit.

## A-level photos (separate PR, stacked on the clinical photos PR)

`alevel/lesson-photos.js` places photos by topic, concept and note group, beside main's animation map. No visible credit.
- `a4/aseptic/0`: streak plate (labelled). The image text uses US spelling ("Sterilize"); consider re-exporting with "Sterilise".
- `a2/vaccines/0`: vaccination injection and oral polio drops.

GCSE and KS3: the catch-up lessons have no disease, vaccine or aseptic lesson, so nothing was placed. Held: fungal culture plate, bacteria joined by a pilus, handwashing photos for a hygiene lesson.
