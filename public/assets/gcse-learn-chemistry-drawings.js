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
    diagram("A graph of the volume of gas in cubic centimetres against time in seconds, split into three stages by dashed lines. In the first stage the curve is steep: the reaction is fast at first. In the second the curve becomes less steep: the reaction is slowing down. In the third it is flat at 60 cubic centimetres: the reaction has ended.",
      path(`M${X(20)} 8V216M${X(75)} 8V216`, "#8a949e", 1.6, "none", 'stroke-dasharray="6 5"') +
      path("M56 48V216H300", K, 2) +
      [0, 20, 40, 60].map(v => path(`M51 ${Y(v)}H56`, K, 1.5) + lab(46, Y(v) + 5, v, "end", 15)).join("") +
      [0, 20, 40, 60, 80, 100].map(t => path(`M${X(t)} 216v5`, K, 1.5) + lab(X(t), 237, t, "middle", 15)).join("") +
      path(`M${X(0)} ${Y(0)}C${X(10)} ${Y(30)} ${X(22)} ${Y(46)} ${X(40)} ${Y(54)}C${X(55)} ${Y(59.5)} ${X(65)} ${Y(60)} ${X(80)} ${Y(60)}H${X(100)}`, BLUE, 3.6) +
      stage(80, "fast", "at first") + stage(170, "slowing", "down") + stage(270, "reaction", "ended") +
      turned(16, 132, "volume of gas in cm³") + lab(176, 258, "time in s", "middle", 16), 320, 266),
    "The line is flat when one of the reactants has been used up.");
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

export function successfulCollision() {
  const ball = (x, y, fill) => dot(x, y, 14, fill, "#333");
  const panel = (y, speed, result) => ball(46, y, BLUE) + arrow(64, y, 64 + speed, y) + ball(154, y, ORANGE) + arrow(136, y, 136 - speed, y) + result;
  return picture("Not every collision causes a reaction",
    diagram("Two collisions. In the first, two slow particles hit each other and bounce apart, so there is no reaction. In the second, two fast particles hit each other with at least the activation energy and join together, so there is a reaction.",
      lab(100, 24, "too little energy") +
      panel(52, 18, arrow(184, 52, 214, 52, GREY) + ball(248, 52, BLUE) + ball(286, 52, ORANGE)) + lab(266, 92, "bounce apart") +
      path("M20 110H300", "#c5ced6", 1) +
      lab(100, 138, "enough energy") +
      panel(166, 32, arrow(184, 166, 214, 166, GREY) + ball(254, 166, BLUE) + ball(280, 166, ORANGE)) + lab(266, 206, "react"), 320, 216),
    "A successful collision has at least the activation energy. Longer arrows show faster particles.");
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
