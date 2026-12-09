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
