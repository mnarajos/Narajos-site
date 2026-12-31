// Equations that GCSE Learn lessons teach. A line "[[equation:gpe]]" in the lesson text shows the equation for the first
// time: one quantity on each line with its symbol and unit, then the symbols with × signs. A line "[[reminder:gpe]]" shows
// it the next time, as AQA writes it, and says why there are no × signs. "[[recall:gpe]]" shows it again with no note. The
// rules are in "Physics equations in symbols", docs/learning-and-ui-standards.md.
//   result and terms: [quantity, symbol, unit, options]. A number in the equation has no unit: ["0.5", "½"].
//     A superscript 2 at the end of the symbol means that the quantity is squared.
//     An equation that AQA gives only in words has "" for each symbol.
//     options: note (shown in place of the unit), tone (a colour number, to give two quantities the same colour) and
//     also (shorter names used for the quantity in the working).
//   over: true means that the last term is the bottom of a fraction. percent: true multiplies the fraction by 100%.
//   minus: true means that the terms are subtracted.
//   sides: [{terms}, {terms}] is for an equation with more than one quantity on each side.
export const gcseEquations = {
  ke: {result: ["kinetic energy", "Ek", "joules (J)"], terms: [["0.5", "½"], ["mass", "m", "kilograms (kg)"], ["speed", "v²", "metres per second (m/s)"]]},
  gpe: {result: ["gravitational potential energy", "Ep", "joules (J)"], terms: [["mass", "m", "kilograms (kg)"], ["gravitational field strength", "g", "newtons per kilogram (N/kg)"], ["height", "h", "metres (m)"]]},
  epe: {result: ["elastic potential energy", "Ee", "joules (J)"], terms: [["0.5", "½"], ["spring constant", "k", "newtons per metre (N/m)"], ["extension", "e²", "metres (m)"]]},
  shc: {result: ["change in thermal energy", "ΔE", "joules (J)"], terms: [["mass", "m", "kilograms (kg)"], ["specific heat capacity", "c", "joules per kilogram per degree Celsius (J/kg °C)"], ["temperature change", "Δθ", "degrees Celsius (°C)"]]},
  latent: {result: ["energy for a change of state", "E", "joules (J)"], terms: [["mass", "m", "kilograms (kg)"], ["specific latent heat", "L", "joules per kilogram (J/kg)"]]},
  powervi: {result: ["power", "P", "watts (W)"], terms: [["potential difference", "V", "volts (V)"], ["current", "I", "amps (A)"]]},
  poweri2r: {result: ["power", "P", "watts (W)"], terms: [["current", "I²", "amps (A)"], ["resistance", "R", "ohms (Ω)"]]},
  energypt: {result: ["energy transferred", "E", "joules (J)"], terms: [["power", "P", "watts (W)"], ["time", "t", "seconds (s)"]]},
  energyqv: {result: ["energy transferred", "E", "joules (J)"], terms: [["charge flow", "Q", "coulombs (C)"], ["potential difference", "V", "volts (V)"]]},
  charge: {result: ["charge flow", "Q", "coulombs (C)"], terms: [["current", "I", "amps (A)"], ["time", "t", "seconds (s)"]]},
  ohm: {result: ["potential difference", "V", "volts (V)"], terms: [["current", "I", "amps (A)"], ["resistance", "R", "ohms (Ω)"]]},
  density: {over: true, result: ["density", "ρ", "kilograms per cubic metre (kg/m³)"], terms: [["mass", "m", "kilograms (kg)"], ["volume", "V", "cubic metres (m³)"]]},
  weight: {result: ["weight", "W", "newtons (N)"], terms: [["mass", "m", "kilograms (kg)"], ["gravitational field strength", "g", "newtons per kilogram (N/kg)"]]},
  work: {result: ["work done", "W", "joules (J)"], terms: [["force", "F", "newtons (N)"], ["distance", "s", "metres (m)"]]},
  spring: {result: ["force", "F", "newtons (N)"], terms: [["spring constant", "k", "newtons per metre (N/m)"], ["extension", "e", "metres (m)"]]},
  distance: {result: ["distance travelled", "s", "metres (m)"], terms: [["speed", "v", "metres per second (m/s)"], ["time", "t", "seconds (s)"]]},
  acceleration: {over: true, result: ["acceleration", "a", "metres per second squared (m/s²)"], terms: [["change in velocity", "Δv", "metres per second (m/s)"], ["time taken", "t", "seconds (s)"]]},
  newton2: {result: ["resultant force", "F", "newtons (N)"], terms: [["mass", "m", "kilograms (kg)"], ["acceleration", "a", "metres per second squared (m/s²)"]]},
  momentum: {result: ["momentum", "p", "kilogram metres per second (kg m/s)"], terms: [["mass", "m", "kilograms (kg)"], ["velocity", "v", "metres per second (m/s)"]]},
  wave: {result: ["wave speed", "v", "metres per second (m/s)"], terms: [["frequency", "f", "hertz (Hz)"], ["wavelength", "λ", "metres (m)"]]},
  motor: {result: ["force", "F", "newtons (N)"], terms: [["magnetic flux density", "B", "tesla (T)"], ["current", "I", "amps (A)"], ["length", "l", "metres (m)"]]},
  // KS3 equations are in words only.
  ks3speed: {over: true, result: ["average speed", "", "metres per second (m/s)"], terms: [["total distance", "", "metres (m)"], ["total time", "", "seconds (s)"]]},
  ks3work: {result: ["work done", "", "joules (J)"], terms: [["force", "", "newtons (N)"], ["distance moved", "", "metres (m)"]]},
  ks3moment: {result: ["moment", "", "newton metres (N m)"], terms: [["force", "", "newtons (N)"], ["distance from the pivot", "", "metres (m)"]]},
  period: {over: true, result: ["period", "T", "seconds (s)"], terms: [["1", "1"], ["frequency", "f", "hertz (Hz)"]]},
  powertime: {over: true, result: ["power", "P", "watts (W)"], terms: [["energy transferred", "E", "joules (J)"], ["time", "t", "seconds (s)"]]},
  powerwork: {over: true, result: ["power", "P", "watts (W)"], terms: [["work done", "W", "joules (J)"], ["time", "t", "seconds (s)"]]},
  efficiency: {over: true, result: ["efficiency", "", "", {note: "no unit"}], terms: [["useful output energy transfer", "", "joules (J)"], ["total input energy transfer", "", "joules (J)"]]},
  efficiencypower: {over: true, result: ["efficiency", "", "", {note: "no unit"}], terms: [["useful power output", "", "watts (W)"], ["total power input", "", "watts (W)"]]},
  moment: {result: ["moment of a force", "M", "newton-metres (Nm)"], terms: [["force", "F", "newtons (N)"], ["distance", "d", "metres (m)", {note: "perpendicular distance from the pivot, in metres (m)"}]]},
  pressure: {over: true, result: ["pressure", "p", "pascals (Pa)"], terms: [["force", "F", "newtons (N)", {note: "at right angles to the surface, in newtons (N)"}], ["area", "A", "square metres (m²)"]]},
  column: {result: ["pressure", "p", "pascals (Pa)"], terms: [["height of the column", "h", "metres (m)"], ["density of the liquid", "ρ", "kilograms per cubic metre (kg/m³)", {also: ["density"]}], ["gravitational field strength", "g", "newtons per kilogram (N/kg)"]]},
  impulse: {over: true, result: ["force", "F", "newtons (N)"], terms: [["mass", "m", "kilograms (kg)"], ["change in velocity", "Δv", "metres per second (m/s)"], ["time taken", "Δt", "seconds (s)"]]},
  gaspv: {sides: [{terms: [["pressure", "p", "pascals (Pa)"], ["volume", "V", "cubic metres (m³)"]]}, {terms: [["constant", "constant"]]}]},
  suvat: {sides: [{minus: true, terms: [["final velocity", "v²", "metres per second (m/s)"], ["initial velocity", "u²", "metres per second (m/s)"]]}, {terms: [["2", "2"], ["acceleration", "a", "metres per second squared (m/s²)"], ["distance", "s", "metres (m)"]]}]},
  turns: {sides: [{over: true, terms: [["primary potential difference", "Vp", "volts (V)", {tone: 1}], ["secondary potential difference", "Vs", "volts (V)", {tone: 2}]]}, {over: true, terms: [["turns on the primary coil", "np", "", {tone: 1}], ["turns on the secondary coil", "ns", "", {tone: 2}]]}]},
  transformerpower: {sides: [{terms: [["secondary potential difference", "Vs", "volts (V)", {tone: 2}], ["secondary current", "Is", "amps (A)", {tone: 2}]]}, {terms: [["primary potential difference", "Vp", "volts (V)", {tone: 1}], ["primary current", "Ip", "amps (A)", {tone: 1}]]}]},
  lens: {over: true, result: ["magnification", "", "", {note: "no unit"}], terms: [["image height", "", "", {note: "both heights in the same unit"}], ["object height", ""]]},
  magnification: {over: true, result: ["magnification", "", "", {note: "no unit"}], terms: [["size of image", "", "", {note: "both sizes in the same unit"}], ["size of real object", ""]]},
  sav: {over: true, result: ["surface area to volume ratio", ""], terms: [["surface area", "", "square centimetres (cm²)"], ["volume", "", "cubic centimetres (cm³)"]]},
  masschange: {over: true, percent: true, result: ["percentage change in mass", "", "", {note: "as a percentage (%)", also: ["percentage change"]}], terms: [["change in mass", "", "grams (g)", {also: ["change"]}], ["starting mass", "", "grams (g)"]]},
  biomass: {over: true, percent: true, result: ["efficiency of biomass transfer", "", "", {note: "as a percentage (%)", also: ["efficiency"]}], terms: [["biomass transferred", "", "", {note: "to the next level, in kilograms (kg)"}], ["biomass available", "", "", {note: "at the previous level, in kilograms (kg)"}]]},
  moles: {over: true, result: ["number of moles", "", "moles (mol)", {also: ["moles", "moles of Mg"]}], terms: [["mass", "", "grams (g)"], ["relative formula mass (Mᵣ)", "", "", {note: "no unit", also: ["Mᵣ", "relative formula mass"]}]]},
  concentration: {over: true, result: ["concentration", "", "grams per cubic decimetre (g/dm³)"], terms: [["mass of solute", "", "grams (g)", {also: ["mass"]}], ["volume of solution", "", "cubic decimetres (dm³)", {also: ["volume"]}]]},
  molarity: {over: true, result: ["concentration", "", "moles per cubic decimetre (mol/dm³)"], terms: [["number of moles", "", "moles (mol)", {also: ["moles"]}], ["volume of solution", "", "cubic decimetres (dm³)", {also: ["volume"]}]]},
  gasvolume: {result: ["volume of gas", "", "cubic decimetres (dm³)", {also: ["volume"]}], terms: [["number of moles", "", "moles (mol)", {also: ["moles"]}], ["24", ""]]},
  percentmass: {over: true, percent: true, result: ["percentage by mass", "", "", {note: "as a percentage (%)"}], terms: [["Aᵣ × number of atoms", "", "", {note: "for the element"}], ["Mᵣ of the compound", ""]]},
  percentyield: {over: true, percent: true, result: ["percentage yield", "", "", {note: "as a percentage (%)"}], terms: [["mass of product made", "", "grams (g)"], ["maximum theoretical mass", "", "grams (g)"]]},
  atomeconomy: {over: true, percent: true, result: ["atom economy", "", "", {note: "as a percentage (%)"}], terms: [["Mᵣ of the desired product", ""], ["total Mᵣ of all the reactants", ""]]},
  bondenergy: {minus: true, result: ["overall energy change", "", "kilojoules per mole (kJ/mol)"], terms: [["energy to break bonds", "", "kilojoules per mole (kJ/mol)"], ["energy released making bonds", "", "kilojoules per mole (kJ/mol)"]]},
  rate: {over: true, result: ["mean rate of reaction", "", "", {note: "in g/s, cm³/s or mol/s", also: ["mean rate"]}], terms: [["quantity used or formed", "", "", {note: "of a reactant or a product, in g, cm³ or mol", also: ["volume of gas"]}], ["time taken", "", "seconds (s)"]]},
  rf: {over: true, result: ["Rf value", "", "", {note: "no unit", also: ["Rf"]}], terms: [["distance moved by substance", "", "", {note: "both distances in the same unit"}], ["distance moved by solvent", ""]]},
  // A-level Biology (shown by alevel-equation-cards.js). Wording follows the AQA 7402 specification.
  pvr: {result: ["pulmonary ventilation rate (PVR)", "", "dm³ min⁻¹"], terms: [["tidal volume", "", "dm³"], ["breathing rate", "", "breaths min⁻¹"]]},
  cardiac: {result: ["cardiac output (CO)", "", "dm³ min⁻¹"], terms: [["stroke volume", "", "dm³"], ["heart rate", "", "beats min⁻¹"]]},
  npp: {minus: true, result: ["net primary production", "NPP", "kJ m⁻² year⁻¹"], terms: [["gross primary production", "GPP", "kJ m⁻² year⁻¹"], ["respiratory losses", "R", "kJ m⁻² year⁻¹"]]},
  consumer: {minus: true, bracket: true, result: ["net production of consumers", "N", "kJ m⁻² year⁻¹"], terms: [["ingested food", "I", "kJ m⁻² year⁻¹"], ["faeces and urine", "F", "kJ m⁻² year⁻¹"], ["respiration", "R", "kJ m⁻² year⁻¹"]]},
  transfer: {over: true, percent: true, result: ["percentage efficiency of energy transfer", "", "", {note: "as a percentage (%)"}], terms: [["net production of a trophic level", "", "kJ m⁻² year⁻¹"], ["net production of the level before", "", "kJ m⁻² year⁻¹"]]},
  diversity: {over: true, result: ["index of diversity (d)", "", "", {note: "no unit"}], terms: [["N (N − 1)", "", "", {note: "N is the total number of organisms of all species"}], ["Σn (n − 1)", "", "", {note: "n is the number of organisms of one species; Σ means add up every species"}]]},
  mitotic: {over: true, result: ["mitotic index", "", "", {note: "no unit"}], terms: [["number of cells in mitosis", ""], ["total number of cells counted", ""]]},
  recapture: {over: true, result: ["estimated population", ""], terms: [["number marked first", ""], ["number caught second", ""], ["number marked in second sample", ""]]},
  pigment: {over: true, result: ["Rf value", "", "", {note: "no unit"}], terms: [["distance moved by the pigment", "", "", {note: "both distances from the origin, in the same unit"}], ["distance moved by the solvent", ""]]},
  // Human Biology (shown by human-biology/equation-cards.js).
  hbmagnification: {over: true, result: ["magnification", "", "", {note: "no unit"}], terms: [["image size", "", "", {note: "both sizes in the same unit"}], ["actual size", ""]]},
  hbheartrate: {over: true, times: "× 60", result: ["heart rate", "", "beats per minute"], terms: [["number of beats", ""], ["time", "", "seconds (s)"]]},
  hbcardiac: {result: ["cardiac output", "", "dm³ per minute"], terms: [["stroke volume", "", "dm³"], ["heart rate", "", "beats per minute"]]},
  hbventilation: {result: ["pulmonary ventilation", "", "dm³ per minute"], terms: [["tidal volume", "", "dm³"], ["breathing rate", "", "breaths per minute"]]},
  bmi: {over: true, result: ["body mass index (BMI)", "", "kg/m²"], terms: [["mass", "", "kilograms (kg)"], ["height²", "", "", {note: "height in metres (m), multiplied by itself"}]]}
};

const MARKER = /^\[\[(equation|reminder|recall):([a-z0-9]+)\]\]$/;
const el = (tag, className, ...kids) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...kids); return node; };
const isNumber = term => /^[\d.]+$/.test(term[0]) || term[0] === "constant";
const options = term => term[3] || {};

/* Every equation becomes two sides. Each quantity keeps one colour in the card, the reminder and the working, and the
   quantity on its own before "=" is dark. Plain numbers have no colour. */
function sidesOf(equation) {
  const sides = equation.sides || [{terms: [equation.result]}, {terms: equation.terms, over: equation.over, minus: equation.minus, bracket: equation.bracket, percent: equation.percent, times: equation.times}];
  let next = 0;
  return sides.map((side, index) => ({...side, terms: side.terms.map(term => ({
    name: term[0], symbol: term[1], unit: term[2], ...options(term),
    tone: isNumber(term) ? "eq-number" : !equation.sides && !index ? "eq-0" : "eq-" + (options(term).tone || ++next)
  }))}));
}
const inWords = equation => !sidesOf(equation)[0].terms[0].symbol;
const bare = symbol => symbol.replace("²", "");
function letters(symbol) {
  const parts = /^([EVIn])([pkes])$/.exec(symbol);
  return parts ? [parts[1], el("sub", "", parts[2])] : [symbol];
}
const symbolNode = (symbol, tone) => el("span", "eq-symbol " + tone, ...letters(symbol));

function fraction(top, bottom, label) {
  const node = el("span", "frac", el("span", "", ...top), " ", el("span", "", ...bottom));
  node.setAttribute("role", "math");
  node.setAttribute("aria-label", label.replace(/ × /g, " times ").replace(/ − /g, " minus "));
  return node;
}

/* The whole equation on one line, in symbols or, if it has none, in words. */
function equationLine(equation, sign) {
  const words = inWords(equation), line = el("p", "eq-line" + (words ? " eq-line-words" : ""));
  line.setAttribute("data-no-frac", "");
  const show = term => words ? el("span", "eq-name " + term.tone, term.name) : symbolNode(term.symbol, term.tone);
  const said = term => words ? term.name : term.symbol;
  const join = (terms, between) => terms.flatMap((term, index) => index ? [between, show(term)] : [show(term)]);
  sidesOf(equation).forEach((side, index) => {
    if (index) line.append(" = ");
    if (side.over) line.append(fraction(join(side.terms.slice(0, -1), sign), [show(side.terms.at(-1))], side.terms.slice(0, -1).map(said).join(" × ") + " over " + said(side.terms.at(-1))));
    else if (side.bracket) line.append(show(side.terms[0]), " − (", ...join(side.terms.slice(1), " + "), ")");
    else line.append(...join(side.terms, side.minus ? " − " : sign));
    if (side.percent || side.times) line.append(" " + (side.times || "× 100%"));
  });
  return line;
}

function equationCard(equation) {
  const rows = el("div", "eq-rows");
  rows.setAttribute("data-no-frac", "");
  const quantity = term => {
    const squared = /²$/.test(term.symbol || ""), content = el("span", "eq-words", el("span", "eq-name " + term.tone, term.name + (squared ? "²" : "")));
    if (term.tone !== "eq-number" && term.symbol) content.append(" (", symbolNode(term.symbol, term.tone), ")");
    const unit = term.note || (term.unit ? (squared ? term.name + " in " : "in ") + term.unit : "");
    if (unit) content.append(" ", el("span", "eq-unit", unit));
    return content;
  };
  // The × or − starts level with the first quantity on its side, so each side reads as one block.
  const product = (terms, sign) => el("span", "eq-block", ...terms.map((term, index) => index ? el("span", "eq-next", el("span", "eq-sign", sign), quantity(term)) : quantity(term)));
  sidesOf(equation).forEach((side, index) => {
    let content = product(side.terms, side.minus ? "−" : "×");
    if (side.bracket) {
      const inside = product(side.terms.slice(1), "+");
      inside.classList.add("eq-bracket");
      content = el("span", "eq-block", quantity(side.terms[0]), el("span", "eq-next", el("span", "eq-sign", "−"), inside));
    }
    if (side.over) {
      // A division is always a stacked fraction, never a division sign (docs/learning-and-ui-standards.md).
      const stack = el("span", "eq-stack", el("span", "eq-top", product(side.terms.slice(0, -1), "×")), el("span", "eq-said", " divided by "), el("span", "eq-bottom", quantity(side.terms.at(-1))));
      content = el("span", "eq-fraction", stack);
      if (side.percent || side.times) content.append(el("span", "eq-percent", side.times || "× 100%"));
    }
    rows.append(el("span", "eq-sign" + (side.over ? " eq-middle" : ""), index ? "=" : ""), content);
  });
  const card = el("div", "equation-card", rows);
  if (!inWords(equation)) card.append(el("p", "eq-label", "In symbols:"), equationLine(equation, " × "));
  return card;
}

function reminder(equation, withNote) {
  const card = el("div", "equation-card equation-reminder", equationLine(equation, inWords(equation) ? " × " : " "));
  const product = sidesOf(equation).map(side => side.minus ? [] : side.over ? side.terms.slice(0, -1) : side.terms).find(terms => terms.length > 1);
  if (!withNote || inWords(equation) || !product) return card;
  const joined = between => product.flatMap((term, index) => index ? [between, ...letters(term.symbol)] : letters(term.symbol));
  const meaning = el("p", "eq-note", "So ", el("span", "eq-whole", ...joined(" ")), " means ", el("span", "eq-whole", ...joined(" × "), "."));
  meaning.setAttribute("data-no-frac", "");
  card.append(el("p", "eq-note", "In algebra, we leave out the × signs."), meaning);
  return card;
}

/* Colours the working that follows an equation. It knows the quantities by symbol or name, and it remembers how the last
   line was arranged, so "e = ⟦F|k⟧" gives the numbers in "e = ⟦6|20⟧" the colours of F and k. */
function lineColourer(equation) {
  const sides = sidesOf(equation), terms = sides.flatMap(side => side.terms), arranged = {};
  const toneOf = text => {
    const same = terms.find(term => term.tone !== "eq-number" && (term.symbol && bare(term.symbol) === bare(text) || [term.name, ...(term.also || [])].some(name => name.toLowerCase() === text.toLowerCase())));
    return same ? same.tone : "";
  };
  const shape = (top, bottom) => ({top, bottom});
  if (!equation.sides && !equation.minus) {
    const found = sides[1].terms.map(term => term.tone);
    arranged["eq-0"] = equation.over ? shape(found.slice(0, -1), found.slice(-1)) : shape(found, []);
  }
  const numeric = text => /^[−\d][\d.\s²−]*$/.test(text);
  const pieces = text => {
    const split = text.split(" × ");
    if (split.length > 1) return split;
    const letters = text.split(/\s/);
    return letters.length > 1 && letters.every(toneOf) ? letters : split;
  };
  const show = (text, tones) => {
    const between = text.includes(" × ") ? " × " : " ";
    return pieces(text).flatMap((piece, index) => {
      const tone = numeric(piece) ? tones && tones[index] : toneOf(piece);
      const node = !tone ? piece : numeric(piece) ? el("span", "eq-value " + tone, piece) : terms.some(term => term.symbol && bare(term.symbol) === bare(piece)) ? symbolNode(piece, tone) : el("span", "eq-name " + tone, piece);
      return index ? [between, node] : [node];
    });
  };
  const tonesIn = text => pieces(text).map(piece => /^[\d.]+$/.test(piece) ? "eq-number" : toneOf(piece));
  return line => {
    const parts = /^(Rearrange: )?([^=(]+?)(?: \(([^)]+)\))? = (.+)$/.exec(line);
    if (!parts) return null;
    const [, lead, subject, symbol, right] = parts, tone = toneOf(symbol || subject);
    if (!tone) return null;
    const isSymbol = terms.some(term => term.symbol && bare(term.symbol) === bare(symbol || subject));
    const out = [lead || ""];
    if (symbol) out.push(el("span", "eq-name " + tone, subject), " (", isSymbol ? symbolNode(symbol, tone) : symbol, ") = ");
    else out.push(isSymbol ? symbolNode(subject, tone) : el("span", "eq-name " + tone, subject), " = ");
    const key = symbol || subject;
    right.split(/( = |\u27e6[^\u27e7]+\u27e7)/).filter(Boolean).forEach((piece, index) => {
      const marked = /^\u27e6([^|]+)\|([^\u27e7]+)\u27e7$/.exec(piece);
      const top = marked ? marked[1] : piece, bottom = marked ? marked[2] : "";
      const topTones = tonesIn(top), bottomTones = bottom ? tonesIn(bottom) : [];
      const all = [...topTones, ...bottomTones];
      if (!index && all.every(Boolean) && all.some(item => item !== "eq-number")) arranged[key] = arranged[tone] = shape(topTones, bottomTones);
      const last = symbol ? null : arranged[key] || arranged[tone];
      const fits = last && last.top.length === topTones.length && last.bottom.length === bottomTones.length && all.length > 1;
      if (marked) out.push(fraction(show(top, fits && last.top), show(bottom, fits && last.bottom), top + " over " + bottom));
      else out.push(...(pieces(piece).length > 1 ? show(piece, fits && last.top) : [piece]));
    });
    return out;
  };
}

export const cardFor = id => equationCard(gcseEquations[id]);

export const hasEquation = text => /\[\[(equation|reminder|recall):/.test(text || "");

/* Turns the text of one lesson part into paragraphs and equation cards. Text with no marker stays one paragraph. */
export function lessonParagraphs(text) {
  const nodes = [];
  let lines = [], colourLine = null;
  const flush = () => {
    if (!lines.length) return;
    const paragraph = document.createElement("p");
    let plain = [];
    const putPlain = more => { if (plain.length) paragraph.append(plain.join("\n") + (more ? "\n" : "")); plain = []; };
    lines.forEach(line => {
      const coloured = colourLine && colourLine(line);
      if (!coloured) { plain.push(line); return; }
      putPlain(true);
      const working = el("span", "eq-working", ...coloured);
      working.setAttribute("data-no-frac", "");
      paragraph.append(working);
    });
    putPlain(false);
    nodes.push(paragraph);
    lines = [];
  };
  text.split("\n").forEach(line => {
    const marker = MARKER.exec(line.trim());
    if (!marker) { lines.push(line); return; }
    flush();
    const equation = gcseEquations[marker[2]];
    if (!equation) throw new Error("Unknown equation in lesson text: " + marker[2]);
    nodes.push(marker[1] === "equation" ? equationCard(equation) : reminder(equation, marker[1] === "reminder"));
    colourLine = lineColourer(equation);
  });
  flush();
  return nodes;
}
