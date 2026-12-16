import { airSac, arrow, blue, circle, compare, diagram, ink, line, node, periodicOutline,
  picture, red, rust, steps, teal, text, violet } from "./catchup-models.js";
import { photo } from "./catchup-photos.js";

export function cyclist(reduced, {showExplanation = true} = {}) {
  const forward = reduced ? 20 : 40;
  const explanation = reduced ? "The resultant force is 20 N backwards. The cyclist is still moving forwards and slows down."
    : "The opposite horizontal forces are equal. The cyclist keeps moving at the same speed.";
  return picture("Horizontal forces on a moving cyclist", diagram(
    "The cyclist is moving right. A 40 newton force acts left and a " + forward + " newton force acts right.", `
    ${circle(126,113,20,"#f2f7f6",ink,2.5)}${circle(195,113,20,"#f2f7f6",ink,2.5)}
    <path d="M126 113l30-36 15 36 24-3-12-44h-10 M126 113h45l11-33h-27 M146 75h16" fill="none" stroke="${teal}" stroke-width="3"/>
    <path d="M150 64l17-15 17 7 3 12 M150 64l20 18-11 24 M148 64l1 21-17 17" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
    ${circle(178,42,8,"#db9963",ink,2)}
    ${arrow(111,93,35,93,blue,3)}${arrow(209,93,reduced ? 247 : 285,93,blue,3)}
    ${text(55,78,"40 N",blue,20)}${text(reduced ? 229 : 265,78,forward + " N",blue,20)}
    ${arrow(109,151,207,151,rust,2.5)}${text(163,174,"Direction of travel",rust,20)}
    `,320,186), showExplanation ? explanation : undefined);
}

// A force diagram of a pupil sitting still on the floor. Each arrow starts on the pupil and points the way the
// force acts; the arrows are the same length because the forces are the same size. The pupil is drawn from the
// front as a plain, realistic figure rather than a stick figure, so the drawing does not distract from the forces.
// (A free body diagram, with the pupil drawn as a dot, can follow in a later lesson.)
export function sittingStill() {
  const top = "#9bb7d4", topLine = "#5f7fa3", legs = "#5c6577", legsLine = "#3b4252", skin = "#e3b58f", skinLine = "#b8885f", hair = "#4a3426", shoe = "#2f2f33";
  const force = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="7.5" stroke-linecap="round"/>${arrow(x1, y1, x2, y2, blue, 4)}`;
  const label = (x, y, name, anchor) => `<text x="${x}" y="${y}" fill="#000" font-size="18" font-weight="700" text-anchor="${anchor}">${name}</text><text x="${x}" y="${y + 23}" fill="${blue}" font-size="20" font-weight="700" text-anchor="${anchor}">500 N</text>`;
  return picture("Forces on a pupil sitting still", diagram(
    "A pupil sits still on the floor with their legs crossed. An arrow labelled weight, 500 newtons, starts at the middle of the pupil and points down. An arrow of the same length labelled reaction force, 500 newtons, starts where the pupil touches the floor and points up.", `
    <rect x="20" y="200" width="300" height="9" fill="#e6eaeb"/>${line(20,200,320,200,ink,2)}
    <path d="M86 198C78 182 92 166 122 164H218C248 166 262 182 254 198Z" fill="${legs}" stroke="${legsLine}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="122" cy="196" rx="15" ry="6" fill="${shoe}"/><ellipse cx="218" cy="196" rx="15" ry="6" fill="${shoe}"/>
    <path d="M100 186C130 174 160 178 186 190M240 186C210 174 180 178 154 190" fill="none" stroke="${legsLine}" stroke-width="2" stroke-linecap="round"/>
    <path d="M136 170C130 140 130 112 140 98Q170 86 200 98C210 112 210 140 204 170Z" fill="${top}" stroke="${topLine}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M142 102C124 122 116 148 112 176" fill="none" stroke="${topLine}" stroke-width="16" stroke-linecap="round"/><path d="M142 102C124 122 116 148 112 176" fill="none" stroke="${top}" stroke-width="12" stroke-linecap="round"/>
    <path d="M198 102C216 122 224 148 228 176" fill="none" stroke="${topLine}" stroke-width="16" stroke-linecap="round"/><path d="M198 102C216 122 224 148 228 176" fill="none" stroke="${top}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="112" cy="180" r="7" fill="${skin}" stroke="${skinLine}" stroke-width="1.4"/><circle cx="228" cy="180" r="7" fill="${skin}" stroke="${skinLine}" stroke-width="1.4"/>
    <path d="M163 76h14v16h-14Z" fill="${skin}"/>
    <ellipse cx="152" cy="62" rx="4" ry="6" fill="${skin}" stroke="${skinLine}" stroke-width="1.3"/><ellipse cx="188" cy="62" rx="4" ry="6" fill="${skin}" stroke="${skinLine}" stroke-width="1.3"/>
    <ellipse cx="170" cy="60" rx="18" ry="21" fill="${skin}" stroke="${skinLine}" stroke-width="1.5"/>
    <path d="M151 60C148 38 160 32 170 32C182 32 193 38 189 60C186 48 178 44 170 44C162 44 155 48 151 60Z" fill="${hair}"/>
    <circle cx="163" cy="61" r="1.8" fill="#2b2b2b"/><circle cx="177" cy="61" r="1.8" fill="#2b2b2b"/>
    <path d="M165 71Q170 73 175 71" fill="none" stroke="#9a6a4c" stroke-width="1.6" stroke-linecap="round"/>
    ${force(156,130,156,198)}${force(184,198,184,130)}
    ${label(150,232,"Weight","end")}${label(190,232,"Reaction force","start")}
    `,340,262), "Each arrow starts on the pupil and points the way the force acts. The arrows are the same length because the forces are the same size.");
}

function flower(missed, tube = false) {
  const pollen = missed ? arrow(86,77,28,70,rust,3.5) : arrow(88,77,146,47,rust,3.5);
  return picture(tube ? "Fertilisation can happen in the ovule" : missed ? "Pollen misses the stigma" : "Pollination",
    diagram(tube ? "A pollen tube grows down the style to the ovule. A male sex cell can reach the female sex cell."
      : missed ? "Pollen moves away from the anther without reaching the stigma." : "Pollen moves from an anther to the stigma.", `
      <path d="M156 137Q104 111 50 88Q73 134 126 148 M170 137Q203 110 275 88Q257 136 204 148"
        fill="#f6d9d6" stroke="#a55a65" stroke-width="2"/>
      <path d="M136 141Q137 109 154 103V55h12v48q21 8 21 35q-1 26-26 27q-25 0-25-24Z"
        fill="#e2efe3" stroke="${teal}" stroke-width="2.4"/>
      <ellipse cx="159" cy="49" rx="17" ry="5" fill="#acd0a9" stroke="${teal}" stroke-width="2"/>
      <path d="M83 86Q96 125 137 147 M237 86Q222 125 186 148" fill="none" stroke="${teal}" stroke-width="3"/>
      <ellipse cx="83" cy="81" rx="10" ry="6" fill="#e9ad64" stroke="${rust}" stroke-width="2"/>
      <ellipse cx="237" cy="81" rx="10" ry="6" fill="#e9ad64" stroke="${rust}" stroke-width="2"/>
      <ellipse cx="162" cy="143" rx="10" ry="12" fill="#efe0f3" stroke="${violet}" stroke-width="2"/>
      ${tube ? circle(158,45,3,"#dc8c39",rust)+`<path d="M158 46C161 66 157 93 159 113Q164 123 162 136" fill="none" stroke="${rust}" stroke-width="3"/>`+circle(163,138,3,"#dc8c39",rust) : pollen}
      ${text(49,59,"Anther",ink,20)}${line(62,63,80,76)}
      ${text(215,46,"Stigma",ink,20)}${line(182,46,174,47)}
      ${text(220,153,"Ovule",violet,20)}${line(196,148,168,146,ink,1.5)}${circle(168,146,2,ink,ink)}
      ${tube ? text(253,71,"Pollen tube",rust,20)+line(220,75,159,101,ink,1.5)+circle(159,101,2,ink,ink) : ""}`,320,179),
    tube ? "The tube carries the male sex cell to the ovule. Fertilisation happens when the sex cells join."
      : missed ? "The pollen has left the anther. Pollination needs it to land on a stigma."
        : "The arrow traces pollen from anther to stigma; the thin lines point to flower parts. Follow the next step to see how the sex cells meet.");
}

function flask(open, after) {
  return diagram("The " + (open ? "open" : "sealed") + " flask " +
    (after ? open ? "after fizzing. Gas escapes. The balance reads 130 grams." : "after fizzing. Gas stays inside. The balance still reads 132 grams."
      : "before mixing. The balance reads 132 grams."), `
    <path d="M139 26V61L89 133Q85 151 102 151H218Q234 151 230 133L181 61V26" fill="#f4fafb" stroke="${teal}" stroke-width="3"/>
    <path d="M115 103H205l25 36q2 12-13 12H103q-14 0-13-12Z" fill="#c9e6ee" stroke="${teal}" stroke-width="2"/>
    ${open ? line(135,26,185,26,teal,3) : `<rect x="134" y="19" width="52" height="14" rx="3" fill="#a57e60" stroke="${rust}"/>`}
    ${after ? [[148,94,4],[164,76,5],[176,58,4],[155,48,3],[136,124,4],[180,130,4]].map(([x,y,r])=>circle(x,y,r,"white",blue)).join("") :
      '<path d="M133 100l15 29h24l15-29" fill="#e8ddbd" stroke="#8d7754" stroke-width="2"/>'}
    ${after && open ? arrow(160,26,160,4,blue,2.5)+text(223,17,"Gas escapes",blue,18) : ""}
    <rect x="76" y="152" width="168" height="45" rx="8" fill="#d6e4e4" stroke="${ink}" stroke-width="2"/>
    <rect x="121" y="163" width="78" height="24" rx="3" fill="white" stroke="${ink}" stroke-width="1.5"/>
    ${text(160,181,open && after ? "130 g" : "132 g",ink,20)}`,320,205);
}

function reaction(open) {
  return compare(picture("Before mixing",flask(open,false),open ? "Flask open." : "Stopper in place."),
    picture("After fizzing",flask(open,true),open ? "The gas that escaped is no longer on the balance." : "The flask and the gas inside are still on the balance."));
}

function lightningModel() {
  const modelAt = (stage) => {
    const light = stage >= 1, sound = stage >= 2;
    const drawing = diagram(stage === 0 ? "At the lightning strike, light and thunder start from the same place." :
      !sound ? "The flash has reached the observer. Thunder is still travelling." :
      "Thunder reaches the same observer after the light.", `
      <path d="M38 24h22l-8 17h11L40 70l7-22H31Z" fill="#eec077" stroke="${rust}" stroke-width="2.5"/>
      ${text(47,94,"Strike")}
      ${circle(281,46,10,"#db9b70",ink)}${line(281,56,281,82,ink,3)}
      ${line(281,65,267,75,ink,3)}${line(281,65,296,74,ink,3)}
      ${line(281,81,270,101,ink,3)}${line(281,81,293,101,ink,3)}
      ${text(281,22,"Observer",ink,16)}
      ${line(85,120,282,120,"#a6bcbd",1.5,"4 4")}
      ${line(85,151,282,151,"#a6bcbd",1.5,"4 4")}
      ${arrow(85,120,light ? 281 : 104,120,blue,3)}
      ${arrow(85,151,sound ? 281 : light ? 126 : 104,151,rust,3)}
      ${text(5,125,"Light",blue,17,"start")}${text(5,156,"Sound",rust,17,"start")}`,320,169);
    return picture(["Both signals start together","Light reaches you first","Thunder arrives later"][stage],drawing,
      ["Press “Flash reaches you” to follow the two signals.","Light is much faster in air.","The timing is illustrative. The same strike produced both signals."][stage]);
  };
  const host = node("div");
  host.append(steps("Watch how the two signals travel", [
    ["Strike",() => modelAt(0)], ["Flash reaches you",() => modelAt(1)], ["Thunder reaches you",() => modelAt(2)]
  ]));
  const evidence = node("details");
  evidence.append(node("summary","See a real lightning flash"),
    photo("lightning","A real lightning flash","A still photograph records the light. The model shows why the thunder arrives later."));
  host.append(evidence);
  return host;
}

function vacuum() {
  return picture("Light and sound in a vacuum",diagram("Light crosses an evacuated chamber from the source to a detector. Sound cannot cross the empty space.", `
    <rect x="25" y="32" width="270" height="101" rx="18" fill="#edf4fa" stroke="${teal}" stroke-width="2.5"/>
    ${text(160,22,"Chamber with the air removed",ink,17)}
    ${circle(63,64,13,"#ecb75f",rust,2)}
    ${arrow(80,64,267,64,blue,3)}${text(164,57,"Light crosses",blue,17)}
    <rect x="268" y="55" width="12" height="18" rx="2" fill="#4a7e82"/>
    <path d="M51 100h10l9-7v21l-9-7H51Z" fill="#cdad8e" stroke="${rust}"/>
    ${line(82,92,82,111,rust,3)}${text(185,109,"Sound cannot cross",rust,17)}`,320,151),
    "Sound is passed on by particles. Light can travel through empty space.");
}

function food() {
  const comparison = compare(photo("wholemeal-bread","Wholemeal bread","Carbohydrate and fibre.",true),
    photo("lentils","Lentils","Protein, carbohydrate, and fibre.",true),
    photo("sunflower-oil","Sunflower oil","Lipid.",true));
  comparison.classList.add("ks3-food-comparison");
  return comparison;
}

function cart(distance, work) {
  const end = 46 + distance * 50;
  return picture(distance + " m travelled",diagram("A 10 newton force pushes a cart " + distance + (distance === 1 ? " metre" : " metres") + " along a straight track.", `
    ${line(26,113,285,113,ink,2)}
    ${line(46,110,46,124,ink,2)}${line(end,110,end,124,ink,2)}
    ${line(46,134,end,134,teal,3)}
    ${text((46+end)/2,158,distance+" m",teal)}
    <rect x="24" y="78" width="44" height="22" rx="4" fill="none" stroke="#759394" stroke-width="2" stroke-dasharray="4 4"/>
    <rect x="${end-22}" y="78" width="44" height="22" rx="4" fill="#b5dcd6" stroke="${teal}" stroke-width="2"/>
    ${circle(end-14,104,7,"#d7e4e5")}${circle(end+14,104,7,"#d7e4e5")}
    ${arrow(end-77,62,end-23,62,rust,3)}${text(end-50,50,"10 N",rust)}${text(46,28,"Start",ink)}
    `,320,167),work ? "The 10 N push transfers " + (distance*10) + " J." : "The arrow shows the 10 N push.");
}

function cartModel(work) {
  return compare(cart(work ? 1 : 2,work),cart(work ? 2 : 4,work));
}

function respiration(root) {
  // Colour belongs to the drawing. Labels and label lines are black, thin and straight, so they stand apart
  // from the drawing and from the caption. A substance crossing the membrane is a thick wavy coloured arrow,
  // named at its start or its end.
  const K = "#000", O2 = "#c62f25", GLU = "#2f8f3a", CO2 = "#111", H2O = "#1f63b8", MIN = "#b07d05";
  const lab = (x, y, value, anchor = "middle") => `<text x="${x}" y="${y}" fill="${K}" font-size="17" text-anchor="${anchor}" font-weight="600">${value}</text>`;
  const label = (x1, y1, x2, y2) => line(x1, y1, x2, y2, K, 1.3);
  const wavy = (x1, y1, x2, y2, color) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, head = 10, body = L - head;
    let d = `M${x1} ${y1}`;
    for (let i = 1; i <= 40; i++) { const t = body * i / 40, w = 2.6 * Math.sin(t / body * Math.PI * 4); d += `L${(x1 + ux * t + nx * w).toFixed(1)} ${(y1 + uy * t + ny * w).toFixed(1)}`; }
    const bx = x1 + ux * body, by = y1 + uy * body;
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M${(bx + nx * 5.5).toFixed(1)} ${(by + ny * 5.5).toFixed(1)}L${x2} ${y2}L${(bx - nx * 5.5).toFixed(1)} ${(by - ny * 5.5).toFixed(1)}Z" fill="${color}"/>`;
  };
  const mito = (x, y, turn = 0, size = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">` +
    `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="#ffd58a" stroke="${rust}" stroke-width="1.6"/>` +
    `<path d="M-8 2l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4" fill="none" stroke="${rust}" stroke-width="1.2" stroke-linejoin="round"/></g>`;
  const dots = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#000"/>`).join("");
  const dna = (x, y, width, flip = 1) => `<path d="M${x} ${y}q${width / 8} ${-5 * flip} ${width / 4} 0t${width / 4} 0t${width / 4} 0t${width / 4} 0" fill="none" stroke="${violet}" stroke-width="1.5" stroke-linecap="round"/>`;
  if (!root) {
    const cell = `<path d="M14 120C66 54 254 54 306 120C254 186 66 186 14 120Z" fill="#f7c9c0" stroke="${rust}" stroke-width="2.5"/>`;
    const nucleus = `<ellipse cx="222" cy="148" rx="22" ry="9" fill="#8b5fb0" stroke="${violet}" stroke-width="2"/>` + dots([[92, 150], [118, 118], [186, 130], [196, 100], [262, 140], [124, 84]]);
    const mitochondria = [[72, 112, -8], [96, 132, 6], [110, 98, 0], [162, 124, 4], [168, 92, -6], [140, 142, 0], [206, 112, 8], [236, 98, -4], [250, 128, 6], [272, 114, 0]]
      .map(([x, y, t]) => mito(x, y, t)).join("");
    return picture("Inside a muscle cell",
      diagram("A long, spindle-shaped muscle cell with a small nucleus to one side and many mitochondria, where aerobic respiration mostly happens. Oxygen and glucose cross the cell membrane into the cell. Carbon dioxide crosses the cell membrane out of the cell.", `
      ${cell}${mitochondria}${nucleus}
      ${wavy(44, 34, 48, 124, O2)}${wavy(134, 34, 134, 102, GLU)}${wavy(164, 150, 162, 214, CO2)}
      ${lab(42, 22, "Oxygen")}${lab(134, 22, "Glucose")}${lab(156, 236, "Carbon dioxide")}
      ${lab(314, 22, "Cell membrane", "end")}${label(270, 30, 262, 88.5)}
      ${lab(314, 236, "Nucleus", "end")}${label(286, 220, 237.6, 154.4)}
      ${lab(8, 212, "Mitochondrion", "start")}${label(46, 196, 70, 119)}
      `, 320, 248),
      "Oxygen and glucose arrive in the blood. Aerobic respiration, mostly in the many mitochondria, transfers energy for muscle cell activities.");
  }
  const outline = (i) => {
    const l = 56 + i, r = 160 - i, t = 60 + i, b = 220 - i, ht = 158 + i, hb = 190 - i, tip = 312 - i, rr = 16 - i;
    return `M${l + 12} ${t}H${r - 12}Q${r} ${t} ${r} ${t + 12}V${ht}H${tip - rr}A${rr} ${rr} 0 0 1 ${tip - rr} ${hb}H${r}V${b - 12}Q${r} ${b} ${r - 12} ${b}H${l + 12}Q${l} ${b} ${l} ${b - 12}V${t + 12}Q${l} ${t} ${l + 12} ${t}Z`;
  };
  const drawing = `
    <path d="${outline(0)}" fill="#f3fae9" stroke="${teal}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="${outline(5)}" fill="#bfe3a8" stroke="#2f6d3a" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M74 84Q98 76 122 86Q128 112 118 136Q96 142 76 134Q68 110 74 84Z" fill="#fff" stroke="#2f6d3a" stroke-width="1.6"/>
    <ellipse cx="92" cy="172" rx="14" ry="9" fill="#8b5fb0" stroke="${violet}" stroke-width="2"/>
    ${dots([[70, 150], [118, 168], [140, 116], [66, 108], [112, 140], [110, 196]])}
    ${[[140, 146, 90], [120, 172, 90]].map(([x, y, t]) => mito(x, y, t, .75)).join("")}
    ${wavy(140, 30, 140, 96, GLU)}${wavy(146, 196, 146, 266, CO2)}${wavy(100, 256, 100, 194, O2)}
    ${wavy(214, 226, 214, 169, H2O)}${wavy(284, 226, 284, 169, MIN)}
    ${lab(150, 22, "Glucose")}${lab(141, 286, "Carbon dioxide", "start")}${lab(92, 274, "Oxygen")}
    ${lab(214, 244, "Water")}${lab(284, 244, "Minerals")}
    ${lab(176, 46, "Cell wall", "start")}${label(172, 46, 158, 78)}
    ${lab(176, 84, "Cell membrane", "start")}${label(172, 82, 155, 104)}
    ${lab(98, 22, "Vacuole", "end")}${label(78, 30, 92, 80)}
    ${lab(176, 146, "Mitochondrion", "start")}${label(172, 142, 149, 145)}
    ${lab(2, 252, "Nucleus", "start")}${label(30, 236, 81, 177)}`;
  return picture("Inside a root hair cell",
    diagram("A root hair cell lying on its side, with a cell wall, cell membrane, vacuole and nucleus in the main part, and a long thin root hair reaching right into the soil. Oxygen, water and minerals cross into the root hair. Glucose enters the cell and carbon dioxide leaves it. Aerobic respiration happens mostly in the mitochondria.", drawing, 320, 296),
    "A root hair cell takes in oxygen, water and minerals from the soil. Aerobic respiration, mostly in the mitochondria, transfers energy for the cell’s activities.");
}

function rocks(changed) {
  if (changed) {
    const example = picture("One path to metamorphic rock",
      diagram("An existing solid rock undergoes heat and pressure and changes to a banded rock. It remains solid throughout.", `
      <path d="M27 104l6-37 29-17 49 11 19 42-29 27H53Z" fill="#d0ae9b" stroke="${ink}" stroke-width="2.5"/>
      <path d="M194 107l12-42 36-13 43 9 13 41-18 27h-63Z" fill="#d0ae9b" stroke="${ink}" stroke-width="2.5"/>
      <path d="M202 88q20-9 38-4t47-4M198 101q27-10 43-4t52-4M203 112q19-9 40-4t45-2"
        fill="none" stroke="${violet}" stroke-width="3"/>
      ${arrow(139,90,183,90,rust)}
      ${text(161,33,"Heat and pressure",rust,16)}
      ${text(77,156,"Solid rock",ink)}${text(246,156,"Still solid",ink)}`),
      "Heat and pressure can change a rock without melting it.");
    return compare(example, photo("gneiss","Gneiss · metamorphic rock","Look for light and dark mineral bands.",true));
  }
  const host = node("div");
  host.append(compare(
    photo("sandstone","Sandstone · sedimentary rock","Look for separate grains and layers.",true),
    photo("granite","Granite · igneous rock","Look for crystals that fit together.",true)));
  const more = node("details");
  const link = node("a","British Geological Survey · Rocks under the Microscope");
  link.href = "https://www.bgs.ac.uk/discovering-geology/maps-and-resources/rocks-under-the-microscope-activity/";
  more.append(node("summary","Look closer at different rocks"),link);
  host.append(more);
  return host;
}

function evaporation() {
  return picture("From clear filtrate to salt crystals",diagram("Clear salt solution from filtration is transferred to an evaporating basin. Water leaves as vapour and solid salt remains.", `
    <path d="M40 48v66q0 12 13 12h49q12 0 12-12V48" fill="#eef8fb" stroke="${blue}" stroke-width="3"/>
    <path d="M41 82h72v31q-2 12-12 12H53q-11 0-12-12Z" fill="#c7eaf4" stroke="${blue}"/>
    ${text(79,151,"Salt solution",blue,20)}${arrow(126,87,181,87,teal)}
    <path d="M187 106q18 32 49 32t50-32Z" fill="#f6f2e6" stroke="${rust}" stroke-width="2.5"/>
    <path d="M205 110l11-7 8 8 10-13 10 13 9-6 10 6Z" fill="white" stroke="${ink}"/>
    ${arrow(216,96,216,51,blue)}${arrow(248,96,248,51,blue)}
    ${text(234,36,"Water vapour",blue,20)}${text(234,159,"Salt crystals",rust,20)}`,320,173),
    "The water leaves. The dissolved salt stays behind when enough water evaporates.");
}

function leaf(dark) {
  return picture(dark ? "The same leaf in darkness" : "Leaf in light",diagram(
    dark ? "Water and carbon dioxide are available, but there is no light to provide energy for photosynthesis."
      : "Carbon dioxide and water reach the leaf. Light transfers energy to the leaf. It makes glucose and releases oxygen.", `
    <path d="M108 118q20-75 121-73q2 105-95 94Z" fill="${dark ? "#c0d4cc" : "#b8d9a4"}" stroke="${teal}" stroke-width="3"/>
    <path d="M100 150l104-84 M146 115l3-30 M168 96l31 3" fill="none" stroke="${teal}" stroke-width="3"/>
    ${arrow(29,76,115,91,ink)}${text(60,40,"Carbon",ink,17)}${text(60,60,"dioxide",ink,17)}
    ${arrow(27,128,100,128,blue)}${text(56,149,"Water",blue,17)}
    ${dark ? text(208,19,"No light",rust,18)+text(208,39,"reaches the leaf",rust,18) : arrow(163,27,163,55,rust)+text(163,22,"Light",rust)}
    ${dark ? "" : arrow(223,85,298,85,red)+text(270,71,"Oxygen",red,17)}
    ${dark ? text(163,188,"Photosynthesis stops",teal,20) : text(163,185,"Glucose is made",teal,20)+text(163,207,"in the leaf",teal,20)}`,320,220),
    dark ? "There is no light energy for photosynthesis. Respiration continues." : "Light supplies energy for photosynthesis.");
}

function metals(reversed) {
  const strips = ["Before","After"].map((label,index) => {
    const showDeposit = index === 1 && !reversed;
    const liquid = reversed || showDeposit ? "#d6e8d8" : "#a3daee";
    const strip = reversed ? "#b6744b" : "#849595";
    return picture(label,diagram(reversed ? "A copper strip in iron sulfate solution with no iron deposit." :
      showDeposit ? "Copper forms as a deposit on the submerged iron strip." : "A grey iron strip is placed in blue copper sulfate solution.", `
      <path d="M79 44V133Q79 148 95 148H225Q241 148 241 133V44"
        fill="#f9fdfe" stroke="${teal}" stroke-width="3"/>
      <path d="M80 85h160v48q0 14-15 14H95q-15 0-15-14Z" fill="${liquid}" stroke="${teal}"/>
      <path d="M141 29h22l12 106h-22Z" fill="${strip}" stroke="${ink}" stroke-width="2"/>
      ${showDeposit ? `<path d="M149 87l11 5 9-5 7 49-24 3Z" fill="#b96841" stroke="${rust}" stroke-width="2"/>`+
        line(170,112,243,112,rust)+text(247,120,"Deposit",rust,17,"start") : ""}
      ${text(216,27,reversed ? "Copper strip" : "Iron strip",ink,17)}`,320,161),
      reversed ? (index ? "No iron coating forms." : "Iron sulfate solution.") :
        showDeposit ? "Copper coats the part under the liquid." : "Copper sulfate solution.");
  });
  const host = node("div");
  host.append(compare(...strips));
  if (!reversed) {
    const evidence = node("details");
    evidence.append(node("summary","See the copper deposit in a photo"),
      photo("copper-deposit","Copper on iron shavings","Look for the reddish deposit on the shavings in the liquid."));
    host.append(evidence);
  }
  return host;
}

// The three-group comparison answers the opening question. Keep the complete
// table one tap away so it does not add a sideways-scrolling grid of 118
// elements before the teaching starts, especially on phones.
function optionalPeriodicTable() {
  const details = document.createElement("details");
  details.className = "ks3-full-periodic";
  const summary = document.createElement("summary");
  summary.textContent = "Show the complete periodic table (optional)";
  details.append(summary, periodicOutline());
  return details;
}

const openingModels = {
  forces: () => cyclist(false),
  reproduction: () => steps("Follow pollen through the flower",[
    ["Pollen lands",() => flower(false)], ["The tube grows",() => flower(false,true)]
  ]),
  "chemical-reactions": () => reaction(false),
  "light-and-sound": lightningModel,
  "health-and-lifestyle": food,
  "periodic-table": optionalPeriodicTable,
  "work-done": () => cartModel(false),
  respiration: () => respiration(false),
  "earth-structure": () => rocks(false),
  photosynthesis: () => leaf(false),
  metals: () => metals(false)
};

const changedModels = {
  forces: () => cyclist(true),
  "the-body": () => airSac(),
  reproduction: () => flower(true),
  "chemical-reactions": () => reaction(true),
  "light-and-sound": vacuum,
  "periodic-table": optionalPeriodicTable,
  "separating-techniques": evaporation,
  "work-done": () => cartModel(true),
  respiration: () => respiration(true),
  "earth-structure": () => rocks(true),
  photosynthesis: () => leaf(true),
  metals: () => metals(true)
};

export function ks3CatchupModel(id, changed = false) {
  const model = (changed ? changedModels : openingModels)[id];
  if (!model) return null;
  const host = node("div", "", "catchup-model");
  host.append(model());
  return host;
}
