# Cholinergic synapse step-through

Status: stage 1 of a two-stage plan agreed with the owner on 27 December 2026 (decision: "guided steps, then drugs"; page in the simulations list and linked once from the lesson). The figure and the question card were revised on 28 December 2026 after the owner's first look, and again after the second look (see "Changes after the owner's looks").

The page is `/alevel/synapse/` (`public/alevel/synapse/index.html`). It is linked from the Simulations list, from the "More:" line of the A-level Topic 6 synapse Learn page, and from the Topic 6 Challenge page for neural signalling evidence. Check it with `node scripts/check-synapse-simulation.mjs` (Playwright and axe-core).

## Two stages: Learn, then Test yourself

A segmented control above the simulation box switches between two stages. The page always opens in Learn; the stage is not saved.

- **Learn**: the student watches the ten steps (Play, Next step, Back, Go to step) and reads what each shows. There are no questions. At the end of step 10 the caption offers one "Test yourself" button, which starts the second stage.
- **Test yourself**: starts again at step 1. Five questions are asked before the step that answers them (steps 3, 4, 7, 8 and 9). The step's explanation is hidden until the question is checked, so the caption does not give the answer away. Each wrong option has its own explanation. Before answering the card has one button, Check. After a wrong answer the feedback adds a "Revise this in the lesson" link to the Learn lesson (new tab, so the question is kept). The button after the feedback says only "Continue". There is no Hint, Reteach or Skip button: the owner found four buttons too much to think about, and a skip button is an escape route. The "Go to step" chips still let a student jump past a question; a question jumped past is not listed as checked. Show answer is not offered: the question is a prediction before a demonstration, not an assessed item.

The sequence is the six-mark sequence that AQA mark schemes credit for a cholinergic synapse (specification 3.6.2.2), plus the removal and recycling of acetylcholine. Ten steps: the structures; an action potential depolarises the presynaptic membrane; calcium ion channels open and calcium ions diffuse into the synaptic knob; calcium ions bind to the vesicles, which move to and fuse with the presynaptic membrane; acetylcholine is released; it diffuses across the cleft; it binds to receptors; sodium ions enter and the postsynaptic membrane depolarises; acetylcholinesterase hydrolyses acetylcholine into acetyl and choline; acetyl and choline are taken back into the presynaptic neurone and used to remake acetylcholine using ATP. Each step carries the wording AQA credits and one exam tip taken from the common errors in AQA examiners' reports (calcium ions in not out, "fuse with", "receptor" not "active site", "less" or "no" in a drug answer).

## Layout (split attention)

Everything the student needs is in one box (`.figcard`): the step banner, the drawing, the controls, the explanation and, in Test yourself, the question card. The explanation is under the controls, inside the box, so the student does not look away from the drawing to read it. While a question is open, the banner and drawing are pinned to the top of the screen (`position: sticky`) and the drawing is cropped to the part the question is about (the knob for steps 3 and 4, the cleft and postsynaptic neurone for the rest), so the animation stays in view while the options are read and the page scrolls. The pin is released and the whole drawing returns when the student presses Continue. The page sets `scroll-padding-top` to the height of the pin while it is on, so a focused option is not hidden under it.

## Model design

- One drawing, `viewBox 0 0 620 600`, in absolute coordinates, reusing the colours of the Topic 6 Challenge synapse figure: two-block calcium ion channels on both walls of the knob, teal receptors, Pac-Man acetylcholinesterase.
- Both neurones are widest at the synaptic cleft: the presynaptic knob is a bell on a narrow stalk and the postsynaptic neurone is a funnel that narrows to a neck. Neither is a rectangle.
- Ions are small diamonds of their own colour (calcium green, sodium blue), about 10 units across, so they read as much smaller than the larger molecules. Short curly arrows (not long straight ones, which looked like radiation) show the path through each channel. The arrows start outside the membrane, pass through the pore and end inside.
- Calcium ions enter, then bind around the vesicle membrane and make the two vesicles move to, and fuse completely with, the presynaptic membrane. The calcium ions are not drawn after the vesicles have fused, so they never overlap what the vesicles release. A third vesicle stays where it is.
- Each receptor is 79 units wide and stands 34 units above the postsynaptic face (y = 340), so it reaches into the cleft. It has two notches shaped to fit the acetylcholine slice and a pore between them that opens when acetylcholine is bound.
- Acetylcholine is drawn as a pizza slice (a 60 degree point and a crust), the substrate of the enzyme. Four slices are shown (two per vesicle). A slice tumbles while it diffuses, settles point down in a notch of a receptor, then turns and enters the mouth of the enzyme point first, one slice at a time.
- Acetylcholinesterase is a Pac-Man circle with a wedge-shaped mouth (about 66 degrees). A thin blue line along the mouth edges is the active site. The slice nearly fills the mouth. The slice is cut across into a small triangle (acetyl, the point) and a larger bucket piece (choline, the crust end). They are different colours and shapes. Each product leaves to the right of the enzyme and rests in a tidy row (choline above, acetyl below) with its label; in step 10 they are returned to the knob and shrink into the new vesicle. This follows the owner's whiteboard drawings of enzymes and their substrates.
- Every frame is a pure function of the step `k` and progress `p` (`frame(k,p)` in the page script), so Back restores the exact earlier picture. Positions come from short key-frame paths and small functions in the page script. `window.__syn` exposes them for the checks.
- The amber glow marks depolarisation of a membrane. The key under the drawing says so, and the "model limits" fold-out says it is a change in membrane potential and not a substance.
- A banner above the drawing shows "Step N of 10", the step title and a ten-part progress bar. At a question it reads "Predict what happens next" and does not name the step. It is hidden from screen readers because the caption carries the same heading. In Play the finished step is held for about 1.7 seconds before the next one starts, and the banner flashes when it changes (no flash under reduced motion).
- Reduced motion: each step jumps to its end state; Play moves one step at a time.
- Saved on the device under `nj-synapse-v1` (which questions have been checked). A failed save shows a visible message.

## Changes after the owner's looks (28 December 2026)

First look: receptors that stand out into the cleft; wider, less blocky neurones; acetylcholine as a slice that fits the enzyme and is cut in two; a step banner and a pause between steps in Play; one button on the question card; the "Correct answer" and "Your answer" tags on their own line (they had run on after the option text, so the last word of the option wrapped).

Second look: shorter curly calcium arrows; no overlaps (the check script now samples the whole animation, see below); two stages, Learn and Test yourself, instead of a question after every step; the question and the explanation inside the simulation box, with the drawing pinned while a question is open; the second vesicle now fuses completely; small diamond-shaped ions of their own colour, with calcium binding the vesicles; larger pizza-slice substrate cut into acetyl and choline, drawn in the style of the owner's enzyme drawings; the button after a question says only "Continue".

Not decided with the owner: whether Play should stop after each step instead of pausing (the alternative offered), and whether a one-line hint should be shown under each question instead of a hidden hint.

## Automatic checks

`scripts/check-synapse-simulation.mjs` checks, among other things: the Learn and Test stages and the button between them; that the explanation, controls and question card are inside one box; that the drawing is pinned and cropped while a question is open and that a focused option is not hidden under it, at 320, 360 and 390 px; what each step draws (diamond ions of a small size, short arrows, ions around the vesicle membrane, both vesicles fused at the end of step 4, four slices, the enzyme's blue active site, one acetyl and one choline per slice); and that, at every 0.02 of the animation from the channels opening to the end, no slice, piece, ion, label, vesicle, receptor or the enzyme overlaps another (sampled with a separating-axis test on the real shapes).

## Limits (state these when describing the page)

- Simplified and not to scale: two receptors with two binding sites each, three calcium ions per side, four acetylcholine slices. Real synapses have many more, and movement is random. The slice shape is a teaching device for fit (complementary shape); a real acetylcholine molecule is not slice-shaped and is not cut into two pieces of these shapes. Calcium ions are drawn binding to the vesicle membrane; in the cell the calcium sensor is a protein on the vesicle, which the specification does not require and which is not drawn.
- Mitochondria are not drawn; ATP is named in the step 10 text only.
- Only an excitatory cholinergic synapse is shown. Summation, inhibitory synapses and drugs are not in stage 1.
- Product names: the owner chose "acetyl" and "choline" (28 December 2026). AQA's published 7402 Paper 2 mark schemes that were read (2017 to 2025, not every paper) credit "acetylcholine broken down by acetylcholinesterase" and give no mark point for the products; one older AQA scheme credits "acetyl + choline"; some AQA-style revision materials say "ethanoic acid" or "acetate". The step 10 exam tip tells students that a mark scheme may say ethanoic acid. The muscle contraction page says that choline is taken back and acetate spreads into the surrounding fluid; the two statements are not identical and have not been reconciled. Whether to switch the labels to "ethanoic acid" is not decided.
- The scientific review of the model and the questions is not independent. The owner has not yet used the second version to the end.

## Stage 2 (not built)

Buttons for a calcium ion channel blocker, a receptor blocker and an acetylcholinesterase inhibitor, with a postsynaptic membrane-potential trace for predict-then-test. The specification asks students to use information provided to predict and explain the effects of specific drugs, not to recall drug names, so the buttons should give the drug's action as information.
