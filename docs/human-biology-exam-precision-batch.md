# Human Biology exam-precision batch

December 2026. Implements the first stage of the Human Biology improvement plan: the weak spots named in the 2026 examiner reports (F170 January and June, F171 June) and the candidate exemplars, plus a home-page entrance to Skills practice. Live papers, mark schemes, reports and candidate work are internal calibration evidence. The coordinator review below supersedes the original claim that every context was sufficiently independent of that evidence.

## What changed

- **Home page:** a Skills practice section links straight to F170 and F171 skills, so skills are no longer reachable only from inside a unit.
- **Five new skill families** (`public/human-biology/skills.js`), each with four seeded levels, worked example, hints and feedback:
  - *Heart rate from a trace* (F170 2.2.3): beats in a time window → per minute; beat-to-beat interval; counting intervals between the 1st and nth peak.
  - *Mean without the anomaly* (F170, M1.2): identify the anomaly, divide by the readings kept, round to the stated decimal places (truncation and dividing by the full count are distractors).
  - *Command words* (F170): what each command word asks for; choosing the answer that fits the command word; why a true answer can miss the marks.
  - *Compare with a normal range* (F171 4.2): above/below/within; size of the difference; choosing a creditworthy comparative sentence; justifying which of two patients is further from the range.
  - *Say it precisely* (F171): 12 precision pairs from the reports (increased risk of side effects; resistant not immune; reduces not stops immune activity; inflammation; bacterial infection; specific precautions; vitamin D; genetic disease managed not cured; insulin trigger; release not produce energy; intercostal muscles; glycoproteins/glycolipids mark the outside).
- **33 new bank questions** (`public/human-biology/exam-precision-questions.js`, ids `xp-…`), 23 F170 and 10 F171, mostly core/apply so they appear in Revise, one stretch for Challenge. Targets: cell wall and flagellum misconceptions, membrane outside, nucleolus, energy wording, connective-tissue cells, meiosis I evidence, maintenance of the cardiac cycle (SAN–AVN–bundle of His–Purkyne), lung and other measurement tools, tidal volume units, rejection chain, insulin trigger, ADH chain, kidney sites (EPO, ADH, renal vein), spinal cord cross-section, ventricles and CSF, LH roles, HRT, Tinea/Candida/Aspergillus, athlete's foot advice, features of all living cells; F171 resistance vs immunity, polypharmacy, rickets, Crohn's, immunosuppressants, genetic disease, wound infection and sepsis, specific precautions, comparing with a reference range, monitoring vs action.

## Checks

`check-human-skills` (19 families, 30,400 seeded tasks, independent arithmetic checks for the new numeric families), `check-human-challenges` (now loads the new file) and `check-human-biology` pass. Browser-based checks need Playwright and were run separately by screenshot at 390 and 1280 px.

## Not in this batch

The coordinator register and unit ledgers are not edited here; the new ids should be recorded against the rows above at integration. Layout changes to unit and topic-area pages (per-lesson Learn/Revise/Challenge rows, Next-step buttons) and the remaining skills strands (case-study reading, diagram interpretation, extended answers) are later batches.


## Coordinator correction · 12 December 2026

Reviewing commentary from the supplied F170 January/June and F171 June examiner reports exposed scientific qualifications and source-independence problems in this batch. The original reports remain internal; no live-paper wording, numerical data or candidate response is reproduced here. This was an initial review of report overviews and selected question commentary, not a complete visual review of all candidate exemplars or style-answer guides.

- **Science:** qualify the limits of current PKD treatment without claiming DNA is unalterable or all genetic conditions incurable. Correct the LH explanation and replace a scientifically defensible distractor: LH contributes to ovarian oestrogen production as well as its other roles. Clarify the fluid space sampled in lumbar puncture and remove a misleading assertion about the word cisternae. Explain that wound findings can warrant assessment for possible sepsis without confirming sepsis or bacteria in the blood.
- **Source independence:** replace the postoperative and child-growth case-study contexts and the vaccine-trend and remote-consultation extended-response contexts with independently designed wound, activity/measurement, infection-prevention and aggregated-data contexts. This changes the setting or reasoning task, not merely names or numerical values. Supply the evidence needed for the selected COPD comparison rather than referring to an unseen graph or introducing unsupported figures in its model.
- **Inventory and demand:** revise four fixed questions and eight curated source entries across four existing generated families (`precise`, `casestudy`, `diagrams`, `extended`). No bank items, variants, families or card IDs are added. Move `xp-f171-wound-infection` from `stretch` to `apply`: selecting a contextual interpretation is ordinary application. These revisions do not establish unit-wide distinct-objective counts or empirical difficulty. The extended-answer family is selected-response guidance on component skills, not evidence of independent extended writing.
- **Progress:** keep existing IDs, seed generation, global skills version, storage keys and recorded history. Tag only changed questions with the existing `assessmentRevision` mechanism. Obsolete selections are cleared for the changed item; a previously recorded outcome remains and feedback identifies it as belonging to earlier wording. No global progress reset or new storage system is introduced.

Scientific checks: [Society for Endocrinology, LH](https://www.yourhormones.info/hormones/luteinising-hormone/), [NIDDK, ADPKD](https://www.niddk.nih.gov/health-information/kidney-disease/polycystic-kidney-disease/autosomal-dominant-pkd) and [NHS, lumbar puncture](https://www.nhs.uk/conditions/lumbar-puncture/). Use clinical sources to correct scientific absolutes; do not import specialist treatment details into AAQ content. Report wording is not authority to teach bacterial mitosis, to describe LH as an oestrogen inhibitor, or to claim genetic information cannot be changed.

Current content, question-bank/register, 35,200-seed skills and site checks pass with 132 F170 and 83 F171 cards. Targeted Chromium checks passed all four fixed items at 320/1280px. An actual earlier fixed-item submission and an earlier seeded case session retained their IDs, recorded outcomes, queue and history after update, with the existing earlier-version notice. Exact-head hosted checks remain required before release. Whole-bank source-independence review, the remainder of candidate-response evidence and full assistive-technology testing remain outstanding.
