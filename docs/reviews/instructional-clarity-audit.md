# Instructional clarity: work in progress

Started on main `c8d9ae3`. This record covers the changes below, not a completed site-wide audit. The separate simulation audit and open diagram audit contain further inventories. Open PRs #200–202 cover simulations and were not changed here.

## Findings and changes

- The diagram-practice model was initially open but closed when a student opened a question, separating the model from the task. It is now directly visible. In the sliding-filament lesson, the cue names the controls and what to compare. The label task now has a short title and retains its nearby selection/drag instruction; its original storage key is preserved.
- Diagram-practice choices used toggle buttons for a single answer. They now use a labelled native radio group, with the question as its accessible name, keyboard selection, and a separate checked result. Correct feedback includes the existing scientific explanation. The model, questions and responses retain their existing sequence.
- GCSE and A-level question options used thick raised card styling. Within their question fieldsets, options now use a quieter border without the raised shadow. Human Biology's question options use a thinner border and readable body size. Checked-answer and selection behaviour is unchanged. KS3 catch-up already groups choices with the check and uses textual feedback; its different activity controls were not forced into this pattern.
- The visual conventions now state the hierarchy for explanation, action, checks, choices, feedback and support, and describe purposeful integrated checks.

## Reference limitation

The web lookup reports current BBC Bitesize teaching pages blocked by robots.txt. An independently accessible [BBC-hosted app image](https://ichef.bbci.co.uk/images/ic/1280xn/p063s6xq.jpg) shows the same GCSE Biology topic on phone and tablet: a clear topic heading and short introduction precede separate revision, video and test navigation, pagination and a prominent visual. This is a promotional image of the app, not evidence of current website behaviour or its question and feedback states. A [Bitesize-branded printed revision sample](https://www.pearsonschoolsandfecolleges.co.uk/asset-library/pdf/Secondary/Revision/BBC-Bitesize/9781406685763-bitesize-edexcel-gcse-9-1-combined-science-trilogy-revision-guide-higher.pdf) is another possible reference, but is a different medium. The general principles of hierarchy, proximity and purposeful sequencing are compatible with the app example; Narajos retains integrated checks. A direct desktop/mobile comparison of current KS3 and GCSE teaching and quizzes remains outstanding.

## Verification and remaining work

The focused diagram test covers the A-level sliding-filament activity at 320, 390 and 1280 CSS pixels, 200% CSS zoom, keyboard radio navigation, wrong/correct checking and automated axe WCAG 2/2.1 A/AA checks. The shared renderer was also exercised for KS3 filtration, GCSE electrolysis and Human Biology airway activities at 390 px. Site, Topic 6 and GCSE B1 route checks passed on current main. Existing KS3 check and Human Biology assessment journeys passed with system Chromium, including keyboard, touch, feedback and saved response checks. A 390 px sliding-filament screenshot was inspected after the changes. Further visual review across courses, simulations and response types, screen-reader testing and before/after comparisons remain necessary.
