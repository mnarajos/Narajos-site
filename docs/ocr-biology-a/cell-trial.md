# Hidden OCR Biology A cell-structure trial

Owner commission via issue #1244, 26 December 2026: three separate OCR Biology A
H420 lesson copies, hidden for review. These are trial routes, not an advertised
course. Their AQA sources and twin-check mappings are in
[`cell-twins.json`](cell-twins.json). The AQA data and pages are unchanged.

## What was copied and adapted

Each OCR `lesson.js` is a snapshot of the named AQA `teaching-data.js` family,
including its teaching steps, figures, photographs, checks, question tasks and
misconception. The OCR catch-up section also copies the related concept's key
notes and uses the same source figures and photos. The source registry files
remain shared: the twin gate watches the actual source files and image assets as
well as the teaching-family, AQA concept and relevant Revise-bank records. Changes to other Revise-bank concepts do not trigger this pair. A change to an unrelated
figure in one of those shared files can trigger review of a pair; that is a
conservative trade-off, and a justified exception is available.

| AQA source | Kept | Changed or removed | Added |
| --- | --- | --- | --- |
| `a2micro`, `#catchup-a2-micro` | All 7 steps and checks, 3 tasks, existing figures, two step photos, 7 catch-up notes, take-home messages and the 7 Challenge activities. | OCR 2.1.1 reference; SEM described as having a three-dimensional appearance rather than being a 3-D measurement. | Slide preparation and drawing, graticule calibration, a credited SEM image and five original practice tasks. |
| `a2euk`, `#catchup-a2-euk` | All 7 steps and checks, 8 tasks, microscopy questions, existing figures, 6 catch-up notes, take-home messages and 7 Challenge activities. | OCR reference; clarify nucleolar subunit assembly, later stages of respiration and lysosomal hydrolytic enzymes. Clarify ER processing and the limits of the micrograph conclusion. The AQA link to a different lesson was removed to keep the trial unlinked. | Cytoskeleton, centrioles, cilia and flagella; five original practice tasks. |
| `a2prok`, `#catchup-a2-prok` | All 5 steps and checks, 3 tasks, existing figures, 5 catch-up notes, take-home messages and 7 Challenge activities, including related virus material. | OCR reference; qualify bacterial and optional structures. Correct the antibiotics activities so selectivity does not imply an absence of side effects, and resistance is selected rather than created. | Three original comparison tasks. |

The AQA Learn engine `exam-skills.js` is reused. It gains an optional storage-key
override and standalone entry point; absent that configuration, AQA retains its
original key and entry points. The OCR adapter uses separate Learn keys and preserves the copied teaching-family tasks and added tasks. **The separate AQA topic-question Revise banks (21 microscopy,
15 eukaryotic and 24 prokaryotic questions, plus one separately loaded
eukaryotic photo question), Challenge tasks, exam notes and
exam traps have been copied unchanged into non-public source snapshots under
`data/ocr-biology-a/cells/`.** All three Challenge sets have since been checked
and copied into their OCR pages using the existing learning-pilot engine and
separate session keys. The AQA exam tips have been replaced with the OCR-based
activities described below. All three reviewed Revise banks are now accessible from their lessons using a
generated standalone copy of the original question engine, with separate OCR
storage. All three lessons and Revise routes remain hidden from course navigation and
are prepared for owner review in this unmerged pull request.

The microscopy Challenge was reviewed task by task: microscope choice and
resolution against OCR 2.1.1(a,f,h) and June 2025 H420/02 Q16(a); magnification
and scale bars against 2.1.1(e) and June 2025 Q16(a)(ii); graticule calibration
and changing objective against 2.1.1(b) and June 2024 H420/02 Q17(b)(iii); and
the micrograph evaluation against 2.1.1(h) and OCR's practical analysis skills.
The questions give any numerical resolution values required for their answers;
OCR does not require students to memorise microscope resolution figures. The
questions are the site's existing original questions, not copied OCR questions.

The eukaryotic Challenge was checked against OCR 2.1.1(g–i), with microscopy
interpretation against 2.1.1(h) and June 2025 H420/02 Q16(a). The original
seven tasks remain; the ER explanation and micrograph evaluation were made
more precise. The prokaryotic Challenge was checked against 2.1.1(k), with its
virus and antibiotic applications also relating to 4.1.1(a,n). The original
seven tasks remain; the questions supply the antibiotic mechanisms, so they
test application rather than demand recall of extra drug detail. The penicillin
and tetracycline explanations now distinguish a selective target from a claim
that the drug cannot affect a patient, and the resistance explanation uses
selection. No Challenge task was removed.

The original AQA exam-trap panel is reused through an optional OCR data source;
its AQA, GCSE and Human Biology defaults remain unchanged. The new questions
are written for this site and reference OCR evidence. The microscopy tip
distinguishes resolution from magnification, using June 2025 H420/02 Q16(a)(i)
and its examiner report. The eukaryotic tip checks vesicles in secretion using
June 2024 H420/01 Q21(a). The bacterial tip makes clear that 70S ribosomes are
also present in mitochondria and chloroplasts, using June 2025 H420/01
Q16(a)(ii). The source AQA trap asserting that every prokaryote has murein was
not carried across: that does not hold for archaea. The two source virus traps
were not carried across as OCR marking advice; OCR 4.1.1(a) names viral disease
examples but the cited specification passage does not require those detailed
universal structure and replication claims. This is a statement about the cited
scope, not proof OCR cannot assess virus material in an unfamiliar context.

OCR Biology A H420 v4.1, section 2.1.1(a–k), provides the teaching scope. The
June 2024 H420/02 mark scheme Q17(b)(ii–iii) supports drawing and stage-micrometer
measurements; the June 2025 H420/02 scheme Q16(a) distinguishes limited
resolution from magnification. [Sources](sources.md) records the full documents.
Questions added here are original, not OCR examination questions. Practical
skills need hands-on practice.

The scanning electron micrograph of blood cells is the existing public-domain
NCI-Frederick image, converted to WebP; see its
[provenance](https://commons.wikimedia.org/wiki/File:Red_White_Blood_cells.jpg).
The pancreatic transmission micrograph is the existing public-domain Louisa
Howard image, credited in the lesson.

Search-engine visibility is discouraged with page-level `noindex, nofollow`;
there are no links from the existing site, menus, course cards, search, glossary
or sitemap. This is not access control: anyone with a direct URL can open a page.
An indexable crawler must be allowed to read the meta tag, so `robots.txt` does
not disallow this path.

The twin gate compares each mapped AQA source and corresponding OCR files with
the pull request base. A one-sided change requires an added exception record
with a reason and hashes of the exact new twin states; old exceptions cannot
authorise later changes. Shared OCR shell changes affect all three pairs. The
gate is a review prompt, not a claim that two courses must use the same words.

The source snapshots record the exact source commit and are checked against it
in the twin workflow. They are stored outside `public/` to prevent unreviewed
AQA-specific questions, notes or exam tips appearing on the OCR learner pages.

The first pass through the 16 eukaryotic Revise questions, including the
separately loaded photo question, is recorded in
`data/ocr-biology-a/cells/eukaryotic-revise-review.json`, with OCR evidence and
any changes beside each source position. The copied items have been checked
against OCR scope, including its separately loaded photo question. The chitin
and Golgi questions now supply the facts that OCR does not explicitly list as
required recall; the Golgi self-review asks for one role without inventing a
two-mark allocation. The labelled figure and photo have passed initial browser
checks, including their descriptions and photo credit. They remain in the hidden trial for owner review.
The adapted scientific comparison about mitochondria cites the June 2024
H420/03 Q4(b) scheme, which does not allow “produces energy”; it is not presented
as a copied OCR examination question.

The first-pass records for the 21 microscopy and 24 prokaryotic questions are
`data/ocr-biology-a/cells/microscopy-revise-review.json` and
`data/ocr-biology-a/cells/prokaryotic-revise-review.json`. They preserve each
source position and record the scope evidence and proposed changes. The
microscopy and prokaryotic source reviews are complete. Virus details that
OCR does not explicitly list are either supplied in a question or labelled as
an extension; the questions do not claim those details are compulsory recall. The twin gate also watches the source magnification generator.

A test-only prototype (`scripts/ocr-revise-prototype.mjs`) exercises the
original AQA topic-question engine with the copied banks in a browser fixture.
It is not served from `public/` and includes material that is still under
review. Initial tests cover all 61 source positions, the original generated
magnification variants, and a microscopy session and resume using separate
prototype keys. This is not yet the production integration: navigation,
storage, AQA-specific content, accessibility, wrong answers and reteaching
still require complete checks on the final OCR routes.

The three draft Revise routes are generated with
`node scripts/build-ocr-cells-revise.mjs`; `--verify` checks that it
matches the current original AQA engine and the three reviewed OCR question copies.
The generator refuses to emit a bank containing an unconfirmed question in any bank. The standalone route uses its own score and pause keys and does not
load AQA topic question banks. Browser checks cover mobile and desktop entry,
wrong and corrected answers, quick reteaching, complete sessions and independent
resume for all three lessons.
The three lessons and Revise routes also use 27 copied cell word-help entries,
checked against OCR Biology A scope. OCR-specific lesson links and a separate
word-help preference replace the AQA context; chitin, capsid and binary fission
are labelled as extensions where section 2.1.1 does not explicitly name them.
The word help keeps the existing assessment gate and pictures. It does not offer
an AQA dictionary-card mapping as an OCR card. Browser checks cover the three
lessons, the unanswered-question gate, independent preference and the unchanged
AQA dictionary mapping. Automated WCAG checks passed on Learn, Challenge and
Revise, including the open word-help panel; keyboard checks also cover the cell
labelling activities.
