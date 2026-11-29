(function () {
  "use strict";

  const solved = new WeakSet();

  function addChecks() {
    for (const question of document.querySelectorAll("[data-catchup-check]")) {
      const status = question.querySelector("[role=status]");
      if (!status || !question.querySelector("button[data-feedback]") || question.querySelector(".ks3-check-button")) continue;
      const check = document.createElement("button");
      check.type = "button";
      check.className = "ks3-check-button";
      check.textContent = "Check";
      status.before(check);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addChecks);
  else addChecks();

  document.addEventListener("click", (event) => {
    const choice = event.target.closest("button[data-feedback]");
    const check = event.target.closest("button.ks3-check-button");
    const question = (choice || check)?.closest("[data-catchup-check]");
    if (!question) return;
    const status = question.querySelector("[role=status]");

    if (choice) {
      const changed = choice.getAttribute("aria-pressed") !== "true";
      for (const button of question.querySelectorAll("button[data-feedback]")) {
        button.setAttribute("aria-pressed", String(button === choice));
      }
      if (changed) status.textContent = "";
      return;
    }

    const selected = question.querySelector('button[data-feedback][aria-pressed="true"]');
    if (!selected) {
      status.textContent = "Choose an answer before checking.";
      return;
    }
    if (!selected.hasAttribute("data-correct")) {
      status.textContent = selected.dataset.feedback;
      return;
    }
    status.innerHTML = window.KeystoneFeedback?.markup("correct", {
      key: question.querySelector("h3").textContent,
      animate: !solved.has(question)
    }) ?? "Correct.";
    status.append(" ", selected.dataset.feedback);
    solved.add(question);
  });
})();
