/* Questions for the written GCSE Learn lessons (gcse-learn-text.js).
 * Each lesson has: prior (a check of earlier learning), one question per teaching part (same order as the text parts)
 * and apply (an apply-it question). A question is [prompt, answer, explanation, [wrong, why], [wrong, why], [wrong, why]].
 * Wrong options always have their own feedback. Options are shuffled by the page. */
import { gcseLearnQuestionsB1 } from "./gcse-learn-questions-b1.js";
import { gcseLearnQuestionsB2 } from "./gcse-learn-questions-b2.js";
import { gcseLearnQuestionsB3 } from "./gcse-learn-questions-b3.js";
import { gcseLearnQuestionsB7 } from "./gcse-learn-questions-b7.js";
import { gcseLearnQuestionsC1 } from "./gcse-learn-questions-c1.js";
import { gcseLearnQuestionsC3 } from "./gcse-learn-questions-c3.js";
import { gcseLearnQuestionsC6 } from "./gcse-learn-questions-c6.js";
import { gcseLearnQuestionsC9 } from "./gcse-learn-questions-c9.js";
import { gcseLearnQuestionsP1 } from "./gcse-learn-questions-p1.js";
import { gcseLearnQuestionsP5 } from "./gcse-learn-questions-p5.js";
import { gcseLearnQuestionsP6 } from "./gcse-learn-questions-p6.js";

export const gcseLearnQuestions = {
  ...gcseLearnQuestionsB1,
  ...gcseLearnQuestionsB2,
  ...gcseLearnQuestionsB3,
  ...gcseLearnQuestionsB7,
  ...gcseLearnQuestionsC1,
  ...gcseLearnQuestionsC3,
  ...gcseLearnQuestionsC6,
  ...gcseLearnQuestionsC9,
  ...gcseLearnQuestionsP1,
  ...gcseLearnQuestionsP5,
  ...gcseLearnQuestionsP6
};

export function toStep(entry, extra) {
  const [prompt, answer, reasoning, ...wrong] = entry;
  return {prompt, answer, reasoning, options: wrong.map(([label, feedback]) => ({label, feedback})), ...extra};
}

// makePhoto and photoAfter describe one photograph. A lesson with several photographs passes them as
// "pictures": a list of {after, build} objects, which replaces makePhoto and photoAfter.
export function learnSteps(id, written, bank, makePhoto, photoAfter, pictures = []) {
  const extraPhotos = {};
  pictures.forEach(({after, build}) => { (extraPhotos[after] ||= []).push(build); });
  if (pictures.length) { makePhoto = null; }
  if (bank.parts.length !== written.parts.length) throw new Error("Question parts do not match the lesson text: " + id);
  const steps = [toStep(bank.prior, {label: "Prior learning check", hint: "Think about what you learned earlier in GCSE science or at Key Stage 3. Rule out any answer you know does not fit."})];
  written.parts.forEach(([heading, paragraph], index) => {
    steps.push(toStep(bank.parts[index], {
      teach: [heading, paragraph],
      hint: "Read “" + heading + "” above again. Rule out any answer that does not match what it says.",
      ...(makePhoto && photoAfter === index ? {after: () => { const figure = makePhoto(); figure.style.marginBottom = "1.5rem"; return figure; }} : {}),
      ...(extraPhotos[index] ? {after: () => {
        // One or more photographs follow this part, each in its own figure.
        const holder = document.createElement("div");
        extraPhotos[index].forEach(make => { const figure = make(); figure.style.marginBottom = "1.5rem"; holder.append(figure); });
        return holder;
      }} : {})
    }));
  });
  steps.push(toStep(bank.apply, {label: "Try it yourself", frame: true, hint: "Use the key idea at the top of the lesson. Rule out any answer that does not follow from it."}));
  return steps;
}
