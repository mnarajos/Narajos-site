# Language regression checklist

Run this checklist for any new or changed learner-facing content. It applies the [instructional language standard](instructional-language-standard.md).

## Before publishing

**Instructions and controls**
- [ ] Each instruction sentence contains one main action and starts with a familiar verb.
- [ ] Every control named in an instruction exists, with exactly that label.
- [ ] The instruction describes only what the model or diagram actually shows.
- [ ] Only one question is asked at a time. A prediction prompt either has somewhere to respond, or clearly says to think first.
- [ ] Optional material is labelled optional or sits in a closed disclosure.
- [ ] Control names follow the learning and UI standards: **Check**, **Hint**, **Show answer**, **Reteach**. **Check** marks a response; it does not open a question.
- [ ] "Start here" text gives instructions only. Predictions, recall prompts and questions carry their own labels (Predict, Think back, Question n of m).

**Teaching**
- [ ] Every scientific term used in a question, hint, feedback or model answer is taught or explained in the linked Learn content.
- [ ] Each new term is bridged from everyday language when it first appears.
- [ ] Each object or concept has one name throughout the topic, and the representation stays the same (letters, colours, labels).
- [ ] Causal links are stated, not implied.
- [ ] No simplification makes the science wrong, for example "aerobic cell" or "a sealed piston".

**Questions and support**
- [ ] Every question has its own clue or hint. No generic fallback text appears.
- [ ] Clues do not refer to visuals the pupil cannot see at that point.
- [ ] Feedback on each wrong option corrects the idea behind it.
- [ ] Assessment wording follows the course and exam-board conventions.

**Layout (check rendered pages at 390 px and 1280 px)**
- [ ] No horizontal page overflow.
- [ ] The first action on the page is visible quickly on a phone.
- [ ] The question, its visual, the response, the hint and the feedback stay together.
- [ ] The same diagram is not drawn twice on one page. A variation (different values, labels or state) is fine.
- [ ] Teaching and questions alternate. Revise has at least three questions, and none repeats a Learn question.

## Tools

- `node scripts/dump-ks3-text.mjs <folder>` saves the visible text of every KS3 Learn page and Revise task, so the text can be read or compared.
- `node scripts/check-ks3-language.mjs` checks every Year 7 and 8 lesson automatically: question labels and hints, Start here wording, repeated diagrams, Revise questions and their hints, and control names.
- `node scripts/audit-senior-text.mjs` and `node scripts/check-senior-language.mjs` do the same for the Year 9, 10 and 11 lessons. The GCSE audit is in [gcse-language-audit.md](gcse-language-audit.md).
- Run the KS3 browser tests: `for s in scripts/check-ks3-*.mjs; do node "$s"; done`.
- For a guided journey, open each question and its first clue in a browser. The KS3 audit ([ks3-language-audit.md](ks3-language-audit.md)) describes how.
