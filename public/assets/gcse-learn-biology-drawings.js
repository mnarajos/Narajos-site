// Drawn figures for the written GCSE Biology Learn pages, added or redrawn on 25 December 2026.
// Rules: docs/diagram-standard.md and the 25 December entry in docs/scientific-diagram-audit.md.
// Labels are names in lower case. Water is a blue wavy arrow. Other moving substances have thin wavy arrows in another colour.
import { diagram, node, picture, waterBlue } from "./catchup-models.js";

const K = "#000", CELL = "#fbeee9", CELL_EDGE = "#b0735f", PLANT = "#e4f1dd", PLANT_EDGE = "#4f7f55";
const ORANGE = "#b4540a", GREEN = "#2f6f3a", PURPLE = "#6d4a94", BLUE = "#2f6db0", RED = "#b23a2f";
const n = v => v.toFixed(1).replace(/\.0$/, "");
const lab = (x, y, value, anchor = "middle", colour = K, size = 18) => `<text x="${x}" y="${y}" fill="${colour}" font-size="${size}" text-anchor="${anchor}" font-weight="600">${value}</text>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K}" stroke-width="1.1" fill="none"/>`;
const path = (d, stroke, width = 2, fill = "none", more = "") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const dot = (x, y, r, fill, stroke = "none", width = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const number = (x, y, value) => dot(x, y, 11, "#fff", K, 1.2) + lab(x, y + 5.5, value, "middle", K, 16);

// A figure whose caption is a numbered sequence, matching the numbers in the drawing, with an optional closing note.
function sequence(title, drawing, stages, note) {
  const figure = picture(title, drawing), list = node("ol");
  list.style.cssText = "margin:.35rem 0;padding-left:1.4rem";
  list.append(...stages.map(stage => node("li", stage)));
  figure.querySelector("figcaption").append(list, ...(note ? [node("span", note)] : []));
  return figure;
}

// A wavy arrow in any direction. The head is a clean point at (x2, y2).
function wavy(x1, y1, x2, y2, colour, width = 2.2) {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length;
  const body = length - 10, waves = Math.max(1, Math.round(body / 13));
  let d = `M${x1} ${y1}`;
  for (let t = 1; t <= body; t += 1) {
    const side = 3.4 * Math.sin(2 * Math.PI * waves * t / body);
    d += `L${n(x1 + ux * t - uy * side)} ${n(y1 + uy * t + ux * side)}`;
  }
  const bx = x2 - ux * 10, by = y2 - uy * 10;
  return path(d, colour, width) + `<path d="M${n(bx - uy * 5)} ${n(by + ux * 5)}L${x2} ${y2}L${n(bx + uy * 5)} ${n(by - ux * 5)}Z" fill="${colour}"/>`;
}
function straight(x1, y1, x2, y2, colour = K, width = 2) {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length, bx = x2 - ux * 10, by = y2 - uy * 10;
  return `<path d="M${x1} ${y1}L${n(bx)} ${n(by)}" stroke="${colour}" stroke-width="${width}"/><path d="M${n(bx - uy * 5)} ${n(by + ux * 5)}L${x2} ${y2}L${n(bx + uy * 5)} ${n(by - ux * 5)}Z" fill="${colour}"/>`;
}

export function diffusionSpreading() {
  const start = [[26, 46], [44, 66], [30, 88], [56, 44], [62, 84], [76, 62], [48, 104], [80, 100], [94, 46], [98, 82], [20, 110], [112, 64], [206, 58], [262, 96]];
  const later = [[28, 160], [64, 186], [30, 214], [98, 160], [106, 216], [134, 186], [172, 162], [176, 216], [206, 188], [238, 160], [246, 214], [284, 186], [292, 154], [298, 218]];
  const box = y => `<rect x="4" y="${y}" width="312" height="90" rx="6" fill="#f4f8fb" stroke="#5f7683" stroke-width="2"/>`;
  return picture("Particles spreading out by diffusion",
    diagram("Two boxes of the same particles. Box 1, at the start: twelve particles are on the left and only two on the right, and a wavy arrow points from left to right. Box 2, later: the particles are evenly spread through the whole box.", `
      ${lab(4, 22, "1 at the start", "start")}${box(32)}${start.map(([x, y]) => dot(x, y, 6, "#e6a15c", ORANGE, 1.4)).join("")}${wavy(134, 78, 240, 78, ORANGE)}
      <g transform="translate(0 22)">${lab(4, 128, "2 later", "start")}${box(140)}${later.map(([x, y]) => dot(x, y, 6, "#e6a15c", ORANGE, 1.4)).join("")}</g>
      `, 320, 258),
    "In box 1, the concentration of particles is higher on the left. The arrow shows the net movement, from the higher concentration to the lower concentration. In box 2, the particles are evenly mixed. They still move randomly, but there is no net movement.");
}

export function bacterialCell() {
  const loop = "M92 104C78 84 108 74 122 88C134 100 146 72 164 82C182 92 166 108 182 114C200 122 190 146 170 138C156 132 150 152 132 146C114 140 118 128 102 130C84 132 80 116 92 104Z";
  return picture("A bacterial cell",
    diagram("A rod-shaped bacterial cell. A cell wall surrounds the cell membrane, and the cytoplasm is inside. One loop of DNA lies free in the cytoplasm. There are two small rings of DNA called plasmids. There is no nucleus.", `
      <rect x="40" y="54" width="240" height="116" rx="58" fill="#d8e8d2" stroke="${PLANT_EDGE}" stroke-width="5"/>
      <rect x="49" y="63" width="222" height="98" rx="49" fill="#fbf7ec" stroke="${CELL_EDGE}" stroke-width="2.2"/>
      ${path(loop, PURPLE, 2.6)}
      ${path("M220 90C228 82 240 88 236 98C233 107 218 104 220 90Z", ORANGE, 2.4)}${path("M214 134C212 124 228 122 232 130C236 140 218 146 214 134Z", ORANGE, 2.4)}
      ${lab(4, 24, "loop of DNA", "start")}${lead(80, 31, 119, 85)}
      ${lab(300, 24, "plasmid", "end")}${lead(262, 31, 236, 88)}
      ${lab(4, 204, "cell wall", "start")}${lead(46, 188, 58, 157)}
      ${lab(112, 226, "cell membrane")}${lead(120, 209, 128, 161)}
      ${lab(316, 204, "cytoplasm", "end")}${lead(266, 188, 250, 132)}
      `, 320, 236),
    "There is no nucleus. The loop of DNA lies free in the cytoplasm. Plasmids are small rings of DNA. Not to scale.");
}

// One long pair and one short pair of chromosomes. Two chromatids have swapped their tips, so all four gametes differ.
const M = "#7a4aa0", F = "#d98324";
const rod = (x, y, h, colour, tip) => path(`M${x} ${y - h}V${y + h}`, colour, 5.5) + (tip ? path(`M${x} ${y + h * .35}V${y + h}`, tip, 5.5) : "");
const cross = (x, y, h, colour, tip) => path(`M${x - 6} ${y - h}Q${x + 1} ${y} ${x - 6} ${y + h}`, colour, 5) + path(`M${x + 6} ${y - h}Q${x - 1} ${y} ${x + 6} ${y + h}`, colour, 5) +
  (tip ? path(`M${x + 3.4} ${y + h * .42}Q${x + 4.5} ${y + h * .7} ${x + 6} ${y + h}`, tip, 5) : "");
export function meiosisStages() {
  const cell = (x, y, r) => dot(x, y, r, CELL, CELL_EDGE, 2);
  return sequence("How meiosis makes gametes",
    diagram("Four stages of meiosis. 1: a cell with four chromosomes, a long pair and a short pair. 2: the chromosomes have been copied, so each has two strands. 3: the cell has divided into two cells, each with one long and one short copied chromosome. 4: both cells have divided again, giving four gametes. Each gamete has two single chromosomes, one long and one short, and all four gametes are different.", `
      ${number(16, 46, 1)}${cell(160, 46, 40)}${rod(140, 46, 20, M)}${rod(154, 46, 20, F)}${rod(168, 46, 11, M)}${rod(182, 46, 11, F)}
      ${straight(160, 90, 160, 112)}
      ${number(16, 156, 2)}${cell(160, 156, 42)}${cross(136, 156, 20, M, F)}${cross(156, 156, 20, F, M)}${cross(174, 156, 11, M)}${cross(190, 156, 11, F)}
      ${straight(136, 198, 112, 222)}${straight(184, 198, 208, 222)}
      ${number(16, 258, 3)}${cell(104, 258, 34)}${cross(94, 258, 20, M, F)}${cross(116, 258, 11, F)}${cell(216, 258, 34)}${cross(206, 258, 20, F, M)}${cross(228, 258, 11, M)}
      ${straight(88, 293, 72, 320)}${straight(120, 293, 132, 320)}${straight(200, 293, 190, 320)}${straight(232, 293, 250, 320)}
      ${number(16, 352, 4)}${[[68, M, null, F], [132, M, F, F], [196, F, null, M], [260, F, M, M]].map(([x, a, t, b]) => cell(x, 352, 28) + rod(x - 7, 352, 17, a, t) + rod(x + 8, 352, 9, b)).join("")}
      ${lab(164, 404, "gametes")}
      `, 320, 412),
    ["The cell has two pairs of chromosomes.", "The chromosomes are copied.", "The cell divides once.", "Both cells divide again, making four gametes."],
    "Each gamete has half the number of chromosomes, and all four are genetically different. (Beyond GCSE) Chromosomes in a pair can swap pieces, shown by the two-colour tips. Only four chromosomes are shown. A human body cell has 46, so a human gamete has 23.");
}

export function insulinGeneTransfer() {
  const GENE = "#2f8f4e", DNA = "#8a93b8", ring = (x, y, r, gene) => path(`M${n(x + r * Math.sin(.55))} ${n(y - r * Math.cos(.55))}A${r} ${r} 0 1 1 ${n(x - r * Math.sin(.55))} ${n(y - r * Math.cos(.55))}`, ORANGE, 5) +
    (gene ? path(`M${n(x - r * Math.sin(.55))} ${n(y - r * Math.cos(.55))}A${r} ${r} 0 0 1 ${n(x + r * Math.sin(.55))} ${n(y - r * Math.cos(.55))}`, GENE, 6.5) : "");
  return sequence("Putting the human insulin gene into bacteria",
    diagram("Four stages. 1: the insulin gene is part of a length of human DNA and is cut out by enzymes. 2: a plasmid, a ring of DNA from a bacterium, has been cut open, and the gene is beside it. 3: the gene is now part of the plasmid ring. 4: the plasmid is inside a bacterium, which makes insulin.", `
      ${number(14, 44, 1)}${path("M40 44H308", DNA, 8, "none", 'style="stroke-linecap:butt"')}${path("M140 44H200", GENE, 8, "none", 'style="stroke-linecap:butt"')}
      ${path("M140 32V56M200 32V56", K, 1.6, "none", 'stroke-dasharray="4 3"')}
      ${lab(40, 22, "human DNA", "start")}${lab(200, 80, "insulin gene", "middle", GENE)}
      ${straight(110, 58, 110, 104)}
      ${number(14, 140, 2)}${path("M58 140H118", GENE, 8, "none", 'style="stroke-linecap:butt"')}${ring(204, 140, 28, false)}${lab(240, 146, "plasmid", "start", ORANGE)}
      ${straight(148, 164, 148, 196)}
      ${number(14, 232, 3)}${ring(160, 232, 28, true)}
      ${straight(160, 266, 160, 290)}
      ${number(14, 336, 4)}<rect x="56" y="296" width="190" height="80" rx="40" fill="#f3f7ee" stroke="${PLANT_EDGE}" stroke-width="4"/>
      ${path("M84 336C76 318 100 314 108 326C118 340 126 312 142 324C156 336 144 352 128 346C112 342 94 358 84 336Z", PURPLE, 2.4)}${ring(196, 338, 20, true)}
      ${wavy(222, 324, 284, 324, BLUE)}${[[292, 312], [304, 326], [290, 338]].map(([x, y]) => dot(x, y, 4.5, "#a9c8ea", BLUE, 1.4)).join("")}
      ${lab(284, 366, "insulin", "middle", BLUE)}${lab(150, 398, "bacterium")}
      `, 320, 408),
    ["Enzymes cut the insulin gene out of human DNA.", "A plasmid is cut open.", "The gene is joined into the plasmid, which is the vector.", "The plasmid is put into a bacterium. The bacterium now makes human insulin."],
    "Not to scale.");
}

export function carbonCycle() {
  const PHOTO = GREEN, RESP = ORANGE, BURN = "#444", box = (x, y, w, h, fill, edge) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${edge}" stroke-width="2"/>`;
  const side = (x, y, value, colour) => `<text transform="translate(${x} ${y}) rotate(-90)" fill="${colour}" font-size="17" text-anchor="middle" font-weight="600">${value}</text>`;
  return picture("The carbon cycle",
    diagram("Carbon dioxide in the air is at the top. Photosynthesis takes it into plants. Respiration returns it from plants, animals and microorganisms. Burning returns it from fossil fuels. Carbon passes from plants to animals when animals eat plants, and from dead plants and animals to microorganisms.", `
      ${box(20, 6, 280, 36, "#eaf3fa", BLUE)}${lab(160, 30, "carbon dioxide in the air")}
      ${straight(26, 44, 26, 184, PHOTO, 2.6)}${side(16, 112, "photosynthesis", PHOTO)}
      ${straight(70, 184, 70, 44, RESP, 2.6)}${side(60, 112, "respiration", RESP)}
      ${straight(164, 184, 164, 44, RESP, 2.6)}${side(154, 112, "respiration", RESP)}
      ${straight(212, 292, 212, 44, RESP, 2.6)}${side(202, 112, "respiration", RESP)}
      ${straight(276, 184, 276, 44, BURN, 2.6)}${side(266, 112, "burning", BURN)}
      ${box(6, 188, 76, 36, PLANT, PLANT_EDGE)}${lab(44, 212, "plants")}
      ${box(122, 188, 80, 36, CELL, CELL_EDGE)}${lab(162, 212, "animals")}
      ${box(232, 188, 84, 54, "#ececec", "#555")}${lab(274, 210, "fossil")}${lab(274, 231, "fuels")}
      ${straight(84, 206, 120, 206)}${lab(102, 246, "eaten")}${lead(102, 230, 102, 211)}
      ${straight(40, 226, 88, 292)}${straight(164, 226, 154, 292)}${lab(4, 282, "death", "start")}
      ${box(76, 296, 148, 36, "#efe8f6", PURPLE)}${lab(150, 320, "microorganisms")}
      `, 320, 340),
    "Only photosynthesis takes carbon dioxide out of the air. Respiration and burning put it back. Microorganisms break down dead plants and animals, and they respire too.");
}

export function thyroxineFeedback() {
  const box = (x, y, w, fill, edge, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="8" fill="${fill}" stroke="${edge}" stroke-width="2"/>${lab(x + w / 2, y + 23, a)}${lab(x + w / 2, y + 44, b)}`;
  const HOT = ["#fbe9dc", ORANGE], COOL = ["#e3edf8", BLUE];
  return picture("Negative feedback controls thyroxine",
    diagram("The normal level of thyroxine is in the middle. Above it: if the level is too high, less thyroxine is released, and the level returns to normal. Below it: if the level is too low, more thyroxine is released, and the level returns to normal.", `
      ${box(4, 6, 140, ...HOT, "level is", "too high")}${box(176, 6, 140, ...HOT, "less thyroxine", "released")}
      <rect x="50" y="112" width="220" height="54" rx="8" fill="#e6f1e3" stroke="${PLANT_EDGE}" stroke-width="2.4"/>${lab(160, 135, "normal level")}${lab(160, 156, "of thyroxine")}
      ${box(4, 218, 140, ...COOL, "level is", "too low")}${box(176, 218, 140, ...COOL, "more thyroxine", "released")}
      ${straight(80, 110, 80, 64, ORANGE, 2.6)}${straight(145, 33, 174, 33, ORANGE, 2.6)}${straight(240, 62, 240, 108, ORANGE, 2.6)}
      ${straight(80, 168, 80, 214, BLUE, 2.6)}${straight(145, 245, 174, 245, BLUE, 2.6)}${straight(240, 216, 240, 170, BLUE, 2.6)}
      `, 320, 278),
    "Start in the middle. If the level changes, follow the arrows round. The response always works against the change, so the level returns to normal.");
}

export function rootHairIons() {
  const ion = ([x, y]) => dot(x, y, 4.6, "#eda55f", ORANGE, 1.3);
  const cell = "M156 44H300V206H156V152H34Q22 152 22 134T34 116H156Z";
  const inside = [[176, 66], [202, 58], [232, 64], [264, 60], [286, 78], [180, 92], [210, 98], [238, 92], [172, 122], [198, 130], [150, 132], [122, 138], [92, 130], [178, 158], [186, 188], [214, 194], [240, 190], [266, 196], [288, 176], [286, 112], [58, 140]];
  return picture("A root hair cell absorbing mineral ions",
    diagram("A root hair cell with a long hair that reaches into the soil. There are only four mineral ions in the soil and many mineral ions inside the cell. A wavy arrow shows an ion moving from the soil, across the cell membrane, into the root hair. A mitochondrion is inside the cell.", `
      <rect x="0" y="30" width="320" height="190" fill="#efe5d6"/>
      ${path(cell, PLANT_EDGE, 7, PLANT)}${path(cell, "#fff", 2.4)}${path(cell, CELL_EDGE, 1.4)}
      ${dot(244, 146, 17, "#c9b8df", PURPLE, 1.8)}
      <g transform="translate(200 164) rotate(-12)"><rect x="-15" y="-7.5" width="30" height="15" rx="7.5" fill="#f6dfae" stroke="#a8693c" stroke-width="1.6"/>${path("M-9 2l2.500-4.500l2.500 4.500l2.500-4.500l2.500 4.500l2.500-4.500l2.500 4.500l2.500-4.500", "#a8693c", 1.2)}</g>
      ${[[24, 62], [104, 92], [48, 190], [126, 186]].map(ion).join("")}${inside.map(ion).join("")}
      ${wavy(74, 74, 74, 138, ORANGE)}
      ${lab(20, 20, "soil", "start")}${lab(232, 20, "root hair cell")}${lead(228, 26, 226, 74)}${lead(40, 26, 52, 50)}
      ${lab(4, 244, "mineral ion", "start")}${lead(46, 228, 48, 193)}
      ${lab(316, 244, "mitochondrion", "end")}${lead(232, 228, 203, 169)}
      `, 320, 254),
    "The concentration of mineral ions is higher inside the cell than in the soil. The arrow shows active transport, which moves ions into the cell against the concentration gradient. This needs energy from respiration, which happens in mitochondria.");
}

export function alveolusCapillary() {
  const cx = 134, cy = 128, r = 78, cells = Array.from({length: 13}, (_, i) => -62 + i * 22.6), pt = (a, q) => [cx + q * Math.cos(a * Math.PI / 180), cy + q * Math.sin(a * Math.PI / 180)];
  const arc = (q, a, b) => { const [x1, y1] = pt(a, q), [x2, y2] = pt(b, q); return `M${n(x1)} ${n(y1)}A${q} ${q} 0 ${b - a > 180 ? 1 : 0} 1 ${n(x2)} ${n(y2)}`; };
  const wall = cells.map(a => { const [x, y] = pt(a, r - 5); return path(arc(r - 5, a - 9.6, a + 9.6), CELL_EDGE, 11) + path(arc(r - 5, a - 9.6, a + 9.6), CELL, 8) + dot(n(x), n(y), 2.6, PURPLE); }).join("");
  const blood = arc(r + 22, -84, 122), red = [-66, -38, -10, 34, 62, 92, 112].map(a => { const [x, y] = pt(a, r + 22); return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="6" ry="9" transform="rotate(${n(a)} ${n(x)} ${n(y)})" fill="${a > 40 ? "#7d3b52" : "#c9443a"}"/>`; }).join("");
  const [ox, oy] = pt(-10, r + 20), [bx, by] = pt(34, r + 22);
  return picture("Gas exchange in an alveolus",
    diagram("An alveolus, a round air sac with a wall one cell thick, and a capillary that curves closely around it. A red wavy arrow shows oxygen moving from the air in the alveolus into a red blood cell. A grey wavy arrow shows carbon dioxide moving from the blood into the air in the alveolus.", `
      <defs><linearGradient id="gcse-alv" gradientUnits="userSpaceOnUse" x1="0" y1="226" x2="0" y2="30"><stop offset=".25" stop-color="#b9c6e6"/><stop offset=".7" stop-color="#f2bab4"/></linearGradient></defs>
      ${path(blood, "#a8505c", 31, "none", 'style="stroke-linecap:butt"')}${path(blood, "url(#gcse-alv)", 27, "none", 'style="stroke-linecap:butt"')}${red}
      ${dot(cx, cy, r - 10, "#eef6fb")}${wall}
      ${wavy(138, 108, Math.round(ox), Math.round(oy), RED)}${wavy(Math.round(bx), Math.round(by), 142, 146, "#555")}
      ${lab(112, 92, "oxygen", "middle", RED)}${lab(102, 134, "carbon", "middle", "#444")}${lab(102, 154, "dioxide", "middle", "#444")}
      ${lab(4, 22, "alveolus", "start")}${lead(46, 28, 78, 78)}
      ${lab(316, 22, "capillary", "end")}${lead(268, 28, 218, 73)}
      ${lab(316, 268, "red blood cell", "end")}${lead(262, 252, 183, 218)}
      `, 320, 278),
    "Oxygen diffuses from the air in the alveolus into the blood. Carbon dioxide diffuses the other way, and you breathe it out. The walls are thin, so the diffusion distance is short. Blue shows blood with little oxygen and red shows blood with more oxygen. Not to scale.");
}

export function enzymeDenatured() {
  const pac = (x, y, r, half, mouth) => { const a = half * Math.PI / 180, c = r * Math.cos(a), s = r * Math.sin(a); return path(`M${n(x + c)} ${n(y - s)}A${r} ${r} 0 1 0 ${n(x + c)} ${n(y + s)}${mouth}Z`, "#3f6b9c", 2.2, "#cfe0f2"); };
  const wedge = (x, y, r, half, dx) => { const a = half * Math.PI / 180, c = r * Math.cos(a), s = r * Math.sin(a); return path(`M${x + dx} ${y}L${n(x + c + dx)} ${n(y - s)}A${r} ${r} 0 0 1 ${n(x + c + dx)} ${n(y + s)}Z`, "#a8693c", 2, "#f0c27a"); };
  return picture("An enzyme before and after it is denatured",
    diagram("Two enzymes, each a circle with a gap called the active site. In the normal enzyme, the gap is a wedge shape and a wedge-shaped substrate is about to fit into it. In the denatured enzyme, the gap has a wide, uneven shape, and the same substrate does not fit.", `
      ${lab(78, 22, "normal")}${lab(240, 22, "denatured")}
      ${pac(62, 96, 48, 32, `L62 96`)}${wedge(62, 96, 48, 30, 30)}
      ${pac(222, 96, 48, 50, `Q236 126 240 108Q222 100 236 90Q246 76 ${n(222 + 48 * Math.cos(50 * Math.PI / 180))} ${n(96 - 48 * Math.sin(50 * Math.PI / 180))}`)}${wedge(222, 96, 48, 30, 42)}
      ${lab(4, 190, "active site", "start")}${lead(52, 174, 78, 103)}
      ${lab(174, 190, "substrate")}${lead(162, 174, 126, 108)}${lead(196, 174, 292, 114)}
      ${lab(151, 50, "enzyme")}${lead(130, 56, 94, 72)}${lead(172, 56, 200, 68)}
      `, 320, 200),
    "The substrate fits the active site because the shapes match. When the enzyme is denatured, the active site changes shape, so the substrate does not fit.");
}

export function plantTransport() {
  const leaf = (d) => path(d, PLANT_EDGE, 2, "#cfe6c6");
  return picture("Xylem and phloem in a plant",
    diagram("A plant with roots, a stem, two leaves and a growing tip. Two tubes run up the stem side by side. In the xylem, a blue wavy arrow goes up from the roots to the leaves. In the phloem, orange wavy arrows go both up to the growing tip and down to the roots.", `
      <rect x="0" y="262" width="320" height="58" fill="#efe5d6"/>
      ${leaf("M130 118C96 84 50 84 22 104C52 132 96 136 130 128Z")}${leaf("M190 118C224 84 270 84 298 104C268 132 224 136 190 128Z")}
      ${path("M130 270V60Q130 34 160 26Q190 34 190 60V270Z", PLANT_EDGE, 2, PLANT)}
      ${path("M140 264C120 288 96 288 76 304M160 266V312M180 264C200 288 224 288 244 304", "#a98a5e", 5)}
      <rect x="136" y="64" width="20" height="204" fill="#dcebf8" stroke="${BLUE}" stroke-width="1.8"/><rect x="164" y="64" width="20" height="204" fill="#fbe6d3" stroke="${ORANGE}" stroke-width="1.8"/>
      ${wavy(146, 262, 146, 72, waterBlue)}${wavy(174, 116, 174, 72, ORANGE)}${wavy(174, 134, 174, 262, ORANGE)}
      ${lab(4, 172, "xylem", "start", BLUE)}${lab(4, 194, "water and", "start", BLUE)}${lab(4, 214, "mineral ions", "start", BLUE)}${lead(56, 166, 137, 160)}
      ${lab(316, 172, "phloem", "end", ORANGE)}${lab(316, 194, "dissolved", "end", ORANGE)}${lab(316, 214, "sugars", "end", ORANGE)}${lead(252, 166, 183, 160)}
      ${lab(12, 66, "leaf", "start")}${lead(34, 72, 58, 96)}${lab(312, 40, "growing tip", "end")}${lead(212, 36, 172, 40)}
      ${lab(312, 292, "root", "end")}${lead(272, 287, 232, 295)}
      `, 320, 320),
    "Xylem carries water and mineral ions up from the roots to the leaves. Phloem carries dissolved sugars from the leaves to the rest of the plant, both up and down. This is called translocation.");
}

// Layout follows Dr Narajos's whiteboard drawing: names in each neurone's own colour, the sensory cell body on a short stalk, cup-shaped ends.
export function reflexArc() {
  const S = "#1f6b4f", R = PURPLE, MO = RED, cup = (x, y, d, c) => path(`M${x} ${y}m${d === "r" ? "7 -8q-9 8 0 16" : d === "l" ? "-7 -8q9 8 0 16" : "-8 7q8 -9 16 0"}`, c, 3);
  return picture("A reflex arc",
    diagram("A reflex arc. An impulse passes from a receptor in the skin of a fingertip along the sensory neurone to the spinal cord, across a synapse to the relay neurone, across another synapse to the motor neurone, and out to a muscle, the effector.", `
      <ellipse cx="252" cy="146" rx="64" ry="104" fill="#f6f1e6" stroke="#9b8f77" stroke-width="2"/>
      ${path("M96 70H26Q4 70 4 90T26 110H96", CELL_EDGE, 2, "#f8ddd0")}${path("M8 80Q16 70 34 72Q36 80 28 84Q16 86 8 80Z", CELL_EDGE, 1.2, "#fff3ec")}${path("M66 72q4 6 0 12M66 108q4 -6 0 -12", CELL_EDGE, 1.2)}
      ${path("M0 196C20 180 48 182 70 200C48 220 20 220 0 206Z", "#9c4a42", 2, "#e7a79f")}${path("M4 198C24 190 44 190 62 200M4 204C24 210 44 210 62 200", "#9c4a42", 1)}
      ${path("M26 95H206", S, 3)}${path("M160 95V72", S, 3)}${dot(160, 61, 11, "#d5ebe0", S, 2.4)}${dot(160, 61, 3, S)}${path("M26 95l-9 -5M26 95l-9 5M26 95h-10", S, 2.4)}${cup(206, 95, "r", S)}
      ${path("M227 104V174", R, 3)}${dot(227, 95, 10, "#e4d9f0", R, 2.4)}${dot(227, 95, 3, R)}${cup(227, 174, "d", R)}
      ${path("M217 200H76", MO, 3)}${dot(227, 200, 11, "#f6d6d1", MO, 2.4)}${dot(227, 200, 3, MO)}${path("M76 200l-9 -7M76 200l-9 7", MO, 2.4)}
      ${straight(106, 82, 140, 82)}${straight(150, 214, 118, 214)}
      ${lab(160, 40, "sensory neurone", "middle", S)}${lab(240, 134, "relay", "start", R)}${lab(240, 154, "neurone", "start", R)}${lab(146, 240, "motor neurone", "middle", MO)}
      ${lab(2, 22, "receptor", "start")}${lead(30, 28, 22, 92)}${lab(2, 246, "effector", "start")}${lead(28, 230, 32, 206)}${lab(252, 272, "spinal cord")}${lead(252, 256, 252, 238)}
      `, 320, 280),
    "Black arrows show the direction of the impulse. The receptor is in the skin and the effector here is a muscle. There is a tiny gap, called a synapse, between the neurones. The impulse does not pass through the conscious part of the brain, so the response is rapid.");
}

export function synapseChemical() {
  const bits = [[150, 74], [146, 92], [152, 110], [164, 82], [168, 102]];
  return picture("A synapse",
    diagram("The rounded end of one neurone on the left and the start of the next neurone on the right, with a gap, the synapse, between them. A black arrow shows an electrical impulse arriving along the first neurone. A wavy arrow shows a chemical diffusing across the gap. Another black arrow shows a new impulse in the next neurone.", `
      ${path("M4 80H62C80 80 84 46 112 46C142 46 142 138 112 138C84 138 80 104 62 104H4", "#3f6b9c", 2.2, "#cfe0f2")}
      ${path("M316 80H262C240 80 236 50 210 46C190 60 190 124 210 138C236 134 240 104 262 104H316", "#3f6b9c", 2.2, "#cfe0f2")}
      ${[[108, 68], [120, 84], [112, 104], [122, 118], [98, 88], ...bits].map(([x, y]) => dot(x, y, 4, "#eda55f", ORANGE, 1.2)).join("")}
      ${wavy(126, 94, 214, 94, ORANGE)}${straight(14, 92, 72, 92)}${straight(246, 92, 306, 92)}
      ${lab(40, 66, "impulse")}${lab(276, 40, "new")}${lab(276, 62, "impulse")}
      ${lab(160, 24, "chemical", "middle", ORANGE)}
      ${lab(160, 176, "synapse")}${lead(164, 159, 164, 126)}
      `, 320, 186),
    "The electrical impulse does not cross the gap. The first neurone releases a chemical, which diffuses across and starts a new electrical impulse in the next neurone.");
}

// Triple only: skin when the body is too hot and too cold. The vessels stay in place; only their width and the flow change.
export function skinTemperature() {
  const SKIN = "#f7e0d3", SURFACE = "#e7bfa9", BLOOD = "#c0564a", SWEAT = "#7fb6dd";
  const panel = (y, hot) => {
    const w = hot ? 17 : 6, loops = [66, 160, 254];
    return lab(8, y + 18, hot ? "too hot" : "too cold", "start") + (hot ? lab(113, y + 18, "sweat") + lead(113, y + 23, 113, y + 30) : "") +
      `<rect x="8" y="${y + 44}" width="304" height="100" fill="${SKIN}"/>` +
      `<rect x="8" y="${y + 44}" width="304" height="14" fill="${SURFACE}"/>` +
      path(`M14 ${y + 126}H306`, BLOOD, w) +
      loops.map(x => path(`M${x - 20} ${y + 126}C${x - 20} ${y + 56} ${x + 20} ${y + 56} ${x + 20} ${y + 126}`, BLOOD, hot ? 8 : 2.5)).join("") +
      (hot ? [113, 207].map(x => path(`M${x} ${y + 108}q-8 -10 0 -18t0 -18t0 -28`, "#8a6f63", 2.5) + path(`M${x} ${y + 108}c-13 -2 -9 14 2 10s6 -15 -6 -9s-2 17 9 11`, "#8a6f63", 2.5) +
        path(`M${x} ${y + 27}q7 10 0 13q-7 -3 0 -13z`, "#3f7fae", 1.2, SWEAT)).join("") : "") +
      (hot ? wavy(40, y + 44, 40, y + 6 + 18, ORANGE) + wavy(284, y + 44, 284, y + 6, ORANGE) : wavy(284, y + 44, 284, y + 26, ORANGE, 1.6));
  };
  return picture("Skin when too hot and too cold",
    diagram("Two sections through skin. Too hot: the blood vessel and the capillary loops near the surface are wide, drops of sweat lie on the surface and large arrows show energy leaving. Too cold: the vessel and loops are narrow, there is no sweat and only a small arrow shows energy leaving.",
      panel(0, true) + panel(158, false) +
      lab(160, 334, "narrow blood vessel") + lead(160, 318, 160, 287), 320, 342),
    "Orange arrows show energy transferred to the surroundings. Wider vessels let more blood flow near the surface.");
}

// Triple only: dialysis. Blood and dialysis fluid on opposite sides of a partially permeable membrane.
export function dialysisMembrane() {
  const urea = (x, y) => dot(x, y, 6, PURPLE);
  const glucose = (x, y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${ORANGE}"/>`;
  return picture("Dialysis",
    diagram("Blood and dialysis fluid separated by a dashed partially permeable membrane. Many urea particles are in the blood and arrows show urea moving through the membrane into the fluid. Glucose is at the same concentration on both sides.",
      `<rect x="8" y="34" width="304" height="86" fill="#f6dcd8"/><rect x="8" y="120" width="304" height="86" fill="#e3f0f8"/>` +
      path("M8 120H312", K, 2.6, "none", 'stroke-dasharray="14 9"') +
      lab(8, 22, "blood", "start") + lab(312, 22, "membrane", "end") + lead(290, 29, 290, 120) +
      lab(8, 232, "dialysis fluid", "start") +
      [[34, 58], [84, 84], [138, 56], [196, 80], [250, 60], [66, 100], [230, 98]].map(p => urea(...p)).join("") +
      [[58, 66], [168, 96], [268, 92]].map(p => glucose(...p)).join("") +
      [[58, 176], [168, 190], [268, 172]].map(p => glucose(...p)).join("") +
      wavy(110, 80, 110, 164, PURPLE) + wavy(204, 98, 204, 176, PURPLE) +
      urea(20, 254) + lab(32, 260, "urea", "start") + glucose(100, 254) + lab(112, 260, "glucose", "start"), 320, 270),
    "Urea diffuses out of the blood. Glucose is the same concentration on both sides, so there is no overall loss.");
}

// Triple only: ethene ripens fruit picked unripe.
export function etheneRipening() {
  // A thick crescent with a stalk, a ridge and a dark tip, so it reads as a banana.
  const banana = (x, y, fill, edge) => `<g transform="translate(${x} ${y})">` +
    path("M15 14L11 3L21 1L27 12Z", edge, 2, fill) +
    path("M15 14C22 11 27 12 31 17C42 31 62 34 82 25C91 21 98 26 96 33C88 55 62 65 42 59C20 52 9 33 15 14Z", edge, 2.2, fill) +
    path("M21 22C27 43 56 57 91 32", edge, 1.4) + path("M91 25L97 24L99 31L95 34Z", "#4a3218", 1.5, "#4a3218") + "</g>";
  const stage = (y, fill, edge, a, b) => `<rect x="8" y="${y}" width="304" height="74" rx="10" fill="#f7f8f6" stroke="#8a949e"/>` +
    banana(22, y + 6, fill, edge) + lab(215, y + 32, a) + lab(215, y + 56, b);
  const down = y => path(`M160 ${y}v18m-7 -8l7 8l7 -8`, K, 2);
  return picture("Using ethene to ripen bananas",
    diagram("Three stages. A green banana is picked while unripe and hard. It is transported while still green. Ethene is added and the banana turns yellow and ripe, ready to sell.",
      stage(4, "#a9c86a", "#55742c", "picked unripe", "and hard") + down(82) +
      stage(106, "#a9c86a", "#55742c", "transported", "without damage") + down(184) +
      stage(208, "#f4d34d", "#8a6d12", "ethene added:", "ripe to sell"), 320, 288),
    "Ethene is a plant hormone. Using it lets sellers control when fruit ripens.");
}

// Triple only: where the biomass eaten by an animal goes. Arrow widths are not to scale.
export function biomassLosses() {
  const box = (x, y, w, h, fill, ...words) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="#59636f"/>` +
    words.map((word, i) => lab(x + w / 2, y + h / 2 + 6 + (i - (words.length - 1) / 2) * 21, word)).join("");
  const go = d => path(d, K, 2);
  return picture("Where the biomass goes",
    diagram("A flow chart. Biomass in plants is eaten by an animal. Some is egested in faeces. Some is used in respiration and leaves as carbon dioxide and water. Some leaves in urine. Only about 10 per cent becomes new biomass in the animal.",
      box(70, 4, 180, 44, "#dcefd9", "plants eaten") + go("M160 48v26m-7 -8l7 8l7 -8") +
      box(74, 76, 172, 62, "#fbeee9", "animal: 10%", "new biomass") +
      go("M74 107H62V156m-7 -8l7 8l7 -8") + go("M246 107H258V156m-7 -8l7 8l7 -8") + go("M160 138V236m-7 -8l7 8l7 -8") +
      box(4, 158, 120, 62, "#eee8dc", "egested", "in faeces") +
      box(196, 158, 120, 62, "#eee8dc", "urea in", "urine") +
      box(4, 238, 312, 62, "#eee8dc", "used in respiration: leaves", "as carbon dioxide and water"), 320, 304),
    "Only about 10% of the biomass is passed to the next level as new biomass.");
}

// Triple only: a large mesh lets young fish swim through.
export function meshSize() {
  const fish = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})">` +
    path("M-30 0Q-8 -20 22 0Q-8 20 -30 0Z", "#2b4a63", 2, fill) + path("M-30 0l-16 -13v26z", "#2b4a63", 2, fill) + dot(8, -4, 2.6, K) + "</g>";
  let net = "";
  for (let k = -4; k <= 9; k++) net += `M${190 + k * 34} 30l-120 200M${190 + k * 34 - 120} 30l120 200`;
  return picture("Net mesh size",
    diagram("A fishing net with large holes. A small young fish is swimming through one of the holes. A large fish is held back by the net.",
      `<svg x="152" y="30" width="80" height="200" viewBox="152 30 80 200">${path(net, "#7a6a4f", 2)}</svg>` +
      fish(95, 100, 1.75, "#a9c9e0") + fish(278, 160, .55, "#a9c9e0") + path("M172 160H250", "#2b4a63", 1.6, "none", 'stroke-dasharray="5 4"') +
      lab(8, 22, "large fish held", "start") + lab(312, 252, "young fish slips through", "end") + lead(278, 232, 278, 170) +
      lab(192, 22, "net"), 320, 262),
    "Young fish can escape, grow and breed, so stocks are not used up.");
}

// Glucose into a cell, and water out when the solution outside is concentrated. GCSE wording of the A-level figure.
export function glucoseIntoCells() {
  return picture("Glucose and water at the cell membrane",
    `<svg viewBox="0 0 300 418" role="img" aria-label="Glucose diffuses into a cell through the cell membrane. When there is a concentrated glucose solution outside the cell, water moves out of the cell by osmosis." xmlns="http://www.w3.org/2000/svg" style="font:16px system-ui,sans-serif;fill:#233e4c"><text x="150" y="20" text-anchor="middle">Glucose diffuses</text><text x="150" y="40" text-anchor="middle">into the cell</text><g fill="#e9bd8d" stroke="#a76125" stroke-width="2" stroke-linejoin="round"><path d="M66.0 70.0L60.5 79.5L49.5 79.5L44.0 70.0L49.5 60.5L60.5 60.5Z"/><path d="M116.0 70.0L110.5 79.5L99.5 79.5L94.0 70.0L99.5 60.5L110.5 60.5Z"/><path d="M181.0 64.0L175.5 73.5L164.5 73.5L159.0 64.0L164.5 54.5L175.5 54.5Z"/></g><text x="20" y="110">outside the cell</text><path d="M20 116h260" stroke="#32776d" stroke-width="6"/><rect x="152" y="102" width="36" height="28" rx="8" fill="#cbdcf0" stroke="#537a94" stroke-width="2"/><path d="M170 78q6 6.5 0 13q-6 6.5 0 13q6 6.5 0 13q-6 6.5 0 13q6 6.5 0 13q-6 6.5 0 13L170 166m-6 -7L170 166l6 -7" stroke="#a76125" stroke-width="2.5" fill="none" stroke-linejoin="round"/><g style="fill:#8a4e1c"><text x="188" y="70">glucose</text><text x="194" y="147">diffusion</text></g><text x="20" y="132">inside the cell</text><path d="M20 190h260" stroke="#d6e1de" stroke-width="2"/><text x="150" y="222" text-anchor="middle">Concentrated glucose solution</text><text x="150" y="242" text-anchor="middle">outside the cell</text><g fill="#e9bd8d" stroke="#a76125" stroke-width="2" stroke-linejoin="round"><path d="M59.0 270.0L53.5 279.5L42.5 279.5L37.0 270.0L42.5 260.5L53.5 260.5Z"/><path d="M99.0 270.0L93.5 279.5L82.5 279.5L77.0 270.0L82.5 260.5L93.5 260.5Z"/><path d="M139.0 270.0L133.5 279.5L122.5 279.5L117.0 270.0L122.5 260.5L133.5 260.5Z"/><path d="M223.0 270.0L217.5 279.5L206.5 279.5L201.0 270.0L206.5 260.5L217.5 260.5Z"/><path d="M263.0 270.0L257.5 279.5L246.5 279.5L241.0 270.0L246.5 260.5L257.5 260.5Z"/></g><text x="20" y="312">outside the cell</text><path d="M20 318h260" stroke="#32776d" stroke-width="6"/><path d="M170 388q6 -6.11111 0 -12.2222q-6 -6.11111 0 -12.2222q6 -6.11111 0 -12.2222q-6 -6.11111 0 -12.2222q6 -6.11111 0 -12.2222q-6 -6.11111 0 -12.2222q6 -6.11111 0 -12.2222q-6 -6.11111 0 -12.2222q6 -6.11111 0 -12.2222L170 268m-6 7L170 268l6 7" stroke="#1d63c4" stroke-width="2.5" fill="none" stroke-linejoin="round"/><text x="20" y="334">inside the cell</text><g style="fill:#1d63c4"><text x="184" y="340">osmosis</text><text x="170" y="408" text-anchor="middle">water</text></g></svg>`,
    "Cells need glucose for respiration. If the glucose concentration of the blood is very high, water moves out of cells by osmosis.");
}
