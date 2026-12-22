# Independent Practice model

Status: pilot on two A-level pages (antimicrobial evidence and co-transport), December 2026. The research behind the model, the sort of the existing pages and the approved pilot wording are kept in the teacher's project documents.

## What Independent Practice is

Work a learner does alone, usually at home, in one sitting of about 30 to 60 minutes, at roughly the level already taught. It is open book in principle, but the page asks for a first attempt without notes. The learner writes in their exercise book in their usual pen, then self-marks in a second colour, for example purple, and corrects underneath without rubbing out. That marking in the book is the teacher's evidence; the site keeps no record beyond the learner's device.

## Page structure

1. **Start panel:** time, what you need, how it works, a Do now line with the title and date to copy, the problem set switch and a quiet print link.
2. **Sections and questions.** Sections are headed "Section 1: …" and questions are labelled Q1, or Q1a and Q1b where a question has parts. Each part asks for one thing. A question stays hidden until the one before has been marked, so an early slip cannot run through the whole page. A link straight to a section, such as `#kidney`, opens that section's first question. Printing shows every question.
3. **Commit, then the mark scheme:** "I've written my answers" opens that question's mark scheme. It does not mark anything. The mark scheme opens with "Switch to a different colour for marking", which goes away when tapped.
4. **One mark point at a time:** "Did you say:", the point, then its Accept, Reject and Ignore lines. The learner chooses I got that or I didn't get that. There is no middle option: a point that is only partly there does not get the mark. A part with more points than marks says how many can count.
5. **Calculations: final answer first.** "Is your answer 452 mm²?" Yes gives full marks and keeps the method points closed. No opens the method marks and error carried forward, with the values a common mistake would give. A point is worth 1 mark unless it sets `worth`, for example 2 for a whole correct method carried forward from an earlier wrong answer.
6. **After the last point** the page says what to write next to each part, for example Q2a: 1/2, and shows a model answer for calculations and longer answers.
7. **End:** the learner's own total and links to Learn for any part that lost a mark or, for full marks, a next practice task and an optional beyond-the-specification video, opened in a new tab and never embedded.

This pilot differs on purpose from the tick-box layout in "Marking points and model answers for written self-review" in the learning and UI standards: points are full sentences and appear one at a time. The owner chose this for the pilot on 12 and 21 December 2026. Other Independent Practice pages keep the tick boxes until he has compared the two with pupils.

## Writing mark points

- Write each point so a learner can decide alone whether their answer contains it.
- No brackets. Say whether alternatives are either-or ("Either is enough"), whether both are needed ("You need both") and whether values are needed.
- Accept means other wording that gets the mark; Reject means wording that does not get the mark; Ignore means irrelevant wording. Tapping each word shows its meaning, with a link to the Dictionary. Allow means the same as accept; Do not accept means the same as reject.
- When a question asks for significant figures or decimal places, that precision is part of the credit.
- Feedback that does not change the mark, such as "a factor has no units", goes in a note after the point.

## Problem sets

A page can have one to ten fixed problem sets. Numbers come from one rule in the page's `marking.js`, so the mark scheme is always worked out from the values the learner sees. Every page opens on set A. The Problem set switch changes it, the choice is remembered on that device, and `?set=B` in the address chooses a set, for example to hand out different sets in a class. Progress is kept separately for each set.

Invented data should vary as real data do. Where a page asks about overlapping standard deviations, choose values for which a statistical test would agree, because overlap alone does not settle significance.

## Files

- `public/assets/independent-practice.js` and `.css`: the shared component.
- `public/alevel/independent-practice/<page>/marking.js`: one page's problem sets and mark scheme.
- `scripts/check-independent-practice.mjs`: checks every problem set's numbers and mark points, then the page in a browser.

Each question is a `<section class="ip-q" id="q1">` inside a section card. The page keeps a plain review in `<details class="answer">`, so it still works without JavaScript (showing problem set A); the check keeps the antimicrobial review in step with `marking.js`.
