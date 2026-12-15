# Refined visual direction: pilot log

The teacher set three aims for this work on 15 December 2026, in this order:

1. Low cognitive load: few things competing on a screen, one obvious next action, each figure beside its text.
2. Not looking like a generated template.
3. A pleasant, professionally made site for students and teachers.

Changes are piloted page by page. A page opts in with `class="refine-v2"` on `<body>`; the scoped rules are at the end of `public/assets/site.css`. Pages without the class are unchanged.

## Decisions so far

- **Colour means action.** A filled block of colour marks something to tap to move forward. Everything else stays quiet. This is why the homepage course cards keep their filled colours.
- **Typeface.** Source Sans 3 for text and controls on piloted pages, self-hosted from `public/assets/fonts/source-sans-3/` (SIL Open Font License). Reasons: Poppins draws capital I and lowercase l almost identically, which matters for Cl, Al, I and ml; Source Sans 3 is drawn for running text; Poppins is very common on templated sites. Body text is 17px because Source Sans 3 looks smaller than Poppins at the same size. The shipped files are the Latin subset: check superscripts, subscripts and arrows before using it on lesson pages.
- **Corners.** 6px on controls, 8px on panels and cards on piloted pages. KS3 keeps its rounder shapes.
- **Homepage course colours** stay as they are (orange-brown, green, blue, purple). They do not match the colours inside the courses; matching was considered and left for a later decision, because KS3 and A-level share a teal and GCSE has no single course colour.

## Batch 1: homepage (15 December 2026)

- Course entrances are cards on a two-by-two grid (one column on phones): the exam-board line, the subject name, a faint line drawing and an arrow. The four labels still read "KS3 Science", "AQA GCSE Combined Science", "AQA A-level Biology" and "Cambridge OCR AAQ Human Biology", and the destinations are unchanged.
- The drawings (conical flask, electron-shell diagram of carbon, double helix, pulse trace) are decoration, hidden from screen readers, and are dropped at widths where they would crowd the name. They are provisional and can be redrawn.
- Heading reduced from up to 55px at weight 780 to at most 38px at weight 700. Tool links are underlined text links. The coloured tiles behind the two tool icons and the arrow chips are gone; the icons stay.
- The support callout keeps its approved heading and wording.
- Removed at the teacher's request (15 December 2026): the "Science Dictionary and personal flashcards" link under the course cards, because a visitor has not chosen a course yet (the Dictionary stays in the Learning Tools menu and inside each course); and the one-line descriptions under "Models and simulations" and "Teaching tools", which added words without information.

Checked: `node scripts/check-site.mjs` passes. In Chromium at 320, 390, 768 and 1280px: each course link has its exact accessible name and destination, no drawing overlaps card text, no horizontal overflow, and none with WCAG text spacing applied. White text on the four card colours measures 5.65:1 or better.

## Open

- GCSE topic lists: a ruled-row version was mocked up, but the lesson hub standard of 13 December 2026 says each lesson is one box. Waiting for the teacher's decision.
- The Privacy page still describes Google Fonts accurately, because the shared stylesheet still loads Poppins for other pages.
