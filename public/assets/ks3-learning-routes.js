import { createHintHelp } from "./school-catchup-revise-support.js";

// Each entry corresponds to the authored, scaffolded question at that index.
const questionHints = {
  "journey-speed": [
    "Divide the 15 m distance by the 5 s time to find the distance covered each second.",
    "The distances are equal. What does taking less time mean for the average speed?",
    "Calculate 20 ÷ 4 for P and 20 ÷ 5 for Q. Compare the speeds."
  ],
  "balanced-moments": [
    "Compare the force and its distance from the pivot on each side.",
    "Find the left moment, then calculate the distance that gives the same moment on the right.",
    "Calculate 40 × 1 and 20 × 2. Compare the moments and their directions."
  ],
  forces: [
    "Compare the opposite forces. What effect would a zero resultant have on a cyclist who is already moving?",
    "Compare 20 N forwards with 40 N backwards. Which way is the resultant relative to the cyclist’s travel?",
    "Subtract the 30 N friction from the 70 N pull, then compare the resultant with the crate’s direction of travel."
  ],
  "work-done": [
    "The push is 10 N in the direction of movement. Multiply it by Trolley B’s distance and give the energy transferred in joules.",
    "Both trolleys are pushed with the same force in the direction of movement. Compare the distances moved.",
    "The 12 N force acts in the direction of movement. Multiply 12 N by 5 m and give the energy transferred in joules."
  ],
  "energy-transfers": [
    "Look at the light and heating bars. Which transfer helps light the room?",
    "Both lamps have the same input. Compare the energy transferred by light for each one.",
    "Think about the effects you can notice besides the fan moving air."
  ],
  electricity: [
    "Trace each loop from one terminal of the cell to the other. Is there a gap at either switch?",
    "Trace the whole loop. Does the position of a gap change whether there is a complete path?",
    "Think about what happens to current in the coil when the switch opens."
  ],
  "light-and-sound": [
    "Both signals start at the same strike and travel through air. Compare how quickly they travel.",
    "Which signal needs vibrating particles to pass it on? A vacuum has no particles to do that.",
    "Think about what sound needs to travel, and whether light needs the same thing."
  ]
};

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
  const key = "narajos.ks3.routes." + lesson.id;
  let states = {}, storageAvailable = true;
  try { states = JSON.parse(sessionStorage.getItem(key) || "{}"); } catch (_) { storageAvailable = false; }
  if (!states || typeof states !== "object" || Array.isArray(states)) states = {};
  let disposeSupport = () => {};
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
      for (const [label, feedback, correct] of [[step.answer, step.reasoning, true], ...step.options.map(option => [option.label, option.feedback, false])]) {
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
        a.setAttribute("aria-label", "Challenge (in development)");
        a.append(el("small", "In development"));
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
    if (route === "challenge") {
      const heading = el("h2", "Site in development"); heading.tabIndex = -1;
      content.append(heading, el("p", "The KS3 " + lesson.unit + " Challenge route is in development."), el("p", "These science resources are free to use. If you’re an adult and have found them useful, you can make an optional contribution towards their development and maintenance. Contributions are neither requested nor accepted from students."));
      const support = el("a", "Support on Ko-fi", "school-secondary"); support.href = "/support/"; content.append(support, button("Back to Revise", () => navigate("revise"), "school-primary")); if (focus) heading.focus(); return;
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
    q.hint = questionHints[lesson.id]?.[task - 1] || q.clue || q.hint || q.guide;
    const panel = el("section", "", "school-check school-check-inline");
    const heading = el("h2", q.prompt, "school-check-question"); heading.tabIndex = -1; panel.append(el("p", "Revise · Question " + task + " of " + steps.length), heading);
    if (lesson.id === "balanced-moments" && task === 1) {
      panel.append(el("p", "Each weight is 10 N. The left weight is 2 m from the pivot. Both forces act downwards."));
      if (q.worked?.visual) panel.append(q.worked.visual());
    }
    if (lesson.id === "work-done" && task <= 2) {
      panel.append(el("p", "Each 10 N push acts in the direction the trolley moves. Trolley A moves 2 m; Trolley B moves 4 m."));
    }
    if (q.image) { const img = el("img"); [img.src, img.alt] = q.image; panel.append(img); }
    else if (q.reference) panel.append(q.reference.render());
    // Both cart questions refer to the same force and distances in the first
    // authored question diagram, including on a direct link to question 2.
    else if (lesson.id === "work-done" && task === 2) panel.append(steps[0].reference.render());
    const form = el("form"), choices = el("fieldset", "", "school-check-options"); choices.append(el("legend", "Choose your answer", "school-visually-hidden"));
    const options = [...q.options]; options.splice((task - 1) % (options.length + 1), 0, {label:q.answer});
    for (const option of options) {
      const label = el("label"), input = el("input"); input.type = "radio"; input.name = "answer"; input.value = option.label; input.checked = state.selected === option.label; input.disabled = !!state.correct;
      label.append(input, document.createTextNode(option.label)); choices.append(label);
    }
    const controls = el("div", "", "school-journey-actions"), check = el("button", "Check", state.helpViewed ? "school-secondary" : "school-primary"); check.type = "submit"; check.hidden = !!state.correct;
    const hint = button("Hint", () => support.showHint()); hint.disabled = !!state.hintOpened; hint.hidden = !!state.correct;
    const help = button("Help (shows answer explanation)", () => support.showHelp()); help.hidden = true;
    controls.append(check, hint, help, button("Reteach", () => render(true, true)));
    const hints = el("div"), hintStatus = el("p", "", "school-visually-hidden"); hintStatus.setAttribute("role", "status");
    const answer = el("div"); answer.tabIndex = -1; if (state.helpViewed) answer.append(el("p", "Help: " + q.answer + " " + q.reasoning));
    const feedback = el("p", "", "school-check-feedback"); feedback.setAttribute("role", "status");
    function drawFeedback(animate = false) {
      feedback.replaceChildren();
      if (state.correct) { feedback.dataset.verdict = "correct"; feedback.innerHTML = window.KeystoneFeedback?.markup("correct", {key:lesson.id + task, animate}) || "Nicely done!"; feedback.append(document.createTextNode(" " + q.reasoning)); }
      else { if (state.feedback) feedback.dataset.verdict = "incorrect"; else delete feedback.dataset.verdict; feedback.textContent = state.feedback || ""; }
    }
    const actions = el("div", "", "school-journey-actions");
    const retry = button("Try again", () => { state.correct = false; state.feedback = ""; persist(); render(); content.querySelector('input[name="answer"]:checked')?.focus(); });
    retry.hidden = !state.feedback && !state.correct; actions.append(retry);
    if (task > 1) actions.append(button("Back", () => navigate("revise", task - 1)));
    const next = button(task === steps.length ? "Return to KS3 topics" : "Continue", () => { if (task === steps.length) location.href = "/ks3/"; else navigate("revise", task + 1); }, "school-primary"); next.hidden = !(state.correct || state.helpViewed); actions.append(next);
    form.append(choices, controls, hints, hintStatus, answer, feedback, actions); panel.append(form); content.append(panel);
    const support = createHintHelp({state, question:q, panel, hint, help, hints, hintStatus, modelAnswer:answer, next, check, persist, syncTeachingAccess() {}});
    disposeSupport = support.dispose; support.restore(); drawFeedback();
    form.addEventListener("change", e => { if (e.target.name !== "answer") return; state.selected = e.target.value; state.feedback = ""; drawFeedback(); persist(); });
    form.addEventListener("submit", e => {
      e.preventDefault(); if (!state.selected) { feedback.textContent = "Choose an answer first. You can also use Hint."; return; }
      state.correct = state.selected === q.answer;
      if (state.correct) { choices.disabled = true; check.hidden = hint.hidden = help.hidden = true; next.hidden = false; }
      else { const option = q.options.find(o => o.label === state.selected); state.feedback = "Not quite. " + (option?.feedback || "Look again and try again."); }
      retry.hidden = false; persist(); drawFeedback(state.correct); support.setVocabulary(); if (state.correct) next.focus();
    });
    if (focus) heading.focus();
  }
  persist(); render();
}
