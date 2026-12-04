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
      const attr = choice.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
      const changed = choice.getAttribute(attr) !== "true";
      for (const button of question.querySelectorAll("button[data-feedback]")) {
        button.setAttribute(attr, String(button === choice));
        if (attr === "aria-checked") button.tabIndex = button === choice ? 0 : -1;
      }
      if (changed) status.textContent = "";
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }

    const selected = question.querySelector('button[data-feedback][aria-pressed="true"], button[data-feedback][aria-checked="true"]');
    if (!selected) {
      status.textContent = "Choose an answer before checking.";
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }
    if (!selected.hasAttribute("data-correct")) {
      status.textContent = selected.dataset.feedback;
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }
    status.innerHTML = window.KeystoneFeedback?.markup("correct", {
      key: question.querySelector("h3").textContent,
      animate: !solved.has(question)
    }) ?? "Correct.";
    status.append(" ", selected.dataset.feedback);
    solved.add(question);
    question.dispatchEvent(new Event("ks3-check-change"));
  });

  document.addEventListener("keydown", event => {
    const choice = event.target.closest('button[data-feedback][role="radio"]');
    if (!choice || !["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) return;
    const buttons = [...choice.closest('[role="radiogroup"]').querySelectorAll('button[data-feedback][role="radio"]')];
    const direction = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
    const next = buttons[(buttons.indexOf(choice) + direction + buttons.length) % buttons.length];
    event.preventDefault(); next.focus(); next.click();
  });
})();
