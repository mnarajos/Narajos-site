import "./option-order.js";
import { curriculum, motionLessons, extraChecks, rampAngleQuestion, bigPictureAnswers, bigPictureSteps, bigPicturePoints, tryItPoints } from "./ks3-lessons.js";
import { bigQuestionReview, modelAnswerBox, modelPointTicks } from "./ks3-big-question-review.js";
import { homeActivity } from "./ks3-home-activities.js";
import { recallFor, linkForward } from "./ks3-connections.js";
import { ks3TakeHomeBox } from "./ks3-take-home.js";
import { scienceParagraph } from "./ks3-words.js";
import { lessonParagraphs } from "./gcse-equations.js";
import { explore } from "./ks3-explorations.js";
import { fairTestPractice, fairTestPlan } from "./ks3-fair-tests.js";
import { addKS3Journey } from "./school-catchup-ks3.js";
import { ks3CatchupModel, sittingStill } from "./ks3-catchup-models.js";
import { separationOrder } from "./separation-order.js";
import { ks3ExplanationVisuals, ks3StepVisuals } from "./ks3-step-visuals.js";
import { particleAnimations } from "./ks3-particle-animations.js";
import { photo } from "./catchup-photos.js";
import { ks3Photo } from "./ks3-photos.js";

const illustrations = {
  "fair-tests": ["ramps", "The same toy car on a low ramp and a higher ramp."],
  "the-body": ["oxygen-route", "Oxygen passes from the lungs into the blood, which carries it to muscle cells."],
  reproduction: ["flower", "Cross-section of a flower showing pollen moving from an anther to a stigma, with an ovule below."],
  "chemical-reactions": ["reaction-flask", "A flask with a stopper in place before mixing and while gas bubbles form. Both pictures show a closed flask."],
  "separating-techniques": ["filtration", "A mixture of sand and salt water is poured through filter paper. Sand collects in the paper. The salt solution passes through into the beaker."],
  "earth-structure": ["rock-samples", "Sample A has bands with separate rounded grains. Sample B has interlocking angular crystals."],
  photosynthesis: ["photosynthesis", "Light, carbon dioxide, and water reach the leaf. The leaf makes glucose. Oxygen leaves."],
  metals: ["displacement", "A grey iron strip in blue solution. A reddish coating appears on the immersed part of the strip and the solution becomes paler."]
};

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const node = element("a", text);
  node.href = href;
  return node;
}

const activityLabels = {
  "energy-transfers": "Energy transfers",
  "work-done": "Work done",
  "journey-speed": "Speed",
  "balanced-moments": "Moments",
  "/ks3/particles/": "Gas pressure"
};
const activityName = topic => activityLabels[topic.id || topic.href] || topic.unit;

// Keep each year in the order provided by the lesson catalogue.
function topicsForYear(year) {
  return year === "8" ? [...curriculum[year], ...motionLessons] : curriculum[year];
}

function topicItem(topic) {
  const item = element("li");
  const url = new URL(topic.href || "/ks3/lesson/?topic=" + topic.id, location.origin);
  url.searchParams.set("guided", "1");
  const lessonLink = link("", url.pathname + url.search);
  lessonLink.append(element("strong", activityName(topic)));
  item.append(lessonLink);
  return item;
}

for (const list of document.querySelectorAll("[data-ks3-year]")) {
  const year = list.dataset.ks3Year;
  for (const topic of topicsForYear(year)) list.append(topicItem(topic));
}

const finderHost = document.querySelector("[data-ks3-year]") && document.getElementById("main");
if (finderHost && window.NarajosTopicFinder) {
  const entries = ["7", "8"].flatMap(year => topicsForYear(year).map(topic => {
    const url = new URL(topic.href || "/ks3/lesson/?topic=" + topic.id, location.origin);
    url.searchParams.set("guided", "1");
    return {key: year + "." + (topic.id || topic.href), group: year, groups: [year], title: activityName(topic),
      context: "Year " + year + (topic.title ? " · " + topic.title : ""), keywords: String(topic.id || "").replaceAll("-", " "),
      actions: [["Learn", url.pathname + url.search]]};
  }));
  // On the course front the years come first; search sits last, under its own label.
  finderHost.insertAdjacentHTML("beforeend", '<div class="cf-front"><p class="cf-label">Looking for something?</p>' +
    window.NarajosTopicFinder.markup + '</div>');
  window.NarajosTopicFinder.mount(finderHost, {groups: [{id: "7", label: "Year 7"}, {id: "8", label: "Year 8"}], entries});
}

function openLinkedYear() {
  const match = /^#year-(7|8)$/.exec(location.hash);
  if (match) document.querySelector(`[data-ks3-year="${match[1]}"]`)?.closest("details")?.setAttribute("open", "");
}
openLinkedYear();
window.addEventListener("hashchange", openLinkedYear);


function disclosure(label, ...contents) {
  const details = element("details");
  details.append(element("summary", label), ...contents);
  return details;
}

function renderTable(visual) {
  const table = element("table");
  table.append(element("caption", visual.caption));
  const header = table.createTHead().insertRow();
  for (const name of visual.headers) {
    const cell = element("th", name);
    cell.scope = "col";
    header.append(cell);
  }
  const body = table.createTBody();
  for (const row of visual.rows) {
    const tr = body.insertRow();
    for (const value of row) tr.insertCell().textContent = value;
  }
  const wrapper = element("div", "", "writing-data");
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-label", visual.caption);
  wrapper.append(table);
  return wrapper;
}

function renderParticles(layout) {
  const positions = {
    solid: [[37, 64], [50, 64], [63, 64], [37, 78], [50, 78], [63, 78], [37, 92], [50, 92], [63, 92]],
    liquid: [[19, 92], [32, 92], [45, 92], [58, 92], [71, 92], [25, 80], [38, 77], [51, 80], [65, 79]],
    gas: [[14, 14], [88, 14], [48, 25], [23, 48], [77, 50], [55, 63], [14, 83], [42, 91], [87, 85]]
  };
  const panel = element("div", "", "ks3-particle-box");
  panel.setAttribute("role", "img");
  panel.setAttribute("aria-label", {
    solid: "Nine particles close together in regular rows",
    liquid: "Nine closely packed particles in an irregular group at the bottom",
    gas: "Nine particles spread around the whole container"
  }[layout]);
  for (const [x, y] of positions[layout]) {
    const dot = element("span");
    dot.style.left = x + "%";
    dot.style.top = y + "%";
    panel.append(dot);
  }
  return panel;
}

function svgCircuit(closed, neutralLamp = false) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 160 98");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", closed
    ? "A closed switch joins the wires in the loop"
    : "An open switch leaves a gap between the wires in the loop");
  function draw(tag, attributes) {
    const shape = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, value);
    svg.append(shape);
  }
  draw("path", { d: "M75 15H24V77H52 M69 77H136V57 M136 35V15H87 M75 1V29 M87 7V23", fill: "none", stroke: "currentColor", "stroke-width": 2 });
  draw("path", { d: closed ? "M52 77H69" : "M52 77L68 63", fill: "none", stroke: "currentColor", "stroke-width": 2 });
  for (const cx of [52, 69]) draw("circle", { cx, cy: 77, r: 2.5, fill: "#fff", stroke: "currentColor", "stroke-width": 1.5 });
  draw("circle", { cx: 136, cy: 46, r: 11, fill: closed && !neutralLamp ? "#ffdf82" : "#f7faf8", stroke: "currentColor", "stroke-width": 2 });
  draw("path", { d: "M128 38L144 54 M128 54L144 38", fill: "none", stroke: "currentColor", "stroke-width": 2 });
  return svg;
}

function renderIllustration(id) {
  const figure = element("figure", "", "ks3-illustration");
  const [file, description] = illustrations[id];
  const image = element("img");
  image.src = "/assets/ks3-diagrams/" + file + ".svg";
  image.alt = description;
  figure.append(image);
  return figure;
}

// Map explanations to the existing evidence that actually shows the idea.
// Lessons that teach an equation show it on a card after the paragraph with this index.
const ks3Equations = {
  "work-done": {1: "ks3work"},
  "journey-speed": {0: "ks3speed"},
  "balanced-moments": {0: "ks3moment"}
};

// A model shown elsewhere on the page is not a substitute for a nearby figure.
function explanationVisual(lesson, index) {
  if (lesson.id === "fair-tests") {
    return index < 3 ? ks3StepVisuals["fair-tests"][index]() : ks3ExplanationVisuals["fair-tests"][2]();
  }
  if (lesson.id === "states-of-matter") {
    // The interactive graph and particles above supply the melting evidence.
    // Do not use the legacy index mapping after resequencing these paragraphs.
    return index === 0 ? particleAnimations(["solid-cool", "solid-warm"]) :
      index === 2 ? particleAnimations(["liquid"]) :
      index === 3 ? particleAnimations(["gas"]) : null;
  }
  if (lesson.id === "health-and-lifestyle") {
    return index === 0 ? ks3ExplanationVisuals["health-and-lifestyle"][0]() :
      index === 1 ? photo("broccoli-and-peppers", "Fruit and vegetables", "Broccoli and peppers. Fruit and vegetables supply vitamins, minerals and fibre.") :
      index === 3 ? photo("yogurt-pot-nutrition-label", "Protein on a food label", "A nutrition label shows how much protein a food supplies. Find the protein in 100 g of this yogurt.") : null;
  }
  const at = {
    "atoms-and-compounds": {1: () => renderVisual({...lesson.visual, reference: true})},
    forces: {0: () => {
      const figures = element("div");
      figures.append(ks3CatchupModel("forces"), lessonAnimation("own-slinky-drop"));
      return figures;
    }, 1: () => ks3CatchupModel("forces", true)},
    "the-body": {0: () => lessonAnimation("gas-exchange-alveolus"), 1: () => {
      const figures = element("div");
      figures.append(labelledIllustration("the-body", "Follow oxygen from the lungs in the blood to the muscle."), ks3CatchupModel("respiration"));
      return figures;
    }},
    "energy-transfers": {1: () => renderVisual({...lesson.visual, reference: true})},
    "acids-and-alkalis": {0: () => renderVisual({...lesson.visual, reference: true})},
    reproduction: {0: () => {
      const figures = element("div");
      figures.append(ks3CatchupModel("reproduction"), lessonAnimation("own-bumblebee-on-blossom"));
      return figures;
    }},
    "chemical-reactions": {1: () => ks3CatchupModel("chemical-reactions")},
    "light-and-sound": {0: () => {
      const figures = element("div");
      figures.append(ks3CatchupModel("light-and-sound"), lessonAnimation("own-fireworks-display"));
      return figures;
    }, 1: () => ks3CatchupModel("light-and-sound", true), 3: () => lessonAnimation("own-marmore-falls-rainbow-valley"), 4: () => lessonAnimation("own-crowd-shadows-stage-lights"), 5: () => lessonAnimation("own-fish-tank-surface-reflection")},
    space: {0: () => renderVisual(lesson.visual)},
    "journey-speed": {1: () => renderVisual({...lesson.visual, reference: true})},
    "balanced-moments": {1: () => renderVisual(lesson.visual)},
    "periodic-table": Object.fromEntries([1, 2, 3].map(index => [index, () => renderVisual({
      type: "periodic", caption: lesson.visual.panels[index - 1].label + ": one column of the periodic table", panels: [lesson.visual.panels[index - 1]]
    })])),
    "separating-techniques": {1: () => labelledIllustration("separating-techniques", "Follow the sand and the dissolved salt through the filter.")},
    "work-done": {1: () => ks3CatchupModel("work-done", true)},
    respiration: {1: () => ks3CatchupModel("respiration")},
    "earth-structure": {1: () => ks3CatchupModel("earth-structure", true)},
    electricity: {0: () => lessonAnimation("circuit-single")},
    photosynthesis: {0: () => ks3CatchupModel("photosynthesis"), 1: () => {
      const figures = element("div");
      figures.append(ks3CatchupModel("respiration", true), ks3ExplanationVisuals.photosynthesis[1]());
      return figures;
    }},
    metals: {1: () => ks3CatchupModel("metals")}
  };
  return at[lesson.id]?.[index]?.() || ks3ExplanationVisuals[lesson.id]?.[index]?.() || null;
}

// Looping animation (see lesson-animation.js). The older still diagrams stay in
// the repository; these lessons use the animation where it shows the same idea.
function lessonAnimation(name) {
  const node = element("lesson-animation");
  node.setAttribute("resource", name);
  return node;
}

function labelledIllustration(id, caption) {
  const figure = renderIllustration(id);
  figure.append(element("figcaption", caption));
  return figure;
}

function renderVisual(visual) {
  if (visual.headers) return renderTable(visual);
  const figure = element("figure", "", "ks3-diagram");
  figure.append(element("figcaption", visual.caption));
  const panels = element("div", "", "ks3-diagram-panels");
  figure.append(panels);

  switch (visual.type) {
    case "flow":
      panels.classList.add("ks3-flow");
      for (const [index, label] of visual.panels.entries()) {
        if (index > 0) {
          const arrow = element("span", "→", "ks3-flow-arrow");
          arrow.setAttribute("aria-hidden", "true");
          panels.append(arrow);
        }
        panels.append(element("div", label, "ks3-diagram-box"));
      }
      break;
    case "particles":
    case "molecules":
    case "periodic":
    case "ph":
      for (const panel of visual.panels) {
        const box = element("div", "", "ks3-diagram-box");
        box.append(element("strong", panel.label));
        if (visual.type === "particles") box.append(renderParticles(panel.layout));
        if (visual.type === "molecules") {
          const groups = element("div", "", "ks3-molecule-groups");
          for (const atoms of panel.groups) {
            const pair = element("span", "", "ks3-molecule");
            pair.setAttribute("role", "img");
            pair.setAttribute("aria-label", Array.from(atoms, (atom) => atom === "a" ? "type X atom" : "type Y atom").join(" bonded to "));
            for (const atom of atoms) {
              const symbol = element("span", atom === "a" ? "X" : "Y", "ks3-atom ks3-atom-" + atom);
              symbol.setAttribute("aria-hidden", "true");
              pair.append(symbol);
            }
            groups.append(pair);
          }
          box.append(groups);
        }
        if (visual.type === "periodic") {
          for (const item of panel.values) box.append(element("div", item, "ks3-element-box"));
        }
        if (visual.type === "ph") {
          const swatch = element("div", "pH " + panel.value, "ks3-ph-" + panel.value);
          box.append(swatch);
        }
        panels.append(box);
      }
      break;
    case "forces":
      panels.append(element("div", "← " + visual.left, "ks3-force"),
        element("div", "Cyclist →", "ks3-diagram-box"),
        element("div", visual.right + " →", "ks3-force"));
      break;
    case "bars":
      panels.classList.add("ks3-bar-rows");
      for (const [label, value, unit] of visual.bars) {
        const row = element("div");
        row.append(element("span", label + " · " + value + " " + unit));
        const bar = element("span", "", "ks3-bar");
        bar.style.width = (value / visual.max) * 100 + "%";
        bar.setAttribute("aria-hidden", "true");
        row.append(bar);
        panels.append(row);
      }
      break;
    case "earth": {
      const earth = element("div", "", "ks3-day-night");
      earth.append(element("span", "Sun →"));
      const globe = element("div", "", "ks3-earth-globe");
      globe.setAttribute("aria-hidden", "true");
      for (const label of visual.panels) globe.append(element("span", label));
      const place = element("span", "", "ks3-location");
      globe.append(place);
      earth.append(globe);
      const positions = [
        ["Morning at the edge of the lit side.", 50, 17],
        ["Daytime. The location faces the Sun.", 19, 50],
        ["Evening at the edge of the dark side.", 50, 83],
        ["Night. The location faces away from the Sun.", 81, 50]
      ];
      let step = 0;
      const report = modelReport();
      function turn() {
        const [description, x, y] = positions[step];
        place.style.left = x + "%";
        place.style.top = y + "%";
        report.textContent = description;
      }
      panels.append(earth, modelButton("Turn Earth a quarter turn", () => { step = (step + 1) % positions.length; turn(); }), report);
      turn();
      break;
    }
    case "circuits": {
      const boxes = [["Circuit A", false], ["Circuit B", true]];
      for (const [label, closed] of boxes) {
        const box = element("div", "", "ks3-diagram-box ks3-circuit");
        box.append(element("strong", label), svgCircuit(closed, Boolean(visual.neutralLamp)));
        panels.append(box);
      }
      if (visual.reference) break;
      const report = modelReport();
      const controls = element("div", "", "ks3-model-controls");
      controls.append(modelButton("Close switch in circuit A", () => {
        const diagram = panels.querySelector(".ks3-circuit svg");
        const isClosed = controls.firstElementChild.getAttribute("aria-pressed") === "true";
        const next = !isClosed;
        diagram.replaceWith(svgCircuit(next));
        controls.firstElementChild.setAttribute("aria-pressed", String(next));
        controls.firstElementChild.textContent = next ? "Open switch in circuit A" : "Close switch in circuit A";
        report.textContent = next ? "Circuit A is closed. The lamp lights." : "Circuit A has a gap. The lamp goes out.";
      }));
      controls.firstElementChild.setAttribute("aria-pressed", "false");
      panels.append(controls, report);
      break;
    }
    case "moments": {
      const scale = element("div", "", "ks3-seesaw");
      const board = element("div", "", "ks3-seesaw-board");
      board.setAttribute("aria-hidden", "true");
      const leftWeight = element("span", "10 N");
      const rightWeight = element("span", "10 N");
      board.append(leftWeight, rightWeight);
      scale.append(board, element("span", "▲ Pivot", "ks3-seesaw-pivot"));
      const report = modelReport();
      const controls = element("div", "", "ks3-model-controls");
      const options = [1,2,3].map(distance=>modelButton(distance + " m", () => setDistance(distance)));
      function setDistance(distance) {
        board.style.transform = "rotate(" + (distance - 2) * 9 + "deg)";
        rightWeight.style.left = 50 + 14 * distance + "%";
        options.forEach((control,index)=>control.setAttribute("aria-pressed",String(index + 1 === distance)));
        report.textContent = "Left moment: 20 N m. Right moment: " + (distance * 10) + " N m. " +
          (distance === 2 ? "The seesaw balances." : (distance === 1 ? "The left" : "The right") + " end drops.");
      }
      controls.append(element("strong", "Move the right weight"), ...options);
      panels.append(scale, controls, report);
      setDistance(2);
      break;
    }
  }
  return figure;
}

function modelButton(label, action) {
  const control = element("button", label, "ks3-model-button");
  control.type = "button";
  control.addEventListener("click", action);
  return control;
}

function modelReport() {
  const output = element("p", "", "ks3-model-report");
  output.setAttribute("role", "status");
  return output;
}

// Teaching added so a lesson can answer its Big Picture Question: a heading, a figure or table,
// a paragraph, one check and, for an opening step, the question that leads into the main model.
function bigPictureStep(step, renderVisual) {
  const section = element("section", "", "ks3-explanation");
  section.dataset.ks3BigStep = step.place;
  section.append(element("h3", step.heading));
  if (step.figure === "sitting-still") section.append(sittingStill());
  if (step.table) section.append(renderVisual(step.table));
  section.append(scienceParagraph(step.text), renderQuestion(step.check, "big"));
  const parts = [section];
  if (step.bridge) parts.push(element("h3", step.bridge, "ks3-big-bridge"));
  return parts;
}

function renderQuestion(question, number) {
  const article = element("article", "", "practice-card");
  article.dataset.catchupCheck = "";
  const heading = element("h3", question.prompt);
  heading.id = "catchup-q" + number;
  article.setAttribute("aria-labelledby", heading.id);
  // The correct option must not sit in a predictable place: a fixed, mixed order for each question.
  const written = [[question.answer, question.correctFeedback, true], ...question.distractors];
  const options = globalThis.NarajosOptionOrder.stable(written.map(([label]) => label), question.prompt).map(i => written[i]);
  const choices = element("ul", "", "ks3-choices");
  for (const [answer, feedback, correct] of options) {
    const item = element("li");
    const button = element("button", answer);
    button.type = "button";
    button.dataset.feedback = feedback;
    if (correct) button.dataset.correct = "";
    button.setAttribute("aria-pressed", "false");
    item.append(button);
    choices.append(item);
  }
  const message = element("p", "", "ks3-feedback");
  message.setAttribute("role", "status");
  article.append(heading, choices, message);
  return article;
}

const externalModels = {
  "states-of-matter": ["States of Matter: Basics", "states-of-matter-basics", "Choose Water, then compare the motion in Solid and Liquid. What changes, and what stays the same?"],
  forces: ["Forces and Motion: Basics", "forces-and-motion-basics", "Choose Net Force. Set up two equal pulls in opposite directions. Predict what happens when one side pulls harder."],
  "acids-and-alkalis": ["pH Scale: Basics", "ph-scale-basics", "Compare one acidic liquid and one alkaline liquid. Find the pH reading in each case and decide which side of 7 it is on."],
  electricity: ["Circuit Construction Kit: DC", "circuit-construction-kit-dc", "In Intro, make one loop with a battery, bulb, and switch. Predict what the bulb will do when you open the switch at a different position."]
};

function externalActivity(id) {
  const [name, slug, prompt] = externalModels[id];
  const step = element("p", prompt);
  const go = element("p");
  go.append(link("Open " + name + " on PhET", "https://phet.colorado.edu/en/simulations/" + slug));
  return disclosure("Explore with PhET (optional)", step, go);
}

function renderLesson(lesson, year, index) {
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  const canonical = new URL(canonicalLink.href);
  canonical.searchParams.set("topic", lesson.id);
  canonicalLink.href = canonical.href;
  document.title = lesson.unit + " | KS3 Science | Narajos";
  document.querySelector("h1").textContent = lesson.unit;
  const yearLink = document.querySelector("[data-year-link]");
  yearLink.textContent = "← Year " + year + " topics";
  yearLink.href = "/science-catch-up/?year=" + year;
  document.querySelector("[data-lesson-breadcrumb]").textContent = lesson.unit;

  const teaching = element("section", "", "practice-card ks3-lesson");
  const cue = element("p", "", "ks3-instruction");
  cue.append(element("strong", "Start here: "), lesson.notice);
  const fairTests = lesson.id === "fair-tests";
  let pilotExploration = null;
  // Pilot lessons place each check alongside the explanation it depends on.
  // Other lessons retain their existing sequence during the pilot.
  // Each check sits straight after the explanation it depends on. By default
  // check n follows paragraph n; extra checks follow the last paragraph.
  const inlineChecks = {
    "fair-tests": [0, 1, 2, 3],
    "states-of-matter": [0, 2, 1],
    "health-and-lifestyle": [0, 1, 2, 3],
    "periodic-table": [1, 2, 3],
    // These checks depend on the second explanation, or the first.
    "chemical-reactions": [1, 0],
    "earth-structure": [0, 0, 1]
  }[lesson.id] || lesson.questions.map((_, i) => Math.min(i, lesson.explain.length - 1));
  teaching.append(element("h2", lesson.title, "school-opening-hook"));
  const bigStep = Object.hasOwn(bigPictureSteps, lesson.id) ? bigPictureSteps[lesson.id] : null;
  // Activate prior knowledge before the new material.
  teaching.append(recallFor(lesson.id));
  // The take home messages close the lesson, just before the return to the Big Picture Question,
  // so they do not answer the opening question before the teaching.
  const takeHome = ks3TakeHomeBox(lesson.id);
  const explanation = element("section", "", "ks3-explanation");
  explanation.append(element("h3", fairTests ? "Worked example · testing ramp angle" : "The key idea"));
  if (fairTests) {
    const aim = element("p", "", "ks3-fair-aim");
    aim.append(element("strong", rampAngleQuestion));
    const ramp = element("toy-ramp");
    ramp.id = "fair-test-ramp";
    ramp.dataset.guidedAngle = "";
    ramp.dataset.catchupFirstEvidence = "";
    ramp.tabIndex = -1;
    const setup = element("p", "", "ks3-ramp-setup ks3-instruction");
    setup.append(element("strong", "Start here: "), "Roll the same toy down a shallow ramp and then a steep ramp. Change only the angle, and measure how far it rolls from the foot of the ramp.");
    teaching.append(setup, ramp);
    import("./toy-ramp.js");
    explanation.classList.add("ks3-fair-example");
    explanation.append(aim, element("p", lesson.notice), renderVisual(lesson.visual));
  } else {
    if (bigStep?.place === "opening") teaching.append(...bigPictureStep(bigStep, renderVisual));
    teaching.append(cue);
    const predictions = {
      "balanced-moments": "If you move the right weight further from the pivot, which end will drop? Then press “3 m” to check."
    };
    if (predictions[lesson.id]) {
      const predict = element("p", "", "ks3-think");
      predict.append(element("strong", "Predict: "), predictions[lesson.id]);
      teaching.append(predict);
    }
    if (lesson.id === "states-of-matter") {
      const model = element("ks3-states-model");
      model.dataset.catchupFirstEvidence = "";
      teaching.append(model);
      import("./ks3-states.js");
    } else {
      const original = [];
      const model = ks3CatchupModel(lesson.id);
      if (model) {
        if (lesson.id === "periodic-table") original.push(renderVisual(lesson.visual));
        original.push(model);
        if (lesson.visual.headers || lesson.id === "work-done") {
          original.push(lesson.id === "health-and-lifestyle" ? renderVisual(lesson.visual) :
            disclosure(lesson.id === "work-done" ? "Compare the measured distances" : "Read the table", renderVisual(lesson.visual)));
        }
      } else {
        if (illustrations[lesson.id]) original.push(renderIllustration(lesson.id));
        if (!illustrations[lesson.id] || lesson.visual.headers) original.push(renderVisual(lesson.visual));
      }
      if (["health-and-lifestyle", "periodic-table"].includes(lesson.id)) {
        pilotExploration = original.map(node => node.cloneNode(true));
        teaching.append(...original);
      } else teaching.append(...explore(lesson, original, renderVisual));
    }
  }
  lesson.explain.forEach((text, index) => {
    const headings = {
      "fair-tests": ["Change the angle", "Measure the distance", "Keep the test fair", "Repeat the test"],
      "states-of-matter": ["Warm the ice", "Melting at a steady temperature", "After melting", "Compare liquid and gas"],
      "health-and-lifestyle": ["Nutrients in food", "A varied diet", "Break food down", "From blood to cells"],
      "periodic-table": ["Rows and groups", "Group 1", "Group 7", "Group 0"]
    }[lesson.id];
    if (headings?.[index]) explanation.append(element("h3", headings[index]));
    explanation.append(scienceParagraph(text));
    const equation = Object.hasOwn(ks3Equations, lesson.id) && ks3Equations[lesson.id][index];
    if (equation) explanation.append(...lessonParagraphs("[[equation:" + equation + "]]"));
    const figure = explanationVisual(lesson, index);
    if (figure) explanation.append(figure);
    const realPhoto = ks3Photo(lesson.id, index);
    if (realPhoto) explanation.append(realPhoto);
    if (lesson.id === "health-and-lifestyle" && index === 0) {
      const media = element("lesson-media");
      media.setAttribute("resource", "food-energy");
      explanation.append(media);
    }
    if (lesson.id === "health-and-lifestyle" && index === 2) {
      const sequence = renderVisual({type: "flow", caption: "From food to cells", panels: ["Food is eaten", "Digestion breaks large molecules into small soluble molecules", "Small intestine absorbs nutrients into blood", "Blood carries nutrients to cells", "Cells use nutrients"]});
      sequence.classList.add("ks3-food-flow");
      explanation.append(sequence);
    }
    if (lesson.id === "health-and-lifestyle" && index === 1) {
      explanation.append(renderVisual({caption: "Lentils", headers: lesson.visual.headers, rows: [lesson.visual.rows[1]]}));
    }
    lesson.questions.forEach((question, questionIndex) => {
      if (inlineChecks[questionIndex] === index) {
        explanation.append(renderQuestion(question, questionIndex + 1));
      }
    });
  });
  teaching.append(explanation);
  if (bigStep?.place === "closing") teaching.append(...bigPictureStep(bigStep, renderVisual));
  if (fairTests) {
    teaching.append(disclosure("Compare the two ramp shapes", renderIllustration(lesson.id),
      element("p", "In your test, use the same toy in both runs.")));
  }
  if (lesson.id === "reproduction") {
    const sequence = element("science-sequence");
    sequence.setAttribute("kind", "pollen");
    teaching.append(disclosure("Follow a pollen grain", sequence));
  }
  const checks = element("section", "", "ks3-checks");
  checks.append(element("h2", "Check your understanding"));
  const extraPractice = [];
  if (fairTests) extraPractice.push(...fairTestPractice());
  // The lesson's extra check is asked in Revise, not repeated here.
  const transfer = element("article", "", "practice-card");
  transfer.dataset.ks3Transfer = "";
  transfer.append(element("h3", "Try it yourself"), element("p", lesson.transfer));
  if (lesson.id === "health-and-lifestyle") transfer.append(renderVisual(lesson.visual));
  if (fairTests) transfer.append(fairTestPlan("sugar-investigation-plan", "Write your plan"));
  // Inside the reveal, the pupil ticks the model points their answer makes, then reads the model.
  const compared = disclosure("Compare your answer", modelAnswerBox(lesson.model));
  if (Object.hasOwn(tryItPoints, lesson.id)) compared.querySelector("summary").after(modelPointTicks("try-" + lesson.id, tryItPoints[lesson.id]));
  transfer.append(compared);
  const follow = linkForward(lesson.id);
  const finish = element("p", "", "catchup-finish");
  finish.append(link("Choose another Year " + year + " topic", yearLink.href));
  const diagramTopic = { "separating-techniques": ["filtration", "distillation"], electricity: "circuits",
    "the-body": "breathing", photosynthesis: "leaf", "light-and-sound": "refraction" }[lesson.id];
  // Keep further diagram and ordering practice available after the written
  // application. Terms not yet taught remain in a separate extension.
  const taughtDiagrams = ["filtration", "circuits"];
  const extension = [], additionalPractice = [];
  if (diagramTopic) for (const id of [diagramTopic].flat()) {
    const practice = element("diagram-practice");
    practice.setAttribute("topic", id);
    if (["breathing","leaf"].includes(id)) practice.setAttribute("question-limit", "3");
    if (id === "distillation") practice.setAttribute("question-limit", "3");
    if (taughtDiagrams.includes(id)) additionalPractice.push(practice);
    else extension.push(practice);
  }
  if (lesson.id === "separating-techniques") additionalPractice.push(separationOrder());
  const extensionPanel = extension.length ? disclosure("Going further (optional): uses ideas from later lessons",
    element("p", "These diagram questions use words this lesson has not taught yet. Try them if you want a challenge."), ...extension) : null;
  if (extensionPanel && !additionalPractice.length) checks.append(extensionPanel);
  checks.append(transfer);
  if (takeHome) checks.append(takeHome);
  // Close the lesson by returning to its Big Picture Question (the opening heading).
  if (Object.hasOwn(bigPictureAnswers, lesson.id)) {
    const closing = element("article", "", "practice-card");
    closing.dataset.ks3BigQuestion = "";
    const asked = element("p");
    asked.append(element("strong", lesson.title));
    closing.append(element("h3", "Back to the big question"), asked);
    // Pilot lessons: write an answer, then tick the model points it makes. Others: one model answer.
    if (Object.hasOwn(bigPicturePoints, lesson.id)) closing.append(bigQuestionReview(lesson.id, bigPicturePoints[lesson.id], bigPictureAnswers[lesson.id]));
    else closing.append(disclosure("Compare your answer", modelAnswerBox(bigPictureAnswers[lesson.id])));
    checks.append(closing);
  }
  const practicePanel = additionalPractice.length ? disclosure("More practice (optional)", ...additionalPractice) : null;
  if (practicePanel) checks.append(practicePanel);
  if (extensionPanel && additionalPractice.length) checks.append(extensionPanel);
  if (extraPractice.length) checks.append(disclosure("More practice", ...extraPractice));
  if (pilotExploration) checks.append(disclosure("Explore another example", ...explore(lesson, pilotExploration, renderVisual)));
  if (externalModels[lesson.id]) checks.append(externalActivity(lesson.id));
  if (lesson.related) {
    const more = element("p");
    more.append(link(lesson.related.title, lesson.related.href));
    checks.append(more);
  }
  if (follow) checks.append(follow);
  lessonRoot.replaceChildren(teaching, checks, homeActivity(lesson.id), finish);
  addKS3Journey(teaching, lesson, year, renderVisual);
  if (practicePanel) {
    // Existing activity URLs must still open the diagram when it is nested in
    // optional practice, including a hash change on an already open lesson.
    const openLinkedPractice = () => {
      const activity = practicePanel.querySelector("diagram-practice");
      if (!activity) return;
      const topic = activity.getAttribute("topic");
      if (location.hash !== "#activity-" + topic && new URLSearchParams(location.search).get("activity") !== topic) return;
      practicePanel.open = true;
      requestAnimationFrame(() => activity.scrollIntoView({block: "start"}));
    };
    openLinkedPractice();
    window.addEventListener("hashchange", openLinkedPractice);
  }
}

const lessonRoot = document.querySelector("[data-ks3-lesson]");
if (lessonRoot) {
  const id = new URLSearchParams(location.search).get("topic");
  for (const [year, units] of Object.entries(curriculum)) {
    const lessons = year === "8" ? [...units, ...motionLessons] : units;
    const index = lessons.findIndex((lesson) => lesson.id === id);
    if (index >= 0) {
      renderLesson(lessons[index], year, index);
      break;
    }
  }
}
