import { identifyCatchupYear, mountJourney } from "./school-catchup-journey.js";
import { mountInlineJourney } from "./school-catchup-inline.js";
import { createWritingPractice, year9Writing } from "./school-catchup-writing.js";
import { year9 } from "./school-catchup-year9.js";
import { year9OpeningSupplement, year9Visual } from "./school-catchup-visuals.js";
import { gcseCatchup } from "./gcse-catchup-data.js";
import { schoolTakeHomeBox } from "./school-take-home.js";
import { gcseLearnText } from "./gcse-learn-text.js";
import { gcseLearnPhotos } from "./gcse-learn-photos.js";
import { gcseLearnFigures } from "./gcse-learn-figures.js";
import { gcseLearnVideos } from "./gcse-learn-videos.js";
import { gcseLearnQuestions, learnSteps } from "./gcse-learn-questions.js";
import { tripleSteps } from "./gcse-learn-triple.js";
import { photo } from "./catchup-photos.js";
import { gcseVisual } from "./gcse-catchup-visuals.js";
import { readableGcseFigure } from "./gcse-more-step-visuals.js";
import { addStepAnimations, openingAnimations } from "./lesson-animation-placements.js";

const params = new URLSearchParams(location.search);
const id = params.get("topic");
const genericLearn = params.get("generic") === "1";
// These reviewed connections reuse existing teaching. Keep the original
// year-based URLs and progress keys; GCSE context changes navigation only.
const gcsePairs = {
  "selection-and-variation": {topic: "b6", revisions: [["evolution", "Evolution by natural selection"], ["breeding", "Selective breeding"], ["traps", "Exam traps: Inheritance, variation, and evolution"], ["resist", "Resistant bacteria"]]},
  "inheritance-cross": {topic: "b6", revisions: [["alleles", "Genes, alleles, and genetic crosses"], ["disorders", "Inherited disorders and sex determination"], ["traps", "Exam traps: Inheritance, variation, and evolution"]]},
  "ionic-conduction": {topic: "c2", revisions: [["ionic2", "Ionic bonding (part 2)"], ["ioniccmp", "Properties of ionic compounds"], ["traps", "Exam traps: Bonding, structure, and the properties of matter"]]},
  "molecular-melting": {topic: "c2", revisions: [["covalent", "Covalent bonding and small molecules (part 1)"], ["traps", "Exam traps: Bonding, structure, and the properties of matter"]]},
  "parallel-circuits": {topic: "p2", revisions: [["series", "Series and parallel circuits"], ["current", "Circuits, charge, and current"], ["traps", "Exam traps: Electricity"]]},
  "current-potential-difference": {topic: "p2", revisions: [["resistance", "Potential difference and resistance"], ["series", "Series and parallel circuits"], ["components", "Resistors and I–V characteristics"], ["traps", "Exam traps: Electricity"]]},
  "circuit-resistance": {topic: "p2", revisions: [["power", "Power and energy transfer"]]},
  "domestic-electricity": {topic: "p2", revisions: [["mains", "Mains electricity"]]},
  "national-grid": {topic: "p2", revisions: [["grid", "The National Grid"], ["traps", "Exam traps: Electricity"], ["power", "Power and energy transfer"]]},
  "reproductive-hormones": {topic: "b5", revisions: [["repro", "Hormones in human reproduction"], ["endocrine", "The endocrine system"], ["contra", "Contraception"], ["fertility", "Treating infertility"], ["traps", "Exam traps: Homeostasis and response"]]},
  "glucose-control": {topic: "b5", revisions: [["glucose", "Control of blood glucose"], ["traps", "Exam traps: Homeostasis and response"]]},
  "reflex-response": {topic: "b5", revisions: [["nervous", "The nervous system and reflexes"], ["homeo", "Homeostasis"], ["traps", "Exam traps: Homeostasis and response"]]},
  "resistance-wire-length": {topic: "p2", revisions: [["resistance", "Potential difference and resistance"]]},
  "ruler-drop": {topic: "b5", revisions: [["nervous", "The nervous system and reflexes"]]},
  "cell-structures": {topic: "b1", revisions: [["cells", "Animal and plant cells"]]},
  mitosis: {topic: "b1", revisions: [["mitosis", "Mitosis and the cell cycle"]]},
  osmosis: {topic: "b1", revisions: [["osmosis", "Osmosis (part 1)"]]},
  "active-transport": {topic: "b1", revisions: [["active", "Active transport"]]},
  "gas-exchange": {topic: "b2", revisions: [["lungs", "Oxygen and the alveoli"]]},
  "plant-transport": {topic: "b2", revisions: [["transpiration", "Xylem, phloem and translocation"]]},
  enzymes: {topic: "b2", revisions: [["enzymes", "Enzymes and temperature"]]},
  "amylase-endpoint": {topic: "b2", revisions: [["enzymes2", "Amylase pH practical and data"]]},
  "atomic-number": {topic: "c1", scope: "This lesson covers protons, electrons, ions and isotope identity. The isotope revision set also includes weighted relative atomic mass calculations.", revisions: [["particles", "Protons, neutrons, and electrons"], ["isotopes", "Isotopes and relative atomic mass"]]},
  "periodic-table": {topic: "c1", scope: "This lesson focuses on groups and outer-shell electrons. The revision set also covers Mendeleev and the history of the table.", revisions: [["ptable", "The periodic table"]]},
  "energy-stores": {topic: "p1", scope: "This lesson introduces energy stores, transfers and dissipation. The revision sets also cover wider systems, conservation, insulation and lubrication.", revisions: [["stores", "Energy stores and systems"], ["conserve", "Conservation and dissipation of energy"]]},
  "energy-transfer": {topic: "p1", scope: "This lesson introduces power and efficiency using energy transfers. The revision set also includes efficiency calculated using power.", revisions: [["power", "Power"], ["efficiency", "Efficiency"]]},
  "vaccine-memory": {topic: "b3", scope: "This lesson introduces specific antibodies, vaccination and why antibiotics do not treat viruses. The revision sets also cover memory-cell detail, population immunity and other infection topics.", revisions: [["vaccination", "Vaccination"], ["traps", "Exam traps: Infection and response"]]},
  "prevention-and-medicines": {topic: "b3", scope: "This lesson introduces transmission, symptoms, antibiotic resistance and medicine testing. The revision sets also cover other diseases and aspects of drug development, including placebo and double-blind trials.", revisions: [["viral", "Viral diseases"], ["bacterial", "Bacterial diseases"], ["fungprot", "Fungal and protist diseases"], ["pathogens", "Pathogens and how they spread"], ["drugs", "Antibiotics and painkillers"], ["devel", "Discovering and developing drugs"], ["traps", "Exam traps: Infection and response"], ["resist", "Resistant bacteria", "b6"]]}
};
const gcseTopicTitles = {b6: "Inheritance, variation, and evolution", c2: "Bonding, structure, and the properties of matter", p2: "Electricity", b5: "Homeostasis and response", b1: "Cell biology", b2: "Organisation", b3: "Infection and response", c1: "Atomic structure and the periodic table", p1: "Energy", b7: "Ecology", c3: "Quantitative chemistry", c4: "Chemical changes", c5: "Energy changes", c6: "The rate and extent of chemical change", c9: "Chemistry of the atmosphere", p5: "Forces", p6: "Waves"};

function routeHref(mode) {
  const target = new URL(location.href);
  target.searchParams.set("route", mode);
  target.searchParams.delete("task");
  return target.pathname + target.search;
}

function keyIdea(text) {
  const paragraph = document.createElement("p");
  const label = document.createElement("strong");
  label.textContent = "Key idea: ";
  paragraph.append(label, text);
  return paragraph;
}

function textElement(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function routeLink(label, href) {
  const node = textElement("a", label);
  node.href = href;
  return node;
}

/* Lesson hub: a GCSE Learn lesson shows its lesson's required practical and maths skills in a "More:" line under the
   tabs. The lesson is the one whose box the student opened on the topic page (kept for the visit), or, for a starter
   lesson, the lesson named in the address. */
function gcseHubMore(routes) {
  const hub = window.GcseLessonExtras;
  if (!hub) return;
  const fromGcse = params.get("from") === "gcse";
  for (const link of routes.querySelectorAll("a")) {
    const label = link.firstChild?.textContent.trim().toLowerCase();
    if (["learn", "revise", "challenge"].includes(label)) link.dataset.routeIcon = label;
  }
  let lesson = fromGcse && genericLearn ? id : "";
  try {
    const opened = JSON.parse(sessionStorage.getItem("gcse-hub-lesson") || "null");
    if (fromGcse && opened && opened.href && new URL(opened.href, location.origin).searchParams.get("topic") === id) lesson = opened.lesson;
  } catch (error) {}
  if (params.get("route") && params.get("route") !== "learn") return;
  const html = hub.moreLine(lesson, hash => window.GcseTierJourney.courseHref(hash), id);
  if (html) routes.insertAdjacentHTML("afterend", html);
  practiseNext(hub, lesson);
}

/* "What next?" at the end of the lesson also offers the lesson's maths skills, beside Revise. */
function practiseNext(hub, lesson) {
  const skills = Object.hasOwn(hub.skills, lesson) ? hub.skills[lesson] : [];
  if (!skills.length || params.get("returnToQuestion") === "1") return;
  const add = () => {
    const actions = document.querySelector(".school-completion .school-journey-actions");
    if (!actions) return false;
    if (!actions.querySelector("[data-practise]")) for (const [skill, name] of skills) {
      const link = textElement("a", "Practise: " + name);
      link.className = "school-secondary"; link.dataset.practise = skill;
      link.href = window.GcseTierJourney.courseHref("#practice-" + skill);
      actions.append(link);
    }
    return true;
  };
  if (add()) return;
  const waiting = new MutationObserver(() => { if (add()) waiting.disconnect(); });
  waiting.observe(document.documentElement, {childList: true, subtree: true});
}

function enzymeTemperatureChallenge(panel) {
  const table = document.createElement("table");
  table.className = "data-table";
  table.append(textElement("caption", "Mean rates from three repeats"));
  const headings = table.createTHead().insertRow();
  for (const label of ["Temp. (°C)", "Rate (arbitrary units)"]) {
    const cell = textElement("th", label);
    cell.scope = "col";
    headings.append(cell);
  }
  const body = table.createTBody();
  for (const [temperature, rate] of [[20, 4], [35, 11], [45, 9], [65, 1]]) {
    const row = body.insertRow();
    row.insertCell().textContent = temperature;
    row.insertCell().textContent = rate;
  }

  const explain = createWritingPractice("gcse.enzymes-challenge-pattern", [
    "Explain the change in rate from 20 °C to 35 °C and from 35 °C to 65 °C. Use the results in your answer.",
    "Compare the rates first. For each comparison, decide whether to explain changes in collisions or changes to the enzyme.",
    "From 20 °C to 35 °C the mean rate rises from 4 to 11 units. The particles move faster, so successful collisions between enzyme and substrate occur more frequently. At 65 °C the mean rate is only 1 unit. The high temperature can denature the enzyme, changing the active site so fewer enzyme–substrate complexes form. The rates are consistent with these explanations."
  ]);
  explain.querySelector("h3").textContent = "Explain the pattern";
  const evaluate = createWritingPractice("gcse.enzymes-challenge-test", [
    "A student says 35 °C is the exact optimum and the enzyme can never recover after heating to 65 °C. Use the results to assess both claims. Suggest a test for the recovery claim.",
    "Look at which temperatures were tested. For the recovery test, decide how to compare a heated sample with an untreated sample at the same temperature.",
    "35 °C gave the highest mean rate of the temperatures tested. Testing at closer intervals around the peak could locate the optimum more closely. The rate at 65 °C does not show whether activity returns after cooling. Hold one enzyme sample at 65 °C and keep a control at 35 °C for the same time. Bring both to 35 °C, add the same concentration and volume of substrate, and compare initial rates at the same pH. If the heated sample has a lower rate, activity has not fully recovered under these conditions."
  ]);
  evaluate.querySelector("h3").textContent = "Evaluate the claims";
  panel.append(textElement("h2", "Test an optimum temperature claim"),
    textElement("p", "A food laboratory tests a starch-digesting enzyme. Each mixture has the same starting amounts of enzyme and starch and the same pH. Only the test temperature changes."),
    table, explain, evaluate);
}

function mountLessonRoutes(heading, host, lesson, pair, matchingRevision) {
  const mode = ["revise", "challenge"].includes(params.get("route")) ? params.get("route") : "learn";
  const revisions = (matchingRevision && matchingRevision[0] !== "traps" ? [matchingRevision] : pair?.revisions || [])
    .filter(([key]) => key !== "traps");
  const revisionHref = ([key, , topic = pair.topic]) => window.GcseTierJourney.courseHref("#lesson-" + topic + "-" + key);
  const practical = params.get("practical");
  const practicalRevision = /^(?:[1-9]|1[0-9]|2[01])$/.test(practical || "") ? window.GcseTierJourney.courseHref("#practical-" + practical + "?route=revise") : null;
  const practicalChallenge = {"amylase-endpoint": 4, chromatography: 12, "current-potential-difference": 16}[id];
  const enzymeChallenge = id === "enzymes";
  const revise = revisions.length === 1 ? revisionHref(revisions[0]) : !revisions.length && practicalRevision ? practicalRevision : routeHref("revise");
  const routes = document.createElement("nav");
  routes.className = "learning-routes";
  routes.setAttribute("aria-label", "Learning routes");
  for (const [label, href, available] of [
    ["Learn", routeHref("learn"), true],
    ["Revise", revise, revisions.length > 0 || !!practicalRevision],
    ["Challenge", practicalChallenge ? window.GcseTierJourney.courseHref("#practical-" + practicalChallenge + "?route=challenge") : routeHref("challenge"), !!practicalChallenge || enzymeChallenge]
  ]) {
    const link = routeLink(label, href);
    if (label === "Revise" && revisions.length === 1) link.setAttribute("aria-label", "Revise: " + revisions[0][1]);
    if (label.toLowerCase() === mode) link.setAttribute("aria-current", "page");
    if (!available) link.append(" ", textElement("small", "In development"));
    routes.append(link);
  }
  heading.after(routes);
  gcseHubMore(routes);
  if (mode === "learn") {
    if (pair?.scope) routes.after(textElement("p", pair.scope));
    return true;
  }

  const panel = document.createElement("section");
  panel.className = "practice-card";
  const back = routeLink("Back to Learn", routeHref("learn"));
  back.className = "learning-secondary";
  if (mode === "revise" && revisions.length) {
    const choices = document.createElement("div");
    choices.className = "school-b1-routes";
    for (const revision of revisions) {
      choices.append(routeLink("Revise: " + revision[1], revisionHref(revision)));
    }
    panel.append(textElement("h2", "Choose a question set"), choices, back);
  } else if (mode === "revise" && practicalRevision) {
    panel.append(textElement("h2", "Revise the practical"), routeLink("Open Revise", practicalRevision), back);
  } else if (mode === "challenge" && enzymeChallenge) {
    enzymeTemperatureChallenge(panel);
    panel.append(back);
  } else if (mode === "challenge" && practicalChallenge) {
    panel.append(textElement("h2", "Practical reasoning"), routeLink("Open Challenge", window.GcseTierJourney.courseHref("#practical-" + practicalChallenge + "?route=challenge")), back);
  } else {
    back.className = "learning-primary";
    panel.append(
      textElement("h2", "Site in development"),
      textElement("p", "The " + (mode === "revise" ? "Revise" : "Challenge") + " route for " + lesson.title + " is in development."),
      back,
      (() => { const aside=document.createElement("aside");aside.className="support-callout";aside.setAttribute("aria-labelledby","gcse-support-development-heading");aside.append(textElement("h3","Support the development of these resources"),textElement("p","These science resources cost money to produce but are free to use. If you’re an educator or supporting someone’s learning and you have found them useful, you are welcome to make an optional contribution towards their development and maintenance. Contributions are neither requested nor accepted from students."),routeLink("Support on Ko-fi","/support/"));return aside; })()
    );
  }
  host.replaceChildren(panel);
  return false;
}

function mountGenericLearn() {
  if (!genericLearn) return false;
  const title = params.get("title") || "GCSE science lesson";
  const code = params.get("code") || "GCSE";
  document.body.dataset.sci = (code[0] || "").toLowerCase();
  const heading = document.querySelector("h1");
  heading.textContent = title;
  document.title = code + " · " + title + " | Narajos";
  document.querySelector("[data-lesson-breadcrumb]").textContent = title;
  // Generic Learn lessons belong to a GCSE topic, so the trail leads back to the GCSE course, not Year 9.
  {
    const topicKey = id.split("-")[0];
    const inDialog = params.get("returnToQuestion") === "1" && window.parent !== window;
    const crumb = (text, hash) => {
      const item = document.createElement(inDialog ? "span" : "a");
      if (!inDialog) item.href = window.GcseTierJourney.courseHref(hash);
      item.textContent = text;
      return item;
    };
    const separator = () => { const span = document.createElement("span"); span.setAttribute("aria-hidden", "true"); span.textContent = "›"; return span; };
    const current = document.createElement("span");
    current.setAttribute("data-lesson-breadcrumb", ""); current.setAttribute("aria-current", "page"); current.textContent = title;
    // The lesson title is the page heading directly below, so the trail stops at the topic.
    const lastSeparator = separator(); lastSeparator.hidden = true; current.hidden = true;
    document.querySelector(".resource-breadcrumb").replaceChildren(crumb("GCSE Science", ""), separator(), crumb(gcseTopicTitles[topicKey] || topicKey.toUpperCase(), "#topic-" + topicKey), lastSeparator, current);
  }
  const host = document.querySelector("[data-catchup-lesson]");
  host.replaceChildren();
  const routes = document.createElement("nav"); routes.className = "learning-routes"; routes.setAttribute("aria-label", "Learning routes");
  const learn = document.createElement("a"); learn.href = location.pathname + location.search; learn.textContent = "Learn"; learn.setAttribute("aria-current", "page");
  const revise = document.createElement("a"); revise.href = window.GcseTierJourney.courseHref("#lesson-" + id); revise.textContent = "Revise";
  routes.append(learn, revise); heading.after(routes);
  gcseHubMore(routes);
  const specFocus = {
    B: "the relevant AQA GCSE Biology subject content and required vocabulary",
    C: "the relevant AQA GCSE Chemistry subject content, equations and practical contexts",
    P: "the relevant AQA GCSE Physics subject content, relationships and units"
  }[code[0]] || "the relevant GCSE Science specification";
  const card = document.createElement("section"); card.className = "practice-card";
  const written = Object.hasOwn(gcseLearnText, id) ? gcseLearnText[id] : null;
  if (written) {
    // Written text for this lesson. Diagrams and checks are still to be added.
    // The glossary reads the topic from the school code, such as B1 or P5.
    const topicCode = document.createElement("p"); topicCode.className = "school-code"; topicCode.textContent = id.split("-")[0].toUpperCase(); heading.before(topicCode);
    // A lesson can have one photograph or figure, or a list of photographs (each with its own "after" part).
    const pictureEntry = Object.hasOwn(gcseLearnPhotos, id) ? gcseLearnPhotos[id] : Object.hasOwn(gcseLearnFigures, id) ? gcseLearnFigures[id] : null;
    const videoList = Object.hasOwn(gcseLearnVideos, id) ? gcseLearnVideos[id] : [];
    const pictureList = [...(pictureEntry ? [].concat(pictureEntry) : []), ...videoList];
    const buildFor = entry => entry.build ? entry.build
      : entry.media ? () => { const node = document.createElement("lesson-media"); node.setAttribute("resource", entry.media); return node; }
      : entry.animation ? () => { const node = document.createElement("lesson-animation"); node.setAttribute("resource", entry.animation); return node; }
      : () => photo(entry.id, entry.title, entry.note);
    const pictures = pictureList.map(entry => ({after: entry.after, build: buildFor(entry)}));
    const picture = pictureList[0] || null;
    const pictureBuilder = picture ? buildFor(picture) : null;
    const bank = Object.hasOwn(gcseLearnQuestions, id) ? gcseLearnQuestions[id] : null;
    if (bank) {
      // Teaching and questions alternate on one page, like the other GCSE Learn lessons.
      const model = document.createElement("section"); model.className = "practice-card ks3-lesson"; model.id = "catchup-evidence";
      // No "Learn" label here: the selected Learn tab above already says which route this is.
      const idea = textElement("p", written.idea); idea.className = "ks3-instruction";
      model.append(textElement("h2", "Key idea"), idea);
      const steps = learnSteps(id, written, bank, pictureBuilder, picture ? picture.after : -1, pictures.length > 1 || (picture && (picture.animation || picture.media)) ? pictures : []);
      steps.push(...tripleSteps(id));
      host.append(model);
      mountInlineJourney(model, model, {id, year: 10, code, steps, completion: [{label: "Revise: " + title, href: window.GcseTierJourney.courseHref("#lesson-" + id)}]});
      const end = model.querySelector(".school-completion");
      if (written.watch) end.before(textElement("h2", "Watch out"), textElement("p", written.watch));
      const takeHome = schoolTakeHomeBox("__generic__:" + id, written.take);
      if (takeHome) end.before(takeHome);
      return true;
    }
    card.append(textElement("p", "Text only"), textElement("h2", "Key idea"), textElement("p", written.idea));
    card.firstChild.className = "route-status";
    written.parts.forEach(([heading, paragraph], index) => {
      card.append(textElement("h2", heading), textElement("p", paragraph));
      pictures.filter(entry => entry.after === index).forEach(entry => { const figure = entry.build(); figure.style.marginBottom = "1.5rem"; card.append(figure); });
    });
    if (written.watch) card.append(textElement("h2", "Watch out"), textElement("p", written.watch));
    const takeHome = schoolTakeHomeBox("__generic__:" + id, written.take);
    if (takeHome) card.append(takeHome);
    const note = textElement("p", "Diagrams and questions for this lesson are still to be added. The matching Revise route has questions on this lesson.");
    note.className = "support-note";
    card.append(note);
    host.append(card);
    return true;
  }
  card.innerHTML = '<p class="route-status">Unfinished draft</p><h2>Specification focus</h2><p>This starter lesson is aligned to '+specFocus+'. It is a short foundation for the fuller explanation that will be added later.</p><h2>Key ideas</h2><p>Begin by identifying the scientific terms in the lesson title, the relationships between them and the evidence or examples used in the GCSE specification. The matching Revise route remains available for retrieval practice.</p><h2>Planned development</h2><ul><li>Write a concise, specification-checked explanation.</li><li>Add an accessible visual or worked example where useful.</li><li>Add checks for understanding and links to the matching Revise questions.</li></ul>';
  const takeHome = schoolTakeHomeBox("__generic__", [
    "This is an unfinished Learn draft for the GCSE specification area shown above.",
    "Use the lesson title and the matching Revise route to identify the required terms, relationships and examples.",
    "Future updates will add fuller teaching, visuals and checks while keeping this page as the stable Learn entry point."
  ]);
  if (takeHome) card.append(takeHome);
  const note = document.createElement("p"); note.className = "support-note"; note.textContent = "This page is deliberately marked unfinished so future improvements are easy to identify."; card.append(note); host.append(card); return true;
}

/* Diagram practice that belongs to one lesson. It sits at the end of the lesson, before the onward links, and is not
   shown on a topic page. The values are the activity ids in diagram-practice-data.js. */
const lessonActivities = {
  "salt-electrolysis": "electrolysis",
  "inheritance-cross": "inheritance",
  "current-potential-difference": "iv-circuit",
  "b2-ptissues": "leaf",
  "c1-mixtures": "distillation",
  "c1-shells": "dotx"
};

function mountLessonActivity() {
  const activity = Object.hasOwn(lessonActivities, id) ? lessonActivities[id] : "";
  const route = params.get("route");
  if (!activity || (route && route !== "learn") || params.get("returnToQuestion") === "1") return;
  const host = document.querySelector("[data-catchup-lesson]");
  if (!host || !window.customElements) return;
  if (activity === "dotx") { mountDotCross(host); return; }
  if (!document.querySelector('script[src="/assets/diagram-practice.js"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/assets/diagram-practice.css";
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/assets/diagram-practice.js";
    document.head.append(css, script);
  }
  const section = document.createElement("section");
  section.className = "lesson-activity";
  section.id = "activity-" + activity;
  const practice = document.createElement("diagram-practice");
  practice.setAttribute("topic", activity);
  section.append(practice);
  const end = host.querySelector(".school-completion");
  if (end) end.before(section); else host.append(section);
  if (location.hash === "#" + section.id) section.scrollIntoView({block: "start"});
}

/* The dot and cross builder is the course's own (shared in /gcse/dotx.js), with a small host for a lesson page. */
function mountDotCross(host) {
  const section = document.createElement("section");
  section.className = "lesson-activity lesson-dotx";
  section.id = "activity-dotx";
  const end = host.querySelector(".school-completion");
  if (end) end.before(section); else host.append(section);
  const load = (src) => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src; script.onload = resolve; script.onerror = reject;
    document.head.append(script);
  });
  for (const href of ["/gcse/dotx.css", "/assets/school-catchup-dotx.css"]) {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = href; document.head.append(css);
  }
  load("/gcse/dotx.js").then(() => load("/assets/school-catchup-dotx.js")).then(() => {
    window.GcseLessonDotX.mount(section);
    if (location.hash === "#" + section.id) section.scrollIntoView({block: "start"});
  }).catch(() => section.remove());
}

function loadLesson() {
  if (mountGenericLearn()) {
    // A phone's Share button sends the canonical address, so it must name this lesson.
    const link = document.querySelector('link[rel="canonical"]');
    link.href = link.href.split("?")[0] + location.search;
    mountLessonActivity(); return;
  }
  if (!Object.hasOwn(year9, id) && !Object.hasOwn(gcseCatchup, id)) return;
  const senior = Object.hasOwn(gcseCatchup, id);
  const lesson = senior ? gcseCatchup[id] : year9[id];
  // The course skin takes its subject colour from the lesson's topic code (B, C or P).
  if (/^[BCP]/.test(lesson.code || "")) document.body.dataset.sci = lesson.code[0].toLowerCase();
  const back = senior && params.get("year") === "11" && [ "B5", "C4" ].includes(lesson.code) ? 11 : lesson.year;
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  const canonical = new URL(canonicalLink.href);
  canonical.searchParams.set("topic", id);
  if (senior && id !== "salt-electrolysis") canonical.searchParams.set("year", lesson.year);
  canonicalLink.href = canonical.href;
  const breadcrumb = document.querySelector(".school-breadcrumb");
  breadcrumb.href = id === "salt-electrolysis" ? window.GcseTierJourney.courseHref("#topic-c4") : "/science-catch-up/?year=" + back;
  breadcrumb.textContent = id === "salt-electrolysis" ? "← GCSE Chemistry · C4" : "← Year " + back + " topics";
  document.querySelector("[data-lesson-breadcrumb]").textContent = lesson.title;
  const pair = Object.hasOwn(gcsePairs, id) ? gcsePairs[id] : null;
  // A shared lesson can lead back to a revision set in another GCSE topic.
  const matchingRevision = pair?.revisions.find(([key]) => key === params.get("revise"));
  const contextTopic = matchingRevision?.[2] || pair?.topic || lesson.code.toLowerCase();
  const gcseContext = contextTopic && params.get("from") === "gcse";
  const questionReturn = gcseContext && params.get("returnToQuestion") === "1" && window.parent !== window;
  const completionRevisions = matchingRevision ? [matchingRevision] : pair?.revisions;
  if (gcseContext) {
    const trail = document.querySelector(".resource-breadcrumb");
    const course = document.createElement(questionReturn ? "span" : "a");
    if (!questionReturn) course.href = window.GcseTierJourney.courseHref();
    course.textContent = "GCSE Science";
    const topic = document.createElement(questionReturn ? "span" : "a");
    if (!questionReturn) topic.href = window.GcseTierJourney.courseHref("#topic-" + contextTopic);
    topic.textContent = contextTopic === "b4" ? "Bioenergetics" : (gcseTopicTitles[contextTopic] || lesson.code);
    const separator = () => {
      const span = document.createElement("span");
      span.setAttribute("aria-hidden", "true");
      span.textContent = "›";
      return span;
    };
    const current = document.createElement("span");
    current.setAttribute("aria-current", "page");
    current.textContent = lesson.title;
    // The lesson title is the page heading directly below, so the trail stops at the topic.
    const lastSeparator = separator(); lastSeparator.hidden = true; current.hidden = true;
    trail.replaceChildren(course, separator(), topic, lastSeparator, current);
    const practicalNumber = params.get("practical");
    if (!questionReturn && /^(?:[1-9]|1[0-9]|2[01])$/.test(practicalNumber || "")) {
      const practical = document.createElement("a");
      practical.href = window.GcseTierJourney.courseHref("#practical-" + practicalNumber);
      practical.textContent = "Back to the practical";
      trail.after(practical);
    }
  }
  identifyCatchupYear(back);
  const host = document.querySelector("[data-catchup-lesson]");
  const model = document.createElement("section");
  model.className = "practice-card ks3-lesson";
  model.id = "catchup-evidence";
  const heading = document.querySelector("h1");
  heading.textContent = lesson.title;
  document.title = lesson.code + " · " + lesson.title + " | Narajos";
  const code = document.createElement("p");
  code.className = "school-code";
  code.textContent = lesson.code;
  heading.before(code);
  const nativeModes = id === "respiration-exercise" || id === "salt-electrolysis";
  if (!(nativeModes || questionReturn || mountLessonRoutes(heading, host, lesson, pair, matchingRevision))) return;
  const title = document.createElement("h2");
  // The inline Year 9 journey keeps the enquiry that introduced the earlier
  // staged journey, together with the opening explanation and model.
  const inlineWritingLessons = ["enzymes", "ionic-conduction", "molecular-melting", "gas-exchange"];
  title.textContent = senior ? "Lesson notes" : lesson.hook;
  if (!senior) title.className = "school-opening-hook";
  const idea = document.createElement("p");
  const label = document.createElement("strong");
  label.textContent = "Key idea: ";
  idea.append(label, lesson.idea);
  // A streamlined lesson (Enzymes is the sample) opens with the title and the
  // picture, then the key idea once. It has no "Start here" line and no Take
  // home box above the questions; the Take home messages come after them.
  const streamlined = Boolean(lesson.streamlined);
  // A sectioned lesson shows only its title here: every picture and the few
  // words that go with it sit in the section that teaches them.
  const sectioned = Boolean(lesson.sectioned);
  if (streamlined) model.append(title);
  else {
    model.append(title);
    const takeHome = schoolTakeHomeBox(id);
    if (takeHome) model.append(takeHome);
    if (!senior) model.append(idea);
  }
  // Looping animations come first; the still diagram that follows stays as the labelled reference.
  if (!sectioned) model.append(...openingAnimations(id));
  const visual = senior ? readableGcseFigure(() => gcseVisual(lesson.visual)) : year9Visual(id);
  if (!senior && id === "periodic-table") {
    // The full table is useful reference, but the opening task concerns the
    // two shell models. Keep the reference available after those models.
    const table = visual.querySelector(".catchup-periodic-scroll")?.parentElement;
    if (table) {
      const reference = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Explore the full periodic table (optional)";
      table.replaceWith(reference);
      reference.append(summary, table);
      visual.firstElementChild.append(reference);
    }
  }
  if (visual && !sectioned) model.append(visual);
  if (streamlined && !senior && !sectioned) model.append(idea);
  if (!senior && lesson.visual && !sectioned) {
    const [caption, columns, rows] = lesson.visual;
    const box = document.createElement("div");
    box.className = "writing-data";
    box.tabIndex = 0;
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", caption);
    const table = document.createElement("table");
    table.className = "school-lesson-table";
    table.createCaption().textContent = caption;
    const headings = table.createTHead().insertRow();
    for (const text of columns) {
      const column = document.createElement("th");
      column.scope = "col";
      column.textContent = text;
      headings.append(column);
    }
    const body = table.createTBody();
    for (const row of rows) {
      const tr = body.insertRow();
      for (const text of row) tr.insertCell().textContent = text;
    }
    box.append(table);
    if (visual && id !== "cell-structures" && id !== "gas-exchange") {
      const tableView = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Read the table";
      tableView.append(summary, box);
      model.append(tableView);
    } else model.append(box);
  }
  if (senior) model.append(idea);
  const supplemental = senior ? null : year9OpeningSupplement(id);
  if (supplemental) model.append(supplemental);
  let targetedExplanation;
  if (lesson.higher) {
    const extension = document.createElement("details");
    extension.className = "school-higher-tier";
    // A targeted question opens the relevant existing Higher Tier note while
    // keeping the lesson heading and orientation at the top of the page.
    const lightDistance = id === "photosynthesis-limits" && params.get("focus") === "light-distance";
    const b5Higher = pair?.topic === "b5" && params.get("focus") === "higher";
    if (b5Higher) targetedExplanation = extension;
    if (b5Higher || lightDistance || (id === "respiration-exercise" && params.get("focus") === "oxygen-debt")) extension.open = true;
    const summary = document.createElement("summary");
    const detail = document.createElement("p");
    if (Array.isArray(lesson.higher)) {
      const [label, prompt, answer] = lesson.higher;
      summary.textContent = label;
      detail.textContent = prompt;
      const worked = document.createElement("details");
      if (lightDistance || b5Higher) worked.open = true;
      const reveal = document.createElement("summary");
      reveal.textContent = "Check your reasoning";
      const reasoning = document.createElement("p");
      reasoning.textContent = answer;
      worked.append(reveal);
      // Question-specific diagrams can reveal the answer, so keep them with
      // the optional reasoning, never alongside the unanswered prompt.
      if (lesson.higherVisual) worked.append(lesson.higherVisual());
      worked.append(reasoning);
      extension.append(summary, detail, worked);
    } else {
      summary.textContent = "Higher Tier";
      detail.textContent = lesson.higher.replace(/^Higher Tier · /, "");
      extension.append(summary);
      if (lesson.higherVisual) extension.append(lesson.higherVisual());
      extension.append(detail);
    }
    model.append(extension);
  }
  host.replaceChildren(model);
  if (!senior && year9Writing[id] && !inlineWritingLessons.includes(id)) {
    const extra = document.createElement("details");
    extra.className = "school-lesson-extras";
    const summary = document.createElement("summary");
    summary.textContent = "Practise an explanation";
    extra.append(summary, createWritingPractice("9." + id, year9Writing[id]));
    host.append(extra);
  }
  let completion = pair ? (questionReturn
    ? [{label: "Return to question", action: () => window.parent.postMessage({type: "gcse-return-to-question"}, location.origin)}]
    : completionRevisions.map(([key, name, topic = pair.topic]) => ({label: "Revise: " + name, href: window.GcseTierJourney.courseHref("#lesson-" + topic + "-" + key)}))) : null;
  if (id === "respiration-exercise" && params.get("route") === "learn") {
    const revise = new URL(location.href);
    revise.searchParams.set("route", "revise");
    revise.searchParams.delete("task");
    completion = [{label: "Revise: Respiration and exercise", href: revise.pathname + revise.search}];
  }
  if (!questionReturn && !gcseContext) {
    const siblings = Object.keys(year9).filter(key => year9[key].code === lesson.code);
    const at = siblings.indexOf(id);
    const link = (key, label) => ({label, href: "/science-catch-up/lesson/?topic=" + key});
    completion = [...(completion || (lesson.code ? [{label: "Revise " + lesson.code, href: "/gcse/#topic-" + lesson.code.toLowerCase()}] : [])),
      ...(at > 0 ? [link(siblings[at - 1], "Previous: " + year9[siblings[at - 1]].title)] : []),
      ...(at >= 0 && at < siblings.length - 1 ? [link(siblings[at + 1], "Next: " + year9[siblings[at + 1]].title)] : [])];
  }
  addStepAnimations(lesson, id);
  const journey = {...lesson, id, completion};
  // The pilot and the two native-route lessons keep their own flows.
  if (nativeModes || lesson.commonSupportPilot) mountJourney(model, model, journey);
  else mountInlineJourney(model, model, journey);
  if (nativeModes && !questionReturn) {
    const routes = host.querySelector(".learning-routes");
    if (routes) gcseHubMore(routes);
  }
  if (id === "gas-exchange" && supplemental) {
    // The concentration and surface-area models extend the first check;
    // keep them before the folded-surface application, not all at the start.
    model.querySelector("#catchup-q1").closest("[data-catchup-check]").after(supplemental);
  }
  // Put the existing independent application before onward navigation. Its
  // draft and model use the same keys and reveal as the former disclosure.
  if (!senior && inlineWritingLessons.includes(id)) {
    model.querySelector(".school-completion").before(createWritingPractice("9." + id, year9Writing[id]));
  }
  if (streamlined) {
    const recap = schoolTakeHomeBox(id);
    const finish = model.querySelector(".school-completion");
    if (recap && finish) finish.before(recap);
  }
  // Position the requested explanation inside the lesson while the outer
  // dialog keeps keyboard focus on Return to question.
  if (targetedExplanation) targetedExplanation.scrollIntoView({block: "start"});
  mountLessonActivity();
}

loadLesson();
