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
| `a2micro`, `#catchup-a2-micro` | All 7 steps and checks, 3 tasks, existing figures, two step photos 7 catch-up notes and the take-home messages. | OCR 2.1.1 reference; SEM described as having a three-dimensional appearance rather than being a 3-D measurement. | Slide preparation and drawing, graticule calibration, a credited SEM image and five original practice tasks. |
| `a2euk`, `#catchup-a2-euk` | All 7 steps and checks, 8 tasks, microscopy questions, existing figures 6 catch-up notes and the take-home messages. | OCR reference; clarify nucleolar subunit assembly, later stages of respiration and lysosomal hydrolytic enzymes. The AQA link to a different lesson was removed to keep the trial unlinked. | Cytoskeleton, centrioles, cilia and flagella; five original practice tasks. |
| `a2prok`, `#catchup-a2-prok` | All 5 steps and checks, 3 tasks, existing figures 5 catch-up notes and the take-home messages, including related virus material. | OCR reference; bacterial claims are restricted to bacteria and optional structures described as optional. | Three original comparison tasks. |

The AQA Learn engine `exam-skills.js` is reused. It gains an optional storage-key
override and standalone entry point; absent that configuration, AQA retains its
original key and entry points. The OCR adapter provides separate Learn and Revise
keys. Revise uses the copied teaching-family tasks and added tasks through the
same engine. **The separate AQA topic-question Revise banks (21 microscopy,
15 eukaryotic and 24 prokaryotic questions), Challenge tasks, exam notes and
exam traps have been copied unchanged into non-public source snapshots under
`data/ocr-biology-a/cells/`.** They have not yet been checked or adapted for OCR
and are not loaded into the learner-facing lessons. Revise and Challenge are
labelled In development. The shared question and Challenge engines and the
content still need adapting before these lessons are complete.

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
