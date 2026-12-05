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

| Year | Topic (page) | Learn format | Revise tasks | Interactive models |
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

The three Learn formats behave differently:

- **Inline pilot (6 topics):** teaching and checks alternate on one scrolling page, with Hint, timed Help and Reteach under each check.
- **Dialog guided journey (12 topics):** teaching comes first, then a three-step "Checks" stepper. Each question opens in a dialog with **Need a clue?** and **I don’t know — explain it**.
- **Route sequence (7 topics):** teaching with worked examples, then three Revise questions with Hint, Help and Reteach.

**Registers audited on every page:** operational (buttons and navigation), procedural ("Start here", predictions, model instructions), explanatory (key idea and worked examples), disciplinary (vocabulary and scientific statements) and assessment (checks, Revise and extra practice).

**Not yet audited in KS3:** the KS3 index and year pages beyond their link labels, external PhET simulations, optional videos, and the diagram-practice block at the end of the gas pressure page. Feedback text for every option in the Learn checks was read in the source. It was not opened one by one in the browser.

## Overall findings

KS3 sentence-level language is already strong. Sentences are short, terms are introduced with explanations, and the KS3 glossary is linked from first uses. The main problems were in **procedural and operational text** and in **support that did not match the question**:

1. **Unhelpful or wrong clues.** In the 12 dialog guided journeys, 22 of 36 questions showed a generic clue, or reused a step instruction that did not match the question. Generic clues included "Look for the option that fits the change in the question" and "Trace each label to the exact feature it points to" (shown for questions with no labels).
2. **Instructions that contradicted the model or were hard to follow.** Examples: "Keep the lamp still" on a model with no lamp, and "Keep the two insects the same".
3. **Concepts and terms used in questions or feedback before Learn taught them.** Examples: concentration gradient, gamete, medium, gradient and velocity.
4. **Inconsistent representations.** Examples: red and blue atoms in questions when the lesson uses the letters X and Y, "cart" and "trolley" for the same object, and "distance–time lines" when the question shows a table.
5. **Structural load.** 18 of 25 Learn pages show the same diagram two or three times. On phones the first question is usually 2,000 to 3,500 px down the page in the dialog and route formats. 18 of 25 topics have one Revise question. These are flagged below, not changed.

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
| 7 | S1 | Stage button in the guided journey (shared) | The button labelled **Check →** opens a question. The site standard uses Check only for marking a response | Rename, for example to **Answer the question →**. Ten GCSE and KS3 tests rely on the current name | Flagged |
| 8 | S1 | Question dialog (shared) | **Need a clue?** and **I don’t know — explain it** differ from **Hint**, **Help** and **Reteach**, which pupils see on other KS3 pages | Align with the standard's control names and timing as a shared-component change | Flagged |
| 9 | S2 | The Body, Learn and Revise | The Revise answer depends on concentration, but Learn named diffusion without explaining it. A hint used "concentration gradient" | Added a plain explanation of diffusion with a lungs example. The hint now uses everyday wording | Fixed |
| 10 | S2 | Reproduction, Learn and feedback | Learn said fertilisation is the joining of "sex cells", and a diagram caption said "nuclei". Feedback used "gamete nuclei fuse" without teaching "gamete" | Learn now says nuclei join and introduces "gametes". It states that fertilisation happens inside the ovule. Feedback uses taught wording | Fixed |
| 11 | S2 | Light and Sound, Learn and feedback | "Medium" appeared in questions and feedback but was not taught. Feedback on "sound travels faster than light" did not correct that idea | Learn introduces "medium". Feedback now says sound is much slower than light | Fixed |
| 12 | S2 | Adaptation, feedback on "each plant chooses" | Feedback did not address the idea that organisms choose their inherited features | Feedback explains that inherited features are not chosen, and that plants which already had the feature survived and passed it on | Fixed |
| 13 | S2 | Gas pressure, Revise | "The same gas is in a sealed piston": a piston is not a container | "sealed in a cylinder with a piston" | Fixed |
| 14 | S2 | Atoms, Revise and extra practice | Questions described red and blue atoms, but the lesson teaches the letters X and Y | Questions now use X and Y, and the feedback refers to types of atom | Fixed |
| 15 | S2 | Speed, Revise question 3 | The question described "distance–time lines" and "gradient", but it shows a table, and graphs are not taught in this lesson | The question describes steady speeds. The feedback shows the two divisions | Fixed |
| 16 | S2 | Forces, extra practice | "Velocity" is not taught in KS3 Forces | "Its speed and direction stay the same" | Fixed |
| 17 | S2 | Earth Structure, Start here and extra practice | The prediction question was logically confusing. "Inward side of the mantle" referred to labels that are not shown | Rewritten as plain questions | Flagged in part: Earth's layers are not taught in this Learn page |
| 18 | S3 | Periodic Table, Start here | The full 118-element table, which scrolls sideways, came before any teaching | Moved into a closed "Show the complete periodic table (optional)" section on the KS3 page. The first check moved from about 2,630 px to about 1,800 px down on phones | Fixed |
| 19 | S3 | 18 of 25 Learn pages | The same diagram appears two or three times, adding a screen or more of scrolling on phones | Keep the interactive opening model and refer back to it, or show the copy only on wide screens | Flagged (template-level, and tested by `check-ks3-explanation-visuals`) |
| 20 | S3 | Dialog and route Learn pages | Opening has "Start here" plus a separate "Predict" question with no place to answer. Two questions compete | Merge them into one instruction, or add a quick response | Flagged |
| 21 | S3 | Dialog Learn pages | All teaching comes first, then the questions open in an overlay away from the teaching. On phones the first question is 2,000 to 3,500 px down the page | Extend the inline pilot pattern, after reviewing the pilot | Flagged (architectural) |
| 22 | S3 | Gas pressure page | A diagram-practice block appears after the page-end navigation ("Choose another Year 8 topic") | Move it before the navigation or into More practice | Flagged |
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
| 34 | S6 | Health and Lifestyle | Mixes "respiration releases energy" with "transfers energy" | Choose one KS3 convention and apply it across topics | Flagged |
| 35 | S3 | 18 of 25 topics | Revise has one question, so retrieval practice is thin | Author more Revise questions | Flagged (content development) |
| 36 | S6 | "Recall." prompts | Some are statements or instructions rather than recall questions, and some appear after the opening question | Review their order and wording with the opening redesign (#20) | Flagged |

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

- 11 learner-facing source files and 2 test files were edited. A new script, `scripts/dump-ks3-text.mjs`, saves rendered KS3 text for future audits. The changes are wording changes, plus one KS3-only disclosure for the complete periodic table and one shared stage-label change.
- Every KS3 browser test passes (14 scripts), as do `check-periodic-table`, `check-catchup-scaffolds`, `check-instructional-layout`, and the GCSE B1, B2, C1/P1, electrolysis and photosynthesis route tests that use the shared guided journey.
- `check-gcse-catchup`, `check-human-catchup` and `check-gcse-respiration-revise` could not run in this environment, before or after the changes, because the `axe-core` package is not installed. Run them before merging.
- No page errors were reported after the changes. Phone pages still have no horizontal overflow.

**Verified:** each change was checked in the rendered page at phone width, or in the opened dialog for clues. Scientific statements were checked against the KS3 programme of study and the lesson's own teaching.

**Needs further investigation:**
- Pupil testing of the new clues and openings.
- A teacher review of the reproduction and diffusion wording.
- Decisions on the flagged structural items (#7, #8, #19 to #22, #35).

## Next phase

Year 9 (`/science-catch-up/` KS3 lessons) uses the same guided journey and clue fallback. Extend `journeyClues` and the clue survey to Year 9, then continue to GCSE Learn content.
