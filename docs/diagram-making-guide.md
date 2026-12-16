# How to make a diagram for Narajos

This note is the working method for drawing or redrawing any diagram on the site. The rules themselves are in `docs/diagram-standard.md`, and the colour and symbol conventions are in `docs/visual-conventions.md`. Use this note while drawing. Use the standard to check the result.

The aim is a diagram a pupil can read in a few seconds, at phone size, without being distracted or misled.

## 1. Before drawing

- **Name the one job.** Write one sentence saying what the pupil should see, for example "calcium ions enter the knob and acetylcholine crosses the cleft". Anything that does not serve that sentence comes out.
- **Check how the exam board draws it.** Match the shapes used in AQA (and OCR for Human Biology) papers, so pupils meet the same picture in the exam. At A-level, check AQA papers, mark schemes and examiners' reports for the terms used.
- **List the parts that must be visible.** For example: a synaptic knob needs an axon, mitochondria, vesicles, calcium channels in the membrane, a cleft and receptors. A missing part makes the process impossible to follow.
- **Plan the space for labels first.** Leave clear margins where the labels will go, rather than squeezing labels in afterwards.

## 2. Drawing the subject

- **Draw realistic but plain.** Avoid stick figures, cartoon faces, pointy profiles and jokey details. Pupils focus on the drawing if it looks funny. A plain front-view person, or a plain AQA-style cell, works better.
- **Keep structures where they really sit.** A channel or receptor sits upright in its membrane and spans it. Do not rotate a protein out of the membrane to make room for an arrow; move the arrow instead.
- **Show the process, not just the parts.** If a step happens (a vesicle fusing, a molecule binding), draw the moment it happens. A diagram where nothing has changed between two states teaches nothing.
- **Leave real gaps.** A synaptic cleft, a cell wall band or a space between two arrows must be wide enough to see at 320 px. If something is meant to cross a gap, the gap must be visible.
- **Use the cell conventions.** Solid nucleus, capsule mitochondria with a zig-zag, ribosomes as tiny black dots, pale cytoplasm, white irregular vacuole, membrane close against the wall. Strong colour at KS3, soft colour at GCSE and A-level.

## 3. Labels and label lines

- **Labels and label lines are black.** Coloured parts belong to the drawing; black text and black lines belong to the labels. This is how a pupil tells them apart.
- **Label lines are thin and straight**, with at most one elbow, used rarely.
- **No dot, circle or arrowhead at the end.** The line simply ends on the part it names. This applies to practice diagrams too: the label lines drawn by `diagram-practice.js` no longer end in a dot.
- **End the line clearly on the part.** It should touch the part named, not stop short and not run past it into the next part.
- **Choose an angle that cannot be mistaken for the drawing.** A label line must not run parallel to, along, or continue a membrane, bond, wall or edge. Cross structures at a clear angle, or approach from a direction where nothing else runs.
- **Make lines long enough to notice.** A very short line gets lost against the drawing.
- **Do not cross other parts when you can avoid it**, and never cross another label or label line.
- **Keep labels off the drawing.** Put them in the margins, outside the structure.

## 4. Arrows

There are three kinds of arrow. Each looks different so pupils never confuse them.

- **Force arrows** (physics): thick, straight, coloured, labelled with the force name and size. As in a free body diagram, each arrow starts on the object and points out away from it, even when the object is drawn as a picture rather than a dot. Arrows for equal forces are the same length.
- **Substance-movement arrows** (molecules or ions moving): thin, wavy, black, with a small head. They cross the membrane they pass through, and they go through the actual pore or channel when there is one. The label (for example Ca²⁺) sits at the start or end of the arrow, with no label line.
- **Process arrows** (a signal, a direction of travel, a sequence): straight, coloured, distinct from force arrows, with a short label at the start.

For every arrow:

- the arrowhead must not touch any other part;
- the arrow must not run along a membrane or label line;
- its label must not touch anything else.

## 5. Avoiding clashes

After every render, look for each of these and fix any you find:

- text touching or overlapping another label, line, arrow or part;
- a label line ending against the wrong part, or near two parts at once;
- an arrowhead touching a membrane, vesicle, label or edge;
- two arrows or two lines running close and parallel, so they read as one;
- a part hidden behind an arrow or label;
- labels clipped at the edge of the figure on a narrow phone.

## 6. Checking

1. **Render at real size.** Check at 320 px and at about 768 px wide, in the real lesson page where possible. A bare .svg can time out in the screenshot tool, so wrap it in a small HTML page.
2. **Read it as a pupil would.** Cover the caption: can you still say what is happening? Is there anything that looks funny or odd?
3. **Check the science.** Every part is in the right place, the right size relative to the others, and named in exam-board terms.
4. **Check the text alternative and caption.** They describe what the figure now shows.
5. **Run the checks.** Run `check-site` and the relevant visual checks locally. CI runs the browser checks, including clipped labels on narrow screens.
6. **Record it.** Add a dated entry to `docs/scientific-diagram-audit.md` saying what changed and how it was checked.

## 7. When in doubt

- Simplify, then simplify again.
- Ask the teacher for a quick sketch of how they would draw it. A hand-drawn layout settles most questions quickly.
