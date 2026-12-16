// "Back to the big question" as a written answer followed by point-by-point self-review.
// Pilot on two KS3 lessons (see docs/big-picture-question-standard.md). The pupil compares
// their own answer with the model points; nothing is marked automatically.
const storeKey = "narajos-ks3-big-question-v1";

function read() {
  try { return JSON.parse(localStorage.getItem(storeKey)) || {}; } catch { return {}; }
}
function write(all) {
  try { localStorage.setItem(storeKey, JSON.stringify(all)); } catch { /* the answer stays on the page */ }
}

export function bigQuestionReview(lessonId, points, model) {
  const all = read();
  const record = all[lessonId] ||= {};
  const save = () => write(all);
  const form = document.createElement("form");
  form.className = "ks3-big-review";
  form.noValidate = true;
  const add = (parent, tag, text = "", className = "") => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    parent.append(el);
    return el;
  };
  const label = add(form, "label", "Your answer");
  const input = add(form, "textarea");
  input.id = label.htmlFor = "ks3-big-answer";
  input.rows = 3;
  input.value = record.answer ?? record.draft ?? "";
  input.oninput = () => { record.draft = input.value; save(); };
  const message = add(form, "p", "", "ks3-big-message");
  message.setAttribute("role", "status");
  const compare = add(form, "button", "Compare with the model points", "ks3-check-button");
  compare.type = "submit";
  const review = add(form, "div", "", "ks3-big-points");
  review.hidden = true;

  function showReview(focus) {
    input.readOnly = true;
    compare.hidden = true;
    message.textContent = "";
    review.hidden = false;
    review.replaceChildren();
    const group = add(review, "fieldset");
    const legend = add(group, "legend", "Compare your answer with the model points");
    legend.tabIndex = -1;
    add(group, "p", "Go through the points one at a time. Tick each point that your answer makes.");
    const ticks = record.ticks ||= points.map(() => false);
    points.forEach((point, index) => {
      const row = add(group, "label", "", "ks3-big-point");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(ticks[index]);
      box.onchange = () => { ticks[index] = box.checked; save(); if (record.done) showResult(); };
      row.append(box, document.createTextNode(point));
    });
    const modelText = add(review, "p", "", "model");
    add(modelText, "strong", "Model answer. ");
    modelText.append(model);
    const result = add(review, "p", "", "ks3-big-result");
    result.setAttribute("role", "status");
    result.tabIndex = -1;
    const finish = add(review, "button", "Finish self-review", "ks3-check-button");
    finish.type = "button";
    function showResult() {
      const made = ticks.filter(Boolean).length;
      result.textContent = made === points.length
        ? "Self-review complete. You ticked all " + points.length + " points."
        : "Self-review complete. You ticked " + made + " of " + points.length + " points. Read the points you did not tick, then compare them with the model answer.";
      finish.hidden = true;
    }
    finish.onclick = () => { record.done = true; save(); showResult(); result.focus(); };
    if (record.done) showResult();
    if (focus) legend.focus();
  }

  form.onsubmit = event => {
    event.preventDefault();
    if (record.answer !== undefined) return;
    if (!input.value.trim()) {
      message.textContent = "Write your answer first.";
      input.focus();
      return;
    }
    record.answer = input.value;
    delete record.draft;
    save();
    showReview(true);
  };
  if (record.answer !== undefined) showReview(false);
  return form;
}
