# Cholinergic synapse step-through

Status: stage 1 of a two-stage plan agreed with the owner on 27 December 2026 (decision: "guided steps, then drugs"; page in the simulations list and linked once from the lesson). The figure and the question card were revised on 28 December 2026 after the owner's first look (see "Changes after the owner's first look").

The page is `/alevel/synapse/` (`public/alevel/synapse/index.html`). It is linked from the Simulations list, from the "More:" line of the A-level Topic 6 synapse Learn page, and from the Topic 6 Challenge page for neural signalling evidence. Check it with `node scripts/check-synapse-simulation.mjs` (Playwright and axe-core).

## What stage 1 teaches

The sequence is the six-mark sequence that AQA mark schemes credit for a cholinergic synapse (specification 3.6.2.2), plus the removal and recycling of acetylcholine. Ten steps: the structures; an action potential depolarises the presynaptic membrane; calcium ion channels open and calcium ions diffuse into the synaptic knob; vesicles fuse with the presynaptic membrane; acetylcholine is released; it diffuses across the cleft; it binds to receptors; sodium ions enter and the postsynaptic membrane depolarises; acetylcholinesterase hydrolyses acetylcholine; choline and ethanoic acid are taken back into the presynaptic neurone and used to remake acetylcholine using ATP. Each step carries the wording AQA credits and one exam tip taken from the common errors in AQA examiners' reports (calcium ions in not out, "fuse with", "receptor" not "active site", "less" or "no" in a drug answer).

Five questions are asked before the step that answers them (steps 3, 4, 7, 8 and 9). The step's explanation is hidden until the question is checked, so the caption does not give the answer away. Each wrong option has its own explanation. Before answering the card has one button, Check. After a wrong answer the feedback adds a "Revise this in the lesson" link to the Learn lesson (new tab, so the question is kept). There is no Hint, Reteach or Skip button: the owner found four buttons too much to think about, and a skip button is an escape route. The "Go to step" chips still let a student jump past a question; a question jumped past is not listed as checked. Show answer is not offered: the question is a prediction before a demonstration, not an assessed item.

## Model design

- One drawing, `viewBox 0 0 620 580`, in absolute coordinates, reusing the colours of the Topic 6 Challenge synapse figure: two-block calcium ion channels on both walls of the knob, green calcium ions, teal receptors, Pac-Man acetylcholinesterase.
- Both neurones are widest at the synaptic cleft: the presynaptic knob is a bell on a narrow stalk and the postsynaptic neurone is a funnel that narrows to a neck. Neither is a rectangle.
- Each receptor is 63 units wide and stands 26 units above the postsynaptic face (y = 320), so it reaches into the cleft. It has two notches shaped to fit the acetylcholine slice and a pore between them that opens when acetylcholine is bound.
- Acetylcholine is drawn as a small slice (a 60 degree point and a crust). It tumbles while it diffuses, settles point down in a notch of a receptor, then turns to enter the mouth of the enzyme point first. The mouth of the enzyme is a slightly wider wedge, so the slice fits it. After a short pause the slice is cut across into two pieces: the point is ethanoic acid and the crust end is choline. The pieces are different colours and shapes, so shape and colour tell the products apart.
- Every frame is a pure function of the step `k` and progress `p` (`frame(k,p)` in the page script), so Back restores the exact earlier picture. Positions of the particles come from short key-frame paths in the page script; the small wobble on diffusing acetylcholine depends only on time within the step.
- The amber glow marks depolarisation of a membrane. The key under the drawing says so, and the "model limits" fold-out says it is a change in membrane potential and not a substance.
- Above the drawing a banner shows "Step N of 10", the step title and a ten-part progress bar. At a question it reads "Predict what happens next" and does not name the step. It is hidden from screen readers because the caption carries the same heading. In Play the finished step is held for about 1.7 seconds before the next one starts, and the banner flashes when it changes (no flash under reduced motion).
- Reduced motion: each step jumps to its end state; Play moves one step at a time.
- Saved on the device under `nj-synapse-v1` (which questions have been checked). A failed save shows a visible message.

## Changes after the owner's first look (28 December 2026)

Receptors that stand out into the cleft; wider, less blocky neurones; acetylcholine as a slice that fits the enzyme and is cut in two; a step banner and a pause between steps in Play; one button on the question card; the "Correct answer" and "Your answer" tags on their own line (they had run on after the option text, so the last word of the option wrapped). Not decided with the owner: whether Play should stop after each step instead of pausing (the alternative offered), and whether a one-line hint should be shown under each question instead of a hidden hint.

## Limits (state these when describing the page)

- Simplified and not to scale: two receptors with two binding sites each, three calcium ions per side, six acetylcholine molecules. Real synapses have many more, and movement is random. The slice shape is a teaching device for fit (complementary shape); a real acetylcholine molecule is not slice-shaped and is not cut into two equal pieces.
- Mitochondria are not drawn; ATP is named in the step 10 text only.
- Only an excitatory cholinergic synapse is shown. Summation, inhibitory synapses and drugs are not in stage 1.
- The wording for step 10 (choline and ethanoic acid taken back into the presynaptic neurone) follows AQA-style mark schemes. The muscle contraction page says that choline is taken back and acetate spreads into the surrounding fluid; the two statements are not identical and have not been reconciled.
- The scientific review of the model and the questions is not independent. The owner has not yet used it.

## Stage 2 (not built)

Buttons for a calcium ion channel blocker, a receptor blocker and an acetylcholinesterase inhibitor, with a postsynaptic membrane-potential trace for predict-then-test. The specification asks students to use information provided to predict and explain the effects of specific drugs, not to recall drug names, so the buttons should give the drug's action as information.
