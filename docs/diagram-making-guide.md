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
- **Label lines are thin and straight.** About 1 unit thick on a 280 to 300 unit canvas, and at most half as thick as the thinnest line of the drawing they touch. Use an elbow only when a straight line truly cannot work: one bend, at an angle greater than 90 degrees.
- **Give the labels their own space.** Draw the picture smaller and leave a clear margin or column for labels. Labels do not lie across the drawing, and a label line does not cross one vessel, cell or tube to reach another of the same kind.
- **Do not squash things together.** Fewer parts, with space between them. Simplify or split a figure that has too much going on.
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

## 7. Working from the teacher's sketch

- **Treat a sketch as support, not a template.** Use it for the layout, the parts and the story. Decide the exact placing of labels and lines yourself, so that nothing is in the way and the rules in `docs/diagram-standard.md` are met.
- **Look for the feature that gives the diagram its purpose.** In the X-ray sketch the bone had a break, because finding fractures is why X-rays are used. A tidy bone with no break would have drawn the parts but missed the point. Ask "what is this picture used for?" and draw that case.
- **Make the figure big enough to show the process.** If the sketch is tall or wide, draw it tall or wide rather than shrinking parts until they are hard to see. A taller figure is fine on a phone.
- **Draw each ray, particle or signal to the end of its story.** Continuing rays end in an arrowhead on the detector. Stopped rays end in a dot on the part that stops them, with nothing beyond. Do not add dashed lines that suggest something continues.
- **Draw structures from simple shapes, then check they read.** A femur drawn as a shaft, neck, head and two knobs, with a stroke pass under a fill pass, reads as a bone while staying diagrammatic.
- **Send a render and expect a second round.** The first render usually shows label and line problems the plan did not. Check every figure at about 360 px, fix, and send again.

### Figures with lettered markers

- Do not put a letter on a part that the figure already names in text. The phloem figure had a lettered "sink" beside the words "Sink", which asked students to name something already named.
- Show every structure the lesson's explanation relies on. The phloem lesson explains loading through companion cells, so the figure now draws a companion cell with a nucleus, and a lettered marker asks students to name it.
- Keep markers clear of the parts and of each other: leave about 66 units between the centres of neighbouring markers in a 600-unit-wide figure, and end each marker's line on its part.

### Label placing, from the redrawn X-ray, ionising radiation and synapse figures

1. Put each label next to its part first. Add a line only when the label cannot sit beside the part.
2. Take lines away that do no work: a name beside an electron or an ion needs none.
3. Name a group by one member and choose the member with a clear path, such as the lowest dot.
4. Start a label's text at its line's x position when the label is underneath the line.
5. Where a margin label's line would cross a ray, move the label into a clear area of the larger shape.
6. Write a process name in its arrow's colour at the arrow's start, with no line.
7. Two-line labels need about 26 units between baselines, and every label needs a margin from the figure's edge so it is not clipped in the wider fallback fonts. The catch-up check tests this at 320 px in the native, DejaVu and Poppins fonts.
8. When a figure changes, update the checks that encode its old wording or label text, such as `scripts/check-gcse-catchup.mjs`, and the take-home line and hint so the figure's terms match the lesson text.

## 8. When in doubt

- Simplify, then simplify again.
- Ask the teacher for a quick sketch of how they would draw it. A hand-drawn layout settles most questions quickly.
