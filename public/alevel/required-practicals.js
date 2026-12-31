(function () {
  "use strict";

  const activities = new Map();
  const loads = new Map();
  const modules = [
    "methods", "observations", "methods", "methods", "observations", "observations",
    "chromatography", "mechanisms", "mechanisms", "simulations", "methods", "simulations"
  ];
  let fieldId = 0;

  function load(number) {
    const name = modules[number - 1];
    if (loads.has(name)) return loads.get(name);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/alevel/practical-" + name + ".js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        loads.delete(name);
        reject(new Error("Could not load the practical activity"));
      };
      document.head.append(script);
    });
    loads.set(name, promise);
    return promise;
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text || "";
    if (className) node.className = className;
    return node;
  }

  function disclosure(summary, content) {
    const details = element("details");
    details.append(element("summary", summary), element("p", content));
    return details;
  }

  function answerForm(host, config, field, read, evaluate, model) {
    const form = element("form", "", "rp-question rp-card");
    const actions = element("div", "", "actions");
    const check = element("button", "Check", "btn primary");
    const hint = element("button", "Hint", "btn");
    const help = element("button", "Help", "btn");
    const helpNote = element("span", "Shows and explains the answer.");
    const clue = element("p", config.hint, "rp-hint");
    const result = element("p", "", "rp-feedback");
    const announcement = element("p", "", "sr-only");
    let revised = false;
    let supported = false;
    let finished = false;
    let helpTimer = null;

    check.type = "submit";
    check.setAttribute("aria-label", "Check answer");
    hint.type = help.type = "button";
    helpNote.id = "rp-help-note-" + (++fieldId);
    help.setAttribute("aria-describedby", helpNote.id);
    clue.setAttribute("data-word-help-text", "");
    clue.hidden = help.hidden = helpNote.hidden = true;
    result.setAttribute("role", "status");
    announcement.setAttribute("aria-live", "polite");
    actions.append(check, hint, help, helpNote);
    form.append(field, actions, clue, announcement, result);
    host.append(form);

    function setVocabulary() {
      window.ALevelVocabulary?.setAssessment(form, finished ? { completed: true } : {
        targets: config.wordHelp?.targets,
        incidental: supported ? config.wordHelp?.incidental : [],
      });
    }
    setVocabulary();

    function continueAfterHelp() {
      const activity = form.closest("#rp-activity");
      if (!activity) return;
      const forms = [...activity.querySelectorAll(".rp-question")];
      const next = forms.slice(forms.indexOf(form) + 1).find(question => question.getClientRects().length);
      if (next) {
        const advance = element("button", "Continue", "btn primary");
        advance.type = "button";
        advance.addEventListener("click", () => {
          const destination = next.querySelector("input:not([disabled])") || next;
          if (destination === next) next.tabIndex = -1;
          destination.focus();
        });
        form.append(advance);
      } else {
        const onward = element("a", "Continue to Revise", "btn primary");
        onward.href = "#practical-" + activity.dataset.practicalNumber + "?route=revise";
        form.append(onward);
      }
    }

    function finish(message, status, marker = "") {
      finished = true;
      if (helpTimer !== null) window.clearTimeout(helpTimer);
      help.hidden = helpNote.hidden = true;
      setVocabulary();
      result.dataset.outcome = status;
      result.innerHTML = marker;
      result.append(marker ? " " + message : message);
      for (const input of field.querySelectorAll("input")) {
        if (input.type === "radio") input.disabled = true;
        else input.readOnly = true;
      }
      check.setAttribute("aria-disabled", "true");
      hint.setAttribute("aria-disabled", "true");
    }

    hint.addEventListener("click", () => {
      if (supported || finished) return;
      supported = true;
      clue.hidden = false;
      hint.setAttribute("aria-disabled", "true");
      announcement.textContent = "Hint shown.";
      setVocabulary();
      helpTimer = window.NarajosLearningPilot.scheduleHelp(Date.now(), () => {
        helpTimer = null;
        if (finished || !form.closest("#rp-activity")) return;
        help.hidden = helpNote.hidden = false;
        announcement.textContent = "Help is available.";
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (finished) return;
      const { value, message } = read();
      if (value === null) {
        result.dataset.outcome = "missing";
        result.textContent = message;
        return;
      }
      const { correct, feedback } = evaluate(value);
      if (correct) {
        const assisted = !config.independent || supported;
        const outcome = assisted ? "supported" : revised ? "revised" : "independent";
        const marker = KeystoneFeedback.markup("correct", { key: config.prompt, animate: true });
        finish(feedback, outcome, marker);
      } else {
        revised = true;
        result.dataset.outcome = "retry";
        result.textContent = "Try again. " + feedback;
      }
    });
    help.addEventListener("click", () => {
      if (finished || help.hidden) return;
      finish("Help: " + model, "revealed");
      check.classList.remove("primary");
      continueAfterHelp();
      result.tabIndex = -1;
      result.focus();
    });
    return form;
  }

  function choice(host, config) {
    const field = element("fieldset", "", "rp-options");
    field.append(element("legend", config.prompt));
    const name = "rp-choice-" + ++fieldId;
    const inputs = NarajosOptionOrder.stable(config.options, config.prompt).map(index => {
      const option = config.options[index];
      const label = element("label");
      const input = element("input");
      input.type = "radio";
      input.name = name;
      input.value = index;
      label.append(input, element("span", option));
      field.append(label);
      return input;
    });
    const feedback = (index) => Array.isArray(config.feedback) ? config.feedback[index] : config.feedback;
    return answerForm(host, config, field, () => {
      const selected = inputs.find(input => input.checked);
      const index = selected ? Number(selected.value) : -1;
      return index < 0 ? { value: null, message: "Choose an answer first." } : { value: index };
    }, (index) => ({
      correct: index === config.correct,
      feedback: feedback(index) || "Use the evidence above to reconsider your choice."
    }), config.options[config.correct] + ". " + (feedback(config.correct) || ""));
  }

  function numberQuestion(host, config) {
    const field = element("label", "", "rp-number");
    const input = element("input");
    input.type = "text";
    input.inputMode = config.signed ? "text" : "decimal";
    input.autocomplete = "off";
    field.append(element("span", config.prompt), input);
    const read = () => {
      const parsed = NarajosAssessment.parse(input.value, config.unit ?? "", config.prompt);
      return { value: Number.isFinite(parsed.value) ? parsed.value : null, message: parsed.message };
    };
    return answerForm(host, config, field, read, (value) => {
      // Readings from a visual can vary even after rounding.
      const correct = NarajosAssessment.matches(value, config.answer, config.tolerance ?? 0);
      return { correct, feedback: correct ? config.feedback : (config.retry || "Check the reading, calculation and requested units.") };
    }, "Expected value: " + config.answer + ". " + config.feedback);
  }

  function stretch(host, prompt, model) {
    const details = element("details", "", "rp-card rp-stretch");
    const summary = element("summary");
    const marker = element("span", "", "stretch-icon");
    marker.setAttribute("aria-hidden", "true");
    summary.append(marker, document.createTextNode("Stretch"));
    const example = disclosure("Compare with a model", model);
    details.append(summary, element("p", prompt), example);
    host.append(details);
    let compared = false;
    function refreshVocabulary() {
      window.ALevelVocabulary?.setAssessment(details, { completed: !details.open || compared });
    }
    details.addEventListener("toggle", refreshVocabulary);
    example.addEventListener("toggle", () => {
      compared ||= example.open;
      refreshVocabulary();
    });
  }

  window.ALevelPracticals = {
    register(number, mount) {
      activities.set(number, mount);
    },
    async mount(number, host) {
      host.dataset.practicalNumber = number;
      host.setAttribute("aria-busy", "true");
      try {
        await load(number);
        if (!host.isConnected) return;
        host.replaceChildren();
        return activities.get(number)(host, { choice, number: numberQuestion, stretch });
      } catch (error) {
        if (!host.isConnected) return;
        console.error(error);
        host.replaceChildren(element("p", "The activity could not load. Refresh to try again."));
      } finally {
        host.removeAttribute("aria-busy");
      }
    }
  };

}());
