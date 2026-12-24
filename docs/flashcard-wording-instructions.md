# Flashcard wording instructions

For the chat (or person) that fills in the accepted answers, definite rejects, spelling rules and automatic hints for each flashcard. The review engine and the "my answer was right too" email are built and live for A-level Biology; this file says how to use them. The structure of the review is in the [flashcard standard](flashcard-standard.md). Do not change the engine in a wording pull request.

## What the engine already does

When a student types an answer ("Type it" mode), the shared matcher (`public/assets/flashcard-match.js`) decides one of four things:

1. **Right** (exact, or an accepted alternative).
2. **Right with a spelling note** ("near": a slip that is still clearly the word).
3. **Wrong, but the student may press "my answer was right too".** That sends one anonymous email to support@narajos.com containing the card, the expected answer and the typed word. The card counts as right that time only. Nothing is stored and nothing identifies the student.
4. **Definite reject.** The button is not offered. Used when the typed word is wrong in a way that must never be credited.

Each email from that button is a proposal: read it, decide, then add the wording to the lists below. A wording that keeps appearing in emails belongs in the accepted list.

## Where the data lives

Each course has its own wording file. These are data only: one entry per line, no code. Do not edit the engine files (`public/assets/flashcard-match.js`, `public/assets/flashcard-runner.js`, `public/assets/spaced-review.js`).

| Course | Cards | Answer rules |
|---|---|---|
| A-level Biology | `public/alevel/flashcard-data.js` (`CARDS`, and `BRAIN` for brainstorm rounds) | the same file (`ALTS`, `STRICT`, `TWINS`, `FHINT_AUTO`) |
| GCSE Combined Science | `public/gcse/cards-biology.js`, `cards-chemistry.js`, `cards-physics.js` | `public/gcse/flashcard-rules.js` |
| Human Biology | F170 cards in `public/human-biology/content-f170.js`; F171 cards in `public/human-biology/cards-f171.js` | `public/human-biology/flashcard-rules.js` |

| Name | Shape | Use |
|---|---|---|
| A card's own alternatives | the list after the answer in the card's row | Extra accepted answers for that one card. |
| `ALTS.ok` | `[[answer, [accepted alternatives]], ...]` | Wordings accepted for every card whose answer is that term, for example `["antibody", ["antibodies", "immunoglobulin", "immunoglobulins"]]`. |
| `ALTS.avoid` | `[[answer, [wordings]], ...]` | Accepted this time, with a note telling the student to use the full term when a question asks for the name. |
| `ALTS.reject` | `[[answer, [wordings]], ...]` or `[[answer, [wordings], source], ...]` | Definite rejects. The claim button is hidden. Add the source, for example `"Paper 2 June 2023 Q04.4"`, only when a mark scheme or examiners' report refuses that wording: the student is then told that the exam board does not credit it. Leave the source out for a plain wrong answer, such as "vein" for "artery". |
| `STRICT` | `["glucose", ...]` | Words that must be spelt exactly. A near spelling is a definite reject. |
| `TWINS` | `[["maltose", "maltase"], ...]` | Near-twin terms. Typing the twin is a definite reject, while an unambiguous slip ("moltose") is still accepted. |
| `FHINT_AUTO` | `["clonal selection", ...]` | Answers whose card shows starting letters automatically ("c_____ s________") because several wordings are possible and one is wanted. |
| `FLIP` (GCSE and Human Biology) | `["They repel", ...]` | Answers that always use Flip it, because a student could be right in other words ("Name one…", "Why…", "What happens…"). To let a card be typed again, first give it the accepted alternatives a student would really write, then take its answer out of the list. `check-flashcard-match.mjs` stops a new card of this kind being typed by accident. |
| `TYPED` (GCSE and Human Biology, optional) | `["DNA or RNA", ...]` | Answers that look open to that check but are fair to type, because every right answer a student would write is accepted ("DNA", "RNA" and "DNA or RNA"). Add those wordings first, on the card or in `ALTS.ok`; the check fails without them. |

Rules that apply in every course without any data: a near spelling counts as right with a spelling note (one wrong character in a word of 5 to 7 letters, two in a longer one); answers of four letters or fewer, and any answer containing a digit, must be exact. "a", "an" or "the" at the start is ignored. A letter or Roman numeral standing alone is part of the name, so "H band" is never a slip for "I band".

### Numbers, units and symbols

The matcher reads a number, a unit, or a number with its unit by what it says. Do not list different ways of writing the same thing.

| Already read as the same | Already kept apart |
|---|---|
| 1000, 1,000 and 1 000 | 1000 µm and 1000 m |
| 1000 µm, 1000 um and 1000 micrometres | 7.0 and 70 |
| ×400, x400, 400x and 400 times | 10³ and 103 |
| 78%, 78 and about 78% | 3:1 and 31; 120/80 and 12080 |
| 10³, 10^3 and 1000 | −1, 1 and +1 |
| kg/m³, kg/m3, kg m-3 and kilograms per cubic metre | kg/m³ and kg m³; s⁻¹ and s |
| volt, volts and a volt; ohm, ohms and Ω | OH⁻ and OH |

Still list these if they should be right:

- the symbol for a unit asked for by name ("V" for volt);
- a number in words ("one thousand");
- a fraction for a percentage ("1/4" for 25%);
- a number without its unit ("230" for 230 V).

An answer with a character that keyboards lack, such as kg/m³, is typed only if the card also has a plain alternative, such as "kg/m3".

In every course, typing a different real term from the course (another card's answer) is a definite reject, so "my answer was right too" is not offered. When you add or reword a card, check whether another card's answer would also be right for it, and accept it if so. For example, "myocardium" is a fair answer to "Muscle tissue that forms the wall of the heart". Cards saved from the Science Dictionary are the exception: there, a different term is an ordinary miss.

Never reorder or delete cards in a deck. In GCSE and Human Biology, saved progress refers to a card by its position or ID. Add new cards at the end.

In A-level, saved progress refers to a card by the clue and answer it was first published with. To reword one, change the clue or answer and add its first wording as the fifth item: `["new clue","answer",[],1,{was:["first clue","first answer"]}]`. If the card has no third or fourth item, put `[]` and its present value or `null` there. Copy the first wording exactly and never change it again, even if the card is reworded a second time. `check-alevel-card-ids.mjs` fails if any published card's progress would be lost.

## What to do, per card

Work through the cards in topic order. For each one, decide:

1. **Accepted wordings.** Which other wordings would an examiner credit? Include singular and plural, British and American spellings, standard abbreviations, and genuine synonyms. Examples: clonal selection and clonal division; antibody, antibodies, immunoglobulin, immunoglobulins; oestrogen and estrogen. Put a synonym that applies wherever the term appears in `ALTS.ok`; put one that only makes sense for a single card in that card's own alias list.
2. **Definite rejects.** For each card, name at least one wrong wording that must never be creditable, such as a neighbouring term the student might confuse it with or a vague phrase the mark scheme does not credit. Put it in `ALTS.reject`, with a source only if the exam board refuses that wording. A student must not be able to press "my answer was right too" for these.
3. **Spelling tier.** Follow the exam board rule: most words can be spelt phonetically provided the word could not be mistaken for another technical term. Words that must be exact go in `STRICT` (glucose, glycogen, mitosis, meiosis and similar). Pairs that differ by one or two letters go in `TWINS`.
4. **Automatic starting-letter hint.** If the clue could have several correct answers and only one is wanted, add the answer to `FHINT_AUTO` so the student sees "c_____ d_______". If every sensible wording is already accepted, do not add it.
5. **Clues that give the answer away.** If the clue contains the answer or offers it as a choice (for example "Ultrafiltration or selective reabsorption?"), reword the clue so a student must recall rather than copy.

## Checking AQA wording

Use AQA's own papers, mark schemes and examiners' reports for the terms and phrasing, as for all A-level question wording. Do not invent wordings. Record the source in the pull request ("Standards applied") as the paper and question where you found a wording, and say where you could not find one.

## Pull requests

- Cover a whole subject or unit in one pull request, because each one runs about 20 browser jobs. Say in the description how many cards changed in each topic.
- Merge your own pull request, or leave it for Claude to read first, by the rules in [Working without waiting](flashcard-programme.md#working-without-waiting).
- Do not touch `public/assets/flashcard-match.js`, `public/assets/flashcard-runner.js` or `public/assets/spaced-review.js`.
- `node scripts/check-flashcard-match.mjs` and `node scripts/check-flashcards.mjs` must pass. The first fails if a rule makes a card reject its own answer.
- In the pull request body give, under "Verification", the cards you typed answers into, with what was accepted, what showed a spelling note and what was a definite reject.

## GCSE and Human Biology

The same five decisions apply per card, with AQA GCSE (or Cambridge OCR Level 3 Human Biology) wording in place of A-level wording. Many of their answers are whole definitions; cards whose answer is longer than five words are never typed (they use Flip it), so they need no answer rules.
