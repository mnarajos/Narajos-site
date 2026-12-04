# KS3 Learn reading pilot: working record

This is a working record, not a completed accessibility or science review. The pilot retains the existing topic IDs and route wrapper.

| Lesson | Before | Work in progress |
| --- | --- | --- |
| Science Skills | Ramp and explanations followed by separate checks and guided journey | Scrollable explanation and check for change, measurement and controls; matching ramp figures beside each step. |
| Cells | Labelled models and organelle lists preceded microscope photos; checks followed teaching | Microscope photos first, with a bridge to labelled models; shared and smaller structures grouped separately, with checks beside them. |
| States of Matter | States and compression introduced before melting; checks grouped separately | Solid motion, energy during melting, then liquid motion, with checks interleaved. A labelled schematic heating curve tracks the particle-model snapshots through warming liquid. |
| Health and Lifestyle | Nutrient list and digestion explained before checks | Checks follow nutrient roles, food composition, digestion and absorption, and transport and use. A food-to-cell sequence sits beside the relevant explanation. |
| Periodic Table | One dense paragraph covered three groups; checks grouped separately | Separate group explanations, focused group figures and predictions with interleaved checks. The corrected full table remains available. |
| Motion and Pressure | Balloon enquiry and warming before compression | Labelled blocked-pump observation, collision check, compression observation and explanation, then compression check. Free exploration and other variables follow the core explanation as optional material. |

The pilot keeps inline teaching and checks mounted when changing routes, so current selections and feedback survive a return. They are also saved in tab-session storage for a reload; a warning appears if saving fails. Inline Hint is immediate; answer-explaining Help becomes available ten seconds after Hint is opened. Existing separate Revise and Challenge route machinery remains in use. Review whether earlier guided questions and direct task behaviour are fully preserved before treating the pilot as complete.

The teaching checks have the following purposes:

| Lesson | Teaching sequence and purpose of checks | Independent application |
| --- | --- | --- |
| Science Skills | Observe the ramp; identify the changed angle; identify the measured distance; diagnose a release-point control. Matching ramp figures show each factor. | Plan a sugar-dissolving investigation, including a reason for a control. |
| Cells | Compare microscope images and models; identify a shared membrane and protein-making ribosomes; identify the leaf cell's wall; use evidence about chloroplasts and uncertain images. | Identify the structures described in a leaf cell and explain their jobs. |
| States of Matter | Observe a warming solid; reason about energy on the flat melting section; compare particle motion after melting. | Apply the mechanism to melting lauric acid. |
| Health and Lifestyle | Compare foods and nutrient roles; interpret one food's nutrient row; follow starch through digestion and absorption; link blood transport to respiration in a cell. | Evaluate an energy-only diet claim and explain the use of protein for growth. |
| Periodic Table | Read groups; predict a Group 1 metal's property; predict a Group 7 property; infer the behaviour of a Group 0 element. | Predict a property of rubidium and explain the group evidence. |
| Motion and Pressure | Observe collisions in the model; link compression to more frequent wall collisions; relate the increased pressure to the force on a piston. | Explain why a sealed syringe becomes harder to push. |

Feedback for each checked option addresses the choice's reasoning. The pupil can change an answer and check again; the preceding explanation remains in the same scrollable page, with a Reteach link beside the check. A named Hint is available alongside each inline check, followed by optional answer-explaining Help. Additional checks and free exploration follow the independent application where practical.

Automated checks so far: all six pages showed no document-level horizontal overflow at 320, 390, 768 and 1280 CSS pixels with reduced motion; keyboard activation of a correct inline choice and its feedback survived a Learn → Revise → Learn transition and reload on each page. Each visible inline check was exercised with a distractor and its specific feedback; independent written drafts were checked after reload. Direct Revise task 1 and Reteach return were checked for all six. The melting model's particle label and graph marker were checked together; the ramp's guided and optional controls and the pump model's guided and free modes were exercised. An axe-core WCAG A/AA scan of each main region reported no violations. Existing KS3 route, Help-return, year browsing, enquiry, explicit-check and particle-animation scripts passed; the diagnostic script was adapted to the new inline sequence and also passed. The repeatable pilot check is `node scripts/check-ks3-reading-pilot.mjs`.

Opening sections, teaching checks and independent applications were visually inspected at all four widths, and the openings of all six lessons in Chromium at actual 200% zoom. The accessibility tree was checked for named radio groups and the heating-curve image; arrow keys move between choices. This is not a test with a screen-reader application or a check of every simulation control. A screen reader and the managed system-package helper are not present in this environment. The inline teaching checks and feedback were reviewed against their preceding explanations; independent scientific review remains useful. Some existing scripts require a Playwright browser that is absent in this environment; the pilot browser checks used system Chromium.

Diagram PR #198 merged as `86d98fd1` on 4 December 2026. The pilot is based on that merge: its ramp diagram and other audit changes are retained, and its mobile food-flow layout is used for the repositioned sequence. PR #230 was still open at head `2c6aaa7c` when reviewed; its changed files did not overlap this pilot. Existing diagram source files were not edited in this pilot. Recheck the open PR before integration because it remains active.
