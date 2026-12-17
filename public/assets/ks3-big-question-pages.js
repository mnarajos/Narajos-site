// Hand-built KS3 pages: give "Try it yourself" and "Back to the big question" the same
// point-by-point self-review the lesson engine uses. Without this script each keeps its
// plain "Compare your ..." reveal.
import { handBuiltBigQuestions, handBuiltTryIt } from "./ks3-lessons.js";
import { bigQuestionReview, modelAnswerBox, modelPointTicks } from "./ks3-big-question-review.js";

const card = document.querySelector("[data-ks3-big-question][data-ks3-big-page]");
const page = card?.dataset.ks3BigPage;
const entry = page && handBuiltBigQuestions[page];
const disclosure = card?.querySelector("details");
const model = disclosure?.querySelector("p")?.textContent.trim();
if (entry && disclosure && model) disclosure.replaceWith(bigQuestionReview("page-" + page, entry.points, model));

// "Try it yourself" keeps its own answer box and reveal; the points go inside the reveal.
const tryReveal = [...document.querySelectorAll("[data-ks3-transfer] > details")].find(d => /^Compare your/.test(d.querySelector("summary")?.textContent || ""));
if (page && handBuiltTryIt[page] && tryReveal) tryReveal.querySelector("summary").after(modelPointTicks("try-page-" + page, handBuiltTryIt[page]));

// Every "Compare your ..." reveal on the page shows its model in the shared model answer panel.
document.querySelectorAll("details").forEach(reveal => {
  if (!/^Compare your/.test(reveal.querySelector(":scope > summary")?.textContent || "")) return;
  const parts = [...reveal.children].filter(child => !child.matches("summary, fieldset, .model-answer"));
  if (parts.length) reveal.append(modelAnswerBox(...parts));
});
