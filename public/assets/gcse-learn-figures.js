// Drawn figures for the written GCSE Learn pages. Each entry names the part it follows and builds the figure.
// Cells follow docs/diagram-standard.md: soft colour at GCSE, black labels and straight black label lines.
import { circle, diagram, line, picture, violet } from "./catchup-models.js";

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
      ${lab(8, 22, "Ribosome", "start")}${lead(38, 30, 95.5, 99)}
      ${lab(314, 22, "Cell membrane", "end")}${lead(270, 30, 262, 88.5)}
      ${lab(150, 222, "Protein fibres")}${lead(150, 206, 150, 151.5)}
      ${lab(8, 252, "Mitochondrion", "start")}${lead(42, 236, 70, 119)}
      ${lab(314, 252, "Nucleus", "end")}${lead(286, 236, 237.6, 154.4)}
      `, 320, 262),
    "Protein fibres shorten to make the cell contract, and the many mitochondria release the energy for this. The tiny dots are ribosomes, which make proteins.");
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
      ${big(12, 84, "Colourless", "start")}${lead(58, 92, 83, 142)}
      ${big(242, 28, "Pink")}${lead(242, 36, 242, 112)}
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
      ${big(6, 22, "Ovary", "start")}${lead(30, 28, 46, 71)}
      ${big(314, 22, "Oviduct", "end")}${lead(276, 28, 236, 51)}
      ${big(6, 142, "Uterus", "start")}${lead(66, 131, 131, 94)}
      ${big(314, 128, "IUD", "end")}${lead(278, 119, 161, 88)}
      ${big(314, 186, "Diaphragm", "end")}${lead(216, 176, 178, 155)}
      ${big(6, 202, "Vagina", "start")}${lead(70, 194, 137, 184)}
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
      ${big(78, 26, "Humid air")}${big(242, 26, "Moving air")}
      ${leaf(4)}${leaf(168)}
      ${[[16, 146], [38, 160], [50, 138], [104, 140], [122, 158], [140, 142], [28, 178], [112, 180], [56, 184], [136, 184]].map(dot).join("")}
      ${[[300, 148], [280, 182]].map(dot).join("")}
      ${vapour(78, 2.2, 152)}${vapour(242, 6, 166)}
      <path d="M214 204H286" stroke="${WIND}" stroke-width="3"/><path d="M302 204L286 197V211Z" fill="${WIND}"/>
      ${big(6, 232, "Water vapour", "start")}${lead(40, 215, 29, 183)}
      ${big(182, 232, "Guard cell")}${lead(186, 215, 226, 124)}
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

// Lessons whose only picture is a drawn figure. A figure that sits beside a photograph is listed in gcse-learn-photos.js.
export const gcseLearnFigures = {};
