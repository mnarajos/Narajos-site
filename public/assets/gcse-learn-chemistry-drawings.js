// Drawn figures for the Triple-only GCSE Chemistry Learn pages. Rules: docs/diagram-standard.md.
import { diagram, picture } from "./catchup-models.js";

const K = "#000", BOND = "#2b3238", BOX = "#f1f4f6", EDGE = "#59636f", ORANGE = "#b4540a", BLUE = "#2f6db0";
const lab = (x, y, value, anchor = "middle", size = 17) => `<text x="${x}" y="${y}" fill="${K}" font-size="${size}" text-anchor="${anchor}" font-weight="600">${value}</text>`;
const path = (d, stroke, width = 2, fill = "none", more = "") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const lead = (x1, y1, x2, y2) => path(`M${x1} ${y1}L${x2} ${y2}`, K, 1.1);
const dot = (x, y, r, fill, stroke = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const box = (x, y, w, h, words, fill = BOX) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${EDGE}"/>` +
  words.map((word, i) => lab(x + w / 2, y + h / 2 + 6 + (i - (words.length - 1) / 2) * 20, word)).join("");
const arrow = (x1, y1, x2, y2, colour = K) => {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length, bx = x2 - ux * 9, by = y2 - uy * 9;
  return path(`M${x1} ${y1}L${bx} ${by}`, colour, 2) + `<path d="M${bx - uy * 5} ${by + ux * 5}L${x2} ${y2}L${bx + uy * 5} ${by - ux * 5}Z" fill="${colour}"/>`;
};

// Displayed formulae. An atom is a letter; a bond is a line that stops short of both letters.
const atom = (x, y, symbol, colour = K) => lab(x, y + 6.5, symbol, "middle", 19).replace(`fill="${K}"`, `fill="${colour}"`);
const bond = (x1, y1, x2, y2, order = 1, colour = BOND) => {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length, gap = 10;
  return (order === 2 ? [-3, 3] : [0]).map(s => path(`M${x1 + ux * gap - uy * s} ${y1 + uy * gap + ux * s}L${x2 - ux * gap - uy * s} ${y2 - uy * gap + ux * s}`, colour, 2)).join("");
};
// Homologous series: the functional group keeps one colour; each added CH2 gets a new one and keeps it.
const GROUP = "#c02626", ADDED = ["#1d63c4", "#1d7a3a", "#7b35a8"];
// One CH2 (or the first carbon), with the bond joining it to the atom on its right.
const link = (x, y, colour, lineColour) => atom(x, y, "C", colour) + atom(x, y - 30, "H", colour) + atom(x, y + 30, "H", colour) +
  bond(x, y, x, y - 30, 1, lineColour) + bond(x, y, x, y + 30, 1, lineColour) + bond(x, y, x + 34, y, 1, lineColour);

export function nanoCubes() {
  const cube = (x, y, s, d) => path(`M${x} ${y}h${s}v${s}h${-s}z`, EDGE, 1.6, "#cfe0ee") + path(`M${x} ${y}l${d} ${-d}h${s}l${-d} ${d}z`, EDGE, 1.6, "#e6f0f8") + path(`M${x + s} ${y}l${d} ${-d}v${s}l${-d} ${d}z`, EDGE, 1.6, "#a9c3da");
  return picture("Small cubes have more surface for their size",
    diagram("A large cube of side 10 nanometres has a surface area of 600, a volume of 1000 and a surface area to volume ratio of 0.6. A small cube of side 1 nanometre has a surface area of 6, a volume of 1 and a ratio of 6.",
      cube(30, 50, 90, 30) + cube(230, 122, 18, 7) + lab(75, 164, "side 10 nm") + lab(242, 164, "side 1 nm") +
      ["surface area", "volume", "ratio"].map((w, i) => lab(160, 198 + i * 40, w)).join("") +
      ["600 nm²", "1000 nm³", "0.6"].map((w, i) => lab(56, 198 + i * 40, w)).join("") +
      ["6 nm²", "1 nm³", "6"].map((w, i) => lab(264, 198 + i * 40, w)).join("") +
      path("M10 210H310M10 250H310", "#c5ced6", 1), 320, 290),
    "The side is 10 times smaller, so the surface area to volume ratio is 10 times bigger. Not to scale.");
}

export function atomEconomySplit() {
  return picture("Where the mass of the reactant goes",
    diagram("A bar for 100 units of calcium carbonate splits into two products: 56 units of calcium oxide, which is wanted, and 44 units of carbon dioxide, which is a by-product.",
      lab(160, 20, "CaCO₃ (100)") + `<rect x="10" y="30" width="300" height="40" fill="#dfe4e8" stroke="${EDGE}"/>` + arrow(160, 76, 160, 108) +
      `<rect x="10" y="116" width="168" height="40" fill="#b9e0b0" stroke="${EDGE}"/><rect x="178" y="116" width="132" height="40" fill="#eee8dc" stroke="${EDGE}"/>` +
      lab(94, 142, "CaO (56)") + lab(244, 142, "CO₂ (44)") + lab(94, 180, "wanted product") + lab(244, 180, "by-product"), 320, 192),
    "Atom economy for making calcium oxide is 56 ÷ 100 × 100% = 56%.");
}

export function simpleCell() {
  return picture("A simple cell",
    diagram("A strip of zinc and a strip of copper stand in a beaker of electrolyte. Wires join the two metals to a voltmeter.",
      path("M62 146V264q0 14 14 14H244q14 0 14 -14V146", EDGE, 3) + `<rect x="64" y="168" width="192" height="108" fill="#d6eaf6" opacity=".8"/>` +
      `<rect x="80" y="90" width="26" height="164" fill="#aeb6bd" stroke="${BOND}"/><rect x="214" y="90" width="26" height="164" fill="#d98a55" stroke="${BOND}"/>` +
      path("M93 90V40H138M182 40H227V90", BOND, 2.4) + dot(160, 40, 22, "#fff", BOND) + lab(160, 47, "V", "middle", 20) + lab(160, 12, "voltmeter") +
      lab(8, 116, "zinc", "start") + lead(44, 111, 82, 111) + lab(312, 116, "copper", "end") + lead(258, 111, 238, 111) +
      lab(160, 226, "electrolyte"), 320, 288),
    "The two metals must be different. The further apart they are in the reactivity series, the larger the voltage.");
}

export function fuelCell() {
  return picture("A hydrogen fuel cell",
    diagram("A fuel cell with a negative electrode on the left and a positive electrode on the right, with electrolyte between them. Hydrogen is supplied on the left and oxygen on the right. Water leaves on the right. Electrons flow through the outside circuit from the negative electrode to the positive electrode.",
      `<rect x="78" y="90" width="26" height="130" fill="#9aa4ad" stroke="${BOND}"/><rect x="216" y="90" width="26" height="130" fill="#9aa4ad" stroke="${BOND}"/><rect x="104" y="90" width="112" height="130" fill="#d6eaf6" stroke="${BOND}"/>` +
      path("M91 90V46H142M178 46H229V90", BOND, 2.4) + dot(160, 46, 18, "#fdf0c4", BOND) + path("M148 34L172 58M172 34L148 58", BOND, 1.4) + arrow(96, 34, 132, 34) + lab(114, 22, "e⁻") +
      arrow(10, 122, 76, 122, ORANGE) + lab(8, 108, "H₂", "start") + arrow(310, 122, 244, 122, BLUE) + lab(312, 108, "O₂", "end") +
      arrow(244, 196, 310, 196, BLUE) + lab(312, 184, "H₂O", "end") +
      lab(160, 160, "electrolyte") + lab(72, 246, "negative") + lab(72, 266, "electrode") + lab(248, 246, "positive") + lab(248, 266, "electrode"), 320, 276),
    "Overall: 2H₂ + O₂ → 2H₂O. The lamp stays lit while fuel and oxygen are supplied.");
}

export function bromineWaterTest() {
  const tube = (x, liquid) => `<path d="M${x} 80h50v110a25 25 0 0 1 -50 0z" fill="${liquid}"/>` + path(`M${x} 30v160a25 25 0 0 0 50 0V30`, EDGE, 2.4);
  return picture("The bromine water test",
    diagram("Two test tubes of bromine water after shaking. With an alkane, the liquid stays orange. With an alkene, the liquid has turned colourless.",
      tube(52, "#e8892b") + tube(218, "#f1f6f8") + lab(77, 20, "alkane") + lab(243, 20, "alkene") + lab(77, 242, "stays orange") + lab(243, 242, "turns colourless"), 320, 252),
    "Only the alkene has a C=C bond for the bromine to add across.");
}

export function alcoholFormulae() {
  const names = ["methanol", "ethanol", "propanol", "butanol"], o = 182;
  return picture("The first four alcohols",
    diagram("Displayed formulae of methanol, ethanol, propanol and butanol, lined up by the O H group, which is in red. Each time the chain grows, the added C H 2 group has a new colour.",
      names.map((name, i) => {
        const y = 62 + i * 122, left = o - (i + 2) * 34;
        const chainParts = Array.from({ length: i + 1 }, (_, k) => {
          const colour = k ? ADDED[k - 1] : K;
          return link(o - (k + 1) * 34, y, colour, k ? colour : BOND);
        }).join("");
        return lab(312, y + 6, name, "end") + atom(left, y, "H") + bond(left, y, left + 34, y) + chainParts +
          atom(o, y, "O", GROUP) + atom(o + 30, y, "H", GROUP) + bond(o, y, o + 30, y, 1, GROUP);
      }).join(""), 320, 470),
    "The red –OH functional group stays the same. Each new colour is one more CH₂ group.");
}

export function acidFormulae() {
  const names = ["methanoic acid", "ethanoic acid", "propanoic acid", "butanoic acid"], c = 148;
  return picture("The first four carboxylic acids",
    diagram("Displayed formulae of methanoic, ethanoic, propanoic and butanoic acid, lined up by the C O O H group, which is in red. Each time the chain grows, the added C H 2 group has a new colour.",
      names.map((name, i) => {
        const y = 66 + i * 134, left = c - (i + 1) * 34;
        const group = atom(c, y, "C", GROUP) + atom(c, y - 32, "O", GROUP) + bond(c, y, c, y - 32, 2, GROUP) + atom(c + 34, y, "O", GROUP) +
          bond(c, y, c + 34, y, 1, GROUP) + atom(c + 64, y, "H", GROUP) + bond(c + 34, y, c + 64, y, 1, GROUP);
        const chainParts = Array.from({ length: i }, (_, k) => link(c - (k + 1) * 34, y, ADDED[k], ADDED[k])).join("");
        return lab(8, y + 58, name, "start") + atom(left, y, "H") + bond(left, y, left + 34, y) + chainParts + group;
      }).join(""), 320, 532),
    "The red –COOH functional group stays the same. Each new colour is one more CH₂ group.");
}

export function additionPolymer() {
  const unit = (y, order) => atom(128, y, "C") + atom(188, y, "C") + bond(128, y, 188, y, order) +
    [128, 188].map(x => atom(x, y - 34, "H") + atom(x, y + 34, "H") + bond(x, y, x, y - 34) + bond(x, y, x, y + 34)).join("");
  return picture("Making poly(ethene)",
    diagram("Many ethene molecules, each with a carbon to carbon double bond, join to make poly(ethene). The repeating unit has a single bond between its carbons, brackets around it, a bond sticking out through each bracket and a small n.",
      lab(62, 66, "n", "middle", 22) + unit(60, 2) + lab(160, 118, "ethene (monomer)") + arrow(160, 128, 160, 158) +
      unit(218, 1) + bond(128, 218, 60, 218) + bond(188, 218, 256, 218) + path("M102 162q-18 56 0 112M214 162q18 56 0 112", K, 2.4) + lab(236, 282, "n", "middle", 20) +
      lab(160, 306, "poly(ethene) repeating unit"), 320, 316),
    "The double bond opens, so each carbon can bond to the next monomer. No other product is made.");
}

export function condensationPolymer() {
  const slab = (x, y, fill) => `<rect x="${x}" y="${y - 13}" width="38" height="26" rx="4" fill="${fill}" stroke="${BOND}"/>`;
  const leaves = (x, y, w) => `<rect x="${x}" y="${y - 14}" width="${w}" height="28" rx="13" fill="#bfe0f7"/>`;
  const diolFill = "#f6d79a", acidFill = "#d9c4ee";
  // C with a double-bonded O above it.
  const carbonyl = (x, y) => atom(x, y, "C") + atom(x, y - 32, "O") + bond(x, y, x, y - 32, 2);
  const join = (x1, x2, y) => path(`M${x1} ${y}H${x2}`, BOND, 2);
  const diol = y => leaves(69, y, 22) + leaves(229, y, 22) + atom(80, y, "H") + bond(80, y, 110, y) + atom(110, y, "O") + join(120, 141, y) +
    slab(141, y, diolFill) + join(179, 200, y) + atom(210, y, "O") + bond(210, y, 240, y) + atom(240, y, "H");
  const acid = y => leaves(36, y, 52) + leaves(232, y, 52) + atom(48, y, "H") + atom(76, y, "O") + bond(48, y, 76, y) + bond(76, y, 110, y) +
    carbonyl(110, y) + join(120, 141, y) + slab(141, y, acidFill) + join(179, 200, y) + carbonyl(210, y) + bond(210, y, 244, y) + atom(244, y, "O") + atom(272, y, "H") + bond(244, y, 272, y);
  const y = 250;
  const product = `<rect x="90" y="${y - 48}" width="62" height="68" rx="9" fill="#d5f0cd"/>` +
    join(8, 29, y) + atom(38, y, "O") + join(47, 52, y) + slab(52, y, diolFill) + join(90, 97, y) + atom(107, y, "O") + bond(107, y, 139, y) + carbonyl(139, y) +
    join(149, 166, y) + slab(166, y, acidFill) + join(204, 221, y) + carbonyl(231, y) + join(241, 274, y) +
    path(`M30 ${y - 50}q-14 34 0 68M258 ${y - 50}q14 34 0 68`, K, 2.4) + lab(282, y + 26, "n", "middle", 20);
  return picture("Making a polyester",
    diagram("Displayed end groups. n molecules of a diol, with an O H group at each end, react with n molecules of a dicarboxylic acid, with a C O O H group at each end. The H atoms from the diol and the O H groups from the acid, shaded, leave as water. The repeating unit of the polyester contains ester links, and 2n molecules of water are made.",
      lab(16, 36, "n", "middle", 20) + diol(30) + lab(160, 64, "diol") + lab(160, 90, "+", "middle", 22) + lab(16, 134, "n", "middle", 20) + acid(128) + lab(160, 166, "dicarboxylic acid") +
      arrow(160, 174, 160, 198) + product + lab(121, y + 40, "ester link") + lab(160, y + 74, "polyester repeating unit") + lab(160, y + 102, "+ 2n H₂O"), 320, 362),
    "The shaded H and OH leave as water. Each block stands for the rest of that molecule.");
}

export function aminoAcid() {
  const y = 90;
  return picture("Glycine, the simplest amino acid",
    diagram("The displayed formula of glycine. On the left is the amine group, a nitrogen atom with two hydrogen atoms. On the right is the carboxylic acid group, a carbon atom double bonded to oxygen and bonded to O H.",
      `<rect x="14" y="30" width="92" height="124" rx="10" fill="#e2ecf9"/><rect x="164" y="30" width="142" height="124" rx="10" fill="#fbe8d8"/>` +
      atom(80, y, "N") + atom(46, y, "H") + atom(80, y + 38, "H") + bond(80, y, 46, y) + bond(80, y, 80, y + 38) +
      atom(134, y, "C") + atom(134, y - 38, "H") + atom(134, y + 38, "H") + bond(80, y, 134, y) + bond(134, y, 134, y - 38) + bond(134, y, 134, y + 38) +
      atom(196, y, "C") + atom(196, y - 40, "O") + atom(240, y, "O") + atom(280, y, "H") + bond(134, y, 196, y) + bond(196, y, 196, y - 40, 2) + bond(196, y, 240, y) + bond(240, y, 280, y) +
      lab(60, 182, "amine group") + lab(235, 182, "carboxylic acid group"), 320, 194),
    "Both groups are in the same molecule, so one amino acid can join to another at each end.");
}

export function flameColours() {
  // A flickering flame with three tips, a blue base and a burner tube, so it reads as a Bunsen flame.
  const flame = (x, y, colour, ion, word) => path(`M${x - 14} ${y + 24}C${x - 36} ${y + 6} ${x - 22} ${y - 18} ${x - 24} ${y - 42}C${x - 12} ${y - 32} ${x - 10} ${y - 24} ${x - 10} ${y - 18}C${x - 12} ${y - 38} ${x + 4} ${y - 46} ${x + 1} ${y - 66}C${x + 17} ${y - 46} ${x + 8} ${y - 32} ${x + 13} ${y - 22}C${x + 15} ${y - 32} ${x + 18} ${y - 36} ${x + 26} ${y - 44}C${x + 24} ${y - 18} ${x + 36} ${y + 4} ${x + 14} ${y + 24}Z`, colour, 1.5, colour) +
    path(`M${x - 11} ${y + 24}Q${x} ${y - 18} ${x + 11} ${y + 24}Z`, "#4a7fd0", 1.2, "#8fb7ec") +
    `<rect x="${x - 15}" y="${y + 24}" width="30" height="7" fill="#8b949d" stroke="${BOND}"/><rect x="${x - 10}" y="${y + 31}" width="20" height="24" fill="#aeb6bd" stroke="${BOND}"/>` +
    lab(x, y + 76, ion) + lab(x, y + 96, word);
  return picture("Flame test colours",
    diagram("Five flames: lithium crimson, sodium yellow, potassium lilac, calcium orange-red and copper green.",
      flame(56, 70, "#c4123b", "lithium", "crimson") + flame(160, 70, "#f6c515", "sodium", "yellow") + flame(264, 70, "#b58bd6", "potassium", "lilac") +
      flame(105, 250, "#e8582a", "calcium", "orange-red") + flame(215, 250, "#2f9e5b", "copper", "green"), 320, 354),
    "Learn these exact colour words for the exam.");
}

export function lineSpectra() {
  const strip = (y, name, lines) => lab(10, y - 8, name, "start") + `<rect x="10" y="${y}" width="300" height="36" fill="#1d1f24"/>` + lines.map(([x, c]) => `<rect x="${x}" y="${y}" width="5" height="36" fill="${c}"/>`).join("");
  const a = [[52, "#7a6cf0"], [126, "#53c9d8"], [252, "#f08a3c"]], b = [[88, "#4f8df0"], [190, "#e8d94a"]];
  return picture("Reading line spectra",
    diagram("Three line spectra. Ion A has three coloured lines. Ion B has two lines in different places. The mixture has all five lines, so it contains both ions.",
      strip(30, "ion A", a) + strip(102, "ion B", b) + strip(174, "mixture", [...a, ...b]), 320, 218),
    "The mixture shows every line of ion A and every line of ion B. These are made-up ions, to show the method.");
}

export function polymerChains() {
  const wiggle = (y, x = 20) => path(`M${x} ${y}q17 -14 35 0t35 0t35 0t35 0t35 0t35 0t35 0t35 0`, "#5b6b7a", 4);
  return picture("Two kinds of polymer",
    diagram("In a thermosoftening polymer the chains are separate, with no links between them. In a thermosetting polymer the chains are joined by short covalent cross-links.",
      lab(10, 20, "thermosoftening", "start") + wiggle(48) + wiggle(78) + wiggle(108) +
      lab(10, 152, "thermosetting", "start") + [55, 125, 230].map(x => path(`M${x} 176V210`, ORANGE, 4)).join("") + [90, 195, 265].map(x => path(`M${x} 210V244`, ORANGE, 4)).join("") + wiggle(176) + wiggle(210) + wiggle(244) +
      lab(160, 286, "cross-link") + lead(150, 270, 90, 232), 320, 296),
    "Heating separates the chains of a thermosoftening polymer, so it melts. Cross-links hold thermosetting chains together, so it does not melt.");
}

export function phosphateRock() {
  // Each card: the acid added to the rock, the salts made, and why they matter.
  const cards = [
    ["nitric acid", ["calcium nitrate + phosphoric acid"], ["Calcium nitrate supplies nitrogen.", "Phosphoric acid + ammonia gives", "ammonium phosphate (N and P)."]],
    ["sulfuric acid", ["calcium phosphate + calcium sulfate"], ["Called single superphosphate.", "A fertiliser that supplies phosphorus."]],
    ["phosphoric acid", ["calcium phosphate"], ["Called triple superphosphate.", "A fertiliser with more phosphorus."]]
  ];
  let top = 74;
  const drawn = cards.map(([acid, made, uses]) => {
    const y = top, height = 122 + uses.length * 19;
    top += height + 10;
    return `<rect x="6" y="${y}" width="308" height="${height}" rx="10" fill="#fff" stroke="#c5ced6"/>` +
      box(14, y + 10, 124, 40, ["phosphate rock"], "#eee8dc") + lab(152, y + 37, "+", "middle", 22) + box(166, y + 10, 140, 40, [acid], "#fdf0c4") +
      arrow(160, y + 54, 160, y + 74) + box(14, y + 76, 292, 34, made, "#dcefd9") +
      uses.map((words, i) => lab(160, y + 130 + i * 19, words, "middle", 15)).join("");
  }).join("");
  return picture("Making fertilisers from phosphate rock",
    diagram("Acid is added to phosphate rock. Nitric acid makes calcium nitrate and phosphoric acid; the phosphoric acid is reacted with ammonia to make ammonium phosphate. Sulfuric acid makes calcium phosphate and calcium sulfate, called single superphosphate. Phosphoric acid makes calcium phosphate, called triple superphosphate.",
      lab(160, 22, "Phosphate rock is insoluble, so plants") + lab(160, 44, "cannot use it. Adding acid fixes this.") + drawn, 320, top),
    "NPK fertilisers need phosphorus in a soluble form that plant roots can take in.");
}

// Rates and equilibrium (Combined and Triple). Labels sit beside their objects, with no label lines.
const WHITE = "#fff", RED = "#c0453a", GREY = "#66717c";
const poly = (points, colour, width = 3.4, more = "") => path("M" + points.map(p => p.join(" ")).join("L"), colour, width, "none", more);
const turned = (x, y, value) => `<text transform="translate(${x} ${y}) rotate(-90)" fill="${K}" font-size="16" text-anchor="middle" font-weight="600">${value}</text>`;

export function rateGraph() {
  // Dashed lines split the graph into the three stages, each named above its part.
  const X = t => 56 + t * 2.4, Y = v => 216 - v * 2.5;
  const stage = (x, first, second) => lab(x, 20, first, "middle", 15) + lab(x, 38, second, "middle", 15);
  return picture("A steeper line means a faster rate",
    diagram("A graph of the volume of gas produced in cubic centimetres against time in seconds, split into three stages by dashed lines. In the first stage the curve is steep: the initial rate is the fastest. In the second the curve becomes shallow: the reaction is slowing down. In the third it is flat at 60 cubic centimetres: the reaction has ended.",
      path(`M${X(30)} 8V216M${X(75)} 8V216`, "#8a949e", 1.6, "none", 'stroke-dasharray="6 5"') +
      path("M56 48V216H300", K, 2) +
      [0, 20, 40, 60].map(v => path(`M51 ${Y(v)}H56`, K, 1.5) + lab(46, Y(v) + 5, v, "end", 15)).join("") +
      [0, 20, 40, 60, 80, 100].map(t => path(`M${X(t)} 216v5`, K, 1.5) + lab(X(t), 237, t, "middle", 15)).join("") +
      path(`M${X(0)} ${Y(0)}C${X(10)} ${Y(30)} ${X(22)} ${Y(46)} ${X(40)} ${Y(54)}C${X(55)} ${Y(59.5)} ${X(65)} ${Y(60)} ${X(80)} ${Y(60)}H${X(100)}`, BLUE, 3.6) +
      stage(92, "initial rate", "fastest") + stage(182, "slowing", "down") + stage(270, "reaction", "ended") +
      // Faint "pencil" words that follow the line.
      [["steep", 92, 163, -62], ["shallow", 170, 92, -13], ["flat", 266, 84, 0]].map(([word, x, y, turn]) =>
        `<text transform="translate(${x} ${y}) rotate(${turn})" fill="#737b83" font-size="17" font-style="italic" text-anchor="middle" font-family="'Segoe Print','Bradley Hand','Chalkboard SE','Comic Sans MS',cursive">${word}</text>`).join("") +
      turned(16, 132, "volume of gas produced in cm³") + lab(176, 258, "time in s", "middle", 16), 320, 266),
    "The initial rate is the rate at the start, when the line is steepest. The line is flat when one of the reactants has been used up.");
}

export function surfaceAreaCubes() {
  const cube = (x, y, s, d) => path(`M${x} ${y}h${s}v${s}h${-s}z`, EDGE, 1.6, "#cfe0ee") + path(`M${x} ${y}l${d} ${-d}h${s}l${-d} ${d}z`, EDGE, 1.6, "#e6f0f8") + path(`M${x + s} ${y}l${d} ${-d}v${s}l${-d} ${d}z`, EDGE, 1.6, "#a9c4dc");
  const small = [0, 1].flatMap(row => [0, 1, 2, 3].map(col => cube(172 + col * 36, 50 + row * 42, 24, 9))).join("");
  return picture("Smaller pieces have a larger surface area",
    diagram("On the left is one cube with sides of 2 centimetres. Its surface area is 24 square centimetres. On the right the same solid is cut into 8 cubes with sides of 1 centimetre. Their total surface area is 48 square centimetres.",
      lab(70, 22, "1 lump") + lab(240, 22, "8 small pieces") +
      cube(36, 62, 56, 20) + small + arrow(120, 92, 158, 92) +
      lab(70, 150, "side 2 cm") + lab(242, 150, "side 1 cm") +
      lab(70, 180, "area 24 cm²") + lab(242, 180, "area 48 cm²"), 330, 192),
    "The volume is the same, but the area is doubled. Particles can collide with more of the solid each second.");
}

export function concentrationCollisions() {
  const flask = (x, spots, others) => `<rect x="${x}" y="34" width="132" height="132" rx="8" fill="#eef6fc" stroke="${EDGE}" stroke-width="2"/>` +
    spots.map(([a, b]) => dot(x + a, b, 10, BLUE, "#333")).join("") + others.map(([a, b]) => dot(x + a, b, 10, ORANGE, "#333")).join("");
  const same = [[30, 62], [98, 80], [54, 122], [104, 144]];
  return picture("More particles in the same volume",
    diagram("Two boxes of the same size. The low concentration box has 4 particles of one reactant and 4 of the other. The high concentration box has 4 of one reactant and 12 of the other, so the particles are closer together.",
      lab(78, 22, "low concentration", "middle", 16) + lab(242, 22, "high concentration", "middle", 16) +
      flask(12, same, [[78, 52], [24, 100], [106, 112], [28, 148]]) +
      flask(176, same, [[78, 52], [24, 100], [106, 112], [28, 148], [54, 52], [112, 52], [60, 90], [22, 126], [86, 106], [78, 146], [112, 66], [52, 152]]), 320, 178),
    "With more particles in the same volume, they collide more often, so the rate is higher.");
}

export function catalystProfile() {
  return picture("A catalyst lowers the activation energy",
    diagram("A reaction profile with energy on the vertical axis and progress of reaction on the horizontal axis. Two curves start at the same reactants and end at the same, lower, products. The curve without a catalyst has a high peak. The dashed curve with a catalyst has a lower peak. Arrows from the reactant level to each peak show the two activation energies.",
      path("M36 14V226H312", K, 2) +
      path("M46 130H92C130 130 130 40 170 40C210 40 208 190 246 190H306", BLUE, 3.6) +
      path("M92 130C130 130 132 92 170 92C208 92 208 190 246 190", ORANGE, 3.6, "none", 'stroke-dasharray="7 5"') +
      path("M92 130H190", "#8a949e", 1.4, "none", 'stroke-dasharray="3 4"') +
      arrow(156, 130, 156, 43, BLUE) + arrow(182, 130, 182, 95, ORANGE) +
      lab(206, 46, "without catalyst", "start", 15) + `<text x="166" y="180" fill="#8a3f06" font-size="15" text-anchor="middle" font-weight="600">with catalyst</text>` +
      lab(78, 152, "reactants", "middle", 15) + lab(278, 180, "products", "middle", 15) +
      turned(20, 120, "energy") + lab(174, 248, "progress of reaction", "middle", 16), 320, 256),
    "Each arrow is an activation energy. The catalyst gives a different pathway with a smaller one. The reactants and products do not change.");
}

export function equilibriumRates() {
  return picture("Equilibrium: the two rates become equal",
    diagram("A graph of rate against time. The rate of the forward reaction starts high and falls. The rate of the reverse reaction starts at zero and rises. The two lines meet and then stay level. From that time the system is at equilibrium.",
      path("M46 24V196H306", K, 2) +
      path("M46 44C90 108 136 122 206 122H300", BLUE, 3.6) + path("M46 196C90 134 136 122 206 122", ORANGE, 3.6) +
      path("M206 122V196", GREY, 1.5, "none", 'stroke-dasharray="5 4"') +
      lab(90, 52, "forward reaction", "start") + lab(84, 188, "reverse reaction", "start", 16) + lab(258, 110, "equal rates") +
      lab(260, 172, "equilibrium", "middle", 16) +
      turned(24, 110, "rate") + lab(176, 220, "time", "middle", 16), 320, 228),
    "At equilibrium both reactions are still happening, at the same rate, so the amounts stay the same.");
}

export function pressureEquilibrium() {
  const n2 = (x, y) => dot(x - 7, y, 8, BLUE, "#333") + dot(x + 7, y, 8, BLUE, "#333");
  const h2 = (x, y) => dot(x - 5, y, 6, WHITE, "#333") + dot(x + 5, y, 6, WHITE, "#333");
  const nh3 = (x, y) => dot(x, y - 10, 6, WHITE, "#333") + dot(x - 10, y + 6, 6, WHITE, "#333") + dot(x + 10, y + 6, 6, WHITE, "#333") + dot(x, y, 8, BLUE, "#333");
  const boxed = x => `<rect x="${x}" y="30" width="116" height="116" rx="8" fill="#eef6fc" stroke="${EDGE}" stroke-width="2"/>`;
  return picture("High pressure favours the side with fewer molecules",
    diagram("The equation N2 plus 3 H2 is reversible with 2 NH3. The left box holds 4 gas molecules: 1 nitrogen and 3 hydrogen. The right box holds 2 gas molecules of ammonia. An arrow shows that high pressure moves the equilibrium to the right.",
      lab(70, 20, "4 molecules") + lab(250, 20, "2 molecules") + boxed(12) + boxed(192) +
      n2(48, 62) + h2(98, 70) + h2(46, 116) + h2(94, 118) + nh3(230, 70) + nh3(270, 112) +
      arrow(134, 74, 186, 74) + arrow(186, 100, 134, 100, GREY) +
      lab(70, 170, "N₂ + 3H₂") + lab(160, 170, "⇌", "middle", 22) + lab(250, 170, "2NH₃") +
      lab(160, 200, "high pressure →"), 320, 210),
    "Raise the pressure and more ammonia forms, because that side has fewer gas molecules.");
}

// Moles and concentration (Combined and Triple).
const soft = (x, y, w, h, fill = "#eef6fc") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${EDGE}" stroke-width="2"/>`;

export function gasVolumes() {
  const balloon = (x, gas, mass, fill) => `<ellipse cx="${x}" cy="88" rx="44" ry="54" fill="${fill}" stroke="${EDGE}" stroke-width="2"/>` +
    path(`M${x - 6} 141l6 9l6-9z`, EDGE, 1.6, EDGE) + path(`M${x} 150q-8 14 0 28`, EDGE, 1.4) +
    lab(x, 93, gas, "middle", 20) + lab(x, 202, "1 mol") + lab(x, 224, mass);
  return picture("One mole of any gas has the same volume",
    diagram("Three balloons of the same size. They hold one mole of hydrogen, with a mass of 2 grams, one mole of oxygen, with a mass of 32 grams, and one mole of carbon dioxide, with a mass of 44 grams. Each has a volume of 24 cubic decimetres at room temperature and pressure.",
      balloon(56, "H₂", "2 g", "#eef6fc") + balloon(160, "O₂", "32 g", "#f7d9d5") + balloon(264, "CO₂", "44 g", "#e2e5e8") +
      lab(160, 22, "each is 24 dm³"), 320, 234),
    "Room temperature and pressure. The masses are different, but the volumes are the same.");
}

export function solutionMoles() {
  return picture("Moles in a solution",
    diagram("A 250 cubic centimetre flask of sodium hydroxide solution with a concentration of 1 mole per cubic decimetre. Below it, the volume in cubic decimetres is 0.25, the number of moles is 0.25 and the mass of sodium hydroxide is 10 grams.",
      path("M146 14h28v70c34 10 54 34 54 62c0 36-30 56-68 56s-68-20-68-56c0-28 20-52 54-62z", EDGE, 2.4, "#fff") +
      path("M96 134h128c3 6 4 8 4 12c0 36-30 56-68 56s-68-20-68-56c0-4 1-6 4-12z", "none", 0, "#cfe3f4") +
      path("M145 44h30", K, 2) +
      lab(160, 160, "NaOH") + lab(160, 182, "1 mol/dm³", "middle", 16) + lab(236, 49, "250 cm³") +
      ["250 cm³ = 0.25 dm³", "moles = concentration × volume", "moles = 1 × 0.25 = 0.25 mol", "mass = moles × Mᵣ", "mass = 0.25 × 40 = 10 g"]
        .map((line, n) => lab(160, 232 + n * 28, line, "middle", 17)).join(""), 320, 356),
    "Change cm³ to dm³ first. The Mᵣ of NaOH is 40.");
}

export function moleRoutes() {
  const card = (y, value) => soft(70, y, 180, 40) + lab(160, y + 26, value);
  return picture("Mass, moles and particles",
    diagram("Three boxes in a column: mass in grams, number of moles, and number of particles. From mass to moles, divide by the relative formula mass. From moles to mass, multiply by it. From moles to particles, multiply by 6.02 times ten to the power 23. From particles to moles, divide by it.",
      card(6, "mass in g") + card(116, "moles") + card(226, "particles") +
      arrow(130, 52, 130, 110) + arrow(190, 110, 190, 52, ORANGE) +
      arrow(130, 162, 130, 220) + arrow(190, 220, 190, 162, ORANGE) +
      lab(118, 78, "divide", "end", 16) + lab(118, 98, "by Mᵣ", "end", 16) + lab(202, 78, "multiply", "start", 16) + lab(202, 98, "by Mᵣ", "start", 16) +
      lab(118, 188, "multiply by", "end", 16) + lab(118, 208, "6.02 × 10²³", "end", 16) + lab(202, 188, "divide by", "start", 16) + lab(202, 208, "6.02 × 10²³", "start", 16), 320, 272),
    "Go through moles to get from a mass to a number of particles.");
}

export function massByRatio() {
  const card = (x, y, value, fill) => soft(x, y, 108, 40, fill) + lab(x + 54, y + 26, value);
  return picture("From one mass to another",
    diagram("For the equation 2 Mg plus O2 makes 2 MgO: 12 grams of magnesium is 0.5 moles. The ratio of magnesium to magnesium oxide is 2 to 2, so 0.5 moles of magnesium oxide forms. That is 20 grams.",
      lab(160, 20, "2Mg + O₂ → 2MgO") +
      lab(66, 52, "magnesium") + lab(254, 52, "magnesium oxide", "middle", 16) +
      card(12, 64, "12 g") + card(12, 156, "0.5 mol") + card(200, 156, "0.5 mol", "#fdf0e4") + card(200, 64, "20 g", "#fdf0e4") +
      arrow(66, 108, 66, 152) + arrow(124, 176, 196, 176) + arrow(254, 152, 254, 108) +
      lab(74, 135, "divide by 24", "start", 16) + lab(246, 135, "× 40", "end", 16) + lab(160, 166, "ratio", "middle", 16) + lab(160, 196, "2 : 2", "middle", 16), 320, 208),
    "Mass to moles, use the ratio, then moles back to mass.");
}

export function limitingParticles() {
  const mg = (x, y) => dot(x, y, 11, "#aab4bd", "#333");
  const o = (x, y) => dot(x, y, 9, RED, "#333");
  const o2 = (x, y) => o(x - 8, y) + o(x + 8, y);
  const mgo = (x, y) => mg(x - 8, y) + o(x + 10, y);
  return picture("The limiting reactant runs out first",
    diagram("Before the reaction there are 4 magnesium atoms and 4 oxygen molecules. After the reaction there are 4 units of magnesium oxide and 2 oxygen molecules left over. All the magnesium has been used up.",
      lab(72, 20, "before") + lab(248, 20, "after") + soft(10, 30, 124, 164) + soft(186, 30, 124, 164) +
      [0, 1, 2, 3].map(n => mg(42, 58 + n * 36) + o2(98, 58 + n * 36)).join("") +
      [0, 1, 2, 3].map(n => mgo(218, 58 + n * 36)).join("") + o2(276, 76) + o2(276, 148) +
      arrow(140, 112, 180, 112) +
      mg(30, 220) + lab(48, 225, "Mg", "start") + o2(122, 220) + lab(144, 225, "O₂", "start") +
      lab(248, 225, "O₂ left over", "middle", 16) + lab(160, 262, "2Mg + O₂ → 2MgO"), 320, 272),
    "Magnesium is used up, so it is the limiting reactant. Oxygen is in excess.");
}

export function concentrationBeakers() {
  const beaker = (x, spots) => path(`M${x} 40v140q0 10 10 10h100q10 0 10-10v-140`, EDGE, 2.4, "none") +
    `<rect x="${x + 2}" y="78" width="116" height="108" fill="#cfe3f4" opacity=".6"/>` +
    spots.map(([a, b]) => dot(x + a, b, 8, ORANGE, "#333")).join("");
  const few = [[28, 100], [88, 112], [52, 144], [24, 170], [96, 168]];
  const more = [...few, [58, 96], [96, 90], [20, 130], [76, 140], [62, 172]];
  return picture("Same volume, more solute",
    diagram("Two beakers holding 500 cubic centimetres of solution. The first has 25 grams of sugar dissolved in it and its concentration is 50 grams per cubic decimetre. The second has 50 grams of sugar and its concentration is 100 grams per cubic decimetre.",
      beaker(18, few) + beaker(182, more) +
      lab(78, 24, "25 g sugar") + lab(242, 24, "50 g sugar") +
      lab(78, 212, "500 cm³") + lab(242, 212, "500 cm³") +
      lab(78, 238, "50 g/dm³") + lab(242, 238, "100 g/dm³"), 320, 248),
    "Twice the mass of solute in the same volume gives twice the concentration.");
}

// Bonding, structure and cracking.
const ion = (x, y, symbol, r = 15, fill = "#f7d9d5") => dot(x, y, r, fill, "#333") + lab(x, y + 5, symbol, "middle", 14);

export function threeBonds() {
  const plus = (x, y) => ion(x, y, "+", 17, "#f7d9d5");
  const electron = (x, y) => dot(x, y, 4.5, BLUE);
  return picture("Three types of strong bond",
    diagram("Ionic bonding: a positive sodium ion and a negative chloride ion attract each other. Covalent bonding: two chlorine atoms share a pair of electrons. Metallic bonding: positive metal ions in rows, with delocalised electrons between them.",
      lab(160, 20, "ionic") + ion(130, 56, "Na⁺", 21) + ion(178, 56, "Cl⁻", 30, "#d9ecd9") +
      lab(160, 122, "covalent") + `<circle cx="133" cy="166" r="34" fill="none" stroke="${EDGE}" stroke-width="2"/><circle cx="187" cy="166" r="34" fill="none" stroke="${EDGE}" stroke-width="2"/>` +
      lab(121, 172, "Cl") + lab(199, 172, "Cl") + dot(160, 159, 4.5, K) + `<path d="M156 170l8 8m0-8l-8 8" stroke="${K}" stroke-width="2.4"/>` +
      lab(160, 236, "metallic") + [0, 1, 2, 3].map(c => plus(91 + c * 46, 268) + plus(91 + c * 46, 314)).join("") +
      [[114, 291], [160, 291], [206, 291], [68, 268], [114, 246], [206, 337], [252, 291], [137, 337], [68, 314]].map(([x, y]) => electron(x, y)).join("") +
      electron(96, 360) + lab(108, 365, "delocalised electron", "start", 16), 320, 376),
    "Ionic: ions attract. Covalent: atoms share electrons. Metallic: positive ions attract delocalised electrons.");
}

export function ionicTransfer() {
  const shells = (cx, cy, counts, mark) => counts.map((n, s) => {
    const r = 22 + s * 14;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${EDGE}" stroke-width="1.4"/>` +
      Array.from({length: n}, (_, i) => {
        const a = -Math.PI / 2 + i * 2 * Math.PI / (s === 0 ? 2 : 8);
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        return mark === "x" || (s === 2 && counts.borrowed === i) ? `<path d="M${x - 3.5} ${y - 3.5}l7 7m0-7l-7 7" stroke="${K}" stroke-width="1.8"/>` : dot(x, y, 3.8, K);
      }).join("");
  }).join("");
  const nucleus = (x, y, symbol) => lab(x, y + 5, symbol, "middle", 15);
  const brackets = (x, y, r, charge) => path(`M${x - r + 8} ${y - r}h-8v${2 * r}h8M${x + r - 8} ${y - r}h8v${2 * r}h-8`, K, 1.8) + lab(x + r + 4, y - r + 8, charge, "start", 16);
  const cl = Object.assign([2, 8, 7], {}), cli = Object.assign([2, 8, 8], {borrowed: 6});
  return picture("Sodium gives an electron to chlorine",
    diagram("Before: a sodium atom with electrons 2, 8, 1 and a chlorine atom with electrons 2, 8, 7. An arrow shows the outer electron of sodium moving to chlorine. After: a sodium ion, 2, 8, with a 1 plus charge, and a chloride ion, 2, 8, 8, with a 1 minus charge.",
      shells(78, 78, [2, 8, 1], "x") + nucleus(78, 78, "Na") + shells(236, 78, cl, "dot") + nucleus(236, 78, "Cl") +
      path("M84 26Q140 -4 196 48", ORANGE, 2.4) + path("M196 48l-11-3m11 3l-2-11", ORANGE, 2.4) +
      lab(78, 148, "2,8,1") + lab(236, 148, "2,8,7") + arrow(160, 164, 160, 196) +
      shells(74, 266, [2, 8], "x") + nucleus(74, 266, "Na") + brackets(74, 266, 46, "+") +
      shells(226, 266, cli, "dot") + nucleus(226, 266, "Cl") + brackets(226, 266, 60, "−") +
      lab(74, 348, "2,8") + lab(226, 348, "2,8,8"), 320, 358),
    "Both ions have a full outer shell. Opposite charges attract.");
}

export function weakForces() {
  const water = (x, y) => dot(x - 13, y + 10, 9, "#fff", "#333") + dot(x + 13, y + 10, 9, "#fff", "#333") + dot(x, y, 15, RED, "#333");
  const liquid = [[50, 56], [106, 66], [58, 112], [112, 122]];
  // [x, y, turn]: uneven places and different orientations in the gas.
  const gas = [[228, 62, 145], [296, 90, -70], [206, 136, 55], [272, 170, 200]];
  return picture("Boiling water",
    diagram("Left, water molecules close together in liquid water, with dashed lines showing weak forces between molecules. Right, after boiling, the molecules are far apart, turned in different directions, with faint dashed lines showing that the forces between them are now much weaker. Each molecule is still whole because the covalent bonds have not broken.",
      lab(80, 20, "liquid") + lab(248, 20, "gas") +
      path("M50 56L106 66L112 122L58 112Z", ORANGE, 2.4, "none", 'stroke-dasharray="5 5"') +
      path("M228 62L296 90L272 170L206 136Z", ORANGE, 2, "none", 'stroke-dasharray="5 5" opacity=".3"') +
      liquid.map(([x, y]) => water(x, y)).join("") + gas.map(([x, y, turn]) => `<g transform="rotate(${turn} ${x} ${y})">${water(x, y)}</g>`).join("") + arrow(146, 92, 184, 92) +
      lab(80, 170, "weak forces", "middle", 16).replace(`fill="${K}"`, `fill="${ORANGE}"`) +
      lab(160, 224, "molecules still whole", "middle", 15), 320, 232),
    "Boiling overcomes the weak forces between molecules. The strong covalent bonds do not break.");
}

export function crackingMolecules() {
  // Brown for the alkanes and green for the alkene; the arrow, conditions and plus sign stay black.
  const ALKANE = "#8a4b12", ALKENE = "#1d7a3a";
  const tint = (svg, colour) => svg.replaceAll(`fill="${K}"`, `fill="${colour}"`).replaceAll(BOND, colour);
  const letter = (x, y, value) => lab(x, y + 5.5, value, "middle", 16);
  const stick = (x1, y1, x2, y2) => path(`M${x1} ${y1}L${x2} ${y2}`, BOND, 1.8);
  const name = (y, word, formula, colour) => tint(lab(160, y, `${word}<tspan dx="18">${formula}</tspan>`), colour);
  // A straight-chain alkane with every bond drawn, centred on x = 160.
  const alkane = (n, y) => {
    const x0 = 160 - (n - 1) * 14;
    let out = letter(x0 - 28, y, "H") + stick(x0 - 21, y, x0 - 8, y) + letter(x0 + n * 28, y, "H") + stick(x0 + (n - 1) * 28 + 8, y, x0 + n * 28 - 7, y);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 28;
      out += letter(x, y, "C") + letter(x, y - 28, "H") + letter(x, y + 28, "H") + stick(x, y - 19, x, y - 9) + stick(x, y + 9, x, y + 19);
      if (i < n - 1) out += stick(x + 8, y, x + 20, y);
    }
    return out;
  };
  const ethene = y => letter(146, y, "C") + letter(174, y, "C") + stick(154, y - 3, 166, y - 3) + stick(154, y + 3, 166, y + 3) +
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => letter(160 + a * 34, y + b * 22, "H") + stick(160 + a * 21, y + b * 8, 160 + a * 28, y + b * 16)).join("");
  return picture("Cracking decane",
    diagram("Structural formulae. Decane, C10H22, a chain of ten carbon atoms with single bonds, is cracked using heat and a catalyst into octane, C8H18, a chain of eight carbon atoms, and ethene, C2H4, which has a double bond between its two carbon atoms.",
      name(18, "decane", "C₁₀H₂₂", ALKANE) + tint(alkane(10, 66), ALKANE) + arrow(160, 108, 160, 150) + lab(172, 134, "heat, catalyst", "start", 16) +
      name(176, "octane", "C₈H₁₈", ALKANE) + tint(alkane(8, 224), ALKANE) + lab(160, 282, "+", "middle", 22) + name(308, "ethene", "C₂H₄", ALKENE) + tint(ethene(350), ALKENE), 320, 386),
    "Octane is an alkane. Ethene is an alkene, with a C=C double bond.");
}

// Hydrocarbons, polymers, the atmosphere and using resources.
const ALKANE_BROWN = "#8a4b12";
// A thin wavy arrow from one point to another, for radiation. A short wavelength is drawn with tight waves.
const wave = (x1, y1, x2, y2, colour, wavelength = 16) => {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length;
  const points = [];
  for (let d = 0; d <= length - 14; d += 1) { const s = (wavelength < 14 ? 3.5 : 5) * Math.sin(d / wavelength * 2 * Math.PI); points.push([x1 + ux * d - uy * s, y1 + uy * d + ux * s]); }
  points.push([x2 - ux * 9, y2 - uy * 9]);
  return poly(points.map(p => p.map(v => Math.round(v * 10) / 10)), colour, 2) +
    `<path d="M${x2 - ux * 10 - uy * 5.5} ${y2 - uy * 10 + ux * 5.5}L${x2} ${y2}L${x2 - ux * 10 + uy * 5.5} ${y2 - uy * 10 - ux * 5.5}Z" fill="${colour}"/>`;
};

const displayedAlkane = (n, y, colourOf) => {
  const letter = (x, yy, value, colour) => lab(x, yy + 5.5, value, "middle", 16).replace(`fill="${K}"`, `fill="${colour}"`);
  const stick = (x1, y1, x2, y2, colour) => path(`M${x1} ${y1}L${x2} ${y2}`, colour, 1.8);
  const x0 = 160 - (n - 1) * 14, end = colourOf(0);
  let out = letter(x0 - 28, y, "H", end) + stick(x0 - 21, y, x0 - 8, y, end) + letter(x0 + n * 28, y, "H", end) + stick(x0 + (n - 1) * 28 + 8, y, x0 + n * 28 - 7, y, end);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 28, colour = colourOf(i);
    out += letter(x, y, "C", colour) + letter(x, y - 28, "H", colour) + letter(x, y + 28, "H", colour) + stick(x, y - 19, x, y - 9, colour) + stick(x, y + 9, x, y + 19, colour);
    if (i < n - 1) out += stick(x + 8, y, x + 20, y, colourOf(i + 1));
  }
  return out;
};

export function firstAlkanes() {
  // Methane is brown. Each added CH₂ gets a new colour and keeps it in the longer alkanes.
  const colours = [ALKANE_BROWN, ...ADDED];
  const rows = [["methane", "CH₄"], ["ethane", "C₂H₆"], ["propane", "C₃H₈"], ["butane", "C₄H₁₀"]];
  return picture("The first four alkanes",
    diagram("Structural formulae of methane, CH4, ethane, C2H6, propane, C3H8, and butane, C4H10. Each has one more CH2 than the one before, shown in a new colour, and all the bonds are single.",
      rows.map(([word, formula], i) => lab(160, 18 + i * 114, `${word}<tspan dx="18">${formula}</tspan>`) + displayedAlkane(i + 1, 66 + i * 114, n => colours[n])).join(""), 320, 444),
    "Each new colour is one more CH₂.");
}
export function chainLengthTrends() {
  const brown = () => ALKANE_BROWN;
  const plain = (y, value) => lab(160, y, value).replace('font-weight="600"', 'font-weight="400"');
  const heading = (y, value) => lab(160, y, value, "middle", 19).replace('font-weight="600"', 'font-weight="700"');
  return picture("Chain length and properties",
    diagram("A short alkane, propane, has a low boiling point, flows easily and ignites easily. A long alkane, decane, has a high boiling point, is viscous and is harder to ignite.",
      heading(20, "short chain") + displayedAlkane(3, 66, brown) +
      plain(126, "low boiling point") + plain(148, "flows easily") + plain(170, "ignites easily") +
      heading(216, "long chain") + displayedAlkane(10, 262, brown) +
      plain(322, "high boiling point") + plain(344, "viscous (thick)") + plain(366, "harder to ignite"), 320, 376),
    "Propane (C₃H₈) and decane (C₁₀H₂₂) are examples.");
}
export function polymerForces() {
  const chain = y => poly(Array.from({length: 13}, (_, i) => [22 + i * 23, y + (i % 2 ? -9 : 9)]), "#2b3238", 3) +
    Array.from({length: 13}, (_, i) => dot(22 + i * 23, y + (i % 2 ? -9 : 9), 7, "#4b545d", "#222")).join("");
  return picture("Forces in a polymer",
    diagram("Three long polymer chains lie side by side. Atoms within each chain are joined by strong covalent bonds. Dashed lines between the chains show intermolecular forces.",
      lab(160, 20, "strong covalent bonds along each chain", "middle", 15) + chain(48) + chain(124) + chain(200) +
      [79.5, 171.5, 263.5].map(x => path(`M${x} 68V104M${x} 144V180`, ORANGE, 2.4, "none", 'stroke-dasharray="5 4"')).join("") +
      lab(160, 238, "intermolecular forces between chains", "middle", 15).replace(`fill="${K}"`, `fill="${ORANGE}"`), 320, 248),
    "The molecules are very large, so the forces between them are relatively strong. Polymers are solid at room temperature.");
}

export function greenhouseEffect() {
  const SUN = "#c58a00", IR = "#c0453a";
  // Warm patches in the ground, as in the greenhouse effect animation.
  const patches = [[6, 26], [44, 40], [100, 18], [132, 46], [196, 30], [240, 44], [292, 22]];
  const molecule = ([x, y]) => dot(x, y, 7, GREY) + dot(x - 12, y, 6, RED) + dot(x + 12, y, 6, RED);
  return picture("The greenhouse effect",
    diagram("Short wavelength radiation from the Sun passes through the atmosphere and warms the Earth's surface. The warm surface gives out long wavelength infrared radiation. Greenhouse gases in the atmosphere absorb some of it and send it out in all directions, including back down, so the surface gets warmer.",
      dot(36, 36, 24, "#f6c945", "#a87400") + lab(36, 41, "Sun", "middle", 15) +
      `<rect x="0" y="100" width="320" height="70" fill="#dcebf7"/>` + lab(312, 119, "greenhouse", "end", 15) + lab(312, 136, "gases", "end", 15) +
      [[186, 142], [236, 152], [290, 156], [34, 134]].map(molecule).join("") +
      `<rect x="0" y="262" width="320" height="14" fill="#7d9b55"/><rect x="0" y="276" width="320" height="42" fill="#8a6646"/>` +
      patches.map(([x, w]) => `<rect x="${x}" y="262" width="${w}" height="14" fill="#c9a93c" opacity=".85"/><rect x="${x + 4}" y="276" width="${w - 6}" height="42" fill="#d2602a" opacity=".75"/>`).join("") +
      `<rect x="40" y="283" width="240" height="27" rx="6" fill="#fff" opacity=".93"/>` + lab(160, 302, "Earth's surface warms up", "middle", 16) +
      wave(62, 58, 98, 260, SUN, 9) + lab(92, 70, "from the Sun:", "start", 15) + lab(92, 87, "short wavelength", "start", 15) +
      wave(160, 260, 182, 160, IR, 30) + wave(194, 132, 232, 46, IR, 30) + wave(198, 160, 252, 258, IR, 30) +
      lab(318, 186, "infrared:", "end", 15) + lab(318, 203, "long", "end", 15) + lab(318, 220, "wavelength", "end", 15), 320, 318),
    "Some infrared radiation is sent back down, so the Earth's surface gets warmer.");
}
export function rustingTubes() {
  const glass = x => path(`M${x - 30} 52v128a30 30 0 0 0 60 0V52`, "none", 0, "#f7fbfd");
  // Drawn last, over the contents: walls, a flared rim and a shine down the glass.
  const walls = x => path(`M${x - 34} 48q4 0 4 5v127a30 30 0 0 0 60 0V53q0-5 4-5`, "#7c8894", 2.4) +
    path(`M${x - 22} 66V176q1 14 9 20`, "#fff", 4, "none", 'opacity=".85"');
  const water = (x, top) => path(`M${x - 29} ${top}q29 5 58 0V180a29 29 0 0 1-58 0Z`, "none", 0, "#c4dcf1") + path(`M${x - 29} ${top}q29 5 58 0`, "#7ca9d4", 1.6);
  // An iron nail: flat head, straight shaft and a sharp point, leaning in the tube.
  const nail = (x, rust) => `<g transform="rotate(14 ${x} 164)">` +
    path(`M${x - 5} 114h10v72l-5 16l-5-16Z`, "#3f464e", 1.4, "#8d969f") + path(`M${x - 1.5} 118v66`, "#d5dbe0", 2) +
    path(`M${x - 13} 108q13-4 26 0v5q-13 3-26 0Z`, "#3f464e", 1.4, "#a3abb3") +
    (rust ? [[-4, 150, 4, 8], [3, 166, 3.5, 10], [-2, 184, 4, 7], [2, 134, 3, 6], [-7, 110, 6, 3], [4, 194, 2.5, 5]].map(([a, y, w, h]) => `<ellipse cx="${x + a}" cy="${y}" rx="${w}" ry="${h}" fill="#a4501c"/><ellipse cx="${x + a + 1}" cy="${y - 1}" rx="${w / 2}" ry="${h / 2}" fill="#d67a2b"/>`).join("") : "") + `</g>`;
  // A cork bung, wider at the top, wedged in the mouth so that it touches both sides.
  const bung = x => path(`M${x - 36} 32h72l-7 34h-58Z`, "#8a5a2b", 1.6, "#cd9a5f") +
    [[-22, 40], [-8, 52], [6, 38], [18, 50], [-16, 60], [12, 61], [26, 39], [0, 46]].map(([a, y]) => dot(x + a, y, 1.6, "#9a6a37")).join("");
  const agent = x => [[-17, 190], [-4, 200], [10, 198], [19, 188], [-10, 186], [4, 185], [-1, 204]].map(([a, y]) => dot(x + a, y, 6.5, "#fff", "#8a939b")).join("");
  return picture("What iron needs to rust",
    diagram("Three test tubes, each with an iron nail. In the first, the nail is in water with air, and it rusts. In the second, the nail is in boiled water under a layer of oil, with a bung, so there is no air, and it does not rust. In the third, the nail is in dry air with a drying agent and a bung, so there is no water, and it does not rust.",
      lab(54, 20, "air, water") + lab(160, 20, "no air") + lab(266, 20, "no water") +
      glass(54) + water(54, 152) + nail(54, true) + walls(54) +
      glass(160) + water(160, 100) + path("M131 88q29 5 58 0v12q-29 5-58 0Z", "none", 0, "#e9c65a") + nail(160, false) + walls(160) + bung(160) +
      glass(266) + agent(266) + `<g transform="translate(0 -20)">${nail(266, false)}</g>` + walls(266) + bung(266) +
      lab(160, 82, "oil", "middle", 15) + lab(54, 238, "rusts") + lab(160, 238, "no rust") + lab(266, 238, "no rust") +
      lab(160, 262, "boiled water", "middle", 15) + lab(266, 262, "drying agent", "middle", 15), 320, 272),
    "Iron needs both air (oxygen) and water to rust.");
}
export function potableSteps() {
  const step = (y, words, fill) => box(60, y, 200, 46, words, fill);
  return picture("Making fresh water safe to drink",
    diagram("A flow chart. First choose a source of fresh water. Then pass it through filter beds to remove solid particles. Then sterilise it with chlorine, ozone or ultraviolet light to kill microbes. The result is potable water.",
      step(6, ["fresh water source"], "#cfe3f4") + arrow(160, 56, 160, 86) +
      step(90, ["filter beds"]) + lab(160, 156, "removes solids", "middle", 15) + arrow(160, 164, 160, 194) +
      step(198, ["sterilise"]) + lab(160, 264, "chlorine, ozone or UV: kills microbes", "middle", 15) + arrow(160, 272, 160, 302) +
      step(306, ["potable water"], "#cfe3f4"), 320, 358),
    "Potable water is safe to drink, but it is not pure: it still has dissolved substances.");
}

// Paths worked out from the repulsion between an alpha particle and a small positive nucleus, not drawn by eye.
const ALPHA_PATHS = ["M0 60L3 60L6 60L9 60L12 60L15 60L18 60L21 60L24 60L27 60L30 60L33 60L36 60L39 60L42 60L45 60L48 60L50.9 60L53.9 60L56.9 60L59.9 60L62.9 60L65.9 59.9L68.9 59.9L71.9 59.9L74.9 59.9L77.9 59.9L80.9 59.9L83.8 59.9L86.8 59.9L89.8 59.9L92.8 59.9L95.8 59.9L98.8 59.9L101.8 59.8L104.8 59.8L107.7 59.8L110.7 59.8L113.7 59.8L116.7 59.8L119.7 59.8L122.6 59.7L125.6 59.7L128.6 59.7L131.6 59.7L134.6 59.7L137.5 59.6L140.5 59.6L143.5 59.6L146.5 59.6L149.4 59.5L152.4 59.5L155.4 59.5L158.4 59.4L161.3 59.4L164.3 59.4L167.3 59.3L170.3 59.3L173.2 59.2L176.2 59.2L179.2 59.2L182.1 59.1L185.1 59.1L188.1 59L191.1 59L194 58.9L197 58.9L200 58.8L203 58.7L205.9 58.7L208.9 58.6L211.9 58.6L214.9 58.5L217.8 58.4L220.8 58.4L223.8 58.3L226.8 58.2L229.7 58.2L232.7 58.1L235.7 58L238.7 58L241.7 57.9L244.6 57.8L247.6 57.7L250.6 57.7L253.6 57.6L256.6 57.5L259.6 57.4L262.6 57.3L265.5 57.3L268.5 57.2L271.5 57.1L274.5 57L277.5 56.9L280.5 56.9L283.5 56.8L286.5 56.7L289.4 56.6L292.4 56.5L295.4 56.5L298.4 56.4L300 56.3", "M0 88L3 88L6 88L9 88L12 88L15 88L18 88L21 88L24 88L27 88L30 88L33 88L36 88L39 88L42 88L45 88L47.9 88L50.9 88L53.9 88L56.9 88L59.9 88L62.9 88L65.9 88L68.9 87.9L71.9 87.9L74.9 87.9L77.8 87.9L80.8 87.9L83.8 87.9L86.8 87.9L89.8 87.9L92.8 87.9L95.7 87.9L98.7 87.9L101.7 87.9L104.7 87.8L107.6 87.8L110.6 87.8L113.6 87.8L116.6 87.8L119.5 87.8L122.5 87.7L125.5 87.7L128.4 87.7L131.4 87.7L134.4 87.7L137.3 87.6L140.3 87.6L143.3 87.6L146.2 87.5L149.2 87.5L152.1 87.5L155.1 87.4L158.1 87.4L161 87.3L164 87.3L166.9 87.2L169.9 87.2L172.8 87.1L175.8 87L178.7 87L181.7 86.9L184.6 86.8L187.6 86.7L190.5 86.7L193.5 86.6L196.4 86.5L199.4 86.4L202.3 86.3L205.3 86.2L208.3 86.1L211.2 86L214.2 85.9L217.1 85.8L220.1 85.7L223.1 85.6L226 85.5L229 85.4L232 85.2L234.9 85.1L237.9 85L240.9 84.9L243.8 84.8L246.8 84.7L249.8 84.5L252.8 84.4L255.7 84.3L258.7 84.2L261.7 84L264.7 83.9L267.7 83.8L270.6 83.7L273.6 83.5L276.6 83.4L279.6 83.3L282.6 83.1L285.6 83L288.5 82.9L291.5 82.7L294.5 82.6L297.5 82.5L300 82.4", "M0 116L3 116L6 116L9 116L12 116L15 116L18 116L21 116L24 116L27 116L30 116L33 116L36 116L39 116L42 116L44.9 116L47.9 116L50.9 116L53.9 116L56.9 116L59.9 116L62.9 116L65.9 116L68.9 116L71.8 116L74.8 116L77.8 116L80.8 116L83.8 115.9L86.8 115.9L89.7 115.9L92.7 115.9L95.7 115.9L98.7 115.9L101.6 115.9L104.6 115.9L107.6 115.9L110.5 115.9L113.5 115.9L116.5 115.8L119.4 115.8L122.4 115.8L125.3 115.8L128.3 115.8L131.2 115.8L134.2 115.7L137.1 115.7L140 115.7L143 115.6L145.9 115.6L148.8 115.6L151.8 115.5L154.7 115.5L157.6 115.4L160.5 115.3L163.4 115.3L166.3 115.2L169.2 115.1L172.1 115L175 114.9L177.9 114.7L180.8 114.6L183.7 114.5L186.6 114.3L189.5 114.1L192.4 114L195.3 113.8L198.2 113.6L201.1 113.4L204 113.2L206.9 113L209.8 112.8L212.8 112.5L215.7 112.3L218.6 112.1L221.6 111.9L224.5 111.6L227.4 111.4L230.4 111.2L233.3 110.9L236.3 110.7L239.2 110.5L242.2 110.2L245.2 110L248.1 109.7L251.1 109.5L254 109.2L257 109L260 108.7L262.9 108.5L265.9 108.2L268.9 108L271.8 107.7L274.8 107.5L277.8 107.2L280.7 107L283.7 106.7L286.7 106.5L289.7 106.2L292.6 106L295.6 105.7L298.6 105.5L300 105.3", "M0 146.6L3 146.6L6 146.6L9 146.6L12 146.6L15 146.6L18 146.6L21 146.6L24 146.6L27 146.6L30 146.6L33 146.6L36 146.6L39 146.6L42 146.6L44.9 146.6L47.9 146.6L50.9 146.6L53.9 146.6L56.9 146.6L59.9 146.6L62.9 146.6L65.9 146.6L68.8 146.6L71.8 146.6L74.8 146.6L77.8 146.6L80.8 146.6L83.8 146.6L86.7 146.6L89.7 146.6L92.7 146.6L95.6 146.6L98.6 146.6L101.6 146.6L104.5 146.6L107.5 146.6L110.5 146.6L113.4 146.6L116.4 146.6L119.3 146.6L122.3 146.6L125.2 146.6L128.2 146.6L131.1 146.6L134 146.6L136.9 146.6L139.8 146.6L142.7 146.6L145.6 146.5L148.5 146.5L151.4 146.5L154.2 146.5L157 146.5L159.8 146.5L162.6 146.5L165.3 146.4L167.9 146.3L170.4 146.2L172.8 146L174.9 145.7L176.7 144.9L178.4 143.7L180.1 142.1L181.9 140.4L183.7 138.5L185.6 136.6L187.5 134.6L189.4 132.5L191.3 130.5L193.2 128.4L195.2 126.3L197.1 124.2L199.1 122.1L201.1 120L203.1 117.8L205 115.7L207 113.5L209 111.4L211 109.2L213 107.1L215 104.9L217 102.8L219 100.6L221 98.4L223 96.2L225 94.1L227.1 91.9L229.1 89.7L231.1 87.5L233.1 85.4L235.1 83.2L237.1 81L239.2 78.8L241.2 76.6L243.2 74.4L245.2 72.2L247.3 70.1L249.3 67.9L251.3 65.7L253.3 63.5L255.4 61.3L257.4 59.1L259.4 56.9L261.5 54.7L263.5 52.5L265.5 50.3L267.5 48.1L269.6 45.9L271.6 43.7L273.6 41.5L275.7 39.3L277.7 37.1L279.7 34.9L281.8 32.7L282.5 32", "M0 150.1L3 150.1L6 150.1L9 150.1L12 150.1L15 150.1L18 150.1L21 150.1L24 150.1L27 150.1L30 150.1L33 150.1L36 150.1L39 150.1L42 150.1L44.9 150.1L47.9 150.1L50.9 150.1L53.9 150.1L56.9 150.1L59.9 150.1L62.9 150.1L65.9 150.1L68.8 150.1L71.8 150.1L74.8 150.1L77.8 150.1L80.8 150.1L83.8 150.1L86.7 150.1L89.7 150.1L92.7 150.1L95.6 150.1L98.6 150.1L101.6 150.1L104.5 150.1L107.5 150.1L110.5 150.1L113.4 150.1L116.4 150.1L119.3 150.1L122.3 150.1L125.2 150.1L128.2 150.1L131.1 150.1L134 150.1L136.9 150.1L139.8 150.1L142.7 150.1L145.6 150.1L148.5 150.1L151.4 150.1L154.2 150.1L157 150.1L159.8 150.1L162.6 150.1L165.3 150.1L167.9 150.1L170.3 150.1L172.6 150.1L174.3 150.2L175.1 150.2L174.4 150.4L172.7 150.7L170.5 151.1L168.1 151.5L165.5 151.9L162.8 152.3L160.1 152.8L157.4 153.2L154.6 153.7L151.8 154.1L149 154.6L146.1 155.1L143.3 155.5L140.4 156L137.6 156.4L134.7 156.9L131.8 157.4L128.9 157.9L126 158.3L123.1 158.8L120.2 159.3L117.3 159.7L114.4 160.2L111.4 160.7L108.5 161.2L105.6 161.6L102.7 162.1L99.7 162.6L96.8 163.1L93.9 163.5L90.9 164L88 164.5L85.1 165L82.1 165.4L79.2 165.9L76.2 166.4L73.3 166.9L70.4 167.4L67.4 167.8L64.5 168.3L61.5 168.8L58.6 169.3L55.6 169.8L52.7 170.2L49.7 170.7L46.8 171.2L43.8 171.7L40.9 172.2L37.9 172.6L34.9 173.1L32 173.6L29 174.1L26.1 174.6L23.1 175L20.2 175.5L17.2 176L14.2 176.5L11.3 177L8.3 177.4L5.4 177.9L2.4 178.4L-0.6 178.9L-1 178.9", "M0 184L3 184L6 184L9 184L12 184L15 184L18 184L21 184L24 184L27 184L30 184L33 184L36 184L39 184L42 184L44.9 184L47.9 184L50.9 184L53.9 184L56.9 184L59.9 184L62.9 184L65.9 184L68.9 184L71.8 184L74.8 184L77.8 184L80.8 184L83.8 184.1L86.8 184.1L89.7 184.1L92.7 184.1L95.7 184.1L98.7 184.1L101.6 184.1L104.6 184.1L107.6 184.1L110.5 184.1L113.5 184.1L116.5 184.2L119.4 184.2L122.4 184.2L125.3 184.2L128.3 184.2L131.2 184.2L134.2 184.3L137.1 184.3L140 184.3L143 184.4L145.9 184.4L148.8 184.4L151.8 184.5L154.7 184.5L157.6 184.6L160.5 184.7L163.4 184.7L166.3 184.8L169.2 184.9L172.1 185L175 185.1L177.9 185.3L180.8 185.4L183.7 185.5L186.6 185.7L189.5 185.9L192.4 186L195.3 186.2L198.2 186.4L201.1 186.6L204 186.8L206.9 187L209.8 187.2L212.8 187.5L215.7 187.7L218.6 187.9L221.6 188.1L224.5 188.4L227.4 188.6L230.4 188.8L233.3 189.1L236.3 189.3L239.2 189.5L242.2 189.8L245.2 190L248.1 190.3L251.1 190.5L254 190.8L257 191L260 191.3L262.9 191.5L265.9 191.8L268.9 192L271.8 192.3L274.8 192.5L277.8 192.8L280.7 193L283.7 193.3L286.7 193.5L289.7 193.8L292.6 194L295.6 194.3L298.6 194.5L300 194.7", "M0 212L3 212L6 212L9 212L12 212L15 212L18 212L21 212L24 212L27 212L30 212L33 212L36 212L39 212L42 212L45 212L47.9 212L50.9 212L53.9 212L56.9 212L59.9 212L62.9 212L65.9 212L68.9 212.1L71.9 212.1L74.9 212.1L77.8 212.1L80.8 212.1L83.8 212.1L86.8 212.1L89.8 212.1L92.8 212.1L95.7 212.1L98.7 212.1L101.7 212.1L104.7 212.2L107.6 212.2L110.6 212.2L113.6 212.2L116.6 212.2L119.5 212.2L122.5 212.3L125.5 212.3L128.4 212.3L131.4 212.3L134.4 212.3L137.3 212.4L140.3 212.4L143.3 212.4L146.2 212.5L149.2 212.5L152.1 212.5L155.1 212.6L158.1 212.6L161 212.7L164 212.7L166.9 212.8L169.9 212.8L172.8 212.9L175.8 213L178.7 213L181.7 213.1L184.6 213.2L187.6 213.3L190.5 213.3L193.5 213.4L196.4 213.5L199.4 213.6L202.3 213.7L205.3 213.8L208.3 213.9L211.2 214L214.2 214.1L217.1 214.2L220.1 214.3L223.1 214.4L226 214.5L229 214.6L232 214.8L234.9 214.9L237.9 215L240.9 215.1L243.8 215.2L246.8 215.3L249.8 215.5L252.8 215.6L255.7 215.7L258.7 215.8L261.7 216L264.7 216.1L267.7 216.2L270.6 216.3L273.6 216.5L276.6 216.6L279.6 216.7L282.6 216.9L285.6 217L288.5 217.1L291.5 217.3L294.5 217.4L297.5 217.5L300 217.6", "M0 240L3 240L6 240L9 240L12 240L15 240L18 240L21 240L24 240L27 240L30 240L33 240L36 240L39 240L42 240L45 240L48 240L50.9 240L53.9 240L56.9 240L59.9 240L62.9 240L65.9 240.1L68.9 240.1L71.9 240.1L74.9 240.1L77.9 240.1L80.9 240.1L83.8 240.1L86.8 240.1L89.8 240.1L92.8 240.1L95.8 240.1L98.8 240.1L101.8 240.2L104.8 240.2L107.7 240.2L110.7 240.2L113.7 240.2L116.7 240.2L119.7 240.2L122.6 240.3L125.6 240.3L128.6 240.3L131.6 240.3L134.6 240.3L137.5 240.4L140.5 240.4L143.5 240.4L146.5 240.4L149.4 240.5L152.4 240.5L155.4 240.5L158.4 240.6L161.3 240.6L164.3 240.6L167.3 240.7L170.3 240.7L173.2 240.8L176.2 240.8L179.2 240.8L182.1 240.9L185.1 240.9L188.1 241L191.1 241L194 241.1L197 241.1L200 241.2L203 241.3L205.9 241.3L208.9 241.4L211.9 241.4L214.9 241.5L217.8 241.6L220.8 241.6L223.8 241.7L226.8 241.8L229.7 241.8L232.7 241.9L235.7 242L238.7 242L241.7 242.1L244.6 242.2L247.6 242.3L250.6 242.3L253.6 242.4L256.6 242.5L259.6 242.6L262.6 242.7L265.5 242.7L268.5 242.8L271.5 242.9L274.5 243L277.5 243.1L280.5 243.1L283.5 243.2L286.5 243.3L289.4 243.4L292.4 243.5L295.4 243.5L298.4 243.6L300 243.7"];
export function alphaScattering() {
  const tip = d => { const p = d.slice(1).split("L").map(s => s.split(" ").map(Number)), [a, b] = p.slice(-2); const t = Math.hypot(b[0] - a[0], b[1] - a[1]); return arrow(b[0] - (b[0] - a[0]) / t * 14, b[1] - (b[1] - a[1]) / t * 14, b[0], b[1], ORANGE); };
  return picture("What the alpha particles did",
    diagram("Alpha particles travel from the left towards one gold atom. Most pass straight through the atom. One passes near the nucleus and is deflected. One heads straight at the nucleus and bounces back.",
      `<circle cx="178" cy="150" r="108" fill="#f3f6f9" stroke="#aab4bd" stroke-width="1.4" stroke-dasharray="5 5"/>` +
      ALPHA_PATHS.map(d => path(d, ORANGE, 2) + tip(d)).join("") + dot(178, 150, 6, GROUP) +
      lab(178, 24, "gold atom") + lab(8, 24, "alpha", "start") + lab(8, 44, "particles", "start") + lab(196, 172, "nucleus", "start"), 320, 268),
    "Most went straight through, so the atom is mostly empty space. A few were deflected and a very few bounced back, so the nucleus is small and positive. The nucleus is drawn much too big.");
}
export function twoAtomModels() {
  const electron = (x, y) => dot(x, y, 7, BLUE) + path(`M${x - 3.5} ${y}h7`, "#fff", 1.8);
  const ring = [0, 60, 120, 180, 240, 300].map(a => [a, a % 120 ? 30 : 48]);
  return picture("The old model and the new model",
    diagram("Two models of the atom. The plum pudding model is a ball of positive charge with negative electrons spread through it. The nuclear model has a small positive nucleus at the centre, empty space, and electrons around it.",
      dot(80, 116, 64, "#f6c9c4", GROUP) + ring.map(([a, r]) => electron(80 + r * Math.cos(a * Math.PI / 180), 116 + r * Math.sin(a * Math.PI / 180))).join("") +
      `<circle cx="240" cy="116" r="64" fill="none" stroke="#aab4bd" stroke-width="1.4" stroke-dasharray="5 5"/>` + [20, 80, 140, 200, 260, 320].map(a => electron(240 + 64 * Math.cos(a * Math.PI / 180), 116 + 64 * Math.sin(a * Math.PI / 180))).join("") +
      dot(240, 116, 8, GROUP) + path("M236 116h8M240 112v8", "#fff", 1.8) +
      lab(80, 24, "plum pudding") + lab(240, 24, "nuclear") + lab(80, 210, "positive ball") + lab(240, 210, "small, positive") + lab(240, 230, "nucleus") +
      electron(118, 256) + lab(132, 262, "electron", "start"), 320, 272),
    "In the plum pudding model the positive charge is spread out. In the nuclear model it is in a tiny nucleus with most of the mass.");
}
export function sodiumShells() {
  const at = (r, n, last) => Array.from({length: n}, (_, i) => { const t = -Math.PI / 2 + i * 2 * Math.PI / n; return dot(110 + r * Math.cos(t), 122 + r * Math.sin(t), last ? 7 : 5, last ? "#f0a35c" : BLUE, last ? "#8c4a10" : "none"); }).join("");
  const shell = r => `<circle cx="110" cy="122" r="${r}" fill="none" stroke="#8a949e" stroke-width="1.4"/>`;
  return picture("Sodium: 2,8,1",
    diagram("A sodium atom with three shells around its nucleus. The first shell has 2 electrons, the second has 8 and the third, the outer shell, has 1.",
      shell(36) + shell(64) + shell(92) + at(36, 2) + at(64, 8) + at(92, 1, true) + dot(110, 122, 17, "#9a86b8", "#5b4a7a") + lab(110, 128, "Na", "middle", 15) +
      lab(182, 22, "1 outer electron:", "start") + lab(218, 100, "3 shells:", "start") + lab(218, 120, "Period 3", "start") + lab(182, 42, "Group 1", "start"), 320, 222),
    "Fill the shells from the nucleus outwards: 2, then 8, then the last 1.");
}
export function strongWeakAcid() {
  const beaker = x => path(`M${x} 44V214q0 12 12 12H${x + 128}q12 0 12 -12V44`, EDGE, 3) + `<rect x="${x + 2}" y="66" width="136" height="158" rx="10" fill="#e3f0f9"/>`;
  const H = (x, y) => dot(x, y, 10, "#fff", GROUP) + lab(x, y + 5, "H⁺", "middle", 12);
  const A = (x, y) => dot(x, y, 14, "#cfe0c8", "#3f6b3a") + lab(x, y + 5, "A⁻", "middle", 13);
  const HA = (x, y) => dot(x, y, 14, "#cfe0c8", "#3f6b3a") + dot(x + 21, y - 6, 10, "#fff", GROUP) + lab(x, y + 5, "A", "middle", 13) + lab(x + 21, y - 1, "H", "middle", 12);
  return picture("Same concentration, different strength",
    diagram("Two beakers with the same number of acid particles. In the strong acid every molecule has split into a hydrogen ion and a negative ion. In the weak acid only one of the six molecules has split.",
      beaker(8) + beaker(172) + lab(78, 26, "strong acid") + lab(242, 26, "weak acid") +
      [[34, 90], [104, 96], [70, 128], [120, 152], [36, 164], [84, 196]].map(p => A(...p)).join("") + [[68, 88], [127, 120], [32, 126], [84, 162], [126, 194], [40, 200]].map(p => H(...p)).join("") +
      [[196, 96], [262, 92], [226, 132], [194, 172], [250, 200]].map(p => HA(...p)).join("") + A(284, 134) + H(270, 164) +
      lab(78, 252, "all ionised") + lab(242, 252, "partly ionised"), 320, 262),
    "HA stands for any acid. Both beakers started with six molecules in the same volume. The strong acid has more hydrogen ions, so its pH is lower. Water molecules are not shown.");
}
export function aluminiumCell() {
  const anode = x => path(`M${x} 62h44v106h-44Z`, "#22272c", 1.6, "#4a5158") + path(`M${x + 22} 62V40`, BOND, 5);
  const bubbles = x => [[-7, 160], [-9, 140], [-6, 122], [51, 164], [53, 146], [50, 126]].map(([a, y]) => dot(x + a, y, 3.6, "#fff", "#8a939b")).join("");
  return picture("Extracting aluminium",
    diagram("A tank lined with carbon, which is the negative electrode. Three carbon blocks, the positive electrodes, dip into a molten mixture of aluminium oxide and cryolite. Oxygen bubbles form at the positive electrodes. Molten aluminium collects at the bottom of the tank.",
      path("M14 96h16v128h260V96h16v152H14Z", "#22272c", 1.6, "#4a5158") +
      path("M30 106H290V198H30Z", "none", 0, "#f3b06a") + path("M30 198H290V224H30Z", "#8a939b", 1, "#cfd6dc") +
      path("M76 40H244", BOND, 5) + [54, 138, 222].map(x => anode(x) + bubbles(x)).join("") +
      lab(160, 24, "positive electrodes (carbon)") + lab(160, 188, "aluminium oxide in molten cryolite", "middle", 15) + lab(160, 217, "molten aluminium", "middle", 16) +
      lab(160, 270, "negative electrode (carbon lining)"), 320, 280),
    "Aluminium forms at the negative electrode. Oxygen forms at the positive electrodes and reacts with the carbon, so they wear away.");
}
export function rfDistances() {
  const both = (x, y1, y2, c) => arrow(x, (y1 + y2) / 2, x, y1, c) + arrow(x, (y1 + y2) / 2, x, y2, c);
  return picture("Measuring for an Rf value",
    diagram("A finished chromatogram. The distance from the pencil start line to the middle of the spot is 3.0 centimetres. The distance from the start line to the solvent front is 6.0 centimetres.",
      `<rect x="100" y="16" width="120" height="256" fill="#fdfdfb" stroke="${EDGE}" stroke-width="1.6"/><rect x="101" y="40" width="118" height="231" fill="#e6f0f7"/>` +
      path("M101 40H219", BLUE, 2) + path("M106 240H214", "#6b7178", 2) + `<ellipse cx="160" cy="140" rx="11" ry="14" fill="#8a3fa0"/>` + path("M160 236v8M156 240h8", "#6b7178", 1.6) +
      both(130, 140, 240, "#7b35a8") + path("M130 140H146", "#7b35a8", 1.2) + both(196, 40, 240, BLUE) +
      lab(94, 186, "3.0 cm", "end") + lab(226, 146, "6.0 cm", "start") + lab(226, 45, "solvent", "start") + lab(226, 65, "front", "start") + lab(226, 245, "start line", "start"), 320, 284),
    "Rf = ⟦3.0|6.0⟧ = 0.5");
}
