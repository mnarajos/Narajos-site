# Human Biology exam-precision batch

December 2026. Implements the first stage of the Human Biology improvement plan: the weak spots named in the 2026 examiner reports (F170 January and June, F171 June) and the candidate exemplars, plus a home-page entrance to Skills practice. Live papers, mark schemes, reports and candidate work were used as internal evidence only; every question and context here is original.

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
