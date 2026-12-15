# Commission: consolidate A-level application and organise Exam Skills

Approved direction, 13 December 2026. Execute this commission sequentially and autonomously in one coordinating conversation. Start with current main and deliver implementation, verification and repository workflow; do not stop at another plan. This document supersedes the earlier proposal to retain duplicate topic-bottom listings for transferred activities.

## Outcome

Give each activity one primary catalogue home. Biology lessons and practicals retain Learn / Revise / Challenge. Coherent biological application belongs in lesson Challenge or Topic Challenge. Ordinary retrieval and misconception checks belong in Revise. Explicit transferable examination-skill teaching belongs in Exam Skills. Remove redundant supplementary listings when consolidating activities; preserve content, meaningful old URLs and progress.

## 1. Reconcile current work

Read AGENTS.md and canonical learning/UI, teaching-content, visual, progression and course guidance. Inspect current main and open PRs before editing. In particular reconcile #649 (paper-dependent topic layouts and mapping), #646 (separate Topic 2 row pilot), and active Exam Skills/routing/progress work. Do not duplicate their work. Do not merge #646 without its separately required teacher-trial approval.

Read the reuse register and source inventory on branch `codex/alevel-paper-layout` if not yet on main:

- docs/alevel-application-reuse.md
- docs/alevel-application-reuse-inventory.json

They record 37 supplementary sets and 439 source entries including variants. This is a source-based mapping, not certification that every candidate is scientifically validated or ready for Challenge. Check source hashes/positions against current main; preserve subsequent fixes. Avoid repeating completed investigation without a concrete change or uncertainty.

## 2. Final primary destinations

Finalise each activity's home using the mapping. Where a set mixes purposes, classify its question families individually.

| Purpose | Primary home |
| --- | --- |
| Coherent application of particular biology | Relevant lesson Challenge |
| Meaningful integration across several lessons | Topic Challenge |
| Ordinary retrieval, terminology, misconception discrimination | Relevant Revise or coherent mixed revision |
| Explicit transferable examination reasoning and response construction | Exam Skills |
| Calculation practice | Existing maths/practical skills provision |

Do not allocate by legacy Stretch flags alone. Challenge develops upper examination demand and can support A/A* performance, but is open to every learner. Do not claim empirical difficulty calibration.

Priority candidates, with exact receiving lesson IDs to confirm:

- Proteins → spider silk, a1/pass1b.
- Active transport → cholera, a2/pass2.
- Molecular classification → red panda, a4/pass4b.
- Summation → Venus flytrap, a6/pass6b.
- Conservation → red squirrels, a7/pass7.

Other coherent passages may belong in lesson or Topic Challenge. Unfamiliar-context sets need question-level sorting: many mix ordinary calculations, unrelated applications and demanding reasoning. Exam traps generally become Revise; an explicit activity teaching diagnosis and improvement of answers may instead be Exam Skills. Exam wording primarily belongs in Exam Skills. Linking biological ideas belongs in Topic Challenge unless the activity explicitly teaches synoptic answer construction. Data/method wording primarily belongs in Exam Skills.

## 3. Resource-type distinction

Biology lessons and practicals retain Learn / Revise / Challenge. Exam Skills activities are a separate resource type; remove inappropriate three-route controls and empty counterpart routes. Use existing components and concise controls appropriate to the actual sequence, such as worked example, practice and review. Do not force every skill activity into a new rigid template.

Preserve current Hint, answer support, Reteach, Check, written self-review, return and progress semantics under the current canonical standards. Do not add a new engine or redesign shared architecture. Update the shared standard narrowly to record this agreed Exam Skills exception to the earlier universal three-route proposal.

## 4. Consolidate biological application

Transfer suitable maintained material into the agreed Challenge destinations. Keep one canonical version of each question/activity. Remove the transferred activity's redundant standalone listing from topic-bottom Exam technique. Old URLs must resolve to relevant maintained content through aliases or redirects; an old bookmark is not a reason to preserve a competing visible catalogue entry.

Preserve question identifiers and progress wherever practicable. If Challenge already exists, integrate a justified sequence or concise named activity within it; do not replace effective provision or create duplicate banks. Accessible opening questions can remain where they support progression. Preserve original passage context and useful guidance.

Review science, assumptions, answers, hints and feedback before reuse. Add original questions only for a specific gap in the sequence. Address identified issues including the overabsolute respiration/ATP claim and protein thermal-stability/pH qualifications. Scientific corrections must include associated feedback and support where needed.

## 5. Organise Exam Skills using existing provision

Use this curriculum:

1. Interpret questions and command words.
2. Construct precise linked biological explanations.
3. Interpret unfamiliar passages, diagrams and data.
4. Select and execute mathematical methods.
5. Explain practical decisions and evaluate methods.
6. Evaluate evidence, uncertainty and conclusions.
7. Make synoptic connections.
8. Plan and write essays.

Map the existing resources, consolidate overlaps, and implement clear navigation and progression. Maths skills stays nested in Exam Skills with the calculator icon. Essay skills is restricted to appropriate Paper 3 entrances; Paper 1/2 Exam Skills must not lead to essays.

A difficult passage is not automatically instruction in passage interpretation. Preserve effective skill teaching; author only bounded missing instruction demonstrated by the mapping. Record substantial additional content needs as follow-ups rather than expanding into unlimited course authoring.

## 6. Paper-dependent layout

- Papers 1/2: core biology lessons visible first; concise Exam technique and Skills practice disclosures below.
- Paper 3: relevant Topic Challenge, practical/data application and skills visible; core biology under Content knowledge.
- Direct topic entry: content-first.
- Retain paper context through navigation, returns, refresh and shared URLs.

Only retained relevant skill resources remain in Exam technique. Do not recreate the old supplementary list there after transferring it. Preserve quick direct access to flashcards, questions, practicals, full simulations and Independent Practice. Independent Practice stays distinct from the three routes.

## 7. Boundaries and efficiency

Organisation applies across the A-level course. Necessary Topics 1–7 content refinements are authorised. Topic 8 navigation can use existing resources, but new Topic 8 content development remains paused; record substantive adaptation for later.

Avoid unrelated visual work, accounts, analytics, external AI marking or progress resets. Own common HTML edits sequentially. Prefer a small number of coherent PRs over competing branches or one enormous unreviewable rewrite. Do not create additional audit documents when the existing register can record the finding.

## 8. Verification and release

For each transferred activity check science/specification scope, calculations/units, answers, criteria, hints, demand progression and unintended answer cues. Use original questions; do not copy copyrighted assessment material. Written responses use defensible self-review, not simplistic keyword marking.

Verify the new primary entrance and old URL; checked and unchecked response restoration; resume/progress; direct entry; keyboard and narrow/desktop journeys; rendered visual clarity and accessible controls. Run applicable required checks. Diagnose failures before rerunning and do not weaken checks to obtain green CI. Distinguish inherited failures from regressions with evidence.

Use existing release authorisation in the receiving conversation when present; otherwise provide verified PRs without assuming this document grants new merge permission. Never bypass branch protection, review requirements or teacher-trial holds. Check current heads, integration compatibility and final CI before release. Verify production after deployment.

## 9. Persistent register and delivery

Update docs/alevel-application-reuse.md with original IDs, final primary home/canonical URL, old-link alias, retained/transferred/refined/duplicate content, existing Challenge preserved, skills curriculum mapping, PRs, QA and limitations. Proposed and verified work must remain distinguishable.

Deliver consolidated navigation, worthwhile Challenge reuse, organised Exam Skills with appropriate controls, preserved links/progress/returns, and concise PR/preview/live links plus representative desktop/narrow evidence. Do not claim every biology lesson or every skill is pedagogically complete merely because routes work.

Proceed through these stages autonomously. Ask only about substantive scientific/curricular ambiguities that authoritative evidence and the agreed standards cannot resolve. Do not request approval for routine wording, placement or implementation choices. Stop only at completion or a genuine unresolved blocker, with a resumable record.
