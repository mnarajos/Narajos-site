import { appendTransfer } from "./school-catchup-transfer.js";
import { readCatchup, saveCatchup } from "./school-catchup-progress.js";
import { removeRepeatedFigures } from "./figure-dedupe.js";
import { seniorHints } from "./school-catchup-senior-hints.js";

// One-page layout for the Year 9, 10 and 11 lessons. Teaching and questions
// alternate on the same page, and each question is labelled, so a pupil can
// tell instruction from question. Every question has the same four controls
// as the KS3 lessons: Check, Hint, Show answer and Reteach.

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

// A paragraph in which text between ** marks is a key point: bold and underlined,
// as in a textbook (docs/learning-and-ui-standards.md, "Key idea and key points").
export function keyedParagraph(text) {
  const paragraph = document.createElement("p");
  text.split("**").forEach((part, index) => {
    if (!part) return;
    if (index % 2) paragraph.append(element("strong", part, "key-point"));
    else paragraph.append(part);
  });
  return paragraph;
}

// Teaching text may hold several paragraphs (separated by a blank line). A line that starts "EQ: " is an equation or
// calculation line and is laid out on its own, so a minus sign is never mistaken for a dash in a sentence.
function appendRich(parent, text) {
  String(text).split(/\n\n+/).forEach(chunk => {
    const lines = chunk.split("\n");
    if (lines.every(line => line.startsWith("EQ: "))) {
      const block = element("p", "", "school-equation");
      lines.forEach(line => block.append(element("span", line.slice(4))));
      parent.append(block);
    } else parent.append(keyedParagraph(chunk));
  });
}

function labelled(label, text, className) {
  const node = element("p", "", className);
  node.append(element("strong", label + ": "), text);
  return node;
}

function workedExample(worked) {
  const section = element("section", "", "school-worked-example");
  section.append(element("h3", "Worked example: " + worked.title));
  if (worked.visual && !worked.lineVisuals) section.append(worked.visual());
  const list = element("ol", "", worked.lineVisuals ? "school-worked-line-visuals" : "");
  if (worked.lineVisuals) list.setAttribute("role", "list");
  worked.lines.forEach((line, index) => {
    const item = element("li");
    if (worked.lineVisuals?.[index]) item.append(worked.lineVisuals[index]());
    item.append(worked.lineVisuals ? element("p", line) : document.createTextNode(line));
    list.append(item);
  });
  section.append(list);
  return section;
}

// The same fallback wording used by the other courses' checks.
const wrongFallback = "Look again at the teaching above and try again. Hint can help.";

function questionCard(step, hintText, number, label, lessonId, teachHeadingId) {
  const card = element("article", "", "practice-card");
  card.dataset.catchupCheck = "";
  card.append(element("p", step.label || label, "ks3-question-label"));
  const heading = element("h3", step.prompt);
  heading.id = "catchup-q" + number;
  card.setAttribute("aria-labelledby", heading.id);
  if (step.image || step.reference) {
    const support = element("section", "", "school-question-evidence");
    if (step.reference?.label) support.append(element("h4", step.reference.label));
    if (step.image) {
      const img = element("img", "", "school-question-diagram");
      [img.src, img.alt] = step.image;
      support.append(img);
    } else support.append(step.reference.render());
    card.append(support);
  }
  card.append(heading);

  const options = step.options.map(option => ({label: option.label, feedback: option.feedback, correct: false}));
  options.splice((number * 2 + 1) % (options.length + 1), 0, {label: step.answer, feedback: step.reasoning, correct: true});
  const choices = element("ul", "", "ks3-choices");
  choices.setAttribute("role", "radiogroup");
  choices.setAttribute("aria-labelledby", heading.id);
  options.forEach((option, index) => {
    const item = element("li");
    item.setAttribute("role", "none");
    const choice = element("button", option.label);
    choice.type = "button";
    choice.dataset.feedback = option.correct ? option.feedback
      : "Not quite. " + (option.feedback && option.feedback.trim() !== step.reasoning.trim() ? option.feedback.replace(/^Incorrect[.!]\s*/i, "") : wrongFallback);
    if (option.correct) choice.dataset.correct = "";
    choice.setAttribute("role", "radio");
    choice.setAttribute("aria-checked", "false");
    choice.tabIndex = index === 0 ? 0 : -1;
    item.append(choice);
    choices.append(item);
  });
  const check = element("button", "Check", "ks3-check-button");
  check.type = "button";
  const feedback = element("p", "", "ks3-feedback");
  feedback.setAttribute("role", "status");
  card.append(choices, check, feedback);

  const hint = element("details");
  hint.append(element("summary", "Hint"), element("p", hintText));
  const answerBox = element("details");
  answerBox.hidden = true;
  answerBox.append(element("summary", "Show answer"), element("p", step.answer.replace(/[.]\s*$/, "") + ". " + step.reasoning));
  const status = element("span", "", "school-visually-hidden");
  status.setAttribute("role", "status");
  hint.append(answerBox, status);
  let opened = false;
  // Show answer appears a few seconds after the hint is opened, so a pupil
  // reads the hint and tries again first.
  hint.addEventListener("toggle", () => {
    if (!hint.open || opened) return;
    opened = true;
    setTimeout(() => { answerBox.hidden = false; status.textContent = "Show answer is available."; }, 10000);
  });
  const help = element("div", "", "catchup-help");
  help.append(hint);
  const reteach = element("a", "Reteach");
  reteach.href = "#" + teachHeadingId;
  reteach.setAttribute("aria-label", "Reteach: go back to the teaching for this question");
  help.append(reteach);
  card.append(help);
  return card;
}

export function mountInlineJourney(host, model, lesson) {
  if (!host || !model || !lesson?.steps?.length || host.dataset.journeyMounted) return;
  host.dataset.journeyMounted = "true";
  const {id, year, steps, retry, code} = lesson;
  // Phase: Years 9, 10 and 11 (GCSE) read first and answer second. Younger pupils keep every question open beside its teaching.
  const readingFirst = Number(year) >= 9;
  if (readingFirst) host.classList.add("school-reading-first");
  const progressKey = year + "." + id;
  const state = readCatchup(progressKey);
  const hints = seniorHints[id] || {};
  const insertBefore = model.querySelector(".school-higher-tier");
  const add = node => insertBefore ? insertBefore.before(node) : model.append(node);
  const notesHeading = model.querySelector("h2") || model.firstElementChild;
  notesHeading.id ||= "lesson-notes-" + id;
  let lastTeachId = notesHeading.id;
  const cards = [];

  steps.forEach((step, index) => {
    if (step.teach) {
      const teaching = element("section", "", "school-step-notes");
      const title = element("h3", step.teach[0]);
      title.id = `teach-${id}-${index + 1}`;
      lastTeachId = title.id;
      teaching.append(title);
      if (step.visual) teaching.append(step.visual());
      appendRich(teaching, step.teach[1]);
      if (step.after) teaching.append(step.after());
      add(teaching);
    }
    if (step.worked) add(workedExample(step.worked));
    // A "Do this first" prompt belongs to its own question, so inside a frame it moves into that question's card.
    const guide = step.guide ? labelled("Do this first", step.guide, "school-guided-prompt") : null;
    if (guide && !(step.frame && cards.length)) add(guide);
    const hintText = hints.steps?.[index] || step.clue || step.hint;
    const card = questionCard(step, hintText, index + 1, "Question", id, lastTeachId);
    // A question with no teaching before it joins the question before it, in one frame that shows one question at a time.
    const before = step.frame && cards.at(-1);
    if (before) {
      let frame = before.parentElement.classList.contains("school-question-frame") ? before.parentElement : null;
      if (!frame) {
        frame = element("section", "", "school-question-frame");
        frame.setAttribute("aria-label", "Questions");
        before.before(frame);
        frame.append(before);
      }
      card.hidden = true;
      if (guide) card.querySelector(".ks3-question-label")?.after(guide);
      frame.append(card);
    } else add(card);
    cards.push(card);
  });

  if (retry) {
    const extra = element("details", "", "school-lesson-extras");
    extra.append(element("summary", "Try a different question (optional)"));
    extra.append(questionCard(retry, hints.retry || retry.clue || retry.hint, steps.length + 1, "Extra question", id, lastTeachId));
    add(extra);
  }

  // A figure repeated in the notes and the worked example is shown once.
  removeRepeatedFigures(model);

  const sessionKey = "narajos.catchup.inline." + progressKey;
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(sessionKey) || "{}"); } catch (_) { /* answers still work in memory */ }
  const persist = () => {
    // Progress only moves forward: reopening a finished lesson keeps it finished.
    const solved = cards.filter(card => card.dataset.solved === "true").length;
    const done = Boolean(state.done) || solved === cards.length;
    const step = done ? steps.length - 1 : Math.max(Number(state.step) || 0, solved);
    Object.assign(state, {step: Math.min(step, steps.length - 1), done});
    saveCatchup(progressKey, state);
  };
  for (const card of document.querySelectorAll("[data-catchup-check]")) {
    const heading = card.querySelector("h3");
    const choices = [...card.querySelectorAll("button[data-feedback]")];
    const feedback = card.querySelector(".ks3-feedback");
    const entry = saved[heading.id];
    if (entry?.prompt === heading.textContent) {
      const selected = choices.findIndex(choice => choice.textContent === entry.answer);
      if (selected >= 0) {
        choices.forEach((choice, i) => { choice.setAttribute("aria-checked", String(i === selected)); choice.tabIndex = i === selected ? 0 : -1; });
        feedback.textContent = entry.feedback || "";
        if (entry.solved) card.dataset.solved = "true";
      }
    }
    card.addEventListener("ks3-check-change", () => {
      const choice = choices.find(button => button.getAttribute("aria-checked") === "true");
      const solved = Boolean(choice?.hasAttribute("data-correct") && feedback.textContent && !/^Choose an answer/.test(feedback.textContent));
      if (solved) card.dataset.solved = "true";
      saved[heading.id] = {prompt: heading.textContent, answer: choice?.textContent || "", feedback: feedback.textContent, solved: card.dataset.solved === "true"};
      try { sessionStorage.setItem(sessionKey, JSON.stringify(saved)); } catch (_) { /* keep working without storage */ }
      persist();
    });
  }

  // Reading comes first. A question that follows a passage (or the opening check of earlier learning) waits behind one button,
  // so the page reads as text first. A step with a figure, a worked example or a guide keeps its question open: the learner is
  // studying the picture or the method, and the question often refers to it. Answered questions stay open.
  steps.forEach((step, index) => {
    const card = cards[index];
    if (!readingFirst) return;
    const wantsReading = step.teach || step.label === "Prior learning check";
    const keepsOpen = step.visual || step.after || step.worked || step.guide || step.image || step.reference || step.frame;
    if (!card || !wantsReading || card.parentElement.classList.contains("school-question-frame")) return;
    const answered = card.dataset.solved === "true" || Boolean(saved[card.querySelector("h3").id]?.answer);
    if (step.label === "Prior learning check") {
      // A disclosure, closed until the learner chooses to start; open again if it was already answered.
      const prior = element("details", "", "school-prior-check");
      prior.open = answered;
      prior.append(element("summary", "Prior learning check"));
      card.before(prior);
      prior.append(card);
      card.querySelector(".ks3-question-label").classList.add("school-visually-hidden");
      return;
    }
    if (keepsOpen || answered) return;
    const row = element("p", "", "school-open-question");
    const open = element("button", "Answer this question", "school-primary");
    open.type = "button";
    open.addEventListener("click", () => {
      card.hidden = false;
      row.remove();
      const heading = card.querySelector("h3");
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
      card.scrollIntoView({block: "nearest"});
    });
    row.append(open);
    card.hidden = true;
    card.before(row);
  });

  for (const frame of document.querySelectorAll(".school-question-frame")) {
    const group = [...frame.children].filter(child => child.matches("[data-catchup-check]"));
    group.forEach((card, position) => {
      const label = card.querySelector(".ks3-question-label");
      label.textContent = (position === group.length - 1 && /^Try it yourself/.test(label.textContent) ? "Try it yourself" : "Question") + " " + (position + 1) + " of " + group.length;
      const show = target => {
        group.forEach(other => { other.hidden = other !== target; });
        target.querySelector("h3").tabIndex = -1;
        target.querySelector("h3").focus();
      };
      const nav = element("div", "", "school-journey-actions school-frame-actions");
      if (position > 0) {
        const back = element("button", "Back", "school-secondary");
        back.type = "button";
        back.addEventListener("click", () => show(group[position - 1]));
        nav.append(back);
      }
      if (position < group.length - 1) {
        const next = element("button", "Continue", "school-primary");
        next.type = "button";
        next.hidden = card.dataset.solved !== "true";
        next.addEventListener("click", () => show(group[position + 1]));
        card.addEventListener("ks3-check-change", () => { next.hidden = card.dataset.solved !== "true"; });
        nav.append(next);
      }
      if (nav.children.length) card.querySelector(".ks3-feedback").after(nav);
    });
  }

  const practice = element("section", "", "school-transfer");
  const transfer = appendTransfer(practice, id, state, () => saveCatchup(progressKey, state), () =>
    id === "quadrat-evidence" ? steps.at(-1).reference?.render() : model.querySelector("figure")?.cloneNode(true));
  if (transfer) add(practice);
  const next = element("section", "", "school-completion");
  next.append(element("h3", "What next?"));
  const destinations = lesson.completion
    ? (Array.isArray(lesson.completion) ? lesson.completion : [lesson.completion])
    : code ? [{label: "Revise " + code, href: "/gcse/#topic-" + code.toLowerCase()}] : [];
  if (id === "enzymes") destinations.push({label: "Try a guided enzyme investigation", href: "/teaching/enzyme-investigations/gcse/"});
  const actions = element("div", "", "school-journey-actions");
  destinations.forEach((destination, index) => {
    const style = index === 0 && !transfer ? "school-primary" : "school-secondary";
    if (destination.action) {
      const control = element("button", destination.label, style);
      control.type = "button";
      control.addEventListener("click", destination.action);
      actions.append(control);
    } else {
      const anchor = element("a", destination.label, style);
      anchor.href = destination.href;
      actions.append(anchor);
    }
  });
  next.append(actions);
  add(next);
}
