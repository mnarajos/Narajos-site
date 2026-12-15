# Brief: reduce visual overcrowding and cognitive load in every lesson

Written 15 December 2026 for any Claude chat asked to work on this. Read `docs/learning-and-ui-standards.md` first. This brief adds the evidence from the Enzymes and dihybrid samples and says what to produce.

## The aim

A Learn lesson exists for a student who missed the lesson and is catching up from scratch. Everything is judged by cognitive load: how much that student must hold in mind, look at and decide on one screen. Fewer things on screen, one new idea at a time, and space between ideas.

## What we found (so you do not have to rediscover it)

**GCSE Enzymes and temperature (before the sample):**
- Two green boxes ("Start here" and "Take home messages") above the questions; the Take home box was the key idea split into bullets, so the same idea appeared twice.
- Several questions one after another instead of in one frame.
- Several disclosures (a "Try another question", an "Optional" part, a table) whose purpose in the lesson was unclear.
- On the topic page, two boxes had an identical subheading, and a line "Also learn" sat under a title, against the standard that a box has a title and one quiet Revise link only.
- The title question was not scientifically phrased.

**A-level dihybrid step lesson (before the sample):**
- 10 questions in 10 separate steps, one shown at a time.
- Each step showed 7 to 12 controls on a phone, and 20 on the Punnett square step (eight of them were the "?" boxes in the question). The repeated row was Check, Hint, Next step, Previous step and Skip the worked example, plus a tap-to-define button on most terms.
- Next step was drawn to the left of Previous step.
- The worked example for the posed question was on the 9th of 10 steps, so learners using "Skip the worked example" never reached it.
- Two questions did not add anything to the one before (a genotype vocabulary check, and "Try another" repeating the exam question). One tested linkage, which a later lesson teaches.
- A skill was needed before the exam question (grouping boxes by phenotype, 3/16) but was never checked, so the exam question asked for two new things at once.

## Decisions already made (15 December 2026, by the teacher)

- A box on a topic page has a title and one quiet Revise link, nothing else. Where two Learn lessons shared one Revise set, the set is split by subject so each lesson has its own box.
- In Learn, a worked example is open on the page. In Revise and Challenge it stays closed behind "Show an example". A closed control that holds a question's own answer is called "Show the working".
- Questions that follow each other with no teaching between them share one frame that shows one at a time.
- A step lesson can be one scrolling page: a short section for each idea with its figure and its own question; the next section appears once the question above is answered or "Skip this question" is pressed; no Next, Previous or Skip the worked example; generous space and a divider between sections. The code is opt-in (`scroll: true` on a family in `public/alevel/teaching-data.js`, drawn by `public/alevel/exam-skills.js`, styled under `.al-scroll-lesson` in `public/alevel/exam-skills.css`).
- Every question in a lesson must add one thing to the one before it. Retrieval of the same skill belongs in practice, not in the lesson.
- Tap-to-define terms stay as they are for now: one button at the first use of a term in each section of text, plus any term in a question. The teacher floated making later uses look plain but stay tappable. That was not adopted, because a tappable word that does not look tappable is hard to discover, and a keyboard or screen-reader user still meets it as a button.

## What to produce

1. **A measurement, not an opinion.** A script that opens each lesson at a phone width (390 px) and lists, for each screen-height of content: the number of interactive controls (buttons, links, disclosures, inputs), the number of boxes with a background or border, the number of new terms, and the words of teaching text. Output one table for the whole site, worst lessons first. Use the browser helpers in `scripts/browser-test-site.mjs`.
2. **Proposed limits**, justified by that table and by cognitive load research, written as a section for `docs/learning-and-ui-standards.md`: for example a maximum number of controls per screen, a maximum of one new idea per section, minimum space between sections, one box style per job.
3. **A ranked list of lessons that break the limits,** with the one change that would help each most. Do not rewrite lesson content in the same pull request; one lesson per pull request, as a sample, with a preview link.

## How to work with the teacher

- When you suggest anything, give at least two options and say which you would choose and why.
- When you refer to an earlier section, term or decision, restate what it says rather than naming it.
- For A-level Biology wording, check AQA papers, mark schemes and examiners' reports for the terms used.
- Do not merge a draft that changes what a learner sees until the teacher has read it on a preview.
- Run the related checks in `scripts/`; the long browser checks run in GitHub, so wait for them before merging.
