export const ink = "#263e4a";
export const teal = "#23656c";
export const rust = "#98451e";
export const blue = "#23558c";
// Oxygen is red wherever a gas is drawn or labelled by its identity (see docs/visual-conventions.md).
export const red = "#b23a2f";
export const violet = "#69447f";

export function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

export function line(x1, y1, x2, y2, color = ink, width = 2, dash = "") {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
}

export function arrow(x1, y1, x2, y2, color = teal, width = 2.5) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 7 + width;
  const x = x2 - size * Math.cos(angle);
  const y = y2 - size * Math.sin(angle);
  const dx = size * .45 * Math.sin(angle);
  const dy = size * .45 * Math.cos(angle);
  // The shaft stops at the base of the head, so the arrow ends in a clean point.
  // A very short arrow is drawn as its head alone, so the shaft never points backwards.
  const shaft = Math.hypot(x2 - x1, y2 - y1) > size ? line(x1, y1, x, y, color, width) : "";
  return shaft +
    `<path d="M${x2} ${y2} L${x + dx} ${y - dy} L${x - dx} ${y + dy} Z" fill="${color}"/>`;
}

// Water moving by osmosis is always a blue wavy arrow (docs/diagram-standard.md). The head is a clean point at (x2, y).
export const waterBlue = "#1f6fc4";
export function waterArrow(x1, x2, y, width = 2.2) {
  const way = Math.sign(x2 - x1), body = Math.abs(x2 - x1) - 10, waves = Math.max(1, Math.round(body / 13));
  let d = `M${x1} ${y}`;
  for (let t = 1; t <= body; t++) d += `L${x1 + way * t} ${(y + 3.4 * Math.sin(2 * Math.PI * waves * t / body)).toFixed(1)}`;
  const base = x2 - way * 10;
  return `<path d="${d}" fill="none" stroke="${waterBlue}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${base} ${y - 5}L${x2} ${y}L${base} ${y + 5}Z" fill="${waterBlue}"/>`;
}

export function text(x, y, value, color = ink, size = 16, anchor = "middle") {
  return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="650">${value}</text>`;
}

export function circle(x, y, r, fill, stroke = ink, width = 1.5) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}

export function diagram(description, drawing, width = 320, height = 170) {
  return `<svg role="img" aria-label="${description}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${drawing}</svg>`;
}

export function picture(title, drawing, note) {
  const figure = node("figure", "", "catchup-picture");
  const caption = node("figcaption");
  caption.append(node("strong", title));
  if (note) caption.append(node("span", note));
  const image = node("div", "", "catchup-drawing");
  image.innerHTML = drawing;
  figure.append(image, caption);
  return figure;
}

export function compare(...panels) {
  const row = node("div", "", "catchup-model-grid");
  row.append(...panels);
  return row;
}

// Each step is a still. Pupils can inspect it for as long as they need.
export function steps(label, stages, initialIndex = 0) {
  const model = node("section", "", "catchup-model");
  model.setAttribute("aria-label", label);
  const controls = node("div", "", "ks3-model-controls catchup-model-controls");
  const view = node("div");
  const status = node("p", "", "school-visually-hidden");
  status.setAttribute("role", "status");
  const buttons = stages.map(([stage]) => {
    const button = node("button", stage, "ks3-model-button");
    button.type = "button";
    return button;
  });
  function show(index, announce) {
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    view.replaceChildren(stages[index][1]());
    if (announce) status.textContent = stages[index][0] + " shown.";
  }
  buttons.forEach((button, index) => button.addEventListener("click", () => show(index, true)));
  controls.append(...buttons);
  model.append(controls, view, status);
  show(initialIndex, false);
  return model;
}

export function airSac(detailed = false, thick = false) {
  // The capillary sits below the air space. The gap between the two walls is the barrier
  // that oxygen crosses; it is filled and gets deeper in the thicker version.
  const offset = thick ? 30 : 8;
  const top = 165 + offset;
  const tip = top - 6;
  const waves = Math.floor((tip - 12 - 128) / 8);
  const wavy = `M160 128 q6 4 0 8${" t0 8".repeat(waves - 1)}`;
  const drawing = `
    <rect x="119" y="147" width="71" height="${top - 147}" fill="#efe6cf"/>
    <path d="M144 22V47 C104 36 67 61 64 96 C59 130 88 152 124 149 H196 C233 149 260 125 256 93 C252 62 219 38 176 47 V22"
      fill="#e2f3f6" stroke="${teal}" stroke-width="3"/>
    <defs><linearGradient id="cap-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="320" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.14" stop-color="#fff"/><stop offset="0.86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="cap-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="400"><rect width="320" height="400" fill="url(#cap-fade)"/></mask></defs>
    <g mask="url(#cap-mask)">
      <path d="M31 ${115 + offset} Q66 ${164 + offset} 119 ${top} H190 Q249 ${top} 288 ${116 + offset}
        L301 ${134 + offset} Q254 ${189 + offset} 194 ${190 + offset} H117 Q58 ${190 + offset} 17 ${136 + offset} Z" fill="#f8e2de"/>
      <path d="M31 ${115 + offset} Q66 ${164 + offset} 119 ${top} H190 Q249 ${top} 288 ${116 + offset}" fill="none" stroke="${rust}" stroke-width="2.5"/>
      <path d="M17 ${136 + offset} Q58 ${190 + offset} 117 ${190 + offset} H194 Q254 ${189 + offset} 301 ${134 + offset}" fill="none" stroke="${rust}" stroke-width="2.5"/>
    </g>
    ${text(160, 88, detailed ? "Air in the alveolus" : "Air in the air sac", ink, 20)}
    ${text(160, 120, "Oxygen", blue, 20)}
    <path d="${wavy}" fill="none" stroke="${blue}" stroke-width="3" stroke-linecap="round"/>
    <path d="M160 ${tip} L152 ${tip - 14} H168 Z" fill="${blue}"/>
    ${text(160, 250 + offset, "Blood in the capillary", rust, 20)}
    ${detailed ? arrow(187, 179 + offset, 236, 169 + offset, rust) + text(255, 215 + offset, "Blood flow", rust, 20) : ""}`;
  return picture(thick ? "Thicker barrier" : detailed ? "An alveolus and its capillary" : "An air sac and its capillary",
    diagram(thick ? "Oxygen crosses a longer path from the alveolus to the capillary because the barrier between their walls is thicker. A wavy arrow shows oxygen crossing the shaded barrier."
      : "A wavy oxygen arrow crosses from air inside one alveolus, through the shaded barrier between the alveolus wall and the capillary wall, towards blood in the capillary.", drawing, 320, 270 + offset),
    thick ? "The shaded barrier is thicker. The longer diffusion distance slows gas exchange."
      : detailed ? "Oxygen diffuses into the blood across a thin barrier, shown shaded. Many small sacs provide a large total surface."
        : "Oxygen passes from air in the lung into the nearby blood.");
}

// Element order and positions checked against the Royal Society of Chemistry table:
// https://www.rsc.org/periodic-table
export function periodicOutline() {
  const periods = [
    [[1,"H"],[18,"He"]],
    [[1,"Li"],[2,"Be"],[13,"B"],[14,"C"],[15,"N"],[16,"O"],[17,"F"],[18,"Ne"]],
    [[1,"Na"],[2,"Mg"],[13,"Al"],[14,"Si"],[15,"P"],[16,"S"],[17,"Cl"],[18,"Ar"]],
    "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ").map((s,i)=>[i+1,s]),
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ").map((s,i)=>[i+1,s]),
    [[1,"Cs"],[2,"Ba"],[3,"La"],..."Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn".split(" ").map((s,i)=>[i+4,s])],
    [[1,"Fr"],[2,"Ra"],[3,"Ac"],..."Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ").map((s,i)=>[i+4,s])]
  ];
  const symbols = ("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og").split(" ");
  const grid = node("div", "", "catchup-periodic");
  grid.setAttribute("aria-label", "Periodic table with atomic numbers and symbols. Rows are periods; columns are groups. The two lower rows continue periods 6 and 7 after La and Ac.");
  const add = (symbol, row, column, group) => {
    const number = symbols.indexOf(symbol) + 1;
    const cell = node("span", "", "catchup-element");
    cell.style.gridArea = row + " / " + (symbol === "H" ? 9 : column);
    cell.setAttribute("data-symbol", symbol);
    cell.setAttribute("data-atomic-number", String(number));
    if (group) cell.setAttribute("data-iupac-group", String(group));
    if (group === 1 && symbol !== "H") cell.className += " catchup-group-one";
    if (group === 17) cell.className += " catchup-group-seven";
    if (group === 18) cell.className += " catchup-group-zero";
    cell.append(node("small", String(number)), node("strong", symbol));
    cell.setAttribute("aria-label", number + " " + symbol);
    grid.append(cell);
  };
  periods.forEach((row, i) => row.forEach(([group, symbol]) => add(symbol, i+1, group, group)));
  "Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu".split(" ").forEach((s,i)=>add(s,8,i+4));
  "Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr".split(" ").forEach((s,i)=>add(s,9,i+4));
  const scroller = node("div", "", "catchup-periodic-scroll");
  scroller.setAttribute("role", "region");
  scroller.setAttribute("aria-label", "Complete periodic table, scroll horizontally");
  scroller.tabIndex = 0;
  scroller.append(grid);
  const model = node("div");
  model.append(node("p", "Complete periodic table. Scroll sideways to see all columns."),
    node("p", "Key: In each box, the number at the top is the atomic number and the letters below are the element symbol. For example, 6 is carbon’s atomic number and C is its symbol."),
    scroller,
    node("p", "The two lower rows continue periods 6 and 7 after La and Ac. Hydrogen is shown separately at the top. It is a non-metal, not an alkali metal; some tables place it above lithium."),
    node("p", "Group 1: Li, Na, K, Rb, Cs, Fr (alkali metals). Group 7: F, Cl, Br, I, At, Ts (halogens; IUPAC group 17). Group 0: He, Ne, Ar, Kr, Xe, Rn, Og (noble gases; IUPAC group 18)."));
  return model;
}
