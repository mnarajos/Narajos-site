import { question as q } from "./school-catchup-journey.js";
import { airSac, arrow, circle, compare, diagram, line, node, picture, blue, ink, rust, teal, text } from "./catchup-models.js";
import { cellDnaRibosomes, muscleCell } from "./gcse-learn-figures.js";
import { rootHairArt } from "./root-hair-art.js";
import { osmosisQuestionDiagram, year9Visual } from "./school-catchup-visuals.js";

const worked = (title, ...lines) => ({title, lines});
const reference = (label, render) => ({label, render});

export function readings(caption, headers, ...data) {
  return reference("Question data", () => {
    const table = node("table", "", "school-question-table");
    table.createCaption().textContent = caption;
    const header = table.createTHead().insertRow();
    for (const heading of headers) {
      const column = node("th", heading);
      column.scope = "col";
      header.append(column);
    }
    const body = table.createTBody();
    for (const row of data) {
      const tr = body.insertRow();
      for (const value of row) tr.insertCell().textContent = value;
    }
    const region = node("div", "", "writing-data");
    region.tabIndex = 0;
    region.setAttribute("role", "region");
    region.setAttribute("aria-label", caption);
    region.append(table);
    return region;
  });
}

export function waterLeavingCell() {
  return picture("A plant cell in concentrated brine", diagram(
    "A plant cell is surrounded by concentrated brine. Water crosses the cell membrane in both directions, with more moving out of the cell.", `
    <rect x="14" y="25" width="292" height="132" rx="10" fill="#f5f0e5" stroke="${rust}" stroke-width="2"/>
    <rect x="70" y="47" width="130" height="90" rx="8" fill="#e2f3f0" stroke="${teal}" stroke-width="3"/>
    ${text(135,75,"Cell contents",teal,17)}${text(135,96,"more dilute",teal,17)}
    ${text(253,54,"Brine",rust,17)}${text(253,73,"more",rust,17)}${text(253,92,"concentrated",rust,15)}
    ${arrow(168,110,243,110,blue,4)}${arrow(243,126,168,126,blue,1.5)}
    ${text(241,151,"Water",blue,17)}`,320,174),
    "Follow the thicker arrow: more water crosses out than back in. The boundary represents the partially permeable cell membrane.");
}


function plantCellJobs() {
  const leaf = node("figure", "", "catchup-picture");
  const image = node("img");
  image.className = "catchup-photo";
  image.src = "/assets/ks3-diagrams/palisade-cell.svg";
  image.alt = "Palisade cell with a cell wall, cell membrane, cytoplasm, vacuole, ribosomes, chloroplasts, mitochondria and a nucleus containing DNA.";
  image.width = 360;
  image.height = 280;
  leaf.append(image, node("figcaption", "Palisade cell: chloroplasts absorb light for photosynthesis."));
  const root = picture("Root hair cell", diagram(
    "A root hair cell has a long, thin extension that contacts the soil. The extension increases surface area for absorption. The cell has a wall, a vacuole and a nucleus, and it has no chloroplasts.", `
    ${rootHairArt}
    ${text(248,66,"Root hair","#000",18)}${line(248,74,248,112,"#000",1.3)}
    ${text(118,56,"Nucleus","#000",18,"end")}${line(123,52,151,60,"#000",1.3)}
    ${text(118,124,"Vacuole","#000",18,"end")}${line(123,118,150,118,"#000",1.3)}
    ${text(118,186,"Cell wall","#000",18,"end")}${line(123,180,133,180,"#000",1.3)}`,320,222),
    "The long extension increases the area in contact with soil, helping water and mineral ions enter. There are no chloroplasts, because there is no light underground.");
  return compare(leaf, root);
}

function concentrationPanel(title, from, to, against, substance) {
  const dots = [[40,70],[72,70],[48,120],[75,126],[86,70],[78,113],[192,98]];
  const positions = against ? dots.map(([x,y]) => [240-x,y]) : dots;
  const label = (x, value) => {
    const [place, amount] = value.split(": ");
    return text(x,20,place,ink,17) + (amount ? text(x,40,`(${amount})`,ink,17) : "");
  };
  return picture(title, diagram(
    `${substance} are ${against ? "less concentrated on the left and more concentrated on the right; a membrane carrier moves them from left to right, against the concentration gradient, using energy from respiration" : "more concentrated on the left and less concentrated on the right; net movement shown is from left to right, down the concentration gradient"}.`, `
    <rect x="10" y="49" width="220" height="99" rx="8" fill="#f5fafb" stroke="${teal}" stroke-width="2"/>
    ${line(120,50,120,148,teal,3)}
    ${against ? `<rect x="111" y="77" width="18" height="42" rx="5" fill="#e0c9eb" stroke="#69447f" stroke-width="2"/>` : ""}
    ${positions.map(([x,y]) => circle(x,y,5,"#eab776",rust)).join("")}
    ${arrow(87,98,153,98,blue,3)}
    ${label(60,from)}${label(180,to)}
    ${against ? line(100,160,111,116,ink,1.5)+text(95,182,"Carrier protein",ink,17) : line(155,160,120,140,ink,1.5)+text(165,182,"Membrane",ink,17)}`,240,195), against ? "The carrier protein uses energy from respiration to move particles towards the higher concentration." : "For particles able to cross the membrane, net diffusion is down the concentration gradient.");
}

function transportComparison() {
  return compare(concentrationPanel("Diffusion", "Higher", "Lower", false, "Particles"),
    concentrationPanel("Active transport", "Lower", "Higher", true, "Particles"));
}

function gutTransport() {
  return concentrationPanel("Absorption by a gut cell", "Gut lumen: lower", "Cell: higher", true, "Glucose molecules");
}

export function efficiencyExample() {
  return picture("Energy transferred by a lamp", diagram(
    "A lamp receives 120 joules. It transfers 30 joules by useful light and 90 joules to other transfers such as heating.", `
    <rect x="20" y="37" width="280" height="37" fill="#eff4f4" stroke="${ink}" stroke-width="2"/>
    <rect x="20" y="37" width="70" height="37" fill="#a9d3c9" stroke="${teal}" stroke-width="2"/>
    ${text(55,62,"30 J",ink,20)}${text(196,62,"90 J",ink,20)}
    ${text(55,103,"Useful light",teal,20)}${text(200,103,"Other transfers",ink,20)}
    ${text(160,140,"Total input: 120 J",ink,20)}`,320,160),
    "The useful part is one quarter of the whole: ⟦30|120⟧ = 0.25, or 25%.");
}

export function groupOneExamples() {
  const host = node("div");
  host.append(year9Visual("periodic-table"));
  // Same style as the lithium and sodium atoms, with the shells closer together so that four fit.
  const shells = [2, 8, 8, 1].map((count, shell) => {
    const radius = 44 + shell * 23;
    return circle(160, 122, radius, "none", "#95acb2") + Array.from({length: count}, (_, index) => {
      const angle = -Math.PI / 2 + index * 2 * Math.PI / count, outer = shell === 3;
      return circle(+(160 + radius * Math.cos(angle)).toFixed(1), +(122 + radius * Math.sin(angle)).toFixed(1), outer ? 6 : 4.5, outer ? "#edab65" : blue, outer ? rust : blue);
    }).join("");
  }).join("");
  host.append(picture("Potassium · 2, 8, 8, 1", diagram(
    "A potassium atom has four electron shells. Its electron arrangement is 2, 8, 8, 1. One electron is shown in the outer shell. The nucleus has 19 protons and 20 neutrons.",
    shells + circle(160, 122, 33, "#e5eeef", teal, 2) + text(160, 117, "19 p⁺", teal, 19) + text(160, 139, "20 n", ink, 19), 320, 246),
    "One electron in the outer shell, like lithium and sodium. It is furthest from the nucleus in potassium."));
  return host;
}

export function dissolvedIons() {
  const host = node("div");
  host.append(year9Visual("ionic-conduction"));
  host.append(picture("Ions in a salt solution", diagram(
    "A salt solution contains separated positive and negative ions. When a voltage is applied, the positive ions move toward the negative electrode and the negative ions move toward the positive electrode.", `
    <path d="M25 32v102h270V32" fill="#e6f3f6" stroke="${teal}" stroke-width="2"/>
    ${line(57,43,57,120,ink,5)}${line(263,43,263,120,ink,5)}${text(57,26,"−",blue,20)}${text(263,26,"+",rust,20)}
    ${circle(110,71,11,"#e7b783",rust)}${text(110,77,"+",ink,19)}${arrow(96,71,70,71,rust,2)}
    ${circle(208,98,11,"#cce4f1",blue)}${text(208,104,"−",ink,19)}${arrow(222,98,250,98,blue,2)}
    ${text(160,157,"Salt dissolved in water",ink,20)}`,320,170),
    "Follow the charged ions towards the electrodes of opposite charge. Water molecules are omitted to make the ion movement clear."));
  return host;
}

function mitosisInTissues() {
  const host = node("div");
  host.append(year9Visual("mitosis"));
  host.append(picture("New cells for repair and growth", diagram(
    "Skin cells divide near a damaged area during repair, and cells divide near a growing plant root tip. Both depend on copying and separating DNA before cell division.", `
    <path d="M20 55H105l9 15 9-15h32v59H20Z" fill="#f2d7c2" stroke="${rust}" stroke-width="2"/>
    ${[40,60,80,100,120,140].map(x=>circle(x,96,7,"#e9bca5",rust)).join("")}
    ${arrow(104,85,113,73,teal,2)}${arrow(124,85,116,73,teal,2)}
    <path d="M211 43h47v43q0 35-23 51-24-16-24-51Z" fill="#e9edd7" stroke="${teal}" stroke-width="2"/>
    ${[[224,91],[237,92],[250,92],[230,105],[244,105],[237,118]].map(([x,y])=>circle(x,y,4,"#c8dbb4",teal)).join("")}
    ${text(87,145,"Skin repair",ink,15)}${text(235,160,"Growing root tip",ink,15)}`,320,175),
    "Cell division contributes to repair in skin and growth at a root tip. The details are simplified."));
  return host;
}

const scaffolds = {
  "active-transport": [, {clue: "The ions are moving from lower to higher concentration.", hint: "What process supplies the energy needed to move ions this way?"}],
  mitosis: [, {clue: "Separate three events: copying DNA, dividing the nucleus, and dividing the rest of the cell.",
    hint: "Look for the point where the two nuclei form."}],
};

export function applyYear9Scaffolds(lessons) {
  // The membrane model explains the first two stages; the cell view applies it
  // to a different situation rather than assuming the opening view does so.
  lessons["cell-structures"].steps[0].after = cellDnaRibosomes;
  lessons["cell-structures"].steps[1].after = muscleCell;
  lessons["cell-structures"].steps[2].after = plantCellJobs;
  lessons["active-transport"].steps[0].after = transportComparison;
  lessons["active-transport"].steps[1].after = () => year9Visual("active-transport");
  lessons["active-transport"].steps[2].after = gutTransport;
  lessons.mitosis.steps[0].after = () => year9Visual("mitosis");
  lessons.mitosis.steps[1].after = () => year9Visual("mitosis");
  lessons.mitosis.steps[2].after = mitosisInTissues;
  lessons["atomic-number"].retry = q("A neutral oxygen atom gains two electrons. What happens?", "It becomes an oxygen ion with charge −2.",
    "The proton number is unchanged. Two extra electrons give a net negative charge of −2.",
    ["It becomes an oxygen ion with charge +2.", "Each added electron contributes a negative charge."],
    ["It becomes a different element.", "Changing protons would change the element. This change affects only electrons."]);
  for (const [id, additions] of Object.entries(scaffolds)) {
    lessons[id].steps = lessons[id].steps.map((step, index) => ({...step, ...additions[index]}));
  }
  // Worked figures are shown with the worked explanation only, not the
  // independent check. Each model is selected for the reasoning it supports.
  }
