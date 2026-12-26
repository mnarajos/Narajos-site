# Hidden OCR Biology A cell-structure trial

Owner commission via issue #1244, 26 December 2026: three separate OCR Biology A
H420 lesson copies, hidden for review. These are trial routes, not an advertised
course. Their AQA sources and twin-check mappings are in
[`cell-twins.json`](cell-twins.json). The AQA pages and engines are unchanged.

The copied teaching sequence is adapted from the three AQA lesson families and
course concepts in `public/alevel/teaching-data.js` and `public/alevel/index.html`.
The trial has its own questions and responses, with no OCR examination text copied.
It reuses `NarajosLearningPilot` and the existing option-order engine; the small
trial adapter supplies isolated task data and storage keys. It does not load the
AQA question banks, glossary, exam tips or navigation.

OCR Biology A H420 v4.1, section 2.1.1(a–k), provides the teaching scope:
microscopy and staining, drawings, graticule calibration, magnification and
resolution; the listed eukaryotic organelles, cytoskeleton, protein secretion,
image interpretation and comparison with prokaryotic cells. The sources and
accessible OCR papers used in the wider comparison are in [sources.md](sources.md).
The June 2024 H420/02 mark scheme question 17(b)(ii–iii) supports clear biological drawing and stage-micrometer measurements; the June 2025 H420/02 scheme question 16(a) distinguishes limited resolution from magnification. The material is original teaching and is not a claim that any individual task is
an OCR examination question. Source detail beyond the specification is not
claimed to be OCR mark-scheme wording. Practical skills need hands-on practice.

Search-engine visibility is discouraged with page-level `noindex, nofollow`;
there are no links from the existing site, menus, course cards, search, glossary
or sitemap. This is not access control: anyone with a direct URL can open a page.
An indexable crawler must be allowed to read the meta tag, so `robots.txt` does
not disallow this path.

The twin gate compares each mapped AQA source fragment and the corresponding OCR
files with the pull request base. A one-sided change requires an added exception
record with a reason and hashes of the exact new twin states; old exceptions
cannot authorise later changes. Shared OCR shell changes affect all three pairs.
The gate is a review prompt, not a claim that two courses must use the same words.

The scanning electron micrograph of blood cells is the existing public-domain
NCI-Frederick image, converted to WebP; see its
[provenance](https://commons.wikimedia.org/wiki/File:Red_White_Blood_cells.jpg).
The pancreatic transmission micrograph is the existing public-domain Louisa
Howard image, credited in the lesson. The images support surface and internal
interpretation respectively.
