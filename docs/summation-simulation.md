# Summation and inhibitory synapses simulation

Page: `/alevel/summation/`. It follows on from the [cholinergic synapse model](synapse-simulation.md). Check it with `node scripts/check-summation-simulation.mjs`.

## One model, one address for each course (owner's choice, 29 December 2026)

The owner chose one shared model with the exam board set by the link the student followed, rather than two full copies.

- The address sets the board: `?board=ocr` is OCR A and no parameter is AQA. This is the same setting as the cardiac cycle model. An "Exam board" switch (AQA, OCR A) beside the specification reference matches the cardiac cycle model (owner's choice, 30 December, replacing an earlier choice of no switch). The drug effects page is AQA only and has no switch.
- `public/assets/step-model.js` holds the controls, captions, questions and saving, shared with [drug effects](synapse-drugs-simulation.md). `synapse-summation.js` holds the drawing, graph, steps and questions. `BOARDS` in it holds only words that differ.
- In the pages, `aqa-only` and `ocr-only` mark text that shows for one board. Progress is saved separately for each board.
- The cholinergic synapse page works in the same way (its OCR A words are in the `OCR` block of its script).

### OCR A versions (30 December 2026)

- `/alevel/summation/?board=ocr` and `/alevel/synapse/?board=ocr`. The board switch and the simulations list lead to them. OCR A pages have no lesson links yet; add them when the lessons exist.
- OCR A has one extra task at the end of Test yourself: a table of membrane potentials, because OCR has set one.
- Evidence read: H420/01 question papers and mark schemes for June 2024 and June 2025 and the H420/03 mark schemes for the same years have **no synapse question**. So the wording rests on the June 2023 H420/01 mark scheme and report (question 18: "synaptic cleft", not "synapse"; vesicles fuse and do not cross the cleft; "no vesicles released" not allowed), OCR's sample paper (spatial summation), and older OCR questions on GABA (chloride ions enter, hyperpolarised, threshold not reached) and on "active site" for a receptor not being credited.
- The H420 specification PDF did not open; 5.1.3(d) was read from a reproduction and the notes in `docs/ocr-biology-a/`.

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

Not started: buttons that let the student send impulses freely, and the neuromuscular junction comparison (AQA).
