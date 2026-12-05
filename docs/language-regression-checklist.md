# Language regression checklist

Run this checklist for any new or changed learner-facing content. It applies the [instructional language standard](instructional-language-standard.md).

## Before publishing

**Instructions and controls**
- [ ] Each instruction sentence contains one main action and starts with a familiar verb.
- [ ] Every control named in an instruction exists, with exactly that label.
- [ ] The instruction describes only what the model or diagram actually shows.
- [ ] Only one question is asked at a time. A prediction prompt either has somewhere to respond, or clearly says to think first.
- [ ] Optional material is labelled optional or sits in a closed disclosure.
- [ ] Control names follow the learning and UI standards. **Check** marks a response; it does not open a question.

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
- [ ] The same diagram is not repeated without a reason.

## Tools

- `node scripts/dump-ks3-text.mjs <folder>` saves the visible text of every KS3 Learn page and Revise task, so the text can be read or compared.
- Run the KS3 browser tests: `for s in scripts/check-ks3-*.mjs; do node "$s"; done`.
- For a guided journey, open each question and its first clue in a browser. The KS3 audit ([ks3-language-audit.md](ks3-language-audit.md)) describes how.
