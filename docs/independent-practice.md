# Independent Practice model

Status: used by all 30 A-level Independent Practice pages, December 2026. All 30 (antimicrobial evidence, co-transport, ventilation and lung disease, recombinant DNA and PCR, control of gene expression, xylem and phloem, haemoglobin and fish gills, lipid digestion and absorption, DNA probes and screening, stem cells, genetic fingerprinting, heart dissection, ADH and water balance, control of blood glucose, IAA and plant growth, muscle contraction and fibre types, nerve impulses and synapses, receptors and control of heart rate, allele frequency, selection and speciation, sampling plants with quadrats and transects, cell fractionation and microscopes, HIV and monoclonal antibodies, immune responses and vaccines, enzyme rates and inhibitors, polysaccharides and enzymes, DNA replication, species diversity, DNA to protein, nutrient cycles, productivity and farming) were written or rewritten for the model. The research behind the model, the sort of the existing pages and the approved pilot wording are kept in the teacher's project documents.

For building a set for another course, see the informal [course guide](independent-practice-course-guide.md).

## What Independent Practice is

Work a learner does alone, usually at home, in one sitting of about 30 to 60 minutes, at roughly the level already taught. It is open book in principle, but the page asks for a first attempt without notes. The learner writes in their exercise book in their usual pen, then self-marks in a second colour, for example purple, and corrects underneath without rubbing out. That marking in the book is the teacher's evidence; the site keeps no record beyond the learner's device.

## What a page may ask for (owner decisions, 24 December 2026)

- **No graph drawing.** A page never asks a learner to plot, draw or sketch a graph, and never lists graph paper as something to bring. Learners cannot reliably mark their own graph. Ask them to read, calculate from or explain data instead, or to describe how a graph would be used. The check enforces this.
- **Nothing depends on printing.** Learners cannot always print. Every question must be answerable from the screen with an exercise book, a pen and a calculator. The print link on the start panel is an optional extra.
- **Marks are for points worth learning.** A part can be worth more than AQA gave a similar question, up to about four marks, when every point is science that learners should know. The page should teach learners to understand what a question wants and build an answer. It should not train them to repeat a mark scheme.

## Page structure

1. **Start panel:** time, what you need, how it works, a Do now line with the title to copy (no date: the learner writes it), the problem set switch and a quiet print link.
2. **Sections and questions.** Sections are headed "Section 1: …" and questions are labelled Q1, or Q1a and Q1b where a question has parts. Each part asks for one thing. A question stays hidden until the one before has been marked, so an early slip cannot run through the whole page. A link straight to a section, such as `#kidney`, opens that section's first question. Printing shows every question. A shut section or question shows a padlock and "Unlocks after you have marked Q1." (25 December 2026).

Pages do not end with "Back to the start", "Return to Topic" or "revision questions" links: the link at the top of the page and the browser's back button already do that (owner decision, 25 December 2026). Links to something else, such as a required practical, stay.
3. **Commit, then the mark scheme:** "I've written my answers" opens that question's mark scheme. It does not mark anything. The mark scheme opens with "Switch to a different colour for marking", which goes away when tapped.
4. **Marking points as tick boxes:** every point for the question is shown together under "Mark your answer", grouped by part ("Q2a · 2 marks"), with the instruction "Tick each point you made. Different correct wording counts. Underlined words are essential." Each point is a short mark-scheme phrase, as set out in "Marking points and model answers for written self-review" in the learning and UI standards. A part with more points than marks says how many count in its heading, for example "any two". Ticks can be changed at any time and are saved on the device.
5. **Calculations:** the working is one tick and the answer is another. A small line under a point gives what else to accept (a correct answer with no working, or a value carried forward from the learner's own earlier answer) and the value a common mistake gives. In those small lines Reject, Accept and Ignore can be tapped for their meaning, in the owner's wording (`TERMS` in the shared component). The meaning opens under the line and never ticks a point.
6. **Under the points** the page says what to write next to each part in the marking colour, for example Q2a: 1/2, and then shows the purple model answer. Every question has a model answer.
7. **End:** the learner's own total and links to Learn for any part that lost a mark or, for full marks, a next practice task and an optional beyond-the-specification video, opened in a new tab and never embedded.

The first pilot build showed one full-sentence point at a time with I got that and I didn't get that buttons. On 22 December 2026 the owner replaced this with the site's tick-box layout before any use with pupils, to keep the load of marking low.

## Writing mark points

- Write each point as a short mark-scheme phrase that a learner can match against their page alone. Follow "Marking points and model answers for written self-review" in the learning and UI standards: "or" between alternatives and never "/", brackets for optional words, **AND** where two things are needed, and underline for essential words (`__not__` in `marking.js`).
- Write values as they would appear on the learner's page, for example "452 (mm²)".
- A small line under a point (`small` in `marking.js`) says what else to accept, what to reject, or what to ignore. Keep it to one line. Use Reject for the wording or value AQA's examiners report as the common error. Write Reject, Accept or Ignore with a capital letter so that the word becomes tappable.
- When a question asks for significant figures or decimal places, that precision is part of the credit.
- A part worth three or four marks that asks learners to explain, describe or evaluate has an `ask` line, shown above its points as "How to read the question". In one or two sentences it says what the command words or the context call for and how the ideas link, for example "Start with the data in the table. Then say what happens to the gradient, then to osmosis, then to the urine." It opens only after the learner has written. Every page written or rewritten for the model has it (since 25 December 2026). A part that only asks for names, such as naming four types of stem cell, does not need one.
- Feedback that does not change the mark goes in a `note` after the part.
- An evaluation that needs both sides uses `any: 'any three, from both sides'` with `needs`, so a one-sided answer cannot get full marks. `needs.point` is one point that must be ticked, or a list of groups with one tick needed from each, for example `[[0, 1], [2, 3]]` when two points support and two do not.

## Problem sets

A page can have one to ten fixed problem sets. Numbers come from one rule in the page's `marking.js`, so the mark scheme is always worked out from the values the learner sees. Every page opens on set A. The Problem set switch changes it, the choice is remembered on that device, and `?set=B` in the address chooses a set, for example to hand out different sets in a class. Progress is kept separately for each set.

Invented data should vary as real data do. Where a page asks about overlapping standard deviations, choose values for which a statistical test would agree, because overlap alone does not settle significance. With a large sample a test can find a significant difference even where the ranges overlap, so leave the standard deviations out of that table.

## Files

- `public/assets/independent-practice.js` and `.css`: the shared component.
- `public/alevel/independent-practice/<page>/marking.js`: one page's problem sets and mark scheme.
- On the 10 earlier pages `marking.js` holds only the title, time, materials and links. The questions, points and model answers are read from `index.html`, so there is one copy of the wording. Each point counts as a point, not a mark; a group title with "any one" or "any two" limits how many count; "Creditworthy examples" are listed without tick boxes.
- `scripts/independent-practice-content.mjs`: lets the earlier pages' content checks read the no-JavaScript view.
- `scripts/check-independent-practice.mjs`: checks every problem set's numbers and mark points, then the page in a browser.

Each question is a `<section class="ip-q" id="q1">` inside a section card. The page keeps a plain review in `<details class="answer">`, so it still works without JavaScript (showing problem set A); the check keeps the antimicrobial review in step with `marking.js`.

## Human Biology sample (28 December 2026)

One unlisted sample page, `/human-biology/independent-practice/asthma-copd/`, follows the model above and adds three things the owner asked to try (now on every page unless `marking.js` sets `printExtras: false`): a questions-only printout, a printout with answer lines, and a separate mark scheme (`?view=mark-scheme`) to read or print. Printed sheets have a header and footer; page numbers depend on the browser. It is linked from the F171 topic 1 page (29 December 2026).

## Human Biology exam units (29 December 2026)

One set for each F170 and F171 topic, 27 to 32 marks, problem sets A to C. F170: `cells-microscopy`, `organs-systems`, `hormones-nerves-reproduction` and `microbes`. F171: `asthma-copd`, `treating-disease`, `immune-response`, `diagnosis-monitoring` and `using-evidence` (30 December). Each is linked once, after the lessons on its topic page. A set covers a few ideas from the topic, not all of it. Stems are short and start near GCSE level; contexts and numbers are invented.

Marks and pitch (checked against the specification and assessment guide, 30 December 2026): a point-marked part is typically worth 1 to 4 marks in F170 and F171. Only F171 has levels-marked questions, one of 6 and one of 9 marks. F170 does not assess analysis and evaluation (PO3), so its questions do not say "evaluate" or "discuss". `y = mx + c` is mathematical skill M3.3, listed for F171 2.2; explain m and c in the question. False negatives are named only in F173 (handling specimens), so an F171 question says what the term means.

Long questions (30 December 2026, owner's request): each F171 student set ends with one levels-marked question, and its teachers' set has the other kind, so every topic has a 6-mark "Analyse" and a 9-mark "Discuss". Give an invented case, bullets that say what to write about, and sentence starters. In `marking.js` set `levels: true` on the part: the student ticks the points made, then chooses a level and a mark. The level wording is our own guide and says so. The long question is the same in problem sets A, B and C.

Teachers' assessments (30 December 2026, owner's request): each F170 and F171 topic has a 30-mark assessment (asthma and COPD has 39 marks) at `<page>/teachers/` with questions that are not on the student page. The mark scheme is published only locked (`scripts/lock-mark-scheme.mjs`); all of them open with the same password, which the owner holds. Never commit the readable mark scheme or the password.

Command words (31 December 2026, owner: everything must fit exam board assessment): questions in the F170 and F171 sets, student and teachers', use only the command words in Appendix B of the specification: Analyse, Annotate, Calculate, Choose, Compare, Complete, Describe, Discuss, Draw, Explain, Give examples, Identify, Label, Outline, State. Do not ask with "Name", "Give", "Suggest", "Evaluate", "What", "Which" or "Why". `check-teacher-assessment.mjs` checks this.

## Human Biology coursework units (28 December 2026)

`/human-biology/independent-practice/fertility-pregnancy/` (F175) practises the skills inside the unit on short invented cases, pitched like simple A-level questions, ending in "what is the most important next step, and why". It never asks for a plan, report or presentation, and uses no assignment wording. The owner asked for it to go live; it is linked from the F175 unit page.

Command words (31 December 2026, owner): questions in the four coursework sets use the words in OCR's list for assignments (Appendix B, non examined assessment): Adapt, Analyse, Assess, Calculate, Classify, Compare, Conclude, Describe, Discuss, Evaluate, Examine, Explain, Interpret, Investigate, Justify, Research, Summarise. State, Outline and Identify are on the exam list only, so they are not used here. The questions still never use the wording of a live assignment. `check-human-practice.mjs` checks this.

The written questions in the question bank for F172 to F175 follow the same list (31 December 2026, owner). Start a "Why" question with "Explain why", and replace "Suggest" with "Explain". `check-human-challenges.mjs` checks this.

## Printed sheets (owner's standard, 28 December 2026)

For every Independent Practice page. The shared component does this; labelling model answers by sub-question is done on the Human Biology page and is still to be done on the A-level pages.

- Question text 13 pt and tables 12 pt, so a sheet still reads at two pages to a side. Headings stay close to the text size (title 16 pt, section headings 14 pt, question labels 13 pt).
- A clear gap before each new section and question, and a smaller gap between parts.
- Offer the questions both with and without answer lines.
- No prefilled date, on screen or on paper, and no "Do now" or title line on paper. Print blank "Name:" and "Date:" lines; the student writes the date.
- The mark scheme prints separately. "Reject" is white on black.
- Each model-answer line is labelled with its sub-question (1a, 1b and so on).
- Black-and-white safe, with a small header and footer, and nothing cut off.

## Teachers' assessment set (requested 28 December 2026)

A further problem set for teachers only, without an open mark scheme, which a teacher unlocks with a password they request. The site and this repository are public, so a password check in the page is not enough: a mark scheme must not be committed in readable form.

### Teachers' assessment set: the method (owner's choice, 28 December 2026)

Locked on the site. `.../<page>/teachers/` has its own new questions (not only new numbers) and `mark-scheme.locked.json`, which is encrypted with a password teachers request from support@narajos.com. `scripts/lock-mark-scheme.mjs` locks and unlocks it. Never commit the readable mark scheme or the password, and never put either in a pull request. The questions themselves are open to anyone. One shared password can be passed on, so change it from time to time. The first one is on the asthma and COPD sample.
