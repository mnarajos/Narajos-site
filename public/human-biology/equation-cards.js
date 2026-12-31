/* Human Biology equation cards: one quantity on each line with its unit, as the GCSE and A-level cards do
   (/assets/gcse-equations.js). Each entry names a teaching paragraph by how it reads on the page. A paragraph that is
   only the equation gives way to the card; a sentence that explains it keeps its place, with the card after it. */
/* A classic script, so the quick start can load it with the other course files. */
import("/assets/gcse-equations.js").then(({ cardFor }) => {
const CARDS = [
  {id: "hbmagnification", pattern: /^Magnification = image size\s+actual size\.?$/, replace: true},
  {id: "hbmagnification", pattern: /^Magnification is image size\b.*Resolution is the ability/},
  {id: "hbheartrate", pattern: /^Heart rate = number of beats\s+time in seconds\s*× 60$/, replace: true},
  {id: "hbcardiac", pattern: /^Cardiac output = stroke volume × heart rate$/, replace: true},
  {id: "hbventilation", pattern: /^Pulmonary ventilation is tidal volume multiplied by breathing rate\./},
  {id: "bmi", pattern: /^BMI is mass in kilograms divided by height in metres squared\./}
];

const main = document.querySelector("main");
const done = new WeakSet();
function decorate() {
  main.querySelectorAll("p").forEach(paragraph => {
    if (done.has(paragraph) || paragraph.closest(".hb-take-home, .exam-traps")) return;
    const text = paragraph.textContent.replace(/\s+/g, " ").trim();
    const card = CARDS.find(item => item.pattern.test(text));
    if (!card) return;
    done.add(paragraph);
    paragraph.after(cardFor(card.id));
    // Hidden rather than removed, so scripts that read the lesson text still find it.
    if (card.replace) paragraph.hidden = true;
  });
}
new MutationObserver(decorate).observe(main, {childList: true, subtree: true});
decorate();
});
