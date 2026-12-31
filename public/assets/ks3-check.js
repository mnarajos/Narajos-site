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
    // One help row in every lesson: Hint and Reteach side by side under Check (owner decision, 23 December 2026).
    // GCSE lesson pages already wrap the two in .catchup-help; KS3 pages do not, so wrap them here.
    for (const question of document.querySelectorAll("[data-catchup-check]")) {
      if (question.querySelector(":scope > .catchup-help")) continue;
      const hint = question.querySelector(":scope > details");
      const reteach = question.querySelector(":scope > a[aria-label^='Reteach']");
      if (!hint && !reteach) continue;
      const help = document.createElement("div");
      help.className = "catchup-help";
      (hint || reteach).before(help);
      if (hint) help.append(hint);
      if (reteach) help.append(reteach);
    }
  }

  // The checked answer is marked on the option and in the feedback box, in words and in colour.
  function mark(question, status, selected, state) {
    for (const button of question.querySelectorAll("button[data-feedback]")) button.removeAttribute("data-checked");
    status.removeAttribute("data-checked");
    if (!state) return;
    selected.setAttribute("data-checked", state);
    status.setAttribute("data-checked", state);
  }

  // A lesson restores a saved answer as plain text after a reload. Put the marks back so a restored
  // answer looks the same as a freshly checked one.
  function sync(question) {
    const status = question.querySelector("[role=status]");
    const selected = question.querySelector('button[data-feedback][aria-pressed="true"], button[data-feedback][aria-checked="true"]');
    const text = status?.textContent.trim();
    if (!status || !selected || !text || status.hasAttribute("data-checked") || /^Choose an answer/.test(text)) return;
    if (selected.hasAttribute("data-correct")) { mark(question, status, selected, "right"); return; }
    const title = document.createElement("strong");
    title.className = "ks3-feedback-title";
    title.textContent = "Not quite.";
    status.replaceChildren(title, " ", text.replace(/^\s*Not quite[.!:,]?\s*/i, ""));
    mark(question, status, selected, "wrong");
  }
  function watch() {
    for (const question of document.querySelectorAll("[data-catchup-check]")) {
      const status = question.querySelector("[role=status]");
      if (!status || status.dataset.watched) continue;
      status.dataset.watched = "true";
      new MutationObserver(() => sync(question)).observe(status, {childList: true, characterData: true, subtree: true});
      sync(question);
    }
  }
  function start() { addChecks(); watch(); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.addEventListener("load", watch);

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
      if (changed) { status.textContent = ""; mark(question, status, null, ""); }
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }

    const selected = question.querySelector('button[data-feedback][aria-pressed="true"], button[data-feedback][aria-checked="true"]');
    if (!selected) {
      mark(question, status, null, "");
      status.textContent = "Choose an answer before checking.";
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }
    if (!selected.hasAttribute("data-correct")) {
      const title = document.createElement("strong");
      title.className = "ks3-feedback-title";
      title.textContent = "Not quite.";
      // Some lessons already begin a wrong option's feedback with "Not quite."; say it once.
      status.replaceChildren(title, " ", selected.dataset.feedback.replace(/^\s*Not quite[.!:,]?\s*/i, ""));
      mark(question, status, selected, "wrong");
      question.dispatchEvent(new Event("ks3-check-change"));
      return;
    }
    status.innerHTML = window.KeystoneFeedback?.markup("correct", {
      key: question.querySelector("h3").textContent,
      animate: !solved.has(question)
    }) ?? "Correct.";
    status.append(" ", selected.dataset.feedback);
    mark(question, status, selected, "right");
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
