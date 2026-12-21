# Flashcard wording instructions

For the chat (or person) that fills in the accepted answers, definite rejects, spelling rules and automatic hints for each flashcard. The review engine and the "my answer was right too" email are built and live for A-level Biology; this file says how to use them. The structure of the review is in the [flashcard standard](flashcard-standard.md). Do not change the engine in a wording pull request.

## What the engine already does

When a student types an answer ("Type it" mode), `fmatch` in `public/alevel/index.html` decides one of four things:

1. **Right** (exact, or an accepted alternative).
2. **Right with a spelling note** ("near": a slip that is still clearly the word).
3. **Wrong, but the student may press "my answer was right too".** That sends one anonymous email to support@narajos.com containing the card, the expected answer and the typed word. The card counts as right that time only. Nothing is stored and nothing identifies the student.
4. **Definite reject.** The button is not offered. Used when the typed word is wrong in a way that must never be credited.

Each email from that button is a proposal: read it, decide, then add the wording to the lists below. A wording that keeps appearing in emails belongs in the accepted list.

## Where the data lives

All in `public/alevel/index.html`:

| Name | Shape | Use |
|---|---|---|
| `CARDS` | `{deck: [[clue, answer, [aliases], note], ...]}` | The cards. The third item lists extra accepted answers for that one card. The fourth is a note shown under the answer. |
| `ALTS.ok` | `[[answer, [accepted alternatives]], ...]` | Wordings accepted for every card whose answer is that term, for example `["antibody", ["antibodies", "immunoglobulin", "immunoglobulins"]]`. |
| `ALTS.avoid` | `[[answer, [wordings]], ...]` | Accepted this time, with a note telling the student to use the full term when a question asks for the name. |
| `ALTS.reject` | `[[answer, [wordings]], ...]` | Definite rejects: wordings the exam board does not credit. Shows "Not accepted: AQA does not credit ...". The claim button is hidden. |
| `STRICT` | `["glucose", ...]` | Words that must be spelt exactly. A near spelling is a definite reject. |
| `TWINS` | `[["maltose", "maltase"], ...]` | Near-twin terms. Typing the twin is a definite reject, while an unambiguous slip ("moltose") is still accepted. |
| `FHINT_AUTO` | `["clonal selection", ...]` | Answers whose card shows starting letters automatically ("c_____ s________") because several wordings are possible and one is wanted. Currently empty. |

## What to do, per card

Work through the cards in topic order. For each one, decide:

1. **Accepted wordings.** Which other wordings would an examiner credit? Include singular and plural, British and American spellings, standard abbreviations, and genuine synonyms. Examples: clonal selection and clonal division; antibody, antibodies, immunoglobulin, immunoglobulins; oestrogen and estrogen. Put a synonym that applies wherever the term appears in `ALTS.ok`; put one that only makes sense for a single card in that card's own alias list.
2. **Definite rejects.** For each card, name at least one wrong wording that must never be creditable, such as a neighbouring term the student might confuse it with or a vague phrase the mark scheme does not credit. Put it in `ALTS.reject`. A student must not be able to press "my answer was right too" for these.
3. **Spelling tier.** Follow the exam board rule: most words can be spelt phonetically provided the word could not be mistaken for another technical term. Words that must be exact go in `STRICT` (glucose, glycogen, mitosis, meiosis and similar). Pairs that differ by one or two letters go in `TWINS`.
4. **Automatic starting-letter hint.** If the clue could have several correct answers and only one is wanted, add the answer to `FHINT_AUTO` so the student sees "c_____ d_______". If every sensible wording is already accepted, do not add it.
5. **Clues that give the answer away.** If the clue contains the answer or offers it as a choice (for example "Ultrafiltration or selective reabsorption?"), reword the clue so a student must recall rather than copy.

## Checking AQA wording

Use AQA's own papers, mark schemes and examiners' reports for the terms and phrasing, as for all A-level question wording. Do not invent wordings. Record the source in the pull request ("Standards applied") as the paper and question where you found a wording, and say where you could not find one.

## Pull requests

- Keep each pull request to one topic's cards so the sample for review is small.
- Do not touch `public/assets/spaced-review.js` or `public/alevel/spaced-review-app.js`.
- The flashcard check (`node scripts/check-flashcards.mjs`) must pass. Add a check line for any new definite reject you add, so it cannot be removed unnoticed.
- In the pull request body give, under "Verification", the cards you typed answers into, with what was accepted, what showed a spelling note and what was a definite reject.

## What the same rules mean for GCSE and Human Biology

GCSE Combined Science and Human Biology use the same engine once their rollout pull requests merge. Their answer rules live beside their own cards (`public/gcse/cards-*.js` for GCSE; the Human Biology cards in `public/human-biology/`). Use the same five decisions per card, with AQA GCSE (or Cambridge OCR Level 3 Human Biology) wording in place of A-level wording.
