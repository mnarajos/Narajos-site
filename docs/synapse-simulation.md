# Cholinergic synapse step-through

Status: stage 1 of a two-stage plan agreed with the owner on 27 December 2026 (decision: "guided steps, then drugs"; page in the simulations list and linked once from the lesson).

The page is `/alevel/synapse/` (`public/alevel/synapse/index.html`). It is linked from the Simulations list, from the "More:" line of the A-level Topic 6 synapse Learn page, and from the Topic 6 Challenge page for neural signalling evidence. Check it with `node scripts/check-synapse-simulation.mjs` (Playwright and axe-core).

## What stage 1 teaches

The sequence is the six-mark sequence that AQA mark schemes credit for a cholinergic synapse (specification 3.6.2.2), plus the removal and recycling of acetylcholine. Ten steps: the structures; an action potential depolarises the presynaptic membrane; calcium ion channels open and calcium ions diffuse into the synaptic knob; vesicles fuse with the presynaptic membrane; acetylcholine is released; it diffuses across the cleft; it binds to receptors; sodium ions enter and the postsynaptic membrane depolarises; acetylcholinesterase hydrolyses acetylcholine; choline and ethanoic acid are taken back into the presynaptic neurone and used to remake acetylcholine using ATP. Each step carries the wording AQA credits and one exam tip taken from the common errors in AQA examiners' reports (calcium ions in not out, "fuse with", "receptor" not "active site", "less" or "no" in a drug answer).

Five questions are asked before the step that answers them (steps 3, 4, 7, 8 and 9). The step's explanation is hidden until the question is checked or skipped, so the caption does not give the answer away. Each wrong option has its own explanation. There is a Hint, a Reteach link to the Learn lesson (new tab, so the question is kept) and "Skip and watch". Show answer is not offered: the question is a prediction before a demonstration, not an assessed item, and skipping shows the step.

## Model design

- One drawing, `viewBox 0 0 620 580`, reusing the geometry and colours of the Topic 6 Challenge synapse figure: two-block calcium ion channels on both sides of the knob, green calcium ions, red acetylcholine, Pac-Man acetylcholinesterase, teal receptors.
- Every frame is a pure function of the step `k` and progress `p` (`frame(k,p)` in the page script), so Back restores the exact earlier picture. Positions of the particles come from short key-frame paths in the page script; the small wobble on diffusing acetylcholine depends only on time within the step.
- The amber glow marks depolarisation of a membrane. The key under the drawing says so, and the "model limits" fold-out says it is a change in membrane potential and not a substance.
- Reduced motion: each step jumps to its end state; Play moves one step at a time.
- Saved on the device under `nj-synapse-v1` (which questions have been checked). A failed save shows a visible message.

## Limits (state these when describing the page)

- Simplified and not to scale: two receptors with two binding sites each, three calcium ions per side, six acetylcholine molecules. Real synapses have many more, and movement is random.
- Mitochondria are not drawn; ATP is named in the step 10 text only.
- Only an excitatory cholinergic synapse is shown. Summation, inhibitory synapses and drugs are not in stage 1.
- The wording for step 10 (choline and ethanoic acid taken back into the presynaptic neurone) follows AQA-style mark schemes. The muscle contraction page says that choline is taken back and acetate spreads into the surrounding fluid; the two statements are not identical and have not been reconciled.
- The scientific review of the model and the questions is not independent. The owner has not yet used it.

## Stage 2 (not built)

Buttons for a calcium ion channel blocker, a receptor blocker and an acetylcholinesterase inhibitor, with a postsynaptic membrane-potential trace for predict-then-test. The specification asks students to use information provided to predict and explain the effects of specific drugs, not to recall drug names, so the buttons should give the drug's action as information.
