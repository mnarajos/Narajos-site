/* A-level Biology equation cards. A card gives each quantity its own line with its unit, as the GCSE cards do
   (gcse-equations.js). STEPS replaces the equation sentence in a step-by-step lesson; NOTES puts a card after the line
   of a key-ideas page that states the equation. */
import { cardFor } from "./gcse-equations.js";

const fraction = "\u27e6[^\u27e7]+\u27e7";
const STEPS = {
  "a2micro:1": [["magnification", new RegExp("\\s*magnification = " + fraction)]],
  "a2mitindex:3": [["mitotic", new RegExp("Mitotic index = " + fraction + "\\.\\s*")]],
  "a4biodiv:2": [["diversity", /[\s\S]+/]],
  "a5prodeff:1": [["npp", /: NPP = GPP − R(?=\.)/]],
  "a5prodeff:2": [["consumer", /For a consumer, N = I − \(F \+ R\)\.\s*/]],
  "a5prodeff:4": [["transfer", new RegExp("Percentage efficiency of energy transfer = " + fraction + " × 100%\\.\\s*")]],
  "a7recapture:3": [["recapture", new RegExp("Population = " + fraction + "\\.\\s*")]]
};
const NOTES = {
  "a3-lungdata": {id: "pvr", starts: "Pulmonary ventilation rate =", replace: true},
  "a3-heart": {id: "cardiac", starts: "Cardiac output =", replace: true},
  "a5-chromat": {id: "pigment", starts: "Rf =", replace: false}
};

/* The nodes for one step: its text without the equation, then the card. Null means that the step has no card. */
function step(family, index, text) {
  const cards = STEPS[family + ":" + index];
  if (!cards) return null;
  let rest = text;
  cards.forEach(([, pattern]) => { rest = rest.replace(pattern, ""); });
  const nodes = [];
  if (rest.trim()) { const p = document.createElement("p"); p.textContent = rest.trim(); nodes.push(p); }
  return nodes.concat(cards.map(([id]) => cardFor(id)));
}

/* Key-ideas pages are built by the page's own script, sometimes before this module runs, so watch the page. */
function notes() {
  const route = /^#catchup-([a-z0-9]+)-([a-z0-9]+)/.exec(location.hash);
  const wanted = route && NOTES[route[1] + "-" + route[2]];
  if (!wanted) return;
  document.querySelectorAll("main .companion-chunk p").forEach(paragraph => {
    if (!paragraph.textContent.trim().startsWith(wanted.starts) || paragraph.nextElementSibling?.classList.contains("equation-card")) return;
    const card = cardFor(wanted.id);
    if (wanted.replace) paragraph.replaceWith(card); else paragraph.after(card);
  });
}

window.ALevelEquationCards = {step};
new MutationObserver(notes).observe(document.querySelector("main"), {childList: true, subtree: true});
notes();
