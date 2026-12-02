# Instructional clarity audit

This audit reviews shared teaching and question patterns and representative activities across KS3, GCSE Combined Science, A-level Biology and Human Biology, including Learn, Revise, Challenge, Independent Practice and practical simulations. The wider [simulation instructional audit](../simulation-instructional-audit.md) records model-specific reviews and exceptions. Current main and overlapping work were checked before changes; the bioenergetics model note was merged from main.

## Findings and changes

- Teaching, question disclosures and response options sometimes had competing borders and surfaces. Diagram practice now displays the reference model directly and keeps it visible while questions are open. Its explanations use plain, compact definitions; question-specific diagrams remain visible within their question.
- Diagram single-choice answers now use native labelled radio groups with distinct selected and checked states. Correct feedback includes the existing scientific explanation. Specific matching prompts are retained, including the GCSE inheritance task; storage keys and checking logic remain intact.
- GCSE, A-level and Human Biology revision options use quieter borders, with visible radio controls, focus and checked feedback. Human Biology's choice text wraps on narrow screens and under enlarged content. The matching question-option rules in the A-level RP1, RP2, RP3, RP4, RP7, RP9, RP11 and RP12 simulations and the muscle-contraction model use the same quieter treatment, retaining their specialised sequences.
- GCSE amylase, reaction time, reacting masses, temperature change, spring extension, trolley investigation, wave measurement, electricity, concentration, plant transport and infrared lessons repeated worked diagrams in the opening. Their opening tables or introductory figure remain, as does the separate infrared absorption/emission diagram; the repeated diagrams remain beside the relevant worked steps. The wave evidence table keeps its short heading intact at 320 px. This removes repeated scrolling without removing the scientific explanation or integrated checks. Other repetitions were retained where their instructional purpose needs further review.
- The [visual conventions](../visual-conventions.md) now describe the hierarchy of explanation, instructions, questions, options, feedback and optional support, and purposeful integrated checks.

## Reference and scope

The user supplied desktop screenshots and a print-to-PDF capture of the BBC Bitesize GCSE nervous-system guide. Its clear headings, short paragraphs, lists, generous whitespace and labelled diagrams near the explanation informed the audit. Narajos retains integrated questions and feedback during teaching; BBC branding and artwork are not copied. The supplied captures do not show mobile website behaviour or quiz feedback, and the web research tool could not access the current pages. The available [BBC app image](https://ichef.bbci.co.uk/images/ic/1280xn/p063s6xq.jpg) is a supplementary reference, not a current website comparison.

## Verification and exceptions

- Browser CI at `45565a1` passed, including Chromium, Firefox, WebKit, accessibility checks and real 200% and 400% browser zoom on KS3 cells, RP3 and Human Biology. Site, browser and RP1/RP2 CI passed for follow-up `ceeb7fd`; re-run on later changes.
- Captures at 320, 390 and 1280 px covered KS3 cells, GCSE osmosis and amylase Learn, A-level sliding filament, Human Biology Learn and Challenge, RP3 and co-transport Independent Practice; sampled pages did not overflow. Inheritance matching was inspected at 320 and 1280 px. The RP3 prediction and amylase worked example were rechecked after their changes.
- Local checks covered the site, GCSE B1 routes, Human Biology assessment and saved responses, RP3's complete journey, diagram labelling, inheritance keyboard matching, selection and feedback, and automated axe checks. Diagram radio-group accessible names and checked state were also inspected through the browser accessibility tree. These checks do not replace testing with a live screen reader, which was unavailable in this environment.
- CSS zoom at 390 px showed overflow in KS3 navigation and RP3 controls, but is not browser zoom; the actual browser-zoom checks above passed. The supplied BBC material did not allow a direct comparison of its quiz or feedback states. The retained practical and model-specific limitations are recorded in their own audit documents.
- The Chromium drag test once sent the pointer to a target below the viewport. The test now positions both controls visibly; focused mouse and touch drags passed, and CI at `45565a1` passed the full interaction job.
- RP1 and RP2, merged after the first review, were revisited at 320, 390 and 1280 px. Their initial task views did not overflow. RP1's full core journey, RP2's core and Apply journeys, RP2's 21 MCQ variants, and opening-state axe checks passed after the option styling change. See the [RP1/RP2 review](rp1-rp2-simulation-draft.md) for model and subject-review limitations.
- After aligning the remaining duplicated practical-option rules, the RP4, RP7, RP9, RP11, RP12 and muscle-contraction suites passed, exercising their respective simulations, feedback, persistence and responsive or accessibility checks. RP12 and RP9 question views were also inspected at 320 px. PR #206's separate link-label changes were merged into the branch without a conflict.

The recorded visual checks are representative, not an element-by-element review of every lesson or simulation. The next audit work is:

1. Review KS3 catalogue and Year 9 lesson checks, then the remaining GCSE and A-level Learn, Revise, Challenge and Independent Practice renderers, including written, numerical and diagram responses. Check help, checked feedback, progression and restored responses in context rather than assuming a shared class guarantees the same experience.
2. Review Human Biology's remaining question and teaching families and the simulations not covered by the focused practical suites; reconcile model-specific findings with the separate simulation and diagram audit records.
3. Test representative journeys using a live screen reader, including group names, status announcements, disclosures and return to a saved response. Browser accessibility-tree assertions and axe are useful but do not establish the spoken experience.
4. If accessible reference material becomes available, compare BBC quiz and feedback states and mobile teaching pages. The user-supplied reference covers desktop teaching, not those states.

Do not interpret this record as proof of full WCAG conformance or a completed review of every resource.
