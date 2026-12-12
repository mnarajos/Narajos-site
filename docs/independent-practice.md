# Independent Practice model

Status: pilot on two A-level pages (antimicrobial evidence and co-transport), December 2026. The research behind the model, the sort of the existing pages and the approved pilot wording are kept in the teacher's project documents.

## What Independent Practice is

Work a learner does alone, usually at home, in one sitting of about 30 to 60 minutes, at roughly the level already taught. It is open book in principle, but the page asks for a first attempt without notes. The learner writes in their exercise book in their usual pen, then self-marks in a second colour, for example purple, and corrects underneath without rubbing out. That marking in the book is the teacher's evidence; the site keeps no record beyond the learner's device.

## Page structure

1. **Start panel:** time, what you need, how it works as a numbered list, and a Do now line with the date and title to copy, including the problem set letter.
2. **Blocks** of two to five questions. A block's questions stay hidden until the block before has been marked, so an early slip cannot run through the whole page. Printing shows every block.
3. **Commit, then the mark scheme:** "I've written my answers" opens the block's mark scheme. It does not mark anything.
4. **One mark point at a time:** "Did you say:" (or "Did you:"), the point, then its Accept, Reject and Ignore lines. The learner chooses I got that or I didn't get that, and the next point appears. There is no middle option: a point that is only partly there does not get the mark, and the point's wording already says what is needed. A question with more points than marks opens with "Worth n marks. There are m points; you can count up to n." After the last point the page says what to write next to the question, for example 2/3.
5. **End:** links to the Learn step for every point not included, or, if everything was included, a next practice task and an optional beyond-the-specification video, opened in a new tab and never embedded.

## Writing mark points

- Write each point so a learner can decide alone whether their answer contains it.
- No brackets. Say whether alternatives are either-or ("Either is enough"), whether both are needed ("You need both") and whether values are needed.
- Accept means other wording that gets the mark; Reject means wording that does not get the mark; Ignore means irrelevant wording. Tapping each word shows its meaning, with a link to the Dictionary. Allow means the same as accept; Do not accept means the same as reject.
- When a question asks for significant figures or decimal places, that precision is part of the credit.
- Feedback that does not change the mark, such as "a factor has no units", goes in a note after the point.

## Problem sets

A page can have one to ten fixed problem sets. Numbers come from one rule in the page's `marking.js`, so the mark scheme is always worked out from the values the learner sees. The page chooses a set on the first visit and remembers it; `?set=B` in the address chooses a set, for example to hand out different sets in a class. Progress is kept separately for each set.

## Files

- `public/assets/independent-practice.js` and `.css`: the shared component.
- `public/alevel/independent-practice/<page>/marking.js`: one page's problem sets and mark scheme.
- `scripts/check-independent-practice.mjs`: checks every problem set's numbers and mark points, then the page in a browser.

The page's own HTML keeps its questions and its original review folds, so it still works without JavaScript (showing problem set A).
