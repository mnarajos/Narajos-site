# Diagram audit checklist

Use this checklist to audit any scientific diagram, graph, photograph or generated image against the [diagram standard](diagram-standard.md). It continues the [static scientific diagram audit](scientific-diagram-audit.md), whose entry statuses and priorities it uses.

The audit has one aim: find what would make a student understand less, or understand something wrong. Fix those things. Do not change a figure when the change would make little difference to understanding.

## Before you start

1. Open the figure **in the lesson or question where students meet it**, not as a loose file. The surrounding text, caption and question are part of the figure.
2. Write down, in one sentence, **the idea a novice should notice**.
3. Write down, in one sentence, **the wrong idea a weaker student could take from it**.
4. Check the figure at 320px, 390px, 768px and 1280px. Look at the displayed size, because labels are often too small or clipped at phone width.
5. Check the facts in the figure against a reliable source for the course and examination board. Do not judge accuracy from memory alone.

## The checks, in order

Stop and record a finding at each failed check. The order puts the most serious problems first.

### A. Accuracy

- [ ] Is every direction, charge, sign, number, order and position correct?
- [ ] Are sizes, counts and proportions right, or is "not to scale" stated?
- [ ] Is the inside and outside, higher and lower, before and after drawn the right way round?
- [ ] For a photograph of a set-up, is every connection, label and piece of equipment right?
- [ ] In a generated image, are text, badges, screens, hands and small details sensible?
- [ ] Does it agree with the specification and the examination board's terms?

### B. Misconception

- [ ] What could a weaker student wrongly take from it? Does anything in the figure or caption prevent that?
- [ ] Does a static drawing suggest that something moving is still?
- [ ] Is a model's limit stated near the model?
- [ ] Could an example be read as the whole rule?
- [ ] Does it use a convention that contradicts another figure in the same lesson?

### C. Match

- [ ] Does the title or caption describe what is drawn?
- [ ] Do the labels use the lesson's words?
- [ ] Does the figure show what the nearby text says, and does the text refer to what is in the figure?
- [ ] Is the figure shown twice in a row, or placed away from the text it supports?
- [ ] Does the figure support a specific statement, or is it only decoration?

### D. Legibility of labels, lines and arrows

- [ ] Is every needed part labelled, and no unneeded part labelled?
- [ ] Is each label next to its part, with a leader line only where necessary?
- [ ] Does each leader line end on the right part, without crossing others?
- [ ] Does text avoid sitting on lines, edges and shading?
- [ ] Are supporting labels at least 14px as displayed?
- [ ] Does each arrow type have one meaning, and is it stated?
- [ ] Are arrows next to each other distinguishable, with clear direction?
- [ ] Do axes have quantities and units?

### E. Load

- [ ] Can anything be removed without changing the point?
- [ ] Are there more than about six new elements for a novice? If so, should it be split or built up?
- [ ] Do students have to search a key to read it?
- [ ] Does any caption or note explain something students already know, such as a familiar colour convention?
- [ ] Is the sequence clear without guessing?

### F. Colour and access

- [ ] Does the figure still work in greyscale and for colour-blind students?
- [ ] Is colour used consistently for the same thing across the site?
- [ ] Is text contrast good against its background?
- [ ] Is there alt text, and equivalent text or data where the figure alone leaves information out?
- [ ] Can animated or interactive figures be used by keyboard, and do they respect reduced motion?

### G. Phone fit

- [ ] Does the whole figure fit at 390px with labels readable?
- [ ] Does it fit the screen width with no sideways scroll and no enlarge, magnify or view-full-size button? If not, redraw it.
- [ ] If it shows a tube or vessel, is the inside one continuous fill, open where the structure is open, with a faded change of colour between regions that matter?
- [ ] Do zoom and reflow keep every label?

## Priority and decision

| Priority | Meaning | Action |
| --- | --- | --- |
| P0 | Scientifically wrong, or teaches a misconception | Fix or remove before anything else |
| P1 | Ambiguous or misleading: the key relationship cannot be read | Fix |
| P2 | Hard to read or too much to take in, but the point survives | Fix if quick, otherwise record |
| P3 | Polish with no effect on understanding | Do not fix. Record only if useful |

Ask of every proposed change: **would a student understand more, or understand something wrong less often?** If not, leave it.

Removing a figure is a valid fix. A wrong or misleading figure does more harm than none, especially a realistic one.

## Record each figure

Add one entry per figure to the [static scientific diagram audit](scientific-diagram-audit.md), using these fields:

- **Figure and where it appears**: file or function, and the lesson, step or question.
- **Intended idea and likely misconception**: the two sentences from the start.
- **Findings**: the failed checks, by letter.
- **Priority**: P0 to P3.
- **Change**: what was altered, removed or left.
- **Verification**: widths checked, and what was inspected.
- **Status**: Not reviewed; Reviewed, no change; Updated and verified; Deferred.

## Practical notes

- Inspect the rendered figure, not only its source. Programmatically drawn figures can look different once the page's text sizing applies.
- Check clipped, tiny and overlapping text at phone width by eye and with a script where one is available.
- When two figures in one lesson show the same thing, compare them with each other.
- Check each placement of a photograph on the page it is meant for, because the same paragraph can render twice or not at all when a lesson's structure changes.
- Review figures that were not made by you. A fresh reader finds the misconception that its author cannot see.
- Do not audit by topic and stop at the first problem. A figure can have more than one.

## Quick version

Before accepting a figure, ask these seven questions:

1. Is it **right**?
2. What **wrong idea** could it give?
3. Does it **match** its title, text and lesson words?
4. Can every **label, line and arrow** be read without guessing?
5. Is there anything to **remove**?
6. Does it work **without colour** and on a **phone**?
7. Would changing it help a student **understand more**? If not, leave it.
