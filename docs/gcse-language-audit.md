# GCSE and Year 9 language and instructional load audit

This is phase 2 of the whole-site audit. Phase 1 covered KS3 Years 7 and 8 ([ks3-language-audit.md](ks3-language-audit.md)). This phase covers the catch-up lessons for Years 9, 10 and 11, and the control names in the GCSE revision app. Sixth form (A-level and AAQ Human Biology) is the next phase. Challenge routes are not yet built, so there was nothing to audit there.

The audit applies the [instructional language standard](instructional-language-standard.md) and was checked with the [language regression checklist](language-regression-checklist.md).

## Method

- **Data audit.** `node scripts/audit-senior-text.mjs` reads all 60 lessons for long sentences, missing question-specific hints, "Start here" text that asks a question, and questions with no teaching before them. It now reports 0 issues in 60 lessons.
- **Rendered check.** `node scripts/check-senior-language.mjs` opens 57 lessons in a browser and checks labels, controls, hints, repeated diagrams and the order of teaching and questions. The other 3 lessons are described below.
- **Existing browser tests.** Every test that drove the old dialog journey was rewritten for the one-page layout (list below).

## Coverage inventory

| Group | Lessons | Format before | Format after |
| --- | --- | --- | --- |
| Year 9 (`/science-catch-up/`) | 12 | Dialog guided journey | One page, teaching and questions alternate |
| Years 10 and 11 | 48 | Dialog guided journey | One page, teaching and questions alternate |
| Native routes | 3 | Own Learn and Revise modes (respiration and exercise, salt electrolysis) and the photosynthesis pilot | Unchanged flows; controls renamed |
| GCSE revision app | 1 app | "Show a hint", "Help (reveals and explains the answer)", "Need help?", "I don't know – show me" | **Hint**, **Show answer**, "Hint and answer" |

## Issue register

| # | Issue | Where | Fix |
| --- | --- | --- | --- |
| 1 | Questions opened in a dialog, hiding the teaching they depend on | 57 lessons | Questions sit on the page after their teaching. Each shows "Question n of m" |
| 2 | Hints were generic (for example "Look at the evidence") | 57 lessons | 185 question-specific hints, one for each question and extra question |
| 3 | "Start here" text asked questions | 34 lessons | Rewritten as instructions. The question moved into the question card |
| 4 | Several names for the same action ("Check answer", "Need a clue?", "Need help?", "Help", "I don't know") | Lessons and app | **Check**, **Hint**, **Show answer**, **Reteach** |
| 5 | The same diagram drawn two or three times in one lesson | Many lessons | The first copy stays. A repeat becomes a short pointer. Real variations stay |
| 6 | Instruction and question looked alike | Lesson pages | "Start here" (instruction), "Do this first" (guided step), "Question n of m" (question), "Worked example:" (model) |
| 7 | Transfer task used "Independent application", "Check calculation" and "Compare with model" | All lessons with a transfer task | "Try it yourself", **Check**, **Show model answer** |
| 8 | Energy stores had three questions and no teaching | Year 9 | Teaching added before each question |
| 9 | Teaching figures were too small on a 320 px phone | Lesson layout | Less padding on phones, so figure labels stay at least 13.8 px |
| 10 | Transfer Check button stayed visible after the task was finished | All transfer tasks | Hidden once the answer is correct |
| 11 | A transfer diagram was wider than a phone screen | Cell structures | Image fits the screen width |

## Before and after

- Reaching the first question: one tap to open a dialog (before). The first question is now on the page after its teaching.
- Control names per lesson: up to six different names (before). Four, always the same (after).
- Hints: generic (before). Specific to the question (after).

## Tests changed

`check-gcse-b1-routes`, `b2-routes`, `b3-routes`, `b5-routes`, `c1-p1-routes`, `check-gcse-support`, `check-instructional-layout`, `check-practical-table-layout`, `check-site-vocabulary`, `check-gcse-photosynthesis-pilot`, `check-gcse-catchup`, `check-catchup-scaffolds`, `check-visual`, `check-shared-interactions`, `check-learning-navigation` and `check-gcse-resource-navigation`. Shared helpers are in `scripts/senior-lesson-helpers.mjs`.

## Not yet done

- The wording of the rest of the GCSE revision app ("Keep going", "Finish practice", "Stay in Learn", "Start questions", "Try this answer again") has not been audited.
- The A-level and AAQ Human Biology apps still use the old control names (next phase).
- A teacher should read the 185 new hints and the 34 rewritten "Start here" lines. Pupil testing is also needed.
- Accessibility scans (axe) could not be run in the local test setup. They run in CI.
