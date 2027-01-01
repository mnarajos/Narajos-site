# Course skin standard

Status: approved by the teacher on 11 December 2026. Built in light and dark:

- **Human Biology**: `public/human-biology/human-biology.css` and `human-biology-dark.css`.
- **A-level Biology** course app: `public/alevel/alevel-skin.css`.
- **GCSE Combined Science** course app: `public/gcse/gcse-skin.css`. The subject colour comes from the page being viewed.
- **KS3 lessons, GCSE Learn lessons and Science by year**: `public/assets/course-skin-learn.css` (hand-written) and `course-skin-learn-generated.css`. Years 7 and 8 use the KS3 skin; Years 9 to 11 use the GCSE skin, with the subject colour taken from the lesson's topic code. `public/assets/course-skin.js` names the course on Science by year, where the year is chosen after the page loads.

`course-skin-learn-generated.css` is built by `sh scripts/generate-course-skin-learn.sh` from the shared Learn stylesheets. It maps the shared teal to the course accent and gives every hard-coded colour a dark equivalent. Run it again after changing a colour in one of those stylesheets; `scripts/check-course-skins.mjs` fails if the file is out of date. Pictures and models are "light islands" (listed in `scripts/course-skin-colours.py` and in `course-skin-learn.css`): the generated dark rules skip them and they keep a white panel with dark labels. A new kind of picture container must be added to both lists.

Light skin only (they stay light when the device is dark): the A-level independent-practice, evidence and pilot pages and the GCSE practicals page, because their own stylesheets have not been mapped. Not skinned: the practical simulations and the KS3 topic tiles with icons.

Shared pieces, built in `public/assets/learning-feedback.js` and `.css` and `public/assets/vocabulary-panel.js` and `.css`:

- **Praise by course.** KS3 and GCSE use short informal lists; A-level is calmer; Human Biology always says "That's right." In KS3, GCSE and A-level the first correct answer in a set says "Correct!" and later ones rotate through the course list. Each list is one line in `learning-feedback.js`, so wording is easy to swap.
- **End-of-lesson celebration.** Wherever a lesson or set ends with the animated "complete" heading, a band above the heading shows confetti (KS3 twelve pieces, GCSE four), a double helix (A-level) or a pulse line (Human Biology). It plays once and is still under reduced motion.
- **Key-term pop-up.** "Add to flashcards" (filled; shown only for terms with a reviewed Dictionary entry), then a "Dictionary" link to the Dictionary page for the course. The tapped sentence is not repeated. The pop-up takes the course corners, accent edge and heading font.
- **Question label.** Questions spread down a Learn page are labelled "Question", with no count.

Most students use one course. Each course should feel like a place of its own, so a student who lands in the wrong course notices and their own course feels familiar. Younger courses are more playful; sixth-form courses are calmer. The way the site works must not change between courses.

**The skeleton is identical everywhere. Only the skin changes.**

Skin values live in `public/assets/course-skins.css`, keyed by the course class on `<body>` (`course-ks3`, `course-gcse`, `course-alevel`, `course-human-biology`). A course's own stylesheet maps its existing variables to those values.

## The skeleton (identical in every course)

- Body text: Poppins, 16px, left-aligned, ink `#24323e`. From December 2026, approved by the teacher: all four courses (the course apps and the shared Learn lessons) use Source Sans 3 at 17px, because it looks smaller than Poppins at the same size; see `docs/visual-refinement/refine-v2-pilot.md`. Poppins stays as the fallback. The homepage and the main non-course pages also use Source Sans 3 (pilot log, batches 1 and 5); the tool pages follow in batch 6. The A-level practical pages and the individual simulations use the system font. Question stem 18px, weight 600. Options 16px and at least 48px tall. Buttons 48px tall, 16px, weight 600. Font sizes, alignment, indentation and line spacing never differ by course.
- Tabs in this order: Learn, Revise, Challenge.
- Before answering: **Check** (filled), then **Hint**, **Reteach** and **Show answer** (outlined). Reteach opens the question's own teaching link where it has one, otherwise the Learn page of the lesson the question belongs to; its label is set in one place (`RETEACH_LABEL` in the A-level app). After a wrong answer: **Try again** (filled), then **Hint**, **Reteach** and **Show answer**. The normal checked sequence does not offer Continue to bypass a wrong answer. An opt-in scrolling pilot's explicit skip is a separate reviewed behaviour; it must not mark skipped work complete or remove direct access to other routes. **Check** or **Try again** sits alone in the bar that stays at the bottom of the screen; **Hint**, **Reteach** and **Show answer** share one row beneath it.
- **Try again** keeps the student's choice and marks each option already tried. In Learn a wrong answer gets **Try again** only, and the question is not asked again later. In Revise a wrong multiple-choice answer gets **Try again** with the correct option kept hidden, and the question is still asked again at the end of the lesson. Every other Revise question type (matching, ordering, labelling, gaps, calculations, written answers) shows the answer after a wrong attempt and returns at the end. Decided 12 December 2026.
- **Hint** becomes available 10 seconds after a question appears in Revise. While it waits it is greyed out; no timer, countdown or progress bar is shown. On a Learn lesson page Hint is available straight away (owner decision, 18 December 2026), because questions sit down the page and the site cannot know when the learner began one.
- **Hint and Reteach are different.** Hint gives one clue for the first step. Reteach explains the idea again, in short separate points, in a box that opens under the buttons. In the A-level and OCR practice activities Reteach was plain text below the result; since 31 December 2026 it is an outlined button beside Hint, as in the other courses.
- After a correct answer where questions come one at a time: **Continue** or **Next question** (filled) straight under the result, then **Reteach**. Never offer **Try again** after a correct answer: the next task is the one prominent action (owner decision, 31 December 2026). On a one-page Learn lesson the buttons disappear after a correct answer, because the lesson carries on below.
- On Learn lesson pages (Key Stage 3 and GCSE) the question box uses the same layout as the apps (owner decision, 23 December 2026): **Check** at full width, **Hint** and **Reteach** side by side under it as outlined buttons, the hint opening under that row. A wrong answer is marked on the chosen option ("Your answer") and in a red box that begins "Not quite."; a right answer is marked on the option and in a green box with the course's praise.
- Human Biology uses the same layout (owner decision, 23 December 2026): the main action (**Check**, **Try again**, **Continue**) at full width, with **Hint** and **Reteach** side by side under it.
- **One reading column** (owner decision, 27 December 2026): on larger screens a lesson's text, answer choices, buttons and feedback share the same edges. KS3 and GCSE Learn lesson pages use the same page width as A-level (782px). Word tiles, small chips and tick squares stay the size of their content.
- The hint opens under the help row in every course, beside the button that was pressed, and takes focus so that it scrolls into view (owner decision, 24 December 2026).
- **Show answer** takes its own line under **Hint** and **Reteach** when it appears, at full width, so its label never wraps (owner decision, 23 December 2026). It is not shown before it is available: a button that does nothing confuses.
- **Show answer** must not become a crutch. It appears 10 seconds after **Hint** is opened, with no countdown. On a Revise or Challenge multiple-choice question it also needs two wrong attempts; on other question types a checked attempt already shows the answer. A question whose answer was shown comes back later in the set. A Learn question with no hint offers it after a wrong answer.
- One filled button per screen. It means "do this next". Learning action buttons keep visible words. Familiar utility/navigation controls may be icon-only with an accessible name under the shared standard; do not replace ambiguous learning actions with unexplained icons. This skin standard does not impose new controls on simulations, which are outside its scope. One exception, asked for by the teacher on 15 December 2026: the GCSE periodic table button on a question is a small icon button (a stylised periodic table) so that it does not compete with the question; it is named "Periodic table" for screen readers and on hover.
- The wrong-answer heading is "Not quite." in every route.
- Correct is green `#17672f` on `#e4f3e8`. Wrong is red `#a3221a` on `#fbe9e7`. These are the same in every course and are used for nothing else. A wrong answer is never animated or celebrated.
- "Question n of N" appears only inside a frame that steps through several questions one at a time. It does not appear on questions spread down a page.
- A plain panel means read. A tinted or bordered question panel means answer.
- Key-term pop-up, in this order: the term, **Close**, the definition, an optional picture on a white panel with its credit ([rules](keyword-pictures.md)), **Add to flashcards**, **Dictionary**. It does not repeat the sentence the student tapped. It takes the course skin.
- A celebration appears at the end of a Revise lesson: "Lesson complete", one line naming what was finished, and "Next lesson". It plays once, does not block the page, is a coded animation (not a GIF) and is off under reduced motion.
- Topic lists have no Challenge button until every lesson in the topic has Challenge content.
- Every diagram sits on a white panel with dark labels, in light and dark mode.
- The Dictionary page and flashcards keep one shared look and take no course skin, because a student may use more than one course.

## Course front pages

Owner decisions, 24 December 2026, from mock-ups the owner approved. They apply to the front page of each course (GCSE, A-level, Human Biology, Key Stage 3), not to topic, lesson or question pages. The brief: the site should look professional but home-grown and warm, not like a generated website, and the front should ask little of a student before they start.

- **Greeting and heading.** A greeting by the clock on the device ("Good morning" from 5 am, "Good afternoon" from midday, "Good evening" from 6 pm), then one heading that asks what the student is doing today: "What are we revising today?" (GCSE, A-level, Human Biology) or "What are we learning today?" (Key Stage 3). A hand-drawn orange underline sits under the heading; it is decoration and is hidden from screen readers. GCSE and A-level name the course in the top bar only; Human Biology adds "Cambridge OCR AAQ" under the heading, and Key Stage 3 names the course there.
- **Main choices first.** The subjects (GCSE), examined units (Human Biology) or years (Key Stage 3) come straight after the heading. A-level puts Flashcards and its shortcut row above its eight topics, because the topic list is long.
- **Flashcards has its own card**, in the Narajos orange rather than a course colour, with a drawing of cards and the line "Practise little and often." The owner does not use the word "flip" for flashcards. The card is named "Flashcards" for screen readers, with the line as its description. On GCSE a gap, a dashed line and the label "Quick practice" separate it from the three subjects, so it does not read as a fourth subject. Key Stage 3 has no flashcards and no card.
- **Other shortcuts share one row**, under "Or go straight to" (GCSE: Practicals, By paper; A-level: Practicals, Exam Skills, By paper).
- **"Your exams" shows every paper**, each with its date in view (for example "Tue 11 May") and the time left, so no tap is needed to check a date. The nearest paper is marked "next". Papers that have been sat drop out, and the panel is not shown once none is left. Topic and paper pages keep the earlier countdown tiles.
- **Search comes last** on a course front, under "Looking for something?". See the course search rule in the [learning and UI standard](learning-and-ui-standards.md).
- **A shared link names the screen.** A phone's Share button sends the canonical address, so it keeps the part after "#" (and a lesson's "?topic="). See `public/assets/share-address.js`.
- **Said once** (owner decision, 28 December 2026). The front page does not repeat the course name shown in the top bar; Human Biology keeps only "Cambridge OCR AAQ", which the bar does not say. When flashcards are due, the Flashcards card says how many ("10 flashcards to review today") and goes straight to them, and no second bar appears. Topic and subject pages, which have no card, keep the bar.
- **The same parts in every course.** The greeting, heading, Flashcards card, labels and exams panel come from `public/assets/course-front.js`, `course-front.css` and the `data-layout="panel"` form of `exam-countdown`; a course does not restyle them. They use a 16 px corner in every course, as in the approved mock-ups, rather than each course's own corner.
- **Top bar on Key Stage 3 and Science by year pages** (owner decisions, 24 December 2026). These pages carry a one-row course bar like the GCSE, A-level and Human Biology apps: the keystone logo with "Narajos Keystone" and the course name, which lead to the course front ("KS3 Science" to `/ks3/` for Key Stage 3 pages and Years 7 and 8; "GCSE Science" to `/gcse/` for Years 9 to 11; "Science by year" on the page that lists the years), then the Narajos home link, and the dictionary on Key Stage 3. The **Learning Tools** and **Teaching Tools** menus stay on the site's own pages (the homepage, teaching pages and About). `assets/site-nav.js` builds the bar; `scripts/check-about-navigation.mjs` checks it.
- Dark mode is checked on every front before a change is shown to the owner. `scripts/check-course-fronts.mjs` checks the order, the dates, the wording and contrast in light and dark.

### The course photograph (draft, in preview: not yet agreed for release)

Each course front, and each GCSE subject page, shows one of Dr Narajos's own photographs above the greeting: the photograph the course colours come from. It is the same shape (3 to 1), size and place everywhere, with no writing on it. A round button opens a short note over the photograph saying what it shows; the note also shows on hover. The note says only what can be seen or has been checked, and ends with the credit "Author's own photograph" linked to the Terms. `public/assets/course-front.js` adds it (`photos`), from files in `public/assets/own-photos/banners/` at 900 and 1800 pixels wide. Edits to a photograph (colour changes, a lens flare removed, two photographs combined) are said in the note or on the About page. Lists of links on these pages are plain rows with a line between them; Flashcards stays a card.

## GCSE Combined and Triple

Owner decisions, 25 December 2026. GCSE is one course with a Combined or Triple setting. The words are "Combined" and "Triple", never "separate sciences". Combined (AQA Trilogy) is the default; Triple (AQA GCSE Biology, Chemistry and Physics) adds to it.

- **The switch** "Combined | Triple" sits on its own line under the top bar, at the right, on the GCSE front and list pages (subject, topic, practicals, papers and flashcards lists). It is not in Settings, and it is not shown inside a lesson, question set or flashcard session.
- **Home page.** One "AQA GCSE Science" card with two buttons, **Combined** and **Triple** (26 December 2026). Each button opens the GCSE course with that setting. There is no separate Triple card.
- **"Triple only" tag.** Anything that is only for Triple carries this orange rounded tag. There is no "Triple is on" notice. The tag does not look like a link, but it is a button: it opens a box, "This part is only for Triple Science. Switch to Combined to hide it?", with **Switch to Combined** and **Stay in Triple**.
- **Lesson pages.** A Learn lesson that has Triple content shows a button in its top bar: the word is the course the student is on, and the boxed arrows mean "switch". Pressing it opens a box that says so. It scrolls away with the bar. Other lessons do not show it.
- **Nothing changes part-way.** A question set or flashcard session that has started stays as it is; a new choice applies from the next one. In a lesson, Triple parts are hidden, not removed, so answers are kept. They count towards finishing the lesson only in Triple.
- A link with `?course=triple` sets the choice once and then leaves the address.
- **Marking content as Triple:** a lesson in the GCSE app has `triple:true`; a flashcard row has "triple" as its fifth value; a part of a Learn lesson goes in `public/assets/gcse-learn-triple.js`. Each is checked against AQA's separate specification for its subject. A topic that is only in Triple (Space physics) joins the Physics and Paper 2 lists only in Triple; opened in Combined, it says it is only for Triple Science.
- AQA sets the separate papers on the same dates as the Combined Science papers (May/June 2027 timetable, version 1.3), so the exam dates are shared.
- The shared code is `public/assets/gcse-course-choice.js` and `.css`; `scripts/check-gcse-course-choice.mjs` checks it.

## Where the colours come from

From 28 December 2026, at the teacher's request, each course takes two colours from one of her own photographs; the About page shows the photographs. A-level Biology: sea turtle. GCSE Biology: tarsier. GCSE Chemistry: lavender and damselfly. GCSE Physics: sea and sky. Human Biology: sunset over a bay. KS3: sea urchins. The colours are darkened or lightened until every text pairing reaches 4.5:1. The main colour is for headers, headings, links and tints; the second colour is for the filled action button.

## Light skins

| | KS3 Science | GCSE Combined Science | A-level Biology | Human Biology |
| --- | --- | --- | --- | --- |
| Page background | `#fff1cc` | `#faf9f6` | `#faf9f6` | `#f6f8fa` |
| Main colour | `#984f09` | Biology `#426e13`, Chemistry `#5b3f9e`, Physics `#0b4f9c` | `#2c6958` | `#3f6182` |
| Second colour (filled action buttons, header line) | `#6a2c10` | Biology `#6d4a2a`, Chemistry `#1a6a8a`, Physics `#0a6a7a` | `#8a5a00` | `#a63f17` |
| Header | Solid main colour, white text, 5px second-colour line | The same | The same | The same |
| Heading font | Fredoka bold | Source Sans 3 bold | Source Sans 3 bold | Source Sans 3 semi-bold |
| Panel corners | 22px | 8px | 8px | 8px |
| Option corners | 16px | 6px | 8px | 8px |
| Buttons | Pill | 6px | 8px | 8px |
| Borders | 2px | 1.5px `#d3d1c8` | 1px `#d3d1c8` | 1px `#cbd3dc` |

| | Correct-answer praise | Wrong-answer wording | End of a Revise lesson |
| --- | --- | --- | --- |
| KS3 | Informal rotating list, for example "Nailed it!", with a pulsing gold star | "Not quite." | Confetti, spinning rays, pulsing star, bobbing heading |
| GCSE | Informal rotating list, for example "You cooked!" or "Locked in!", with a pulsing sparkle; an occasional ironic sign-off at the end of a finished set (owner decision, 1 January 2027; also Key Stage 3) | "Not quite." | Lighter confetti, pulsing tick |
| A-level | "Nicely done!" with a drawn, gently pulsing tick | "Not quite." | A flowing DNA double helix, pulsing tick |
| Human Biology | "That's right." with a short pulse trace | "Not quite." | A heartbeat line that draws across |

Keep each praise list in one place so slang can be swapped as it dates. The science explanation always uses exam wording.

## Dark skins

Dark mode follows the device setting in every course. There is no switch on the site. **Text must never be lost:** every text and button pairing must reach 4.5:1 on the built page. A course carries `data-skin-dark` on `<body>` only once every page of that course has passed that check.

Text is `#e8ecef`, quieter text `#a9b4be`. Filled buttons use the light accent with dark text `#0f1a1e`. Correct is `#7edc98` (words) and `#4cc274` (border and tick) on `#14321f`. Wrong is `#ff9c8f` (words) and `#e5645a` (border and cross) on `#3a1a17`.

| | KS3 Science | GCSE Combined Science | A-level Biology | Human Biology |
| --- | --- | --- | --- | --- |
| Page background | `#14232b` | `#151a1e` | `#121a1b` | `#0f1722` |
| Panels | `#1e3440` | `#1f262c` | `#1b2526` | `#182435` |
| Borders | `#3f5866` | `#3a444c` | `#364345` | `#34455c` |
| Main colour | `#f0b257` | Biology `#a9cf5c`, Chemistry `#b8a4f0`, Physics `#86b8f7` | `#5ccfc4` | `#9db8e8` |
| Second colour | `#f3a27c` | Biology `#e0b487`, Chemistry `#7cc8e4`, Physics `#63cfda` | `#e6b450` | `#f39a72` |
| Header (white text) | `#8a4300` | Biology `#47640f`, Chemistry `#5b3f9e`, Physics `#0b4f9c` | `#28584a` (sampled from the turtle photograph) | `#263750` |

## Not yet decided

- Simulations are not covered.
