/* Hint, timed Help and glossary support shared by the GCSE Revise routes.
 * Each route owns its question, saved state, feedback and teaching content. */
export function createHintHelp({state, question: q, panel, hint, help, hints, hintStatus, modelAnswer, next, check, persist, syncTeachingAccess}) {
  let helpTimer = null;

  function setVocabulary() {
    const target = [];
    const incidental = state.hintOpened && q.hintTerm ? [q.hintTerm.id] : [];
    window.SiteVocabulary?.setAssessment(panel, state.correct || state.helpViewed ? {completed: true} : {incidental, targets: target});
    window.SiteVocabulary?.update();
  }

  function drawHint() {
    hints.replaceChildren();
    if (!state.hintOpened) return;
    const p = document.createElement("p"), clue = q.hint || "Look carefully at the information in the question.";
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
      // Announce the control by its visible name.
      hintStatus.textContent = help.textContent.trim() + " is available.";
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
    const answer = document.createElement("p");
    answer.textContent = (help.textContent.trim() === "Show answer" ? "Answer: " : "Help: ") + q.answer + " " + q.reasoning;
    modelAnswer.replaceChildren(answer);
    next.hidden = false;
    check.className = "school-secondary";
    syncTeachingAccess();
    setVocabulary();
    modelAnswer.focus();
  }

  return {
    showHint, showHelp, setVocabulary,
    restore() { drawHint(); setVocabulary(); updateHelp(); },
    dispose() { if (helpTimer !== null) clearTimeout(helpTimer); }
  };
}
