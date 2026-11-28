(function () {
  "use strict";

  const PREFIX = "narajos.osmosis-rp3.pilot.v1.";
  const memory = Object.create(null);
  const teaching = `<p>Water moves by osmosis from a higher (less negative) water potential to a lower water potential through a partially permeable membrane. In plant tissue, water crosses cell membranes. Water moves in both directions; the net movement is towards the lower water potential.</p><p>Adding sucrose generally lowers a solution’s water potential. Sucrose concentration and water potential are different quantities. At zero net mass change, if equilibrium is reached, the solution and tissue have approximately equal water potentials. A calibration is needed to find a numerical water potential from the concentration.</p>`;
  const table = `<div class="osm-table-wrap"><table><caption>Simulated mean percentage mass change in potato cylinders</caption><thead><tr><th scope="col">Sucrose / mol dm⁻³</th><th scope="col">Mean mass change / %</th></tr></thead><tbody><tr><td>0.00</td><td>+13</td></tr><tr><td>0.10</td><td>+9</td></tr><tr><td>0.20</td><td>+4</td></tr><tr><td>0.30</td><td>−1</td></tr><tr><td>0.40</td><td>−6</td></tr><tr><td>0.50</td><td>−10</td></tr></tbody></table></div>`;
  const tasks = {
    "learn-water": {
      route: "learn", title: "Predict net water movement", intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea</p>${teaching}<p><strong>Worked example:</strong> A sucrose solution at −300 kPa surrounds potato tissue at −600 kPa. The solution has the higher water potential, so there is net movement of water into the tissue across the partially permeable cell membranes.</p></div><figure class="osm-figure"><div class="osm-diagram"><p><strong>Surrounding sucrose solution</strong><br>−300 kPa</p><div class="osm-diagram-path"><span aria-hidden="true">↓</span><span>Net water movement<br>into tissue</span></div><div class="osm-tissue"><strong>Potato tissue</strong><br>−600 kPa</div></div><figcaption>The arrow shows net movement of water into the tissue, across partially permeable cell membranes. Values are illustrative.</figcaption></figure></div>`,
      prompt: "Now a solution at −900 kPa surrounds potato tissue at −600 kPa. What is the initial net direction of water movement?",
      kind: "choice", choices: [["out", "Out of the tissue into the solution"], ["in", "Into the tissue from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Compare the tissue and sucrose solution water potentials, including their signs.", "−600 kPa is higher than −900 kPa. Net water movement is towards the lower water potential."],
      correct: "Correct. The tissue has the higher water potential, so water moves net out through the partially permeable cell membranes into the solution.", retry: "Compare the water potentials again, then trace net movement from higher to lower.", model: "Water moves net out of the tissue: −600 kPa is higher than −900 kPa, and water crosses the partially permeable cell membranes.", next: "learn-results"
    },
    "learn-results": {
      route: "learn", title: "Explain a change in mass", intro: `<p>Comparable potato cylinders are weighed, placed in sucrose solutions for the same time, gently blotted and weighed again. A cylinder loses mass.</p><p><strong>Worked example: percentage change.</strong> An illustrative cylinder starts at 2.00 g and finishes at 2.10 g. Calculate (final mass − initial mass) ÷ initial mass × 100: (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%. The positive sign shows a gain in mass.</p>`,
      prompt: "For the cylinder that loses mass, explain what the change suggests about the initial water potentials and movement of water. Write your explanation, then compare it with the criteria.", kind: "written", hints: ["Consider whether the cylinder in the sucrose solution gained or lost mass.", "Compare tissue and solution water potentials, then name the partially permeable membranes."],
      model: "The tissue initially had a higher water potential than the surrounding solution. Water moved net out of the potato cells through partially permeable cell membranes by osmosis, so the cylinder lost mass.", criteria: "Compare the initial water potentials; state the direction of net water movement through partially permeable membranes; connect this to the fall in mass.", next: "revise-mass"
    },
    "revise-mass": {
      route: "revise", title: "Calculate percentage change", intro: `<p>In simulated practical results, a potato cylinder starts at 2.50 g and ends at 2.60 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass. Enter a signed number, to one decimal place; the unit is %.", kind: "number", answer: 4, tolerance: 0.000001,
      hints: ["Subtract the initial mass from the final mass.", "Divide the change by the initial mass, then multiply by 100."], correct: "Correct. (2.60 − 2.50) ÷ 2.50 × 100 = +4.0%. The positive sign indicates a gain in mass.", retry: "Use the initial mass as the denominator and keep the sign. Try again.", model: "+4.0%: (2.60 − 2.50) ÷ 2.50 × 100. The cylinder gained mass.", next: "revise-apply"
    },
    "revise-apply": {
      route: "revise", title: "Apply the calculation again", intro: `<p>A second simulated potato cylinder starts at 2.40 g and ends at 2.26 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass. Enter a signed number, to one decimal place; the unit is %.", kind: "number", answer: -5.8, tolerance: 0.000001,
      hints: ["Find the final mass minus the initial mass; keep the sign.", "Divide −0.14 g by 2.40 g and multiply by 100."], correct: "Correct. (2.26 − 2.40) ÷ 2.40 × 100 ≈ −5.8%. The cylinder lost mass.", retry: "A fall in mass gives a negative change. Divide by the initial mass and try again.", model: "Approximately −5.8%: (2.26 − 2.40) ÷ 2.40 × 100. The cylinder lost mass.", next: "challenge-loss"
    },
    "challenge-loss": {
      route: "challenge", title: "Identify water loss", intro: `<p>Comparable potato cylinders were placed in different sucrose solutions and weighed before and after soaking. These simulated means come from separate cylinders at each concentration.</p>${table}`,
      prompt: "Which result indicates a net loss of water from the potato cylinders?", kind: "choice", choices: [["gain", "+4% at 0.20 mol dm⁻³"], ["loss", "−1% at 0.30 mol dm⁻³"], ["both", "Both results"]], answer: "loss",
      hints: ["Look at the sign of each percentage change.", "A negative mass change indicates that the cylinders lost mass."], correct: "Correct. A −1% mass change is a fall in mass, consistent with net water loss from the tissue.", retry: "Consider which result shows a decrease in mass. Try again.", model: "The −1% result indicates a fall in mass, consistent with net water loss from the tissue.", next: "challenge-interpret"
    },
    "challenge-interpret": {
      route: "challenge", title: "Estimate the matching concentration", intro: `<p>Comparable potato cylinders were placed in different sucrose concentrations and weighed before and after soaking. The table shows simulated means from separate cylinders at each concentration.</p>${table}`,
      prompt: "Estimate the sucrose concentration at which the mean percentage mass change is zero. Enter a number in mol dm⁻³.", kind: "number", answer: 0.28, tolerance: 0.015,
      hints: ["Estimate the zero-change point between the neighbouring concentrations where the sign changes.", "From +4 to −1, zero is four-fifths of the way between 0.20 and 0.30 mol dm⁻³."], correct: "Correct. Zero lies four-fifths of the way from +4 to −1, so the estimate is 0.28 mol dm⁻³. This is a concentration, not a numerical water potential.", retry: "Locate the sign change and interpolate between the two neighbouring values. Try again.", model: "Approximately 0.28 mol dm⁻³: zero is four-fifths of the way between 0.20 and 0.30 mol dm⁻³. This is a concentration, not a numerical water potential.", next: "challenge-explain"
    },
    "challenge-explain": {
      route: "challenge", title: "Interpret and evaluate", intro: `<p>A student estimates that zero mean mass change occurs at 0.28 mol dm⁻³ sucrose. The estimate comes from the simulated potato data in the preceding task.</p>${table}`,
      prompt: "Explain what this estimate suggests about the tissue’s water potential and evaluate one limitation of the method. Write your answer, then review it against the criteria.", kind: "written", hints: ["For the sucrose solution, what does zero net mass change suggest about net water movement?", "Consider equilibrium, variability or measurements. Concentration is not itself a water potential."],
      criteria: "Explain the zero net movement and approximate equality of water potentials at equilibrium; distinguish concentration from water potential; identify and explain a relevant limitation.", model: "If equilibrium is reached, zero net mass change suggests the sucrose solution and potato tissue have approximately equal water potentials. The estimate 0.28 mol dm⁻³ is a concentration, not a water potential in kPa; a calibration would be needed to find that value. Incomplete equilibrium or variation between cylinders could affect the estimate. Repeats and a controlled soaking time could help assess variation or improve the comparison.", next: null
    }
  };
  const previousTask = { "learn-results": "learn-water", "revise-apply": "revise-mass", "challenge-interpret": "challenge-loss", "challenge-explain": "challenge-interpret" };
  const hintTerms = { "learn-water": ["sucrose", "sucrose"], "learn-results": ["sucrose", "sucrose"], "challenge-interpret": ["estimate", "Estimate"], "challenge-explain": ["sucrose", "sucrose"] };
  // Definitions that supply the task's reasoning are held until the learner
  // checks successfully, reviews their answer or opens the full Help.
  const wordHelpTargets = {
    "learn-water": ["osmosis", "water-potential"],
    "learn-results": ["osmosis", "water-potential"],
    "challenge-explain": ["osmosis", "water-potential"]
  };
  const routeInfo = {
    learn: { title: "Learn", description: "Build understanding of osmosis and the practical.", first: "learn-water" },
    revise: { title: "Revise", description: "Retrieve and apply the mass-change calculation.", first: "revise-mass" },
    challenge: { title: "Challenge", description: "Interpret practical data and evaluate the evidence.", first: "challenge-loss" }
  };
  const href = (id) => `#practical-3?route=${tasks[id].route}&task=${id}`;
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
  function mount(host, options = {}) {
    const route = Object.hasOwn(routeInfo, options.route) ? options.route : "learn";
    const id = tasks[options.task] && tasks[options.task].route === route ? options.task : routeInfo[route].first;
    const task = tasks[id];
    const returnTask = Object.hasOwn(tasks, options.returnTask) ? options.returnTask : null;
    const taskHref = target => href(target) + (returnTask ? `&return=${encodeURIComponent(returnTask)}` : "");
    const interpolationExample = id === "learn-results" && (returnTask === "challenge-interpret" || returnTask === "challenge-explain") ? `<p><strong>Worked example: estimate a zero-change concentration.</strong> In a different illustrative dataset, +6% at 0.10 mol dm⁻³ and −2% at 0.20 mol dm⁻³ bracket zero. Assuming a straight line between these points, zero is three-quarters of the way from +6 to −2: 0.10 + (3/4 × 0.10) = 0.175 mol dm⁻³. This is a concentration, not a numerical water potential. If equilibrium was reached, the water potential of the solution at this concentration estimates the tissue’s water potential.</p>` : "";
    const key = PREFIX + id;
    const state = read(key);
    let canSave = storageAvailable();
    const targetedTeaching = route === "revise" ? `<p>Percentage mass change = (final mass − initial mass) ÷ initial mass × 100. A gain gives a positive result and a loss gives a negative result.</p><p>For example, an illustrative change from 2.00 g to 2.10 g is (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%.</p>${teaching}` : teaching;
    const navigation = Object.entries(routeInfo).map(([name, item]) => `<a href="${taskHref(item.first)}"${name === route ? ' aria-current="page"' : ""}>${item.title}</a>`).join("");
    const optionsHTML = task.kind === "choice" ? `<fieldset><legend>${task.prompt}</legend>${task.choices.map(([value, label]) => `<label class="osm-choice"><input type="radio" name="osmosis-answer" value="${value}"${state.answer === value ? " checked" : ""}> ${label}</label>`).join("")}</fieldset>` : `<label for="osmosis-answer">${task.prompt}</label>${task.kind === "written" ? `<textarea id="osmosis-answer" rows="5">${escapeText(state.answer || "")}</textarea>` : `<input id="osmosis-answer" type="text" inputmode="decimal" autocomplete="off" value="${escapeText(state.answer || "")}">`}`;
    host.innerHTML = `<section class="osmosis-pilot" aria-labelledby="osmosis-page-heading"><div class="osm-heading"><p>${routeInfo[route].description}</p><a href="#topic-a2">Back to topic</a></div><nav class="osm-routes" aria-label="Learning routes">${navigation}</nav>${returnTask ? `<p class="osm-return"><a href="${href(returnTask)}">Return to question</a></p>` : ""}<section class="osm-task" aria-labelledby="osm-task-heading"><p class="osm-eyebrow">${routeInfo[route].title}</p><h2 id="osm-task-heading" tabindex="-1">${task.title}</h2>${previousTask[id] ? `<p class="osm-back"><a href="${taskHref(previousTask[id])}">Back: ${tasks[previousTask[id]].title}</a></p>` : ""}${task.intro}${interpolationExample}<form novalidate>${optionsHTML}<div class="osm-actions"><button type="submit" class="osm-primary"${task.kind === "written" ? "" : ' aria-label="Check answer"'}>${task.kind === "written" ? "Review answer" : "Check"}</button><button type="button" class="osm-quiet osm-hint">Hint</button></div><p class="sr-only osm-hint-status" role="status" aria-live="polite"></p><div class="osm-hints"></div><div class="osm-help-slot" aria-live="polite"></div><div class="osm-feedback" role="status" aria-live="polite"></div></form><details class="osm-teaching"><summary>${route === "revise" ? "Revisit percentage change and water potential" : "Revisit water potential"}</summary>${targetedTeaching}<p>Close this explanation to return to your response.</p></details><p class="osm-storage" role="status">${canSave ? "Responses are saved in this browser tab while you work." : "Your response is kept on this page only. Keep this page open to avoid losing it; use the explanation above without leaving the task."}</p><div class="osm-next"></div></section></section>`;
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
      if (canSave && !save(key, state)) { canSave = false; storage.textContent = "Your response could not be saved. Keep this page open to avoid losing it; use the explanation above without leaving the task."; }
    }
    function updateWordHelp(completed) {
      const targets = wordHelpTargets[id] || [];
      window.ALevelVocabulary?.setAssessment(form, completed ? { completed: true } : {
        incidental: ["sucrose", "solute", "estimate", ...(["osmosis", "water-potential"].filter(term => !targets.includes(term)))],
        targets
      });
    }
    updateWordHelp(state.helpViewed === true);
    function reteachURL() {
      const teachTask = route === "revise" || id === "challenge-interpret" || id === "challenge-explain" ? "learn-results" : "learn-water";
      return `#practical-3?route=learn&task=${teachTask}&return=${encodeURIComponent(returnTask || id)}`;
    }
    function syncHelpContinuation() {
      const helpContinuation = hints.querySelector(".osm-help-continuation");
      if (helpContinuation) helpContinuation.hidden = !!next.querySelector("a");
    }
    function offerNext() {
      form.querySelector('button[type="submit"]').classList.replace("osm-primary", "osm-quiet");
      next.innerHTML = task.next ? `<a class="osm-primary osm-next-link" href="${taskHref(task.next)}">Continue: ${tasks[task.next].title}</a>` : `<p>You have reached the end of this route. <a href="${returnTask ? href(returnTask) : "#topic-a2"}">${returnTask ? "Return to original question" : "Return to the topic"}</a> or choose another route above.</p>`;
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
      const reteach = document.createElement("a");
      reteach.textContent = "Reteach";
      reteach.href = reteachURL();
      hints.append(reteach);
      const continuation = document.createElement("p");
      continuation.className = "osm-help-continuation";
      continuation.append("You can revise your response or ");
      const onward = document.createElement("a");
      onward.href = task.next ? taskHref(task.next) : returnTask ? href(returnTask) : "#topic-a2";
      onward.textContent = task.next ? `Continue: ${tasks[task.next].title}` : returnTask ? "return to original question" : "return to the topic";
      continuation.append(onward, ".");
      hints.append(continuation);
      syncHelpContinuation();
    }
    function showHelpButton() {
      const help = document.createElement("button");
      help.type = "button";
      help.className = "osm-quiet osm-help";
      help.textContent = "Help (shows answer explanation)";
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
      const remaining = Math.max(0, Math.min(10000, 10000 - (Date.now() - state.hintOpenedAt)));
      if (remaining === 0) showHelpButton();
      else helpTimer = window.setTimeout(showHelpButton, remaining);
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
      let text = value.trim().replace(/−/g, "-");
      if (text.endsWith("%")) {
        if (route !== "revise") return null;
        text = text.slice(0, -1).trim();
      }
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
      const number = Number(text);
      return Number.isFinite(number) ? number : null;
    }
    function isCorrect(value) {
      if (task.kind === "choice") return value === task.answer;
      const n = parseNumber(value);
      return n !== null && Math.abs(n - task.answer) <= task.tolerance + 1e-9;
    }
    function renderFeedback(outcome) {
      clearFeedback();
      feedback.dataset.outcome = outcome;
      if (outcome === "review") {
        feedback.innerHTML = `<p><strong>Review answer.</strong> Compare your response with these criteria; the site has not marked your writing.</p><p>${task.criteria}</p><p><strong>Model:</strong> ${task.model}</p>`;
      } else if (outcome === "revealed") {
        feedback.innerHTML = task.kind === "written" ? `<p><strong>Model answer:</strong> ${task.model}</p><p>Your response has not been marked by the site.</p>` : `<p><strong>Answer:</strong> ${task.model}</p>`;
      } else {
        feedback.textContent = outcome === "correct" ? task.correct : "Not quite. " + task.retry;
        if (outcome === "retry") {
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
    if (savedOutcome === "revealed" || (task.kind === "written" && savedOutcome === "review" && savedValue) || (task.kind !== "written" && savedValue && ((savedOutcome === "correct" && isCorrect(savedValue)) || (savedOutcome === "retry" && !isCorrect(savedValue))))) {
      renderFeedback(savedOutcome);
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      const value = answer().trim();
      if (!value) { feedback.dataset.outcome = "notice"; feedback.textContent = "Enter or select an answer first. You can also use a hint."; return; }
      if (task.kind === "number" && parseNumber(value) === null) {
        feedback.dataset.outcome = "notice";
        feedback.textContent = route === "revise" ? "Enter a number for the percentage change; the % sign is optional." : "Enter a number in mol dm⁻³ without a % sign or other unit.";
        return;
      }
      state.feedbackOutcome = task.kind === "written" ? "review" : isCorrect(value) ? "correct" : "retry";
      remember();
      renderFeedback(state.feedbackOutcome);
    });
    return () => { if (helpTimer !== null) window.clearTimeout(helpTimer); };
  }
  window.OsmosisPilot = { mount };
})();
