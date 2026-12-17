// Hand-built KS3 pages: turn the static "Back to the big question" model answer into the
// same point-by-point self-review the lesson engine uses. Without this script the page
// keeps its "Compare your answer" disclosure.
import { handBuiltBigQuestions } from "./ks3-lessons.js";
import { bigQuestionReview } from "./ks3-big-question-review.js";

const card = document.querySelector("[data-ks3-big-question][data-ks3-big-page]");
const entry = card && handBuiltBigQuestions[card.dataset.ks3BigPage];
const disclosure = card?.querySelector("details");
const model = disclosure?.querySelector("p")?.textContent.trim();
if (entry && disclosure && model) disclosure.replaceWith(bigQuestionReview("page-" + card.dataset.ks3BigPage, entry.points, model));
