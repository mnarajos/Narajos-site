# KS3 language and instructional load audit (Years 7 and 8)

This is phase 1 of the whole-site audit of language accessibility and instructional cognitive load. It covers KS3 Science for Years 7 and 8. Year 9 (`/science-catch-up/`), GCSE, Human Biology and A-level are later phases.

The audit applies the [instructional language standard](instructional-language-standard.md). Changes were checked with the [language regression checklist](language-regression-checklist.md) and the existing KS3 browser tests.

## Method

- **Rendered text, not only source code.** `node scripts/dump-ks3-text.mjs <folder>` loads every KS3 Learn page and every Revise task at 390 px phone width and saves the visible text. 25 Learn pages and 39 Revise tasks were read.
- **Hidden text read from source.** Hints, feedback for each option, extra practice checks, guided-check data, scaffolds and Try at home activities were read in the data files.
- **Guided checks opened in a browser.** Every question in the 12 dialog-based guided journeys was opened, and its first clue was recorded before and after the changes (36 questions).
- **Layout measured.** Page height, horizontal overflow, repeated diagrams and the distance to the first question were measured at 390 px and 1280 px for every Learn page. Representative pages were inspected as screenshots.
- **Reading-age scores were not used as targets.** A diagnostic scan for sentences of 28 or more words found none in KS3 learner text.

## Coverage inventory

Challenge is "in development" for every KS3 topic, so no Challenge content exists to audit yet.

| Year | Topic (page) | Learn format (before) | Revise tasks (before) | Interactive models |
| --- | --- | --- | --- | --- |
| 7 | Science Skills (`fair-tests`) | Inline pilot | 1 | Toy ramp |
| 7 | Cells (`/ks3/cells/`) | Inline pilot | 1 | Microscope photos, cell diagram compare |
| 7 | Particles and their Behaviour (`states-of-matter`) | Inline pilot | 1 | Melting particle model with heating curve |
| 7 | Atoms, Elements, and Compounds | Dialog guided journey | 1 | Particle samples toggle |
| 7 | Forces | Route sequence | 3 | Cyclist force toggle |
| 7 | The Body | Dialog guided journey | 1 | Oxygen route toggle |
| 7 | Energy (`energy-transfers`) | Route sequence | 3 | Lamp energy bars |
| 7 | Human and Plant Reproduction | Dialog guided journey | 1 | Pollen route stepper |
| 7 | Acids and Alkalis | Dialog guided journey | 1 | pH toggle |
| 7 | Types of Reaction (`chemical-reactions`) | Dialog guided journey | 1 | Sealed and open flask |
| 7 | Light and Sound | Route sequence | 3 | Lightning timing model, vacuum |
| 7 | Space | Dialog guided journey | 1 | Rotating Earth |
| 8 | Health and Lifestyle | Inline pilot | 1 | Food-to-cell sequence |
| 8 | The Periodic Table | Inline pilot | 1 | Complete periodic table |
| 8 | Motion and Pressure: gas pressure (`/ks3/particles/`) | Inline pilot | 1 | Gas pressure model |
| 8 | Adaptation and Inheritance (`/ks3/adaptation/`) | Dialog guided journey | 1 | Camouflage on bark |
| 8 | Separating Techniques | Dialog guided journey | 1 | Filtration and evaporation |
| 8 | Energy (`work-done`) | Route sequence | 3 | Trolley pushes |
| 8 | Respiration | Dialog guided journey | 1 | Muscle and root cell |
| 8 | Earth Structure | Dialog guided journey | 1 | Rock photos, heat and pressure |
| 8 | Photosynthesis | Dialog guided journey | 1 | Leaf in light or dark |
| 8 | Electricity and Electromagnetism | Route sequence | 3 | Switch circuits, electromagnet |
| 8 | Metals and their Reactions | Dialog guided journey | 1 | Displacement strips |
| 8 | Motion and Pressure: Speed (`journey-speed`) | Route sequence | 3 | Equal time or equal distance |
| 8 | Motion and Pressure: Moments (`balanced-moments`) | Route sequence | 3 | Movable seesaw weight |

**Learn formats at the start of the audit:**

- **Inline pilot (6 topics):** teaching and checks alternated on one scrolling page, with Hint, timed Help and Reteach under each check.
- **Dialog guided journey (12 topics):** teaching came first, then a three-step "Checks" stepper. Each question opened in a dialog with **Need a clue?** and **I don’t know — explain it**.
- **Route sequence (7 topics):** teaching and worked examples, with the checks hidden in "More practice".

After the audit, all 25 lessons use one layout. Teaching, worked examples and labelled questions alternate on one page.

The "Revise tasks" column shows the count before the audit. Every topic now has three or four Revise questions.

**Also audited:**

- the KS3 index and year pages (operational text)
- the optional video prompt
- the diagram-practice exercises shown on KS3 pages
- the Try at home activities

**Not audited:** external PhET simulations, because their text is not ours to edit. Only the prompts that introduce them were audited.

## Overall findings

KS3 sentence-level language is already strong. Sentences are short, terms are introduced with explanations, and the KS3 glossary is linked from first uses. The main problems were in **procedural and operational text** and in **support that did not match the question**:

1. **Unhelpful or wrong clues.** In the 12 dialog guided journeys, 22 of 36 questions showed a generic clue, or reused a step instruction that did not match the question. Generic clues included "Look for the option that fits the change in the question" and "Trace each label to the exact feature it points to" (shown for questions with no labels).
2. **Instructions that contradicted the model or were hard to follow.** Examples: "Keep the lamp still" on a model with no lamp, and "Keep the two insects the same".
3. **Concepts and terms used in questions or feedback before Learn taught them.** Examples: concentration gradient, gamete, medium, gradient and velocity.
4. **Inconsistent representations.** Examples: red and blue atoms in questions when the lesson uses the letters X and Y, "cart" and "trolley" for the same object, and "distance–time lines" when the question shows a table.
5. **Structural load.** 18 of 25 Learn pages showed the same diagram two or three times. In 15 of these the copies were exact, and in 3 they were variations. On phones the first question was usually 2,000 to 3,500 px down the page in the dialog and route formats. 18 of 25 topics had one Revise question.

## Issue register

Severity: **S1** stops or misleads a pupil doing the task · **S2** scientific inaccuracy, ambiguity or a gap that encourages a misconception · **S3** extra cognitive load in an interactive activity · **S4** accessibility of the Learn language · **S5** vocabulary and disciplinary literacy · **S6** minor consistency.

Status: **Fixed** (changed in this phase and checked in the browser) · **Flagged** (needs a decision, a shared-component change or pupil testing).

| # | Sev | Location | Issue | Action | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | S1 | Dialog guided journeys, 12 topics (`school-catchup-ks3.js`) | 22 of 36 questions had a generic or mismatched first clue | Wrote a clue for each question that points to the evidence without giving the answer | Fixed |
| 2 | S1 | Space, check instruction | "Keep the lamp still in the model…": the model shows the Sun, not a lamp | "The Sun stays still in the model. Turn Earth and follow which way the dot faces." | Fixed |
| 3 | S1 | Adaptation, Start here | "Keep the two insects the same" was unclear | "Look at the same two insects on each bark. Which would you spot first on each one?" | Fixed |
| 4 | S1 | Moments, Start here | "Keep both weights the same" was unclear, and the action came last | States that both weights are 10 N, asks for a prediction, then "Then move it." | Fixed |
| 5 | S1 | Energy (Y7), Start here | "Which transfer is bigger? Add the two values": adding does not show which is bigger | "Compare the two bars. Which is bigger? Then add the two values." | Fixed |
| 6 | S1 | Stage headings in the guided journey (shared `school-catchup-journey.js`) | "I do · Worked example", "We do ·" and "You do ·" are teacher planning terms | "Worked example", "Guided practice", "On your own" | Fixed |
| 7 | S1 | Guided journey stage button (shared) | The button labelled **Check →** opened a question. The site standard uses Check only for marking a response | All KS3 lessons now show questions inline, so this button no longer appears in KS3 Years 7–8. Agreed names: **Check**, **Hint**, **Show answer**, **Reteach** | Fixed |
| 8 | S1 | Question dialog (shared) | **Need a clue?** and **I don’t know — explain it** differed from **Hint** and **Help** | KS3 Years 7–8 no longer use the dialog. **Help** was renamed **Show answer** on KS3, and the site standard records the new name | Fixed (other courses adopt it in their phase) |
| 9 | S2 | The Body, Learn and Revise | The Revise answer depends on concentration, but Learn named diffusion without explaining it. A hint used "concentration gradient" | Added a plain explanation of diffusion with a lungs example. The hint now uses everyday wording | Fixed |
| 10 | S2 | Reproduction, Learn and feedback | Learn said fertilisation is the joining of "sex cells", and a diagram caption said "nuclei". Feedback used "gamete nuclei fuse" without teaching "gamete" | Learn now says nuclei join and introduces "gametes". It states that fertilisation happens inside the ovule. Feedback uses taught wording | Fixed |
| 11 | S2 | Light and Sound, Learn and feedback | "Medium" appeared in questions and feedback but was not taught. Feedback on "sound travels faster than light" did not correct that idea | Learn introduces "medium". Feedback now says sound is much slower than light | Fixed |
| 12 | S2 | Adaptation, feedback on "each plant chooses" | Feedback did not address the idea that organisms choose their inherited features | Feedback explains that inherited features are not chosen, and that plants which already had the feature survived and passed it on | Fixed |
| 13 | S2 | Gas pressure, Revise | "The same gas is in a sealed piston": a piston is not a container | "sealed in a cylinder with a piston" | Fixed |
| 14 | S2 | Atoms, Revise and extra practice | Questions described red and blue atoms, but the lesson teaches the letters X and Y | Questions now use X and Y, and the feedback refers to types of atom | Fixed |
| 15 | S2 | Speed, Revise question 3 | The question described "distance–time lines" and "gradient", but it shows a table, and graphs are not taught in this lesson | The question describes steady speeds. The feedback shows the two divisions | Fixed |
| 16 | S2 | Forces, extra practice | "Velocity" is not taught in KS3 Forces | "Its speed and direction stay the same" | Fixed |
| 17 | S2 | Earth Structure: Start here and extra practice | The prediction question was logically confusing. The extra check asked about Earth's layers, which this lesson does not teach | The prediction was rewritten. The layers check was replaced with an igneous-rock question on taught content | Fixed |
| 18 | S3 | Periodic Table, Start here | The full 118-element table, which scrolls sideways, came before any teaching | Moved into a closed "Show the complete periodic table (optional)" section on the KS3 page. The first check moved from about 2,630 px to about 1,800 px down on phones | Fixed |
| 19 | S3 | 15 Learn pages | The same diagram was drawn two or three times. Each case was compared in the browser after removing controls and styling | Exact copies were removed. A short pointer such as “See the diagram above (…), with “Equal forces” selected” was added where a worked example needs the picture, or where the first copy is in a model that can be switched. Variations were kept (for example 40 N/40 N vs 40 N/20 N, and the single-group periodic table panels, now captioned by group) | Fixed |
| 20 | S3 | Opening of each lesson | Opening had "Start here" plus a separate question with no place to answer | **Start here:** now gives instructions only. **Predict:** asks one question and names the button that checks it | Fixed |
| 21 | S3 | 19 Learn pages | All teaching came first; questions opened in a dialog, away from the teaching | All 25 lessons now alternate teaching, worked example and question on one page. Each check is labelled "Question n of m" and styled differently from instructions | Fixed |
| 22 | S3 | Gas pressure page | A diagram-practice block came after the page-end navigation | Moved into the lesson's checks, before the written task | Fixed |
| 23 | S4 | Respiration, check instruction | "What an aerobic cell uses" is inaccurate and unclear | "Find where respiration happens. Then find the two substances a cell uses for aerobic respiration." | Fixed |
| 24 | S4 | Types of Reaction, check instruction | "Compare the boundaries of the open and sealed apparatus" was abstract | "Compare the open flask with the sealed flask. Where can the gas go in each one?" | Fixed |
| 25 | S4 | Light and Sound, Earth Structure: predictions | Long conditional sentences | Shorter sentences that set the scene first | Fixed |
| 26 | S4 | Cells, Revise | "Sections of straight cell edge", "insufficient" and "because of the line" (unclear what "the line" means) | Rewritten with clear wording, and the feedback explains the straight-edge evidence | Fixed |
| 27 | S4 | Photosynthesis: Start here and starch caption | "Point to the arrows" assumes pointing at the screen. "Water released as bonds form is omitted" was dense | "Find the arrows…". "The diagram leaves out the water made when the glucose units join." | Fixed |
| 28 | S4 | Science Skills ramp control | "20° · Intermediate" | "20° · Medium" | Fixed |
| 29 | S5 | Periodic Table, key idea | "(IUPAC group 17)" and "(IUPAC group 18)" in the main teaching, with IUPAC unexplained | Removed from the teaching. The note stays with the optional complete table | Fixed |
| 30 | S5 | The Body and Reproduction, extra practice | "Gas exchange surface", "inhaled air", "yet to fuse" and "delivery of the male nucleus" were not taught | Rewritten in taught language | Fixed |
| 31 | S5 | Moments, extra practice | "Magnitude" was not needed | Removed | Fixed |
| 32 | S6 | Work done | "Trolleys" in the title, but "cart" in the content | "Trolley" throughout (the test was updated to match) | Fixed |
| 33 | S6 | Recall links | "Revisit Cells and microscopes", but the topic is called "Cells" | Matches the topic name | Fixed |
| 34 | S6 | Health and Lifestyle, Respiration extra check | Mixed "respiration releases energy" with "transfers energy" | KS3 now uses "transfer energy" throughout | Fixed |
| 35 | S3 | All 25 topics | 18 topics had one Revise question, and on 7 topics Revise repeated the Learn checks | Every topic has three or four Revise questions that differ from Learn. 22 new questions were written, and the existing extra checks, variants and follow-ups were reused. Every Revise question has its own hint | Fixed |
| 36 | S6 | "Recall." prompts | Some were statements rather than questions, and they came after the opening | Each is now one **Think back:** question at the start of the lesson | Fixed |
| 37 | S2 | Diagram practice on The Body, Photosynthesis, Light and Sound, Separating Techniques | Labelling questions used terms these lessons do not teach (diaphragm, stoma, the normal, condenser) | Moved into an optional section, "Going further (optional): uses ideas from later lessons". Filtration and circuit practice stay with the checks | Fixed |
| 38 | S2 | Metals, Types of Reaction, Earth Structure | Some checks came before the teaching they depend on. One check referred to "the example" and another to "Sample A" when neither name was shown | Checks were placed after the right explanation, and the questions name what they refer to | Fixed |
| 39 | S6 | Year pages, topic finder | The filter was labelled "Subject or unit" but listed school years | Labelled "Year" on the year pages | Fixed |
| 40 | S6 | Reproduction | Learn, checks and captions now all describe fertilisation as the nuclei of two sex cells joining | Wording aligned | Fixed |
| 41 | S6 | Electricity diagram practice | The practice described the cell as providing "a potential difference" (not taught in KS3 Year 8) | "Pushes charge around the complete circuit" | Fixed |

## Before and after examples

| Register | Before | After |
| --- | --- | --- |
| Procedural (Space) | Keep the lamp still in the model and trace which way a point on Earth faces. | The Sun stays still in the model. Turn Earth and follow which way the dot faces. |
| Procedural (Adaptation) | Imagine you are a bird looking for food. Keep the two insects the same. Which would you spot first if the bark changed colour? | Imagine you are a bird looking for food. Look at the same two insects on each bark. Which would you spot first on each one? |
| Assessment support (Acids, question 1) | Clue: Look for the option that fits the change in the question. | Clue: Alkaline means a pH above 7. Which reading is above 7? |
| Assessment support (Atoms, worked example check) | Clue: Trace each label to the exact feature it points to. | Clue: Read the letter in every circle. How many types of atom are there? |
| Explanatory (The Body) | Particles of oxygen pass into the nearby blood by diffusion. | …by diffusion. In diffusion, particles spread from where they are more concentrated (crowded) to where they are less concentrated. The air in the air sacs has more oxygen than the blood arriving at the lungs. |
| Disciplinary (Light and Sound) | Sound travels as a vibration passed through matter, such as air. Light can also travel through empty space, a vacuum. | Sound travels as a vibration passed through matter, such as air, water or a solid. The matter that carries a sound is called a medium. Light does not need a medium. It can travel through empty space, a vacuum. |
| Assessment feedback (Light and Sound) | Sound moves through vibrations in a medium. There is less air to transmit them. | Sound is much slower than light, not faster. It also needs a medium, such as air, to carry its vibrations. With less air, less sound gets out. |
| Operational (shared journey) | I do · Worked example | Worked example |

## Summary of implemented changes

The audit was done in two passes, both in this pull request. The first pass fixed wording. The second pass acted on every remaining finding, after decisions agreed with the site owner.

**Agreed decisions:**

- Button names are **Check**, **Hint**, **Show answer** and **Reteach**. They apply to KS3 now and are recorded in the site standard. Other courses adopt **Show answer** in their own audit phase.
- Remove identical repeated diagrams, and keep meaningful variations.
- Use the one-page layout that alternates teaching and questions for every KS3 lesson, and mark questions clearly apart from instructions.

**What changed:**

- **Layout:** all 25 Year 7–8 lessons alternate teaching, worked example and question on one page. Questions show a "Question n of m" label and have a distinct border. Instructions start **Start here:**, predictions start **Predict:** (naming the button that checks them), and recall prompts start **Think back:**.
- **Diagrams:** identical repeats were removed on 15 lessons, with a short pointer back where needed. Variations were kept.
- **Revise:** every topic has three or four questions that differ from Learn, with question-specific hints. 22 new Revise questions were written, and the untaught Earth-layers check was replaced.
- **Clues and hints:** every Learn check and every Revise question has its own hint. Generic fallback hints no longer appear on KS3 pages.
- **Wording:** the fixes are listed in the register above (#1 to #41).
- **New regression test:** `scripts/check-ks3-language.mjs` checks all 25 lessons for:
  - question labels, hints and Reteach links
  - Start here wording
  - repeated diagrams
  - at least three distinct Revise questions with specific hints
  - control names

**Tests:**

- All 15 `check-ks3-*` scripts pass, including the new one. So do `check-periodic-table`, `check-catchup-scaffolds`, `check-instructional-layout`, and the GCSE B1, B2, C1/P1, electrolysis and photosynthesis route tests, which share components.
- Older KS3 tests were updated to the new layout and the new Revise questions.
- `check-gcse-catchup`, `check-human-catchup` and `check-gcse-respiration-revise` need the `axe-core` package, which was not available in this environment. Run them before merging.

**Verified:** every change was checked in the rendered page at phone width, and representative pages at desktop width. No page errors and no horizontal overflow at 390 px.

**Still needs people:**

- Pupil testing of the new layout, labels and hints.
- A teacher review of the 22 new Revise questions and the new hints.

## Next phase

Year 9 (`/science-catch-up/` KS3 lessons) still uses the dialog guided journey, generic clue fallbacks and the earlier control names. Move it to the same one-page layout, then continue to GCSE Learn content.
