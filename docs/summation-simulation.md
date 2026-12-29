# Summation and inhibitory synapses simulation

Page: `/alevel/summation/`. It follows on from the [cholinergic synapse model](synapse-simulation.md). Check it with `node scripts/check-summation-simulation.mjs`.

## One model, one address for each course (owner's choice, 29 December 2026)

The owner chose one shared model with the exam board set by the link the student followed, rather than an exam board switch on the page or two full copies.

- `public/assets/synapse-summation.js` and `.css` hold the drawing, graph, steps, questions and controls for every course.
- The page (`public/alevel/summation/index.html`) holds the course header, links and three settings on `<main>`: `data-board`, `data-store` (where progress is saved, so courses stay separate) and `data-lesson` (the link after a wrong answer).
- `BOARDS` in the script holds only words that differ. AQA uses the default words.
- **No OCR A page exists yet.** Before adding one, check the tips and questions against OCR's specification and the 2024 and 2025 H420 papers, mark schemes and examiners' reports. Keep it unlisted until the OCR A course is released.

## What it shows

Three presynaptic neurones form synapses with one postsynaptic neurone: A and B are excitatory, C is inhibitory (hidden until step 4). A graph of the postsynaptic membrane potential draws at the same time.

| Step | Impulses | Result |
| --- | --- | --- |
| 1 One impulse | A once | Threshold not reached |
| 2 Temporal summation | A three times, quickly | The third reaches the threshold |
| 3 Spatial summation | A and B together | Threshold reached |
| 4 An inhibitory synapse | C once | Hyperpolarised |
| 5 Excitation and inhibition together | A, B and C together | Threshold not reached |

Learn has no questions. Test yourself asks one prediction question before each of steps 2 to 5. Play and Next step each play one step and wait; the exam tip appears when the step ends, as on the synapse page.

## Evidence for the wording

- AQA 7402 3.6.2.2 names temporal and spatial summation and inhibition by inhibitory synapses. OCR A H420 5.1.3(d) names summation and control, with excitatory and inhibitory synapses.
- AQA Paper 2, June 2022: name and explain the summation shown on a graph of postsynaptic potential. Credit is for enough acetylcholine, or enough sodium ions, in a short time to reach the threshold.
- AQA Paper 2, June 2018 and June 2024: the inside is more negative and **more sodium ions must enter** to reach the threshold; few students gave the second point. These AQA points were taken from the site's exam-trap notes and a tutor's summary of the reports, not reread in AQA's own files for this page.

## Limits (also stated on the page)

Potentials are typical values (resting −70 mV, threshold −55 mV) and each impulse has a larger effect than in a real neurone. The graph stops at −45 mV so that small changes can be seen; the action potential goes off the top. Only chloride ions entering is shown for inhibition; potassium ions leaving is mentioned in words. Calcium ions, removal of the neurotransmitter and drugs are not shown.

Not started: buttons that let the student send impulses freely, drug effects, and the neuromuscular junction comparison (AQA).
