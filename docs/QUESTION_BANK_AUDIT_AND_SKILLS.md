# Question banks and repeated skills practice

Source inspection: 21 November 2026, starting from main `181c92325be74283674ae792d15375910cab2dda`.

## Inventory and meaning

| Application | Authored topic-question entries | Named generated skills | Interpretation |
|---|---:|---:|---|
| GCSE Trilogy | 2,331 | 48 | A substantial bank already exists across 24 topics. Expand after identifying coverage, distractor, transfer and tier gaps. |
| AQA A-level Biology | 2,486 | 25 | 208 concepts across eight content topics plus three Paper 3 sections. The immediate need is targeted depth and transfer, not a blanket numerical target. |
| Cambridge Human Biology | 194 | Previously none; 14 added here | 64 F170 and 52 F171 fixed questions, plus 13 knowledge-only questions for each of F172–F177. Many examined subtopics have only one or two questions. Substantial authored expansion remains necessary. |

These are source entries, not unique examination items, marks, validated specification coverage or a count of every generated variant. A-level and GCSE topic entries include generator placeholders. Flashcards are separate: GCSE has 241 starter cards; Human Biology has 112 F170 recall cards. Input-type keys number 14 in GCSE, 15 in A-level and 10 in Human Biology, but this does not measure intellectual variety or quality. There has been no full statement-by-statement or item-by-item scientific audit in this change.

## Answer to the expansion question

More questions are appropriate, particularly in Human Biology. Prioritise (1) untested specification knowledge, (2) alternate representations and unfamiliar contexts, (3) misconception discrimination, (4) repeated calculation/data/practical skills, and (5) independent explanation/evaluation. Preserve coherent concept sequences and early accessible success. Do not add more interfaces simply to increase the format count.

GCSE: inspect and fill topic/tier gaps, add examiner-report-informed misconception practice and more diagram/data/practical application; audit and expand the starter flashcards separately. No new GCSE questions are claimed in this change.

A-level: maintain its substantial existing bank and generated maths practice. Inspect practical/data reasoning, unfamiliar applications, synoptic discrimination and repeated independently self-assessed explanations for depth. A paper/topic question count alone cannot establish that these areas are deficient. No new A-level questions are claimed in this change.

Human Biology: first deepen the thin F170/F171 subtopics and F171 clinical evidence, graph interpretation and analyse/discuss practice. Retain knowledge-only F172–F177 pathways. Skills generators add practice volume but do not fill missing biological content statements, disease coverage or extended-response contexts.

## Existing A-level separation

`DATA` holds topic/concept question sequences. `CARDS` supplies recall. `SKILLS` lists 25 skills and `GEN` creates varied values and task forms. Skills are reachable globally at `#practice`, by paper through `#pskills-p1/p2/p3`, and through associated topics. Paper tiles currently call this route **Maths Skills**. Paper 3 selects seven relevant skills.

`startSlop`, `showSlopExample` and `nextSlop` produce a worked example followed by the ladder: Warm-up (choice), Getting going (easy typed), Steady, Stretch, Exam level. `nextSlop` tries to avoid exact repeats and matches early tasks to the example's shape. Response handling raises the level after two independent correct answers (three after previous difficulty), lowers it after an error and keeps generating until the learner finishes. Counters are locally retained. A-level's current "skill secure" label is a practice threshold, not evidence of delayed retention or general transfer.

Topic knowledge and skills therefore have different entry points and progression; biology still supplies the context for the skill. This is primarily repeated mathematical/procedural practice, not a complete separate system for every kind of scientific reasoning. The AQA-specific statistical tests, Hardy–Weinberg and required-practical structure should not be automatically copied into the OCR app.

## Human Biology implementation

The visible **Skills practice** route is available from the main navigation, homepage and both examined-unit overviews. It offers all skills or an F170/F171 filter.

| F170 | F171 |
|---|---|
| Microscope unit conversions | Cardiac output with a supplied equation |
| Magnification / actual size | Percentage change |
| Percentages of dividing cells | Means / medians |
| Pulmonary ventilation | Reading an original graph |
| Bacterial growth | Rates from an original graph |
| Inheritance probability | Practical design |
| Measurement uncertainty | Evaluation of evidence |

Each begins with an unscored worked example and a ten-question set. Two independent correct responses raise the step; an incorrect or unknown response lowers it; correct responses with help stay at the same step. The initial calculation step uses four choices; later tasks use typed values and, where appropriate, reversed equations, additional conversions or conditional information. Incorrect responses receive the existing explanation and misconceptions, followed by a fresh task at an easier step. There is no automated open-response marking.

Numeric variants are seeded and generated in the browser. The practical and evidence families use a finite authored set of contexts and varied data; they are not unlimited independent reasoning problems. Repeats are possible, particularly for inheritance/design. Graphs have labelled axes and a table with the same values for accessibility. Graphs support reading values, differences and interval rates; this first release does not cover every graph type or statistical skill.

The existing challenge engine owns checking, optional timed hints, feedback and leave protection. Seed metadata restores the same questions after reload, including feedback. Progress aggregates by skill rather than saving thousands of generated item records; fixed-question coverage is unaffected. Ten-question sets can be repeated, with no attempt limit. Scores describe practice and do not claim mastery.

## Source mapping

Mapped against [OCR specification v8, October 2026](https://www.ocr.org.uk/Images/697578-specification-cambridge-advanced-national-in-human-biology.pdf), especially Appendix C (HSW) and Appendix D (mathematical skills), and independently authored in light of [F170 SAM](https://www.ocr.org.uk/Images/697850-fundamentals-of-human-biology.pdf) and [F171 SAM](https://www.ocr.org.uk/Images/697856-health-and-disease.pdf). Appendix D states that at least 10% of externally assessed marks assess mathematical skills. Source references are stored internally, not used to predict exam frequency.

No OCR questions or diagrams are reproduced. The new route supports examined-unit disciplinary skills and does not create assignment outputs or provide NEA coaching. The 194-question fixed bank remains unchanged by this release.

## Validation

`check-human-skills.mjs` checks 22,400 seeded tasks across all 14 families and four steps: deterministic regeneration, numeric answers/choice validity, selected independent arithmetic checks, accessible graph tables, progression/easing, guided versus independent results, ten-question completion, exact reload/feedback restoration and bounded separate skill history. These software checks do not establish item-by-item scientific review or complete mathematical coverage.

The browser suite exercises a complete generated session, reload, leaving/cancelling, resume, repeat practice, and desktop/390px mobile layouts and graph tables, alongside the existing site checks.

## Multiple-choice presentation review — 19 December 2026

Started from current main `66885658` on `codex/mcq-presentation`. This is a
renderer/source review, not a scientific sign-off of every item. The owner's
current instruction specifically requires preservation of saved answers.

### Sources and implementation

| Course/source inspected | Previous ordering and answer identity | Change / retained behaviour |
| --- | --- | --- |
| KS3 `ks3-learning-routes.js`, `school-catchup-inline.js`, `school-catchup-journey.js`; banks in `ks3-lessons.js`, `ks3-practice-data.js`, KS3 scaffolds | Guided-route answers always first; other checks insert the answer at a rotating position. Saved responses use the label. | Quantity choices sort by value. Guided alternatives use a repeatable prompt/lesson-keyed permutation. Labels and attached feedback move together. Other checks retain rotation for unordered choices. |
| GCSE `index.html` fixed topic banks and generated `gen` tasks; `gcse-learn-questions*.js` through shared school check renderers | Main renderer shuffles unordered options, pins neutral/combined choices, sorts matching labels and numbers with identical unit suffixes; `fixed` bypasses ordering. Inputs store authored indices. | Shared quantity comparison handles signed numbers, scientific notation, fractions and supported mixed units before fixed-order handling. Label sorting, fixed qualitative order and shuffling remain. Removed the permissive numeric-prefix fallback. |
| A-level `index.html` fixed/generated banks and maths skills; `exam-skills.js`, `learning-pilot.js`, `required-practicals.js` and pilot checks | Main renderer sorts leading numbers even across incompatible units or qualified statements; otherwise label sorting/shuffling. Some guided checks preserve authored order. Practical choice reader uses displayed array position. | Conservative quantity comparison replaces prefix sorting. Stable permutations in guided checks retain original values or string choice IDs. Practical reader now uses the selected input's authored value, not its displayed array position. Exam Skills rotation stays for unordered choices. |
| Human Biology `challenge.js`, `challenge-bank.js`, extension/knowledge banks, `question-families.js`, `skills.js`; `teaching.js` | Challenge choices shuffle and persist `optionOrder`; selected/choice/reason values refer to authored indices. Generated family/task IDs and seeds are saved separately. Teaching options preserve authored order. | Only newly created challenge orders use natural quantities; existing saved permutations stay untouched. Teaching uses question-keyed permutations with authored input values. Reasons, matching targets and sequencing tasks retain their existing behaviour. |
| A-level beetroot, choice chamber, chromatography, enzyme rate, glucose calibration, muscle contraction, respiration, root-tip mitosis, species distribution, water potential; Human Biology/A-level agar simulation | Seeded permutations; `ST.pick` stores authored indices. Colorimeter's options are authored order and its `ST.ans` stores authored indices. | Numeric choices use shared quantity ordering, with existing seeded permutation as fallback. Colorimeter uses a repeatable task-keyed permutation. Agar edited in `sim-src/bacteria-antibiotics/shared/engine.js` and rebuilt through its generator, including dependency loading in both raw/hosted templates. |
| Flashcard apps, Human Biology `app.js`, teacher retrieval and teaching simulations | Shuffling decks/contexts or simulation particles is separate from MC option order. | Retained. No progress keys or bank IDs changed. |

`public/assets/option-order.js` returns indices, never reordered banks. It recognises
whole quantity labels, exact number/ordinal words, numbered stages/days/weeks/years
and increasing magnification. Exact interphase/mitosis phase names follow their taught sequence. Supported unit conversion is deliberately limited to
length, mass and time. Other identical unit strings compare numerically; incompatible
units, compound/multiword labels, qualified statements and ranges fall back to the
existing renderer policy. Equivalent values preserve authored relative order.
“All/none of the above” stays last. No correctness flag is passed into the sorter.

### Coordination and mathematical review

The initial review coordinated #1102, #1126, #1107, #1129 and #1108 rather than
replacing their work. On 31 December 2026, refreshed to main `2077ab64`, reread
AGENTS and the current standards, and checked active overlaps and PR comments.

The owner closed #1102 in favour of #1185, now merged. Its maintained
`fractions.js` renders explicit markers and plain-text division, preserves units,
and uses the shared accessible fraction component. Later approved rules cover
separate equation lines, quantity subscripts and percentage notation. This task
preserves that implementation; it does not restore the old inferred parser or
replace the current test with the earlier branch's test. #1863 continues work on
equation cards and drawings; its shared formatter changes remain on that branch.
The remaining mathematical review is covered by the canonical fraction checks and
representative course/rendering journeys. The initial #1102 authored conversions
and its additional malformed/editable-marker checks were not released by this PR.

Merged #1453 adopted this task's `option-order.js` and much of its lesson integration,
adding labelled-set ordering and pinning Both/Neither/None. Preserve those additions.
#1132 now finishes core fixed/generated numerical order, the remaining KS3 and Human
Biology renderers, new challenge orders, practicals, colorimeter and simulations.
The selected practical input is graded by its original value, and already-saved
Human Biology permutations are retained. Neither shared-file branch is overwritten.

### Verification and limits

- `check-option-order.mjs`: negative numbers, mixed length units, scientific notation
  in caret/superscript/HTML forms, fractions/equivalent decimals, magnifications,
  numbered stages, ordinal words, pin-last wording, incompatible/qualified labels,
  stable permutations across reload keys and all four first-answer positions.
  A saved authored index still selects the same label and distractor feedback.
  Imported by the existing site check so CI runs it.
- Required site, flashcard, Human Biology banks/skills/key-terms, Topic 1 key terms,
  visual-integrity/figure checks and option-count checks passed. The Human Biology
  suite checks 1,176 bank questions, 972 lesson stems, exact resume and 35,200 seeded
  skill tasks. Shared agar build check passed.
- `check-option-order-browser.mjs`: actual GCSE/A-level renderer functions exposed
  through test-only response instrumentation; 320/1280px fixtures verify DOM order,
  original input values, Space selection, accessible names and no horizontal overflow.
  Screenshots in `docs/reviews/mcq-presentation/` were visually inspected. These are
  renderer specimens, not newly authored bank items or screenshots of every question.
- Existing lesson-resume checks passed for GCSE/A-level; KS3 shared-writing checks
  passed across all 25 Year 7–8 routes at 390/1280px, including keyboard review,
  Reteach/return and saved drafts. Co-transport routes passed.
- No physical-device or screen-reader user test, empirical learning-effect claim,
  complete scientific/pedagogical review of mixed options/ranges, all-generated-seed
  visual sweep, or complete historical-browser-storage migration audit is claimed.
  Generic scientific sequences are not inferred automatically. Existing saved Human
  Biology display orders intentionally remain shuffled until a new attempt.

A specific pedagogical issue remains in A-level `logReadQ()` (`index.html`): for its
current tick choices m=2…5, the authored alternatives are all greater than the key
(after duplicate removal). Natural ordering therefore places the answer first in
that generated subfamily. This predates the change: the existing leading-number
sort already does it. Fixing it requires changing distractor values/feedback or
using a typed/diagram response, rather than changing display order. It is recorded
for teacher judgement and coordination with the existing logarithm work (#529/#530);
this branch preserves those generated variants as requested. No claim is made that
all answer-position cues across the entire site have been eliminated.

Additional affected-renderer browser checks: pedagogical pilots, Human Biology
sequence pilot and all ten colorimeter tasks passed. Colorimeter checks now select
authored input values rather than displayed positions and verify the same selected
label/value after reload. The practical simulation test's positional radio selectors
were likewise replaced with original values, retaining wrong/correct expectations.

All 12 A-level required-practical routes passed at 320/1200px, including theory
round trips, supported/independent feedback and progress isolation. The final
main refresh brought in #1125 (`25551595`), confined to practical figures/captions;
its changes are retained and do not alter the ordering helper.

The focused browser check also captured actual GCSE cells and A-level DNA
replication Revise questions at 320/1280px (`*-live-*.png`), separately from its
quantity fixtures. These sample unordered alternatives and the retained course UI.

A direct legacy-storage regression additionally restores a real numerical Human
Biology bank question with a reversed pre-change `optionOrder` and selected authored
index 0, then verifies both saved fields and the checked original input survive the
new renderer. This exercises the app's actual restore path, not only the utility.

Final dependency review found four standalone consumers of the A-level shared
pilot/Exam Skills renderer (haemoglobin evidence, gene-expression Learn/Challenge,
and transect evidence). Their heads now load the ordering dependency too. The
site regression scans standalone HTML consumers to prevent missing dependencies.
Guided Exam Skills check options also preserve original indices under the shared
permutation. Gene-expression Learn's complete direct-entry journey passed at
320/1280px, including guided feedback, keyboard continuation and recovered writing.

The wider test-selector review found remaining authored-index assumptions in
A-level guided Exam Skills/calculation lessons and Human Biology teaching, plus
string-ID assumptions in microscopy/lipid Challenge checks. These tests now select
the intended original value rather than its current visible position. Their expected
scientific feedback is unchanged. Microscopy (seven tasks plus axe), lipid (eight
Challenge tasks and book-work reviews), calculation lessons, transect integration,
haemoglobin evidence and gene-expression Challenge passed at phone/desktop widths.

Hosted follow-up found two test-integration issues and one pre-existing Retrieval
setup assumption. Isolated enzyme/auxin/probe harnesses now load the new shared
ordering dependency, matching production; all three journeys passed locally.
Performance and representative cross-browser flows now explicitly choose Do Now
before using its controls: #1130 changed the initial mode to quiz, which hides the
regenerate and year controls. The teacher performance interaction passed on both
baseline and candidate in desktop/slower-mobile profiles. A full local timing run
also encountered external-font/navigation timeouts on A-level in both revisions;
no performance-budget pass is claimed from that interrupted run. Hosted checks
remain the release gate.

After the pause, refreshed main to `071cc141` and preserved #1126, the new explicit
fraction-marker component (`ba2a3aa8`), #1129 lesson moves, teacher-check fixes and
later unit/diagram/content changes. The teacher smoke conflict was reconciled with
main's visible Do Now control. On this integrated source, dark-mode contrast passed
all 91 pages, the probe journey passed, both enzyme part-two hint suites passed,
and the focused ordering/browser checks passed. These reproduce the failed hosted
steps without weakening their assertions.

The hosted job logs identified two further test timing interactions: probe detours
used a correct pointer tap (which intentionally auto-checks) before trying an
explicit Check; the enzyme two-step test inspected success immediately after
submission. The probe test now uses keyboard selection to retain its intended
unchecked state, and the enzyme test waits for the same required correct-feedback
state before asserting it. No grading assertion was removed. Both focused journeys
passed locally, including phone/desktop probe returns, unavailable storage and the
enzyme two-step hint/reteach/response-retention cases.

Final mixed-option regression checks retain natural numerical order in the numeric
subset beside the renderers' existing pinned qualifier (for example “Neither”),
without changing that qualifier's policy. Numeric sample labels also compare their
numbers, so Sample 2 precedes Sample 10. The real GCSE/A-level renderer tests passed
these cases at 320/1280px, with original input values and feedback identity retained.

Stable guided-choice permutations include both the supplied question key and option
content. Different items that reuse a generic prompt therefore do not put every
authored-first answer in the same position. Regression coverage verifies all four
positions across varied items sharing one prompt, while each item's permutation
remains repeatable and independent of its correct-answer flag. Existing saved
Human Biology permutations remain untouched.


### Reconciled verification — 31 December 2026

Current-main integration is based on `2077ab64`. #1453 already released the helper
and several lesson permutations; this change preserves its extended catch-all and
label rules. #1185 replaced the closed #1102, and current main's complete equation
and fraction renderer is retained. #1863 remains the active equation-card/drawing
follow-up. The original rejected/incomplete browser runs were diagnosed, rather
than treating earlier-head passes as release evidence: the math run compared raw
hint text after rendering, while an ordering job was cancelled. Current main's
updated test infrastructure and Playwright 1.57.0 are used for this integration.

Passed locally on the reconciled source: site integrity (133 pages, 49 inline
scripts, 1,148 links), option counts, shared ordering and dependency checks, generated
agar consistency, canonical fractions (52 practice-page fractions / 2,084 markers),
Human Biology banks (2,259 questions / 987 lesson stems / 822 curriculum rows), and
24 numerical-skill families / 38,400 seeded tasks including complete reload/resume.
The real saved numerical bank-question regression retains a reversed historical
display order and selected original index. The real GCSE/A-level renderers pass at
320/1280px with original values, keyboard selection, accessible names and reflow;
refreshed specimens and live-question screenshots are retained above. Current
fraction browser checks pass at 320/390/1024px. All ten colorimeter tasks pass,
including wrong/correct feedback and restored selected label/value.

The source review covers the named shared renderers and template paths, rather
than every newly added lesson or every future generated seed. The earlier dated
verification records describe the source at that time; they are not claims that
every historical suite was rerun against this head. Hosted current-head checks
remain the release gate. Physical-device and screen-reader-user testing, complete
scientific judgement on mixed/range choices, and the pre-existing logReadQ distractor
cue remain outside the completed verification.


Before the update push, preserved main `2b87a2f2` / #1871's new action-potential
animation; its hook does not alter option code. The full A-level practical suite
then completed successfully: all 12 routes and theory round trips at 320/1200px,
keyboard image enlargement, numerical tolerance, support/reveal, independent
feedback and progress isolation, plus osmosis, mitosis, chromatography and pilot
transfer/graph-accessibility journeys. KS3 Speed/Moments checks and saved written
drafts and the Human Biology sequence pilot also passed on the reconciled source.
