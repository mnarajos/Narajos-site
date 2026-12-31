import "./option-order.js";
/* The GCSE B4 pilot reuses its authored catch-up lesson. Its extra task state
 * is stored inside the existing lesson record; other journeys remain unchanged. */

const volatile = new Map();
const prefix = "narajos.catchup.v1.";

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(text, callback, className = "school-secondary") {
  const node = el("button", text, className);
  node.type = "button";
  node.addEventListener("click", callback);
  return node;
}

function readRecord(key) {
  const text = localStorage.getItem(key);
  const value = text === null ? {} : JSON.parse(text);
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid saved lesson record");
  return value;
}

function workedContent(container, worked) {
  container.append(el("h4", worked.title));
  if (worked.visual && !worked.lineVisuals) container.append(worked.visual());
  const lines = el("ol", "", worked.lineVisuals ? "school-worked-line-visuals" : "");
  for (let i = 0; i < worked.lines.length; i++) {
    const item = el("li");
    if (worked.lineVisuals?.[i]) item.append(worked.lineVisuals[i]());
    item.append(el("p", worked.lines[i]));
    lines.append(item);
  }
  container.append(lines);
}

export function mountPhotosynthesisPilot(host, model, lesson) {
  const {id, year, hook, code, steps} = lesson;
  const retry = lesson.retry ?? lesson.retiredRetry; // Learn no longer shows the extra question; the task-by-task route still uses it.
  const questions = retry ? [...steps, retry] : [...steps];
  const workedModel = null; // The Learn worked example is not part of the task-by-task route.
  const key = prefix + year + "." + id;
  let original, readBlocked = false;
  try { original = readRecord(key); } catch (_) { original = {}; readBlocked = true; }
  const remembered = volatile.get(key);
  if (remembered) {
    original = remembered.record;
    readBlocked ||= remembered.readBlocked;
  }
  const pilot = original.b4Pilot && typeof original.b4Pilot === "object" && !Array.isArray(original.b4Pilot)
    ? original.b4Pilot : {version: 1, tasks: {}};
  if (!original.b4Pilot) pilot.legacyDone = Boolean(original.done);
  if (!pilot.tasks || typeof pilot.tasks !== "object" || Array.isArray(pilot.tasks)) pilot.tasks = {};

  // An old lesson record contains only its current answer. Retain it only when
  // it belongs to the same question; leave all legacy progress fields intact.
  const oldIndex = Number.isInteger(original.step) ? Math.max(0, Math.min(original.step, steps.length - 1)) : 0;
  const oldQuestion = original.repeating && retry ? retry : steps[oldIndex];
  const oldTask = original.repeating && retry ? questions.length : oldIndex + 1;
  const oldChoice = original.selected;
  const matchesOld = !original.prompt || original.prompt === oldQuestion.prompt;
  const validOld = !oldChoice || oldChoice === oldQuestion.answer || oldQuestion.options.some(option => option.label === oldChoice);
  if (!original.b4Pilot && matchesOld && validOld && (oldChoice || original.explained || original.clues || original.hintOpen)) {
    pilot.tasks[oldTask] = {
      selected: oldChoice || "", feedback: original.feedback || "", correct: Boolean(original.correct && oldChoice === oldQuestion.answer),
      wrong: Boolean(original.incorrectAttempt), helped: Boolean(original.helped),
      hintOpened: Boolean(original.clues || original.hintOpen), helpViewed: Boolean(original.explained)
    };
  }

  const params = new URLSearchParams(location.search);
  const questionReturn = params.get("from") === "gcse" && params.get("returnToQuestion") === "1" && window.parent !== window;
  const returnToBank = () => window.parent.postMessage({type: "gcse-return-to-question"}, location.origin);
  const requested = params.get("task");
  const requestedTask = requested && /^[1-9]\d*$/.test(requested) ? Number(requested) : 0;
  let active = requestedTask > 0 && requestedTask <= questions.length ? requestedTask
    : Number.isInteger(pilot.active) && pilot.active >= 1 && pilot.active <= questions.length ? pilot.active
    : oldTask;
  let helpTimer = null;

  const evidence = el("div", "", "school-evidence-panel");
  const opening = el("h2", hook, "school-opening-hook");
  model.before(evidence);
  evidence.append(opening, model);
  const journey = el("section", "", "school-journey school-b4-pilot");
  journey.setAttribute("aria-label", "Photosynthesis learning activity");
  evidence.after(journey);
  const marker = el("p", "Learn", "school-b4-route");
  marker.setAttribute("aria-current", "page");
  const storage = el("p", "", "school-storage-note");
  storage.setAttribute("role", "status");
  const revisionLink = questionReturn
    ? action("Return to question", returnToBank, "school-b4-revision-link")
    : el("a", "B4 revision questions", "school-b4-revision-link");
  if (!questionReturn) revisionLink.href = "/gcse/#topic-" + code.toLowerCase();
  const current = el("div", "", "school-stages");
  const taskChooser = el("details", "", "school-b4-task-chooser");
  taskChooser.append(el("summary", "Choose a task"));
  const taskLinks = el("ol");
  for (let index = 0; index < questions.length; index++) {
    const item = el("li"), link = el("a", questions[index].prompt);
    const destination = new URL(location.href);
    destination.searchParams.set("task", String(index + 1));
    link.href = destination.href;
    if (index + 1 === active) link.setAttribute("aria-current", "page");
    link.addEventListener("click", event => {
      // The links remain copyable/openable; normal activation preserves an
      // unsaved in-page response if browser storage is unavailable.
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      taskChooser.open = false;
      openTask(index + 1);
    });
    item.append(link);
    taskLinks.append(item);
  }
  taskChooser.append(taskLinks);
  journey.append(marker, revisionLink, storage, taskChooser, current);
  storage.textContent = "Responses save in this browser on this device when storage is available.";
  if (pilot.legacyDone) journey.insertBefore(el("p", "Your earlier guided checks remain recorded as complete.", "school-b4-earlier-status"), current);
  if ((!matchesOld || !validOld) && typeof original.draft === "string" && original.draft.trim()) {
    const previous = el("details", "", "school-b4-saved-notes");
    previous.append(el("summary", "Saved note from an earlier activity"), el("p", original.draft));
    journey.insertBefore(previous, current);
  }
  if (readBlocked || remembered) storage.textContent = "Saving is unavailable. Avoid reloading or closing this page to retain your response.";

  function snapshot() {
    return pilot.tasks[active] ||= {};
  }

  function persist() {
    pilot.version = 1;
    pilot.active = active;
    // Probe and reread before every write: a read failure must never replace
    // an unseen previous attempt with an empty record.
    if (!readBlocked) {
      try {
        const latest = readRecord(key);
        // The catalogue's existing reader requires an integer step. Keep any
        // earlier step unchanged; an empty new record starts at zero.
        if (!Object.hasOwn(latest, "step")) latest.step = 0;
        latest.b4Pilot = pilot;
        // Only mark legacy completion after every original check was checked
        // correctly. A direct link or a revealed answer is not completion.
        const finished = steps.every((_, index) => Boolean(pilot.tasks[index + 1]?.correct));
        if (finished) latest.done = true;
        localStorage.setItem(key, JSON.stringify(latest));
        original = latest;
        volatile.delete(key);
        storage.textContent = "Responses are saved in this browser on this device.";
        return true;
      } catch (_) { /* Keep the current page's draft without replacing the saved record. */ }
    }
    original.b4Pilot = pilot;
    volatile.set(key, {record: original, readBlocked});
    storage.textContent = "Your response could not be saved. Avoid reloading or closing this page to retain it.";
    return false;
  }

  function setAddress() {
    const url = new URL(location.href);
    url.searchParams.set("task", String(active));
    try { history.replaceState(history.state, "", url); } catch (_) { /* The task remains usable if URL updates are unavailable. */ }
  }

  function openTask(number) {
    if (number < 1 || number > questions.length) return;
    active = number;
    taskLinks.querySelectorAll("a").forEach((entry, index) => {
      if (index === active - 1) entry.setAttribute("aria-current", "page");
      else entry.removeAttribute("aria-current");
    });
    setAddress();
    persist();
    render(true);
  }

  function render(focus = false) {
    if (helpTimer !== null) { clearTimeout(helpTimer); helpTimer = null; }
    current.replaceChildren();
    const q = questions[active - 1], state = snapshot();
    const stage = el("section", "", "school-current-stage");
    const stageLabel = active > steps.length ? "Further practice" : active === steps.length ? "Your turn" : "Learn";
    const heading = el("h3", stageLabel);
    heading.tabIndex = -1;
    stage.append(heading);
    if (active > 1) stage.append(action("Back", () => openTask(active - 1)));
    if (q.teach) {
      const teaching = el("div", "", "school-step-notes");
      teaching.append(el("h4", q.teach[0]));
      if (q.visual) teaching.append(q.visual());
      teaching.append(el("p", q.teach[1]));
      stage.append(teaching);
    }
    if (q.worked) {
      const worked = el("div", "", "school-worked-example");
      workedContent(worked, q.worked);
      stage.append(worked);
    }
    if (q.guide) stage.append(el("p", q.guide, "school-guided-prompt"));
    const legacyOutcome = active <= steps.length ? original.outcomes?.[active - 1] : original.followUp;
    const legacyStatus = {
      independent: "Earlier activity: answer checked and correct.",
      supported: "Earlier activity: answer checked and correct.",
      explained: "Earlier activity: explanation viewed."
    }[legacyOutcome];
    if (legacyStatus) stage.append(el("p", legacyStatus, "school-b4-earlier-status"));
    const previousNotes = Array.isArray(original.notes?.[active - 1]) ? original.notes[active - 1].filter(note => typeof note === "string" && note.trim()) : [];
    if (matchesOld && validOld && active === oldTask && typeof original.draft === "string" && original.draft.trim()) previousNotes.push(original.draft);
    if (previousNotes.length) {
      const notes = el("details", "", "school-b4-saved-notes");
      notes.append(el("summary", "Saved notes from the earlier activity"));
      for (const note of previousNotes) notes.append(el("p", note));
      stage.append(notes);
    }
    const panel = el("section", "", "school-check school-check-inline school-b4-check");
    const prompt = el("h2", q.prompt, "school-check-question");
    prompt.id = "school-check-heading";
    prompt.tabIndex = -1;
    panel.setAttribute("aria-labelledby", prompt.id);
    panel.append(prompt);
    if (q.image) {
      const img = el("img", "", "school-question-diagram");
      [img.src, img.alt] = q.image;
      panel.append(img);
    } else if (q.reference) panel.append(q.reference.render());
    const form = el("form");
    const choices = el("fieldset", "", "school-check-options");
    choices.append(el("legend", "Choose your answer", "school-visually-hidden"));
    const options = [...q.options];
    const shift = [...id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
    options.splice((shift + active - 1) % (options.length + 1), 0, {label: q.answer});
    for (const option of NarajosOptionOrder.order(options.map(o => o.label)).map(i => options[i])) {
      const label = el("label"), input = el("input");
      input.type = "radio";
      input.name = "answer";
      input.value = option.label;
      input.checked = state.selected === option.label;
      input.disabled = Boolean(state.correct);
      label.append(input, document.createTextNode(option.label));
      choices.append(label);
    }
    const feedback = el("p", "", "school-check-feedback");
    feedback.setAttribute("role", "status");
    function drawFeedback(animate = false) {
      feedback.replaceChildren();
      if (state.correct) {
        feedback.dataset.verdict = "correct";
        // Rebuild correct feedback from the checked state, not the old saved
        // wording. This also keeps previously saved support labels out of view.
        feedback.innerHTML = window.KeystoneFeedback?.markup("correct", {key: id + ":" + active, animate}) ?? "Nicely done!";
        feedback.append(document.createTextNode(" " + q.reasoning));
      } else {
        if (state.feedback) feedback.dataset.verdict = "incorrect";
        else delete feedback.dataset.verdict;
        feedback.textContent = state.feedback || "";
      }
    }
    drawFeedback();
    const controls = el("div", "", "school-journey-actions");
    const check = el("button", "Check", "school-primary");
    check.type = "submit";
    check.hidden = Boolean(state.correct);
    const hint = action("Hint", showHint);
    hint.disabled = Boolean(state.hintOpened);
    hint.hidden = Boolean(state.correct);
    const help = action("Show answer", showHelp);
    help.hidden = true;
    controls.append(check, hint, help);
    const hints = el("div", "", "school-b4-hint");
    const hintStatus = el("p", "", "school-visually-hidden");
    hintStatus.setAttribute("role", "status");
    hintStatus.setAttribute("aria-live", "polite");
    const teaching = el("details", "", "school-b4-teaching");
    const summary = el("summary", "Reteach");
    const supportText = el("p", q.supportTeaching || "Look again at the teaching above and the information in this question.");
    const returnToQuestion = action("Return to question", () => {
      teaching.open = false;
      prompt.focus();
    });
    teaching.append(summary, supportText, returnToQuestion);
    summary.addEventListener("click", () => { if (!teaching.open) { state.teachingViewed = true; state.helped = true; persist(); } });
    let workedReview;
    if (workedModel && !q.worked) {
      workedReview = el("details", "", "school-worked-example");
      workedReview.append(el("summary", "Revisit worked example"));
      workedReview.addEventListener("toggle", () => {
        if (!workedReview.open) return;
        state.helped = true;
        persist();
        if (!workedReview.dataset.populated) {
          workedContent(workedReview, workedModel);
          workedReview.dataset.populated = "true";
        }
      });
    }
    const modelAnswer = el("div", "", "school-b4-help");
    modelAnswer.tabIndex = -1;
    modelAnswer.setAttribute("role", "status");
    if (state.helpViewed) modelAnswer.append(el("p", "Help: " + q.answer + " " + q.reasoning));
    const nextActions = el("div", "", "school-journey-actions school-b4-next");
    const tryAgain = action("Try again", () => {
      state.correct = false;
      state.feedback = "";
      delete state.outcome;
      // Preserve the selected answer, and keep help history truthful.
      persist(); render();
      current.querySelector('input[name="answer"]:checked')?.focus();
    });
    tryAgain.hidden = !state.correct;
    const next = action(active === questions.length ? (questionReturn ? "Return to question" : "Return to B4 revision") : active === steps.length ? "Continue: Further practice" : "Continue", () => {
      if (active < questions.length) openTask(active + 1);
      else if (questionReturn) returnToBank();
      else location.href = "/gcse/#topic-" + code.toLowerCase();
    }, "school-primary");
    next.hidden = !(state.correct || state.helpViewed);
    nextActions.append(tryAgain, next);
    if (active === steps.length) {
      const revision = questionReturn ? action("Return to question", returnToBank) : el("a", "Return to B4 revision", "school-secondary");
      if (!questionReturn) revision.href = "/gcse/#topic-" + code.toLowerCase();
      nextActions.append(revision);
    }
    if (!next.hidden) check.className = "school-secondary";
    form.append(choices, controls, hints, hintStatus, teaching, modelAnswer, feedback, nextActions);
    if (workedReview) teaching.after(workedReview);
    panel.append(form);
    stage.append(panel);
    current.append(stage);

    function setVocabulary() {
      const target = active === 1 ? ["gcse-photosynthesis"] : [];
      const incidental = state.hintOpened && q.hintTerm ? [q.hintTerm.id] : [];
      window.SiteVocabulary?.setAssessment(panel, state.correct || state.helpViewed ? {completed: true} : {incidental, targets: target});
      window.SiteVocabulary?.update();
    }
    function drawHint() {
      hints.replaceChildren();
      if (!state.hintOpened) return;
      const p = el("p"), clue = q.hint || "Look carefully at the information in the question.";
      const term = q.hintTerm, at = term ? clue.indexOf(term.label) : -1;
      if (at >= 0 && window.SiteVocabulary) {
        window.SiteVocabulary.append(p, [clue.slice(0, at), {term: term.id, label: term.label}, clue.slice(at + term.label.length)]);
      } else p.textContent = clue;
      hints.append(p);
      setVocabulary();
    }
    function updateHelp() {
      if (!state.hintOpened || state.correct || state.helpViewed) { help.hidden = true; return; }
      // Older saved hints did not have a timer; do not lock them again.
      const remaining = typeof state.hintOpenedAt === "number" && Number.isFinite(state.hintOpenedAt)
        ? Math.max(0, Math.min(10000, 10000 - (Date.now() - state.hintOpenedAt))) : 0;
      help.hidden = remaining > 0;
      if (remaining > 0) helpTimer = setTimeout(() => {
        helpTimer = null;
        if (!panel.isConnected || state.correct || state.helpViewed) return;
        help.hidden = false;
        hintStatus.textContent = "Help is available.";
      }, remaining);
    }
    function showHint() {
      if (state.hintOpened) return;
      state.hintOpened = true;
      state.hintOpenedAt = Date.now();
      state.helped = true;
      hint.disabled = true;
      persist(); drawHint(); updateHelp();
      hintStatus.textContent = "Hint shown.";
    }
    function showHelp() {
      if (!state.hintOpened || help.hidden || state.helpViewed) return;
      state.helpViewed = true;
      state.helped = true;
      persist();
      help.hidden = true;
      modelAnswer.replaceChildren(el("p", "Help: " + q.answer + " " + q.reasoning));
      next.hidden = false;
      check.className = "school-secondary";
      setVocabulary();
      modelAnswer.focus();
    }
    form.addEventListener("change", event => {
      if (event.target.name !== "answer") return;
      state.selected = event.target.value;
      state.feedback = "";
      feedback.textContent = "";
      delete feedback.dataset.verdict;
      persist();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!state.selected || state.correct) {
        if (!state.selected) feedback.textContent = "Choose an answer first. You can also use Hint.";
        return;
      }
      state.correct = state.selected === q.answer;
      if (state.correct) {
        state.outcome = state.helpViewed ? "after-help" : state.wrong ? "corrected" : state.helped || state.teachingViewed ? "supported" : "independent";
        state.feedback = q.reasoning;
        choices.disabled = true;
        check.hidden = true;
        hint.hidden = true;
        help.hidden = true;
        tryAgain.hidden = false;
        next.hidden = false;
      } else {
        state.wrong = true;
        state.helped = true;
        const option = q.options.find(item => item.label === state.selected);
        state.feedback = "Not quite. " + (option?.feedback || "Look again at the information in the question and try again.");
      }
      drawFeedback(state.correct);
      persist(); setVocabulary();
    });
    drawHint(); setVocabulary(); updateHelp();
    if (focus) heading.focus();
  }

  // The visible URL identifies this exact task even when the lesson was
  // opened through its existing topic link or resumed from saved progress.
  setAddress();
  render();
}
