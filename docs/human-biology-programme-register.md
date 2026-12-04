# F170/F171 programme coordination register

Updated 4 December 2026. Owner: coordinating chat. This is a working coordination record, not a second curriculum or diagram audit.

## Baseline and evidence

Main was `749dbb0082db395dd9b374614197a6ccce668e9a` at this update. PR #230's scientific diagram work and PR #235's shared card-count test have merged. Preserve the existing diagram audit; compare current main and all open PRs before integration. The separate F170 batches overlap each other's content and ledger files and must be integrated serially.

The existing [curriculum register](human-biology-curriculum-quality-register.md) links the statement-level unit ledgers: F170 has 226 rows, including 50 review and 75 unresolved; F171 has 148, including 17 review and 54 unresolved. These historical statuses and counts are starting points, not proof of current coverage. Record detailed statement evidence in those existing ledgers, not here. Existing [question standard](HUMAN_BIOLOGY_QUESTION_WRITING_STANDARD.md), [learning standards](learning-and-ui-standards.md), unit ledgers and [targeted improvements](human-biology-curriculum/targeted-improvements.md) are starting evidence.

Supplied 4 December: the three archives contain readable PDFs for F170 January and June 2026 question papers and their respective mark schemes; F170 and F171 sample question papers with mark schemes; and the annotated sample-assessment guides for both units. PDF metadata and text extraction were checked; detailed calibration and visual inspection remain pending. Additional materials supplied 4 December contain the June 2026 F171 paper, a post-exam-corrected version and its mark scheme, practice papers with mark schemes for both units, and the 55-page Understanding the Assessment guide. All yielded extractable text. Comparison of the F171 originals found a correction to the stated time span for a graph; use the post-exam-corrected version and mark scheme for internal calibration. Text extraction and a 72-dpi page comparison identified changes on the cover and that graph-prompt page; this is not a full scientific or visual audit of every assessment. The unit PRs report checking OCR specification v8 (October 2026); coordinator source review remains outstanding. Treat live F170 papers as internal evidence: do not reproduce or closely paraphrase questions, scenarios, diagrams, datasets or mark schemes publicly. F171 live-paper calibration can now use the corrected June paper; one series does not support frequency predictions.

Additional evidence supplied 4 December: examiner reports for F170 January and June 2026 and F171 June 2026; candidate-style answers for F170 and F171; and F170 summer 2026 candidate exemplars. All six PDFs opened and yielded extractable text. Their substantive commentary and any image-based candidate work remain to be reviewed; use them internally to inform response precision and feedback without reproducing live assessment content or candidate responses.

## Ownership and first batches

| Owner | First batch | Status and dependency |
| --- | --- | --- |
| F170 chat | Organelle teaching and recall, plus further small topic batches. | Draft PR #232; further drafts #236–#241. They overlap each other and need serial integration and fresh-main validation. #232 reports missing upper-demand organelle practice. |
| F171 chat | Screening, diagnosis and monitoring teaching and application. | Draft PR #233 adds teaching and 12 recall cards; extended monitoring-method Challenge remains a shared dependency. Reconcile ledger statuses after review and integration. |
| Coordinator | Shared engine, route allocation, cross-unit standard, inventories and integration. | PR #235 merged; refreshed shared test accepts card additions and checks displayed totals. Review and integrate unit drafts against current main. Whole-unit inventory and route allocation remain open. |

## Shared design and integration rules

Learn teaches before independent practice; Revise includes independent retrieval and normal exam application; Challenge targets upper-end application and slightly beyond within specification. For each new Challenge item record the exam-standard comparator and intended increase in one or two CRAS dimensions (complexity, resources, abstractness, strategy); intended demand is not empirical calibration. Provide unfamiliar facts, concise language, plausible distractors and corrective feedback. Never auto-mark unrestricted prose; preserve existing IDs and progress. Count questions, variants and distinct objectives separately. Use versioned OCR teaching content and breadth/depth, official samples and assessment guides; document source and any uncertainty. The shared question-writing standard records the CRAS-based demand guidance; the complete route selection audit remains pending.

Each unit chat starts a separate branch from freshly fetched main, owns only unit-specific content and unit ledger, and submits a small PR with exact changed paths, source references, before/after objectives and counts, calibration, tests and remaining gaps. Do not edit shared engine, shared register or the other unit's files; report required shared edits to coordinator. If both units must touch one file, coordinator serialises integration. Compare paths and semantic changes with #230 and other open PRs; resolve on a fresh main, rerun relevant checks and mobile/desktop reviews, verify session recovery and progress, then use existing review/merge/deployment safeguards. Coordinator alone updates this register after reviewing landed results. No claims of completion until each statement and route is evidenced.

## Shared route audit · 4 December 2026

At main `66de79e0`, `public/human-biology/challenge.js` selects unit-level examined-unit Revise with `core` only; area Revise includes all non-`stretch` levels, including `apply`. Lesson and area Challenge select `stretch` alone, and unit Challenge also selects `stretch`. Thus availability of ordinary application varies by entry route, and a legacy label is not evidence of upper-end demand. Existing direct question routes and resumed queues must continue to work. Audit actual items and their comparators before reallocation; do not relabel the entire bank by assumption. Next shared change should establish explicit evidence-based allocation, include ordinary application in unit-level Revise, preserve useful optional Stretch, and verify route selections, family rotation, session recovery and progress across old and new data. This is an observed selection gap, not a completed whole-bank difficulty audit.

## Reviewed progression items

The final items `p-cell-protein-route-challenge` and `p-f171-monitoring-repeats-challenge` ask for short explanations of a specified transport failure or a measurement offset. These are useful ordinary examination-style applications, rather than established upper-end tasks. Their route level is `apply`; their IDs, wording, sequence stage and saved progress remain unchanged. New higher-demand candidates in #264 and #257 supply more independent evidence selection and reasoning, subject to review and integration. This is a two-item decision, not a whole-bank calibration; all other legacy labels remain to be reviewed.

## Examined-unit bank baseline · 4 December 2026

At main `c1204614`, the loaded fixed bank (bank, extensions, question families and generated progression items; excluding generated skills, lesson checks and flashcards) contains the following. `Level` is the authored legacy label, not a verified difficulty or exclusive route; variants are counted as separate questions. Family totals count only explicitly tagged families and additional variants beyond the first in each family, not distinct specification objectives.

| Unit | Fixed questions | Legacy levels: warmup / core / apply / stretch | Formats | Tagged families / extra variants | Flashcards |
| --- | ---: | --- | --- | --- | ---: |
| F170 | 278 | 38 / 85 / 115 / 40 | 141 single, 15 order, 8 diagram, 14 multi, 18 number, 16 match, 2 short, 55 written, 9 best | 49 / 98 | 112 |
| F171 | 240 | 36 / 61 / 103 / 40 | 122 single, 6 order, 4 diagram, 13 multi, 9 number, 16 match, 68 written, 2 best | 43 / 86 | 42 |

For route interpretation see the shared route audit above: unit Revise currently selects core; area Revise uses non-stretch; Challenge uses stretch; direct, mixed and case routes overlap these pools. These are not disjoint route inventories. Total distinct assessed objectives are **not yet established**: different families and untagged questions can overlap in purpose, and teaching, visual, generated-skill and self-review coverage need item-level review. #257 proposes one additional F171 written Challenge objective but is not in this baseline. Recount against actual main after each merged batch, and record distinct objectives only after mapping them.

## Outstanding programme work

Access and verify the authoritative specification; analyse the supplied samples, annotated guides and F170 live materials; analyse the supplied F171 live paper and post-exam correction, both practice papers, the assessment guide, examiner reports and candidate examples. Audit every examined statement including depth and exclusions, representations, retrieval, ordinary and higher-demand application and feedback; re-evaluate old statuses. Inventory formats, variants and distinct objectives before and after. Review maths, mixed practice, visual literacy, extended responses, route allocation and saved progress. Review scientific accuracy and accessible rendering manually as well as automated tests. Record unresolved ambiguities and deferred major changes. Calibration remains provisional until the supplied materials have been analysed, and intended difficulty is not empirically established. Unit PRs report scoped implementation and testing; independent review, integration and programme-wide QA remain outstanding.
