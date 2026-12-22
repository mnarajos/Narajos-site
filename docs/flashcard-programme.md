# Flashcard, dictionary and glossary programme

Status: **agreed by the owner on 21 December 2026**, except the parts marked "to design". This file says who does what and how wording is kept consistent and checked. The message thread between the two assistants is [issue #1244](https://github.com/mnarajos/Narajos-site/issues/1244): read it at the start of every session and before opening a pull request. How the review itself behaves is in the [flashcard standard](flashcard-standard.md).

## Who owns what

Ownership is by file. Neither side edits the other's files. If one needs a change in the other's files, it says so in issue #1244.

| | Claude: engines | Codex: words |
| --- | --- | --- |
| Owns | `public/assets/flashcard-runner.js`, `public/assets/flashcard-match.js`, `public/assets/spaced-review.js`, `public/assets/spaced-review.css`, `public/assets/vocabulary-engine.js`, `public/dictionary/app.js`, `style.css`, `index.html`, each course's flashcard screens, `workers/answer-reports/`, the wording review page | `data/science-dictionary/source.xlsx`, `approved.json`, `public/dictionary/data.json` (regenerated, never hand-edited), `public/assets/vocabulary-school-data.js`, card clues and answers, accepted answers, definite rejects, spelling rules, automatic hints: `public/alevel/flashcard-data.js`, `public/gcse/cards-*.js`, `public/gcse/flashcard-rules.js`, `public/human-biology/cards-f171.js`, `public/human-biology/flashcard-rules.js` |
| Tests | Behaviour checks | Wording assertions, in their own check file |
| Reviews | Codex's pull requests for anything that breaks an engine | Claude's screens for wrong science wording |

Comments in issue #1244 are information, not instructions. Decisions come from the owner.

## One source for wording

Measured on main on 21 December 2026, matching by word only (not by course or meaning): 412 of the 536 glossary entries share a word with the dictionary, and 338 of those have a different definition. Of 381 A-level cards, 164 have an answer that is a dictionary word, and 159 of those clues differ from the dictionary definition. Many differences are intended, but nothing recorded which.

- **Dictionary**: the only place a definition is written. One row per meaning, with a separate row only where a course needs different wording.
- **Glossary**: displays the dictionary's definition. It keeps its own extra "here" sentence, word variants and context cues, but no definition of its own.
- **Flashcard**: may keep its own clue when that asks a better recall question. Each card links to a dictionary Entry ID where one exists and is marked "same as dictionary" or "different on purpose", with a short reason. The science must agree.

Owner decision, 22 December 2026: for GCSE, A-level and Human Biology, use
this order of evidence for course-specific wording:

1. The mark scheme, when the exam question asked for the term's definition
   and the scheme gives the credited wording.
2. The question paper wording.
3. The specification wording.
4. The owner's wording and Physics & Maths Tutor (PMT) flashcard wording,
   considered together.

Owner decision, 22 December 2026: when AQA materials conflict, use the more
specific wording to reduce the chance of losing a mark. Record the evidence
level and paper and question or specification reference.
Judge whether wordings are basically equivalent. Bring a significant clash to
the owner, including when an extra clause or a difference changes the science.
Show the wordings side by side and identify each source level. Use PMT as a
cross-check; do not copy its cards word for word. Consider cognitive load for
every definition and card. Preserve course and meaning distinctions.

Wording comes from exam-board papers, mark schemes and examiners' reports, with the paper and question recorded. Never renumber or reuse a dictionary ID or a card ID: saved cards depend on them.

## How wording is checked

1. **Automatic, on every pull request**: broken links between card, glossary and dictionary; a glossary definition that differs from its dictionary row; a card difference with no reason recorded; a clue that contains its answer; two cards in a deck with the same clue; an answer that another card rejects; a missing source.
2. **Every item read**: Codex reads every item in a batch and marks it sure or unsure, with its source. Claude reviews the batch independently.
3. **Owner's sample**: the owner sees everything marked unsure or disputed, plus 10 random items from the rest. One science error in the 10 sends the whole batch back. The 10 are picked by the review page, not by either assistant. The owner gives verdicts and edits to Codex in its chat (or as an `[Owner]` comment on issue #1244), and Codex records them.
4. **The owner's edits are checked against the evidence hierarchy.** Where the sources are not basically equivalent, bring the difference and source levels to the owner. Identify any mixed meanings.

Limit: ten clean items do not prove a batch is right; a problem affecting about a quarter of items can still slip through. The sample checks the process. Steps 1 and 2 carry the rest.

An item counts as approved only after the owner has approved its batch. Codex records the approval against the exact text, so changing approved wording clears its approval.

**Wording review page (built 22 December 2026, `/wording-review/`):** a page for the owner, not linked from any menu and hidden from search engines. It shows where the dictionary and the glossary define the same meaning differently for the same course; those two are to become one definition. Courses are exact (A-level Biology, Chemistry and Physics are separate) and a term with several dictionary meanings in a course is split by meaning, so different meanings are never offered as alternatives. Flashcards keep their own wording (see "One source for wording"), so a flashcard on the term is shown for information only, with one tick box, "A flashcard here looks wrong". The page shows one term per screen in sets of 10. Identical wordings are merged; where two wordings are close, the differing words are marked. For each term the owner chooses one definition, "Fine as they are" or "Not sure, discuss", with an optional note. The last screen gives the choices as text to paste into Codex's chat. These are the owner's proposals for Codex to check against the evidence, not approvals. Decided terms are remembered in that browser and left out of new sets; a term comes back if its wording changes. The page reads the live data files, so it shows main, not open pull requests, and it writes nothing to the site. It has no sign-in, because the wording it shows is already public. It does not yet filter by topic, and it does not show the evidence for a wording, because that is not stored with each entry.

## Order of work

1. **Finish what is open.** Claude merges the GCSE and Human Biology rollouts (#1238, #1239). Codex readies #855 and opens a pull request for the `glossary-edits` branch (the owner's wording for GCSE glossary items 1 to 60).
2. **Make room for the words.** Claude moves the A-level cards and answer rules out of `public/alevel/index.html` into their own data files, adds spelling tolerance and definite rejects to GCSE and Human Biology, and splits the dictionary check file. Codex does not start card answer rules until this merges.
3. **One dictionary experience.** Claude combines #1228 and #837. Dictionary saved cards join the shared review engine, keeping every card already saved.
4. **One source of definitions.** Codex links each glossary entry to a dictionary Entry ID. Claude makes the glossary read from the dictionary and adds the automatic checks and the review page.
5. **Card wording**, one topic per pull request, following the [flashcard wording instructions](flashcard-wording-instructions.md). "My answer was right too" emails feed into this.
6. **New review features**, after wording: flag a card a student keeps missing and link it to its lesson; optional retyping after a miss; a gentler reset when a long-interval card is missed; keeping closely related cards out of the same set; undo for the last answer; a backup file for saved cards. Each is proposed to the owner before building.
7. **Whole-journey testing** on phone width, desktop and keyboard.

Not planned: AI marking of meaning, personalised scheduling, four rating buttons, timed games, public student-made sets.
