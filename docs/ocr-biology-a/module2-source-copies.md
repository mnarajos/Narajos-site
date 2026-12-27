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

The non-public membrane review is recorded in
`data/ocr-biology-a/module2/membrane-review.json`. It keeps all 18 source
question positions and seven Challenge activities and records the proposed
OCR adaptations, including avoiding AQA practical numbering and unsupported
claims about membrane destruction, a universal temperature threshold or a
percentage change in pigment concentration. It still needs item-by-item source
and interaction checks before any of it is presented as a finished lesson.
