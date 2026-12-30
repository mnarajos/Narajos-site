// Equations that GCSE Learn lessons teach. A line "[[equation:gpe]]" in the lesson text shows the equation for the first
// time: one quantity on each line with its symbol and unit, then the symbols with × signs. A line "[[reminder:gpe]]" shows
// it the next time, as AQA writes it, and says why there are no × signs. "[[recall:gpe]]" shows it again with no note. The rules are in "Physics equations in symbols",
// docs/learning-and-ui-standards.md.
//   result and terms: [quantity, symbol, unit]. A number in the equation has no symbol: ["0.5"].
//   A superscript 2 at the end of the symbol means that the quantity is squared.
//   over: true means that the first term is divided by the second.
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
  motor: {result: ["force", "F", "newtons (N)"], terms: [["magnetic flux density", "B", "tesla (T)"], ["current", "I", "amps (A)"], ["length", "l", "metres (m)"]]}
};

const MARKER = /^\[\[(equation|reminder|recall):([a-z0-9]+)\]\]$/;
const el = (tag, className, ...kids) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...kids); return node; };
// Each quantity keeps one colour in the card, the reminder and the worked example. Plain numbers have no colour.
const tones = equation => { let next = 0; return equation.terms.map(term => term[2] ? "eq-" + (++next) : "eq-number"); };
const symbolNode = (symbol, tone) => {
  const energy = /^E([pke])$/.exec(symbol);
  return energy ? el("span", "eq-symbol " + tone, "E", el("sub", "", energy[1])) : el("span", "eq-symbol " + tone, symbol);
};
const bare = symbol => symbol.replace("²", "");

function fraction(top, bottom, label) {
  const node = el("span", "frac", el("span", "", ...top), " ", el("span", "", ...bottom));
  node.setAttribute("role", "math");
  node.setAttribute("aria-label", label.replace(/ × /g, " times "));
  return node;
}

function symbolLine(equation, sign) {
  const tone = tones(equation), line = el("p", "eq-line"), [first, second] = equation.terms;
  line.setAttribute("data-no-frac", "");
  line.append(symbolNode(equation.result[1], "eq-0"), " = ");
  if (equation.over) {
    line.append(fraction([symbolNode(first[1], tone[0])], [symbolNode(second[1], tone[1])], first[1] + " over " + second[1]));
  } else equation.terms.forEach((term, index) => { if (index) line.append(sign); line.append(symbolNode(term[1], tone[index])); });
  return line;
}

function equationCard(equation) {
  const tone = tones(equation), rows = el("div", "eq-rows");
  rows.setAttribute("data-no-frac", "");
  [equation.result, ...equation.terms].forEach((quantity, index) => {
    const colour = index ? tone[index - 1] : "eq-0", sign = !index ? "" : index === 1 ? "=" : equation.over ? "÷" : "×";
    const name = el("span", "eq-name " + colour, quantity[0] + (/²$/.test(quantity[1]) ? "²" : ""));
    const words = el("span", "eq-words", name);
    if (quantity[2]) words.append(" (", symbolNode(quantity[1], colour), ") ", el("span", "eq-unit", (/²$/.test(quantity[1]) ? quantity[0] + " in " : "in ") + quantity[2]));
    rows.append(el("span", "eq-sign", sign), words);
  });
  return el("div", "equation-card", rows, el("p", "eq-label", "In symbols:"), symbolLine(equation, " × "));
}

function reminder(equation, note) {
  if (!note) return el("div", "equation-card equation-reminder", symbolLine(equation, " "));
  const symbols = equation.terms.map(term => term[1]);
  const text = el("p", "eq-note", equation.over ? "In algebra, a division is written as a fraction." : "In algebra, we leave out the × signs. So ");
  if (!equation.over) text.append(el("span", "eq-whole", symbols.join(" ")), " means ", el("span", "eq-whole", symbols.join(" × ") + "."));
  text.setAttribute("data-no-frac", "");
  return el("div", "equation-card equation-reminder", symbolLine(equation, " "), text);
}

/* Text in which ⟦top|bottom⟧ becomes a stacked fraction (its brackets are \\u27e6 and \\u27e7 in the patterns), with any symbols of the equation in their colours. */
function withFractions(text, toneOf) {
  const coloured = part => part.split(/( × )/).map(piece => toneOf(piece) ? symbolNode(piece, toneOf(piece)) : piece);
  return text.split(/(\u27e6[^\u27e7]+\u27e7)/).map(piece => {
    const parts = /^\u27e6([^|]+)\|([^\u27e7]+)\u27e7$/.exec(piece);
    return parts ? fraction(coloured(parts[1]), coloured(parts[2]), parts[1] + " over " + parts[2]) : piece;
  });
}

/* A line that finds one quantity of the equation: "Rearrange: e = ⟦F|k⟧", "e = ⟦6|20⟧" or "e = 0.3 m". */
function resultLine(line, equation) {
  const tone = tones(equation), found = /^(Rearrange: )?(\S+) = (.+)$/.exec(line);
  const toneOf = symbol => {
    if (bare(symbol) === bare(equation.result[1])) return "eq-0";
    const index = equation.terms.findIndex(term => term[2] && bare(term[1]) === bare(symbol));
    return index < 0 ? "" : tone[index];
  };
  if (!found || !toneOf(found[2])) return null;
  return [found[1] || "", symbolNode(found[2], toneOf(found[2])), " = ", ...withFractions(found[3], toneOf)];
}

/* Colours a line of working that matches the equation: "mass (m) = 2 kg", or the values put into it, "Ep = 2 × 10 × 4". */
function colourLine(line, equation) {
  const tone = tones(equation), named = /^([^=(]+) \(([^)]+)\)( = .*)$/.exec(line);
  if (named) {
    const index = equation.terms.findIndex(term => term[2] && bare(term[1]) === named[2]);
    if (index < 0 && named[2] !== equation.result[1]) return null;
    const colour = index < 0 ? "eq-0" : tone[index];
    return [el("span", "eq-name " + colour, named[1]), " (", symbolNode(named[2], colour), ")", ...withFractions(named[3], () => "")];
  }
  const values = /^(\S+) = ([\d.² ×]+?)( = .*)?$/.exec(line);
  const parts = values ? values[2].split(" × ") : [];
  if (!values || equation.over || values[1] !== equation.result[1] || parts.length !== equation.terms.length) return resultLine(line, equation);
  const out = [symbolNode(values[1], "eq-0"), " = "];
  parts.forEach((part, index) => { if (index) out.push(" × "); out.push(el("span", "eq-value " + tone[index], part)); });
  if (values[3]) out.push(values[3]);
  return out;
}

export const hasEquation = text => /\[\[(equation|reminder|recall):/.test(text || "");

/* Turns the text of one lesson part into paragraphs and equation cards. Text with no marker stays one paragraph. */
export function lessonParagraphs(text) {
  const nodes = [];
  let lines = [], equation = null;
  const flush = () => {
    if (!lines.length) return;
    const paragraph = document.createElement("p");
    let plain = [];
    const putPlain = more => { if (plain.length) paragraph.append(plain.join("\n") + (more ? "\n" : "")); plain = []; };
    lines.forEach(line => {
      const coloured = equation && colourLine(line, equation);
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
    equation = gcseEquations[marker[2]];
    if (!equation) throw new Error("Unknown equation in lesson text: " + marker[2]);
    nodes.push(marker[1] === "equation" ? equationCard(equation) : reminder(equation, marker[1] === "reminder"));
  });
  flush();
  return nodes;
}
