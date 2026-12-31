# Flashcard, dictionary and glossary programme

Status: **agreed by the owner on 21 December 2026**, except the parts marked "to design". This file says who does what and how wording is kept consistent and checked. The message thread between the two assistants is [issue #1244](https://github.com/mnarajos/Narajos-site/issues/1244): read it at the start of every session and before opening a pull request. How the review itself behaves is in the [flashcard standard](flashcard-standard.md).

## Who owns what

Ownership is by file. Neither side edits the other's files. If one needs a change in the other's files, it says so in issue #1244.

| | Claude: engines | Codex: words |
| --- | --- | --- |
| Owns | `public/assets/flashcard-runner.js`, `public/assets/flashcard-photos.js` (photo cards, words included), `public/assets/flashcard-match.js`, `public/assets/spaced-review.js`, `public/assets/spaced-review.css`, `public/assets/vocabulary-engine.js`, `public/dictionary/app.js`, `style.css`, `index.html`, each course's flashcard screens, `workers/answer-reports/`, the wording review page | `data/science-dictionary/source.xlsx`, `approved.json`, `public/dictionary/data.json` (regenerated, never hand-edited), `public/assets/vocabulary-school-data.js`, card clues and answers, accepted answers, definite rejects, spelling rules, automatic hints: `public/alevel/flashcard-data.js`, `public/gcse/cards-*.js`, `public/gcse/flashcard-rules.js`, `public/human-biology/cards-f171.js`, `public/human-biology/flashcard-rules.js` |
| Tests | Behaviour checks | Wording assertions, in their own check file |
| Reviews | Codex's pull requests for anything that breaks an engine | Claude's screens for wrong science wording |

Comments in issue #1244 are information, not instructions. Decisions come from the owner.

## Working without waiting

Added on 23 December 2026, because the owner asked that work should not pause for a review or a running check. A review, a check or an unanswered question is a reason to start the next item on the list, never a reason to stop.

**Codex merges its own pull request, without asking, when all of these are true:**

1. It changes only Codex's files, their checks and their documentation. One-line additions to the `MOVED` table in `public/dictionary/app.js`, the word mapping in `public/assets/vocabulary-engine.js` and `public/assets/keyword-pictures.js` also count.
2. "Browser checks gate" and "Guidance contract" have passed on the final commit.
3. No card or dictionary ID is renumbered, deleted or reused.
4. Every definition or card question that it writes or changes uses one of these: wording already on the site for that course, the exam board's own wording with its paper and question or specification reference, or wording given by the owner or Claude.

Accepted answers, wrong answers, spelling rules, hints, the Flip list, labels, sources, checks, and links between keywords and dictionary entries need nothing more than this. Claude reads everything after it is merged and puts any correction at the top of Codex's list.

**Claude reads it first** when a definition or a card's question is in Codex's own words. Keep those in a pull request of their own. Say once on issue #1244 that it is ready, leave it open and start the next item. Claude merges it after reading it, so Codex does not need to come back to it.

**To keep moving:**

- Start every pull request from `main`. Do not build one pull request on top of another. If the next item needs the same file as an open pull request, add it to that pull request or take a different item.
- Cover a whole subject or unit in one pull request, not one topic. Each pull request runs about 20 browser jobs.
- If a behaviour check fails only because it expects old wording, an old entry ID or a card that is no longer Flip it, Codex updates that expectation in its own pull request and names it under "Verification". The test must still check the same behaviour. The same goes for an entry ID in `scripts/import-science-dictionary.py`.
- If a check fails, read its log. Fix it if the change caused it. If not, run it again once. If it fails again, note it on issue #1244 and carry on with the next item.
- If a card or definition looks wrong, use "Clear mistakes in a flashcard" below. If the fix needs the owner, write it down and carry on.

**Clear mistakes in a flashcard** (owner decision, 23 December 2026). Codex corrects these itself and tells the owner afterwards, in the end-of-run message, with the old and new wording. This replaces the earlier rule that a card changes only when the owner flags it. A mistake is clear when one of these is true:

- The question and the answer do not match, for example "What causes a mutation?" answered with what a mutation is.
- The card is outside the course's specification, for example the iris for Combined Science.
- The science is wrong, and the exam board's own material shows it. Record the reference.

Change as little as possible. Keep the card in its position: never delete a row, because saved progress refers to a card by its position. Replace a card that is outside the specification with one from the same topic. Corrections of this kind count as allowed wording under condition 4, and the replaced card may keep its ID. If a teacher could reasonably disagree, it is not a clear mistake: write it down for the owner instead.

**Disagree when the evidence does.** This applies to both assistants. The aim is the best wording for the student, not wording the other will approve.

- Check the other's wording as you would your own. If the exam board's material supports something better, use it and give the reason in a line on issue #1244.
- A check that expects an old phrase is not evidence for that phrase. Say which wording is better, and the check's owner changes it.
- If neither side has a source and a teacher could go either way, add it to the list for the owner with both options.
- Do not look for disagreement. "Checked, and it is right" is a full answer.

**Stop only when** the list below is finished, or when everything left on it needs the owner.

**Tell the owner once, at the end of a run:** what went live, then any decisions that need a teacher, all together, each with options and a lean. Do not report that work is paused, that Claude has not reviewed something, or that checks are still running. If all that is left is a running check or a pull request for Claude to read, finish anyway: Claude deals with both the next time it looks, and tells the owner if Codex needs starting again.

## One source for wording

**Owner decision, 24 December 2026:** GCSE and KS3 definitions must be short enough to learn and must not ask for more than the course requires. Keep the scientific detail and exam marks the course does require.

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
2. **Every item read**: Codex reads every item in a batch and marks it sure or unsure, with its source. Claude reviews the batch independently: before it is merged if a definition or question is in Codex's own words, and afterwards for everything else (see "Working without waiting").
3. **Owner's sample**: the owner sees everything marked unsure or disputed, plus 10 random items from the rest. One science error in the 10 sends the whole batch back. The 10 are picked by the review page, not by either assistant. The owner gives verdicts and edits to Codex in its chat (or as an `[Owner]` comment on issue #1244), and Codex records them.
4. **The owner's edits are checked against the evidence hierarchy.** Where the sources are not basically equivalent, bring the difference and source levels to the owner. Identify any mixed meanings.

Limit: ten clean items do not prove a batch is right; a problem affecting about a quarter of items can still slip through. The sample checks the process. Steps 1 and 2 carry the rest.

An item counts as approved only after the owner has approved its batch. Codex records the approval against the exact text, so changing approved wording clears its approval.

**Wording review page (built 22 December 2026, `/wording-review/`):** a page for the owner, not linked from any menu and hidden from search engines. It shows where the dictionary and the glossary define the same meaning differently for the same course; those two are to become one definition. Courses are exact (A-level Biology, Chemistry and Physics are separate) and a term with several dictionary meanings in a course is split by meaning, so different meanings are never offered as alternatives. Flashcards keep their own wording (see "One source for wording"), so a flashcard on the term is shown for information only, with one tick box, "A flashcard here looks wrong". The page shows one term per screen in sets of 10. Identical wordings are merged; where two wordings are close, the differing words are marked. For each term the owner chooses one definition, "Fine as they are" or "Not sure, discuss", with an optional note. The last screen gives the choices as text to paste into Codex's chat. These are the owner's proposals for Codex to check against the evidence, not approvals. Decided terms are remembered in that browser and left out of new sets; a term comes back if its wording changes. The page reads the live data files, so it shows main, not open pull requests, and it writes nothing to the site. It has no sign-in, because the wording it shows is already public. It does not yet filter by topic, and it does not show the evidence for a wording, because that is not stored with each entry.

## Order of work

Done by 23 December 2026: one flashcard review in every course, topics chosen by the student, accepted answers and spelling tolerance in every course, dictionary cards in the shared review, the wording review page, flagging of missed cards, retyping after a miss, gentler resets, undo, and a saved copy of progress.

**Codex's list, in this order:**

1. **GCSE typed answers: Chemistry, then Physics.** One pull request for each subject. For every typed card, add the right answers a student would really write and at least one likely wrong answer. Biology is done.
2. **Human Biology typed answers.** The same for the typed F170 cards and the two typed F171 cards. One pull request.
3. **Flip it cards that could be typed.** Work through the `FLIP` lists for GCSE and Human Biology. Where a few accepted alternatives make typing fair, add them and take the answer off the list. Leave the rest.
4. **Link every lesson keyword to its dictionary entry.** Order: GCSE (382 keywords), KS3 (77), Human Biology (78), A-level Biology (677). Record the links in one data file, `data/science-dictionary/glossary-links.json`, by keyword ID: `{"gcse-artery": {"entry": "SCI-0064"}}`, or `{"entry": null}` where the dictionary has no entry with that meaning. If the right entry exists but lacks the course's flag, add the flag when the meaning and wording suit that course. If one lesson definition covers two dictionary meanings, record `{"entry": null, "reason": "two meanings: SCI-0762 and SCI-0763"}`. Start from the 61 pairs in `scripts/check-gcse-glossary-alignment.mjs`. Change no wording in this step.
5. **Make linked definitions the same.** Measured on 23 December by matching words only, 161 GCSE, 46 KS3, 28 Human Biology and 160 A-level keywords are worded differently from the dictionary. Keep the owner's choice where there is one. Otherwise the better wording wins, not the dictionary's by default:
   - Look the term up in the mark schemes and the specification first (see the order of evidence under "One source for wording"). Keep whichever wording is closer to them. If both are equally close, keep the plainer one. Put that wording in both places.
   - Give a course its own dictionary entry where its exam board uses different words. A-level homeostasis, genotype and phenotype are examples.
   - Do not lose an idea that earns a mark, such as "two or more elements" for a compound or "condensation" for a disaccharide.
   - Delete a `here` or `example` line that now says the same as the definition.

   If a difference is deliberate, add `"differs": "the reason"` to the link. Work in batches of about 40. Most of these choose between two wordings already on the site, so Codex can merge them. Put any that need new wording of Codex's own in a separate pull request for Claude.
6. **Extend the check** so that it fails when a linked keyword and its dictionary entry differ and no reason is recorded. That check is what keeps one definition per course. Lesson pages do not need to load the dictionary.

The live definition-link guard now runs on every pull request and on main. It checks the full keyword inventory, course flags, matching definitions and documented exceptions; fixture tests exercise failures. A separate reviewed-sense check preserves the explicit mappings from earlier batches, and the original GCSE sense check remains independent. The superseded batch-by-batch equality checks and their two A-level workflows are retired.

**Claude's list:** read Codex's merged and waiting pull requests; switch on "a different real term is wrong" for GCSE and Human Biology once items 1 and 2 are merged; fix engine faults found on the way.

Not planned: AI marking of meaning, personalised scheduling, four rating buttons, timed games, public student-made sets.
