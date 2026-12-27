(function () {
  "use strict";

  function scheduleHelp(hintOpenedAt, reveal) {
    const remaining = Math.max(0, Math.min(10000, 10000 - (Date.now() - hintOpenedAt)));
    if (remaining > 0) return window.setTimeout(reveal, remaining);
    reveal();
    return null;
  }

  // Shared by the practical pilots. Course-specific content, teaching and
  // checks remain in their own modules; existing task keys and links are unchanged.
  function create(config) {
    const { tasks, previousTask = {}, hintTerms = {}, wordHelpTargets = {}, routeInfo,
      practicalId, pageHeadingId, topicHref = "#topic-a2", showTopicLink = true } = config;
    const PREFIX = config.storagePrefix;
    // Callers sharing one activity may opt in to the same in-memory draft cache.
    const memory = config.memory || Object.create(null);
    const href = (id) => `#${practicalId}?route=${tasks[id].route}&task=${id}`;
    function read(key) {
      if (memory[key]) return { ...memory[key] };
      try { return JSON.parse(sessionStorage.getItem(key)) || {}; } catch (_) { return {}; }
    }
    function storageAvailable() {
      try { const k = PREFIX + "probe"; sessionStorage.setItem(k, "1"); sessionStorage.removeItem(k); return true; } catch (_) { return false; }
    }
    function save(key, state) {
      try { sessionStorage.setItem(key, JSON.stringify(state)); return true; } catch (_) { return false; }
    }
    function escapeText(value) {
      return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }
    function orderedTasks(route) {
      const ordered = [], seen = new Set();
      let current = routeInfo[route].first;
      while (tasks[current] && tasks[current].route === route && !seen.has(current)) {
        ordered.push(current);
        seen.add(current);
        current = tasks[current].next;
      }
      Object.keys(tasks).forEach(key => { if (tasks[key].route === route && !seen.has(key)) ordered.push(key); });
      return ordered;
    }
    function mount(host, options = {}) {
      const route = Object.hasOwn(routeInfo, options.route) ? options.route : "learn";
      const id = tasks[options.task] && tasks[options.task].route === route ? options.task : routeInfo[route].first;
      const task = tasks[id];
      const returnTask = Object.hasOwn(tasks, options.returnTask) && (options.returnTask !== id || config.preserveReturnWhenCurrent) ? options.returnTask : null;
      const modeFrom = Object.hasOwn(tasks, options.modeFrom) && options.modeFrom !== id ? options.modeFrom : null;
      const taskHref = target => href(target) + (returnTask && (returnTask !== target || config.preserveReturnWhenCurrent) ? `&return=${encodeURIComponent(returnTask)}` : "") + (modeFrom && modeFrom !== target ? `&from=${encodeURIComponent(modeFrom)}` : "");
      const originHref = target => href(target) + (returnTask && (returnTask !== target || config.preserveReturnWhenCurrent) ? `&return=${encodeURIComponent(returnTask)}` : "");
      const questionReturnHref = returnTask ? href(returnTask) + (modeFrom && modeFrom !== returnTask ? `&from=${encodeURIComponent(modeFrom)}` : "") : "";
      const extraIntro = config.extraIntro?.(id, returnTask) || "";
      const key = PREFIX + id;
      const state = read(key);
      let canSave = storageAvailable();
      const targetedTeaching = config.targetedTeaching?.(route, id) || config.teaching || "";
      const routeTasks = orderedTasks(route);
      const position = routeTasks.indexOf(id) + 1;
      const navigation = Object.entries(routeInfo).map(([name, item]) => {
        if (name === route) return `<a href="${taskHref(id)}" aria-current="page">${item.title}</a>`;
        if (modeFrom && tasks[modeFrom].route === name) return `<a href="${originHref(modeFrom)}">${item.title}</a>`;
        const match = config.modeMatches?.[id]?.[name];
        const mapped = match && tasks[match] && tasks[match].route === name ? match : null;
        const origin = modeFrom || id;
        const targetId = mapped || item.first;
        const target = href(targetId) + (returnTask && returnTask !== targetId ? `&return=${encodeURIComponent(returnTask)}` : "") + (origin !== targetId ? `&from=${encodeURIComponent(origin)}` : "") + (mapped ? "" : "&overview=1");
        return `<a href="${target}">${item.title}</a>`;
      }).join("");
      const modeReturn = modeFrom ? `<p class="osm-return"><a href="${originHref(modeFrom)}">Return to ${escapeText(tasks[modeFrom].title)}</a></p>` : "";
      const modeOverview = modeFrom && tasks[modeFrom].route !== route && options.modeOverview ? `<section class="osm-mode-overview" aria-labelledby="osm-mode-heading"><h2 id="osm-mode-heading" tabindex="-1">${escapeText(routeInfo[route].title)}: choose an activity</h2><ul>${routeTasks.map(key => `<li><a href="${taskHref(key)}">${escapeText(tasks[key].title)}</a></li>`).join("")}</ul></section>` : "";
      const contents = modeOverview ? "" : `<details class="osm-contents"><summary>Contents: ${escapeText(routeInfo[route].title)}</summary><ol>${routeTasks.map(key => `<li><a href="${taskHref(key)}"${key === id ? ' aria-current="page"' : ""}>${escapeText(tasks[key].title)}</a></li>`).join("")}</ol></details>`;
      const quantity = window.NarajosAssessment?.quantityInfo(task.unitLabel, task.prompt) || {prefix:"",unit:task.unitLabel||"",hint:task.unitLabel?"Type the number. The unit is given.":"Type the number."};
      const numberInput = `<input id="osmosis-answer" type="text" inputmode="${task.signed ? "text" : "decimal"}" autocomplete="off"${quantity.unit ? ' aria-describedby="osm-answer-unit"' : ""} value="${escapeText(state.answer || "")}">`;
      const numberEntry = `<div class="osm-number-entry">${quantity.prefix ? `<span aria-hidden="true">${escapeText(quantity.prefix)}</span>` : ""}${numberInput}${quantity.unit ? `<span id="osm-answer-unit">${escapeText(quantity.unit)}</span>` : ""}${quantity.notation ? `<span id="osm-answer-notation">${escapeText(quantity.notation)}</span>` : ""}</div><p>${escapeText(quantity.hint)}</p>`;
      const optionsHTML = task.kind === "choice" ? `<fieldset><legend>${task.prompt}</legend>${NarajosOptionOrder.stable(task.choices.map(choice => choice[1]), task.prompt).map(i => task.choices[i]).map(([value, label]) => `<label class="osm-choice"><input type="radio" name="osmosis-answer" value="${value}"${state.answer === value ? " checked" : ""}> ${label}</label>`).join("")}</fieldset>` : `<label for="osmosis-answer">${task.prompt}</label>${task.kind === "written" ? `<textarea id="osmosis-answer" rows="5">${escapeText(state.answer || "")}</textarea>${config.allowPaperResponses ? '<p>You can write in your book instead. Review your answer when you are ready.</p>' : ''}` : numberEntry}`;
      host.innerHTML = `<section class="osmosis-pilot" aria-labelledby="${pageHeadingId}"><div class="osm-heading"><p>${routeInfo[route].description}</p>${showTopicLink ? `<a href="${topicHref}">Back to topic</a>` : ""}</div><nav class="osm-routes" aria-label="Learning routes">${navigation}</nav>${returnTask ? `<p class="osm-return"><a href="${questionReturnHref}">Return to question</a></p>` : ""}${modeReturn}${modeOverview}${contents}<section class="osm-task" aria-labelledby="osm-task-heading"><p class="osm-eyebrow">${routeInfo[route].title} · ${position} of ${routeTasks.length}</p><h2 id="osm-task-heading" tabindex="-1">${task.title}</h2>${previousTask[id] ? `<p class="osm-back"><a href="${taskHref(previousTask[id])}">Back: ${tasks[previousTask[id]].title}</a></p>` : ""}${task.intro}${extraIntro}<form novalidate>${optionsHTML}<div class="osm-actions"><button type="submit" class="osm-primary"${task.kind === "written" ? "" : ' aria-label="Check answer"'}>${task.kind === "written" ? "Review answer" : "Check"}</button><button type="button" class="osm-quiet osm-hint">Hint</button></div><p class="sr-only osm-hint-status" role="status" aria-live="polite"></p><div class="osm-hints"></div><div class="osm-help-slot" aria-live="polite"></div><div class="osm-feedback" role="status" aria-live="polite"></div></form><div class="osm-teaching"></div><p class="osm-storage" role="status">${canSave ? "Responses are saved in this browser tab while you work." : "Your response is kept on this page only. Keep this page open to avoid losing it; use the explanation above without leaving the task."}</p><div class="osm-next"></div></section></section>`;
      const form = host.querySelector("form");
      const feedback = host.querySelector(".osm-feedback");
      const hints = host.querySelector(".osm-hints");
      const storage = host.querySelector(".osm-storage");
      const next = host.querySelector(".osm-next");
      const hintButton = host.querySelector(".osm-hint");
      let helpTimer = null;
      function answer() { return task.kind === "choice" ? form.querySelector('input[name="osmosis-answer"]:checked')?.value || "" : form.querySelector("#osmosis-answer").value; }
      function remember() {
        state.answer = answer();
        memory[key] = { ...state };
        if (canSave && !save(key, state)) { canSave = false; storage.textContent = "Your response could not be saved. Keep this page open to avoid losing it; use the explanation above without leaving the task."; drawTeachingAccess(); }
      }
      function updateWordHelp(completed) {
        const targets = wordHelpTargets[id] || [];
        window.ALevelVocabulary?.setAssessment(form, completed ? { completed: true } : {
          incidental: (config.incidentalTerms || []).filter(term => !targets.includes(term)),
          targets
        });
      }
      updateWordHelp(state.helpViewed === true);
      function reteachURL() {
        const teachTask = config.reteachTarget(id, route);
        return `${href(teachTask)}&return=${encodeURIComponent(returnTask || id)}` + (modeFrom ? `&from=${encodeURIComponent(modeFrom)}` : "");
      }
      function drawTeachingAccess() {
        const old = host.querySelector(".osm-teaching");
        if (route === "revise" && canSave) {
          const p = document.createElement("p");
          p.className = "osm-teaching";
          const link = document.createElement("a");
          link.className = "osm-reteach";
          link.href = reteachURL();
          link.textContent = "Reteach";
          p.append(link);
          old.replaceWith(p);
          return;
        }
        const details = document.createElement("details");
        details.className = "osm-teaching";
        details.innerHTML = `<summary>Reteach</summary>${targetedTeaching}`;
        if (route === "revise") {
          const back = document.createElement("button");
          back.type = "button";
          back.className = "osm-quiet";
          back.textContent = "Return to question";
          back.addEventListener("click", () => {
            details.open = false;
            const input = task.kind === "choice" ? form.querySelector('input[name="osmosis-answer"]:checked') || form.querySelector('input[name="osmosis-answer"]') : form.querySelector("#osmosis-answer");
            input?.focus();
          });
          details.append(back);
        } else {
          const note = document.createElement("p");
          note.textContent = "Close this explanation to return to your response.";
          details.append(note);
        }
        old.replaceWith(details);
      }
      drawTeachingAccess();
      function syncHelpContinuation() {
        const helpContinuation = hints.querySelector(".osm-help-continuation");
        if (helpContinuation) helpContinuation.hidden = !!next.querySelector("a");
      }
      function offerNext() {
        form.querySelector('button[type="submit"]').classList.replace("osm-primary", "osm-quiet");
        next.innerHTML = task.next ? `<a class="osm-primary osm-next-link" href="${taskHref(task.next)}">Continue: ${tasks[task.next].title}</a>` : `<p>You have reached the end of this route. <a href="${returnTask ? questionReturnHref : topicHref}">${returnTask ? "Return to original question" : "Return to the topic"}</a> or choose another route above.</p>`;
        syncHelpContinuation();
      }
      function clearFeedback() {
        next.innerHTML = ""; feedback.textContent = ""; delete feedback.dataset.outcome;
        syncHelpContinuation();
        form.querySelector('button[type="submit"]').classList.replace("osm-quiet", "osm-primary");
      }
      function onEdit() {
        delete state.feedbackOutcome;
        remember();
        clearFeedback();
        updateWordHelp(state.helpViewed === true);
      }
      form.addEventListener("input", onEdit);
      form.addEventListener("change", onEdit);
      function showHint() {
        const p = document.createElement("p");
        p.setAttribute("data-word-help-text", "");
        const clue = task.hints[0], term = hintTerms[id], at = term ? clue.indexOf(term[1]) : -1;
        if (at >= 0 && window.NarajosVocabulary) {
          window.NarajosVocabulary.append(p, [clue.slice(0, at), {term: term[0], label: term[1]}, clue.slice(at + term[1].length)]);
        } else p.textContent = clue;
        hints.append(p);
        host.querySelector(".osm-hint-status").textContent = "Hint shown.";
        hintButton.disabled = true;
        hintButton.textContent = "Hint shown";
      }
      function showHelpExplanation() {
        const explanation = document.createElement("p");
        explanation.textContent = "Help: " + task.model;
        hints.append(explanation);
        if (route !== "revise" && !config.singleReteach) {
          const reteach = document.createElement("a");
          reteach.textContent = "Reteach";
          reteach.href = reteachURL();
          hints.append(reteach);
        }
        const continuation = document.createElement("p");
        continuation.className = "osm-help-continuation";
        continuation.append("You can revise your response or ");
        const onward = document.createElement("a");
        onward.href = task.next ? taskHref(task.next) : returnTask ? questionReturnHref : topicHref;
        onward.textContent = task.next ? `Continue: ${tasks[task.next].title}` : returnTask ? "return to original question" : "return to the topic";
        continuation.append(onward, ".");
        hints.append(continuation);
        syncHelpContinuation();
      }
      function showHelpButton() {
        const help = document.createElement("button");
        help.type = "button";
        help.className = "osm-quiet osm-help";
        help.textContent = "Show answer";
        help.addEventListener("click", () => {
          state.helpViewed = true;
          remember();
          updateWordHelp(true);
          showHelpExplanation();
          help.remove();
        }, { once: true });
        host.querySelector(".osm-help-slot").append(help);
        helpTimer = null;
      }
      function restoreHelp() {
        if (state.helpViewed === true) { showHelpExplanation(); return; }
        helpTimer = scheduleHelp(state.hintOpenedAt, showHelpButton);
      }
      if (typeof state.hintOpenedAt === "number" && Number.isFinite(state.hintOpenedAt)) {
        showHint();
        restoreHelp();
      } else {
        hintButton.addEventListener("click", () => {
          state.hintOpenedAt = Date.now();
          remember();
          showHint();
          restoreHelp();
        }, { once: true });
      }
      function parseNumber(value) {
        if (window.NarajosAssessment) {
          const unit = task.unitLabel || (config.acceptsPercent?.(id, route) ? "%" : "");
          const result = window.NarajosAssessment.parse(value, unit, task.prompt);
          return Number.isFinite(result.value) ? result.value : null;
        }
        const text = value.trim().replace(/−/g, "-");
        return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ? Number(text) : null;
      }
      function isCorrect(value) {
        if (task.kind === "choice") return value === task.answer;
        const n = parseNumber(value);
        return n !== null && Math.abs(n - task.answer) <= task.tolerance + 1e-9;
      }
      function renderFeedback(outcome, animate = false) {
        clearFeedback();
        feedback.dataset.outcome = outcome;
        if (outcome === "review") {
          feedback.innerHTML = `<p><strong>Review answer.</strong> Compare your response with these criteria; the site has not marked your writing.</p>${/^\s*<(?:p|ul|ol)[\s>]/.test(task.criteria) ? `<div class="osm-criteria">${task.criteria}</div>` : `<p>${task.criteria}</p>`}<p><strong>Model:</strong> ${task.model}</p>`;
        } else if (outcome === "revealed") {
          feedback.innerHTML = task.kind === "written" ? `<p><strong>Model answer:</strong> ${task.model}</p><p>Your response has not been marked by the site.</p>` : `<p><strong>Answer:</strong> ${task.model}</p>`;
        } else {
          if (outcome === "correct") {
            feedback.innerHTML = window.KeystoneFeedback?.markup("correct", { key: practicalId + ":" + id, animate }) ?? "Nicely done!";
            feedback.append(document.createTextNode(" " + task.correct.replace(/^Correct[.!]\s*/i, "")));
          } else {
            feedback.textContent = "Not quite. " + task.retry;
          }
          if (outcome === "retry" && route !== "revise" && !config.singleReteach) {
            const link = document.createElement("a");
            link.href = reteachURL();
            link.textContent = "Reteach";
            const prompt = document.createElement("p");
            prompt.append("Need another explanation? ", link);
            feedback.append(prompt);
          }
        }
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "osm-quiet osm-try-again";
        retry.textContent = "Try again";
        retry.addEventListener("click", () => {
          delete state.feedbackOutcome;
          remember();
          clearFeedback();
          updateWordHelp(state.helpViewed === true);
          const input = task.kind === "choice" ? form.querySelector('input[name="osmosis-answer"]:checked') || form.querySelector('input[name="osmosis-answer"]') : form.querySelector("#osmosis-answer");
          input?.focus();
        });
        feedback.append(retry);
        if (outcome !== "retry") offerNext();
        updateWordHelp(outcome !== "retry" || state.helpViewed === true);
      }
      const savedOutcome = state.feedbackOutcome;
      const savedValue = answer().trim();
      if (savedOutcome === "revealed" || (task.kind === "written" && savedOutcome === "review" && (savedValue || config.allowPaperResponses)) || (task.kind !== "written" && savedValue && ((savedOutcome === "correct" && isCorrect(savedValue)) || (savedOutcome === "retry" && !isCorrect(savedValue))))) {
        renderFeedback(savedOutcome);
      }
      form.addEventListener("submit", event => {
        event.preventDefault();
        const value = answer().trim();
        if (!value && !(task.kind === "written" && config.allowPaperResponses)) { feedback.dataset.outcome = "notice"; feedback.textContent = "Enter or select an answer first. You can also use a hint."; return; }
        if (task.kind === "number" && parseNumber(value) === null) {
          feedback.dataset.outcome = "notice";
          const unit = task.unitLabel || (config.acceptsPercent?.(id, route) ? "%" : "");
          const reading = window.NarajosAssessment?.parse(value, unit, task.prompt);
          feedback.textContent = (reading?.incompatibleUnit && unit ? reading.message : config.invalidNumberMessage?.(id, route)) || reading?.message || "Type the number.";
          return;
        }
        const previousOutcome = state.feedbackOutcome;
        state.feedbackOutcome = task.kind === "written" ? "review" : isCorrect(value) ? "correct" : "retry";
        remember();
        renderFeedback(state.feedbackOutcome, state.feedbackOutcome === "correct" && previousOutcome !== "correct");
      });
      return () => { if (helpTimer !== null) window.clearTimeout(helpTimer); };
    }
    return { mount };
  }
  window.NarajosLearningPilot = { create, scheduleHelp };
})();
