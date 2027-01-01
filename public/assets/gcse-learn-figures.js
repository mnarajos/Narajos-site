// Drawn figures for the written GCSE Learn pages. Each entry names the part it follows and builds the figure.
// Cells follow docs/diagram-standard.md: soft colour at GCSE, black labels and straight black label lines.
import { circle, diagram, line, picture, violet, waterArrow } from "./catchup-models.js";
import { leafSection } from "./leaf-section.js";
import { atmosphereColumn, chargingByRubbing, earParts, echoSounding, fissionDiagram, gasVolume, inducedPd, leverDiagram, loudspeakerParts, reflectionRays, relayCircuit, skydiverStages, transformerCore, upthrustDiagram } from "./gcse-learn-physics-triple-drawings.js";
import { acidFormulae, additionPolymer, alcoholFormulae, aminoAcid, atomEconomySplit, bromineWaterTest, condensationPolymer, flameColours, fuelCell, lineSpectra, nanoCubes, phosphateRock, polymerChains, simpleCell } from "./gcse-learn-chemistry-drawings.js";
import { biomassLosses, dialysisMembrane, diffusionSpreading, etheneRipening, meshSize, skinTemperature } from "./gcse-learn-biology-drawings.js";

const K = "#000", WALL = "#b0735f", MITO = "#a8693c";
const lab = (x, y, value, anchor = "middle") => `<text x="${x}" y="${y}" fill="${K}" font-size="17" text-anchor="${anchor}" font-weight="600">${value}</text>`;
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, K, 1.3);
const mito = (x, y, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})">` +
  `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="#f6dfae" stroke="${MITO}" stroke-width="1.5"/>` +
  `<path d="M-8 2l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4" fill="none" stroke="${MITO}" stroke-width="1.1" stroke-linejoin="round"/></g>`;
const dots = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#000"/>`).join("");

export function muscleCell() {
  const cell = `<path d="M14 120C66 54 254 54 306 120C254 186 66 186 14 120Z" fill="#f6e0dc" stroke="${WALL}" stroke-width="2"/>`;
  const fibres = `<g fill="none" stroke="#9c6b59" stroke-width="1.5"><path d="M32 104Q160 74 288 104"/><path d="M22 120H298"/><path d="M32 136Q160 166 288 136"/></g>`;
  const mitochondria = [[72, 112, -8], [100, 136, 6], [122, 104, 0], [166, 136, 4], [176, 106, -6], [206, 112, 6], [252, 110, -4], [262, 132, 6], [140, 128, 0]]
    .map(([x, y, t]) => mito(x, y, t)).join("");
  const nucleus = `<ellipse cx="222" cy="148" rx="22" ry="9" fill="#9a86b8" stroke="${violet}" stroke-width="1.8"/>`;
  const ribosomes = dots([[96, 100], [88, 122], [112, 120], [150, 116], [154, 144], [190, 128], [194, 98], [240, 126], [128, 146], [64, 126], [230, 100], [270, 120]]);
  return picture("Inside a muscle cell",
    diagram("A long, spindle-shaped muscle cell with protein fibres along its length, many mitochondria, a small nucleus to one side and tiny ribosomes in the cytoplasm, all inside the cell membrane.", `
      ${cell}${fibres}${mitochondria}${nucleus}${ribosomes}
      ${lab(8, 22, "ribosome", "start")}${lead(38, 30, 95.5, 99)}
      ${lab(314, 22, "cell membrane", "end")}${lead(270, 30, 262, 88.5)}
      ${lab(150, 222, "protein fibres")}${lead(150, 206, 150, 151.5)}
      ${lab(8, 252, "mitochondrion", "start")}${lead(42, 236, 70, 119)}
      ${lab(314, 252, "nucleus", "end")}${lead(286, 236, 237.6, 154.4)}
      `, 320, 262),
    "Protein filaments slide past one another so the muscle cell contracts, and the many mitochondria release the energy for this. The tiny dots are ribosomes, which make proteins.");
}

// Three agar cubes cut in half: flat cut faces only, because 3D shading adds load without teaching.
// 44 units = 1 cm. The acid has moved 0.5 cm (22 units) in from every face of every cube.
export function agarCubes() {
  const CLEAR = "#f5f2ea", PINK = "#e9a6c6", EDGE = "#7f8791";
  // 19 units keeps the labels at 14px or more on a 320px screen.
  const big = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  const cube = (x, side) => `<rect x="${x}" y="${200 - side}" width="${side}" height="${side}" fill="${CLEAR}" stroke="${EDGE}" stroke-width="1.6"/>` +
    (side > 44 ? `<rect x="${x + 22}" y="${222 - side}" width="${side - 44}" height="${side - 44}" fill="${PINK}"/>` : "");
  return picture("Agar cubes cut in half after the same time in acid",
    diagram("The cut faces of three agar cubes with sides of 1 centimetre, 2 centimetres and 3 centimetres. Each has a colourless outer layer of the same thickness. The 1 centimetre cube is colourless all the way through. The 2 centimetre cube has a small pink centre. The 3 centimetre cube has a large pink centre.", `
      ${cube(12, 44)}${cube(72, 88)}${cube(176, 132)}
      ${big(12, 84, "colourless", "start")}${lead(58, 92, 83, 142)}
      ${big(242, 28, "pink")}${lead(242, 36, 242, 112)}
      ${big(34, 224, "1 cm")}${big(116, 224, "2 cm")}${big(242, 224, "3 cm")}
      `, 320, 236),
    "The agar is pink until acid reaches it. The acid diffuses in from every surface and has moved the same distance into each cube. Only the smallest cube, which has the largest surface area to volume ratio, is colourless all the way through.");
}

// Where an IUD and a diaphragm sit. The anatomy follows "Female reproductive anatomy" in catchup-visuals.js, scaled to fit.
export function contraceptionSites() {
  const TUBE = "#aa617e", COPPER = "#a76125", CAP = "#1f7a72";
  const anatomy = `<g transform="translate(1.6 8) scale(.66)">` +
    `<path d="M190 86C169 66 126 60 92 78M290 86C311 66 354 60 389 78" stroke="${TUBE}" stroke-width="15" fill="none"/>` +
    `<path d="M190 86C169 66 126 60 92 78M290 86C311 66 354 60 389 78" stroke="#fff3f7" stroke-width="7" fill="none"/>` +
    `<path d="M93 72L82 65M92 78L80 79M93 84L83 92M388 72L399 65M389 78L401 79M388 84L398 92" stroke="${TUBE}" stroke-width="4" stroke-linecap="round" fill="none"/>` +
    `<ellipse cx="77" cy="108" rx="21" ry="15" fill="#e9adcb" stroke="#a85d7e" stroke-width="3"/><ellipse cx="403" cy="108" rx="21" ry="15" fill="#e9adcb" stroke="#a85d7e" stroke-width="3"/>` +
    `<path d="M212 180Q186 190 199 223L205 284H275L281 223Q294 190 268 180Z" fill="#edc4d5" stroke="#a35a78" stroke-width="3"/>` +
    `<path d="M217 195Q197 191 211 220Q220 246 221 284H259Q260 246 269 220Q283 191 263 195Z" fill="#fff9fc" stroke="#bf7b99" stroke-width="2"/>` +
    `<path d="M183 82Q240 51 297 82Q305 114 271 164Q260 180 262 201Q271 227 247 230H233Q209 227 218 201Q220 180 209 164Q175 114 183 82Z" fill="#f2bfd1" stroke="#98476c" stroke-width="3.5"/>` +
    `<path d="M191 85Q240 79 289 85Q263 110 251 145Q244 168 244 188Q247 203 243 216L248 229H232L237 216Q233 203 236 188Q236 168 229 145Q217 110 191 85Z" fill="#fff9fc" stroke="#ad6080" stroke-width="1.8"/>` +
    `<path d="M174 79L198 88M306 79L282 88" stroke="#fff9fc" stroke-width="7" fill="none"/>` +
    `<path d="M219 99H261M240 99V142" stroke="${COPPER}" stroke-width="7" stroke-linecap="round" fill="none"/>` +
    `<path d="M210 214Q240 268 270 214" stroke="${CAP}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;
  // 19 units keeps the labels at 14px or more on a 320px screen.
  const big = (x, y, value, anchor) => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  return picture("Where an IUD and a diaphragm are placed",
    diagram("Front view of the uterus with an oviduct leading from each side towards an ovary, and the vagina below. A small T-shaped IUD sits inside the uterus. A curved diaphragm covers the opening of the uterus at the top of the vagina.", `
      ${anatomy}
      ${big(6, 22, "ovary", "start")}${lead(30, 28, 46, 71)}
      ${big(314, 22, "oviduct", "end")}${lead(276, 28, 236, 51)}
      ${big(6, 142, "uterus", "start")}${lead(66, 131, 131, 94)}
      ${big(314, 128, "IUD", "end")}${lead(278, 119, 161, 88)}
      ${big(314, 186, "diaphragm", "end")}${lead(216, 176, 178, 155)}
      ${big(6, 202, "vagina", "start")}${lead(70, 194, 137, 184)}
      `, 320, 212),
    "An IUD is placed inside the uterus. A diaphragm covers the opening of the uterus, so sperm cannot reach an egg.");
}

// Selective breeding for flower size: the largest flowers (ringed) are the parents each time.
export function breedingLargerFlowers() {
  const PETAL = "#efb9d2", EDGE = "#a85d7e", RING = "#98451e";
  const flower = (x, y, r) => Array.from({length: 6}, (_, i) =>
    `<ellipse cx="${x}" cy="${y - r * .6}" rx="${(r * .34).toFixed(1)}" ry="${(r * .44).toFixed(1)}" fill="${PETAL}" stroke="${EDGE}" stroke-width="1.3" transform="rotate(${i * 60} ${x} ${y})"/>`).join("") +
    `<circle cx="${x}" cy="${y}" r="${(r * .26).toFixed(1)}" fill="#f2c94c" stroke="#a9842a" stroke-width="1"/>`;
  const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="none" stroke="${RING}" stroke-width="2.6"/>`;
  const row = (y, sizes, chosen) => sizes.map((r, i) => {
    const x = 34 + i * 62;
    return flower(x, y, r) + (chosen.includes(i) ? ring(x, y, r) : "");
  }).join("");
  const down = y => `<path d="M158 ${y}V${y + 13}" stroke="${RING}" stroke-width="3"/><path d="M158 ${y + 23}L151 ${y + 11}H165Z" fill="${RING}"/>`;
  const big = (x, y, value) => lab(x, y, value, "start").replace('font-size="17"', 'font-size="19"');
  return picture("Choosing the parents in each generation",
    diagram("Three rows of flowers. Row 1, mixed population: five flowers of different sizes, with the two largest ringed. Row 2, their offspring: five flowers of different sizes, mostly larger, with the two largest ringed. Row 3, after many generations: five flowers that are all large.", `
      ${big(6, 20, "Mixed population")}${row(58, [11, 21, 14, 22, 12], [1, 3])}${down(92)}
      ${big(6, 140, "Offspring")}${row(180, [18, 14, 25, 20, 25], [2, 4])}${down(217)}
      ${big(6, 264, "After many generations")}${row(302, [26, 27, 26, 27, 26], [])}
      `, 320, 334),
    "The two largest flowers (ringed) are bred together. The largest of their offspring are chosen next. In the end, all the flowers are large.");
}

// A Punnett square for sex determination, set out as in AQA papers: gametes along the top and down the side.
export function sexPunnettSquare() {
  const big = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  const cell = (x, y, value, word, fill) => `<rect x="${x}" y="${y}" width="96" height="62" fill="${fill}" stroke="#5d7078" stroke-width="1.6"/>${big(x + 48, y + 27, value)}${big(x + 48, y + 50, word)}`;
  return picture("Which children are male?",
    diagram("A Punnett square. The eggs, X and X, are along the top. The sperm, X and Y, are down the side. The row for the X sperm gives XX and XX, both female. The row for the Y sperm gives XY and XY, both male.", `
      ${big(202, 20, "Eggs")}${big(154, 46, "X")}${big(250, 46, "X")}
      ${big(6, 122, "Sperm", "start")}${big(88, 92, "X")}${big(88, 154, "Y")}
      ${cell(106, 56, "XX", "female", "#fdf6e6")}${cell(202, 56, "XX", "female", "#fdf6e6")}
      ${cell(106, 118, "XY", "male", "#e7f1ee")}${cell(202, 118, "XY", "male", "#e7f1ee")}
      `, 320, 188),
    "Two of the four boxes are XY. The probability of a male child is 2 in 4, which is 50%.");
}

// Two leaves with the same amount of water vapour inside. Only the air outside differs.
export function vapourGradient() {
  const LEAF = "#dcefd9", EDGE = "#4f7f55", VAPOUR = "#23558c", WIND = "#98451e";
  const dot = ([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#bcd8ee" stroke="${VAPOUR}" stroke-width="1.2"/>`;
  const inside = [[18, 62], [38, 78], [54, 58], [92, 60], [112, 78], [130, 58], [28, 94], [120, 96]];
  const leaf = x => `<g transform="translate(${x} 0)"><path d="M4 44H144V112H4Z" fill="${LEAF}"/><path d="M60 112H4V44H144V112H88" fill="none" stroke="${EDGE}" stroke-width="2.4"/>` +
    `<path d="M60 101Q71 112 60 123Q53 112 60 101ZM88 101Q77 112 88 123Q95 112 88 101Z" fill="#a9d3a5" stroke="${EDGE}" stroke-width="1.8"/>${inside.map(dot).join("")}</g>`;
  const vapour = (x, width, to) => `<path d="M${x} 88V${to - 12}" stroke="${VAPOUR}" stroke-width="${width}"/><path d="M${x} ${to}L${x - 5 - width} ${to - 14}H${x + 5 + width}Z" fill="${VAPOUR}"/>`;
  const big = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  return picture("Why moving air speeds up transpiration",
    diagram("Two leaves side by side, each with a stoma between two guard cells in its lower surface and the same number of dots of water vapour inside. Left, humid air: many dots of water vapour outside the leaf and a thin arrow of water vapour leaving. Right, moving air: very few dots outside the leaf and a thick arrow of water vapour leaving.", `
      ${big(78, 26, "humid air")}${big(242, 26, "moving air")}
      ${leaf(4)}${leaf(168)}
      ${[[16, 146], [38, 160], [50, 138], [104, 140], [122, 158], [140, 142], [28, 178], [112, 180], [56, 184], [136, 184]].map(dot).join("")}
      ${[[300, 148], [280, 182]].map(dot).join("")}
      ${vapour(78, 2.2, 152)}${vapour(242, 6, 166)}
      <path d="M214 204H286" stroke="${WIND}" stroke-width="3"/><path d="M302 204L286 197V211Z" fill="${WIND}"/>
      ${big(6, 232, "water vapour", "start")}${lead(40, 215, 29, 183)}
      ${big(182, 232, "guard cell")}${lead(186, 215, 226, 124)}
      `, 320, 240),
    "Each dot is water vapour. Humid air already contains a lot, so less diffuses out of the leaf. Moving air carries the vapour away, so more diffuses out.");
}

// Gas exchange at one alveolus, for the direction of each gas. Oxygen is red and carbon dioxide black (visual conventions).
export function alveolusGases() {
  const big = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  const cell = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#d98880" stroke="#a94438" stroke-width="1.4"/>`;
  const move = (x, y1, y2, colour) => { const s = Math.sign(y2 - y1); return `<path d="M${x} ${y1}V${y2 - s * 12}" stroke="${colour}" stroke-width="4"/><path d="M${x} ${y2}L${x - 8} ${y2 - s * 15}H${x + 8}Z" fill="${colour}"/>`; };
  return picture("Which way each gas diffuses",
    diagram("Part of an alveolus above a capillary. A red arrow labelled oxygen points down from the air in the alveolus into the blood. A black arrow labelled carbon dioxide points up from the blood into the air in the alveolus.", `
      <path d="M14 128V74Q14 14 160 14Q306 14 306 74V128Z" fill="#eef6fa" stroke="#6b93a8" stroke-width="3"/>
      <rect x="-6" y="136" width="332" height="66" fill="#f6d5d0" stroke="#b9574b" stroke-width="3"/>
      ${cell(36, 170)}${cell(92, 184)}${cell(160, 168)}${cell(226, 184)}${cell(290, 170)}
      ${big(160, 42, "Air in the alveolus")}
      ${big(72, 78, "Oxygen")}${move(72, 88, 168, "#b23a2f")}
      ${big(236, 78, "Carbon dioxide")}${move(258, 166, 88, "#111")}
      ${big(160, 226, "Blood in the capillary")}
      `, 320, 238),
    "Oxygen diffuses into the blood. Carbon dioxide diffuses out of the blood into the alveolus, and you breathe it out. The walls are drawn thicker than they are.");
}

// Infection and response: five figures for the lessons on pathogens, viruses, protists and medicines.
// Pathogens are blue. A resistant bacterium is orange and striped, so colour is not the only cue.
const PATH = "#2f6db0", PATHFILL = "#c4dcf3", RES = "#b4540a", RESFILL = "#f8c48d", BODY = "#f7e0db", BODYEDGE = "#b0735f";
const large = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
const rod = (x, y, turn = 0, resistant = false, gone = false) => `<g transform="translate(${x} ${y}) rotate(${turn})">` +
  `<rect x="-13" y="-6" width="26" height="12" rx="6" fill="${gone ? "#fff" : resistant ? RESFILL : PATHFILL}" stroke="${gone ? "#9aa3ad" : resistant ? RES : PATH}" stroke-width="1.8"${gone ? ' stroke-dasharray="3 2.5"' : ""}/>` +
  (resistant ? `<path d="M-4 -5V5M4 -5V5" stroke="${RES}" stroke-width="2"/>` : "") + "</g>";
const virion = (x, y) => `<path d="${[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * 7, d = Math.sin(a * Math.PI / 180) * 7; return `M${(x - c).toFixed(1)} ${(y - d).toFixed(1)}L${(x + c).toFixed(1)} ${(y + d).toFixed(1)}`; }).join("")}" stroke="${PATH}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4.6" fill="${PATHFILL}" stroke="${PATH}" stroke-width="1.6"/>`;
const flow = (x1, x2, y, colour = K) => `<path d="M${x1} ${y}H${x2 - 11}" stroke="${colour}" stroke-width="3"/><path d="M${x2} ${y}L${x2 - 13} ${y - 7}V${y + 7}Z" fill="${colour}"/>`;

// How bacteria and viruses each damage the body. Left: toxins reach cells from outside. Right: viruses reproduce inside a cell.
export function pathogenDamage() {
  const TOXIN = "#7a2f8f";
  const toxin = ([x, y]) => `<path d="M${x} ${y - 4}L${x + 4} ${y + 3}H${x - 4}Z" fill="${TOXIN}"/>`;
  const bodyCell = (x, y) => `<rect x="${x}" y="${y}" width="40" height="46" rx="10" fill="${BODY}" stroke="${BODYEDGE}" stroke-width="2"/><circle cx="${x + 20}" cy="${y + 24}" r="8" fill="#9a86b8" stroke="${violet}" stroke-width="1.5"/>`;
  return picture("Two ways to damage the body",
    diagram("Two panels. Left, bacteria: three rod-shaped bacteria lie outside a row of body cells and release small triangles labelled toxins, which reach the cells. Right, viruses: one large body cell contains many small viruses, and some are leaving through a gap in its membrane.", `
      ${large(78, 22, "bacteria")}${large(242, 22, "viruses")}
      ${rod(34, 58, -20)}${rod(80, 48, 12)}${rod(122, 62, -8)}
      ${[[30, 84], [52, 74], [58, 100], [84, 72], [92, 96], [112, 86], [132, 90], [38, 112], [74, 118], [118, 114], [14, 126], [50, 136], [94, 134], [138, 132]].map(toxin).join("")}
      ${bodyCell(26, 146)}${bodyCell(70, 146)}${bodyCell(114, 146)}
      ${large(4, 232, "toxins", "start")}${lead(14, 214, 14, 131)}
      ${large(158, 232, "body cells", "end")}${lead(134, 214, 134, 194)}
      <path d="M262 62Q306 78 306 122Q306 184 242 184Q178 184 178 122Q178 62 230 60" fill="${BODY}" stroke="${BODYEDGE}" stroke-width="2.4"/>
      <circle cx="210" cy="146" r="17" fill="#9a86b8" stroke="${violet}" stroke-width="1.8"/>
      ${[[212, 88], [234, 104], [258, 92], [282, 110], [206, 114], [250, 126], [274, 138], [240, 154], [264, 164], [246, 68], [250, 42], [274, 48]].map(([x, y]) => virion(x, y)).join("")}
      ${large(242, 232, "virus inside a cell")}${lead(242, 214, 240.5, 162)}
      `, 320, 242),
    "Bacteria may release toxins, which damage body tissues. Viruses reproduce inside a body cell and damage it when they leave. Not to scale: viruses are far smaller than bacteria.");
}

// A healthy tomato leaflet and one with the mosaic pattern of tobacco mosaic virus.
export function mosaicLeaf() {
  const GREEN = "#7fb069", DARK = "#3f6b35", PALE = "#eef0b0";
  const shape = "M0 -74C34 -58 48 -14 34 26C26 50 10 64 0 72C-10 64 -26 50 -34 26C-48 -14 -34 -58 0 -74Z";
  const veins = `<path d="M0 -74V90M0 -44L20 -58M0 -44L-20 -58M0 -14L34 -32M0 -14L-34 -32M0 18L34 0M0 18L-34 0M0 46L24 32M0 46L-24 32" fill="none" stroke="${DARK}" stroke-width="1.8"/>`;
  const patches = [[-18, -40, 9, 7], [12, -52, 7, 6], [22, -22, 9, 8], [-26, -8, 10, 8], [-8, -26, 6, 8], [10, 4, 8, 7], [-14, 14, 8, 9], [26, 18, 7, 9], [-24, 34, 7, 6], [8, 34, 9, 7], [-6, 54, 6, 7], [14, 54, 4, 5], [-32, 14, 5, 7], [4, -66, 3, 4], [32, -4, 5, 6]]
    .map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${(i * 37) % 90} ${x} ${y})" fill="${PALE}"/>`).join("");
  const leaf = (x, infected) => `<g transform="translate(${x} 112)"><path d="${shape}" fill="${GREEN}"/>${infected ? `<g clip-path="url(#tmv-leaf)">${patches}</g>` : ""}${veins}<path d="${shape}" fill="none" stroke="${DARK}" stroke-width="2.4"/></g>`;
  return picture("The mosaic pattern of tobacco mosaic virus",
    diagram("Two tomato leaves of the same size. The healthy leaf is green all over. The leaf with TMV is green with many pale yellow patches between the veins.", `
      <defs><clipPath id="tmv-leaf"><path d="${shape}"/></clipPath></defs>
      ${large(78, 22, "healthy leaf")}${large(242, 22, "leaf with TMV")}
      ${leaf(78, false)}${leaf(242, true)}
      ${large(160, 232, "discoloured patch")}${lead(184, 214, 222, 150)}
      `, 320, 242),
    "The pale patches contain less chlorophyll, so they absorb less light for photosynthesis.");
}

// The mosquito as a vector: the protist passes from an infected person to someone else.
export function malariaVector() {
  const person = (x, infected) => `<g transform="translate(${x} 0)"><circle cx="0" cy="66" r="15" fill="#f3efe9" stroke="#59636f" stroke-width="2.2"/><path d="M-24 150V112Q-24 90 0 90Q24 90 24 112V150Z" fill="#f3efe9" stroke="#59636f" stroke-width="2.2"/>${infected}</g>`;
  const dot = ([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${PATH}"/>`;
  const many = [[-12, 108], [2, 100], [13, 112], [-4, 118], [8, 126], [-14, 128], [0, 138], [14, 140], [-10, 144]].map(dot).join("");
  const mosquito = `<g transform="translate(160 112)" stroke="#333" fill="none" stroke-width="1.8"><path d="M-6 -4Q-34 -30 -40 -14Q-36 -2 -6 -2ZM6 -4Q-4 -36 14 -34Q24 -24 8 -2Z" fill="#e4eaf0"/>` +
    `<path d="M-8 4L-24 18L-30 34M-2 6L-6 24L-14 36M6 6L14 22L10 36M10 4L26 16L30 34"/><ellipse cx="-10" cy="2" rx="19" ry="6.5" transform="rotate(-8 -10 2)" fill="#cfc7bb"/><circle cx="13" cy="-1" r="6" fill="#8b8378"/><path d="M18 1L36 10" stroke-width="2"/></g>` +
    [[142, 117], [150, 113], [158, 114]].map(dot).join("");
  return picture("How a mosquito passes on malaria",
    diagram("Three pictures joined by arrows. A person labelled infected person contains many blue dots. An arrow leads to a mosquito with a few blue dots in its body. A second arrow leads to another person with a few blue dots. A label names the dots as the protist.", `
      ${large(48, 34, "infected")}${large(160, 34, "mosquito")}${large(272, 34, "bitten")}
      ${person(48, many)}${mosquito}${person(272, [[-10, 116], [6, 110], [2, 130]].map(dot).join(""))}
      ${flow(78, 116, 62)}${flow(202, 240, 62)}
      ${large(118, 202, "protist")}${lead(96, 186, 54, 143)}${lead(130, 184, 149, 118)}
      `, 320, 222),
    "The mosquito takes in the protist with the blood of an infected person. Part of the life cycle of the protist takes place inside the mosquito. The mosquito passes the protist on when it bites someone else.");
}

// Selection of a resistant strain by an antibiotic, in three stages.
export function resistantStrain() {
  const spots = [[-19, -25], [12, -31], [28, -8], [-4, -4], [-30, 6], [18, 18], [-10, 26]], turns = [20, -15, 60, 0, 80, 90, -10];
  const stage = (x, kind) => `<circle cx="${x}" cy="100" r="48" fill="#fbfaf5" stroke="#8b949e" stroke-width="1.8"/>` +
    spots.map(([a, b], i) => rod(x + a, 100 + b, turns[i], kind === "later" || i === 6, kind === "antibiotic" && i !== 6)).join("");
  return picture("How a resistant strain takes over",
    diagram("Three circles in a row. Before: seven bacteria, one of them striped. With the antibiotic: the striped bacterium is still there and the other six are dashed outlines. Later: seven bacteria, all striped. A label names the striped one as a resistant bacterium.", `
      ${large(54, 34, "before")}${large(160, 34, "antibiotic")}${large(266, 34, "later")}
      ${stage(54, "before")}${stage(160, "antibiotic")}${stage(266, "later")}
      ${large(6, 190, "resistant", "start")}${lead(43, 173, 44, 134)}
      ${large(176, 190, "killed")}${lead(177, 173, 178, 133)}
      `, 320, 202),
    "One bacterium was already resistant, because of a random mutation. The antibiotic kills the others. The resistant one survives and reproduces, so later all of the bacteria are resistant.");
}

// What a placebo is: the same outside, no drug inside.
export function placeboCapsules() {
  const DRUG = "#7a2f8f", LEFT = "#d8e6f2", RIGHT = "#f4f1ea", EDGE = "#59636f";
  const whole = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -15H-32A15 15 0 0 0 -32 15H0Z" fill="${LEFT}"/><path d="M0 -15H32A15 15 0 0 1 32 15H0Z" fill="${RIGHT}"/><rect x="-47" y="-15" width="94" height="30" rx="15" fill="none" stroke="${EDGE}" stroke-width="2.2"/><path d="M0 -15V15" stroke="${EDGE}" stroke-width="1.6"/></g>`;
  const grains = (x, y, drug) => [[-28, 0], [-19, -6], [-20, 6], [-10, 1], [-1, -6], [1, 6], [10, 0], [19, -6], [20, 6], [29, 1]].map(([a, b], i) => drug && i % 2 ? `<path d="M${x + a} ${y + b - 4.5}L${x + a + 4.5} ${y + b + 3.5}H${x + a - 4.5}Z" fill="${DRUG}"/>` : `<circle cx="${x + a}" cy="${y + b}" r="2.8" fill="#fff" stroke="#9aa3ad" stroke-width="1.2"/>`).join("");
  const open = (x, y, drug) => `<rect x="${x - 47}" y="${y - 15}" width="94" height="30" rx="15" fill="#fdfcf8" stroke="${EDGE}" stroke-width="2.2" stroke-dasharray="5 3"/>${grains(x, y, drug)}`;
  return picture("The drug and the placebo",
    diagram("Two columns headed drug and placebo. At the top are two capsules that look the same. Below, each capsule is shown cut open. The one in the drug column contains purple triangles labelled drug among white grains. The one in the placebo column contains only white grains, labelled no drug.", `
      ${large(80, 26, "drug")}${large(240, 26, "placebo")}
      ${whole(80, 58)}${whole(240, 58)}
      ${large(160, 108, "the outsides look the same")}
      ${open(80, 146, true)}${open(240, 146, false)}
      ${large(80, 206, "contains drug")}${lead(80, 189, 81, 157)}${large(240, 206, "no drug")}
      `, 320, 218),
    "The patients cannot tell which capsule they have been given. In a double-blind trial, the doctors do not know either.");
}

// Particle model and radiation: four figures for the lessons on density, changes of state, internal energy and contamination.
const PARTICLE = "#7fa8d8", PEDGE = "#2f5f96", BOXFILL = "#fbfcfe", BOXEDGE = "#6b7785";
const ball = ([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${PARTICLE}" stroke="${PEDGE}" stroke-width="1.3"/>`;
const pbox = (x, y, w, h, balls) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${BOXFILL}" stroke="${BOXEDGE}" stroke-width="2"/>${balls.map(([a, b]) => ball([x + a, y + b])).join("")}`;
// Particle positions for one box 86 wide and 74 high: a regular pattern, a random but touching arrangement, and a few far apart.
const SOLID86 = [0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3, 4, 5].map(c => [11 + c * 12.8, 11 + r * 13]));
const LIQUID86 = [[9, 65], [22, 66], [34, 63], [47, 66], [60, 64], [73, 66], [15, 53], [28, 52], [41, 51], [53, 54], [67, 52], [78, 54], [8, 42], [21, 40], [34, 39], [47, 41], [59, 42], [72, 40], [13, 29], [27, 28], [40, 27], [54, 29], [66, 28], [78, 30], [10, 16], [24, 15], [46, 14], [70, 15]];
const GAS86 = [[14, 16], [58, 12], [36, 40], [74, 46], [18, 62]];

// The same volume of a solid, a liquid and a gas: fewer particles in the gas, so less mass and a lower density.
export function statesDensity() {
  return picture("The same volume of a solid, a liquid and a gas",
    diagram("Three boxes of the same size. The solid box has 30 particles in neat rows, touching. The liquid box has 28 particles, touching but with no pattern. The gas box has 5 particles, far apart.", `
      ${lab(53, 24, "Solid").replace('font-size="17"', 'font-size="19"')}${lab(160, 24, "Liquid").replace('font-size="17"', 'font-size="19"')}${lab(267, 24, "Gas").replace('font-size="17"', 'font-size="19"')}
      ${pbox(10, 36, 86, 74, SOLID86)}${pbox(117, 36, 86, 74, LIQUID86)}${pbox(224, 36, 86, 74, GAS86)}
      `, 320, 122),
    "The particles have the same mass in all three boxes. The gas box contains far fewer particles, so it contains less mass and its density is lower.");
}

// The names of the changes of state. Heating runs along the top, cooling along the bottom.
// The chemistry lesson leaves out sublimating, so the top arrow is dropped and the drawing moves up.
export function chemistryStateChanges() {
  return stateChanges(false);
}

export function stateChanges(sublimation = true) {
  const top = sublimation === false ? 50 : 0;
  const HOT = "#b4540a", COLD = "#2f6db0";
  const word = (x, y, value) => lab(x, y, value).replace('font-size="17"', 'font-size="19"');
  const mini = (x, balls) => `<rect x="${x}" y="112" width="62" height="56" rx="4" fill="${BOXFILL}" stroke="${BOXEDGE}" stroke-width="2"/>${balls.map(([a, b]) => ball([x + a, 112 + b])).join("")}`;
  const arc = (x1, x2, y, lift, colour) => { const t = x2 > x1 ? -1 : 1, up = lift < 0; return `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y + lift * 2} ${x2 + t * 4} ${y + (up ? -7 : 7)}" fill="none" stroke="${colour}" stroke-width="2.6"/><path d="M${x2} ${y}L${x2 + t * 13} ${y + (up ? -6 : 6)}L${x2 + t * 2} ${y + (up ? -14 : 14)}Z" fill="${colour}"/>`; };
  const solid = [0, 1, 2, 3].flatMap(r => [0, 1, 2, 3].map(c => [11 + c * 13, 9 + r * 12.8]));
  const liquid = [[9, 47], [22, 48], [35, 46], [48, 48], [14, 35], [28, 34], [41, 35], [53, 34], [9, 22], [22, 21], [36, 22], [50, 21], [29, 9]];
  const gas = [[12, 12], [46, 10], [30, 30], [52, 44], [11, 46]];
  const over = `
      <path d="M22 108V44Q22 34 34 34H286Q298 34 298 44V96" fill="none" stroke="${HOT}" stroke-width="2.6"/><path d="M298 108L291 94H305Z" fill="${HOT}"/>
      ${word(160, 26, "Sublimating")}`;
  return picture("The names of the changes of state",
    diagram(`Boxes of particles for a solid, a liquid and a gas in a row. Orange arrows along the top show heating: solid to liquid is melting, liquid to gas is boiling or evaporating, ${top ? "" : "and a long arrow from solid to gas is sublimating. "}Blue arrows along the bottom show cooling: gas to liquid is condensing and liquid to solid is freezing.`, `
      <g transform="translate(0 ${-top})">
      ${mini(4, solid)}${mini(129, liquid)}${mini(254, gas)}
      ${word(35, 190, "Solid")}${word(160, 190, "Liquid")}${word(285, 190, "Gas")}
      ${top ? "" : over}
      ${arc(52, 142, 108, -13, HOT)}${arc(178, 268, 108, -13, HOT)}
      ${word(96, 78, "Melting")}${word(222, 78, "Boiling")}
      ${arc(268, 178, 198, 13, COLD)}${arc(142, 52, 198, 13, COLD)}
      ${word(226, 244, "Condensing")}${word(94, 244, "Freezing")}
      </g>`, 320, 254 - top),
    "Orange arrows show heating. Blue arrows show cooling. " + (top ? "Boiling happens at the boiling point, with bubbles of gas forming all through the liquid. Evaporation happens only at the surface, and can happen below the boiling point." : "A liquid can also evaporate at a temperature below its boiling point."));
}

// Heating ice until it is warm water: kinetic energy rises on the slopes, potential energy on the flat part.
export function heatingIce() {
  const big = (x, y, value, anchor = "middle", colour = K) => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"').replace(/fill="[^"]*"/, `fill="${colour}"`);
  return picture("The temperature of ice as it is heated",
    diagram("Graph of temperature against time. The line slopes up to 0 degrees Celsius, stays flat at 0 degrees for a while, then slopes up again. The sloping parts are labelled kinetic energy increases. The flat part is labelled potential energy increases.", `
      <path d="M52 20V214H312" fill="none" stroke="${K}" stroke-width="2"/>
      <path d="M52 132H232" stroke="#9aa3ad" stroke-width="1.4" stroke-dasharray="4 4"/>
      <path d="M52 204L100 132" stroke="#2f6db0" stroke-width="4" fill="none"/><path d="M100 132H222" stroke="#b4540a" stroke-width="4" fill="none"/><path d="M222 132L286 40" stroke="#2f6db0" stroke-width="4" fill="none"/>
      ${big(44, 138, "0", "end")}${big(182, 238, "Time")}
      <text transform="translate(18 116) rotate(-90)" text-anchor="middle" font-size="19" font-weight="500" fill="${K}">Temperature (°C)</text>
      ${big(161, 162, "Ice melts")}${big(161, 184, "potential energy ↑")}
      ${big(64, 44, "Water warms", "start")}${big(64, 66, "kinetic energy ↑", "start")}${lead(208, 58, 258, 80)}
      `, 320, 248),
    "The line slopes where the particles move faster. It is flat while the ice melts. Energy is still supplied then, but it overcomes the forces between the particles. The internal energy increases all the way along the graph.");
}

// Irradiation: the source stays outside and the atoms stay in the source. Contamination: the radioactive atoms are on the skin.
export function irradiationContamination() {
  const HOT = "#b4540a", RAD = "#7a2f8f";
  const word = (x, y, value, anchor = "middle") => lab(x, y, value, anchor).replace('font-size="17"', 'font-size="19"');
  const atom = (x, y) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${HOT}" stroke="#7d3a06" stroke-width="1.2"/>`;
  const wave = (x, y, len, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M0 0q4 -7 8 0t8 0${len > 24 ? "t8 0" : ""}${len > 32 ? "t8 0" : ""}" fill="none" stroke="${RAD}" stroke-width="2.2"/><path d="M${len > 32 ? 41 : len > 24 ? 33 : 25} 0l-9 -5v10z" fill="${RAD}"/></g>`;
  const hand = x => `<path transform="translate(${x} 0)" d="M8 196V150Q0 138 -8 124Q-12 114 -4 112Q4 112 14 128L12 84Q12 76 19 76Q26 76 27 84L29 116L31 74Q32 66 39 66Q46 66 46 74L46 116L52 80Q54 72 60 73Q67 75 66 83L62 120L72 98Q76 91 82 94Q88 98 85 105L70 150Q66 160 66 170V196Z" fill="#f6ddcf" stroke="#a5705a" stroke-width="2"/>`;
  return picture("Irradiation and contamination",
    diagram("Two panels, each with a hand. Left, irradiation: a source in a box above the hand contains orange radioactive atoms, and purple waves of radiation travel from it to the hand. No atoms are on the hand. Right, contamination: orange radioactive atoms are on the hand itself, and radiation comes from them.", `
      ${word(78, 22, "Irradiation")}${word(236, 22, "Contamination")}
      ${hand(40)}${hand(204)}
      <rect x="54" y="32" width="50" height="24" rx="4" fill="#e6e9ee" stroke="#59636f" stroke-width="2"/>${atom(67, 44)}${atom(79, 44)}${atom(91, 44)}
      ${wave(64, 60, 40, 100)}${wave(80, 60, 32, 90)}${wave(98, 60, 40, 72)}
      ${[[222, 160], [240, 142], [256, 168], [236, 178], [266, 146], [250, 126]].map(([x, y]) => atom(x, y)).join("")}
      ${wave(216, 152, 24, 205)}${wave(274, 140, 24, -25)}${wave(252, 118, 24, -80)}
      ${word(110, 51, "source", "start")}${word(126, 84, "radiation", "start")}${lead(124, 78, 109, 76)}
      ${word(316, 224, "radioactive atoms", "end")}${lead(238, 206, 236, 184)}
      `, 320, 234),
    "Irradiation: the radioactive atoms stay in the source, so the exposure stops when the source is taken away. Contamination: the atoms are on the hand, so the exposure goes on until they decay or are removed.");
}

// Bonding, the reactivity series, respiration, homeostasis and efficiency: five figures.
// One hydrogen electron and one chlorine electron make the shared pair.
export function hydrogenChlorideDotCross() {
  const DOT = "#b4540a", CROSS = "#2f5f96";
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${DOT}"/>`;
  const cross = (x, y) => `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" stroke="${CROSS}" stroke-width="3"/>`;
  return picture("Hydrogen chloride, HCl",
    diagram("Dot and cross diagram of hydrogen chloride. A small circle for hydrogen overlaps a larger circle for chlorine. In the overlap there is one dot and one cross, labelled shared pair. The chlorine circle has six more crosses, in three pairs, which are not shared.", `
      <circle cx="96" cy="82" r="50" fill="none" stroke="${K}" stroke-width="2"/><circle cx="198" cy="82" r="68" fill="none" stroke="${K}" stroke-width="2"/>
      ${large(82, 89, "H").replace('font-size="19"', 'font-size="24"')}${large(204, 90, "Cl").replace('font-size="19"', 'font-size="24"')}
      ${dot(138, 70)}${cross(138, 94)}
      ${cross(188, 14)}${cross(208, 14)}${cross(266, 72)}${cross(266, 92)}${cross(188, 150)}${cross(208, 150)}
      ${large(72, 164, "shared pair")}${lead(100, 146, 132, 104)}
      ${dot(20, 190)}${large(34, 197, "electron from hydrogen", "start")}
      ${cross(20, 218)}${large(34, 225, "electron from chlorine", "start")}
      `, 320, 236),
    "Only the outer shells are shown. The shared pair is one covalent bond. The dots and crosses only show which atom each electron came from. All electrons are the same.");
}

// The series as a ladder. Non-metals are dashed and named, so shape and words carry the difference as well as colour.
export function reactivityLadder() {
  const rows = [["Potassium", 1], ["Sodium", 1], ["Lithium", 1], ["Calcium", 1], ["Magnesium", 1], ["Carbon (non-metal)", 0], ["Zinc", 1], ["Iron", 1], ["Hydrogen (non-metal)", 0], ["Copper", 1]];
  return picture("The reactivity series",
    diagram("A list with the most reactive at the top: potassium, sodium, lithium, calcium, magnesium, carbon, zinc, iron, hydrogen, copper. Carbon and hydrogen have dashed boxes and are labelled non-metal. An arrow beside the list points up and is labelled more reactive.", `
      ${rows.map(([name, metal], i) => `<rect x="70" y="${6 + i * 29}" width="244" height="25" rx="4" fill="${metal ? "#dce8f5" : "#ffffff"}" stroke="${metal ? "#2f5f96" : "#6b7785"}" stroke-width="1.6"${metal ? "" : ' stroke-dasharray="5 4"'}/>${large(192, 25 + i * 29, name)}`).join("")}
      <path d="M44 292V24" stroke="#b4540a" stroke-width="4"/><path d="M44 6L33 28H55Z" fill="#b4540a"/>
      <text transform="translate(26 150) rotate(-90)" text-anchor="middle" font-size="19" font-weight="600" fill="${K}">More reactive</text>
      `, 320, 300),
    "Carbon and hydrogen are not metals. They are in the list so that you can compare them with the metals.");
}

// The same amount of glucose in three cases. The bars show that aerobic respiration transfers far more energy.
export function respirationCompare() {
  const BAR = "#b4540a";
  const row = (y, name, products, width) => `${large(8, y, name, "start")}<text x="8" y="${y + 25}" fill="${K}" font-size="19">${products}</text><rect x="8" y="${y + 35}" width="${width}" height="24" rx="3" fill="${BAR}"/>`;
  return picture("Three ways to respire",
    diagram("Three rows. Aerobic respiration makes carbon dioxide and water, and its energy bar is long. Anaerobic respiration in muscles makes lactic acid, and its bar is very short. Anaerobic respiration in plants and yeast makes ethanol and carbon dioxide, and its bar is very short.", `
      ${row(20, "Aerobic", "carbon dioxide + water", 300)}
      ${row(112, "Anaerobic: muscles", "lactic acid", 20)}
      ${row(204, "Anaerobic: plants and yeast", "ethanol + carbon dioxide", 20)}
      <text x="18" y="73" fill="#ffffff" font-size="19" font-weight="600">energy transferred</text>
      ${large(36, 165, "energy transferred", "start")}${large(36, 257, "energy transferred", "start")}
      `, 320, 270),
    "Each row starts with the same amount of glucose. The orange bars show the energy transferred. Aerobic respiration transfers far more.");
}

// One control system from stimulus to response, with an example in every box.
export function controlSystem() {
  const steps = [["Stimulus", "the body gets too hot"], ["Receptors", "in the skin and the brain"], ["Coordination centre", "the brain"], ["Effectors", "the sweat glands"], ["Response", "sweat cools the body"]];
  return picture("A control system",
    diagram("Five boxes joined by arrows from top to bottom. Stimulus: the body gets too hot. Receptors: in the skin and the brain. Coordination centre: the brain. Effectors: the sweat glands. Response: sweat cools the body.", `
      ${steps.map(([term, example], i) => { const y = 4 + i * 80; const mid = i > 0 && i < 4; return `<rect x="24" y="${y}" width="272" height="58" rx="8" fill="${mid ? "#dce8f5" : "#fbeee2"}" stroke="${mid ? "#2f5f96" : "#b4540a"}" stroke-width="2"/>${large(160, y + 24, term)}<text x="160" y="${y + 47}" fill="${K}" font-size="19" text-anchor="middle">${example}</text>${i < 4 ? `<path d="M160 ${y + 58}V${y + 70}" stroke="${K}" stroke-width="3"/><path d="M160 ${y + 80}L152 ${y + 67}H168Z" fill="${K}"/>` : ""}`; }).join("")}
      `, 320, 386),
    "The blue boxes are the three parts of the control system. The example is a body that gets too hot. The response brings the temperature back towards 37 °C.");
}

// Energy into and out of a motor. The widths are to scale: 500 J, 400 J and 100 J.
export function motorEnergyFlow() {
  const IN = "#59636f", USE = "#2f6db0", WASTE = "#b4540a";
  return picture("Energy transfers in a motor",
    diagram("A wide grey bar on the left is labelled 500 joules supplied. It splits in two. A wide blue arrow goes on to the right, labelled 400 joules useful. A narrow orange arrow bends down, labelled 100 joules wasted.", `
      <path d="M8 40H64V140H8Z" fill="${IN}"/>
      <path d="M66 40H262V26L314 80L262 134V120H66Z" fill="${USE}"/>
      <path d="M66 120H142Q176 120 176 154V172H188L166 202L144 172H156V156Q156 140 140 140H66Z" fill="${WASTE}"/>
      ${large(8, 26, "500 J supplied", "start")}
      <text x="160" y="87" fill="#ffffff" font-size="19" font-weight="600" text-anchor="middle">400 J useful</text>
      ${large(166, 224, "100 J wasted")}
      `, 320, 234),
    "The motor transfers 400 J to a kinetic store. The other 100 J is dissipated to the thermal store of the surroundings. The widths of the arrows are to scale.");
}

// Where six endocrine glands are found. Glands are violet; the organs that help you to find them are grey.
export function endocrineGlands() {
  const G = `fill="#c9b6de" stroke="${violet}" stroke-width="1.8"`, FAINT = 'fill="#eceff2" stroke="#8a949e" stroke-width="1.2"', BODY = `fill="#fdf1ea" stroke="${WALL}" stroke-width="1.8"`;
  const rows = [["pituitary gland", 104, 64, 60], ["thyroid gland", 112, 101, 106], ["pancreas", 126, 200, 176], ["adrenal glands", 137, 212, 226], ["ovaries", 121, 306, 296], ["testes", 109, 372, 374]];
  return picture("Endocrine glands in the human body",
    diagram("Outline of a human body with six labelled glands. The pituitary gland is a small gland at the base of the brain. The thyroid gland is in the front of the neck. The pancreas lies across the body just below the stomach. The adrenal glands sit on top of the two kidneys. Two ovaries, for a female, are in the lower abdomen. Two testes, for a male, are below the abdomen.", `
      <path d="M86 108C58 110 40 118 36 140L42 248C36 290 36 330 42 396H88L98 356H102L112 396H158C164 330 164 290 158 248L164 140C160 118 142 110 114 108Z" ${BODY}/>
      <rect x="86" y="82" width="28" height="30" fill="#fdf1ea"/><path d="M86 84V110M114 84V110" fill="none" stroke="${WALL}" stroke-width="1.8"/>
      <ellipse cx="100" cy="48" rx="34" ry="40" ${BODY}/>
      <path d="M72 44C70 24 88 12 100 17C112 12 130 24 128 44C130 56 118 62 108 59C102 63 98 63 92 59C82 62 70 56 72 44Z" ${FAINT}/>
      <ellipse cx="110" cy="172" rx="25" ry="15" transform="rotate(-18 110 172)" ${FAINT}/>
      <ellipse cx="66" cy="236" rx="13" ry="20" ${FAINT}/><ellipse cx="134" cy="236" rx="13" ry="20" ${FAINT}/>
      <path d="M94 306H106L103 332H97Z" ${FAINT}/>
      <circle cx="100" cy="64" r="5" ${G}/>
      <path d="M98 104C94 95 87 93 86 100C85 108 92 111 98 106ZM102 104C106 95 113 93 114 100C115 108 108 111 102 106Z" ${G}/>
      <path d="M72 202C80 193 108 194 124 196C131 197 131 206 124 207C108 209 86 213 76 211C70 210 68 206 72 202Z" ${G}/>
      <path d="M53 219Q66 201 79 219Q66 213 53 219Z" ${G}/><path d="M121 219Q134 201 147 219Q134 213 121 219Z" ${G}/>
      <ellipse cx="82" cy="308" rx="8" ry="6" ${G}/><ellipse cx="118" cy="308" rx="8" ry="6" ${G}/>
      <ellipse cx="93" cy="373" rx="6" ry="8" ${G}/><ellipse cx="107" cy="373" rx="6" ry="8" ${G}/>
      ${rows.map(([name, x, y, ty]) => lead(x, y, 174, ty) + large(178, ty + 7, name, "start")).join("")}
      ${large(178, 324, "(female)", "start")}${large(178, 402, "(male)", "start")}
      `, 320, 410),
    "The glands are purple. The grey organs help you to find them: the brain, the stomach, the kidneys and the uterus. A female has ovaries and a male has testes.");
}

// The drawing is one file, shared with the pop-up definition of fractional distillation (keyword-pictures.js).
export function fractionatingColumn() {
  return picture("Where each fraction leaves the column",
    `<img src="/assets/diagram-bank/fractionating-column.svg" width="352" height="356" alt="A fractionating column for crude oil. Crude oil passes through a heater and enters near the bottom of a tall column, which is hot at the bottom and cool at the top. Pipes leave the column at six heights. From top to bottom they carry refinery gases, petrol, kerosene, diesel oil, fuel oil and bitumen.">`,
    "Most fractions condense inside the column, and each one leaves at a different height. Refinery gases stay as gases and leave at the top. Bitumen stays liquid and leaves at the bottom.");
}

// One loop with an ammeter on each side of a lamp: both readings are the same.
export function sameCurrentLoop() {
  const W = 'fill="none" stroke="#000" stroke-width="2.2"', meter = (x, y) => `<circle cx="${x}" cy="${y}" r="21" fill="#dce8f5" stroke="#2f5f96" stroke-width="2.2"/><text x="${x}" y="${y + 8}" font-size="22" font-weight="700" text-anchor="middle" fill="#000">A</text>`;
  return picture("Two ammeters in one loop",
    diagram("A circuit with a single loop. A cell is at the top and a lamp is at the bottom. There is an ammeter on each side of the loop. Both ammeters read 0.3 amps.", `
      <path d="M150 34H84V186H138M182 186H236V34H170" ${W}/>
      <path d="M150 16V52" stroke="#000" stroke-width="2.2"/><path d="M170 24V44" stroke="#000" stroke-width="6"/>
      <circle cx="160" cy="186" r="22" fill="#fff6d6" stroke="#000" stroke-width="2.2"/><path d="M144.5 170.5L175.5 201.5M175.5 170.5L144.5 201.5" stroke="#000" stroke-width="2.2"/>
      ${meter(84, 110)}${meter(236, 110)}
      ${large(34, 117, "0.3 A")}${large(286, 117, "0.3 A")}${large(160, 76, "cell")}${large(160, 153, "lamp")}
      `, 320, 216),
    "The current is the same on both sides of the lamp. The lamp transfers energy, but it does not use up the charge.");
}

// Part of Mendeleev's 1871 table: two gaps under aluminium and silicon.
export function mendeleevGaps() {
  const top = [["Al", "27"], ["Si", "28"], ["P", "31"], ["S", "32"], ["Cl", "35.5"]], low = [["?", "68"], ["?", "72"], ["As", "75"], ["Se", "78"], ["Br", "80"]];
  const box = ([sym, w], i, y) => { const x = 10 + i * 61, gap = sym === "?"; return `<rect x="${x}" y="${y}" width="56" height="62" rx="5" fill="${gap ? "#fff" : "#dce8f5"}" stroke="${gap ? "#b4540a" : "#2f5f96"}" stroke-width="2"${gap ? ' stroke-dasharray="6 4"' : ""}/>` +
    `<text x="${x + 28}" y="${y + 29}" font-size="23" font-weight="700" text-anchor="middle" fill="${gap ? "#b4540a" : "#000"}">${sym}</text><text x="${x + 28}" y="${y + 52}" font-size="19" text-anchor="middle" fill="#000">${w}</text>`; };
  return picture("Two of the gaps that Mendeleev left",
    diagram("Two rows of five boxes. Top row: Al 27, Si 28, P 31, S 32, Cl 35.5. Bottom row: a gap with a question mark and 68, a gap with a question mark and 72, As 75, Se 78, Br 80. Below the gaps: gallium was found in 1875 and germanium was found in 1886.", `
      ${top.map((e, i) => box(e, i, 8)).join("")}${low.map((e, i) => box(e, i, 76)).join("")}
      ${lead(38, 138, 38, 158)}${large(10, 176, "Gallium, found in 1875", "start")}
      <path d="M99 138V148H262V188" fill="none" stroke="#000" stroke-width="1.3"/>${large(310, 206, "Germanium, found in 1886", "end")}
      `, 320, 212),
    "The numbers are the atomic weights that Mendeleev used in 1871. Arsenic (As) was the next known element, but it is like phosphorus (P), so he put it under phosphorus.");
}

// The two rules for the electrolysis of a solution.
export function aqueousRules() {
  const panel = (y, title, ask, yes, no, fill, edge) => `<rect x="4" y="${y}" width="312" height="176" rx="8" fill="${fill}" stroke="${edge}" stroke-width="2"/>` +
    `${large(160, y + 26, title)}${ask.map((t, i) => `<text x="160" y="${y + 52 + i * 22}" font-size="19" text-anchor="middle" fill="#000">${t}</text>`).join("")}` +
    [["Yes", yes, 14], ["No", no, 164]].map(([k, v, x]) => `<rect x="${x}" y="${y + 90}" width="142" height="74" rx="6" fill="#fff" stroke="${edge}" stroke-width="1.6"/>${large(x + 71, y + 112, k)}` + v.map((t, i) => `<text x="${x + 71}" y="${y + 133 + i * 21}" font-size="19" text-anchor="middle" fill="#000">${t}</text>`).join("")).join("");
  return picture("Which products form?",
    diagram("Two panels. Cathode, the negative electrode: is the metal more reactive than hydrogen? If yes, hydrogen forms. If no, the metal forms. Anode, the positive electrode: does the solution contain halide ions? If yes, the halogen forms. If no, oxygen forms.", `
      ${panel(4, "Cathode (−)", ["Is the metal more reactive", "than hydrogen?"], ["hydrogen", "forms"], ["the metal", "forms"], "#dce8f5", "#2f5f96")}
      ${panel(192, "Anode (+)", ["Does the solution contain", "halide ions?"], ["the halogen", "forms"], ["oxygen", "forms"], "#fbeee2", "#b4540a")}
      `, 320, 372),
    "Ask one question for each electrode. The halide ions are chloride, bromide and iodide.");
}

// The three stages of the cell cycle, with one long and one short chromosome so that a full set can be followed.
export function cellCycleThree() {
  const LONG = "#7b3f98", SHORT = "#b4540a", CELL = `fill="#fdf1ea" stroke="${WALL}" stroke-width="2"`;
  const rod = (x, y, h, c) => `<path d="M${x} ${y - h / 2}V${y + h / 2}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
  const pair = (x, y, h, c) => `<path d="M${x - 6} ${y - h / 2}Q${x + 5} ${y} ${x - 6} ${y + h / 2}M${x + 6} ${y - h / 2}Q${x - 5} ${y} ${x + 6} ${y + h / 2}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>`;
  const down = y => `<path d="M66 ${y}V${y + 20}" stroke="#000" stroke-width="2.2"/><path d="M59 ${y + 17}L66 ${y + 28}L73 ${y + 17}Z" fill="#000"/>`;
  const words = (y, title, a, b) => large(150, y, title, "start") + `<text x="150" y="${y + 24}" font-size="19" fill="#000">${a}</text><text x="150" y="${y + 47}" font-size="19" fill="#000">${b}</text>`;
  return picture("The three stages of the cell cycle",
    diagram("Three stages from top to bottom. 1, growth: one cell with a long and a short chromosome in its nucleus, each copied so that it has two parts. 2, mitosis: a longer cell with no nucleus, and one long and one short chromosome at each end. 3, division: two separate cells, each with one long and one short chromosome in its nucleus.", `
      <circle cx="66" cy="54" r="48" ${CELL}/><circle cx="66" cy="54" r="29" fill="#efe6f5" stroke="${violet}" stroke-width="1.6"/>${pair(55, 54, 34, LONG)}${pair(79, 54, 20, SHORT)}
      ${down(106)}
      <ellipse cx="66" cy="194" rx="58" ry="46" ${CELL}/>${rod(24, 188, 30, LONG)}${rod(36, 200, 18, SHORT)}${rod(108, 188, 30, LONG)}${rod(96, 200, 18, SHORT)}
      ${down(244)}
      <circle cx="35" cy="314" r="31" ${CELL}/><circle cx="35" cy="314" r="20" fill="#efe6f5" stroke="${violet}" stroke-width="1.6"/>${rod(29, 314, 24, LONG)}${rod(42, 314, 14, SHORT)}
      <circle cx="100" cy="314" r="31" ${CELL}/><circle cx="100" cy="314" r="20" fill="#efe6f5" stroke="${violet}" stroke-width="1.6"/>${rod(94, 314, 24, LONG)}${rod(107, 314, 14, SHORT)}
      ${words(34, "1. Growth", "The DNA is copied.", "")}${words(172, "2. Mitosis", "One set goes to", "each end.")}${words(292, "3. Division", "Two identical cells", "are made.")}
      `, 320, 350),
    "Only two chromosomes are shown, one long and one short. A human body cell has 46. Each new cell gets one long and one short chromosome, which is the full set here.");
}

// What goes into a chloroplast and what comes out, laid out like the word equation.
export function photosynthesisInOut() {
  const arrow = (y1, y2) => `<path d="M206 ${y1}V${y2 - 10}" stroke="#000" stroke-width="2.4"/><path d="M198 ${y2 - 12}L206 ${y2}L214 ${y2 - 12}Z" fill="#000"/>`;
  return picture("Photosynthesis in a chloroplast",
    diagram("Carbon dioxide and water go into a green chloroplast from above. A wavy yellow arrow labelled light goes into the chloroplast from the left. Glucose and oxygen come out below.", `
      ${large(206, 22, "carbon dioxide + water")}${arrow(32, 66)}
      <rect x="104" y="68" width="204" height="82" rx="36" fill="#cfe8c4" stroke="#3f7a35" stroke-width="2.4"/>${large(206, 104, "chloroplast")}<text x="206" y="130" font-size="19" text-anchor="middle" fill="#000">absorbs light</text>
      ${large(38, 96, "light")}<path d="M12 116Q20 104 28 116T44 116T60 116T76 116" fill="none" stroke="#b07a00" stroke-width="4"/><path d="M74 106L92 116L74 126Z" fill="#b07a00"/>
      ${arrow(152, 186)}${large(206, 208, "glucose + oxygen")}
      `, 320, 220),
    "Light transfers energy from the environment to the chloroplast. This is why photosynthesis is endothermic.");
}

// Rate against light intensity at two concentrations of carbon dioxide.
// The by-year lessons write the name of the vertical axis along the top, like the other graphs there.
export function limitingTwoLines(nameOnTop = false) {
  const down = nameOnTop ? 32 : 0, y = value => value + down;
  return picture("Two concentrations of carbon dioxide",
    diagram("A graph of rate of photosynthesis against light intensity with two lines. Both lines start together at the origin and rise together. The lower line, 0.04% carbon dioxide, becomes level first. The upper line, 0.1% carbon dioxide, goes on rising and becomes level at a higher rate.", `
      ${nameOnTop ? large(8, 20, "Rate of photosynthesis", "start") : ""}
      <path d="M40 ${y(14)}V${y(212)}H312" fill="none" stroke="#000" stroke-width="2.2"/>
      <path d="M40 ${y(212)}L112 ${y(128)}Q130 ${y(106)} 164 ${y(106)}H308" fill="none" stroke="#2f5f96" stroke-width="4"/>
      <path d="M40 ${y(212)}L160 ${y(72)}Q182 ${y(46)} 222 ${y(46)}H308" fill="none" stroke="#b4540a" stroke-width="4" stroke-dasharray="11 6"/>
      ${large(308, y(34), "0.1% CO₂", "end")}${large(308, y(132), "0.04% CO₂", "end")}
      ${large(176, y(238), "Light intensity")}${nameOnTop ? "" : `<text transform="translate(26 113) rotate(-90)" font-size="19" font-weight="600" text-anchor="middle" fill="#000">Rate of photosynthesis</text>`}
      `, 320, 248 + down),
    "The dashed line is the plant with more carbon dioxide. The other conditions are the same for both.");
}

// The five structures that animal cells have.
export function animalCellLabelled() {
  const rows = [["cell membrane", 151, 49, 40], ["nucleus", 109, 98, 86], ["cytoplasm", 150, 126, 130], ["mitochondrion", 141, 172, 174], ["ribosomes", 112, 214, 218]];
  return picture("An animal cell",
    diagram("A rounded animal cell with five labels: the cell membrane around the outside, a nucleus, the cytoplasm that fills the cell, a mitochondrion and several tiny ribosomes.", `
      <ellipse cx="92" cy="128" rx="84" ry="112" fill="#fdf1ea" stroke="${WALL}" stroke-width="3"/>
      <circle cx="76" cy="100" r="33" fill="#c9b6de" stroke="${violet}" stroke-width="2"/>
      ${mito(128, 172, -12)}${mito(52, 168, 20)}${mito(134, 78, 60)}
      ${dots([[106, 212], [98, 220], [110, 222], [70, 204], [62, 212], [40, 140], [32, 128], [92, 156], [84, 150], [128, 140], [96, 46], [106, 52]])}
      ${rows.map(([name, x, y, ty]) => lead(x, y, 192, ty) + large(196, ty + 7, name, "start")).join("")}
      `, 320, 250),
    "The mitochondria and ribosomes are drawn larger than they really are, so that you can see them.");
}

// A ball that is thrown up: energy moves from one store to the other.
export function ballStores() {
  const K = "#b4540a", G = "#2f6db0", cols = [["Start", 56, 118, 80, 0], ["Halfway", 160, 80, 40, 40], ["Top", 264, 42, 0, 80]];
  return picture("Energy stores of a ball that is thrown up",
    diagram("Three stages of a ball that rises. At the start, the ball is low, and all of the energy shown is in the kinetic store. Halfway up, the two stores are equal. At the top, all of it is in the gravitational potential store.", `
      <path d="M8 132H312" stroke="#59636f" stroke-width="2.4"/>
      ${cols.map(([name, x, by, k, g]) => `${large(x, 156, name)}<circle cx="${x}" cy="${by}" r="13" fill="#fff" stroke="#000" stroke-width="2.4"/>` +
        `<path d="M${x - 38} 254H${x + 38}" stroke="#000" stroke-width="1.8"/>` + (k ? `<rect x="${x - 30}" y="${254 - k}" width="26" height="${k}" fill="${K}"/>` : "") + (g ? `<rect x="${x + 4}" y="${254 - g}" width="26" height="${g}" fill="${G}"/><path d="M${x + 4} ${254 - g / 2}H${x + 30}" stroke="#fff" stroke-width="3"/>` : "")).join("")}
      <rect x="12" y="274" width="20" height="20" fill="${K}"/>${large(40, 291, "kinetic store", "start")}
      <rect x="12" y="302" width="20" height="20" fill="${G}"/><path d="M12 312H32" stroke="#fff" stroke-width="3"/>${large(40, 319, "gravitational potential store", "start")}
      `, 320, 330),
    "The bars show the energy in each store. The total stays the same. As the ball falls, the changes happen in reverse.");
}

// Which salt each acid makes.
export function saltNames() {
  const rows = [["Hydrochloric acid", "chloride"], ["Nitric acid", "nitrate"], ["Sulfuric acid", "sulfate"]];
  return picture("Which salt does each acid make?",
    diagram("Three rows. Hydrochloric acid makes a chloride. Nitric acid makes a nitrate. Sulfuric acid makes a sulfate.", rows.map(([acid, salt], i) => { const y = 6 + i * 62; return `<rect x="6" y="${y}" width="172" height="48" rx="8" fill="#dce8f5" stroke="#2f5f96" stroke-width="2"/>${large(92, y + 31, acid)}` +
      `<path d="M182 ${y + 24}H206" stroke="#000" stroke-width="2.4"/><path d="M204 ${y + 16}L218 ${y + 24}L204 ${y + 32}Z" fill="#000"/><rect x="222" y="${y}" width="92" height="48" rx="8" fill="#fbeee2" stroke="#b4540a" stroke-width="2"/>${large(268, y + 31, salt)}`; }).join(""), 320, 186),
    "For example, magnesium oxide and nitric acid make magnesium nitrate.");
}

// Energy out of an exothermic reaction and into an endothermic one.
export function exoEndoCups() {
  const cup = x => `<path d="M${x - 34} 70H${x + 34}L${x + 25} 142H${x - 25}Z" fill="#fff" stroke="#59636f" stroke-width="2.4"/><path d="M${x - 31} 92H${x + 31}L${x + 25} 142H${x - 25}Z" fill="#cfe3f3"/>`;
  const arrow = (x1, x2, y, c) => { const d = x2 > x1 ? 1 : -1; return `<path d="M${x1} ${y}H${x2 - d * 9}" stroke="${c}" stroke-width="5"/><path d="M${x2 - d * 11} ${y - 9}L${x2} ${y}L${x2 - d * 11} ${y + 9}Z" fill="${c}"/>`; };
  return picture("Energy out, energy in",
    diagram("Two cups. Exothermic: arrows point out of the cup, energy goes out, and the temperature of the surroundings goes up. Endothermic: arrows point into the cup, energy goes in, and the temperature of the surroundings goes down.", `
      <path d="M160 6V218" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${large(80, 24, "Exothermic")}${large(240, 24, "Endothermic")}
      ${cup(80)}${arrow(48, 10, 112, "#b4540a")}${arrow(112, 150, 112, "#b4540a")}
      ${cup(240)}${arrow(170, 212, 112, "#2f6db0")}${arrow(310, 268, 112, "#2f6db0")}
      ${large(80, 174, "energy out")}${large(240, 174, "energy in")}
      <text x="80" y="204" font-size="19" text-anchor="middle" fill="#000">warmer</text><text x="240" y="204" font-size="19" text-anchor="middle" fill="#000">colder</text>
      `, 320, 216),
    "‘Warmer’ and ‘colder’ describe the surroundings, which include the solution, the cup and the thermometer.");
}

// The organs that make digestive enzymes (violet), with the liver and gall bladder, which make and store bile.
export function digestionOrgans() {
  const G = `fill="#c9b6de" stroke="${violet}" stroke-width="1.8"`, BODY = `fill="#fdf1ea" stroke="${WALL}" stroke-width="1.8"`;
  const tube = (d, edge, fill, w) => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w - 3.4}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const coil = "M94 209C78 207 73 220 74 236C75 256 82 262 94 262H110C122 262 122 277 110 277H72C60 277 60 292 72 292H110C122 292 122 307 110 307H72C60 307 60 322 72 322H110C122 322 122 337 110 337H54";
  const rows = [["salivary glands", "amylase", 115, 72, 56], ["stomach", "proteases", 137, 184, 162], ["pancreas", "all three types", 137, 231, 226], ["small intestine", "all three types", 119, 299, 294]];
  return picture("Where digestive enzymes are made",
    diagram("Outline of a human body. The salivary glands, near the mouth, make amylase. The stomach makes proteases. The pancreas, just below the stomach, makes all three types of enzyme. The small intestine, which is a long coiled tube below the stomach, makes all three types. The liver is above and to the left of the stomach, and the small gall bladder is under it.", `
      <path d="M74 108C46 110 26 118 20 142L27 250C21 300 21 346 27 390H149C155 346 155 300 149 250L156 142C150 118 130 110 102 108Z" ${BODY}/>
      <rect x="74" y="82" width="28" height="30" fill="#fdf1ea"/><path d="M74 84V110M102 84V110" fill="none" stroke="${WALL}" stroke-width="1.8"/>
      <ellipse cx="88" cy="48" rx="34" ry="40" ${BODY}/>
      ${tube("M88 72V120C88 144 94 154 100 168", WALL, "#f2cfc3", 9)}
      <path d="M78 66Q88 74 98 66Q88 61 78 66Z" fill="#7a3b33"/>
      <ellipse cx="68" cy="73" rx="7" ry="6" ${G}/><ellipse cx="108" cy="73" rx="7" ry="6" ${G}/>
      ${tube("M46 352V264C46 250 52 246 64 246H124C136 246 140 252 140 264V340C140 354 130 358 114 360C100 362 98 368 98 384", "#8a949e", "#eceff2", 12)}
      ${tube(coil, violet, "#c9b6de", 13)}
      <path d="M96 164C106 162 110 154 122 158C144 166 142 200 126 212C114 221 98 220 88 214C84 210 86 203 92 203C104 203 108 196 106 186C105 178 97 174 96 164Z" ${G}/>
      <path d="M30 172C32 156 60 148 92 158C100 161 98 172 90 178C74 190 58 204 44 211C32 212 28 190 30 172Z" fill="#d9a08a" stroke="#8c4a35" stroke-width="1.8"/>
      <path d="M63 215C64 222 67 226 74 227" fill="none" stroke="#3f6b2a" stroke-width="3"/><ellipse cx="61" cy="207" rx="6" ry="10" transform="rotate(-24 61 207)" fill="#8fbf6b" stroke="#3f6b2a" stroke-width="1.8"/>
      <path d="M84 228C96 221 122 223 136 226C142 228 141 234 134 235C118 237 98 239 87 236C82 234 81 230 84 228Z" ${G}/>
      ${rows.map(([name, makes, x, y, ty]) => lead(x, y, 172, ty) + large(176, ty + 7, name, "start") + `<text x="176" y="${ty + 29}" font-size="19" fill="#000">${makes}</text>`).join("")}
      ${large(62, 184, "liver")}
      `, 320, 398),
    "The purple organs make digestive enzymes. The liver makes bile. The small green bag under the liver is the gall bladder, which stores the bile. The large intestine is grey.");
}

// One large drop of fat and eight droplets with half the radius: the same volume, twice the surface area.
export function bileDroplets() {
  const drop = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f8dc85" stroke="#8c6410" stroke-width="2"/>`;
  return picture("Emulsifying fat",
    diagram("On the left is one large drop of fat. An arrow labelled bile points to eight small droplets on the right. The volume of fat is the same, but the droplets have twice the total surface area.", `
      ${large(68, 24, "one large drop")}${large(240, 24, "eight droplets")}
      ${drop(62, 116, 44)}${flow(114, 158, 116)}${large(135, 104, "bile")}
      ${[[188, 62], [240, 62], [292, 62], [188, 114], [240, 114], [292, 114], [214, 166], [266, 166]].map(([x, y]) => drop(x, y, 22)).join("")}
      ${large(160, 216, "same volume of fat,")}${large(160, 238, "twice the surface area")}
      `, 320, 248),
    "Lipase works at the surface of the fat. With more surface area, more lipase can work at the same time.");
}

// Highest temperature against the volume of alkali added: a line up, then a line down.
export function neutralisationGraph() {
  const x = v => 52 + v * 6.2, y = t => 226 - (t - 18) * 18, up = [[0, 20], [5, 21.4], [10, 22.3], [15, 23.4], [20, 25], [25, 26], [30, 27.1]], down = [[35, 26.7], [40, 25.9]];
  const cross = ([v, t]) => `<path d="M${x(v) - 5} ${y(t) - 5}L${x(v) + 5} ${y(t) + 5}M${x(v) - 5} ${y(t) + 5}L${x(v) + 5} ${y(t) - 5}" stroke="#000" stroke-width="2"/>`;
  return picture("Adding alkali to acid",
    diagram("A graph of temperature against the volume of alkali added. One straight line goes up from 20 degrees Celsius at 0 cubic centimetres. A second straight line goes down from about 27 degrees at 30 cubic centimetres. The lines meet at 30 cubic centimetres.", `
      ${[20, 22, 24, 26, 28].map(t => `<path d="M52 ${y(t)}H306" stroke="#d5dbe1" stroke-width="1"/>${large(44, y(t) + 7, t, "end")}`).join("")}
      <path d="M52 36V226H306" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 10, 20, 30, 40].map(v => `<path d="M${x(v)} 226V232" stroke="#000" stroke-width="2"/>${large(x(v), 252, v)}`).join("")}
      <path d="M${x(30)} ${y(27.2)}V226" stroke="#59636f" stroke-width="1.8" stroke-dasharray="5 4"/>
      <path d="M${x(0)} ${y(20)}L${x(30)} ${y(27.2)}" stroke="#b4540a" stroke-width="3"/><path d="M${x(30)} ${y(27.2)}L${x(40)} ${y(26)}" stroke="#2f6db0" stroke-width="3"/>
      ${[...up, ...down].map(cross).join("")}
      ${large(6, 22, "Temperature (°C)", "start")}${large(179, 278, "Volume of alkali (cm³)")}
      `, 320, 288),
    "The lines meet at 30 cm³. This volume of alkali just neutralises the acid. Each line is a line of best fit, so the points are close to it but not all on it. The values are made up.");
}

// A lithium atom: three protons and four neutrons in the nucleus, three electrons around it.
export function atomLithium() {
  const P = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#f3b6a6" stroke="#9c3d27" stroke-width="1.6"/><path d="M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}" stroke="#000" stroke-width="1.6"/>`;
  const N = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#d9dee3" stroke="#59636f" stroke-width="1.6"/>`;
  const E = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#bcd4f0" stroke="#2f5f96" stroke-width="1.6"/><path d="M${x - 3.5} ${y}H${x + 3.5}" stroke="#000" stroke-width="1.6"/>`;
  return picture("A lithium atom",
    diagram("A lithium atom. The nucleus at the centre has three protons, each marked with a plus sign, and four neutrons. Two electrons, each marked with a minus sign, are on an inner ring, and one electron is on an outer ring.", `
      <circle cx="100" cy="112" r="50" fill="none" stroke="#8a949e" stroke-width="1.4"/><circle cx="100" cy="112" r="88" fill="none" stroke="#8a949e" stroke-width="1.4"/>
      ${N(88, 100)}${P(106, 100)}${P(84, 116)}${N(100, 114)}${P(116, 116)}${N(92, 130)}${N(110, 130)}
      ${E(100, 62)}${E(100, 162)}${E(188, 112)}
      ${lead(112, 96, 212, 30)}${large(216, 37, "proton", "start")}${lead(118, 128, 212, 190)}${large(216, 197, "neutron", "start")}${lead(194, 108, 212, 100)}${large(216, 107, "electron", "start")}
      ${large(100, 224, "nucleus at the centre")}
      `, 320, 232),
    "The atom is not drawn to scale. In a real atom, the nucleus is far too small to see at this size.");
}

// The nuclei of the two isotopes of chlorine.
export function chlorineIsotopes() {
  const nuc = (x, name, n) => `<circle cx="${x}" cy="92" r="56" fill="#fbeee2" stroke="#b4540a" stroke-width="2.4"/>${large(x, 84, "17 protons")}${large(x, 110, n + " neutrons")}${large(x, 24, name)}`;
  return picture("Two isotopes of chlorine",
    diagram("Two nuclei. The nucleus of chlorine-35 has 17 protons and 18 neutrons. The nucleus of chlorine-37 has 17 protons and 20 neutrons.", `
      ${nuc(84, "Chlorine-35", 18)}${nuc(236, "Chlorine-37", 20)}
      ${large(160, 178, "Same protons, different neutrons")}
      `, 320, 188),
    "Both are chlorine, because both have 17 protons. Chlorine-37 has two more neutrons, so its mass number is greater.");
}

// A sodium atom transfers one electron to a chlorine atom.
export function ionChargeSteps() {
  const box = (x, y, a, b, fill) => `<rect x="${x}" y="${y}" width="154" height="58" rx="6" fill="${fill}" stroke="#000" stroke-width="2"/>${large(x + 77, y + 25, a)}${large(x + 77, y + 48, b)}`;
  const down = (x, y) => `<path d="M${x} ${y}V${y + 10}" stroke="#000" stroke-width="3"/><path d="M${x} ${y + 18}L${x - 7} ${y + 7}H${x + 7}Z" fill="#000"/>`;
  const col = (x, fill, rows) => rows.map(([a, b], n) => box(x, 34 + n * 78, a, b, fill) + (n < 3 ? down(x + 77, 93 + n * 78) : "")).join("");
  return picture("Why the charges are 2+ and 2−",
    diagram("Two columns of steps. Magnesium: Group 2, 2 outer electrons; loses 2 electrons; 12 protons, 10 electrons; the ion is Mg 2 plus. Oxygen: Group 6, 6 outer electrons; gains 2 electrons; 8 protons, 10 electrons; the ion is O 2 minus.", `
      ${large(81, 22, "Magnesium")}${large(245, 22, "Oxygen")}
      ${col(4, "#dce8f5", [["Group 2:", "2 outer electrons"], ["loses", "2 electrons"], ["12 protons,", "10 electrons"], ["ion:", "Mg²⁺"]])}
      ${col(168, "#e3f1dc", [["Group 6:", "6 outer electrons"], ["gains 2 electrons", "to reach 8"], ["8 protons,", "10 electrons"], ["ion:", "O²⁻"]])}
      `, 326, 336),
    "Compare the protons with the electrons. More protons gives a positive ion. More electrons gives a negative ion.");
}
export function ionAttraction() {
  const X = c => 48 + c * 76, Y = r => 34 + r * 76;
  const ion = (c, r) => { const pos = (c + r) % 2 === 0; return `<circle cx="${X(c)}" cy="${Y(r)}" r="${pos ? 19 : 25}" fill="${pos ? "#dce8f5" : "#e3f1dc"}" stroke="${pos ? "#2f5f96" : "#3f6b2a"}" stroke-width="2"/>${large(X(c), Y(r) + 7, pos ? "Na⁺" : "Cl⁻")}`; };
  const pull = d => `<path d="${d}" stroke="#b4540a" stroke-width="4" stroke-dasharray="6 5"/>`;
  const rows = [0, 1, 2];
  return picture("The ionic bond is an attraction",
    diagram("One layer of sodium chloride, with nine ions in three rows of three. Sodium ions and chloride ions alternate. Dashed lines between all of the neighbouring ions show the forces of attraction. The lines also go past the outer ions, to show that the lattice continues.", `
      ${rows.map(r => pull(`M4 ${Y(r)}H244`)).join("")}${rows.map(c => pull(`M${X(c)} 0V220`)).join("")}
      ${rows.flatMap(r => rows.map(c => ion(c, r))).join("")}
      ${pull("M254 92H284")}${large(250, 118, "attraction", "start")}
      `, 340, 220),
    "Every ion attracts all of the oppositely charged ions around it. The dashed lines show forces, not electrons. The lattice continues in all directions.");
}
// An ion drawn as a ball with its symbol and charge on it, so no key is needed. The ball is slightly see-through,
// so that lines joining ions still show. "id" keeps gradient names unique.
const ionBall = (x, y, positive, text, id, r = 22, see = .85) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}${positive ? "p" : "n"})" opacity="${see}"/><text x="${x}" y="${y + 6}" font-size="${r > 21 ? 19 : 17}" font-weight="600" text-anchor="middle" fill="#fff">${text}</text>`;
const ionShades = id => `<defs>${[["p", "#5484bd", "#27517f"], ["n", "#5c8f46", "#33591f"]].map(([k, mid, edge]) => `<radialGradient id="${id}${k}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/></radialGradient>`).join("")}</defs>`;
export function ionLattice() {
  return picture("The giant ionic lattice of table salt (sodium chloride)",
    diagram("A grid of sodium ions and chloride ions in four rows of four, so that every ion is next to ions of the opposite charge.", `
      ${ionShades("lat")}${[0, 1, 2, 3].flatMap(r => [0, 1, 2, 3].map(c => ionBall(70 + c * 60, 30 + r * 52, (c + r) % 2 === 0, (c + r) % 2 === 0 ? "Na⁺" : "Cl⁻", "lat"))).join("")}
      `, 320, 216),
    "This shows one layer. In the real lattice, there are also ions above and below, so the forces act in all directions.");
}

// Ions to count: a block three ions wide, two high and two deep. Back parts are drawn first.
export function ionCountModel() {
  const at = (col, row, k) => [56 + col * 84 + k * 48, 148 - row * 80 - k * 36];
  const line = (a, b) => `<path d="M${at(...a).join(" ")}L${at(...b).join(" ")}" stroke="#8e9aa6" stroke-width="2.5"/>`;
  const lines = [0, 1].flatMap(k => [0, 1].map(row => line([0, row, k], [2, row, k]))).concat([0, 1, 2].flatMap(col => [0, 1].map(k => line([col, 0, k], [col, 1, k])).concat([0, 1].map(row => line([col, row, 0], [col, row, 1]))))).join("");
  const balls = [1, 0].flatMap(k => [0, 1].flatMap(row => [0, 1, 2].map(col => { const positive = (col + row + k) % 2 === 0; return ionBall(...at(col, row, k), positive, positive ? "Na⁺" : "F⁻", "count", k ? 19 : 23, k ? .72 : .95); }))).join("");
  return picture("Sodium fluoride, used in toothpaste",
    diagram("A block of twelve ions, three wide, two high and two deep. Sodium ions and fluoride ions alternate in every direction.", `<g transform="translate(14 0)">${ionShades("count")}${lines}${balls}</g>`, 320, 176),
    "The lines only show where the ions are. They are not bonds.");
}

// A small ball and stick model: one cube of sodium chloride, with sodium and chloride ions at alternate corners.
export function ionBallStick() {
  const at = (i, j, k) => [66 + i * 104 + k * 56, 172 - j * 104 - k * 40];
  const corners = [1, 0].flatMap(k => [0, 1].flatMap(j => [0, 1].map(i => [i, j, k])));
  // Back parts are drawn first, so the front of the cube sits over them.
  const sticks = corners.flatMap(([i, j, k]) => [[1, j, k, i], [i, 1, k, j], [i, j, 1, k]].filter(e => e[3] === 0).map(([a, b, c]) => { const [x1, y1] = at(i, j, k), [x2, y2] = at(a, b, c); return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#8e9aa6" stroke-width="4" stroke-linecap="round"/>`; })).join("");
  const balls = corners.map(([i, j, k]) => { const [x, y] = at(i, j, k), positive = (i + j + k) % 2 === 0; return ionBall(x, y, positive, positive ? "Na⁺" : "Cl⁻", "stick", k ? 19 : 24, k ? .72 : .95); }).join("");
  return picture("A ball and stick model of sodium chloride (table salt)",
    diagram("A cube of eight ions joined by sticks. Sodium ions and chloride ions sit at alternate corners.", `
      <g transform="translate(36 0)">${ionShades("stick")}${sticks}${balls}</g>
      `, 320, 204),
    "The sticks are not covalent bonds. No electrons are shared. Each ion attracts the oppositely charged ions around it, in all directions.");
}

// 2Mg + O2 -> 2MgO, with the atoms drawn so that they can be counted.
export function balancedMagnesium() {
  const mg = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#d9dee3" stroke="#59636f" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="600" text-anchor="middle" fill="#000">Mg</text>`;
  const o = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#f3b6a6" stroke="#9c3d27" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="600" text-anchor="middle" fill="#000">O</text>`;
  return picture("The same atoms on both sides",
    diagram("On the left, two separate magnesium atoms and one oxygen molecule made of two oxygen atoms. An arrow points to the right, where there are two units of magnesium oxide, each made of one magnesium atom joined to one oxygen atom.", `
      ${large(74, 22, "Reactants")}${large(252, 22, "Products")}
      ${mg(28, 66)}${mg(28, 118)}${large(68, 98, "+")}${o(102, 92)}${o(126, 92)}
      ${flow(152, 196, 92)}
      ${mg(232, 66)}${o(260, 66)}${mg(232, 118)}${o(260, 118)}
      ${large(74, 164, "2 Mg and 2 O")}${large(252, 164, "2 Mg and 2 O")}
      `, 320, 176),
    "2Mg + O₂ → 2MgO. Count the atoms of each element. The numbers are the same on both sides.");
}

// The relative formula mass of carbon dioxide as a sum.
export function formulaMassSum() {
  const atom = (x, s, v, fill, edge) => `<circle cx="${x}" cy="56" r="26" fill="${fill}" stroke="${edge}" stroke-width="2"/><text x="${x}" y="63" font-size="19" font-weight="600" text-anchor="middle" fill="#000">${s}</text>${large(x, 112, v)}`;
  return picture("Adding up carbon dioxide, CO₂",
    diagram("Three atoms in a row: oxygen, carbon, oxygen. Under them are the numbers 16, 12 and 16, with plus signs between them. The total is 44.", `
      ${atom(60, "O", 16, "#f3b6a6", "#9c3d27")}${atom(160, "C", 12, "#d9dee3", "#59636f")}${atom(260, "O", 16, "#f3b6a6", "#9c3d27")}
      ${large(110, 112, "+")}${large(210, 112, "+")}
      ${large(160, 150, "Mᵣ = 16 + 12 + 16 = 44")}
      `, 320, 162),
    "The number under each atom is its relative atomic mass.");
}

// The same reaction in an open flask and in a sealed flask on a balance.
export function openSealedFlask() {
  const flask = (x, sealed) => `<path d="M${x - 12} 52V86L${x - 40} 138H${x + 40}L${x + 12} 86V52" fill="#fff" stroke="#59636f" stroke-width="2.4"/><path d="M${x - 29} 118L${x - 40} 138H${x + 40}L${x + 29} 118Z" fill="#cfe3f3"/>` +
    [[-10, 110], [6, 100], [-2, 88], [10, 112]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="3.4" fill="#fff" stroke="#2f5f96" stroke-width="1.4"/>`).join("") +
    (sealed ? `<rect x="${x - 15}" y="44" width="30" height="13" rx="3" fill="#8a5a3c" stroke="#000" stroke-width="1.4"/>` : `<path d="M${x} 46V24" stroke="#000" stroke-width="3"/><path d="M${x} 12L${x - 7} 25H${x + 7}Z" fill="#000"/>`) +
    `<rect x="${x - 70}" y="140" width="140" height="34" rx="5" fill="#eceff2" stroke="#59636f" stroke-width="2"/>`;
  return picture("Open flask and sealed flask",
    diagram("Two flasks on balances, each with bubbles in a liquid. The left flask is open, and an arrow shows gas leaving it. Its reading decreases. The right flask has a stopper, so no gas leaves. Its reading stays the same.", `
      <path d="M160 6V132" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${flask(80, false)}${flask(240, true)}
      ${large(92, 30, "gas", "start")}
      ${large(80, 163, "decreases")}${large(240, 163, "stays the same")}
      ${large(80, 204, "Open")}${large(240, 204, "Sealed")}
      `, 320, 214),
    "The words on each balance say what happens to the reading. In the sealed flask, the gas is still there, so its mass is still measured.");
}

// Shared circuit parts for the electricity figures.
const WIRE = 'fill="none" stroke="#000" stroke-width="2.2"';
const meterSym = (x, y, letter) => `<circle cx="${x}" cy="${y}" r="19" fill="#dce8f5" stroke="#2f5f96" stroke-width="2.2"/><text x="${x}" y="${y + 7}" font-size="20" font-weight="700" text-anchor="middle" fill="#000">${letter}</text>`;
const resistorSym = (x, y, w = 46) => `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" fill="#fff" stroke="#000" stroke-width="2.2"/>`;
const lampSym = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff6d6" stroke="#000" stroke-width="2.2"/><path d="M${x - 10.6} ${y - 10.6}L${x + 10.6} ${y + 10.6}M${x + 10.6} ${y - 10.6}L${x - 10.6} ${y + 10.6}" stroke="#000" stroke-width="2.2"/>`;
const cellSym = (x, y) => `<rect x="${x - 6}" y="${y - 20}" width="24" height="40" fill="#f3f7f6"/><path d="M${x} ${y - 18}V${y + 18}" stroke="#000" stroke-width="2.2"/><path d="M${x + 12} ${y - 10}V${y + 10}" stroke="#000" stroke-width="6"/>`;

// An ammeter in series with a resistor and a voltmeter in parallel with it.
export function voltmeterParallel() {
  return picture("Where the two meters go",
    diagram("A circuit with one loop: a cell at the top, an ammeter on the left side and a resistor at the bottom. A voltmeter is connected across the resistor, on its own small branch below it.", `
      <path d="M40 34H280V150H40Z" ${WIRE}/>
      ${cellSym(154, 34)}${meterSym(40, 92, "A")}${resistorSym(160, 150, 56)}
      <path d="M100 150V206H141M179 206H220V150" ${WIRE}/>${meterSym(160, 206, "V")}
      <circle cx="100" cy="150" r="3.6" fill="#000"/><circle cx="220" cy="150" r="3.6" fill="#000"/>
      ${large(160, 76, "cell")}${large(160, 128, "resistor")}
      ${large(66, 99, "in series", "start")}${large(160, 250, "in parallel")}
      `, 320, 258),
    "The ammeter (A) is in the same loop as the resistor. The voltmeter (V) is connected across the resistor.");
}

// Current against potential difference for a resistor, a filament lamp and a diode.
export function ivThreeGraphs() {
  const axes = (x, name) => `<path d="M${x} 20V160M${x - 44} 90H${x + 44}" stroke="#000" stroke-width="1.8"/><g font-family="Georgia,serif" font-style="italic" font-size="21" font-weight="600" text-anchor="middle" fill="#000"><text x="${x - 14}" y="34">I</text><text x="${x + 38}" y="112">V</text></g>${large(x, 188, name)}`;
  return picture("Three graphs of current against potential difference",
    diagram("Three small graphs, each with current on the vertical axis and potential difference on the horizontal axis. Resistor: a straight line through the origin. Filament lamp: an S-shaped curve through the origin that gets less steep at each end. Diode: a flat line along the axis on the left, which rises steeply on the right.", `
      ${axes(54, "Resistor")}<path d="M18 138L90 42" stroke="#2f5f96" stroke-width="3.4" fill="none"/>
      ${axes(160, "Lamp")}<path d="M118 122Q146 116 160 90Q174 64 202 58" stroke="#b4540a" stroke-width="3.4" fill="none"/>
      ${axes(266, "Diode")}<path d="M224 90H278Q288 90 292 70L298 36" stroke="#3f6b2a" stroke-width="3.4" fill="none"/>
      `, 320, 198),
    "I is current and V is potential difference. The left half of each graph shows the current reversed.");
}

// One loop with two lamps, and two branches with one lamp each.
export function seriesParallelCompare() {
  return picture("Series and parallel",
    diagram("Two circuits. In the series circuit, a cell and two lamps are in one loop. In the parallel circuit, a cell is connected to two lamps, and each lamp is on its own branch.", `
      <path d="M160 6V196" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${large(80, 22, "Series")}${large(240, 22, "Parallel")}
      <path d="M22 52H138V150H22Z" ${WIRE}/>${cellSym(74, 52)}${lampSym(52, 150)}${lampSym(108, 150)}
      <path d="M182 52H298V168H182Z" ${WIRE}/><path d="M182 110H298" ${WIRE}/>${cellSym(234, 52)}${lampSym(240, 110)}${lampSym(240, 168)}
      <circle cx="182" cy="110" r="3.6" fill="#000"/><circle cx="298" cy="110" r="3.6" fill="#000"/>
      ${large(80, 190, "one loop")}${large(240, 206, "two branches")}
      `, 320, 216),
    "In series, the same current flows through both lamps. In parallel, each lamp has the full potential difference of the cell across it.");
}

// What absorbs alpha, beta and gamma radiation.
export function penetrationThree() {
  const row = (y, name, stop, colour, dash) => `${large(6, y + 7, name, "start")}<path d="M76 ${y}H${stop - 10}" stroke="${colour}" stroke-width="4" ${dash ? 'stroke-dasharray="9 6"' : ""}/><path d="M${stop} ${y}L${stop - 13} ${y - 7}V${y + 7}Z" fill="${colour}"/>`;
  return picture("What absorbs each type of radiation",
    diagram("Three arrows travel from left to right towards three barriers: a sheet of paper, a sheet of aluminium and a thick block of lead. The alpha arrow stops at the paper. The beta arrow passes through the paper and stops at the aluminium. The gamma arrow passes through the paper and the aluminium and ends inside the lead.", `
      <rect x="128" y="34" width="6" height="140" fill="#fff" stroke="#59636f" stroke-width="1.8"/>
      <rect x="196" y="34" width="12" height="140" fill="#cfd6dd" stroke="#59636f" stroke-width="1.8"/>
      <rect x="262" y="34" width="46" height="140" fill="#7f8a96" stroke="#3b444d" stroke-width="1.8"/>
      ${row(62, "alpha", 126, "#b4540a", false)}${row(104, "beta", 194, "#2f5f96", false)}${row(146, "gamma", 284, "#3f6b2a", true)}
      ${large(131, 24, "paper")}${large(202, 198, "aluminium")}${large(285, 24, "lead")}
      `, 320, 208),
    "Thick lead reduces gamma radiation, but some can still pass through. The gamma arrow is dashed, because gamma is a wave and not a particle.");
}

// Alpha decay of radon-219 as a balanced nuclear equation.
function alphaDecay({parent, daughter, title, words}) {
  const [a, z, sym] = parent, [b, y, left] = daughter;
  const nuc = (x, top, low, sym) => `<text x="${x - 4}" y="62" font-size="19" font-weight="600" text-anchor="end" fill="#000">${top}</text><text x="${x - 4}" y="92" font-size="19" font-weight="600" text-anchor="end" fill="#000">${low}</text><text x="${x}" y="84" font-size="34" font-weight="600" fill="#000">${sym}</text>`;
  return picture(title,
    diagram(`A nuclear equation. ${words[0]}, mass number ${a} and atomic number ${z}, changes into ${words[1]}, mass number ${b} and atomic number ${y}, plus a helium nucleus, mass number 4 and atomic number 2. Below, the mass numbers are checked: ${a} equals ${b} plus 4. The atomic numbers are checked: ${z} equals ${y} plus 2.`, `
      ${nuc(50, a, z, sym)}${flow(108, 138, 74)}${nuc(184, b, y, left)}${large(242, 82, "+")}${nuc(274, 4, 2, "He")}
      ${large(160, 138, `Mass numbers: ${a} = ${b} + 4`)}${large(160, 168, `Atomic numbers: ${z} = ${y} + 2`)}
      `, 334, 182),
    "The top numbers balance, and the bottom numbers balance. The helium nucleus is the alpha particle.");
}
export const alphaEquation = () => alphaDecay({parent: [219, 86, "Rn"], daughter: [215, 84, "Po"], title: "Alpha decay of radon-219", words: ["Radon", "polonium"]});
export const uraniumAlpha = () => alphaDecay({parent: [238, 92, "U"], daughter: [234, 90, "Th"], title: "An example of alpha decay", words: ["Uranium", "thorium"]});

// A distance-time graph in three parts: steady, stationary, faster.
export function distanceTimeThree() {
  const X = t => 52 + t * 8.2, Y = d => 196 - d * 2.1;
  return picture("A journey in three parts",
    diagram("A distance–time graph. From 0 to 10 seconds, a straight line rises from 0 to 40 metres. From 10 to 20 seconds, the line is horizontal at 40 metres. From 20 to 30 seconds, a steeper straight line rises from 40 to 80 metres.", `
      ${[0, 20, 40, 60, 80].map(d => `<path d="M52 ${Y(d)}H304" stroke="#d5dbe1" stroke-width="1"/>${large(44, Y(d) + 7, d, "end")}`).join("")}
      <path d="M52 18V196H304" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 10, 20, 30].map(t => `<path d="M${X(t)} 196V202" stroke="#000" stroke-width="2"/>${large(X(t), 222, t)}`).join("")}
      <path d="M${X(0)} ${Y(0)}L${X(10)} ${Y(40)}H${X(20)}L${X(30)} ${Y(80)}" fill="none" stroke="#2f5f96" stroke-width="3.6"/>
      ${large(X(15), Y(40) - 10, "stationary")}
      ${large(6, 14, "Distance (m)", "start")}${large(178, 248, "Time (s)")}
      `, 320, 256),
    "First part: 40 m in 10 s, so the speed is 4 m/s. Middle part: the object is stationary. Last part: 40 m in 10 s again, so the speed is 4 m/s.");
}

// A velocity-time graph in three parts: speeding up, steady, slowing down.
export function velocityTimeThree() {
  const X = t => 52 + t * 20.5, Y = v => 196 - v * 20;
  return picture("A journey in three parts",
    diagram("A velocity–time graph. From 0 to 4 seconds, a straight line rises from 0 to 8 metres per second. From 4 to 10 seconds, the line is horizontal at 8 metres per second. From 10 to 12 seconds, a straight line falls from 8 metres per second to 0.", `
      ${[0, 2, 4, 6, 8].map(v => `<path d="M52 ${Y(v)}H304" stroke="#d5dbe1" stroke-width="1"/>${large(44, Y(v) + 7, v, "end")}`).join("")}
      <path d="M52 18V196H304" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 4, 8, 12].map(t => `<path d="M${X(t)} 196V202" stroke="#000" stroke-width="2"/>${large(X(t), 222, t)}`).join("")}
      <path d="M${X(0)} ${Y(0)}L${X(4)} ${Y(8)}H${X(10)}L${X(12)} ${Y(0)}" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      ${large(X(7), Y(8) + 60, "constant velocity")}
      ${large(6, 14, "Velocity (m/s)", "start")}${large(178, 248, "Time (s)")}
      `, 320, 256),
    "First part: the object accelerates. Middle part: it moves at a constant 8 m/s. Last part: it decelerates to rest.");
}

// The three directions in Fleming's left-hand rule.
export function flemingDirections() {
  const tip = (x, y, a, c) => `<path d="M0 0L-15 -8V8Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}"/>`;
  return picture("Fleming’s left-hand rule",
    diagram("Three arrows that start at one point and are at right angles to each other. The arrow that points up is labelled thumb, force. The arrow that points right is labelled first finger, field. The arrow that points down and to the left, towards the viewer, is labelled second finger, current.", `
      <path d="M120 150V46" stroke="#b4540a" stroke-width="5"/>${tip(120, 30, -90, "#b4540a")}
      <path d="M120 150H232" stroke="#2f5f96" stroke-width="5"/>${tip(248, 150, 0, "#2f5f96")}
      <path d="M120 150L66 204" stroke="#3f6b2a" stroke-width="5"/>${tip(54, 216, 135, "#3f6b2a")}
      <circle cx="120" cy="150" r="5" fill="#000"/>
      ${large(134, 44, "Thumb: force", "start")}${large(318, 128, "First finger: field", "end")}${large(76, 240, "Second finger: current", "start")}
      `, 320, 250),
    "The three directions are at right angles to each other. The arrow for the current points towards you, out of the page.");
}

// A coil between two poles: one side is pushed up and the other is pushed down.
export function coilForces() {
  const arrow = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2 + (y2 < y1 ? 12 : -12)}" stroke="${c}" stroke-width="5"/><path d="M${x} ${y2}L${x - 8} ${y2 + (y2 < y1 ? 14 : -14)}H${x + 8}Z" fill="${c}"/>`;
  const side = (x, y, towards) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#8a5a1a" stroke-width="4"/>` +
    (towards ? `<circle cx="${x}" cy="${y}" r="4" fill="#000"/>` : `<path d="M${x - 5.5} ${y - 5.5}l11 11M${x + 5.5} ${y - 5.5}l-11 11" stroke="#000" stroke-width="2.6"/>`);
  return picture("Forces on the two sides of a coil",
    diagram("A coil seen from one end, between the north pole of a magnet on the left and the south pole on the right. The two sides of the coil appear as two circles. The current in the left side comes towards you and an arrow shows that this side is pushed up. The current in the right side goes away from you and this side is pushed down. A curved arrow shows that the coil turns about its centre.", `
      <rect x="6" y="70" width="52" height="90" fill="#f3b6a6" stroke="#9c3d27" stroke-width="2"/>${large(32, 122, "N")}
      <rect x="262" y="70" width="52" height="90" fill="#bcd4f0" stroke="#2f5f96" stroke-width="2"/>${large(288, 122, "S")}
      <path d="M118 115H202" stroke="#8a5a1a" stroke-width="5"/><circle cx="160" cy="115" r="4.5" fill="#000"/>
      ${side(105, 115, true)}${side(215, 115, false)}
      ${arrow(105, 96, 36, "#b4540a")}${arrow(215, 134, 194, "#b4540a")}
      ${large(117, 40, "force up", "start")}${large(203, 196, "force down", "end")}
      <path d="M138 92A30 30 0 0 1 182 92" fill="none" stroke="#000" stroke-width="2.4"/><path d="M188 99L174 93L184 84Z" fill="#000"/>
      ${side(40, 228, true)}${large(62, 235, "current towards you", "start")}
      ${side(40, 264, false)}${large(62, 271, "current away from you", "start")}
      `, 320, 284),
    "You are looking at the coil from one end. The current flows one way in one side and the other way in the other side. So the two forces are in opposite directions, and the coil rotates.");
}

// The three stages of making a soluble salt.
export function saltThreeStages() {
  const step = (y, n, title, text) => `<rect x="8" y="${y}" width="304" height="62" rx="8" fill="#fff" stroke="#59636f" stroke-width="2"/><circle cx="36" cy="${y + 31}" r="16" fill="#dce8f5" stroke="#2f5f96" stroke-width="2"/><text x="36" y="${y + 38}" font-size="19" font-weight="700" text-anchor="middle" fill="#000">${n}</text>${large(62, y + 26, title, "start")}<text x="62" y="${y + 50}" font-size="19" fill="#000">${text}</text>`;
  const down = y => `<path d="M160 ${y}V${y + 10}" stroke="#000" stroke-width="3"/><path d="M160 ${y + 20}L153 ${y + 9}H167Z" fill="#000"/>`;
  return picture("Making a soluble salt",
    diagram("Three stages in order. Stage 1, react: add the solid to warm acid until it is in excess. Stage 2, filter: remove the excess solid. Stage 3, crystallise: heat gently, then leave to cool.", `
      ${step(6, 1, "React", "solid in excess, warm acid")}${down(70)}
      ${step(94, 2, "Filter", "removes the excess solid")}${down(158)}
      ${step(182, 3, "Crystallise", "heat gently, then cool")}
      `, 320, 250),
    "After stage 2, the solution contains only the salt and water.");
}

// Electrolysis of molten lead bromide: which ion moves to which electrode.
export function leadBromideCell() {
  const ion = (x, y, label, fill, edge) => `<circle cx="${x}" cy="${y}" r="17" fill="${fill}" stroke="${edge}" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="600" text-anchor="middle" fill="#000">${label}</text>`;
  return picture("Electrolysis of molten lead bromide",
    diagram("A container of molten lead bromide with two electrodes. The left electrode is the cathode, which is negative. The right electrode is the anode, which is positive. An arrow shows a lead ion, with a 2 plus charge, moving to the cathode. An arrow shows a bromide ion, with a 1 minus charge, moving to the anode.", `
      <path d="M40 70V214H280V70" fill="#fbeee2" stroke="#59636f" stroke-width="2.4"/>
      <rect x="70" y="40" width="16" height="150" fill="#59636f"/><rect x="234" y="40" width="16" height="150" fill="#59636f"/>
      ${large(78, 28, "Cathode (−)")}${large(242, 28, "Anode (+)")}
      ${ion(146, 112, "Pb²⁺", "#dce8f5", "#2f5f96")}<path d="M124 112H104" stroke="#000" stroke-width="3"/><path d="M92 112L105 105V119Z" fill="#000"/>
      ${ion(174, 168, "Br⁻", "#e3f1dc", "#3f6b2a")}<path d="M196 168H216" stroke="#000" stroke-width="3"/><path d="M228 168L215 161V175Z" fill="#000"/>
      ${large(78, 238, "lead")}${large(242, 238, "bromine")}
      `, 320, 248),
    "Lead is produced at the cathode. Bromine is produced at the anode.");
}

// Reaction profile of an exothermic reaction with the two energy changes marked.
export function profileExothermic() {
  const arrow = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2}" stroke="${c}" stroke-width="3"/><path d="M${x} ${y1 < y2 ? y2 + 10 : y2 - 10}L${x - 7} ${y2}H${x + 7}Z" fill="${c}"/>`;
  return picture("Reaction profile of an exothermic reaction",
    diagram("A reaction profile. Energy is on the vertical axis. The reactants are on a level line at the left. A curve rises from the reactants to a peak and falls to the products, which are on a lower level line at the right. An arrow from the reactants up to the peak is labelled activation energy. An arrow from the level of the reactants down to the products is labelled overall energy change.", `
      <path d="M36 12V226H312" fill="none" stroke="#000" stroke-width="2"/>
      <path d="M46 110H92C132 110 132 50 156 50C180 50 182 180 216 180H306" fill="none" stroke="#2f5f96" stroke-width="3.6"/>
      <path d="M92 110H300M70 50H156" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="5 4"/>
      ${arrow(70, 106, 64, "#b4540a")}${arrow(292, 114, 166, "#3f6b2a")}
      ${large(46, 132, "Reactants", "start")}${large(304, 204, "Products", "end")}
      ${large(44, 34, "Activation energy", "start")}
      <text x="282" y="136" font-size="19" font-weight="600" text-anchor="end" fill="#000">Overall</text><text x="282" y="158" font-size="19" font-weight="600" text-anchor="end" fill="#000">change</text>
      <text transform="translate(22 120) rotate(-90)" font-size="19" font-weight="600" text-anchor="middle" fill="#000">Energy</text>${large(174, 248, "Progress of reaction")}
      `, 320, 256),
    "The products are lower than the reactants, so energy has been transferred to the surroundings. The activation energy is measured from the reactants to the top of the curve.");
}

// The osmosis practical: percentage change in mass against concentration. The values are made up and do not sit exactly on the line.
export function osmosisMassGraph() {
  const X = c => 74 + c * 230, Y = v => 126 - v * 5;
  const points = [[0, 14.2], [0.2, 4.1], [0.4, -4.4], [0.6, -9.3], [0.8, -13.8], [1, -15.6]];
  const grid = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map(c => `M${X(c)} 26V226`).join("") + [20, 15, 10, 5, -5, -10, -15, -20].map(v => `M74 ${Y(v)}H304`).join("");
  return picture("Percentage change in mass of potato",
    diagram("A graph of percentage change in mass against concentration of sugar solution, from 0 to 1.0 moles per cubic decimetre. The line of best fit starts at about plus 14 percent in pure water and curves downwards. It crosses zero at 0.3 moles per cubic decimetre and reaches about minus 16 percent at 1.0. Six points lie on or close to the line.", `
      <path d="${grid}" stroke="#d5dee2" stroke-width="1" fill="none"/>
      <path d="M74 26V226" stroke="#000" stroke-width="2"/><path d="M74 126H304" stroke="#000" stroke-width="2"/>
      ${[20, 10, 0, -10, -20].map(v => `<path d="M68 ${Y(v)}H74" stroke="#000" stroke-width="2"/>${lab(64, Y(v) + 6, (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v), "end")}`).join("")}
      ${[0, 0.2, 0.4, 0.6, 0.8, 1].map(c => lab(X(c), 246, c === 0 ? "0" : c.toFixed(1))).join("")}
      <path d="M${X(0)} ${Y(14)}C${X(0.1)} ${Y(9)} ${X(0.2)} ${Y(4.2)} ${X(0.3)} ${Y(0)}S${X(0.68)} ${Y(-13)} ${X(1)} ${Y(-16)}" fill="none" stroke="#2f5f96" stroke-width="3"/>
      ${points.map(([c, v]) => `<path d="M${X(c) - 5} ${Y(v) - 5}l10 10m0 -10l-10 10" stroke="#000" stroke-width="2"/>`).join("")}
      ${lead(176, 78, X(0.3) + 1, Y(0) - 2)}${lab(180, 72, "Crosses zero", "start")}
      ${lab(189, 272, "Concentration (mol/dm³)")}
      <text transform="translate(20 126) rotate(-90)" font-size="17" font-weight="600" text-anchor="middle" fill="#000">Change in mass (%)</text>
      `, 320, 282),
    "Above zero, the potato gained mass. Below zero, it lost mass. Here the line crosses zero at 0.3 mol/dm³, so the inside of the potato cells has a concentration of about 0.3 mol/dm³. The results are made up.");
}

// Water moves by osmosis from the dilute solution to the concentrated solution.
export function osmosisMembrane() {
  const water = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#bcd4f0" stroke="#2f5f96" stroke-width="1.4"/>`).join("");
  const sugar = pts => pts.map(([x, y]) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="3" fill="#f6dfae" stroke="#8c6410" stroke-width="1.6"/>`).join("");
  return picture("Osmosis",
    diagram("A box divided by a dashed line, which is a partially permeable membrane. The left side is a dilute solution, with many small water molecules and one large sugar molecule. The right side is a concentrated solution, with fewer water molecules and five large sugar molecules. A blue wavy arrow points from left to right through a gap in the membrane.", `
      <rect x="8" y="40" width="304" height="140" rx="6" fill="#fff" stroke="#59636f" stroke-width="2"/>
      <path d="M160 40V180" stroke="#000" stroke-width="2.6" stroke-dasharray="8 7"/>
      ${water([[26, 60], [50, 78], [80, 58], [112, 70], [138, 56], [30, 104], [62, 116], [92, 96], [112, 104], [24, 150], [54, 160], [88, 146], [118, 164], [142, 148], [70, 136]])}${sugar([[108, 134]])}
      ${water([[184, 62], [226, 150], [270, 60], [296, 112], [212, 118], [252, 104]])}${sugar([[210, 86], [246, 62], [286, 84], [262, 146], [196, 156]])}
      <rect x="156" y="108" width="8" height="22" fill="#fff"/>${waterArrow(128, 194, 119, 2.6)}
      ${large(84, 28, "dilute")}${large(236, 28, "concentrated")}
      `, 320, 190),
    "The small circles are water molecules. The blue wavy arrow shows the net movement of water. The squares are sugar molecules, which are too large to pass through the membrane.");
}

// Mineral ions are more concentrated inside the root hair cell than in the soil.
export function ionGradientBars() {
  return picture("Mineral ions in the soil and in a root hair cell",
    diagram("A bar chart with two bars. The bar for the soil is short. The bar for the inside of the root hair cell is about five times taller. An arrow labelled active transport points from the soil bar to the cell bar.", `
      <path d="M40 14V196H312" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="70" y="164" width="70" height="32" fill="#b98a5a" stroke="#000" stroke-width="1.4"/><rect x="210" y="46" width="70" height="150" fill="#8fbf6b" stroke="#000" stroke-width="1.4"/>
      ${large(105, 220, "Soil")}${large(245, 220, "Root hair cell")}
      <path d="M118 150L196 76" stroke="#000" stroke-width="3"/><path d="M206 66L190 70L200 82Z" fill="#000"/>
      ${large(46, 62, "active", "start")}${large(46, 84, "transport", "start")}
      <text transform="translate(24 105) rotate(-90)" font-size="19" font-weight="600" text-anchor="middle" fill="#000">Concentration of ions</text>
      `, 320, 230),
    "The ions move from a lower concentration to a higher concentration. This needs energy from respiration.");
}

// Rate of photosynthesis against light intensity: a rise, then a level line.
export function limitingOneLine() {
  return picture("Light intensity and the rate of photosynthesis",
    diagram("A graph of rate of photosynthesis against light intensity. The line rises steadily from the origin and then becomes level. The rising part is labelled light is limiting. The level part is labelled another factor is limiting.", `
      <path d="M40 14V196H312" fill="none" stroke="#000" stroke-width="2"/>
      <path d="M40 196L132 84Q150 62 184 62H308" fill="none" stroke="#2f5f96" stroke-width="4"/>
      ${large(128, 148, "light is", "start")}${large(128, 170, "limiting", "start")}
      ${large(308, 36, "another factor is limiting", "end")}
      ${large(176, 222, "Light intensity")}<text transform="translate(24 105) rotate(-90)" font-size="19" font-weight="600" text-anchor="middle" fill="#000">Rate</text>
      `, 320, 232),
    "Where the line is level, more light does not increase the rate.");
}

// Finding a half-life from a graph of count rate against time.
export function halfLifeGraph() {
  const X = t => 56 + t * 40, Y = c => 196 - c * 0.21;
  const pts = [0, 1, 2, 3, 4, 5, 6].map(t => `${X(t)} ${Y(800 * Math.pow(0.5, t / 2)).toFixed(1)}`).join("L");
  return picture("Finding a half-life",
    diagram("A graph of count rate against time. The curve starts at 800 counts per second and falls less and less steeply: 400 at 2 days, 200 at 4 days and 100 at 6 days. A dashed line goes across from 400 to the curve and then down to 2 days.", `
      ${[0, 200, 400, 600, 800].map(c => `<path d="M56 ${Y(c)}H304" stroke="#d5dbe1" stroke-width="1"/>${large(48, Y(c) + 7, c, "end")}`).join("")}
      <path d="M56 18V196H304" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 2, 4, 6].map(t => `<path d="M${X(t)} 196V202" stroke="#000" stroke-width="2"/>${large(X(t), 222, t)}`).join("")}
      <path d="M${pts}" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      <path d="M56 ${Y(400)}H${X(2)}V196" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="6 5"/>
      ${large(X(2) + 10, Y(400) - 8, "half of 800", "start")}
      ${large(6, 14, "Count rate (counts per second)", "start")}${large(180, 248, "Time (days)")}
      `, 320, 256),
    "The count rate falls from 800 to 400 in 2 days, so the half-life is 2 days. It then falls to 200 after 4 days and to 100 after 6 days.");
}

export function energyUsefulWasted() {
  return picture("Where the energy goes",
    diagram("A bar for 100 joules of energy supplied to a motor. Below it, the same bar is split into two parts: 70 joules transferred usefully and 30 joules wasted.", `
      ${large(160, 22, "Energy supplied to a motor")}
      <rect x="30" y="34" width="260" height="38" fill="#cfe0f2" stroke="#000" stroke-width="2"/>${large(160, 60, "100 J")}
      <rect x="30" y="112" width="182" height="38" fill="#bfe0b4" stroke="#000" stroke-width="2"/>${large(121, 138, "70 J")}
      <rect x="212" y="112" width="78" height="38" fill="#f2c9a8" stroke="#000" stroke-width="2"/>${large(251, 138, "30 J")}
      ${large(121, 174, "useful")}${large(251, 174, "wasted")}
      ${large(160, 98, "is the same as")}
      `, 320, 186),
    "The total stays the same: 70 J + 30 J = 100 J. The wasted energy heats the surroundings.");
}
export function powerTwoMotors() {
  return picture("Two motors do the same work",
    diagram("A bar chart of power. Motor A does 1000 joules of work in 5 seconds and has a power of 200 watts. Motor B does 1000 joules of work in 10 seconds and has a power of 100 watts.", `
      <path d="M62 20V170H306" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 100, 200].map(p => `<path d="M56 ${170 - p * 0.65}H62" stroke="#000" stroke-width="2"/>${large(50, 177 - p * 0.65, p, "end")}`).join("")}
      <rect x="92" y="40" width="70" height="130" fill="#8fc0e8" stroke="#000" stroke-width="2"/>
      <rect x="206" y="105" width="70" height="65" fill="#f0c27a" stroke="#000" stroke-width="2"/>
      ${large(127, 194, "Motor A")}${large(241, 194, "Motor B")}
      ${large(127, 216, "5 s")}${large(241, 216, "10 s")}
      ${large(6, 14, "Power (W)", "start")}
      `, 320, 226),
    "Each motor does 1000 J of work. Motor A takes half the time, so it has twice the power.");
}
export function threeCoreCable() {
  return picture("The three wires in a mains cable",
    diagram("A mains cable with its grey outer cover cut back. Three wires come out of the cut end. Each has its own coloured cover and a bare copper end. The live wire is brown, the neutral wire is blue and the earth wire has green and yellow stripes.", `
      <path d="M8 74H112V146H8Z" fill="#c3c8cc"/><path d="M8 74H112M8 146H112" stroke="#59636f" stroke-width="2"/>
      <path d="M8 82H112" stroke="#e3e6e8" stroke-width="7"/>
      <ellipse cx="112" cy="110" rx="13" ry="36" fill="#eef0f1" stroke="#59636f" stroke-width="2"/>
      <path d="M212 44H230M212 110H230M212 176H230" stroke="#c47a3d" stroke-width="6"/>
      <path d="M112 90C150 90 150 44 214 44" fill="none" stroke="#8a4b22" stroke-width="14"/>
      <path d="M112 110H214" fill="none" stroke="#2a6fd0" stroke-width="14"/>
      <path d="M112 130C150 130 150 176 214 176" fill="none" stroke="#3a9a3a" stroke-width="14"/>
      <path d="M112 130C150 130 150 176 214 176" fill="none" stroke="#f1d530" stroke-width="14" stroke-dasharray="9 9"/>
      ${large(240, 50, "live", "start")}${large(240, 116, "neutral", "start")}${large(240, 182, "earth", "start")}
      `, 330, 200),
    "The live wire is brown and is at about 230 V. The neutral wire is blue. The earth wire has green and yellow stripes. The neutral and earth wires are at, or close to, 0 V.");
}

// Potential difference against time for a direct and an alternating supply. No values, because a cell and the mains are not on one scale.
export function directAlternating() {
  const panel = (x, name, curve) => `<path d="M${x} 40V170" stroke="#000" stroke-width="2"/><path d="M${x} 105H${x + 116}" stroke="#000" stroke-width="2"/>` +
    `${lab(x - 6, 111, "0", "end")}${large(x + 58, 24, name)}${lab(x + 58, 194, "Time")}<path d="${curve}" fill="none" stroke="#2f5f96" stroke-width="3.2"/>`;
  let wave = "M196 105"; for (let t = 1; t <= 108; t++) wave += `L${196 + t} ${(105 - 48 * Math.sin(2 * Math.PI * t / 54)).toFixed(1)}`;
  return picture("Direct and alternating potential difference",
    diagram("Two graphs of potential difference against time. Direct: a horizontal line that stays above zero. Alternating: a smooth wave that rises above zero, falls below zero and repeats, shown for two complete cycles.", `
      ${panel(48, "Direct", "M48 72H156")}${panel(196, "Alternating", wave)}
      <text transform="translate(20 105) rotate(-90)" font-size="17" font-weight="600" text-anchor="middle" fill="#000">Potential difference</text>
      `, 326, 204),
    "The direct potential difference stays on one side of zero, so it is always in the same direction. The alternating potential difference changes direction each time the line crosses zero. This graph shows two cycles.");
}

// The tissues in a leaf, using the same section as the question figure, with a vein added.
export function leafTissues() {
  return picture("Tissues in a leaf",
    diagram("A slice through a leaf from top to bottom. A single layer of epidermis cells is at the top, under a thin waxy layer. Below it is palisade mesophyll: tall, closely packed cells with many chloroplasts. Below that is spongy mesophyll: rounded cells with air spaces between them. A vein in this layer contains xylem above phloem. A lower layer of epidermis has a gap, a stoma, between two guard cells.", `
      <g transform="translate(4 4)">${leafSection({vein: true})}</g>
      ${lead(222, 22, 196, 22)}${lab(226, 28, "epidermis", "start")}
      ${lead(222, 56, 192, 56)}${lab(226, 56, "palisade", "start")}${lab(226, 75, "mesophyll", "start")}
      ${lead(222, 100, 190, 104)}${lab(226, 106, "xylem", "start")}
      ${lead(222, 126, 189, 123)}${lab(226, 132, "phloem", "start")}
      ${lead(222, 154, 200, 144)}${lab(226, 160, "spongy", "start")}${lab(226, 179, "mesophyll", "start")}
      ${lead(141, 192, 141, 162)}${lab(141, 208, "stoma")}
      `, 334, 216),
    "The xylem and phloem are in a vein. The green dots are chloroplasts, and the palisade mesophyll cells contain the most. There are air spaces between the spongy mesophyll cells.");
}
export function nationalGridFlow() {
  const box = (y, t, fill) => `<rect x="60" y="${y}" width="200" height="34" rx="6" fill="${fill}" stroke="#000" stroke-width="2"/>${large(160, y + 24, t)}`;
  const down = y => `<path d="M160 ${y}V${y + 12}" stroke="#000" stroke-width="3"/><path d="M160 ${y + 20}L153 ${y + 9}H167Z" fill="#000"/>`;
  return picture("The parts of the National Grid",
    diagram("A flow chart from top to bottom: power station, step-up transformer, transmission cables, step-down transformer, homes. The potential difference is very high only in the transmission cables.", `
      ${box(6, "power station", "#e6e8ea")}${down(42)}
      ${box(64, "step-up transformer", "#cfe0f2")}${down(100)}
      ${box(122, "transmission cables", "#f6e3a1")}${down(158)}
      ${box(180, "step-down transformer", "#cfe0f2")}${down(216)}
      ${box(238, "homes", "#e6e8ea")}
      `, 320, 280),
    "In the transmission cables, the potential difference is very high and the current is low. So less energy is wasted in heating the cables.");
}
export function heatingTwoFlats() {
  return picture("Heating a solid until it is a gas",
    diagram("A graph of temperature against time with five sections. The line slopes up for the solid, is flat while the substance melts, slopes up for the liquid, is flat while it boils, and slopes up for the gas.", `
      <path d="M50 16V206H312" fill="none" stroke="#000" stroke-width="2"/>
      <path d="M50 190L96 142H150L204 74H262L304 34" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      ${large(84, 188, "solid", "start")}${large(123, 165, "melting")}${large(188, 128, "liquid", "start")}${large(233, 98, "boiling")}${large(262, 32, "gas", "end")}
      <path d="M50 142H96M50 74H204" stroke="#000" stroke-width="1.6" stroke-dasharray="5 5"/>
      ${large(6, 12, "Temperature", "start")}${large(181, 230, "Time")}
      `, 320, 238),
    "The temperature does not change on the two flat parts. There, the energy supplied changes the state of the substance.");
}
export function gasCollisions() {
  const mol = (x, y, dx, dy) => `<circle cx="${x}" cy="${y}" r="6" fill="#7fb2e5" stroke="#000" stroke-width="1.4"/><path d="M${x} ${y}l${dx} ${dy}" stroke="#000" stroke-width="1.8"/><path transform="translate(${x + dx} ${y + dy}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})" d="M5 0L-5 -4.5V4.5Z" fill="#000"/>`;
  const set = k => [[40, 70, 14, -10], [92, 118, -12, 12], [118, 62, 10, 14], [60, 150, 14, 6], [126, 158, -10, -14]].map(([x, y, dx, dy]) => mol(x, y, dx * k, dy * k)).join("");
  return picture("The molecules of a gas at two temperatures",
    diagram("Two sealed boxes of gas with the same number of molecules. In the cooler gas, the arrows that show speed are short. In the hotter gas, the arrows are longer, which shows that the molecules move faster.", `
      ${large(80, 24, "Cooler gas")}${large(250, 24, "Hotter gas")}
      <rect x="14" y="38" width="132" height="146" fill="#fff" stroke="#000" stroke-width="3"/>
      <g transform="translate(170 0)"><rect x="14" y="38" width="132" height="146" fill="#fff" stroke="#000" stroke-width="3"/>${set(1.9)}</g>
      ${set(0.9)}
      ${large(80, 208, "slower")}${large(250, 208, "faster")}
      `, 330, 218),
    "A longer arrow shows a faster molecule. Faster molecules hit the walls more often and with more force, so the pressure is higher.");
}

export function lockKeyDenatured() {
  const enz = (x, notch) => `<path d="M${x} 84H${x + 34}${notch}H${x + 110}V170H${x}Z" fill="#cfe0f2" stroke="#000" stroke-width="2"/>`;
  return picture("An enzyme before and after it is denatured",
    diagram("Two enzymes. On the left, the active site is a square notch, and a square substrate fits into it. On the right, the enzyme is denatured: the active site is now a shallow curve, and the square substrate does not fit.", `
      ${large(80, 22, "Normal")}${large(250, 22, "Denatured")}
      ${enz(25, "V116H93V84")}
      <rect x="61" y="64" width="30" height="50" fill="#f0c27a" stroke="#000" stroke-width="2"/>
      ${enz(195, "Q246 104 263 84")}
      <rect x="231" y="32" width="30" height="50" fill="#f0c27a" stroke="#000" stroke-width="2"/>
      ${large(80, 150, "enzyme")}${large(250, 150, "enzyme")}
      ${large(80, 198, "substrate fits")}${large(250, 198, "does not fit")}
      `, 330, 210),
    "The substrate fits the active site because the shapes match. When the enzyme is denatured, the active site changes shape, so the substrate does not fit.");
}
export function enzymeTemperatureCurve() {
  return picture("Temperature and the rate of an enzyme reaction",
    diagram("A graph of rate of reaction against temperature. The line rises steadily to a peak at 40 degrees Celsius, labelled optimum, then falls steeply to zero at 60 degrees Celsius.", `
      <path d="M54 18V186H312" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 20, 40, 60].map(t => `<path d="M${54 + t * 4} 186V192" stroke="#000" stroke-width="2"/>${large(54 + t * 4, 212, t)}`).join("")}
      <path d="M54 170C120 150 180 100 214 50C232 60 262 150 294 186" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      <path d="M214 50V186" stroke="#000" stroke-width="1.6" stroke-dasharray="5 5"/>
      ${large(214, 38, "optimum")}
      ${large(6, 12, "Rate of reaction", "start")}${large(183, 238, "Temperature (°C)")}
      `, 320, 246),
    "The rate increases up to the optimum temperature. Above the optimum, the enzyme is denatured and the rate falls quickly.");
}
export function iodineSpottingTile() {
  const well = (i, dark) => `<circle cx="${44 + i * 48}" cy="78" r="17" fill="${dark ? "#1b2440" : "#d98a1e"}" stroke="#000" stroke-width="2"/>${large(44 + i * 48, 138, i * 30)}`;
  return picture("Testing for starch every 30 seconds",
    diagram("A white spotting tile with six drops of iodine solution in a row, at 0, 30, 60, 90, 120 and 150 seconds. The first four drops are blue-black. The drops at 120 and 150 seconds are orange.", `
      <rect x="12" y="44" width="296" height="68" rx="8" fill="#fff" stroke="#000" stroke-width="2"/>
      ${[0, 1, 2, 3].map(i => well(i, true)).join("")}${[4, 5].map(i => well(i, false)).join("")}
      ${large(92, 30, "blue-black")}${large(260, 30, "orange")}
      ${large(160, 164, "Time (s)")}
      `, 320, 174),
    "The iodine first stays orange at 120 seconds. So there is no starch left, and the amylase took 120 seconds to break it all down.");
}
export function xylemPhloemArrows() {
  const up = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2 + 12}" stroke="${c}" stroke-width="4"/><path d="M${x} ${y2}L${x - 8} ${y2 + 14}H${x + 8}Z" fill="${c}"/>`;
  const down = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2 - 12}" stroke="${c}" stroke-width="4"/><path d="M${x} ${y2}L${x - 8} ${y2 - 14}H${x + 8}Z" fill="${c}"/>`;
  return picture("Two transport tissues",
    diagram("Two columns. Xylem: one arrow points up, from the roots to the leaves, and it carries water and mineral ions. Phloem: one arrow points up and one points down, from the leaves to the rest of the plant, and they carry dissolved sugars.", `
      ${large(80, 22, "Xylem")}${large(240, 22, "Phloem")}
      <path d="M160 6V230" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${large(80, 52, "leaves")}${large(80, 178, "roots")}
      ${up(80, 156, 64, "#2a6fd0")}
      ${large(240, 52, "growing tip")}${large(240, 116, "leaves")}${large(240, 178, "roots")}
      ${up(240, 96, 62, "#b4540a")}${down(240, 126, 158, "#b4540a")}
      ${large(80, 206, "water and")}${large(80, 228, "mineral ions")}${large(240, 216, "dissolved sugars")}
      `, 320, 238),
    "Xylem carries water and mineral ions up from the roots. Phloem carries dissolved sugars from the leaves to the rest of the plant, both up and down.");
}
export function antibodyTwoResponses() {
  return picture("Antibodies after a vaccine and after an infection",
    diagram("A graph of the concentration of antibodies in the blood against time in days. The vaccine is given on day 0. The line then rises slowly to a low peak and falls. After the infection on day 30, the line rises quickly to a much higher peak.", `
      <path d="M54 26V186H312" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 10, 20, 30, 40].map(t => `<path d="M${54 + t * 6} 186V192" stroke="#000" stroke-width="2"/>${large(54 + t * 6, 212, t)}`).join("")}
      <path d="M54 184C84 184 96 140 124 140C150 140 170 172 234 174C246 120 252 44 270 40C286 40 296 60 310 76" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      ${large(74, 62, "vaccine", "start")}<path d="M62 48V164" stroke="#000" stroke-width="2"/><path d="M62 174L56 162H68Z" fill="#000"/>
      ${large(226, 104, "infection", "end")}<path d="M232 112V164" stroke="#000" stroke-width="2"/><path d="M232 172L226 160H238Z" fill="#000"/>
      ${large(6, 16, "Concentration of antibodies", "start")}${large(183, 238, "Time (days)")}
      `, 320, 246),
    "After the infection, antibodies are made much more quickly and in a much larger amount. This is because memory cells respond to the pathogen.");
}
export function heartRateExercise() {
  const X = t => 56 + t * 24, Y = r => 196 - (r - 60) * 1.6;
  const pts = [[0, 70], [2, 70], [3, 120], [4, 145], [5, 150], [6, 150], [7, 120], [8, 95], [9, 78], [10, 70]].map(([t, r]) => `${X(t)} ${Y(r)}`).join("L");
  return picture("Heart rate before, during and after exercise",
    diagram("A graph of heart rate against time. The heart rate is 70 beats per minute at rest. The exercise starts at 2 minutes and the heart rate rises to 150 beats per minute. The exercise stops at 6 minutes. The heart rate then falls slowly and reaches 70 beats per minute at 10 minutes.", `
      ${[60, 90, 120, 150].map(r => `<path d="M56 ${Y(r)}H300" stroke="#d5dbe1" stroke-width="1"/>${large(48, Y(r) + 7, r, "end")}`).join("")}
      <path d="M56 30V196H304" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 2, 4, 6, 8, 10].map(t => `<path d="M${X(t)} 196V202" stroke="#000" stroke-width="2"/>${large(X(t), 222, t)}`).join("")}
      <rect x="${X(2)}" y="30" width="${X(6) - X(2)}" height="166" fill="#f6e3a1" opacity="0.45"/>
      <path d="M${pts}" fill="none" stroke="#b4540a" stroke-width="3.6"/>
      ${large((X(2) + X(6)) / 2, 180, "exercise")}
      ${large(6, 16, "Heart rate (beats per minute)", "start")}${large(180, 248, "Time (minutes)")}
      `, 320, 256),
    "The heart rate rises from 70 to 150 beats per minute during the exercise. It stays above 70 for 4 minutes after the exercise stops.");
}

export function reflexArcFlow() {
  const box = (y, t, fill) => `<rect x="60" y="${y}" width="200" height="34" rx="6" fill="${fill}" stroke="#000" stroke-width="2"/>${large(160, y + 24, t)}`;
  const down = y => `<path d="M160 ${y}V${y + 12}" stroke="#000" stroke-width="3"/><path d="M160 ${y + 20}L153 ${y + 9}H167Z" fill="#000"/>`;
  return picture("The pathway of a reflex arc",
    diagram("A flow chart from top to bottom: receptor, sensory neurone, relay neurone, motor neurone, effector. The relay neurone is in the central nervous system.", `
      ${box(6, "receptor", "#e6e8ea")}${down(42)}
      ${box(64, "sensory neurone", "#cfe0f2")}${down(100)}
      ${box(122, "relay neurone", "#f6e3a1")}${down(158)}
      ${box(180, "motor neurone", "#cfe0f2")}${down(216)}
      ${box(238, "effector", "#e6e8ea")}
      `, 320, 280),
    "The relay neurone is in the central nervous system. The impulse does not pass through the conscious part of the brain, so the response is rapid.");
}
export function synapseGap() {
  return picture("A synapse",
    diagram("The end of one neurone on the left and the start of the next neurone on the right, with a small gap between them. Dots in the gap show a chemical moving from the first neurone to the second.", `
      <path d="M6 70H112C132 70 132 130 112 130H6Z" fill="#cfe0f2" stroke="#000" stroke-width="2"/>
      <path d="M314 70H208C188 70 188 130 208 130H314Z" fill="#cfe0f2" stroke="#000" stroke-width="2"/>
      ${[[140, 84], [152, 100], [142, 116], [164, 88], [170, 110], [180, 98]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="#b4540a" stroke="#000" stroke-width="1"/>`).join("")}
      ${large(60, 106, "neurone")}${large(260, 106, "neurone")}
      ${flow(30, 96, 50)}${flow(226, 292, 50)}
      ${large(64, 34, "impulse")}${large(258, 34, "new impulse")}
      ${large(160, 160, "chemical")}${large(160, 182, "diffuses across")}
      `, 320, 192),
    "The electrical impulse does not cross the gap. A chemical diffuses across and starts a new electrical impulse in the next neurone.");
}
export function glucoseAfterMeal() {
  return picture("Blood glucose after a meal",
    diagram("A graph of blood glucose concentration against time in hours after a meal. The line for person A rises a little and returns to the starting level by 2 hours. The line for person B rises much higher and is still high at 4 hours.", `
      <path d="M54 18V186H312" fill="none" stroke="#000" stroke-width="2"/>
      ${[0, 1, 2, 3, 4].map(t => `<path d="M${54 + t * 60} 186V192" stroke="#000" stroke-width="2"/>${large(54 + t * 60, 212, t)}`).join("")}
      <path d="M54 150C84 150 90 112 114 112C140 112 150 150 174 150H294" fill="none" stroke="#1f6fb4" stroke-width="3.6"/>
      <path d="M54 136C90 136 100 44 144 44C190 44 230 70 294 84" fill="none" stroke="#b4540a" stroke-width="3.6" stroke-dasharray="10 5"/>
      ${large(250, 142, "person A")}${large(62, 38, "person B", "start")}
      ${large(6, 12, "Blood glucose concentration", "start")}${large(183, 238, "Time after a meal (hours)")}
      `, 320, 246),
    "Person A makes insulin, and the cells respond to it, so the blood glucose concentration returns to normal. Person B has diabetes. The line for person B is dashed.");
}
export function menstrualHormoneRoles() {
  const row = (y, h, job, fill) => `<rect x="6" y="${y}" width="136" height="46" fill="${fill}" stroke="#000" stroke-width="2"/><rect x="142" y="${y}" width="192" height="46" fill="#fff" stroke="#000" stroke-width="2"/>${large(74, y + 30, h)}${large(238, y + 30, job)}`;
  return picture("Hormones in the menstrual cycle",
    diagram("A table with three rows. FSH: an egg matures. LH: the egg is released. Oestrogen and progesterone: maintain the uterus lining.", `
      ${row(6, "FSH", "an egg matures", "#cfe0f2")}
      ${row(52, "LH", "the egg is released", "#f6e3a1")}
      <rect x="6" y="98" width="136" height="60" fill="#e3d2ee" stroke="#000" stroke-width="2"/><rect x="142" y="98" width="192" height="60" fill="#fff" stroke="#000" stroke-width="2"/>
      ${large(74, 122, "oestrogen,")}${large(74, 146, "progesterone")}${large(238, 122, "maintain the")}${large(238, 146, "uterus lining")}
      `, 340, 166),
    "FSH and LH come from the pituitary gland. Oestrogen and progesterone come from the ovaries.");
}
export function punnettHeterozygous() {
  const cell = (x, y, value, word, fill) => `<rect x="${x}" y="${y}" width="96" height="62" fill="${fill}" stroke="#000" stroke-width="1.6"/>${large(x + 48, y + 27, value)}${large(x + 48, y + 50, word)}`;
  return picture("A cross between two heterozygous mice",
    diagram("A Punnett square for the cross Bb with Bb. The alleles B and b from one parent are along the top. The alleles B and b from the other parent are down the side. The four boxes are BB, black; Bb, black; Bb, black; and bb, white.", `
      ${large(202, 20, "Parent 1: Bb")}${large(154, 46, "B")}${large(250, 46, "b")}
      ${large(4, 122, "Parent 2:", "start")}${large(4, 144, "Bb", "start")}${large(92, 92, "B")}${large(92, 154, "b")}
      ${cell(106, 56, "BB", "black", "#d9dde1")}${cell(202, 56, "Bb", "black", "#d9dde1")}
      ${cell(106, 118, "Bb", "black", "#d9dde1")}${cell(202, 118, "bb", "white", "#fff")}
      `, 320, 188),
    "Three of the four boxes have at least one B allele, so the expected ratio is 3 black : 1 white. The probability of white fur is 1 in 4, which is 25%.");
}
export function selectionSteps() {
  const box = (y, a, b) => `<rect x="20" y="${y}" width="280" height="54" rx="6" fill="#e7f1ee" stroke="#000" stroke-width="2"/>${large(160, y + 23, a)}${large(160, y + 45, b)}`;
  const down = y => `<path d="M160 ${y}V${y + 10}" stroke="#000" stroke-width="3"/><path d="M160 ${y + 18}L153 ${y + 7}H167Z" fill="#000"/>`;
  return picture("The steps of natural selection",
    diagram("A flow chart of four steps from top to bottom. One: individuals in a population show variation. Two: those best suited to the environment survive and breed. Three: they pass on their alleles to their offspring. Four: over many generations, the characteristic becomes more common.", `
      ${box(4, "Individuals in a", "population show variation")}${down(60)}
      ${box(80, "Those best suited to the", "environment survive and breed")}${down(136)}
      ${box(156, "They pass on their alleles", "to their offspring")}${down(212)}
      ${box(232, "Over many generations, the", "characteristic is more common")}
      `, 320, 292),
    "Use these four steps, in this order, for any question on natural selection. Name the characteristic and the environment in the question.");
}

// Lessons whose only picture is a drawn figure. A figure that sits beside a photograph is listed in gcse-learn-photos.js.
// ---- Structures for the bonding lessons. Each carbon atom in the middle of a drawing has its full number of bonds.
const carbon = ([x, y], fill = "#6b747c", r = 7) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="#2b3238" stroke-width="1.3"/>`;
const bond = ([a, b], [c, d], width = 2.6) => `<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}" stroke="#2b3238" stroke-width="${width}"/>`;

export function diamondStructure() {
  // Atom places come from the real diamond lattice, seen from an angle at which no two atoms overlap. Each bond gives the places of two atoms in the list.
  const atoms = [[125.0, 172.7], [140.0, 193.3], [59.0, 186.2], [157.0, 164.9], [157.0, 113.7], [76.0, 157.8], [76.0, 106.6], [142.0, 144.4], [142.0, 93.2], [174.0, 85.3], [174.0, 34.1], [93.0, 78.2], [93.0, 27.0], [91.0, 178.3], [91.0, 127.1], [172.0, 185.4], [172.0, 134.2], [189.0, 105.8], [189.0, 54.6], [123.0, 119.2], [123.0, 68.0], [10.0, 171.2], [10.0, 120.0], [27.0, 91.6], [27.0, 40.4], [42.0, 112.1], [42.0, 60.9], [108.0, 98.7], [108.0, 47.5], [125.0, 19.1], [140.0, 39.7], [59.0, 32.5], [206.0, 26.2], [44.0, 12.0], [74.0, 53.1]], middle = 27;
  const bonds = [[3, 0], [3, 1], [4, 3], [5, 0], [5, 2], [6, 5], [7, 0], [8, 7], [9, 4], [9, 8], [10, 9], [11, 6], [11, 8], [12, 11], [13, 1], [13, 2], [14, 13], [15, 1], [16, 15], [17, 4], [17, 16], [18, 17], [19, 14], [19, 16], [20, 19], [21, 2], [22, 21], [23, 6], [23, 22], [24, 23], [25, 14], [25, 22], [26, 25], [27, 4], [27, 6], [27, 14], [28, 27], [29, 10], [29, 12], [29, 28], [30, 18], [30, 20], [30, 28], [31, 24], [31, 26], [31, 28], [32, 10], [32, 18], [33, 12], [33, 24], [34, 20], [34, 26]];
  const own = pair => pair.includes(middle);
  return picture("The structure of diamond",
    diagram("Part of the structure of diamond. Carbon atoms, drawn as balls, are joined by lines that are covalent bonds, in a network that goes in all directions. One carbon atom is orange, and its four covalent bonds are orange.", `
      ${bonds.filter(pair => !own(pair)).map(([m, n]) => bond(atoms[m], atoms[n], 1.5)).join("")}
      ${bonds.filter(own).map(([m, n]) => bond(atoms[m], atoms[n], 5).replace("#2b3238", "#b4540a")).join("")}
      ${atoms.map((atom, i) => i === middle ? "" : carbon(atom, "#6b747c", 5)).join("")}${carbon(atoms[middle], "#f0a35c", 7.5)}
      ${lead(218, 41, 198.5, 40)}${lab(222, 40, "covalent", "start")}${lab(222, 59, "bond", "start")}
      ${lead(218, 106, 192, 106)}${lab(222, 105, "carbon", "start")}${lab(222, 124, "atom", "start")}
      `, 326, 214),
    "The orange carbon atom has four covalent bonds. So does every other carbon atom inside a diamond. This is a small part of the structure, which goes on in all directions.");
}

export function graphiteLayers() {
  // Three flat layers of hexagons, seen at an angle.
  const side = 21, layer = top => {
    const spots = new Map(), bonds = new Set();
    for (let column = 0; column < 4; column++) for (let row = 0; row < 2; row++) {
      const cx = column * side * 1.732 + (row % 2) * side * .866, cy = row * side * 1.5;
      const ring = [0, 1, 2, 3, 4, 5].map(i => { const t = Math.PI / 6 + i * Math.PI / 3, x = cx + side * Math.cos(t), y = cy + side * Math.sin(t); const key = Math.round(x) + "," + Math.round(y); spots.set(key, [36 + x + (side * 1.5 - y) * .55, top + y * .5]); return key; });
      ring.forEach((key, i) => bonds.add([key, ring[(i + 1) % 6]].sort().join("|")));
    }
    return [...bonds].map(pair => { const [m, n] = pair.split("|"); return bond(spots.get(m), spots.get(n), 2); }).join("") + [...spots.values()].map(point => carbon(point, "#6b747c", 5)).join("");
  };
  // Drawn first, so each line joins matching atoms and passes behind the layer below.
  const forces = [42.6, 79, 115.4, 151.8].flatMap(x => [50, 124].map(y => `<path d="M${x} ${y}V${y + 74}" stroke="#7a2f8f" stroke-width="1.8" stroke-dasharray="4 4"/>`)).join("");
  return picture("The structure of graphite",
    diagram("Part of the structure of graphite. Three flat layers lie one above another. In each layer, carbon atoms are joined by covalent bonds into hexagons. Dashed lines between the layers show weak forces.", `
      ${forces}${layer(24)}${layer(98)}${layer(172)}
      ${lead(214, 34, 191, 34)}${lab(218, 40, "layer", "start")}
      ${lead(214, 74, 153, 74)}${lab(218, 76, "weak", "start")}${lab(218, 95, "forces", "start")}
      ${lead(214, 126, 183, 114)}${lab(218, 134, "covalent", "start")}${lab(218, 153, "bond", "start")}
      `, 326, 216),
    "Each carbon atom inside a layer has three covalent bonds. The forces between the layers are weak, so the layers can slide. The delocalised electrons are not shown.");
}

const metalIon = (x, y, r = 17, fill = "#dce3ea", edge = "#59636f") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="1.8"/>`;
export function metalStructure() {
  const electrons = [[58, 19], [108, 61], [156, 23], [61, 57], [198, 57], [14, 59], [105, 102], [56, 105], [154, 60], [159, 104], [13, 102], [199, 19], [84, 149], [58, 143], [131, 148], [199, 142]];
  return picture("The structure of a metal",
    diagram("Three layers of positive ions in a regular pattern. Small negative electrons are spread through the spaces between all of the ions.", `
      <rect x="4" y="6" width="204" height="150" rx="6" fill="#f6f8fa" stroke="#b9c2ca" stroke-width="1.4"/>
      ${[0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => { const x = 34 + c * 48, y = 36 + r * 45; return metalIon(x, y, 15) + large(x, y + 6, "+"); })).join("")}
      ${electrons.map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="5.5" fill="#bcd4f0" stroke="#2f5f96" stroke-width="1.3"/><path d="M-2.8 0H2.8" stroke="#000" stroke-width="1.4"/></g>`).join("")}
      ${lead(220, 36, 189, 36)}${lab(224, 34, "positive", "start")}${lab(224, 53, "ion", "start")}
      ${lead(220, 104, 159, 104)}${lab(224, 104, "delocalised", "start")}${lab(224, 123, "electron", "start")}
      `, 336, 164),
    "The electrons move freely through the whole structure. The positive ions are attracted to them. This attraction is the metallic bond.");
}

export function alloyLayers() {
  const pure = [0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => metalIon(26 + c * 32 + (r % 2) * 16 - 4, 58 + r * 28, 15.5))).join("");
  const mixed = [[188, 58, 15], [220, 55, 15], [255, 60, 21, 1], [292, 56, 15], [200, 87, 15], [230, 88, 15], [272, 94, 15], [303, 88, 15], [186, 118, 15], [219, 121, 19, 1], [254, 117, 15], [286, 122, 15]].map(([x, y, r, other]) => other ? metalIon(x, y, r, "#f3c48e", "#8c5a1e") : metalIon(x, y, r)).join("");
  return picture("A pure metal and an alloy",
    diagram("Two panels. Pure metal: atoms all the same size in straight, regular layers. Alloy: larger orange atoms of another element are mixed in, and the layers are uneven.", `
      ${large(80, 24, "Pure metal")}${large(244, 24, "Alloy")}${pure}${mixed}
      `, 326, 146),
    "In the pure metal, the layers can slide over each other. In the alloy, atoms of a different size disturb the layers, so they cannot slide as easily. This makes the alloy harder.");
}

export function sodiumChlorideDotCross() {
  const DOT = "#b4540a", CROSS = "#2f5f96";
  const dot = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${DOT}"/>`;
  const cross = (x, y) => `<path d="M${(x - 5).toFixed(1)} ${(y - 5).toFixed(1)}l10 10m0 -10l-10 10" stroke="${CROSS}" stroke-width="2.6"/>`;
  // Four pairs of places round an outer shell: top, right, bottom, left.
  const places = (x, y, r) => [-90, 0, 90, 180].flatMap(t => [-11, 11].map(d => { const a = (t + d * 38 / r) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }));
  const shell = (x, y, r, name) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000" stroke-width="1.8"/>${large(x, y + 7, name)}`;
  const bracket = (x, y, r, charge) => { const a = r + 13; return `<path d="M${x - a + 8} ${y - a}H${x - a}V${y + a}H${x - a + 8}M${x + a - 8} ${y - a}H${x + a}V${y + a}H${x + a - 8}" fill="none" stroke="#000" stroke-width="2"/>${large(x + a + 5, y - a + 12, charge, "start")}`; };
  const cl = places(232, 74, 40), ion = places(228, 220, 40);
  return picture("Sodium chloride, NaCl",
    diagram("Dot and cross diagrams showing outer shells only. Top: a sodium atom with one dot in its outer shell and a chlorine atom with seven crosses. An arrow shows the dot moving from sodium to chlorine. Bottom: a sodium ion in square brackets with a plus charge, with no electrons in its outer shell, and a chloride ion in square brackets with a minus charge, with seven crosses and one dot.", `
      ${shell(74, 74, 40, "Na")}${dot(114, 74)}${shell(232, 74, 40, "Cl")}${cl.slice(0, 7).map(p => cross(...p)).join("")}
      <path d="M121 70Q150 52 181 63" fill="none" stroke="#000" stroke-width="1.8"/><path d="M190 67L178 67L183 57Z" fill="#000"/>
      <path d="M150 128V146" stroke="#000" stroke-width="2.4"/><path d="M150 157L143 144H157Z" fill="#000"/>
      ${shell(74, 220, 40, "Na")}${bracket(74, 220, 40, "+")}
      ${shell(228, 220, 40, "Cl")}${ion.slice(0, 7).map(p => cross(...p)).join("")}${dot(...ion[7])}${bracket(228, 220, 40, "−")}
      `, 320, 282),
    "Only the outer shells are shown. Dots are electrons from sodium and crosses are electrons from chlorine. The sodium ion has lost its only outer electron, so this shell is now empty. The shell underneath, which is not drawn, is full.");
}

export function groupOneShells() {
  const element = (x, name, shells) => shells.map((count, i) => {
    const r = 17 + i * 13, last = i === shells.length - 1;
    return `<circle cx="${x}" cy="72" r="${r}" fill="none" stroke="#8a949e" stroke-width="1.2"/>` + Array.from({length: count}, (_, n) => {
      const t = -Math.PI / 2 + n * 2 * Math.PI / count;
      return `<circle cx="${(x + r * Math.cos(t)).toFixed(1)}" cy="${(72 + r * Math.sin(t)).toFixed(1)}" r="${last ? 5 : 2.8}" fill="${last ? "#f0a35c" : "#2f5f96"}" stroke="${last ? "#8c4a10" : "#2f5f96"}" stroke-width="1.2"/>`;
    }).join("");
  }).join("") + `<circle cx="${x}" cy="72" r="7" fill="#9a86b8" stroke="${violet}" stroke-width="1.4"/>` + lab(x, 154, name) + lab(x, 176, shells.join(","));
  return picture("The outer electron in Group 1",
    diagram("Three atoms side by side, each larger than the last. Lithium, 2,1, has two shells. Sodium, 2,8,1, has three shells. Potassium, 2,8,8,1, has four shells. Each has one orange electron in its outer shell, and it is further from the nucleus in each larger atom.", `
      ${element(41, "Lithium", [2, 1])}${element(136, "Sodium", [2, 8, 1])}${element(258, "Potassium", [2, 8, 8, 1])}
      `, 326, 186),
    "The orange electron is the outer electron. From lithium to potassium, it is further from the nucleus, so it is lost more easily.");
}

export function measureCellImage() {
  // The drawing uses 7 units for each millimetre on the ruler, to match the worked example: 30 mm at x 600.
  const X = mm => 24 + mm * 7;
  const ticks = Array.from({length: 41}, (_, i) => `<path d="M${X(i)} 136V${136 + (i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 7)}" stroke="#000" stroke-width="${i % 10 ? .8 : 1.4}"/>`).join("");
  return picture("Measuring the image of a cell",
    diagram("An image of a cell above a ruler marked in millimetres. The left edge of the cell is at 0 and the right edge is at 30, so the image is 30 millimetres long. The magnification is times 600.", `
      ${lab(160, 20, "Magnification × 600")}
      <path d="M${X(0)} 76C${X(1)} 44 ${X(9)} 38 ${X(16)} 42S${X(29.5)} 48 ${X(30)} 78S${X(22)} 116 ${X(14)} 114S${X(0)} 106 ${X(0)} 76Z" fill="#fdf1ea" stroke="${WALL}" stroke-width="2.6"/><circle cx="${X(14)}" cy="78" r="15" fill="#c9b6de" stroke="${violet}" stroke-width="2"/>
      <path d="M${X(0)} 78V136M${X(30)} 80V136" stroke="#000" stroke-width="1.3" stroke-dasharray="4 4"/>
      <rect x="12" y="136" width="306" height="46" rx="3" fill="#f7e7b4" stroke="#8c6410" stroke-width="1.6"/>${ticks}
      ${[0, 10, 20, 30].map(mm => lab(X(mm), 171, mm)).join("")}${lab(X(39), 171, "mm")}
      `, 330, 190),
    "The image is 30 mm long, which is 30 000 µm. Divide by the magnification, 600, to find the real length: 50 µm. The ruler here is a drawing, so its marks are not real millimetres on your screen.");
}

export function plantCellLabelled() {
  const chloroplast = (x, y, t) => `<g transform="translate(${x} ${y}) rotate(${t})"><ellipse rx="11" ry="6" fill="#7dbb74" stroke="#2f6f3a" stroke-width="1.4"/><path d="M-6 -1.5H6M-6 1.5H6" stroke="#2f6f3a" stroke-width="1"/></g>`;
  const rows = [["cell wall", 146, 24, 22], ["cell membrane", 138, 50, 52], ["chloroplast", 124, 84, 82], ["cytoplasm", 130, 112, 112], ["permanent vacuole", 92, 140, 142], ["nucleus", 122, 176, 172], ["mitochondrion", 120, 210, 202], ["ribosomes", 101, 232, 232]];
  return picture("A plant cell",
    diagram("A tall plant cell with eight labels. The cell wall is a thick outer band and the cell membrane is a thin line just inside it. A large permanent vacuole fills the middle. The nucleus, chloroplasts, a mitochondrion and ribosomes are in the cytoplasm around the vacuole.", `
      <rect x="8" y="8" width="142" height="240" rx="10" fill="#efe6c8" stroke="#8a7a4a" stroke-width="1.6"/>
      <rect x="17" y="17" width="124" height="222" rx="7" fill="#e3f0dc" stroke="#5f8f55" stroke-width="1.8"/>
      <path d="M50 44Q80 36 104 50Q112 74 106 104Q110 134 96 152Q88 176 92 200Q74 216 54 206Q42 170 46 128Q40 76 50 44Z" fill="#fff" stroke="#8ab0cc" stroke-width="1.6"/>
      <circle cx="116" cy="176" r="17" fill="#c9b6de" stroke="${violet}" stroke-width="2"/>
      ${[[34, 40, 60], [78, 28, 0], [122, 84, 90], [30, 92, 90], [32, 150, 90], [122, 130, 90], [36, 206, 60], [122, 40, 40]].map(p => chloroplast(...p)).join("")}
      ${mito(112, 212, -20)}${mito(62, 226, 0)}
      ${dots([[100, 230], [106, 234], [96, 226], [30, 70], [34, 120], [30, 178], [130, 62], [56, 30], [100, 28], [84, 230]])}
      ${rows.map(([name, x, y, ty]) => lead(x, y, 164, ty) + lab(168, ty + 6, name, "start")).join("")}
      `, 344, 256),
    "The cell wall, the permanent vacuole and the chloroplasts are not found in animal cells. The mitochondria and ribosomes are drawn larger than they really are.");
}

// An animal cell with DNA drawn in the nucleus, for the lesson step on genes and proteins.
export function cellDnaRibosomes() {
  return picture("Inside an animal cell",
    diagram("A simplified animal cell has a nucleus containing DNA and ribosomes shown as small dots in the cytoplasm. Ribosomes build proteins.", `
      <ellipse cx="98" cy="92" rx="88" ry="78" fill="#fdf1ea" stroke="${WALL}" stroke-width="3"/>
      <circle cx="86" cy="88" r="36" fill="#dccfea" stroke="${violet}" stroke-width="2"/>
      <path d="M64 84q7 -16 14 0t14 0t14 0M68 102q6 -12 12 0t12 0t12 0" fill="none" stroke="#5b3a86" stroke-width="2.6" stroke-linecap="round"/>
      ${dots([[138, 42], [40, 40], [32, 110], [58, 148], [120, 34], [84, 32], [30, 74], [154, 104], [148, 136], [141, 140], [152, 141], [102, 150]]).replaceAll('r="1.7"', 'r="2.6"')}
      ${lead(206, 40, 118, 72)}${lab(210, 46, "Nucleus", "start")}${lead(206, 90, 106, 86)}${lab(210, 96, "DNA", "start")}${lead(206, 142, 155, 141)}${lab(210, 148, "Ribosomes", "start")}
      `, 326, 178),
    "DNA is in the nucleus. Ribosomes, shown as dots, are in the cytoplasm, and they make proteins. They are drawn larger than they really are.");
}

// The heart in section, seen from the front, so its right side is on the left. Blue marks deoxygenated blood.
const HEARTWALL = "#8f4a3c", MUSCLE = "#eabdb0", DEOXY = "#a9c0e6", OXY = "#e8918a";
const vessel = (d, wall, inner) => `<path d="${d}" fill="none" stroke="${HEARTWALL}" stroke-width="${inner + 2 * wall + 3}"/><path d="${d}" fill="none" stroke="${MUSCLE}" stroke-width="${inner + 2 * wall}"/>`;
const lumen = (d, blood, inner) => `<path d="${d}" fill="none" stroke="${blood}" stroke-width="${inner}"/>`;
export function heartSection() {
  const cava = "M101 34V146", lungVein = "M222 150H200", lungArtery = "M133 204V150C133 112 156 90 222 90";
  const aorta = "M171 206C167 180 160 160 159 140C156 110 150 100 154 82C160 46 196 40 222 40", aortaRoot = "M171 206C167 180 160 160 158.6 140L157.6 127";
  // Each side is outlined as one shape, so blood spaces that join have no line drawn across them.
  const side = (shapes, tubes, blood) => shapes.map(d => `<path d="${d}" fill="${HEARTWALL}" stroke="${HEARTWALL}" stroke-width="3.2"/>`).join("") + tubes.map(([d, w]) => lumen(d, HEARTWALL, w + 3.2)).join("") +
    shapes.map(d => `<path d="${d}" fill="${blood}"/>`).join("") + tubes.map(([d, w]) => lumen(d, blood, w)).join("");
  const flap = (x1, y1, x2, y2, bend) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2 - 2} ${x2} ${y2}" fill="none" stroke="#5e2c22" stroke-width="3" stroke-linecap="round"/>`;
  return picture("The heart in section",
    diagram("The heart cut open, seen from the front, so the right side of the heart is on the left of the picture. The vena cava leads into the right atrium. A valve opens from the right atrium into the right ventricle, and the pulmonary artery leaves the right ventricle. On the other side, the pulmonary vein leads into the left atrium. A valve opens into the left ventricle, and the aorta leaves the left ventricle. The wall of the left ventricle is much thicker than the wall of the right ventricle.", `
      ${vessel(aorta, 4, 13)}${lumen(aorta, OXY, 13)}${vessel(cava, 2, 15)}${vessel(lungVein, 2, 14)}${vessel(lungArtery, 4, 13)}
      <path d="M80 140C74 170 74 214 84 244C98 280 140 312 172 318C200 310 222 262 223 214C224 180 222 150 212 134C202 122 186 120 170 130C160 136 146 136 126 134C116 122 92 120 80 140Z" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="2.2"/>
      ${side(["M182 142Q194 130 208 142Q213 158 207 176L203 199H186L182 176Q177 158 182 142Z", "M162 200Q172 192 184 190Q194 194 203 188C204 212 197 244 186 264C176 248 166 226 162 200Z"], [[aortaRoot, 13], [lungVein, 14]], OXY)}
      ${side(["M86 142Q98 130 116 142Q121 160 115 178L112 199H91L87 178Q82 160 86 142Z", "M90 188C100 194 108 194 114 190Q126 188 140 198C144 226 147 254 152 282C126 270 96 248 88 218C85 206 86 194 90 188Z"], [[cava, 15], [lungArtery, 13]], DEOXY)}
      ${flap(91, 187, 98, 204, -3)}${flap(113, 187, 106, 204, 3)}${flap(185, 187, 191, 204, -3)}${flap(204, 187, 198, 204, 3)}
      ${lab(4, 50, "vena", "start")}${lab(4, 70, "cava", "start")}${lead(46, 56, 99, 56)}
      ${lab(4, 136, "right", "start")}${lab(4, 156, "atrium", "start")}${lead(62, 150, 100, 150)}
      ${lab(4, 200, "valve", "start")}${lead(52, 194, 95, 194)}
      ${lab(4, 236, "right", "start")}${lab(4, 256, "ventricle", "start")}${lead(52, 230, 114, 230)}
      ${lab(236, 46, "aorta", "start")}${lead(232, 40, 212, 40)}
      ${lab(236, 88, "pulmonary", "start")}${lab(236, 108, "artery", "start")}${lead(232, 90, 212, 90)}
      ${lab(236, 142, "pulmonary", "start")}${lab(236, 162, "vein", "start")}${lead(232, 148, 214, 148)}
      ${lab(236, 188, "left atrium", "start")}${lead(232, 182, 199, 170)}
      ${lab(236, 216, "valve", "start")}${lead(232, 210, 200.5, 197)}
      ${lab(236, 248, "left", "start")}${lab(236, 268, "ventricle", "start")}${lead(232, 243, 188, 234)}
      `, 320, 322),
    "The right side of the heart is on the left of the picture, as if the person is facing you. Blue shows deoxygenated blood and red shows oxygenated blood. Real blood is never blue: deoxygenated blood is dark red. Compare the thickness of the walls of the two ventricles.");
}

// The double circulation as two loops. Each side is one unbroken tube, so the route can be followed with a finger.
export function doubleCirculation() {
  const id = "gcse-double-circulation";
  const head = (x, y, up) => `<path d="M${x} ${y}L${x - 8} ${y + (up ? 14 : -14)}H${x + 8}Z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/>`;
  const loop = (d, paint) => `<path d="${d}" fill="none" stroke="#59636f" stroke-width="23"/><path d="${d}" fill="none" stroke="${paint}" stroke-width="20"/>`;
  return picture("Two circuits",
    diagram("Blood flows in two loops that meet at the heart. In the top loop, the pulmonary artery carries deoxygenated blood from the right side of the heart up to the lungs, and the pulmonary vein carries oxygenated blood back to the left side. In the bottom loop, the aorta carries oxygenated blood from the left side of the heart to the body, and the vena cava carries deoxygenated blood back to the right side.", `
      <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="118" y1="0" x2="202" y2="0"><stop offset="0" stop-color="${DEOXY}"/><stop offset="1" stop-color="${OXY}"/></linearGradient></defs>
      ${loop("M118 176V62Q118 44 136 44H184Q202 44 202 62V176", `url(#${id})`)}
      ${loop("M118 200V314Q118 332 136 332H184Q202 332 202 314V200", `url(#${id})`)}
      <path d="M160 150H100Q84 150 84 170V206Q84 228 104 228H160Z" fill="${DEOXY}"/><path d="M160 150H220Q236 150 236 170V206Q236 228 216 228H160Z" fill="${OXY}"/>
      <path d="M100 150H220Q236 150 236 170V206Q236 228 216 228H104Q84 228 84 206V170Q84 150 100 150ZM160 150V228" fill="none" stroke="${HEARTWALL}" stroke-width="4"/>
      ${head(118, 92, true)}${head(202, 116, false)}${head(118, 262, true)}${head(202, 286, false)}
      ${large(160, 22, "lungs")}${large(160, 368, "body")}
      ${lab(122, 184, "right")}${lab(122, 204, "side")}${lab(198, 184, "left")}${lab(198, 204, "side")}
      ${lab(4, 96, "pulmonary", "start")}${lab(4, 116, "artery", "start")}${lab(222, 96, "pulmonary", "start")}${lab(222, 116, "vein", "start")}
      ${lab(4, 266, "vena", "start")}${lab(4, 286, "cava", "start")}${lab(222, 276, "aorta", "start")}
      `, 320, 378),
    "Follow the arrows. Blood passes through the heart twice on each complete journey: once on the right side and once on the left side. Blue shows deoxygenated blood and red shows oxygenated blood.");
}

// Cross-sections of the three vessels, and a vein cut lengthways to show a valve.
export function bloodVesselSections() {
  const cells = [0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180, x = 74 + 23 * Math.cos(t), y = 256 + 23 * Math.sin(t); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="2.4" transform="rotate(${a + 90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${violet}"/>`; }).join("");
  const joins = [30, 90, 150, 210, 270, 330].map(a => { const t = a * Math.PI / 180; return `<path d="M${(74 + 19.5 * Math.cos(t)).toFixed(1)} ${(256 + 19.5 * Math.sin(t)).toFixed(1)}L${(74 + 26.5 * Math.cos(t)).toFixed(1)} ${(256 + 26.5 * Math.sin(t)).toFixed(1)}" stroke="${HEARTWALL}" stroke-width="1.4"/>`; }).join("");
  return picture("Three types of blood vessel",
    diagram("Cross-sections of blood vessels. The artery has a thick wall and a narrow lumen. The vein has a thin wall and a large lumen. The capillary has a wall that is one cell thick. A fourth drawing shows a vein cut lengthways, with a valve made of two flaps.", `
      ${large(74, 22, "artery")}${large(238, 22, "vein")}
      <circle cx="74" cy="84" r="48" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="2"/><circle cx="74" cy="84" r="20" fill="${OXY}" stroke="${HEARTWALL}" stroke-width="1.6"/>
      <ellipse cx="238" cy="84" rx="50" ry="46" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="2"/><ellipse cx="238" cy="84" rx="39" ry="35" fill="${DEOXY}" stroke="${HEARTWALL}" stroke-width="1.6"/>
      ${lab(20, 164, "wall")}${lead(24, 148, 45, 104)}${lab(104, 164, "lumen")}${lead(100, 148, 80, 94)}
      ${lab(188, 164, "wall")}${lead(192, 148, 209, 116.5)}${lab(270, 164, "lumen")}${lead(266, 148, 248, 96)}
      ${large(74, 212, "capillary")}${large(238, 212, "valve in a vein")}
      <circle cx="74" cy="256" r="26.5" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="1.6"/><circle cx="74" cy="256" r="19.5" fill="#f2b8b2" stroke="${HEARTWALL}" stroke-width="1.4"/>${joins}${cells}
      ${lab(74, 326, "wall one")}${lab(74, 346, "cell thick")}${lead(74, 310, 74, 279)}
      <path d="M166 228H310V292H166Z" fill="${DEOXY}"/><path d="M166 228H310M166 292H310" stroke="${HEARTWALL}" stroke-width="9"/><path d="M166 228H310M166 292H310" stroke="${MUSCLE}" stroke-width="6"/>
      <path d="M208 232Q222 246 252 247M208 288Q222 274 252 273" fill="none" stroke="#5e2c22" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M176 260H284" stroke="#000" stroke-width="2.4"/><path d="M298 260L284 253V267Z" fill="#000"/>
      ${lab(238, 326, "valve")}${lead(238, 310, 232, 276)}
      `, 320, 356),
    "The lumen is the space that blood flows through. The arrow shows blood pushing the valve open. If blood starts to flow backwards, the two flaps close. The drawings are not to scale: a capillary is far too small to see without a microscope.");
}

// Fatty material inside the wall of a coronary artery. Art follows human-biology/artery-plaque-comparison.svg.
export function coronaryNarrowed() {
  return picture("A narrowed coronary artery",
    diagram("Two cross-sections of a coronary artery with the same outside width. The healthy artery has a round lumen. In the narrowed artery, fatty material inside the wall pushes the lining inwards, so the lumen is much smaller.", `
      ${large(80, 22, "healthy")}${large(240, 22, "narrowed")}
      <circle cx="80" cy="98" r="58" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="2.4"/><circle cx="80" cy="98" r="38" fill="${OXY}" stroke="${HEARTWALL}" stroke-width="1.8"/>
      <circle cx="240" cy="98" r="58" fill="${MUSCLE}" stroke="${HEARTWALL}" stroke-width="2.4"/>
      <g transform="translate(16.6 -34.4) scale(1.0545)"><path d="M203 85.3A37 37 0 1 1 203 158.7A6 6 0 0 1 198.4 148.8C207.4 138 214 131 214 122S207.4 106 198.4 95.2A6 6 0 0 1 203 85.3Z" fill="${OXY}" stroke="${HEARTWALL}" stroke-width="1.8"/><path d="M172.4 97.8A43 43 0 0 0 172.4 146.2Q176 152.5 183 151C196 148 207 138 207 122S196 96 183 93Q176 91.5 172.4 97.8Z" fill="#e6bf6e" stroke="#72502d" stroke-width="1.6"/></g>
      ${lab(34, 196, "wall")}${lead(38, 180, 49, 135)}${lab(112, 196, "lumen")}${lead(108, 180, 90, 112)}
      ${lab(206, 196, "fatty")}${lab(206, 216, "material")}${lead(206, 180, 211, 116)}
      `, 320, 226),
    "The fatty material builds up in the wall of the artery and narrows the lumen. Less blood can flow through, so the heart muscle beyond it gets less oxygen.");
}

// Equal masses and equal energy, but different temperature rises. Lines follow c = 900 and 4200 J/kg °C from 20 °C.
export function heatingWaterAluminium() {
  const X = kj => 62 + kj * 5.6, Y = t => 206 - (t - 20) * 3.5;
  const end = c => 20 + 40000 / c;
  const grid = [10, 20, 30, 40].map(k => `M${X(k)} 31V206`).join("") + [30, 40, 50, 60, 70].map(t => `M62 ${Y(t)}H286`).join("");
  return picture("Heating 1 kg of water and 1 kg of aluminium",
    diagram("A graph of temperature against energy supplied for 1 kilogram of aluminium and 1 kilogram of water. Both start at 20 degrees Celsius. After 40 kilojoules, the aluminium is at about 64 degrees Celsius and the water is at about 30 degrees Celsius.", `
      <path d="${grid}" stroke="#d5dee2" stroke-width="1" fill="none"/><path d="M62 31V206H290" stroke="#000" stroke-width="2" fill="none"/>
      ${[20, 30, 40, 50, 60, 70].map(t => lab(54, Y(t) + 6, t, "end")).join("")}${[0, 10, 20, 30, 40].map(k => lab(X(k), 226, k)).join("")}
      <path d="M${X(0)} ${Y(20)}L${X(40)} ${Y(end(900)).toFixed(1)}" stroke="#6b7785" stroke-width="3.6"/><path d="M${X(0)} ${Y(20)}L${X(40)} ${Y(end(4200)).toFixed(1)}" stroke="#2f6db0" stroke-width="3.6"/>
      ${lab(166, 92, "Aluminium", "end")}${lab(X(30), Y(27) - 14, "Water")}
      ${lab(6, 18, "Temperature (°C)", "start")}${lab(174, 252, "Energy supplied (kJ)")}
      `, 320, 262),
    "Both get the same energy. The aluminium warms up more, because it has a lower specific heat capacity: 900 J/kg °C, compared with 4200 J/kg °C for water. The lines assume that no energy is lost to the surroundings.");
}

// The practical as a labelled drawing. The meters measure the heater, so the circuit is kept clear of the block.
export function specificHeatApparatus() {
  return picture("Measuring specific heat capacity",
    diagram("A metal block wrapped in insulation. A thermometer is in one hole and an electric heater is in the other. The heater is connected to a power supply. An ammeter is in series with the heater and a voltmeter is in parallel with it.", `
      <rect x="66" y="196" width="188" height="128" rx="16" fill="#eadcc2" stroke="#8a7348" stroke-width="2"/>
      <rect x="92" y="196" width="136" height="102" fill="#cdd5dc" stroke="#59636f" stroke-width="2"/>
      <path d="M112 196V266Q112 272 118 272T124 266V196" fill="#eef7fb" stroke="#59636f" stroke-width="1.6"/><path d="M184 196V278H202V196" fill="#eef1f3" stroke="#59636f" stroke-width="1.6"/>
      <rect x="114.5" y="122" width="7" height="144" rx="3.5" fill="#fff" stroke="#59636f" stroke-width="1.5"/><path d="M118 262V206" stroke="#c0392b" stroke-width="2.6"/><circle cx="118" cy="264" r="4.2" fill="#c0392b"/>
      <rect x="187" y="172" width="12" height="104" rx="2" fill="#e39a5b" stroke="#8a4b18" stroke-width="1.6"/>
      <path d="M190 172V152H156V40H252V152H196V172M156 112H252" ${WIRE}/>
      <circle cx="156" cy="112" r="3.6" fill="#000"/><circle cx="252" cy="112" r="3.6" fill="#000"/>
      ${meterSym(204, 112, "V")}${meterSym(252, 74, "A")}
      <rect x="188" y="26" width="32" height="28" fill="#f3f7f6"/><circle cx="188" cy="40" r="4" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="220" cy="40" r="4" fill="#fff" stroke="#000" stroke-width="2"/>
      ${lab(204, 20, "power supply")}
      ${lab(4, 116, "thermometer", "start")}${lead(84, 122, 117, 140)}
      ${lab(318, 178, "heater", "end")}${lead(256, 180, 194, 184)}
      ${lab(4, 348, "insulation", "start")}${lead(58, 332, 80, 308)}
      ${lab(250, 348, "metal block")}${lead(232, 332, 212, 288)}
      `, 320, 358),
    "The ammeter (A) and the voltmeter (V) are used to work out the energy that the heater transfers: energy = potential difference × current × time. The insulation reduces the energy transferred to the surroundings.");
}

// The same two resistors, joined in two ways.
export function resistorsTwoWays() {
  return picture("The same two resistors in series and in parallel",
    diagram("Two circuits that use the same two resistors, 4 ohms and 6 ohms. In series, they are in one loop and the total resistance is 10 ohms. In parallel, each is on its own branch and the total resistance is less than 4 ohms.", `
      <path d="M160 6V236" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${large(80, 22, "Series")}${large(240, 22, "Parallel")}
      <path d="M14 58H146V150H14Z" ${WIRE}/>${cellSym(74, 58)}${resistorSym(47, 150, 40)}${resistorSym(113, 150, 40)}
      ${lab(47, 132, "4 Ω")}${lab(113, 132, "6 Ω")}
      <path d="M176 58H304V176H176Z" ${WIRE}/><path d="M176 118H304" ${WIRE}/>${cellSym(234, 58)}${resistorSym(240, 118, 40)}${resistorSym(240, 176, 40)}
      <circle cx="176" cy="118" r="3.6" fill="#000"/><circle cx="304" cy="118" r="3.6" fill="#000"/>
      ${lab(240, 101, "4 Ω")}${lab(240, 159, "6 Ω")}
      ${large(80, 210, "Total:")}${large(80, 232, "10 Ω")}${large(240, 210, "Total:")}${large(240, 232, "less than 4 Ω")}
      `, 320, 242),
    "In series, the current passes through both resistors, so add them: 4 + 6 = 10 Ω. In parallel, there are two paths, so the total is less than the smaller resistor.");
}

// Thermistor and LDR: the same shape of curve for two different causes.
export function thermistorLdrGraphs() {
  const panel = (x, name, cause) => `${large(x + 62, 22, name)}<path d="M${x} 62V176H${x + 128}" fill="none" stroke="#000" stroke-width="2"/><path d="M${x + 10} 70C${x + 22} 130 ${x + 60} 158 ${x + 122} 164" fill="none" stroke="#b4540a" stroke-width="3.4"/>${lab(x, 52, "Resistance", "start")}${lab(x + 64, 200, cause)}`;
  return picture("How a thermistor and an LDR behave",
    diagram("Two graphs with resistance on the vertical axis. For the thermistor, resistance falls in a curve as temperature increases. For the light-dependent resistor, LDR, resistance falls in a curve as light intensity increases.", `
      ${panel(16, "Thermistor", "Temperature")}${panel(178, "LDR", "Light intensity")}
      `, 320, 210),
    "Both curves go down. The resistance of a thermistor decreases as the temperature increases. The resistance of an LDR decreases as the light intensity increases.");
}

// Results for the wire practical. The points scatter a little, as real readings do.
export function wireLengthGraph() {
  const X = cm => 58 + cm * 2.3, Y = r => 206 - r * 29;
  const pts = [[20, 1.1], [40, 2.0], [60, 3.2], [80, 3.9], [100, 5.1]];
  const grid = [20, 40, 60, 80, 100].map(c => `M${X(c)} 32V206`).join("") + [1, 2, 3, 4, 5, 6].map(r => `M58 ${Y(r)}H288`).join("");
  return picture("Resistance of a wire at different lengths",
    diagram("A graph of resistance against length of wire, from 0 to 100 centimetres. Five points lie close to a straight line of best fit that starts at the origin and reaches 5 ohms at 100 centimetres.", `
      <path d="${grid}" stroke="#d5dee2" stroke-width="1" fill="none"/><path d="M58 32V206H292" stroke="#000" stroke-width="2" fill="none"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(r => lab(50, Y(r) + 6, r, "end")).join("")}${[0, 20, 40, 60, 80, 100].map(c => lab(X(c), 226, c)).join("")}
      <path d="M${X(0)} ${Y(0)}L${X(100)} ${Y(5)}" stroke="#2f5f96" stroke-width="3"/>
      ${pts.map(([c, r]) => `<path d="M${X(c) - 5} ${(Y(r) - 5).toFixed(1)}l10 10m0 -10l-10 10" stroke="#000" stroke-width="2"/>`).join("")}
      ${lab(6, 18, "Resistance (Ω)", "start")}${lab(173, 252, "Length (cm)")}
      `, 320, 262),
    "The line of best fit is straight and goes through the origin, so resistance is directly proportional to length. At 40 cm the line reads 2 Ω and at 80 cm it reads 4 Ω. The results are made up.");
}

// Oxygen moves from the metal to the carbon. Copper oxide is used because its equation has the fewest atoms.
export function oxygenToCarbon() {
  const atom = (x, y, s, fill, ink = "#000") => `<circle cx="${x}" cy="${y}" r="17" fill="${fill}" stroke="#4a3a34" stroke-width="1.8"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="600" text-anchor="middle" fill="${ink}">${s}</text>`;
  const Cu = (x, y) => atom(x, y, "Cu", "#e3a57e"), O = (x, y) => atom(x, y, "O", "#f3a79f"), C = (x, y) => atom(x, y, "C", "#5d666e", "#fff");
  return picture("Carbon takes the oxygen from copper oxide",
    diagram("Before the reaction there are two units of copper oxide, each with one copper and one oxygen, and one carbon atom. After the reaction there are two copper atoms on their own and one carbon dioxide molecule, in which both oxygen atoms are joined to the carbon.", `
      ${Cu(28, 30)}${O(61, 30)}${Cu(112, 30)}${O(145, 30)}${large(194, 37, "+")}${C(252, 30)}
      ${lab(86, 74, "Copper oxide")}${lab(252, 74, "carbon")}
      <path d="M160 92V122" stroke="#000" stroke-width="3"/><path d="M160 136L152 122H168Z" fill="#000"/>
      ${Cu(52, 166)}${Cu(102, 166)}${large(160, 173, "+")}${O(219, 166)}${C(252, 166)}${O(285, 166)}
      ${lab(77, 210, "Copper")}${lab(252, 210, "Carbon dioxide", "middle")}
      `, 320, 222),
    "2CuO + C → 2Cu + CO₂. Follow the two oxygens. The copper oxide loses oxygen, so it is reduced. The carbon gains oxygen, so it is oxidised.");
}

// Where a metal sits against carbon decides how it is extracted.
export function extractionByReactivity() {
  const names = ["Potassium", "Sodium", "Calcium", "Magnesium", "Aluminium", "Carbon", "Zinc", "Iron", "Copper", "Gold"];
  const row = (name, i) => { const y = 8 + i * 32, c = name === "Carbon"; return `<rect x="8" y="${y}" width="138" height="27" rx="4" fill="${c ? "#5d666e" : i < 5 ? "#dce8f5" : i < 9 ? "#f6dfae" : "#fff"}" stroke="#59636f" stroke-width="1.6"/><text x="77" y="${y + 19.5}" font-size="17" font-weight="600" text-anchor="middle" fill="${c ? "#fff" : "#000"}">${name}</text>`; };
  const group = (from, to) => `<path d="M154 ${10 + from * 32}H162V${33 + to * 32}H154" fill="none" stroke="#000" stroke-width="1.6"/>`;
  return picture("How each metal is extracted",
    diagram("The reactivity series from potassium at the top to gold at the bottom, with carbon between aluminium and zinc. Potassium, sodium, calcium, magnesium and aluminium are above carbon and are extracted by electrolysis. Zinc, iron and copper are below carbon and can be extracted by reduction with carbon. Gold is found as the metal itself.", `
      ${names.map(row).join("")}${group(0, 4)}${group(6, 8)}${group(9, 9)}
      ${lab(172, 92, "Electrolysis", "start")}${lab(172, 242, "Reduction", "start")}${lab(172, 262, "with carbon", "start")}${lab(172, 308, "Found as", "start")}${lab(172, 326, "the metal itself", "start")}
      `, 320, 336),
    "The most reactive metals are at the top. Find carbon first. Carbon can take the oxygen from a metal oxide only if the metal is below carbon.");
}

// White blood cells. The same soft lilac cell is used in each stage so that pupils can follow it.
const WBC = "#e6def2", WBCEDGE = "#7a63a8", WBCNUC = "#9a86b8", GERM = "#f3b48c", GERMEDGE = "#a8521c";
const germRod = (x, y, turn = 0) => `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" transform="translate(${x} ${y}) rotate(${turn})" fill="${GERM}" stroke="${GERMEDGE}" stroke-width="1.8"/>`;
export function phagocytosisStages() {
  const cell = (x, y, d) => `<g transform="translate(${x} ${y})"><path d="${d}" fill="${WBC}" stroke="${WBCEDGE}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-22 -8C-20 -20 -6 -22 -4 -12C-2 -4 -10 -2 -9 6C-8 16 -20 18 -23 9C-25 3 -23 -2 -22 -8Z" fill="${WBCNUC}" stroke="${violet}" stroke-width="1.6"/></g>`;
  const round = "M-34 4C-38 -20 -16 -36 6 -33C26 -31 36 -14 34 6C32 26 10 36 -10 33C-26 30 -32 20 -34 4Z";
  const arms = "M-34 4C-38 -20 -16 -36 8 -34C30 -33 46 -28 52 -17C48 -11 36 -14 26 -14C10 -13 10 11 24 12C36 13 48 9 52 15C46 29 24 37 -4 34C-26 31 -32 20 -34 4Z";
  const step = (x1, x2) => `<path d="M${x1} 88H${x2 - 9}" stroke="#000" stroke-width="2.2"/><path d="M${x2} 88L${x2 - 11} 82V94Z" fill="#000"/>`;
  return picture("Phagocytosis",
    diagram("Three stages from left to right. First, a white blood cell is next to a rod-shaped pathogen. Next, two arms of the white blood cell reach around the pathogen. Last, the pathogen is inside the white blood cell and has been broken into pieces.", `
      ${large(48, 24, "1")}${large(158, 24, "2")}${large(274, 24, "3")}
      ${cell(40, 88, round)}${germRod(84, 72, 70)}
      ${step(100, 119)}${cell(154, 88, arms)}${germRod(186, 87, 0)}
      ${step(212, 234)}${cell(276, 88, round)}<circle cx="290" cy="90" r="14.5" fill="#fbfaf5" stroke="${WBCEDGE}" stroke-width="1.6"/>
      <g fill="${GERM}" stroke="${GERMEDGE}" stroke-width="1.3"><path d="M282 85a4 4 0 0 1 7 -2l-1 5h-6Z"/><path d="M293 84l6 1a4 4 0 0 1 -1 6l-5 -1Z"/><path d="M285 94l6 0l1 6a4 4 0 0 1 -7 -1Z"/></g>
      ${lab(4, 162, "white blood cell", "start")}${lead(36, 146, 36, 112)}
      ${lab(186, 162, "pathogen")}${lead(186, 146, 186, 91)}
      `, 320, 174),
    "The white blood cell surrounds the pathogen, takes it in and digests it.");
}

// A Y-shaped antibody whose two tips are notched to fit a triangular antigen. The top of the tips is at y.
export const antibodyShape = (x, y, fill = "#8fb3dd", edge = "#2f5f96") => `<path transform="translate(${x} ${y})" d="M-31 0L-22 11L-13 0V13L0 28L13 13V0L22 11L31 0V20L7 46V82H-7V46L-31 20Z" fill="${fill}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"/>`;
// A rod-shaped pathogen with antigens on its surface. Its flat lower edge is at y.
export const pathogenWithAntigens = (x, y, shape = "triangle") => {
  const spot = (px, py, turn) => `<path transform="translate(${px} ${py}) rotate(${turn})" d="${shape === "triangle" ? "M-9 0L0 11L9 0Z" : "M-8 0A8 8 0 0 0 8 0Z"}" fill="${GERMEDGE}" stroke="${GERMEDGE}" stroke-width="1" stroke-linejoin="round"/>`;
  return [[-22, 0, 0], [22, 0, 0], [-22, -44, 180], [22, -44, 180], [-55, -22, 90], [55, -22, -90]].map(([a, b, t]) => spot(x + a, y + b, t)).join("") +
    `<rect x="${x - 55}" y="${y - 44}" width="110" height="44" rx="22" fill="${GERM}" stroke="${GERMEDGE}" stroke-width="2"/>`;
};
export function antibodySpecific() {
  return picture("An antibody fits only one type of antigen",
    diagram("The same antibody is shown twice. On the left, its two notched tips fit the triangular antigens on pathogen A. On the right, pathogen B has round antigens, and the antibody does not fit them.", `
      ${large(80, 20, "pathogen A")}${large(240, 20, "pathogen B")}
      <path d="M160 8V236" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${pathogenWithAntigens(80, 92)}${antibodyShape(80, 92.5)}
      ${pathogenWithAntigens(240, 92, "round")}${antibodyShape(240, 112)}
      ${lab(8, 150, "antigen", "start")}${lead(38, 134, 55, 99)}
      ${lab(4, 196, "antibody", "start")}${lead(42, 180, 78, 158)}
      ${large(80, 230, "fits")}${large(240, 230, "does not fit")}
      `, 320, 240),
    "The antibody binds to the antigens on pathogen A, so pathogen A can be destroyed. It has no effect on pathogen B. White blood cells must make a different antibody for pathogen B. The drawing is not to scale.");
}

export function profileEndothermic() {
  const arrow = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2}" stroke="${c}" stroke-width="3"/><path d="M${x} ${y1 < y2 ? y2 + 10 : y2 - 10}L${x - 7} ${y2}H${x + 7}Z" fill="${c}"/>`;
  return picture("Reaction profile of an endothermic reaction",
    diagram("A reaction profile. Energy is on the vertical axis. The reactants are on a level line at the left. A curve rises to a peak and falls a little to the products, which are on a higher level line at the right. An arrow from the reactants up to the peak is labelled activation energy. An arrow from the level of the reactants up to the products is labelled overall energy change.", `
      <path d="M36 12V226H312" fill="none" stroke="#000" stroke-width="2"/>
      <path d="M46 180H88C130 180 130 50 160 50C184 50 184 110 212 110H306" fill="none" stroke="#2f5f96" stroke-width="3.6"/>
      <path d="M88 180H300M70 50H160" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="5 4"/>
      ${arrow(70, 176, 64, "#b4540a")}${arrow(292, 176, 124, "#3f6b2a")}
      ${large(46, 204, "Reactants", "start")}${large(304, 98, "Products", "end")}
      ${large(44, 34, "Activation energy", "start")}
      <text x="280" y="142" font-size="19" font-weight="600" text-anchor="end" fill="#000">Overall</text><text x="280" y="164" font-size="19" font-weight="600" text-anchor="end" fill="#000">change</text>
      <text transform="translate(22 120) rotate(-90)" font-size="19" font-weight="600" text-anchor="middle" fill="#000">Energy</text>${large(174, 248, "Progress of reaction")}
      `, 320, 256),
    "The products are higher than the reactants, so energy has been taken in from the surroundings. The activation energy is still measured from the reactants to the top of the curve.");
}

// Bond energies as levels, to scale: 0.2 units for 1 kJ/mol.
export function bondEnergyLevels() {
  const top = 48, react = top + 679 * .2, prod = top + 864 * .2;
  const level = (x1, x2, y) => `<path d="M${x1} ${y}H${x2}" stroke="#2f5f96" stroke-width="4"/>`;
  const arrow = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2 + (y1 < y2 ? -10 : 10)}" stroke="${c}" stroke-width="3.4"/><path d="M${x} ${y2}L${x - 8} ${y2 + (y1 < y2 ? -13 : 13)}H${x + 8}Z" fill="${c}"/>`;
  return picture("Breaking and making bonds for H₂ + Cl₂ → 2HCl",
    diagram("An energy diagram with three levels. The reactants, H2 and Cl2, are at the middle level on the left. An arrow goes up 679 kilojoules per mole to the separate atoms at the top: bonds break and energy is taken in. A longer arrow goes down 864 kilojoules per mole to the products, 2HCl, at the lowest level: bonds form and energy is released. The products are 185 kilojoules per mole lower than the reactants.", `
      ${level(14, 100, react)}${level(70, 250, top)}${level(218, 306, prod)}
      <path d="M100 ${react}H300" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="5 4"/>
      ${arrow(84, react - 3, top + 3, "#b4540a")}${arrow(234, top + 3, prod - 3, "#3f6b2a")}
      ${large(160, 32, "2H + 2Cl")}${large(48, react + 24, "H₂ + Cl₂")}${large(262, prod + 24, "2HCl")}
      ${lab(94, 98, "Break bonds", "start")}${lab(94, 118, "679 in", "start")}
      ${lab(246, 98, "Form", "start")}${lab(246, 118, "bonds", "start")}${lab(246, 138, "864 out", "start")}
      <path d="M296 ${react + 2}V${prod - 12}" stroke="#000" stroke-width="2.2"/><path d="M296 ${prod - 3}L290 ${prod - 14}H302Z" fill="#000"/>${lab(266, react + 25, "185")}
      `, 320, 256),
    "The numbers are in kJ/mol. More energy is released than is taken in: 679 − 864 = −185 kJ/mol. So the products are 185 kJ/mol lower than the reactants, and the reaction is exothermic.");
}

// Output over two days. The shapes are made up; the timing of the tides (about every 6 hours) is realistic.
export function outputOverTwoDays() {
  const X = h => 26 + h * 5.7, row = (base, name, d, colour) => `<path d="M26 ${base - 54}V${base}H304" fill="none" stroke="#000" stroke-width="1.8"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="3"/>${large(26, base - 62, name, "start")}`;
  const hump = (a, b, base, h) => `M${X(a).toFixed(1)} ${base}C${X(a + (b - a) * .28).toFixed(1)} ${base} ${X(a + (b - a) * .3).toFixed(1)} ${base - h} ${X((a + b) / 2).toFixed(1)} ${base - h}S${X(a + (b - a) * .72).toFixed(1)} ${base} ${X(b).toFixed(1)} ${base}`;
  const solar = `M${X(0)} 82H${X(6).toFixed(1)}` + hump(6, 18, 82, 46).replace("M", "L") + `H${X(30).toFixed(1)}` + hump(30, 42, 82, 17).replace("M", "L") + `H${X(48).toFixed(1)}`;
  const wind = `M26 140C38 124 50 126 62 146S84 165 98 164S120 122 140 124S158 160 176 167H226C240 167 246 128 262 128S286 144 ${X(48).toFixed(1)} 138`;
  let tide = ""; for (let i = 0; i < 7; i++) tide += hump(1.5 + i * 6.2, 1.5 + (i + 1) * 6.2, 254, i % 2 ? 40 : 43).replace("M", i ? "L" : "M");
  return picture("Electricity generated over two days",
    diagram("Three graphs of electricity generated against time for 48 hours. Solar: zero at night, a high peak in the middle of day 1 and a much lower peak on day 2. Wind: goes up and down with no pattern and is sometimes zero. Tidal: seven peaks of nearly the same height, about 6 hours apart.", `
      ${row(82, "Solar", solar, "#b4540a")}${row(168, "Wind", wind, "#2f6db0")}${row(254, "Tidal", tide, "#3f6b2a")}
      <path d="M${X(24).toFixed(1)} 24V260" stroke="#8a949e" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${large(X(12), 278, "Day 1")}${large(X(36), 278, "Day 2")}
      `, 320, 288),
    "Each graph shows the electricity generated from midnight to midnight. Solar cells generate none at night, and day 2 was cloudy. Wind has no pattern. The tides follow a pattern, so we can predict when tidal power will be generated. The values are made up.");
}

export const gcseLearnFigures = {
  "p2-static": {after: 0, build: chargingByRubbing},
  "p3-pressuregas": {after: 1, build: gasVolume},
  "p4-fission": [
    {after: 0, build: fissionDiagram},
    {after: 2, id: "sun-setting-red", title: "The Sun",
      note: "The Sun is powered by nuclear fusion. Hydrogen nuclei join to make helium nuclei, and energy is released. The Sun looks red here only because it is low in the sky."}
  ],
  "p5-levers": {after: 0, build: leverDiagram},
  "p5-fluidpressure": [
    {after: 2, build: upthrustDiagram},
    {after: 2, id: "snorkeller-floating-in-life-jacket", title: "Floating in a life jacket",
      note: "A life jacket takes up a lot of space but weighs very little. It helps the upthrust to equal the person's weight while their head is still above the water."},
    {after: 2, id: "outrigger-boats-floating", title: "Boats floating on the sea",
      note: "Each boat floats because the upthrust from the water equals its weight. When more people get on, the boat sinks a little lower. The upthrust increases until it equals the new weight."}
  ],
  "p5-atmosphere": {after: 2, build: atmosphereColumn},
  "p5-terminalgraphs": {after: 2, build: skydiverStages},
  "p6-reflection": [
    {after: 1, build: reflectionRays},
    {after: 0, id: "snorkeller-reflected-under-water-surface", title: "Reflection seen from under water",
      note: "The boundary between water and air is above the swimmer. Some light reflects at this boundary, so you can see a wavy reflection of him."},
    {after: 2, id: "calm-and-rippled-water", title: "Smooth and rough surfaces",
      note: "A: calm water is smooth, so it reflects light evenly and you can see a clear image of the trees. B: rippled water reflects light in many directions, so there is no clear image."}
  ],
  "p6-sound": {after: 1, build: earParts},
  "p6-detection": {after: 1, build: echoSounding},
  "p7-devices": [
    {after: 0, build: relayCircuit},
    {after: 2, id: "circuit-breakers-fuse-box", title: "Circuit breakers in a home",
      note: "Each of the five small black switches is a circuit breaker for one circuit. If the current is too large, the switch opens and the current stops. It can be reset when the fault has been fixed."}
  ],
  "p7-loudspeakers": {after: 1, build: loudspeakerParts},
  "p7-generator": {after: 0, build: inducedPd},
  "p7-transformers": {after: 1, build: transformerCore},
  "c2-nano": {after: 1, build: nanoCubes},
  "c3-atomeconomy": {after: 1, build: atomEconomySplit},
  "c5-cells": {after: 0, build: simpleCell},
  "c5-fuelcells": {after: 1, build: fuelCell},
  "c7-alkenes": {after: 2, build: bromineWaterTest},
  "c7-alcohols": {after: 0, build: alcoholFormulae},
  "c7-addpoly": {after: 2, build: additionPolymer},
  "c7-condpoly": {after: 1, build: condensationPolymer},
  "c7-amino": {after: 0, build: aminoAcid},
  "c7-acids": [
    {after: 0, build: acidFormulae},
    {after: 0, id: "vinegar-bottle", title: "A carboxylic acid in the kitchen",
      note: "Vinegar is mostly water with some ethanoic acid dissolved in it. The ethanoic acid gives vinegar its sharp taste and smell."}
  ],
  "c8-ions": [
    {after: 0, build: flameColours},
    {after: 0, id: "fireworks-red-and-white", title: "Colours in fireworks",
      note: "Fireworks contain metal compounds. When they are heated, different metal ions give different colours. A flame test uses the same idea to identify a metal ion."}
  ],
  "c8-instrumental": {after: 2, build: lineSpectra},
  "c10-materials": {after: 1, build: polymerChains},
  "c10-npk": {after: 2, build: phosphateRock},
  "b5-bodytemp": {after: 2, build: skinTemperature},
  "b5-kidneyfail": {after: 0, build: dialysisMembrane},
  "b5-plantuses": [
    {after: 1, build: etheneRipening},
    {after: 1, id: "green-bananas-on-plant", title: "Unripe bananas on the plant",
      note: "These bananas are still green and hard. Bananas for shops are picked like this, so that they are not damaged during transport. Ethene then ripens them just before they are sold."}
  ],
  "b7-biomass": [
    {after: 0, id: "sheep-grazing-hillside", title: "Sheep eating plants",
      note: "Only about 10% of the biomass in plants is passed to the animals that eat them, such as these sheep. The next section explains where the rest goes."},
    {after: 1, build: biomassLosses}
  ],
  "b7-sustainfood": [
    {after: 0, build: meshSize},
    {after: 0, id: "salmon-pack-sustainable-label", title: "A label on a pack of wild salmon",
      note: "MSC stands for Marine Stewardship Council. Its standard is for fishing that leaves enough fish to breed. Labels like this help shoppers to choose sustainable fish."}
  ],
  "p6-lenses": {after: 2, build: convexLens},
  "p5-moments": {after: 1, build: seesawMoments},
  "c10-haber": {after: 1, build: haberLoop},
  "b7-trophic": [
    {after: 1, id: "fungi-on-dark-ground", title: "Fungi growing from dead material",
      note: "The parts that you can see are only part of each fungus. Below them, thin threads secrete enzymes into dead material and absorb the small soluble molecules."},
    {after: 2, build: biomassPyramid}
  ],
  "b3-monoclonal": {after: 1, build: hybridomaSteps},
  "b1-culture": {after: 1, build: inhibitionPlate},
  "b5-brain": {after: 1, build: brainRegions},
  "b5-sight": {after: 1, build: sightCorrection},
  "p8-solar": {after: 0, build: solarSystem},
  "p8-stars": {after: 1, build: starLifeCycle},
  "p8-orbits": [
    {after: 1, id: "moon-in-dark-sky", title: "A natural satellite",
      note: "The Moon orbits the Earth, so it is a natural satellite. It does not make its own light. We see it because it reflects light from the Sun."},
    {after: 2, build: circularOrbit}
  ],
  "p8-redshift": {after: 1, build: redShiftSpectra},
  "c1-transition": [
    {after: 1, build: transitionCompare},
    {after: 3, id: "bronze-statue-green-layer", title: "A green layer on a bronze statue",
      note: "This statue of the Roman emperor Constantine is outside York Minster. It is made of bronze, which is mostly copper. Copper metal is orange-brown. The green layer on the surface is made of copper compounds."}
  ],
  "b5-eye": [
    {after: 0, build: eyeSection},
    {after: 0, id: "pig-eye-front", title: "The front of a pig's eye",
      note: "People who are learning about the eye can study animal eyes like this one. The clear cornea covers the dark iris and pupil. It has become slightly cloudy because the animal is no longer alive."},
    {after: 3, build: eyeAccommodation}
  ],
  "b1-diffusion": {after: 0, build: diffusionSpreading},
  "c5-bonds": {after: 2, build: bondEnergyLevels},
  "b2-digestion": [
    {after: 2, build: digestionOrgans},
    {after: 3, build: bileDroplets},
    {after: 4, id: "intestine-stitched-practice", title: "An intestine and its blood vessels",
      note: "This piece of animal intestine has been stitched because it was used to practise surgery. Medical students and doctors practise joining tissue like this before they treat patients. The thin lines that fan out are blood vessels. In a living animal, blood carries absorbed food away from the intestine."}
  ]
};

// The eye, cut through from front to back. 4.5.2.3 (Triple only).
export function eyeSection() {
  const EDGE = "#8a949e", MUSCLE = "#d9786c", NERVE = "#e2b93b";
  return picture("Parts of the eye",
    diagram("A side view of an eye cut in half, with the front on the left. The clear cornea bulges at the front. Behind it is the coloured iris with a gap in the middle, the pupil. The lens sits behind the pupil. Suspensory ligaments join the lens to the ciliary muscles above and below. The tough white sclera surrounds the eye, with the retina lining the inside at the back. The optic nerve leaves from the back of the eye.", `
      <path d="M243 176L314 196L306 224L232 204Z" fill="#f6dfae" stroke="${NERVE}" stroke-width="2"/>
      <circle cx="170" cy="150" r="88" fill="#ffffff" stroke="${EDGE}" stroke-width="6"/>
      <path d="M97 101C50 116 50 184 97 199" fill="#e3f1fb" stroke="#4f86b5" stroke-width="3"/>
      <path d="M170 68A82 82 0 1 1 170 232" fill="none" stroke="#c4643f" stroke-width="5"/>
      <path d="M94 105V137M94 163V195" stroke="#5b7fb8" stroke-width="8" stroke-linecap="round" fill="none"/>
      <ellipse cx="112" cy="150" rx="12" ry="29" fill="#cfe6f7" stroke="#2f5f96" stroke-width="2"/>
      <ellipse cx="116" cy="92" rx="13" ry="9" fill="${MUSCLE}"/><ellipse cx="116" cy="208" rx="13" ry="9" fill="${MUSCLE}"/>
      <path d="M113 100L108 123M119 100L116 123M113 200L108 177M119 200L116 177" stroke="#59636f" stroke-width="1.6" fill="none"/>
      ${lab(6, 22, "ciliary muscle", "start")}${lead(104, 30, 117, 86)}
      ${lab(314, 22, "retina", "end")}${lead(284, 30, 235, 103)}
      ${lab(6, 62, "suspensory", "start")}${lab(6, 81, "ligament", "start")}${lead(64, 84, 109.5, 116)}
      ${lab(6, 130, "cornea", "start")}${lead(46, 132, 62, 134)}
      ${lab(6, 232, "iris", "start")}${lead(30, 220, 93, 188)}
      ${lab(6, 174, "pupil", "start")}${lead(48, 169, 94, 151)}
      ${lab(132, 272, "lens")}${lead(132, 256, 115, 170)}
      ${lab(214, 272, "sclera")}${lead(214, 256, 207, 232)}
      ${lab(314, 250, "optic nerve", "end")}${lead(286, 236, 284, 204)}
      `, 320, 282),
    "Light enters from the left. There are ciliary muscles and suspensory ligaments above and below the lens.");
}

// Accommodation: the same eye focusing on a near object and on a distant one.
export function eyeAccommodation() {
  const RAY = "#b4540a", LENS = 'fill="#cfe6f7" stroke="#2f5f96" stroke-width="2"';
  const eye = y => `<circle cx="196" cy="${y}" r="62" fill="#ffffff" stroke="#8a949e" stroke-width="3"/>`;
  const ray = d => `<path d="${d}" fill="none" stroke="${RAY}" stroke-width="2"/>`;
  return picture("Focusing on near and distant objects",
    diagram("Two diagrams of rays of light entering an eye. Top, a near object: the rays spread out from a point close to the eye, pass through a thick lens and are bent strongly to meet on the retina. Bottom, a distant object: the rays arrive parallel, pass through a thin lens and are bent only slightly to meet on the retina.", `
      ${large(8, 20, "Near object: thick lens", "start")}
      ${eye(98)}<ellipse cx="148" cy="98" rx="14" ry="30" ${LENS}/>
      ${ray("M40 98L148 76L258 98")}${ray("M40 98L148 120L258 98")}
      <circle cx="40" cy="98" r="5" fill="#000"/>
      ${large(8, 196, "Distant object: thin lens", "start")}
      ${eye(274)}<ellipse cx="148" cy="274" rx="6" ry="32" ${LENS}/>
      ${ray("M10 252H148L258 274")}${ray("M10 296H148L258 274")}
      `, 320, 342),
    "In both, the rays meet on the retina at the back of the eye. The drawing is simpler than a real eye: the cornea, which also bends light, is left out.");
}

// Melting point and density: two Group 1 metals beside two transition metals. 4.1.3.1 (Triple only).
export function transitionCompare() {
  const rows = [["potassium", 63, 0.86, 0], ["sodium", 98, 0.97, 0], ["iron", 1538, 7.87, 1], ["copper", 1085, 8.96, 1]];
  const chart = (top, title, index, max, unit) => large(8, top, title, "start") + rows.map((r, i) => {
    const y = top + 16 + i * 34, w = Math.max(3, 150 * r[index] / max);
    return `${lab(8, y + 17, r[0], "start")}<rect x="94" y="${y}" width="${w}" height="24" rx="3" fill="${r[3] ? "#c4643f" : "#5b7fb8"}"/>${lab(100 + w, y + 17, r[index] + unit, "start")}`;
  }).join("");
  return picture("Group 1 metals and transition metals",
    diagram("Two bar charts. Melting points: potassium 63 degrees Celsius, sodium 98, iron 1538, copper 1085. Densities in grams per cubic centimetre: potassium 0.86, sodium 0.97, iron 7.87, copper 8.96. The two transition metals are far higher than the two Group 1 metals on both.",
      chart(22, "Melting point", 1, 1700, " °C") + chart(196, "Density (g/cm³)", 2, 9.8, ""), 320, 346),
    "Blue: Group 1 metals. Orange: transition metals.");
}

// Space physics, 4.8 in GCSE Physics (Triple only).
export function solarSystem() {
  const planets = [["Mercury", 4], ["Venus", 7], ["Earth", 7], ["Mars", 5], ["Jupiter", 15], ["Saturn", 13], ["Uranus", 10], ["Neptune", 10]];
  return picture("The planets in order from the Sun",
    diagram("The Sun at the top, then the eight planets in order going down: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
      `<circle cx="70" cy="30" r="26" fill="#f2b632"/>${large(130, 36, "Sun (a star)", "start")}` +
      planets.map(([name, r], i) => `<circle cx="70" cy="${80 + i * 34}" r="${r}" fill="${name === "Earth" ? "#2f6fb0" : "#a7775a"}"/>${lab(130, 86 + i * 34, name, "start")}`).join(""), 320, 336),
    "Not to scale.");
}

export function starLifeCycle() {
  const box = (x, y, w, value, fill) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="${fill}" stroke="#59636f"/><text x="${x + w / 2}" y="${y + 22}" fill="#14202b" font-size="15" text-anchor="middle" font-weight="600">${value.includes("|") ? value.split("|").map((part, i) => `<tspan x="${x + w / 2}" y="${y + 15 + i * 15}" font-size="13">${part}</tspan>`).join("") : value}</text>`;
  const arrow = (x1, y1, x2, y2) => line(x1, y1, x2, y2, K, 1.6) + `<path d="M${x2 - 5} ${y2 - 6}L${x2} ${y2}L${x2 + 5} ${y2 - 6}" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  const column = (x, values, fill) => values.map((value, i) => box(x, 196 + i * 60, 146, value, fill) + (i ? arrow(x + 73, 196 + i * 60 - 26, x + 73, 196 + i * 60) : "")).join("");
  return picture("The life cycle of a star",
    diagram("A flow chart. Every star goes from nebula to protostar to main sequence star. A star the size of the Sun then becomes a red giant, a white dwarf and a black dwarf. A much bigger star becomes a red super giant, then a supernova, then a neutron star or black hole.",
      box(70, 6, 180, "nebula", "#e9eef3") + arrow(160, 40, 160, 66) + box(70, 66, 180, "protostar", "#e9eef3") + arrow(160, 100, 160, 126) + box(70, 126, 180, "main sequence star", "#fbe7b5") +
      arrow(110, 160, 79, 196) + arrow(210, 160, 241, 196) +
      column(6, ["red giant", "white dwarf", "black dwarf"], "#f6d3c4") + column(168, ["red super giant", "supernova", "neutron star or|black hole"], "#d9e4f7"), 320, 356),
    "Left: a star the size of the Sun. Right: a much bigger star, which leaves a neutron star or a black hole.");
}

export function circularOrbit() {
  const head = (x, y, angle, colour) => `<path d="M-9 -6L0 0L-9 6" transform="translate(${x} ${y}) rotate(${angle})" fill="none" stroke="${colour}" stroke-width="3"/>`;
  return picture("A satellite in a circular orbit",
    diagram("A planet in the middle with a circular orbit around it. A satellite at the top of the orbit has a velocity arrow along the orbit, to the right, and a gravity force arrow downwards, towards the centre of the planet.",
      `<circle cx="150" cy="150" r="90" fill="none" stroke="#8a949e" stroke-width="2" stroke-dasharray="6 6"/><circle cx="150" cy="150" r="30" fill="#2f6fb0"/>
      <circle cx="150" cy="60" r="10" fill="#59636f"/>
      ${line(162, 60, 236, 60, "#b4540a", 3)}${head(238, 60, 0, "#b4540a")}${line(150, 72, 150, 108, "#7a3fb0", 3)}${head(150, 110, 90, "#7a3fb0")}
      ${lab(236, 46, "velocity")}${lab(158, 97, "gravity", "start")}${lab(150, 205, "planet")}${lab(84, 46, "satellite")}`, 320, 250),
    "The velocity is along the orbit. Gravity pulls towards the centre.");
}

export function redShiftSpectra() {
  const colours = ["#6a3fb5", "#2f6fd0", "#2c9c5a", "#e3c622", "#e8841f", "#cc3b2c"];
  const bar = (y, lines) => colours.map((c, i) => `<rect x="${10 + i * 50}" y="${y}" width="50" height="46" fill="${c}"/>`).join("") + lines.map(x => `<rect x="${x}" y="${y}" width="5" height="46" fill="#000"/>`).join("");
  return picture("Red-shift",
    diagram("Two spectra, each running from violet on the left to red on the right, with three dark lines. In the light from a distant galaxy, all three dark lines are further towards the red end than in light from a source that is not moving.",
      `${lab(10, 22, "Source that is not moving", "start")}${bar(32, [60, 110, 185])}${lab(10, 112, "Distant galaxy", "start")}${bar(122, [110, 160, 235])}
      ${lab(10, 196, "shorter wavelength", "start")}${lab(310, 222, "longer wavelength", "end")}`, 320, 232),
    "The dark lines have moved towards the red end: their wavelengths are longer.");
}

// Short and long sight, before and after correction. 4.5.2.3 (Triple only).
export function sightCorrection() {
  const RAY = "#b4540a", LENS = 'fill="#cfe6f7" stroke="#2f5f96" stroke-width="2"';
  const ray = d => `<path d="${d}" fill="none" stroke="${RAY}" stroke-width="2"/>`;
  const eye = y => `<circle cx="224" cy="${y}" r="52" fill="#ffffff" stroke="#8a949e" stroke-width="3"/><ellipse cx="184" cy="${y}" rx="9" ry="26" ${LENS}/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#000"/>`;
  // x of the retina is 276. Short sight meets before it, long sight would meet beyond it.
  const panel = (y, title, fx, lens) => {
    const inTop = lens ? (lens === "concave" ? y - 26 : y - 14) : y - 18, inBot = 2 * y - inTop;
    const start = lens ? `M16 ${y - 18}H110L184 ${inTop}` : `M16 ${inTop}H184`;
    const startB = lens ? `M16 ${y + 18}H110L184 ${inBot}` : `M16 ${inBot}H184`;
    const end = x => fx > 276 ? (y - inTop) * (fx - 276) / (fx - 184) : -(y - inTop) * (276 - fx) / (fx - 184);
    const off = end();
    const tail = (from, sign) => fx === 276 ? `L276 ${y}` : fx < 276 ? `L${fx} ${y}L276 ${y - sign * off}` : `L276 ${y - sign * off}`;
    const shape = lens === "concave" ? `<path d="M100 ${y - 30}H120Q108 ${y} 120 ${y + 30}H100Q112 ${y} 100 ${y - 30}Z" ${LENS}/>` : lens === "convex" ? `<ellipse cx="110" cy="${y}" rx="9" ry="30" ${LENS}/>` : "";
    return large(8, y - 62, title, "start") + eye(y) + shape + ray(start + tail(inTop, 1)) + ray(startB + tail(inBot, -1)) + (fx <= 276 ? dot(fx, y) : "");
  };
  return picture("Short sight and long sight",
    diagram("Four diagrams of parallel or nearly parallel rays entering an eye. Short sight: the rays meet in front of the retina. With a concave lens they meet on the retina. Long sight: the rays have not met when they reach the retina. With a convex lens they meet on the retina.",
      panel(76, "Short sight", 244) + panel(214, "Corrected: concave lens", 276, "concave") + panel(352, "Long sight", 312) + panel(490, "Corrected: convex lens", 276, "convex"), 320, 550),
    "The retina is at the back of the eye. These drawings are simplified.");
}

// The three regions named in 4.5.2.2 (Triple only): a side view, front of the head on the left.
export function brainRegions() {
  return picture("Three regions of the brain",
    diagram("A side view of the brain with the front on the left. The large folded cerebral cortex covers the top. The smaller cerebellum is underneath at the back. The medulla is the stalk below, leading to the spinal cord.",
      `<path d="M36 130C28 80 76 40 130 38C176 22 244 36 270 76C300 100 296 146 262 156C236 170 196 154 170 160C130 176 84 172 62 158C44 154 38 144 36 130Z" fill="#f2c9bd" stroke="#8c5a4e" stroke-width="2.5"/>` +
      `<path d="M62 116q22-20 40-4t36-6M96 70q18 18 40 2t44 8M188 60q10 24 36 20M196 112q22-14 44 4t36-2M70 140q26-10 46 4" fill="none" stroke="#8c5a4e" stroke-width="1.6"/>` +
      `<path d="M184 164C190 148 232 144 256 158C266 182 236 196 210 192C192 190 182 178 184 164Z" fill="#c9d9ee" stroke="#46618a" stroke-width="2.5"/>` +
      `<path d="M192 170q30 10 62-4M198 182q24 6 48-4" fill="none" stroke="#46618a" stroke-width="1.4"/>` +
      `<path d="M150 164L182 166L188 232L170 234Q156 204 150 164Z" fill="#f7e2a8" stroke="#8a6d1d" stroke-width="2.5"/>` +
      lead(150, 34, 118, 18) + large(8, 16, "cerebral cortex", "start") +
      line(236, 190, 262, 216, K, 1.4) + large(312, 232, "cerebellum", "end") +
      line(164, 214, 112, 214, K, 1.4) + large(108, 220, "medulla", "end") +
      lab(8, 260, "front of head", "start") + lab(312, 260, "back", "end"), 320, 270),
    "Cortex: memory, language, intelligence. Cerebellum: balance and movement. Medulla: breathing and heart rate.");
}

// A plate with three test discs and a water control. 4.1.1.6, required practical 2 (Triple only).
export function inhibitionPlate() {
  const disc = (x, y, zone, name) => `${zone ? `<circle cx="${x}" cy="${y}" r="${zone}" fill="#fdfaf0" stroke="#8a8061" stroke-width="1.5" stroke-dasharray="4 3"/>` : ""}<circle cx="${x}" cy="${y}" r="11" fill="#ffffff" stroke="#333" stroke-width="1.5"/>${lab(x, y + 6, name)}`;
  return picture("Zones of inhibition",
    diagram("A round Petri dish covered in bacteria, with four paper discs. Disc A has a large clear zone around it, disc B a medium one, disc C a small one, and disc W, soaked in water, has none.",
      `<circle cx="160" cy="150" r="140" fill="#e6d9a8" stroke="#6f7782" stroke-width="3"/>` + disc(104, 96, 52, "A") + disc(222, 108, 34, "B") + disc(104, 214, 20, "C") + disc(216, 210, 0, "W"), 320, 300),
    "Yellow: bacteria growing. Pale rings: clear zones. W is the water control. A is the most effective.");
}

// How monoclonal antibodies are produced. 4.3.2.1 (Triple only).
export function hybridomaSteps() {
  const box = (y, a, b, fill) => `<rect x="30" y="${y}" width="260" height="54" rx="10" fill="${fill}" stroke="#59636f"/>${lab(160, y + 23, a)}${lab(160, y + 44, b)}`;
  const down = y => line(160, y, 160, y + 20, K, 1.6) + `<path d="M155 ${y + 14}L160 ${y + 20}L165 ${y + 14}" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  const steps = [["Mouse is injected", "with the antigen", "#e9eef3"], ["Lymphocytes collected,", "which make the antibody", "#f6d3c4"], ["Fused with tumour cells:", "hybridoma cells", "#fbe7b5"], ["One hybridoma is cloned:", "many identical cells", "#d9e4f7"], ["Antibody collected", "and purified", "#dcefd9"]];
  return picture("Making monoclonal antibodies",
    diagram("A flow chart of five steps. A mouse is injected with the antigen. Its lymphocytes are collected. They are fused with tumour cells to make hybridoma cells. One hybridoma is cloned. The antibody is collected and purified.",
      steps.map((s, i) => box(4 + i * 76, s[0], s[1], s[2]) + (i < 4 ? down(58 + i * 76) : "")).join(""), 320, 366),
    "The tumour cell lets the hybridoma keep dividing.");
}

// A pyramid of biomass, producer at the bottom. 4.7.4.2 (Triple only).
export function biomassPyramid() {
  const bar = (y, w, name, note, fill) => `<rect x="${160 - w / 2}" y="${y}" width="${w}" height="40" fill="${fill}" stroke="#59636f"/>${lab(160, y + 62, `${note}: ${name}`)}`;
  return picture("A pyramid of biomass",
    diagram("Four horizontal bars, widest at the bottom. From the bottom: level 1, producers; level 2, primary consumers; level 3, secondary consumers; level 4, tertiary consumers.",
      bar(10, 26, "tertiary consumers", "Level 4", "#d9e4f7") + bar(90, 70, "secondary consumers", "Level 3", "#f6d3c4") + bar(170, 150, "primary consumers", "Level 2", "#fbe7b5") + bar(250, 300, "producers", "Level 1", "#dcefd9"), 320, 322),
    "Each bar shows the mass of living material. Not to scale.");
}

// The Haber process as a flow with a recycling loop. 4.10.4.1.
export function haberLoop() {
  const box = (y, a, b, fill) => `<rect x="20" y="${y}" width="230" height="54" rx="10" fill="${fill}" stroke="#59636f"/>${lab(135, y + 23, a)}${lab(135, y + 44, b)}`;
  const down = y => line(135, y, 135, y + 24, K, 1.8) + `<path d="M130 ${y + 18}L135 ${y + 24}L140 ${y + 18}" fill="none" stroke="${K}" stroke-width="1.8"/>`;
  return picture("The Haber process",
    diagram("A flow chart. Nitrogen from air and hydrogen from natural gas go into a reactor with an iron catalyst at about 450 degrees Celsius and 200 atmospheres. The gases are then cooled, and liquid ammonia is removed. Unreacted nitrogen and hydrogen are recycled back to the reactor.",
      box(4, "Nitrogen (from air) +", "hydrogen (natural gas)", "#e9eef3") + down(58) +
      box(82, "Reactor: iron catalyst", "450 °C, 200 atm", "#f6d3c4") + down(136) +
      box(160, "Cooler: ammonia", "turns to liquid", "#d9e4f7") + down(214) +
      box(238, "Liquid ammonia", "is removed", "#dcefd9") +
      `<path d="M250 187H292V109H256" fill="none" stroke="${K}" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M264 104L256 109L264 114" fill="none" stroke="${K}" stroke-width="1.8"/>`, 320, 298),
    "Dashed arrow: unreacted nitrogen and hydrogen go back round.");
}

// A balanced seesaw: 300 N at 2 m balances 400 N at 1.5 m. 4.5.4 (Triple only).
export function seesawMoments() {
  const down = (x, y) => line(x, y, x, y + 40, K, 2.4) + `<path d="M${x - 7} ${y + 32}L${x} ${y + 42}L${x + 7} ${y + 32}" fill="none" stroke="${K}" stroke-width="2.4"/>`;
  return picture("A balanced seesaw",
    diagram("A level beam on a pivot. A force of 300 newtons pushes down 2 metres to the left of the pivot. A force of 400 newtons pushes down 1.5 metres to the right. The two turning effects are equal.",
      `<rect x="20" y="70" width="290" height="10" fill="#e6d9a8" stroke="#59636f"/><path d="M180 80L164 112H196Z" fill="#d9e4f7" stroke="#59636f"/>` +
      down(40, 84) + down(285, 84) + lab(48, 150, "300 N") + lab(278, 150, "400 N") + lab(110, 50, "2 m") + lab(232, 50, "1.5 m") + lab(180, 134, "pivot") +
      line(40, 58, 180, 58, K, 1.4) + line(180, 58, 285, 58, K, 1.4) + line(40, 52, 40, 64, K, 1.4) + line(180, 52, 180, 64, K, 1.4) + line(285, 52, 285, 64, K, 1.4), 320, 160),
    "300 × 2 = 600 Nm one way. 400 × 1.5 = 600 Nm the other.");
}

// Image formation by a convex lens, object beyond twice the focal length. 4.6.2.5 (Triple only).
export function convexLens() {
  const head = (x, y, up) => `<path d="M${x - 5} ${y + (up ? 8 : -8)}L${x} ${y}L${x + 5} ${y + (up ? 8 : -8)}" fill="none" stroke="${K}" stroke-width="2.4"/>`;
  return picture("A convex lens forming an image",
    diagram("A ray diagram. An upright object stands left of a convex lens, more than two focal lengths away. One ray travels parallel to the axis then passes through the focus on the far side. Another goes straight through the centre of the lens. They cross to make a smaller upside-down real image.",
      line(6, 100, 314, 100, K, 1) + `<ellipse cx="170" cy="100" rx="10" ry="70" fill="#d9e4f7" stroke="#59636f"/>` +
      line(30, 100, 30, 52, K, 2.4) + head(30, 52, true) +
      line(30, 52, 170, 52, "#c2410c", 2) + line(170, 52, 262, 133, "#c2410c", 2) +
      line(30, 52, 262, 133, "#1d4ed8", 2) +
      line(262, 100, 262, 133, K, 2.4) + head(262, 133, false) +
      `<circle cx="225" cy="100" r="3" fill="${K}"/><circle cx="115" cy="100" r="3" fill="${K}"/>` +
      lab(225, 92, "F") + lab(115, 120, "F") + lab(30, 40, "object") + lab(262, 160, "image") + lab(170, 20, "lens"), 320, 175),
    "The image is real, upside down and smaller.");
}
