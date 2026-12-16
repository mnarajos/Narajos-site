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

## Other rules that already apply (gathered 15 December 2026 from the teacher's earlier decisions)

These are in the repository standards or the teacher's project notes. Read the source before relying on a summary here, and where a source says "proposal" or "pilot", treat it as guidance with exceptions, not a fixed rule.

**Priorities when rules compete** (from the curriculum coverage pilot plan, which sets the order):
1. Scientific accuracy: no errors in teaching, questions, feedback or numbers.
2. Preserve access, saved state and stable identifiers. Stable web addresses, lesson and question ids, saved responses, progress keys and return-to-question behaviour always win over removing a duplicate, unless every one of them is verifiably unchanged.
3. Teach before assessing: the first check after new input must be reachable.
4. Reduce unnecessary load (repetition, summaries that give the answer away, duplicate controls) without removing essential teaching, data or hints.
5. Add something new only to fill a verified gap, and say why.

**Control rules (course skin standard, approved 11 and 12 December 2026; repository copy `docs/course-skin-standard.md`):**
- One filled button per screen, meaning "do this next". Every other button is outlined. Buttons keep their words; icons are never used alone.
- Before an answer: Check (filled), then Hint, Reteach and Show answer. After a wrong answer: Try again (filled), then the same three. There is no Continue after a wrong answer, so a question cannot be skipped without seeing the answer. On a one-page Learn lesson the buttons disappear after a correct answer because the lesson carries on below.
- Show answer appears only after Hint has been opened and ten seconds have passed, with no countdown on screen. In Revise, Challenge and Skills Practice it also needs one checked attempt. On a one-page Learn lesson it needs Hint and the ten seconds only; a Learn question with no hint offers it after a wrong answer.
- "Question n of N" appears only inside a frame that steps through several questions one at a time. It never appears on questions spread down a page.
- A plain panel means read; a tinted or bordered question panel means answer. Explanations of how the site works go in the footer, not above the content.
- Text sizes do not differ by course: body 16 px with 1.55 line spacing; question stem 18 px; answer options at least 48 px tall and 8 px apart; buttons 48 px tall.
- A key term has a dotted underline and opens a panel from the bottom (term, Close, definition, optional small diagram, Add to flashcards, Dictionary). It does not repeat the sentence just tapped.
- A wrong answer never reveals the correct one; the heading is "Not quite." in every course.

**Reading and questions (proposal, 15 December 2026, "not a hard and fast rule: consider age and phase, and photos"; a pilot is a draft and nothing is merged):**
- A Learn lesson is a conversation: read, then do, then read the next bit. Teaching has the same card weight as a question.
- Chunk the reading: about 90 words, or one figure, between questions; split a long explanation with a subheading rather than a question.
- Figures and photographs belong to the reading: full width, before the text that refers to them, with a caption and alt text. A photograph a question depends on stays with that question.
- Years 7 to 9 keep the lighter layout until the teacher has seen the pilot with that age group.

**Lesson pages and topic pages (lesson hub standard, live for A-level):** a lesson is one box; Revise sits inside the box; the "More:" line under the tabs is the one place for a lesson's Independent Practice, practical and simulation; older one-line links to the same place are removed. Do not add new links under a lesson title.

**Questions and diagrams you may touch while fixing load:**
- Multiple choice: four options by default (three wrong); three or two only when the options are a complete set or a deliberate two-way choice, never filler. The correct option uses the exact wording that would earn the mark and must not stand out by being longer or more scientific than the distractors. Distractors are plausible and target real misconceptions.
- Diagrams: labels and label lines black, colour kept for the drawing; label lines thin and straight, touching the part named, with no dot at the end; arrows through a membrane cross it; more colour for KS3, soft colour for GCSE and A-level; model cell structures on AQA question papers. Do not use Wikimedia Commons as a photo source.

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
