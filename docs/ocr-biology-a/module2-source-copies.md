# Module 2: source copies in preparation

These are non-public source copies, not completed OCR lessons. The membrane,
simple/facilitated diffusion, osmosis and active-transport lessons are overlaps for OCR Biology A
H420 2.1.5. Each snapshot records the entire original AQA teaching family
(including its checks, hints, tasks and step-photo names), concept and take-home
notes, topic Revise bank, extra photograph questions with captions and credits,
Challenge set, exam notes and traps. It also records the relevant original
inline question figures and hashes the shared figure or photo assets. The
membrane lesson includes its colorimeter photograph and source attribution.
The osmosis copy includes the full original pilot source and its Learn, Revise
and Challenge tasks, as well as the separate topic question bank. The active
transport copy includes its linked cholera passage and questions.

Run `node scripts/ocr-module2-source-copy.mjs --verify` to compare the copies
with their pinned AQA source commit. They are stored outside `public/`, and none
of their AQA-specific material is exposed to OCR learners. OCR scope, AQA-only
exam and practical references, figures, scientific wording and interactions
must be checked before adapting and mounting each complete lesson. In
particular, AQA's numbered required practical is not an OCR practical-activity
group sign-off. Additional source dependencies may need to be identified during
the adaptation and tested with the original lesson engines.

These copies do not establish coverage of all of OCR 2.1.5: the specified
membrane investigation and all source material still need checking and adaptation.

The membrane review is recorded in
`data/ocr-biology-a/module2/membrane-review.json`. It keeps all 18 source
question positions and seven Challenge activities and records the proposed
OCR adaptations, including avoiding AQA practical numbering and unsupported
claims about membrane destruction, a universal temperature threshold or a
percentage change in pigment concentration. The first-pass review records OCR scope for each question, including the June 2024 H420/01 Q22 marking points. Its copied Learn and Challenge activities now have a hidden working route with an In development label; both were exercised at mobile and desktop widths. The 18 copied topic questions now use the original question engine, with the colorimeter photo and credit. The exam trap is adapted to an original OCR membrane-damage practice context, with the relevant OCR mark scheme identified. The complete working lesson still needs final review before its In development label can be removed.

The six original membrane word-help entries are copied separately and combined
with the checked cell entries for this lesson. The partially permeable example
now explains that a cell membrane lets water pass more readily than charged
ions, making the example’s connection to the definition explicit. This remains
a hidden working route marked In development.

The AQA membrane lesson also links to a beetroot simulation and an associated
five-task practical pilot. Their complete original source is now preserved in
`beetroot-practical-source.json` and `source-code/beetroot.html` and
`beetroot.css`, with source dependencies checked. The copied simulation and five-task pilot now run on hidden OCR routes with
separate progress and are labelled In development. Published AQA handbook data
are explicitly credited as reference data, not presented as an OCR
requirement. The linked activities and full lesson still need final scientific
review before the In development label can be removed.

The complete linked co-transport independent practice has also been copied to a
hidden OCR working route, retaining its questions, diagrams and self-marking.
Its marking guidance identifies the relevant OCR 2025 mark-scheme allowance.
The activity remains in development pending final scientific review.

The complete AQA source data and renderer have now also been captured for
proteins, enzymes, both enzyme-factor lessons, DNA replication and water/ions.
These are unchecked source snapshots, not OCR lessons. Several original routes
have linked practical or independent-practice material (including the enzyme
investigation), which must also be copied in full before adaptation. A missing
`challenge` set in a snapshot means no set was registered in that challenge
engine; it does not prove there is no separate linked activity.

The AQA glucose-calibration investigation and its eight supporting files are
also preserved in `glucose-calibration-source.json` and its source-code folder.
This is an unchecked source copy, including its original data attribution, not
yet an OCR activity. Its route, wording, storage and science must be adapted and
tested before it can be used in the OCR working lesson.

The complete AQA enzyme-rate simulation, colorimeter activity, linked enzyme
and polymer pilots, independent practices and common support files are now
preserved in `enzyme-support-source.json` and its source-code folder. They
remain unchecked source copies: adapt the full activities and separate their
progress for OCR before using them in a working enzyme lesson.
The AQA DNA-replication evidence pilot, independent practice and their common
support files are preserved in `replication-support-source.json`. They are source
copies only, awaiting OCR adaptation and review.
The linked lactose-intolerance and spider-silk passage lessons have also been
captured in full as `pass1-source.json` and `pass1b-source.json` before the
enzyme and protein lessons are adapted. Their questions remain unchecked source
copies; the passages must be adapted and reviewed along with their parent
lessons.
