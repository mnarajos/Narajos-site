# Human Biology lesson layout: lesson rows and next steps

December 2026. Implements the page-layout stage of the Human Biology improvement plan.

## Topic area page (`#unit/<unit>/<area>`, Learn tab)

- One list headed **Lessons**. Each row is the lesson title (with its specification number, or **Go deeper** for an extra lesson under a numbered one) and three buttons for that lesson: **Learn**, **Revise**, **Challenge**. A route with no content yet shows as a grey button marked *In development*, as the standard requires.
- F171 and NEA area pages use the same rows instead of the earlier area tile plus "Focused lessons" link buttons, so every unit looks the same.
- The area-level Learn / Revise / Challenge tabs stay at the top: their Revise and Challenge are the mixed sets for the whole topic area.
- Route buttons are named just "Learn", "Revise", "Challenge" and described by the lesson title (`aria-describedby`), so the title stays the only link named after the lesson.

## Lesson page (`#catchup/<unit>/<id>`, Learn)

- A **Next steps** panel sits after the last question and before *Related learning and practice*: a primary **Revise this lesson** button (when that lesson has Revise), then **Previous lesson** and **Next lesson**. Crossing into the next topic area is labelled *(next topic)*.
- Shown only on the plain Learn page, not on numbered steps, review, stage or Revise/Challenge views.

## One ordered list

`lessonSequence(unit)` and the rows are both read from the existing Learn list markup (`areaLessons`), so the order of rows, previous and next always matches the order pupils see.

## Unit page

The *Transplants and artificial organs* section is removed from the F170 unit page. Those activities remain in lesson 2.1.4 (Related learning), on the Build Understanding page and in F170 Skills practice.

## Checks

`check-human-challenges`, `check-human-skills`, `check-human-biology`, `check-human-sequence-pilot` and `check-human-reliability` pass. Playwright-based checks could not run in this environment; an equivalent browser smoke test was run at 1280 and 320 px: area → lesson by title, Next steps present, Next lesson works, 2.1.4 title link still matches the transplant test's selector, F171 area shows four rows, no page overflow, no page errors.

## Comparison with the A-level topic page and the decision taken (9 December)

A-level topic page: a card per concept grouped into learning stages (The basics, Core knowledge, Deeper understanding, Application), each with the spec reference, a "prior understanding recommended" line, text links for the routes that exist, practical buttons, a Stretch badge and collapsed Skills practice / More revision panels.

| | A-level strengths | A-level weaknesses | Human Biology strengths | Human Biology weaknesses (before this change) |
|---|---|---|---|---|
| Order | Stage headings explain why lessons come in this order | — | Specification order, matching how the course is taught | No sense of stage beyond spec numbers |
| Routes | Only real routes shown | Small underlined text links, varying in number and position | Same three buttons in the same place on every row; large touch targets | Many grey "In development" buttons added noise |
| Density | — | Tall cards; the same prior-knowledge sentence repeated; long scroll | Compact rows; parent and "Go deeper" lessons grouped | — |
| Extras | Skills practice and practicals reachable from the topic | Hidden inside disclosures | Topic-wide Revise/Challenge tabs | Two sets of Learn/Revise/Challenge with no explanation; skills not reachable from the topic |

Decision for Human Biology: keep the compact rows and consistent buttons (better for pupils with lower reading confidence than text links in tall cards) and take two things from A-level, without its disclosures:

1. Show only routes that exist. Missing routes become an empty slot so the buttons stay aligned; the lesson page still marks them as in development.
2. List the skills used in the topic's lessons as visible links under the lessons (from each lesson's `skills`).

Plus one clarification of our own: a line under the tabs says the topic-wide Revise and Challenge mix every lesson, and the row buttons practise one lesson. Stage headings and prior-knowledge cues were not adopted: Human Biology follows the specification order that teachers use, and there is no prerequisite data yet; revisit if lessons are reordered.

## Revision (9 December, later): title-only rows and Part numbering

- Lesson rows now show only the title. A row opens the Learn lesson; Revise and Challenge are the tabs at the top of that lesson (and Revise this lesson in Next steps). This replaces the per-row Learn / Revise / Challenge buttons described above, which repeated three buttons on every row.
- "Go deeper" is replaced by part numbers, e.g. "1.1.1 · Part 3 · From light detection to a nerve signal". These lessons teach content named in the same specification section (rod cells, haemocytometer and Coulter counter, PKD, hiatus hernia, Hodgkin lymphoma), so they must not look optional. Applies to the topic page and the unit Learn list.

## Revision (9 December, 22:45): specification wording and "In context"

- Main rows (a lesson whose id is a specification number) show the OCR v8 heading wording, e.g. "1.1.1 Generalised human cell and cell specialisation". The lesson page keeps its own title.
- All other lessons are labelled **In context (1)**, **In context (2)** … under the section above them, indented, with no spec number, and a short title (e.g. "Rod cells", "Counting cells", "Hiatus hernia"). Numbering restarts under each main row. "Part n" is withdrawn because the first lesson was never "Part 1".
- Where In context lessons belong to a section with no main lesson yet (F171 1.3.1), the section number and spec wording appear as an unlinked heading.
- F171 topic overview lessons (a1–a5) are labelled "Topic overview".
- Spec wording and short titles live in `specTitles` and `contextTitles` in `companion.js`. Tests updated for the new link names.

## Clarity pass (10 December)

- Unit overview: no Learn/Revise/Challenge tabs. Step 1 "Start with a topic" (numbered topic cards with "x of y lessons done"); step 2 "Then practise the whole unit": one **Mixed questions** button (all five units), plus Flashcards and Skills practice for the examined units. The unit-level Revise and Challenge buttons were removed on 19 December 2026 (Option A). A "More ways to practise" list below holds Clinical case questions (F171), Build Understanding and, only when a pupil has mistakes, a link to practise them. Questions keep their exam-style note in the footer.
- Topic page header (19 December 2026): Flashcards only. Revise is a button on each lesson row and a tab on the lesson page; Challenge is the star icon on each lesson row and the lesson's Challenge tab. There is no whole-topic or whole-unit Challenge button (the unit `?route=challenge` pages remain reachable by address but are not linked), matching A-level.
- Topic page: one-line instruction ("Work down the list. Each lesson opens on Learn. The tabs above practise the whole topic."). The first lesson not marked done is highlighted "Up next"; done lessons show a green "Done" chip.
- Lesson Next steps: "Mark lesson as done" toggle (saved on this device only, key `narajos-hb-lessons-done`), then Revise this lesson, then previous/next.
- Typography aligned with A-level Learn pages: body 16px, line-height 1.62, paragraph gap 0.55em; lesson section headings 19px / 1.3; lists indented 1.25em. Fonts, colours and graphics may differ by course; these sizes and spacings may not.

- Explain the biology (20 December 2026): the 28 stand-alone F170 prompts are no longer linked from the unit page. Where a lesson's Revise set had no close equivalent, a core written question for that lesson was added (`public/human-biology/lesson-sets-f170-explain.js`, ids `xp-f170-…`); the three calculation prompts (magnification, ventilation rate, population doubling) are covered by the maths skills. The `#practice` route and its data are kept and still open by address.
- Long Learn pages (20 December 2026): a lesson with 14 or more panels of reading and questions, and at least four reading sections, shows an "In this lesson" contents list at the top, a clear rule between reading sections and a quiet "Back to contents" link above each rule. The links scroll in place and keep the lesson address. Splitting long pages into more lessons was decided against for now; adding more questions to each page first is a future goal.
