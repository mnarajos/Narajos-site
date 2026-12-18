import {diagram, line, picture, text} from "./catchup-models.js";

// Keep transfer evidence separate from the scored checks and their historic outcomes.
const tasks = {
  "fair-tests": ["Two groups compare how ramp height affects the distance a toy car travels. Name what to change, what to measure and one control. Explain why that control matters.", "Identify ramp height and distance travelled. Connect a named control to a possible effect on distance.", "Change ramp height and measure distance travelled from the ramp. Release the same car without pushing so a different starting push cannot explain a longer distance."],
  "separating-techniques": ["Write three steps, in order, to recover salt and gravel from a dry mixture. Why must filtration happen before evaporation?", "Dissolve the salt, separate the gravel, then recover the salt. Explain where the salt is after filtration.", "Add water and stir. Filter off the gravel. Evaporate water from the filtrate to recover salt. Evaporating first would leave salt mixed with gravel again."],
  "cell-structures": ["A gland cell releases large amounts of a protein. Use the cell diagram to name a structure it needs in large numbers and explain why.", "Name ribosomes and link protein synthesis to the cell’s function.", "Many ribosomes allow the cell to synthesise the proteins it secretes."],
  "amylase-endpoint": ["Equal starch samples first test negative at 25 s and 50 s. Calculate the reciprocal time for the faster reaction.", "s⁻¹", 0.04, "Use the shorter endpoint time. Divide 1 by that time in seconds."],
  "quadrat-evidence": ["Look at the meadow diagram. What population can the quadrats describe? Explain how you would estimate density across the whole meadow.", "Identify the sampled habitat and explain how to include the interior without choosing sites by eye.", "All the quadrats sample the stream edge. Use random coordinates throughout the meadow and divide the total count by the total area sampled."],
  "electrode-evidence": ["With inert electrodes, a gas from aqueous copper sulfate relights a glowing splint. Identify the gas and electrode. Explain why bubbles alone are weaker evidence.", "Name oxygen and the positive anode. Explain what the test distinguishes.", "The gas is oxygen from the positive anode. Several gases form bubbles, but oxygen relights a glowing splint."],
  "motion-graphs": ["On a velocity–time graph a straight segment joins (2 s, 9 m/s) to (6 s, 3 m/s). Calculate its gradient, including the sign.", "m/s²", -1.5, "Subtract the starting velocity from the final velocity. Divide by elapsed time, not the final clock reading."],
  "spring-evidence": ["A spring extends 4, 8 and 15 mm at 1, 2 and 3 N. A pupil says the final point proves permanent deformation. Correct the claim using a number and a further measurement.", "Compare 15 mm with the proportional prediction. Describe an unloaded-length test.", "Proportional extension would be 12 mm at 3 N. The 15 mm reading shows a departure from proportionality. Remove the load and compare the length with the original to test for permanent extension."]
};

// The model answer of each written task as separate points for point-by-point self-review.
// Each point is a claim a full answer makes; the student ticks the ones their answer made.
const points = {
  "fair-tests": ["Change the ramp height.", "Measure the distance the car travels.", "Name one thing to keep the same, such as releasing the same car without pushing.", "Explain how that thing could change the distance if it were not kept the same."],
  "separating-techniques": ["Add water and stir to dissolve the salt.", "Filter to separate the gravel.", "Evaporate the water from the filtrate to recover the salt.", "Evaporating first would leave the salt mixed with the gravel."],
  "cell-structures": ["The structure is the ribosome.", "Ribosomes synthesise (make) proteins.", "The cell needs many ribosomes because it releases large amounts of protein."],
  "quadrat-evidence": ["The quadrats describe only the stream edge.", "Place quadrats using random coordinates throughout the meadow.", "Divide the total count by the total area sampled."],
  "electrode-evidence": ["The gas is oxygen.", "It forms at the positive electrode (the anode).", "Several gases form bubbles, so bubbles alone do not identify the gas.", "Relighting a glowing splint is the test for oxygen."],
  "spring-evidence": ["Proportional extension would be 12 mm at 3 N.", "The 15 mm reading shows the extension is no longer proportional. It does not prove permanent deformation.", "Remove the load and compare the length with the original length."]
};

export function applicationStatus(id, record = {}) {
  if (!Object.hasOwn(tasks,id)) return null;
  const outcomes = {
    independent: "Application complete", supported: "Application complete",
    attempted: "Written response saved · compare with the model",
    "self-reviewed": "Written response self-reviewed"
  };
  return outcomes[record.outcome] || (record.draft || record.helped ? "Application in progress" : "Application ready to try");
}

export function appendTransfer(host, id, state, save, evidence) {
  const task = tasks[id];
  if (!task) return false;
  const record = state.transfer20 ||= {};
  const form = document.createElement("form");
  const add = (tag, value) => {
    const el = document.createElement(tag);
    el.textContent = value;
    form.append(el);
    return el;
  };
  const numeric = typeof task[2] === "number";
  add("h4", "Try it yourself");
  const progress = add("p", applicationStatus(id,record));
  function saveApplication() {
    progress.textContent = applicationStatus(id,record);
    save();
  }
  if (id === "quadrat-evidence" || id === "cell-structures") {
    const figure = evidence?.();
    if (figure) {
      if (id === "cell-structures") figure.style.marginInline = "0";
      form.append(figure);
    }
  }
  if (id === "motion-graphs") {
    const axes = line(48,24,48,132)+line(48,132,260,132);
    const points = line(108,42,228,102)+line(108,42,108,132,undefined,1,"4 3")+
      line(48,42,108,42,undefined,1,"4 3")+line(228,102,228,132,undefined,1,"4 3")+
      line(48,102,228,102,undefined,1,"4 3");
    form.append(picture("Velocity against time", diagram("A straight line decreases from 9 metres per second at 2 seconds to 3 metres per second at 6 seconds.",
      axes+points+text(78,17,"Velocity (m/s)")+text(39,46,"9")+text(39,106,"3")+
      text(108,150,"2")+text(228,150,"6")+text(151,172,"Time (s)"), 285,180)));
  }
  const label = add("label", task[0] + (numeric ? " Answer in " + task[1] + "." : ""));
  const input = add(numeric ? "input" : "textarea", "");
  label.htmlFor = input.id = "catchup-transfer-answer";
  input.required = true;
  if (numeric) { input.type = "number"; input.step = "any"; }
  input.value = record.first ?? record.draft ?? "";
  input.readOnly = record.first !== undefined;
  input.oninput = () => { record.draft = input.value; saveApplication(); };
  const submit = add("button", numeric ? "Check" : "Show model answer");
  submit.className = "school-primary";
  const feedback = add("p", record.feedback || "");
  feedback.setAttribute("role","status");
  if (numeric) {
    feedback.className = "school-check-feedback";
    if (["independent", "supported"].includes(record.outcome)) showNumericFeedback();
    else if (record.helped) feedback.dataset.verdict = "incorrect";
  }
  function showNumericFeedback(animate = false) {
    feedback.dataset.verdict = "correct";
    feedback.innerHTML = window.KeystoneFeedback.markup(record.helped ? "corrected" : "correct", {animate});
  }
  function reviewed() {
    const made = (record.ticks || []).filter(Boolean).length;
    return "Self-review complete. You ticked " + made + " of " + points[id].length + " points. Your first answer and any revision are saved.";
  }
  function finish(focus) {
    input.readOnly = true;
    submit.hidden = true;
    if (!numeric) {
      const group = add("fieldset","");
      group.className = "self-review-points";
      const legend = document.createElement("legend");
      legend.textContent = "Compare your answer with the model points";
      const guide = document.createElement("p");
      guide.textContent = "Go through the points one at a time. Tick each point that your answer makes.";
      group.append(legend, guide);
      const ticks = record.ticks ||= points[id].map(() => false);
      points[id].forEach((point, index) => {
        const row = document.createElement("label");
        row.className = "self-review-point";
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = Boolean(ticks[index]);
        box.onchange = () => {
          ticks[index] = box.checked;
          if (record.outcome === "self-reviewed") feedback.textContent = record.feedback = reviewed();
          saveApplication();
        };
        row.append(box, document.createTextNode(point));
        group.append(row);
      });
      const modelBox = add("div","");
      modelBox.className = "model-answer";
      const modelLabel = document.createElement("p");
      modelLabel.className = "model-answer-label";
      modelLabel.textContent = "Model answer";
      const modelText = document.createElement("p");
      modelText.textContent = task[2];
      modelBox.append(modelLabel, modelText);
      const revisionLabel = add("label","Your revised explanation (optional)");
      const revision = add("textarea","");
      revision.id = revisionLabel.htmlFor = "catchup-transfer-revision";
      revision.value = record.revision || "";
      revision.oninput = () => { record.revision = revision.value; saveApplication(); };
      if (record.outcome !== "self-reviewed") {
        const done = add("button","Finish self-review");
        done.type = "button";
        done.className = "school-primary";
        done.onclick = () => {
          record.outcome = "self-reviewed";
          feedback.textContent = record.feedback = reviewed();
          done.hidden = true;
          feedback.tabIndex = -1;
          feedback.focus();
          saveApplication();
        };
      }
      if (focus) revision.focus();
    } else if (focus) { feedback.tabIndex = -1; feedback.focus(); }
  }
  form.onsubmit = event => {
    event.preventDefault();
    if (!input.value.trim() || record.first !== undefined) return;
    record.firstAttempt ??= input.value;
    if (numeric && input.valueAsNumber !== task[2]) {
      record.helped = true;
      feedback.dataset.verdict = "incorrect";
      feedback.textContent = record.feedback = task[3];
      input.focus();
    } else {
      record.first = input.value;
      record.outcome = numeric ? (record.helped ? "supported" : "independent") : "attempted";
      record.feedback = numeric ? "Correct!" : "Review the first answer you wrote. Compare it with the model, then finish your self-review.";
      if (numeric) showNumericFeedback(true);
      else feedback.textContent = record.feedback;
      finish(true);
    }
    saveApplication();
  };
  if (record.first !== undefined) finish(false);
  host.append(form);
  return true;
}
