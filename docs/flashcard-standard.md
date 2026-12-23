# Flashcard standard

Status: **agreed by the teacher on 21 December 2026** as the target for every course with flashcards: GCSE Combined Science, A-level Biology and Human Biology. KS3 has no flashcards. This file records decisions. The "Rollout" section says which courses already match it. Where this file and the code differ, this file is the target and the difference is a to-do, not a licence to copy old behaviour.

Related standards: [learning and UI standards](learning-and-ui-standards.md), [course skins](course-skin-standard.md), [instructional language](instructional-language-standard.md) and the [cognitive load brief](cognitive-load-and-overcrowding-brief.md).

## Aim

Flashcards should be the most inviting and least cluttered part of every course. A student opens the review, sees one thing to do, does it, and is told plainly what they achieved.

## What is the same in every course

Courses differ only in their course skin (colours, corners, heading font, the course's own praise wording). Structure, wording and behaviour are shared.

1. **One main action per screen.** The review home has one filled button, "Start today's review (N due)". When nothing is due, the filled button is "Learn new cards". Other ways to practise sit under a closed "More ways to practise" disclosure. Every course's Flashcards page opens on this review home; lists of papers, topics or decks come after it (23 December 2026). In A-level the older address `#spaced` opens the same page.
2. **Two or three numbers at most** on the review home, for example "12 due · 5 secure". They appear once a card has been started: a first visit shows no zeros. No introduction paragraph and no footnote paragraph.
3. **Card screen.** The heading is the same in every course ("Flashcard review"). The progress line is "3 of 12 done". The label is "Recall the key term".
4. **Two ways to answer**, chosen under "More ways to practise" and never shown on the card screen itself. **Type it: I check your answer** is the default. The student types, presses Check (or "I don't know"), and the site marks the answer. **Flip it: tap to see the answer then mark yourself** shows the answer and offers "I knew it" and "Not yet". The choice is remembered per course and applies to the next set.
5. **The same typed-matching rules** in every course: accepted alternatives, a near spelling counted as right with a spelling note, AQA-rejected wordings, and a guard against typing a different real term (for example "maltase" for maltose).
5a. **Hints.** A Hint button shows the first letter of each word ("c_____ s________"). A card answered after a hint is recorded as `hinted`: it counts as known but does not advance the spacing and is never counted as right first time. Cards where several wordings are possible but one is wanted show the starting letters automatically (the `FHINT_AUTO` list).
5b. **"my answer was right too".** After a miss that is not a definite reject, a small secondary button sits below Next. It counts the card as right this time (outcome `claimed`: no spacing advance, never makes a card secure) and sends one anonymous email to support@narajos.com containing only the card, the expected answer and the typed word. Nothing identifies the student. Definite rejects never show the button. "Next" is always the main button; the claim button is the same width but visibly secondary.
5c. **Type the answer after a miss** (agreed by the owner, 22 December 2026). In Type it, after a miss or "I don't know", a box under the expected answer asks the student to type it once before Next moves on. The answer is in view, so this is copying for spelling, not recall: the card is still recorded as a miss and still comes back. Capitals do not matter; a near spelling is not accepted here; any accepted alternative counts (for example GP). There is no way past it (owner: "if ever we design something that requires continue without typing, then we have designed it wrong"). "my answer was right too" removes the box. Flip it and right answers are unchanged.
5d. **Only answers a keyboard can type are typed** (owner, 22 December 2026). A card uses Type it only when its answer, or one accepted alternative, is made of ordinary keyboard characters and the answer is not an equation. Answers with Greek letters, superscripts, arrows, fractions or an equals sign use Flip it, like answers longer than five words. The rule is in the shared review (`keyboardable` in `public/assets/flashcard-runner.js`), so it covers every course and any card added later.
5e. **"Needs more work 💪🏼"** (label wording chosen by the owner, 22 December 2026). A card missed four or more times that is not yet secure shows this label above the clue. No count is shown. After the answer is shown, a "Go back to the lesson" link appears where the course can point to one: the card's Learn page or topic for A-level, the topic for GCSE, the card's own lesson for F170, the topic area's Learn route for F171, and the entry's lesson link in the Science Dictionary (whose My flashcards list also shows the label). The review is saved, so the student can come back to it. The label goes when the card becomes secure.
5f. **My topics** (owner, 22 December 2026: "You can't ask students things they don't know about"). On each course's flashcards page the student ticks the topics they have studied, and "Learn new cards" draws new cards only from ticked topics. Until at least one topic is ticked no new cards are offered and the list is the main thing on the page; a direct link to new cards comes back to it. Cards already started still come back for review whatever is ticked, and a topic the student had already started counts as ticked until they change anything. A-level lists Topics 1 to 8 and the cross-topic sets separately; GCSE lists topics by subject; Human Biology lists the four F170 and five F171 topic areas, with the same names as the unit pages. A list of more than ten topics is folded by heading (GCSE subjects; A-level topics and cross-topic sets), each heading shows how many are ticked, and "Tick all" ticks everything under a heading. Once something is ticked, "Start with these topics" sits at the end of the open list. The choice is kept in the browser. Topic sets opened directly (a single GCSE topic, an F171 section) are not affected. Each topic's own page also has one button, "+ Add this topic to my flashcards", which becomes "✓ In my flashcards", with "Open my flashcards" beside it, and takes the topic out again if pressed. Shared code: `public/assets/flashcard-topics.js`.
5g. **Reminder bar** (owner, 22 December 2026). When flashcards are due for review today, a steady bar at the top of the course home page, each GCSE subject and Human Biology unit page, and each topic page reads "8 flashcards to review today" with "Review now", and leads straight into the review. It shows only when something is due and never on lesson, question or review screens. "×" hides it for the rest of that day in that browser. It does not flash or move, and there are no streaks or missed-day messages. Human Biology counts F170 and F171 cards together. Shared code: `public/assets/flashcard-reminder.js`.
6. **Secure pile.** A card recalled on four separate days is secure (stage 4 or above in the spaced review engine). Secure cards are left out of daily review and checked in their own "Check secure cards" session when due. A miss returns a card to the normal pile.
7. **"Show me this word"** link after a miss or pass, where the word has a Learn page. It opens that Learn page, with a "Back to your flashcards" link that resumes the deck.
8. **Praise on the end screen**, specific and honest: what was done, how many were right first time and how many cards became secure. Use the course's own praise wording. No streaks, timers, lives or leaderboards (decided earlier and still in force).
9. **More cards for students who are breezing.** After a set of at least 10 cards with at least 90% right first time, offer "Learn N new cards" as the main button. If none are left in that topic, offer the next topic. Never extend a session automatically. Count typed matches as stronger evidence than "I knew it".

## Decided against

- **Reverse definitions** (seeing the term and giving the definition) are removed from every course. A student's own wording cannot be checked, so marking would be self-report only. Existing reverse history stays in the browser unused and does no harm.
- **Self-marking as the main evidence.** Typed matches are preferred. "I knew it" remains available because many cards cannot be typed.
- **Confidence ratings, leaderboards, timers, lives and streaks** on the spaced review.

## Rollout

Each step is one pull request. Record the status here when a step merges.

1. This standard (documents only).
2. Remove Reverse definitions from every course.
3. A-level Biology pilot: simplified review home, card screen and end screen; breezing offer.
4. GCSE Combined Science, then Human Biology.

Status on 21 December 2026:

- **A-level Biology: built and live.** Single start button, Type it / Flip it, starting-letter hints, "my answer was right too" with the anonymous email, Secure pile, specific end screen, halfway and end celebration, skin-matched colour, no Reverse definitions. The answer rules (accepted wordings, definite rejects, spelling tiers, automatic hints) are still being filled in card by card by a separate chat: see [flashcard wording instructions](flashcard-wording-instructions.md).
- **GCSE Combined Science: built and live** (21 December 2026). Same review screens as A-level, from the shared `public/assets/flashcard-runner.js`. Cards whose answer is longer than five words use Flip it even in Type it mode. Typed answers use the shared matcher, so a near spelling counts as right with a note. Its accepted-wording lists and definite rejects (`public/gcse/flashcard-rules.js`) are still empty.
- **Human Biology (F170 and F171): built and live** (21 December 2026). As GCSE, with its rules in `public/human-biology/flashcard-rules.js`. For F171, "I knew it" in Flip it stays hidden until something has been typed.
- **Science Dictionary (My flashcards): built and live (approved by the owner and merged on 22 December 2026).** Saved dictionary cards use the same review screens. Each card shows the definition with the term hidden; the student recalls the term. Saved cards and their review history stay in the dictionary's own storage (`narajos-dictionary-cards-v1`); nothing is moved. The old "Review flashcards" mode (see the term, recall the definition, mark yourself) is removed, in line with the removal of Reverse definitions.
- **Not built anywhere yet:** the breezing offer to the next topic, rotating course-specific praise lists, skin-coloured confetti in dark mode, and keyboard, desktop and real-device testing. Each course picks its own second colour matched to its skin; A-level topic pages stay without colour variety for now.

## Open points

- Settled 23 December 2026: Human Biology's F170 and F171 cards share one review home, one topic list and one reminder. The Health and disease pages link to the same review home limited to F171 (`#flashcards/f171`).
- Timed and Quick 2 minutes rounds stay under "More ways to practise". Their place is not decided.
