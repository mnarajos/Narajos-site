import { topics as originalTopics } from "./diagram-practice-data.js";
import { depthTopics } from "./diagram-depth-data.js";
const topics = {...originalTopics, ...depthTopics};
let choiceGroupId = 0;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, handler, className) {
  const node = el("button", text, className);
  node.type = "button";
  if (handler) node.addEventListener("click", handler);
  return node;
}

function status() {
  const node = el("p", "", "dp-status");
  node.setAttribute("role", "status");
  return node;
}

const callouts = {
  "skin-warm": [[118, 51], [440, 318], [454, 167]],
  "cycle-curves": [[400, 60], [130, 96], [498, 121]],
  "screening-grid": [[150, 180], [508, 180], [150, 280], [508, 280]],
  "simple-distillation": [[64, 73], [377, 87], [525, 313]],
  "glass-ray": [[58, 104], [407, 189], [545, 282], [156, 201]],
  "synapse-rest": [[530, 100], [530, 218], [530, 300]],
  "trolley-force": [[71, 55], [365, 55], [420, 270]],
  "inheritance-grid": [[252, 119], [416, 119], [252, 247], [416, 247]],
  "breath-in": [[355, 47], [58, 218], [432, 332]],
  airway: [[72, 48], [272, 65], [492, 275]],
  cuff: [[224, 47], [382, 126], [536, 316]],
  cast: [[220, 56], [309, 285], [475, 252]],
  antibody: [[84, 124], [222, 47], [388, 286]],
  filtration: [[154, 167], [420, 163], [425, 310]],
  "circuit-open": [[255, 140], [545, 192], [160, 190]],
  "gas-syringe": [[513, 95], [34, 72], [276, 57]],
  "iv-circuit": [[548, 112, "bare"], [300, 316, "bare"], [300, 124, "bare"]],
  electrolysis: [[154, 119], [460, 121], [326, 309]],
  leaf: [[128, 64], [421, 177], [420, 420, null, [320, 330]], [500, 54]],
  phloem: [[81, 190], [498, 161], [277, 233], [540, 309]],
  nephron: [[70, 55], [254, 50], [345, 52], [553, 268]],
  "sarcomere-long": [[97, 44], [67, 275], [329, 85]],
  insulation: [[80, 70], [535, 65], [535, 270]],
  quadrats: [[67, 174], [217, 314], [517, 32]]
};

function svgElement(name, attributes) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function draw(state, marks = [], tools = {}) {
  const figure = el("figure", "", "dp-figure");
  const stage = el("div", "", "dp-stage");
  // Keep the 44px pore callout below the leaf without covering the tissue.
  const height = state[0] === "leaf" ? 480 : 360;
  const image = el("img");
  image.src = "/assets/practice-diagrams/" + state[0] + ".svg";
  image.alt = state[3];
  image.loading = "lazy";
  image.width = 600;
  image.height = height;
  stage.append(image);
  const leaders = svgElement("svg", { viewBox: "0 0 600 " + height, "aria-hidden": "true", class: "dp-leaders" });
  stage.append(leaders);
  for (const [key, part, node] of marks) {
    // Parts are keyed A, B, C… or, where letters would clash with circuit symbols, 1, 2, 3….
    const [x, preferredY, bare, bend] = callouts[state[0]][/^\d+$/.test(key) ? Number(key) - 1 : key.charCodeAt(0) - 65];
    const y = Math.max(50, Math.min(height - 25, preferredY));
    // "bare" markers sit beside their part with no label line, e.g. in circuits, where a line could be mistaken for a wire.
    if (bare !== "bare") leaders.append(bend
      ? svgElement("path", { d: `M${x} ${y}L${bend[0]} ${bend[1]}L${part.x} ${part.y}` })
      : svgElement("line", { x1:x, y1:y, x2:part.x, y2:part.y }));
    node.classList.add("dp-marker");
    node.style.left = (x / 6) + "%";
    node.style.top = (y / (height / 100)) + "%";
    if (node.tagName === "BUTTON") {
      node.dataset.target = key;
      node.setAttribute("aria-label", key + ". " + part.cue);
    } else {
      node.setAttribute("aria-hidden", "true");
    }
    stage.append(node);
  }
  const inspect = button("Enlarge diagram", () => {
    const dialog = el("dialog", "", "dp-inspect");
    dialog.setAttribute("aria-label", "Enlarged diagram · " + state[1]);
    const close = button("Close enlarged diagram", () => dialog.close());
    const region = el("div", "", "dp-pan");
    region.tabIndex = 0;
    region.setAttribute("role","region");
    region.setAttribute("aria-label","Diagram detail. Swipe or use arrow keys to pan.");
    dialog.append(close, region);
    figure.append(dialog);
    const moved = [];
    function move(node, target) {
      if (!node) return;
      const placeholder = document.createComment("diagram position");
      node.before(placeholder);
      moved.push([node,placeholder]);
      target.append(node);
    }
    move(stage, region);
    move(tools.bank, dialog);
    move(tools.check, dialog);
    move(tools.report, dialog);
    dialog.addEventListener("close", () => {
      for (const [node,placeholder] of moved) placeholder.replaceWith(node);
      dialog.remove();
      inspect.focus();
    }, {once:true});
    dialog.showModal();
    region.focus();
  });
  if (state[0] === "screening-grid") {
    figure.classList.add("dp-screening");
    figure.tabIndex = 0;
    figure.setAttribute("role", "region");
    figure.setAttribute("aria-label", "Screening results diagram; scroll horizontally if needed");
    figure.append(el("p", "Scroll across to view all columns if needed.", "dp-scroll-hint"));
  }
  figure.append(stage, inspect);
  return figure;
}

function buildModel(topic) {
  const section = el("section", "", "dp-model");
  const toggle = el("div", "", "dp-states");
  const diagram = el("div");
  const description = status();
  const labels = el("dl", "", "dp-key");
  for (const [key, part] of Object.entries(topic.parts)) {
    const row = el("div");
    row.append(el("dt", key + " · " + part.name), el("dd", part.role));
    labels.append(row);
  }

  function select(i) {
    const state = topic.states[i];
    const marks = i === 0 ? Object.entries(topic.parts).map(([key, part]) => [key, part, el("span", key)]) : [];
    diagram.replaceChildren(draw(state, marks));
    description.textContent = state[2];
    labels.hidden = i !== 0;
    Array.from(toggle.children).forEach((choice, index) => choice.setAttribute("aria-pressed", String(index === i)));
  }

  if (topic.states.length > 1) {
    toggle.setAttribute("role", "group");
    toggle.setAttribute("aria-label", "Model position");
    topic.states.forEach((state, i) => toggle.append(button(state[1], () => select(i))));
    section.append(toggle);
  }
  section.append(diagram, description, labels);
  select(0);
  return section;
}

function showCorrect(report, corrected, animate) {
  report.innerHTML = window.KeystoneFeedback?.markup(corrected ? "corrected" : "correct", { animate }) ?? "Correct!";
}

function checkButton(section, report, check, solved = false) {
  const control = button("Check answer", () => {
    const result = check();
    if (typeof result === "string") {
      report.textContent = result;
      return;
    }
    if (!report.firstElementChild) {
      showCorrect(report, result.corrected && !solved, !solved);
      if (result.explanation) report.append(" " + result.explanation);
    }
    solved = true;
  }, "dp-primary");
  section.append(control, report);
  return control;
}

function makeDiagramTask(section, topic, task, report) {
  const keys = task.parts || Object.keys(topic.parts);
  const labelFor = key => task.assignments?.[key] || topic.parts[key].name;
  const storageKey = "narajos-diagram-response:v1:" + section.closest("diagram-practice").getAttribute("topic") + ":" + task.prompt;
  const signature = JSON.stringify([task.type,keys.map(key => [key,labelFor(key)]),task.answer]);
  let selected = null, receivedFeedback = false;
  const placed = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.signature === signature) {
      selected = keys.includes(saved.selected) ? saved.selected : null;
      receivedFeedback = saved.receivedFeedback === true;
      for (const [key,label] of Object.entries(saved.placed || {})) {
        if (keys.includes(key) && keys.includes(label) && ![...placed.values()].includes(label)) placed.set(key,label);
      }
    }
  } catch {}
  function save() {
    try { localStorage.setItem(storageKey,JSON.stringify({signature,selected,receivedFeedback,placed:Object.fromEntries(placed)})); } catch {}
  }
  const chips = new Map();
  const targets = new Map();
  const placements = el("ul", "", "dp-placements");
  const labelBank = el("div", "", "dp-bank");

  const marks = keys.map(key => {
    const target = button(key, () => selectTarget(key));
    targets.set(key, target);
    return [key, topic.parts[key], target];
  });

  function renderPlacements() {
    placements.replaceChildren(...keys.map(key => {
      const label = placed.get(key);
      const row = el("li", key + " · " + (label ? labelFor(label) : "empty"));
      if (label) row.append(button("Remove", () => {
        placed.delete(key);
        save();
        report.textContent = "Label removed from " + key + ".";
        renderPlacements();
        chips.get(label).focus();
      }, "dp-remove"));
      return row;
    }));
    for (const [key, target] of targets) {
      const label = placed.get(key);
      target.classList.toggle("dp-filled", Boolean(label));
      target.setAttribute("aria-label", key + ". " + topic.parts[key].cue + (label ? ". Label: " + labelFor(label) : ". Empty."));
    }
    for (const [key, chip] of chips) {
      chip.setAttribute("aria-pressed", String(key === selected));
      chip.classList.toggle("dp-used", Array.from(placed.values()).includes(key));
    }
  }

  function selectTarget(key) {
    if (task.type === "point") {
      selected = key;
      save();
      targets.forEach((target, targetKey) => target.setAttribute("aria-pressed", String(targetKey === key)));
      report.textContent = "Selected " + key + ".";
      return;
    }
    if (!selected) {
      report.textContent = "Choose a label first.";
      return;
    }
    drop(selected, key);
  }

  function drop(label, key) {
    const previousLabel = placed.get(key);
    for (const [target,value] of placed) {
      if (value !== label || target === key) continue;
      if (previousLabel) placed.set(target,previousLabel);
      else placed.delete(target);
      break;
    }
    placed.set(key, label);
    selected = null;
    save();
    report.textContent = labelFor(label) + " placed at " + key + ".";
    renderPlacements();
  }

  if (task.type === "label") {
    const hint = el("p", "Choose a label, then a letter. You can also drag a label to its letter.");
    labelBank.setAttribute("role", "group");
    labelBank.setAttribute("aria-label", "Labels");
    for (const key of [...keys.slice(1), keys[0]]) {
      const chip = button(labelFor(key), () => {
        selected = selected === key ? null : key;
        save();
        report.textContent = selected ? "Selected " + labelFor(key) + ". Choose a letter." : "Selection cleared.";
        renderPlacements();
      }, "dp-chip");
      const badge = el("span", "Selected · ", "dp-selection");
      badge.setAttribute("aria-hidden", "true");
      chip.prepend(badge);
      chips.set(key, chip);
      addDrag(chip, target => drop(key, target), section);
      labelBank.append(chip);
    }
    section.append(hint, labelBank);
  } else {
    for (const [key,target] of targets) target.setAttribute("aria-pressed", String(selected === key));
  }
  const tools = {bank: task.type === "label" ? labelBank : null, report};
  section.append(draw(topic.states[0], marks, tools));
  if (task.type === "label") {
    section.append(placements);
    renderPlacements();
  }

  // A restored correct placement may already have been checked.
  const restoredCorrect = task.type === "point" ? selected === task.answer : keys.every(key => placed.get(key) === key);
  tools.check = checkButton(section, report, () => {
    if (task.type === "point") {
      if (!selected) return "Select a letter first.";
      if (selected === task.answer) return { corrected: receivedFeedback };
      receivedFeedback = true;
      save();
      return "You chose " + selected + ". Its line points to " + topic.parts[selected].cue.toLowerCase() + ". Compare that feature with the question.";
    }
    if (placed.size < keys.length) return "Place the remaining labels first.";
    const correct = keys.filter(key => placed.get(key) === key);
    if (correct.length === keys.length) return { corrected: receivedFeedback };
    const retry = keys.filter(key => !correct.includes(key));
    receivedFeedback = true;
    save();
    return correct.length + " of " + keys.length + " correct. Recheck " + retry.join(", ") + ". At " + retry[0] +
      " you placed " + labelFor(placed.get(retry[0])) + ". Follow its line to " + topic.parts[retry[0]].cue.toLowerCase() + ".";
  }, restoredCorrect);
}

function addDrag(chip, drop, section) {
  let active = null;
  let lastDrag = -Infinity;
  chip.addEventListener("click", event => {
    if (event.detail && performance.now() - lastDrag < 250) event.stopImmediatePropagation();
  }, { capture: true });
  function position(event) {
    active.ghost.style.left = event.clientX + "px";
    active.ghost.style.top = event.clientY + "px";
  }
  function finish(event, cancelled) {
    if (!active || active.id !== event.pointerId) return;
    const ghost = active.ghost;
    active = null;
    if (!ghost) return;
    ghost.remove();
    const target = cancelled ? null : document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-target]");
    lastDrag = performance.now();
    if (target && section.contains(target)) drop(target.dataset.target);
  }
  // A genuine keyboard click has no pointer event and must never be suppressed.
  chip.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    active = { id: event.pointerId, x: event.clientX, y: event.clientY };
    chip.setPointerCapture(event.pointerId);
  });
  chip.addEventListener("pointermove", event => {
    if (!active || active.id !== event.pointerId) return;
    if (!active.ghost && Math.hypot(event.clientX - active.x, event.clientY - active.y) > 7) {
      active.ghost = el("span", chip.innerText, "dp-ghost");
      active.ghost.setAttribute("aria-hidden", "true");
      (chip.closest("dialog") || document.body).append(active.ghost);
    }
    if (active.ghost) position(event);
  });
  chip.addEventListener("pointerup", event => finish(event, false));
  chip.addEventListener("pointercancel", event => finish(event, true));
  chip.addEventListener("lostpointercapture", event => finish(event, true));
}

function makeOrder(section, task, report) {
  const bank = el("div", "", "dp-bank");
  const answer = el("ol", "", "dp-order");
  const topic = section.closest("diagram-practice").getAttribute("topic");
  const key = "narajos-diagram-order:v1:" + topic + ":" + task.prompt;
  const signature = JSON.stringify(task.items);
  let chosen = [], compared = false, checked = false;
  const correct = () => chosen.length === task.items.length && chosen.every((id,i) => id === i);
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.signature === signature && Array.isArray(saved.chosen) &&
        saved.chosen.every(i => Number.isInteger(i) && i >= 0 && i < task.items.length) &&
        new Set(saved.chosen).size === saved.chosen.length) {
      chosen = saved.chosen;
      compared = saved.compared === true;
      checked = saved.checked === true && correct();
    }
  } catch {}
  function save() {
    try { localStorage.setItem(key, JSON.stringify({signature,chosen,compared,checked})); } catch {}
  }
  function draw() {
    answer.replaceChildren();
    chosen.forEach((id,index) => {
      const row = el("li");
      row.append(el("span",task.items[id]));
      const actions = el("div", "", "dp-move");
      for (const [name,offset] of [["Earlier",-1],["Later",1],["Remove",0]]) {
        const control = button(name, () => {
          const next = index + offset;
          chosen.splice(index,1);
          if (offset) chosen.splice(next,0,id);
          checked = false;
          draw();
          save();
          report.textContent = offset ? "Moved to step " + (next+1) + "." : "Step returned to the choices.";
          if (offset) (answer.children[next].querySelector('button:not(:disabled)')).focus();
          else bank.querySelector('[data-item="'+id+'"]').focus();
        });
        control.setAttribute("aria-label",name + " · step " + (index+1));
        control.disabled = index + offset < 0 || index + offset >= chosen.length;
        actions.append(control);
      }
      row.append(actions);
      answer.append(row);
    });
    for (const control of bank.children) control.disabled = chosen.includes(Number(control.dataset.item));
  }
  const rotation = task.items.length - 1;
  for (let index=0;index<task.items.length;index++) {
    const id = (index + rotation) % task.items.length;
    const choice = button(task.items[id], () => {
      chosen.push(id);
      checked = false;
      draw();
      save();
      (bank.querySelector("button:not(:disabled)") || section.querySelector(".dp-primary")).focus();
      report.textContent = "Added step " + chosen.length + ".";
    });
    choice.dataset.item = id;
    bank.append(choice);
  }
  section.append(el("p","Choose the steps in order. Use Earlier or Later to move one."), bank, answer);
  checkButton(section, report, () => {
    if (chosen.length < task.items.length) return "Choose all the steps first.";
    const wrong = chosen.findIndex((id,index) => id !== index);
    checked = wrong === -1;
    if (!checked) compared = true;
    save();
    return checked ? { corrected: compared } : "Recheck step " + (wrong + 1) + ". Compare it with the steps immediately before and after it.";
  }, checked);
  const options = el("details");
  options.append(el("summary","Order options"),button("Start order again", () => {
    chosen = [];
    checked = false;
    draw();
    save();
    options.open = false;
    report.textContent = "Order cleared. Choose the first step.";
    bank.querySelector("button").focus();
  }));
  section.append(options);
  draw();
  if (checked) showCorrect(report, false, false);
}

function makeCheck(section, task, report) {
  if (task.type === "order") return makeOrder(section, task, report);
  let receivedFeedback = false;
  const storageKey = "narajos-diagram-response:v1:" + section.closest("diagram-practice").getAttribute("topic") + ":" + task.prompt;
  const signature = JSON.stringify([task.type, task.options, task.answer, task.points]);
  let saved = null;
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    if (value?.signature === signature) saved = value;
  } catch {}
  if (task.type === "choice") {
    const options = el("div", "", "dp-answers");
    options.setAttribute("role", "radiogroup");
    options.setAttribute("aria-labelledby", section.closest(".dp-question").querySelector("summary").id);
    const name = "dp-choice-" + ++choiceGroupId;
    let selected = Number.isInteger(saved?.selected) && saved.selected >= 0 && saved.selected < task.options.length ? saved.selected : null;
    receivedFeedback = saved?.receivedFeedback === true;
    let checked = saved?.checked === true && selected === task.answer;
    function saveChoice() {
      try { localStorage.setItem(storageKey, JSON.stringify({signature, selected, receivedFeedback, checked})); } catch {}
    }
    task.options.forEach((option, i) => {
      const choice = el("label");
      const input = el("input");
      input.type = "radio";
      input.name = name;
      input.checked = selected === i;
      input.addEventListener("change", () => {
        selected = i;
        checked = false;
        saveChoice();
        report.textContent = "";
      });
      choice.append(input, el("span", option));
      options.append(choice);
    });
    section.append(options);
    checkButton(section, report, () => {
      if (selected === null) return "Choose an answer first.";
      if (selected === task.answer) {
        checked = true;
        saveChoice();
        return { corrected: receivedFeedback, explanation: task.feedback };
      }
      receivedFeedback = true;
      checked = false;
      saveChoice();
      return "Recheck “" + task.options[selected] + "”. " + (task.optionFeedback?.[selected] || task.feedback);
    }, checked);
    if (checked) {
      showCorrect(report, false, false);
      report.append(" " + task.feedback);
    }
    return;
  }
  const field = el("label", "", "dp-field");
  const cue = el("span", task.type === "number" ? "Your answer in " + task.unit : "Write your explanation");
  const input = el(task.type === "number" ? "input" : "textarea");
  if (task.type === "written") cue.className = "dp-write";
  field.append(cue, input);
  section.append(field);
  if (task.type === "number") {
    input.inputMode = "decimal";
    checkButton(section, report, () => {
      const value = input.value.trim().replace("−", "-");
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return "Enter a number in " + task.unit + ".";
      if (Number(value) === task.answer) return { corrected: receivedFeedback };
      receivedFeedback = true;
      return "Recheck " + value + " " + task.unit + ". " + task.feedback;
    });
    return;
  }
  input.rows = 3;
  input.value = typeof saved?.value === "string" ? saved.value : "";
  const points = el("ul", "", "dp-model-points");
  points.hidden = !(saved?.pointsShown === true && input.value.trim());
  points.replaceChildren(...task.points.map(point => el("li", point)));
  function saveWriting() {
    try { localStorage.setItem(storageKey, JSON.stringify({signature, value: input.value, pointsShown: !points.hidden})); } catch {}
  }
  input.addEventListener("input", saveWriting);
  section.append(button("Compare with explanation points", () => {
    if (!input.value.trim()) {
      report.textContent = "Write your explanation first.";
      input.focus();
      return;
    }
    points.hidden = false;
    saveWriting();
    report.textContent = "Check your explanation against the points below.";
  }), report, points);
}

class DiagramPractice extends HTMLElement {
  connectedCallback() {
    const topic = topics[this.getAttribute("topic")];
    if (!topic || this.dataset.mounted) return;
    this.dataset.mounted = "true";
    this.classList.add("dp-practice");
    const overview = el("div", "", "dp-overview");
    overview.append(el("h2", topic.title), el("p", topic.cue));
    const study = buildModel(topic);
    this.id ||= "activity-" + this.getAttribute("topic");
    this.append(overview, study);
    if (location.hash === "#" + this.id || new URLSearchParams(location.search).get("activity") === this.getAttribute("topic")) {
      requestAnimationFrame(() => this.isConnected && this.scrollIntoView({block:"start"}));
    }
    const limit = Number(this.getAttribute("question-limit")) || topic.questions.length;
    for (const task of topic.questions.slice(0, limit)) {
      const question = el("details", "", "dp-question");
      // Keep the original prompt in the storage key so saved placements survive.
      const summary = el("summary", task.type === "label" && !task.assignments ? "Label the diagram." : task.prompt);
      summary.id = "dp-question-" + ++choiceGroupId;
      question.append(summary);
      const content = el("div", "", "dp-question-body");
      const report = status();
      question.append(content);
      question.addEventListener("toggle", () => {
        if (question.open) {
          for (const other of this.querySelectorAll(".dp-question[open]")) if (other !== question) other.open = false;
        }
      });
      this.append(question);
      if (task.showDiagram) {
        content.append(draw(topic.states[0]));
      }
      if (["label", "point"].includes(task.type)) makeDiagramTask(content, topic, task, report);
      else makeCheck(content, task, report);
    }
  }
}

customElements.define("diagram-practice", DiagramPractice);
