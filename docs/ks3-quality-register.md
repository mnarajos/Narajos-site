# KS3 science quality register

Coordination record for Years 7–9; retain topic IDs, direct URLs, learner progress and established learning routes. Status records evidence, not a claim of complete course coverage.

| Priority | Work | Owner and dependency | Status / next action |
| --- | --- | --- | --- |
| P0 | Correct the shared periodic-table figure and its Year 8 explanation. | KS3 quality coordinator; diagram audit PR #198 also edits `public/assets/catchup-models.js` in a separate function. Reconcile both changes before merging either branch. | Implemented; awaiting PR checks and integration: first-20-element positions checked against the [IUPAC periodic table](https://iupac.org/what-we-do/periodic-table-of-elements/) and [OCR GCSE data sheet](https://www.ocr.org.uk/Images/705128-data-sheet-chemistry-a.pdf#page=2). The figure uses GCSE's Group 0 label, distinguishes hydrogen from alkali metals and identifies the omitted elements. Verify both KS3 and GCSE uses. |
| P1 | Enquiry questions and coherent lesson answers across Years 7–9. | KS3 quality coordinator; after the periodic-table repair. Keep identifiers and existing lesson content; stage changes in bounded year/topic batches. | Not started. Audit the taught content before changing titles; keep Year 9 catch-up in scope. Coordinate any changes to `ks3-lessons.js` with the periodic repair. |
| P1 | Diagnostic checks, feedback and independent application. | Separate from enquiry-title batches; integrate against the latest lesson source and preserve progress. | Not started. Assess existing questions in their journeys before authoring or replacing questions. |
| P1 | Scientific diagrams and accessibility. | Existing diagram audit PR #198 owns its changes. Review and integrate its relevant work; do not duplicate its discovery. | In progress in #198; inspect final head, overlapping files and remaining coverage once ready. A schematic's presence alone does not establish scientific accuracy. |

The lesson sequence and year-based catalogue are school-dependent. Do not assume a universal teaching order or redesign the catalogue as part of these scientific corrections.
