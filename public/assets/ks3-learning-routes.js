import "./option-order.js";
import { createHintHelp } from "./school-catchup-revise-support.js";
import { photo } from "./catchup-photos.js";
import { challengeFor, hasChallenge } from "./ks3-challenges.js";

// A photograph that a question is about. Its credit starts closed, because the title of a photograph can give the answer.
function questionPhoto(id) {
  const figure = photo(id, "", "");
  const credit = figure.querySelector("figcaption small");
  const details = document.createElement("details"), summary = document.createElement("summary");
  summary.textContent = "Photo credit";
  details.className = "ks3-question-credit";
  details.append(summary, credit);
  figure.querySelector("figcaption").replaceChildren(details);
  figure.classList.add("ks3-question-photo");
  return figure;
}

const readNumber = value => /^-?(\d+\.?\d*|\.\d+)$/.test(String(value ?? "").replace(/[\s,]/g, "")) ? Number(String(value).replace(/[\s,]/g, "")) : NaN;

// A calculation or count: type a number. The unit is given beside the box.
function numberTask(q, state, box, changed) {
  const label = document.createElement("label"), row = document.createElement("span"), input = document.createElement("input");
  label.textContent = "Type your answer";
  row.className = "ks3-number-row";
  Object.assign(input, {type: "text", inputMode: "decimal", autocomplete: "off", value: state.selected || "", disabled: !!state.correct});
  input.addEventListener("input", () => { state.selected = input.value; changed(); });
  row.append(input, document.createTextNode(q.unit || ""));
  label.append(row); box.append(label);
}

// A sequence: tap the steps in order. Tap a step in the list to take it out again.
function orderTask(q, state, box, changed) {
  state.order ||= [];
  const list = document.createElement("ol"), bank = document.createElement("div"), note = document.createElement("p");
  note.textContent = "Tap the steps in order.";
  list.className = "ks3-order-list"; bank.className = "ks3-order-bank";
  const step = (item, act, name) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = q.items[item]; b.disabled = !!state.correct;
    if (name) b.setAttribute("aria-label", name + ": " + q.items[item]);
    b.addEventListener("click", () => { act(); changed(); draw(); (bank.querySelector("button") || list.querySelector("li:last-child button"))?.focus({preventScroll: true}); });
    return b;
  };
  function draw() {
    list.replaceChildren(...state.order.map((item, place) => { const li = document.createElement("li"); li.append(step(item, () => state.order.splice(place, 1), "Take out")); return li; }));
    bank.replaceChildren(...q.shuffle.filter(item => !state.order.includes(item)).map(item => step(item, () => state.order.push(item))));
    list.hidden = !state.order.length;
  }
  draw(); box.append(note, list, bank);
}

// Each entry corresponds to the authored, scaffolded question at that index.
// Revise hints come from each question's own clue (see school-catchup-ks3.js).

// Keep the original guided Learn where an older lesson already has a staged journey.
export function mountKS3LearningRoutes(model, lesson, steps, followUp, mountOriginalLearn) {
  model.id ||= "catchup-evidence";
  const root = model.parentElement;
  const siblings = [...root.children];
  const extras = mountOriginalLearn
    ? siblings.slice(siblings.indexOf(model) + 1)
    : siblings.filter(child => child !== model);
  const params = new URLSearchParams(location.search);
  let route = ["learn", "revise", "challenge"].includes(params.get("route")) ? params.get("route") : "learn";
  const parseTask = value => /^[1-9]\d*$/.test(value || "") && Number(value) <= steps.length ? Number(value) : 1;
  let task = parseTask(params.get("task"));
  const parseReturnTask = value => /^[1-9]\d*$/.test(value || "") && Number(value) <= steps.length ? Number(value) : null;
  let returnTask = parseReturnTask(params.get("returnTask"));
  const writing = document.querySelector("[data-ks3-transfer]");
  const writingHome = writing && document.createComment("ks3-writing");
  if (writing) writing.before(writingHome);
  function supportBox(){const support=el("aside","","support-callout");support.setAttribute("aria-labelledby","ks3-support-development-heading");support.append(el("h3","Support the development of these resources"),el("p","These science resources cost money to produce but are free to use. If you’re an educator or supporting someone’s learning and you have found them useful, you are welcome to make an optional contribution towards their development and maintenance. Contributions are neither requested nor accepted from students."));const supportLink=el("a","Support on Ko-fi","school-secondary");supportLink.href="/support/";support.append(supportLink);return support;}
  const key = "narajos.ks3.routes." + lesson.id;
  let states = {}, storageAvailable = true;
  try { states = JSON.parse(sessionStorage.getItem(key) || "{}"); } catch (_) { storageAvailable = false; }
  if (!states || typeof states !== "object" || Array.isArray(states)) states = {};
  let disposeSupport = () => {};
  let challengeNode = null;
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const button = (text, fn, cls = "school-secondary") => { const b = el("button", text, cls); b.type = "button"; b.addEventListener("click", fn); return b; };
  const shell = el("section");
  const nav = el("nav", "", "school-journey-actions learning-routes"); nav.setAttribute("aria-label", "Learning routes");
  const storage = el("p", "", "school-storage-note"); storage.setAttribute("role", "status");
  const content = el("div");
  model.before(shell);
  shell.append(nav, storage, content);
  const original = mountOriginalLearn ? el("div") : null;
  if (original) {
    model.before(original);
    original.append(model, ...extras);
    mountOriginalLearn();
  }
  const returnAfterTeaching = button("Return to question", () => render(true));
  const continueAfterTeaching = button("Continue to Revise", () => navigate("revise", returnTask || 1), "school-primary");
  const teachingActions = el("div", "", "school-journey-actions");
  teachingActions.append(returnAfterTeaching, continueAfterTeaching);
  (original || model).after(teachingActions);
  const morePractice = el("details", "", "school-lesson-extras");
  if (!original) populatePractice();
  function populatePractice() {
    // Keep the authored worked examples with the original teaching for Learn and Reteach.
    for (const step of steps) {
      if (!step.worked) continue;
      const worked = step.worked, section = el("section", "", "school-worked-example");
      section.append(el("h3", worked.title));
      if (worked.visual && !worked.lineVisuals) section.append(worked.visual());
      const list = el("ol");
      worked.lines.forEach((line, index) => {
        const item = el("li");
        if (worked.lineVisuals?.[index]) item.append(worked.lineVisuals[index]());
        item.append(el("p", line)); list.append(item);
      });
      section.append(list); model.append(section);
    }
    morePractice.append(el("summary", "More practice"));
    // The original scaffolded journey has guided questions of its own. Keep
    // their authored cues, choices and diagrams together in Learn.
    function addPracticeCheck(step, index, isFollowUp = false) {
      const guided = el("article", "", "practice-card");
      guided.dataset.catchupCheck = "";
      if (isFollowUp) guided.dataset.ks3FollowUp = "";
      else guided.dataset.ks3GuidedPractice = "";
      const heading = el("h3", step.prompt);
      heading.id = isFollowUp ? "ks3-follow-up" : "ks3-guided-" + index;
      guided.setAttribute("aria-labelledby", heading.id);
      guided.append(el("h2", isFollowUp ? "Follow-up practice" : "Guided practice"), heading);
      if (step.guide) guided.append(el("p", step.guide, "school-guided-prompt"));
      if (!isFollowUp && lesson.id === "work-done" && index === 0) guided.append(el("p", "Each 10 N push acts in the direction the trolley moves. Trolley A moves 2 m; Trolley B moves 4 m."));
      if (step.reference) guided.append(step.reference.render());
      if (step.image) { const img = el("img"); [img.src, img.alt] = step.image; guided.append(img); }
      const choices = el("ul", "", "ks3-choices");
      const authored = [[step.answer, step.reasoning, true], ...step.options.map(option => [option.label, option.feedback, false])];
      const order = NarajosOptionOrder.stable(authored.map(o => o[0]), step.prompt || step.question || lesson.id + index);
      for (const [label, feedback, correct] of order.map(i => authored[i])) {
        const item = el("li"), choice = el("button", label);
        choice.type = "button"; choice.dataset.feedback = feedback || step.reasoning;
        if (correct) choice.dataset.correct = "";
        choice.setAttribute("aria-pressed", "false"); item.append(choice); choices.append(item);
      }
      const check = el("button", "Check", "ks3-check-button"); check.type = "button";
      const feedback = el("p", "", "ks3-feedback"); feedback.setAttribute("role", "status");
      guided.append(choices, check, feedback); morePractice.append(guided);
    }
    for (const [index, step] of steps.entries()) {
      if (step.guide) addPracticeCheck(step, index);
    }
    if (followUp) addPracticeCheck(followUp, 0, true);
    morePractice.append(...extras);
    continueAfterTeaching.before(morePractice);
  }
  const topic = el("a", "Return to KS3 topics", "school-secondary ks3-route-topic"); topic.href = "/ks3/";
  shell.append(topic);
  function persist() {
    try { sessionStorage.setItem(key, JSON.stringify(states)); storageAvailable = true; }
    catch (_) { storageAvailable = false; }
    storage.textContent = storageAvailable ? "Responses are kept in this tab during this session." : "Your response could not be saved. Avoid reloading or closing this page to retain it.";
  }
  function urlFor(nextRoute, number, origin = returnTask) {
    const u = new URL(location.href); u.searchParams.set("route", nextRoute);
    if (number) u.searchParams.set("task", String(number)); else u.searchParams.delete("task");
    if (nextRoute === "learn" && origin) u.searchParams.set("returnTask", String(origin));
    else u.searchParams.delete("returnTask");
    return u;
  }
  function navigate(nextRoute, number) {
    if (nextRoute === "learn" && route !== "learn") returnTask = route === "revise" ? task : null;
    if (number === undefined) number = nextRoute === "revise" && route === "learn" ? returnTask || 1 : task;
    route = nextRoute; task = number;
    try { history.pushState({}, "", urlFor(route, route === "revise" ? task : null)); } catch (_) {}
    render(true);
  }
  window.addEventListener("popstate", () => {
    const p = new URLSearchParams(location.search);
    route = ["learn", "revise", "challenge"].includes(p.get("route")) ? p.get("route") : "learn";
    task = parseTask(p.get("task")); returnTask = parseReturnTask(p.get("returnTask")); render(true);
  });
  function render(focus = false, reteach = false) {
    disposeSupport(); disposeSupport = () => {};
    nav.replaceChildren(); content.replaceChildren();
    for (const [name, value] of [["Learn", "learn"], ["Revise", "revise"], ["Challenge", "challenge"]]) {
      const destinationTask = value === "revise" ? (route === "learn" ? returnTask || 1 : task) : null;
      const origin = value === "learn" && route !== "learn" ? (route === "revise" ? task : null) : returnTask;
      const a = el("a", name, "school-secondary");
      if (value === "challenge") {
        if (!writing && !hasChallenge(lesson.id)) {
          a.setAttribute("aria-label", "Challenge (in development)");
          a.append(el("small", "In development"));
        }
      }
      a.href = urlFor(value, destinationTask, origin).href;
      if (value === route) a.setAttribute("aria-current", "page");
      a.addEventListener("click", e => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate(value); }); nav.append(a);
    }
    shell.classList.toggle("school-journey", !original || route !== "learn");
    if (original) original.hidden = route !== "learn" && !reteach;
    else model.hidden = route !== "learn" && !reteach;
    returnAfterTeaching.hidden = !reteach;
    continueAfterTeaching.hidden = route !== "learn" || reteach;
    continueAfterTeaching.textContent = returnTask ? "Return to question" : "Continue to Revise";
    morePractice.hidden = route !== "learn" || reteach;
    topic.hidden = Boolean(original && route === "learn");
    storage.hidden = route !== "revise" && !reteach;
    if (route === "challenge" && hasChallenge(lesson.id)) {
      // An authored, step-by-step Challenge built around one of the author's own clips.
      challengeNode ||= challengeFor(lesson.id);
      const heading = el("h2", "Challenge"); heading.tabIndex = -1;
      if (writing) writing.hidden = true;
      content.append(heading, challengeNode, supportBox(), button("Back to Revise", () => navigate("revise"), "school-secondary"));
      if (focus) heading.focus();
      return;
    }
    if (writing) {
      if (route === "challenge") {
        const heading = el("h2", "Challenge"); heading.tabIndex = -1;
        content.append(heading, el("p", "Write your answer in your own words. Then compare it with the model answer, one idea at a time."), writing);
        writing.hidden = false;
        content.append(supportBox(), button("Back to Revise", () => navigate("revise"), "school-secondary"));
        if (focus) heading.focus();
        return;
      }
      writingHome.after(writing);
      // Use the same task and saved draft in Learn and Challenge. Revise and
      // its Reteach view stay focused on the question being revisited.
      writing.hidden = route !== "learn" || reteach;
    }
    if (route === "challenge") {
      const heading = el("h2", "Site in development"); heading.tabIndex = -1;
      content.append(heading, el("p", "The KS3 " + lesson.unit + " Challenge route is in development."));
      const back=button("Back to Revise", () => navigate("revise"), "school-primary");
      const support=supportBox();content.append(support,back);if(focus)heading.focus();return;
    }
    if (route === "learn" || reteach) {
      if (reteach) {
        const heading = el("h2", "Reteach"); heading.tabIndex = -1;
        content.append(heading, button("Return to question", () => render(true))); if (focus) heading.focus();
      } else if (!original) {
        const heading = el("h2", "Learn"); heading.tabIndex = -1;
        content.append(heading, el("h3", lesson.title, "school-opening-hook")); if (focus) heading.focus();
      } else if (focus) {
        nav.querySelector('[aria-current="page"]')?.focus();
      }
      return;
    }
    const q = {...steps[task - 1]}, state = states[task] ||= {};
    q.hint = q.clue || q.hint || q.guide;
    const panel = el("section", "", "school-check school-check-inline");
    // A line break in the prompt separates the scene, in ordinary text, from the question.
    const promptParts = q.prompt.split("\n");
    const heading = el("h2", promptParts.at(-1), "school-check-question"); heading.tabIndex = -1;
    panel.append(el("p", "Revise · Question " + task + " of " + steps.length), ...promptParts.slice(0, -1).map(part => el("p", part, "ks3-question-scene")), heading);
    if (q.image) { const img = el("img"); [img.src, img.alt] = q.image; panel.append(img); }
    else if (q.photo) panel.append(questionPhoto(q.photo));
    else if (q.reference) panel.append(q.reference.render());
    const form = el("form"), choices = el("fieldset", "", "school-check-options"); choices.append(el("legend", "Choose your answer", "school-visually-hidden"));
    const options = [...(q.options || [])]; options.splice((task - 1) % (options.length + 1), 0, {label:q.answer});
    if (q.kind) choices.className = "ks3-typed-task";
    if (q.kind === "number") numberTask(q, state, choices, answerChanged);
    else if (q.kind === "order") orderTask(q, state, choices, answerChanged);
    else for (const option of NarajosOptionOrder.order(options.map(o => o.label)).map(i => options[i])) {
      const label = el("label"), input = el("input"); input.type = "radio"; input.name = "answer"; input.value = option.label; input.checked = state.selected === option.label; input.disabled = !!state.correct;
      label.append(input, document.createTextNode(option.label)); choices.append(label);
    }
    const controls = el("div", "", "school-journey-actions"), check = el("button", "Check", state.helpViewed ? "school-secondary" : "school-primary"); check.type = "submit"; check.hidden = !!state.correct;
    const hint = button("Hint", () => support.showHint()); hint.disabled = !!state.hintOpened; hint.hidden = !!state.correct;
    const help = button("Show answer", () => support.showHelp()); help.hidden = true;
    controls.append(check, hint, help, button("Reteach", () => render(true, true)));
    const hints = el("div"), hintStatus = el("p", "", "school-visually-hidden"); hintStatus.setAttribute("role", "status");
    const answer = el("div"); answer.tabIndex = -1; if (state.helpViewed) answer.append(el("p", "Answer: " + q.answer + " " + q.reasoning));
    const feedback = el("p", "", "school-check-feedback"); feedback.setAttribute("role", "status");
    function answerChanged() { state.feedback = ""; drawFeedback(); persist(); }
    function drawFeedback(animate = false) {
      feedback.replaceChildren();
      if (state.correct) { feedback.dataset.verdict = "correct"; feedback.innerHTML = window.KeystoneFeedback?.markup("correct", {key:lesson.id + task, animate}) || "Nicely done!"; feedback.append(document.createTextNode(" " + q.reasoning)); }
      else { if (state.feedback) feedback.dataset.verdict = "incorrect"; else delete feedback.dataset.verdict; feedback.textContent = state.feedback || ""; }
    }
    const actions = el("div", "", "school-journey-actions");
    const retry = button("Try again", () => { state.correct = false; state.feedback = ""; persist(); render(); content.querySelector('input[name="answer"]:checked, .ks3-typed-task input, .ks3-typed-task button')?.focus(); });
    retry.hidden = !state.feedback && !state.correct; actions.append(retry);
    if (task > 1) actions.append(button("Back", () => navigate("revise", task - 1)));
    const next = button(task === steps.length ? "Return to KS3 topics" : "Continue", () => { if (task === steps.length) location.href = "/ks3/"; else navigate("revise", task + 1); }, "school-primary"); next.hidden = !(state.correct || state.helpViewed); actions.append(next);
    form.append(choices, controls, hints, hintStatus, answer, feedback, actions); panel.append(form); content.append(panel);
    const support = createHintHelp({state, question:q, panel, hint, help, hints, hintStatus, modelAnswer:answer, next, check, persist, syncTeachingAccess() {}});
    disposeSupport = support.dispose; support.restore(); drawFeedback();
    form.addEventListener("change", e => { if (e.target.name !== "answer") return; state.selected = e.target.value; state.feedback = ""; drawFeedback(); persist(); });
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (q.kind) {
        const problem = q.kind === "number" ? (Number.isFinite(readNumber(state.selected)) ? "" : "Type a number first. You can also use Hint.")
          : ((state.order || []).length === q.items.length ? "" : "Tap every step first. You can also use Hint.");
        if (problem) { feedback.textContent = problem; return; }
      } else if (!state.selected) { feedback.textContent = "Choose an answer first. You can also use Hint."; return; }
      state.correct = q.kind === "number" ? Math.abs(readNumber(state.selected) - q.value) < 1e-9
        : q.kind === "order" ? state.order.every((item, place) => item === place) : state.selected === q.answer;
      if (state.correct) { choices.disabled = true; check.hidden = hint.hidden = help.hidden = true; next.hidden = false; }
      else if (q.kind === "number") state.feedback = "Not quite. " + (q.near?.find(([value]) => value === readNumber(state.selected))?.[1] || "Check your working and try again.");
      else if (q.kind === "order") { const right = state.order.findIndex((item, place) => item !== place); state.feedback = "Not quite. " + (right ? "The first " + (right === 1 ? "step is" : right + " steps are") + " right. " : "Look again at which one comes first. ") + "Tap a step in your list to take it out."; }
      else { const option = q.options.find(o => o.label === state.selected); state.feedback = "Not quite. " + (option?.feedback || "Look again and try again."); }
      retry.hidden = false; persist(); drawFeedback(state.correct); support.setVocabulary(); if (state.correct) next.focus();
    });
    if (focus) heading.focus();
  }
  persist(); render();
}
