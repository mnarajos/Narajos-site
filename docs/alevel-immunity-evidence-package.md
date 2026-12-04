# Specific responses and antibody evidence: package record

Status: local implementation on the coordinated Topic 2 stack; no hosted preview, production release or measured learning outcome is claimed.

## Scope and sources

[AQA 7401/7402 §3.2.4](https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/cells) requires antigen presentation, helper T cells, B-cell selection, antibodies, memory, vaccination and uses of antibodies. Existing `phago`, `cellmed`, `humoral`, `vaccines` and `hiv` recaps and question banks, the phage passage and logarithm practice remain available. The new sequence reuses the existing antigen-presentation, B-cell branching and antibody-response figures. The existing sandwich ELISA shows antigen detection and remains distinct from the worked indirect ELISA for patient antibodies.

Authentic assessment evidence informed the skills, not the new wording or datasets: [AQA AS 7401/1 June 2022 Q9.2–9.5](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-74011-QP-JUN22.PDF) and its [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-74011-MS-JUN22.PDF) require application of passive/active immunity and vaccination in a stated context. [AQA A-level 7402/1 June 2023 Q9](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74021-QP-JUN23.PDF), its [mark scheme](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74021-MS-JUN23.PDF) and [examiner report](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-74021-WRE-JUN23.PDF) emphasise interpreting what an antibody test detects, the function of a control and cautious comparisons of data. The new plate ELISA, datasets and contexts are original and labelled simulated; they do not reproduce the paper's lateral-flow format.

## Learning and assessment

`/alevel/immunity/learning.js` uses the established learning pilot and defines five Learn tasks: `learn-recognition`, `learn-clone`, `learn-memory`, `learn-elisa` and `learn-transfer`. These progress from worked antigen presentation through guided B-cell and memory checks, a worked indirect ELISA and a written independent application. The P/Q comparison explicitly states prior exposure, absence of Q-specific memory and no shared recognised binding site. Relevant original recap and Revise links remain. The existing helper T-cell question keeps its position, options and key, but asks why a helper T cell can bind a presented antigen rather than claiming that only one type can do so.

Four Challenge tasks—`challenge-change`, `challenge-control`, `challenge-vaccines`, and `challenge-signal`—progress from an altered antigen to controls, comparison of infection and antibody evidence, and interpreting assay signal. Their simulated vaccine dataset gives 12/200 = 6% and 8/200 = 4%, a difference of 2 percentage points in the sample. Higher mean antibody concentration does not by itself establish greater clinical protection; the data do not establish causation, statistical significance, severity or transmission.

Three existing indirect-ELISA questions retain their content and keys and offer the targeted `learn-elisa` explanation. The original HIV recap and its now visibly named **Sandwich ELISA: antigen detection** remain available. The in-session question and checked feedback are intended to survive the teaching detour and return.

`/alevel/independent-practice/immunity-evidence/` provides ten original book-work questions with individually concealed, question-specific criteria and models. The estimated 25–45 minutes is not measured. Its fresh simulated data give 36/12 = 3 times and infection figures of 7/80 = 8.75% and 12/80 = 15%, a difference of 6.25 percentage points. A stronger ELISA signal supports greater binding under the stated conditions; it does not give an exact concentration without appropriate calibration or establish illness or transmission. The assignment links to the existing phage passage and logarithm practice.

Written responses use self-review rather than automatic marking. Assay controls and assumptions are specified; an unexpected negative-control signal limits interpretation. The package does not assert that any vaccine guarantees protection or that all immune recognition disappears after an antigen changes.

## Verification and limitations

The focused real-shell browser check is `scripts/check-alevel-immunity-learning.mjs`; it covers the new routes, worked and guided tasks, original question returns, the distinct ELISA formats, timed support, self-review, numerical interpretations and desktop/320 CSS-pixel accessibility and layout with the repository Poppins fixture. `scripts/check-alevel-immunity-precision.mjs` retains the scientific-correction regression. Verify CI, integrated-head checks and release separately; an emulated narrow viewport is not a physical-phone or manual screen-reader test.
