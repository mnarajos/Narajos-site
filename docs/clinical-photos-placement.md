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
| Hiatus hernia diagram (a drawn SVG, `f171-hiatus-hernia.svg`, which replaced a generated image on 10 December 2026) | F171 `f171/1.2.1.hiatus` (0) |
| Candida illustration | F171 `f171/1.3.1.fungi` (0) |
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

## A-level photos (separate PR, stacked on the clinical photos PR)

`alevel/lesson-photos.js` places photos by topic, concept and note group, beside main's animation map. No visible credit.
- `a4/aseptic/0`: streak plate (labelled). The image text uses US spelling ("Sterilize"); consider re-exporting with "Sterilise".
- `a2/vaccines/0`: vaccination injection and oral polio drops.

GCSE and KS3: the catch-up lessons have no disease, vaccine or aseptic lesson, so nothing was placed. Held: bacteria joined by a pilus, handwashing photos for a hygiene lesson.

## Canva batch (coursework units and A-level Topic 7)

Generated images added after the Canva prompt list. No visible credit line. Captions only where the photo is not self-explanatory.

| Photo | Page | Caption |
| --- | --- | --- |
| pea-flower-colours | F172 `a2` paragraph 1; A-level `a7/genterms` | Yes |
| swab-kit-handover, sample-tubes-rack | F172 `a3` paragraph 1 | Swab kit only |
| consent-form-discussion | F172 `a3` paragraph 3 | No |
| iv-infusion | F172 `a4` paragraph 1 | Yes |
| tem-room | F173 `a2` paragraph 1 | Yes |
| benedict-colour-series, chromatography-beaker | F173 `a3` paragraphs 1 and 2 | Yes |
| glucose-meter | F174 `a3` paragraph 1 | No |
| food-diary, blood-sample-draw | F174 `a4` paragraph 2 | No |
| meditation-class | F174 4.3.3 paragraph 1 | No |
| ultrasound-scan-room | F175 2.1 paragraph 1 | No |
| fertility-consultation | F175 `a3` paragraph 1 | No |
| laboratory-incubator (renamed from embryo-incubator on 18 December 2026; the owner says it shows a general, more microbiological, incubator, not one for embryos) | F170 `1.2.3` paragraph 0 (moved from F175 `a4`) | Yes |
| lichen-rock-succession | A-level `a7/succession` | No |
| marked-snails | A-level `a7/mrrc` | Yes |

Not placed: control-tubes (blue, purple and orange tubes do not match the lesson's positive and negative control colours), throat-swab (no matching lesson text yet) and a generated portrait of a historical scientist in a garden (depicts a real person; flowers do not look like pea flowers).
Placing the ultrasound photo at paragraph 2 of F175 2.1 renders it twice, so it sits at paragraph 1.

## Canva batch 2 (16 photos)

Generated images carry the credit "Image generated by author" (linked to `/terms/`). Captions only where the photo needs one.

| Photo | Page | Caption |
| --- | --- | --- |
| iron-rich-plate | F174 `a1` paragraph 1 (one sentence on iron added to the text) | Yes |
| iodine-starch-potato | F174 `a3` paragraph 1 | Yes |
| height-stadiometer, weighing-scales | F174 `a4` paragraph 1 | No |
| treadmill-gas-analysis | F174 3.1.2 paragraph 2 | Yes |
| cell-culture-cabinet | F172 `a4` paragraph 1 | Yes |
| light-microscope-bench | F173 `a2` paragraph 1 | No |
| stained-slides-rack | F173 `a2` paragraph 1 | Yes |
| antenatal-booking, bp-pregnancy, bump-measurement | F175 2.1 paragraph 1 | No |
| icsi-workstation | F175 `a4` paragraph 1 | Yes |

A photo at an index that also feeds a model figure renders twice (F175 2.1 paragraph 2), so bump-measurement sits in paragraph 1.

### Generated photos removed after the diagram audit

Four generated GCSE photos were made but are not placed, because each one added more risk than understanding:

- greenhouse-bottles: a closed bottle under a lamp reinforces the misconception that the greenhouse effect is warm air trapped under glass. The lesson is about infrared absorption by gases.
- lamp-ammeter-voltmeter: the leads show both meters in line with the lamp, which contradicts the lesson's rule that a voltmeter goes in parallel. The lesson already has a correct circuit diagram.
- series-circuit-meters: the meter wiring cannot be read from the photo, and it supports no step in the lesson.
- sedimentation-tank: it looks like a sewage works, and the lesson teaches filtration, sterilisation and desalination, not sedimentation.


## Photo questions (`photo-questions.js`)

Single-choice questions with the photo above the stem, no caption, and the credit "Image generated by author". Knowledge checks only; the NEA units carry no assessed-task or case content.
- Coursework units first: F172 3.1.1 counselling role; F174 4.3.3 counselling evidence, 4.1.2 endoscopy, 4.2.1 growth chart, 4.2.2 urine strip, 2.1.1 dietary reference values, 3.1.2 physical activity and energy.
- F171: blood pressure, peak flow, hiatus hernia diagram, tick and Lyme, vaccine contents, hydatid hygiene, fluke risk, occupational therapy, speech therapy, rollator, endoscopy, daily-task scenes, baby checks.
- Not yet covered: F173 and F175 (no suitable photo yet; F175 needs an antenatal or ultrasound photo), and the animation.
- Changes outside the new file: `challenge.js` shows a photo without a credit line as picture only; `check-human-challenges.mjs` loads the file and now needs at least (not exactly) the old number of questions per unit.
- 18 December 2026 audit (see the photo-stimulus question standard and photo question audit in the project docs): the photo was removed from F174 counselling evidence (4.3.3), F174 endoscopy evidence (4.1.2) and F174 growth chart (4.2.1), because the stem alone gives the answer, the same image was used twice, or the image showed a different procedure from the question. Three F171 stems now say "image", not "photograph", because the images are generated. The other 17 photo questions are unchanged and are context photos or recognition tasks.
- 18 December 2026, targeted redesign: six photo questions were rewritten so the photo decides the answer and the question asks what the evidence shows and cannot show (F171 blood pressure, peak flow and endoscopy; F171 daily-task scenes; F174 urine strip; A-level peppered moth in the Hardy-Weinberg tasks). The photo was first removed from the 11 other generated-image context questions (F172 counselling role; F174 dietary reference values and physical activity; F171 tick, vaccine contents, hydatid, fluke, occupational therapy, speech therapy, walking frame, baby checks). Not changed: the snow goose, albino muskrat and wood avens Hardy-Weinberg tasks, which use real photographs and wait for a decision.
- 19 December 2026, owner decision: a generated image that agrees closely with the text is dual coding, not a distraction, so ten of those eleven images were restored (the stems still work without them). The fluke image stays out because its labels name the plant, snail and parasite and so give away the answer.

## Lessons shown as one-page flows

Lessons converted to flows (F171 to F177) build each step from chosen explanation paragraphs, so a photo added to `explainDiagrams` is not always shown. `place()` in `clinical-photos-teaching-figures.js` therefore also adds the photo to the flow step that shows the same paragraph. If a paragraph is no longer on the page, pass the step key as a fourth argument (the consent form uses `'consent'`). Otherwise the photo is left out.

Photos re-placed on the flow steps that now cover their topic: occupational-therapy (F171 2.2, step "What a management therapy can change"), baby-stethoscope-check (F171 2.3, step "Four different purposes", caption extended to name prevention and monitoring) and handwashing-home-dog (F171 1.3.1 worms, step "Two parasites, two preventive decisions").

Photos left out, because the text they illustrated was replaced and no current step covers it: bacterial-conjugation-pilus (F171 2.1 and a2 now teach fracture treatment), counselling-session on F171 2.3 (meal plans and counselling are no longer taught there; it stays on F174 4.3.3) and speech-therapy-cards on F171 2.2 (it stays on F171 1.2.1 movement).

## Corrections from the owner (18 December 2026)

- `fungal-colonies-plate` renamed `organoids-culture-plate`: the owner prompted Canva for organoids, not fungal colonies. Removed from F171 fungi and placed in F170 `1.2.3` paragraph 1 (organoids), with a caption.
- `embryo-incubator` renamed `laboratory-incubator` and moved from F175 `a4` (IVF) to F170 `1.2.3` paragraph 0 (cultures kept at a controlled temperature), with a neutral caption.
- All images in `/assets/clinical-photos/` were generated by the owner with Canva AI. They keep no visible credit line, as the diagram standard requires for generated images.

## Canva scenes for lessons that had no picture (30 December 2026)

| Image | Placement | Caption |
|---|---|---|
| bp-good-practice, bp-two-mistakes | F171 `4.1.goodpractice`, step "Blood pressure, BMI and temperature" | Yes |
| reception-overheard | F171 `5.3`, step "What could the recipient learn about a person?" | Yes |
| lab-bench-hazards | F173 `4.2.skills`, step "Variables, contamination and safety" | Yes |
| physiotherapy-parallel-bars | F171 `2.2.therapies`, step "What can exercise add?" | Yes |

The two blood pressure images are cropped to the patient. In the full images the stethoscope joins the hand pump and has no chest piece, and there is no pressure gauge. Do not use the uncropped versions.
