# RP6: antimicrobial evidence

This focused package was based on main `dca9b03e44dae1ccfffa9de1e3440e77b979c7be`. It addresses the RP6 candidate in the A-level content commission; it is not a complete Topic 4 audit.

## Scope and reuse

- Preserve [RP6 Learn](../public/alevel/practical-observations.js): the credited plate photograph, scaled ruler, zone comparison, and topic [Revise question bank](../public/alevel/index.html). The old `#practical-6-practice` address still reaches the short in-page activity.
- [Challenge](../public/alevel/rp6-antimicrobial-pilot.js) opens at `/alevel/#practical-6?route=challenge`. Its stable task IDs are `challenge-control`, `challenge-area`, `challenge-compare` and `challenge-design`. They progress from interpreting a solvent control to area, limits of inference, and evaluating a changed variable and repeat design. Optional Reteach explains the relevant concepts; Hint and delayed Help use the existing pilot behaviour.
- [Independent Practice](../public/alevel/independent-practice/antimicrobial-evidence/index.html) is a separate assignable 25–35-minute written activity, linked from RP6 and the aseptic Learn page. It asks for observations, clear-agar area, measurement uncertainty, variation across independent plates and fair comparison of media. Students answer in their books and self-review against criteria and models. The practical opens it in a labelled new tab so work left in the current practical is retained.
- The new plate schematic and the assignment's schematic are original, illustrative figures, with equivalent simulated data in accessible tables. Their datasets are explicitly labelled as simulated; they are not photographs or measured results. The existing credited photograph remains available in Learn.
- RP6's existing question feedback no longer says a solvent-only control alone proves that an antimicrobial caused a zone. It explains that the control helps assess the disc and solvent under the conditions tested.

## Scientific and assessment evidence

- [AQA 7402 practical assessment](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/practical-assessment), RP6 and practical skills 2.1–2.4 and 3.2–3.3: aseptic investigation, evaluating evidence and processing data. Digital work prepares a learner but does not establish practical competence.
- [AQA practical handbook](https://filestore.aqa.org.uk/resources/biology/AQA-7401-7402-PHBK.PDF), January 2026 v2.3, RP6 example and teacher notes, pp. 103–110: circular zones, method variants and the potential influence of diffusion and the agar. This package does not give instructions for culturing microorganisms outside a supervised practical.
- [AQA 7402 Paper 1, June 2023, Question 5](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74021-QP-JUN23.PDF) and [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74021-MS-JUN23.PDF): use of practical controls, inhibition-zone measurements and numerical interpretation. The new illustrations, data, prompts and feedback are independently authored; this source is used for demand rather than copied questions or datasets. The package does not treat overlap of ranges as a statistical test.
- [AQA AS Paper 2, June 2023 examiner report](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74012-WRE-JUN23.PDF), question 8: interpreting the consequences of errors, and clear mathematical working, informed the distinction between measurement uncertainty and variation across independently prepared plates.

## Accuracy and interaction checks

Zone diameter is defined as the diameter across the whole zone including the disc or well. The calculated **clear agar outside** it is the total circular area minus the disc or well area. Using π = 3.142: the 18 mm zone with a 6 mm disc gives `3.142 × (9² − 3²) = 226.224`, rounded to `226 mm²`; the assignment's 24 mm and 20 mm zones around 8 mm wells give `402.176` and `263.928 mm²`, rounded to `402` and `264 mm²`; their area ratio is `128/84 ≈ 1.52`.

Under the stated conditions a zone reflects absence of visible growth, not necessarily killing. Zone size may also be influenced by diffusion, concentration and amount applied. Results from plates do not by themselves establish clinical effectiveness, a causal mechanism, statistical significance, or a universal ranking.

`scripts/check-rp6-evidence.mjs` exercises the new response checking, wrong answers, Reteach, timed Help, written self-review, response and feedback restoration, old practice hash, new-tab assignment and 320/1280 px layouts. It checks serious/critical axe findings on both new interfaces at 320 px and confirms the existing RP3 pilot retains its default support behaviour. The test is registered alongside practical navigation in browser CI. The broader practical, Topic 4, RP3, site and flashcard checks were also run during development. See the final PR checks for the final-head outcome; automated checks are not evidence that students have learned or can perform the practical.

Remaining limits: no physical-phone, manual screen-reader or classroom testing has been performed. The assignment's duration is an estimate, not a measured completion time. This package does not implement a new RP6 simulation or the broth/serial-dilution variant. The separate Topic 4 concept-level `#challenge-a4-aseptic` still shows its development state; the new practical Challenge concerns antimicrobial evidence and does not claim to cover every aseptic-technique objective.
