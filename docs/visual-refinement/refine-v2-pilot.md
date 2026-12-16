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

## Batch 2: GCSE app (15 December 2026)

The teacher chose to keep the lesson boxes of the lesson hub standard and refine them, not to turn them into ruled rows.

- Source Sans 3 across the GCSE app at a 17px base. The larger-text setting keeps its ratio.
- GCSE skin corners: panels 8px, options and controls 6px (were 14px and 12px). This applies to GCSE Learn lessons too, through the shared skin values. The Periodic table button, the settings button and the subject cards now take the skin's corners.
- Section headings on topic pages are sentence case in ink, not small capitals in grey.
- The periodic table button on a question is a 44px icon button showing a stylised periodic table, with no visible word, at the teacher's request. The Equations button keeps its word and loses its heavy lower border.
- Page titles use the skin's heading font at weight 700 (was Poppins at 750 to 800).
- Not changed: the lesson boxes, their Revise buttons and icons, every route, the subject colours, the Check bar, feedback colours, flashcards and the Dictionary (which take no course skin), and the shared narajos home and dictionary buttons in the header.
- GCSE Learn lessons change typeface in batch 3, because their stylesheets are shared with KS3.

Checked in Chromium: light and dark; no horizontal overflow at 320px on the course home, a subject page, three topic pages, a question and flashcards, with the larger-text setting on. Before and after: `refine-v2-gcse-topic-390.webp`, `refine-v2-gcse-question-home-390.webp`.

## Batch 3: KS3 and GCSE Learn lessons (15 December 2026)

- Source Sans 3 at a 17px base on the shared Learn pages: KS3 lessons, GCSE Learn lessons, Science by year and the GCSE practicals page. KS3 headings stay in Fredoka; GCSE headings use Source Sans 3 bold. The rule is in `public/assets/course-skin-learn.css`.
- The A-level pages that load the same stylesheet are excluded and keep Poppins.
- Phone tabs keep the text and padding they had at 16px, so they are no taller.
- A browser without `:has()` keeps the 16px base and still gets the typeface.

Checked in Chromium at 320 and 390px against the previous site, on a KS3 lesson, the KS3 cells model, the KS3 home, Science by year, a GCSE Learn lesson, the GCSE practicals page and an A-level evidence page: no horizontal overflow, including with a wider fallback font; tab heights unchanged; the A-level page unchanged; no page errors. Light and dark captures: `refine-v2-ks3-lesson-390.webp`, `refine-v2-gcse-lesson-390.webp`.

## Batch 4: A-level Biology and Human Biology (16 December 2026)

- Both courses use Source Sans 3 at a 17px base, in the course apps and on their Learn pages. Human Biology's stylesheet set its base in pixels; it now sets it on the page root so its sizes scale together.
- Human Biology corners go from 10px to 8px (pop-ups 14px to 12px). A-level corners were already 8px.
- Phone tabs (Learn, Revise, Challenge) keep 14px text so they are no taller than before.
- Checks that confirmed the old typeface had loaded before measuring layout now confirm Source Sans 3 has loaded.
- Before (left) and after (right) at 390px: `refine-v2-batch4-alevel-home-before-after-390.webp`, `refine-v2-batch4-alevel-question-before-after-390.webp`, `refine-v2-batch4-human-biology-home-before-after-390.webp`.

## Batch 5: non-course pages (16 December 2026)

- About, Teaching and learning, Support, Privacy, Terms, the simulation catalogue and the teaching article carry `refine-v2 refine-pages` on `<body>`, so they use Source Sans 3 like the homepage.
- Their text sizes were set in pixels for Poppins. `font-size-adjust:.516` draws Source Sans 3 about 6% larger on these pages, the same step the courses take with their 17px base. Browsers without `font-size-adjust` show the same typeface slightly smaller.
- Follow-up the same day: panels on these pages take the homepage's 8px corners and buttons and small icon tiles take 6px (`refine-v2-batch5-corners-teaching-before-after-390.webp`). Pills and circles keep their shape.
- Before (left) and after (right): `refine-v2-batch5-teaching-before-after-390.webp`, `refine-v2-batch5-simulations-before-after-1280.webp`, `refine-v2-batch5-about-before-after-390.webp`.

## Batch 6: tool pages (16 December 2026)

- The pages that share the site stylesheet now carry `refine-v2 refine-pages`: Science Dictionary, Science practice, Science writing practice (all its pages), the guided enzyme investigations, diagram practice, the two A-level independent practice pages and the not-found page.
- Retrieval Questions (`/teacher/`) has its own inline styles: its heading and body fonts now start with Source Sans 3, drawn about 6% larger with `font-size-adjust`.
- Not changed: the A-level practical pages and the individual simulations. They have always used the device's system font, not Poppins, and their layouts are dense, so changing them is a separate decision.
- Before (left) and after (right): `refine-v2-batch6-writing-before-after-390.webp`, `refine-v2-batch6-retrieval-questions-before-after-1280.webp`, `refine-v2-batch6-dictionary-before-after-390.webp`.

## Colour scheme (decided 16 December 2026)

Each colour has one job, so a colour never has to be read two ways on the same screen.

| Job | Colour | Rule |
|---|---|---|
| Brand | Orange | Logo, top rule and site navigation only. Never a course, a button inside a course, or feedback. |
| KS3 | Teal `#0b7a75` | Same on the homepage card and inside the course. |
| GCSE | Green `#1e7d36` | Homepage card and the course default. Inside the course the subject colours take over: biology green, chemistry purple, physics blue. |
| A-level Biology | Blue `#3563a4` | Homepage card and the course accent. The eight topic colours stay. |
| Human Biology | Purple `#7a4ea1` | Homepage card and the course accent. |
| Feedback | Green correct, red wrong, amber caution | Always with a word or icon. No course uses red, amber or orange-brown, so nothing sits next to the wrong-answer colour. |

Batches: (a) homepage cards: KS3 from orange-brown to teal, GCSE to the course green; (b) A-level accent from teal to blue; (c) Human Biology accent from navy to purple. `docs/course-skin-standard.md` is updated as each course changes.

## Plan

The teacher asked Claude to carry out this work directly (15 December 2026); the earlier written brief for another agent is retired, and this log is the plan. Order agreed: KS3 and GCSE Learn lessons (batch 3), then A-level Biology, then Human Biology, then the remaining non-course pages (About, Teaching, Support, Privacy, Terms, simulation catalogue). Each batch is its own pull request with before and after captures, and merges only when every automated check has passed.

## Open

- Typeface on the A-level practical pages and the individual simulations (system font today).
- The homepage drawings are provisional.
- The Privacy page still describes Google Fonts accurately, because the shared stylesheet still loads Poppins for other pages.
