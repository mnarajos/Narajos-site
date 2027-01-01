// Drawn figures for the Triple-only GCSE Physics Learn pages. Rules: docs/diagram-standard.md.
import { diagram, picture } from "./catchup-models.js";

const K = "#000", EDGE = "#59636f", METAL = "#aeb6bd", ORANGE = "#b4540a", BLUE = "#2f6db0", GREEN = "#2f7d46", COPPER = "#b86b35";
const lab = (x, y, value, anchor = "middle", size = 17) => `<text x="${x}" y="${y}" fill="${K}" font-size="${size}" text-anchor="${anchor}" font-weight="600">${value}</text>`;
const path = (d, stroke, width = 2, fill = "none", more = "") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const lead = (x1, y1, x2, y2) => path(`M${x1} ${y1}L${x2} ${y2}`, K, 1.1);
const dot = (x, y, r, fill, stroke = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const rect = (x, y, w, h, fill, stroke = EDGE, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" ${more}/>`;
const arrow = (x1, y1, x2, y2, colour = K, width = 2.2) => {
  const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length, bx = x2 - ux * 9, by = y2 - uy * 9;
  return path(`M${x1} ${y1}L${bx} ${by}`, colour, width) + `<path d="M${bx - uy * 5} ${by + ux * 5}L${x2} ${y2}L${bx + uy * 5} ${by - ux * 5}Z" fill="${colour}"/>`;
};

export function chargingByRubbing() {
  const electron = (x, y) => dot(x, y, 13, "#cfe2f7", BLUE) + lab(x, y + 5, "e⁻", "middle", 15);
  const sign = (x, y, s) => lab(x, y, s, "middle", 22);
  return picture("Charging by rubbing",
    diagram("A cloth rubs a polythene rod. Electrons, each marked e minus, move from the cloth to the rod. Afterwards the cloth is positively charged and the rod is negatively charged.",
      lab(10, 18, "While rubbing", "start") +
      path("M16 40q28 -12 56 0t48 4v60q-24 10 -48 0t-56 0z", EDGE, 2, "#f2dfc4") + rect(186, 56, 124, 34, "#d5dde4", EDGE, 'rx="17"') +
      electron(92, 62) + electron(100, 92) + arrow(108, 62, 196, 68, BLUE) + arrow(116, 92, 196, 80, BLUE) +
      lab(66, 130, "cloth") + lab(248, 130, "polythene rod") +
      lab(10, 172, "Afterwards", "start") +
      path("M16 192q28 -12 56 0t48 4v52q-24 10 -48 0t-56 0z", EDGE, 2, "#f2dfc4") + rect(186, 204, 124, 34, "#d5dde4", EDGE, 'rx="17"') +
      [40, 68, 96].map(x => sign(x, 230, "+")).join("") + [214, 248, 282].map(x => sign(x, 228, "−")).join("") +
      lab(66, 284, "positive") + lab(66, 304, "(lost electrons)") + lab(248, 284, "negative") + lab(248, 304, "(gained electrons)"), 320, 314),
    "Both are insulators, so electrons cannot flow through them. Rubbing moves electrons from the cloth to the rod, and the charge then stays there.");
}

export function gasVolume() {
  const particles = (x, pts) => pts.map(([a, b]) => dot(x + a, b, 6, "#7aa7d6", BLUE)).join("");
  const cylinder = (x, top) => path(`M${x} 30V190H${x + 110}V30`, EDGE, 3) + rect(x + 2, top, 106, 14, METAL) + path(`M${x + 55} ${top}V14`, EDGE, 6);
  return picture("Halving the volume of a gas",
    diagram("Two cylinders with the same eight gas particles in random positions. In the second, the piston has been pushed down to halve the volume, so the particles are closer together and the pressure has doubled.",
      cylinder(24, 46) + cylinder(186, 110) +
      particles(24, [[65, 149], [79, 170], [16, 120], [91, 139], [88, 84], [52, 98], [15, 95], [37, 167]]) +
      particles(186, [[52, 150], [25, 172], [15, 156], [88, 138], [72, 154], [34, 139], [56, 175], [15, 138]]) +
      lab(79, 214, "volume = V") + lab(241, 214, "volume = ½ × V") + lab(79, 236, "pressure = p") + lab(241, 236, "pressure = 2 × p"), 320, 246),
    "Same particles, same temperature. In the smaller volume they hit the walls more frequently. p × V stays the same.");
}

export function fissionDiagram() {
  // A nucleus drawn as a cluster of protons (pink) and neutrons (grey), stretched sideways when unstable.
  const cluster = (cx, cy, count, sx = 1) => Array.from({ length: count }, (_, i) => {
    const r = 6.4 * Math.sqrt(i + .5), a = i * 2.39996;
    return dot(Math.round((cx + r * Math.cos(a) * sx) * 10) / 10, Math.round((cy + r * Math.sin(a) / sx) * 10) / 10, 6, i % 2 ? "#8b949d" : "#d9829f", "#4a3440");
  }).join("");
  const neutron = (x, y) => dot(x, y, 7, "#8b949d", K);
  // A gamma ray: a wave that starts at the nucleus and travels outwards along the given angle.
  const gamma = (x, y, angle) => `<g transform="translate(${x} ${y}) rotate(${angle})">` + path("M0 0q5 -9 10 0t10 0t10 0t10 0t10 0", ORANGE, 2.4) + `<path d="M50 -6L62 0L50 6Z" fill="${ORANGE}"/></g>`;
  return picture("Fission of a uranium nucleus",
    diagram("Stage 1: a neutron is absorbed by a uranium nucleus, which becomes unstable. Stage 2: the unstable nucleus splits into two smaller nuclei and releases three neutrons and gamma rays, which travel outwards from the nucleus.",
      lab(10, 18, "Stage 1: absorption", "start") + neutron(20, 76) + arrow(31, 76, 62, 76) + cluster(100, 76, 30) + arrow(142, 76, 176, 76) + cluster(232, 76, 31, 1.3) +
      lab(36, 104, "neutron") + lab(100, 134, "uranium nucleus") + lab(236, 134, "unstable nucleus") + path("M10 152H310", "#c5ced6", 1) +
      lab(10, 176, "Stage 2: fission", "start") + cluster(160, 262, 31, 1.3) +
      arrow(130, 282, 84, 318) + arrow(190, 282, 236, 318) + cluster(62, 346, 16) + cluster(258, 346, 13) +
      arrow(160, 292, 160, 322) + neutron(160, 334) + arrow(136, 240, 104, 214) + neutron(96, 208) + arrow(186, 242, 214, 214) + neutron(221, 207) +
      gamma(128, 262, 180) + gamma(192, 262, 0) + lab(34, 250, "gamma") + lab(286, 250, "gamma") + lab(160, 200, "neutrons") +
      lab(62, 398, "smaller nucleus") + lab(258, 398, "smaller nucleus"), 320, 410),
    "Energy is released. The neutrons can be absorbed by other uranium nuclei, starting a chain reaction.");
}

export function leverDiagram() {
  return picture("A balanced lever",
    diagram("A bar balanced on a pivot. A load of 300 newtons pushes down 0.5 metres from the pivot. An effort of 100 newtons pushes down 1.5 metres from the pivot, on the other side.",
      rect(22, 100, 284, 12, "#c89b6d") + path("M100 112l-22 40h44z", EDGE, 2, METAL) + path("M40 152H160", EDGE, 2) +
      rect(20, 66, 46, 34, "#8fa0b3") + arrow(43, 112, 43, 214, ORANGE, 5) + arrow(289, 112, 289, 146, ORANGE, 5) +
      path("M43 44H100M100 44H289M43 36V52M100 36V58M289 36V52", K, 1.4) + lab(71, 30, "0.5 m") + lab(195, 30, "1.5 m") +
      lab(43, 236, "load") + lab(43, 256, "300 N") + lab(284, 170, "effort") + lab(284, 190, "100 N") + lab(100, 176, "pivot") +
      lab(160, 290, "300 N × 0.5 m = 100 N × 1.5 m"), 320, 302),
    "Moment = force × distance from the pivot. Three times as far from the pivot, so only a third of the force is needed.");
}

export function upthrustDiagram() {
  return picture("Why there is upthrust",
    diagram("A block under water. A short arrow pushes down on its top face and a longer arrow pushes up on its deeper bottom face. To the side, the resultant of these is an upward arrow labelled upthrust.",
      rect(10, 24, 210, 232, "#d6eaf6", "none") + path("M10 24H220", BLUE, 2) + lab(22, 44, "water", "start") + rect(55, 110, 120, 66, "#c89b6d") +
      [80, 115, 150].map(x => arrow(x, 82, x, 108, K)).join("") + [80, 115, 150].map(x => arrow(x, 236, x, 178, K)).join("") +
      lab(115, 68, "smaller force down") + lab(115, 252, "larger force up") + arrow(268, 186, 268, 100, ORANGE, 6) + lab(268, 208, "upthrust"), 320, 264),
    "The bottom is deeper than the top, so the pressure on it is larger. The difference is the upthrust. It equals the weight of the water the block displaces.");
}

export function atmosphereColumn() {
  // Positions are random, more crowded towards the ground.
  const dots = [[155, 28], [204, 25], [161, 60], [127, 57], [174, 66], [118, 80], [117, 95], [180, 73], [210, 99], [176, 89], [163, 102], [128, 107], [111, 113], [154, 124], [162, 118], [156, 108], [212, 128], [195, 148], [141, 134], [188, 139], [208, 152], [108, 134], [203, 141], [116, 146], [117, 137], [166, 141], [128, 148], [122, 175], [130, 164], [209, 180], [140, 183], [197, 175], [118, 186], [188, 166], [139, 158], [133, 174], [147, 170], [208, 171], [168, 182], [185, 184], [128, 185], [152, 159]].map(([x, y]) => dot(x, y, 3.6, BLUE));
  return picture("The atmosphere thins with height",
    diagram("A tall column of air above the ground. There are few molecules near the top and many near the ground, in random positions.",
      rect(100, 4, 120, 188, "#eef5fb", "none") + dots.join("") + rect(60, 192, 200, 16, "#b9a27e") + lab(160, 228, "ground") +
      arrow(60, 180, 60, 20) + lab(52, 104, "higher", "end") + lab(232, 30, "fewer", "start") + lab(232, 50, "molecules", "start") + lab(232, 154, "more", "start") + lab(232, 174, "molecules", "start"), 320, 236),
    "Higher up there are fewer molecules above, so the weight of air and the pressure are smaller.");
}

const axes = (xName, yName) => path("M46 16V210H308", K, 2) + lab(177, 250, xName) + `<g transform="translate(18 113) rotate(-90)">${lab(0, 0, yName)}</g>`;

export function skydiverStages() {
  const badge = (x, y, n) => dot(x, y, 11, "#fff", K) + lab(x, y + 6, n, "middle", 16);
  const key = ["accelerating", "terminal velocity", "decelerating", "new terminal velocity"];
  return picture("A skydiver's velocity",
    diagram("A velocity against time graph in numbered parts. 1: velocity increases, accelerating. 2: a flat line, terminal velocity. A dashed line down to the time axis marks the parachute opening. 3: velocity falls, decelerating. 4: a lower flat line, the new terminal velocity.",
      axes("", "velocity") + path("M46 210C70 110 100 52 160 50H188C196 130 214 160 250 164H304", BLUE, 3) +
      path("M188 50V210", EDGE, 1.4, "none", 'stroke-dasharray="5 4"') + badge(66, 96, 1) + badge(166, 30, 2) + badge(222, 112, 3) + badge(276, 142, 4) +
      lab(188, 230, "parachute opens", "middle", 15) + lab(300, 252, "time", "end") +
      key.map((words, i) => badge(58, 282 + i * 28, i + 1) + lab(78, 288 + i * 28, words, "start")).join(""), 320, 380),
    "Where the line is flat, air resistance equals weight and the resultant force is zero.");
}

export function stoppingTypicalBars() {
  const speeds = [[20, 6, 6], [30, 9, 14], [50, 15, 38], [70, 21, 75]], m = 2.4;
  const rows = speeds.map(([v, think, brake], i) => {
    const y = 34 + i * 58;
    return lab(10, y - 8, `At ${v} mph`, "start") + rect(10, y, think * m, 24, "#8fb7ec", K) + rect(10 + think * m, y, brake * m, 24, "#e8a15a", K) +
      lab(16 + (think + brake) * m, y + 18, `${think + brake} m`, "start");
  }).join("");
  return picture("Typical stopping distances",
    diagram("Stacked bars of thinking distance plus braking distance. 20 miles per hour: 6 plus 6 is 12 metres. 30: 9 plus 14 is 23 metres. 50: 15 plus 38 is 53 metres. 70: 21 plus 75 is 96 metres.",
      rows + rect(10, 264, 18, 18, "#8fb7ec", K) + lab(36, 279, "thinking distance", "start") + rect(10, 292, 18, 18, "#e8a15a", K) + lab(36, 307, "braking distance", "start"), 320, 318),
    "The thinking part grows steadily with speed. The braking part grows much faster.");
}

export function stoppingGraph() {
  const X = v => 46 + v * 3.5, Y = d => 210 - d * 1.9;
  const line = (values, colour) => path("M" + [[0, 0], [20, values[0]], [30, values[1]], [50, values[2]], [70, values[3]]].map(([v, d]) => `${X(v)} ${Y(d)}`).join("L"), colour, 3) +
    [20, 30, 50, 70].map((v, i) => dot(X(v), Y(values[i]), 3.5, colour)).join("");
  return picture("Stopping distance and speed",
    diagram("A graph of distance against speed from 0 to 70 miles per hour. Thinking distance is a straight line reaching 21 metres. Braking distance curves upwards to 75 metres. Stopping distance, the sum, curves up to 96 metres.",
      axes("speed (mph)", "distance (m)") + line([12, 23, 53, 96], K) + line([6, 14, 38, 75], ORANGE) + line([6, 9, 15, 21], BLUE) +
      [0, 30, 50, 70].map(v => lab(X(v), 228, v, "middle", 15)).join("") + [50, 100].map(d => lab(40, Y(d) + 5, d, "end", 15)) .join("") +
      lab(214, 34, "stopping", "end") + lab(308, 130, "braking", "end") + lab(306, 196, "thinking", "end"), 320, 260),
    "Stopping distance = thinking distance + braking distance. Only thinking distance is a straight line.");
}

export function reflectionRays() {
  return picture("The law of reflection",
    diagram("A ray of light hits a flat mirror and reflects. A dashed normal is drawn at right angles to the mirror. The angle of incidence i equals the angle of reflection r.",
      `<g transform="translate(14 0)">` + rect(30, 176, 260, 14, "#cfd8df") + path("M40 190l-10 12M70 190l-10 12M100 190l-10 12M130 190l-10 12M160 190l-10 12M190 190l-10 12M220 190l-10 12M250 190l-10 12M280 190l-10 12", EDGE, 1.4) +
      path("M160 30V176", K, 1.6, "none", 'stroke-dasharray="6 5"') + path("M60 66L160 176L260 66", ORANGE, 3) + arrow(60, 66, 114, 125.4, ORANGE, 3) + arrow(160, 176, 218, 112.2, ORANGE, 3) +
      path("M133 146Q145 136 160 136Q175 136 187 146", K, 1.4) + lab(139, 126, "i") + lab(181, 126, "r") + lab(160, 20, "normal") + lab(-8, 52, "incident ray", "start") + lab(328, 52, "reflected ray", "end") + lab(160, 222, "mirror") + "</g>", 348, 232),
    "Both angles are measured from the normal, not from the mirror.");
}

export function earParts() {
  const skin = "#eec3a4", line = "#8a5a44", bone = "#efe3c2";
  return picture("How sound reaches the inner ear",
    diagram("A simplified section through an ear. Sound waves enter the outer ear and travel along the ear canal to the eardrum. Three small bones pass the vibrations to the coiled, fluid filled inner ear, and a nerve carries impulses to the brain.",
      path("M74 40C30 22 12 70 22 112C28 140 30 170 46 190C58 206 76 196 72 180C68 166 60 158 68 148C82 140 112 136 132 138L166 140L172 98L132 102C106 104 90 100 80 92C68 80 80 70 86 62C94 52 90 46 74 40Z", line, 2, skin) +
      path("M66 54C40 44 30 76 36 104C40 122 50 128 58 122C66 116 58 106 64 98", line, 2) +
      path("M80 104C100 110 122 111 170 106L167 132C132 130 100 128 82 134C70 126 70 110 80 104Z", line, 1.5, "#f8e3d4") +
      path("M170 103Q180 119 166 136", "#7a4aa0", 4) +
      path("M176 118L186 96q6 -10 12 -2q4 7 -4 10l-6 4l-6 14z", line, 1.2, bone) + path("M194 102q12 -8 17 2q2 8 -6 10l-2 14l-4 -1l0 -13q-8 -4 -5 -12z", line, 1.2, bone) +
      
      `<circle cx="248" cy="124" r="27" fill="#cfe6cf" stroke="#4f7f55" stroke-width="2"/>` +
      path("M225 122c2 -30 50 -28 48 4c-2 28 -38 30 -38 6c0 -20 28 -20 26 -2c-1 10 -14 10 -13 0", "#4f7f55", 3) +
      `<path d="M201 126q1 -5 7 -5l13 -10h7v26h-7l-13 -7q-6 2 -7 -4z M210 126l11 -8v13z" fill="${bone}" fill-rule="evenodd" stroke="${line}" stroke-width="1.2" stroke-linejoin="round"/>` +
      path("M262 147q14 28 46 32", "#d9a324", 7) +
      [92, 106, 120].map(x => path(`M${x} 112q7 7 0 14`, BLUE, 2.4)).join("") +
      lab(12, 228, "outer ear", "start") + lead(44, 212, 52, 190) + lab(112, 196, "ear canal") + lead(112, 178, 118, 130) +
      lab(150, 58, "eardrum") + lead(154, 64, 172, 106) + lab(214, 228, "three small bones") + lead(206, 210, 200, 132) +
      lab(252, 58, "inner ear") + lead(252, 64, 250, 96) + lab(314, 206, "nerve", "end") + lead(296, 189, 290, 177), 320, 240),
    "Sound waves in air make the eardrum vibrate. The bones pass the vibrations to the inner ear. Not to scale.");
}

export function echoSounding() {
  return picture("Echo sounding",
    diagram("A ship sends a pulse of ultrasound down to the sea bed. The pulse reflects and travels back up to the ship.",
      rect(0, 62, 320, 188, "#d6eaf6", "none") + path("M0 62H320", BLUE, 2) + path("M100 40H220L204 72H118Z", EDGE, 2, "#8fa0b3") + rect(138, 22, 38, 18, METAL) +
      path("M0 232Q60 220 130 232T320 228V250H0Z", "#8a7a5a", 2, "#c9b48c") +
      arrow(130, 80, 130, 214, ORANGE, 3) + arrow(190, 214, 190, 80, BLUE, 3) + lab(120, 140, "pulse", "end") + lab(120, 160, "sent", "end") + lab(200, 140, "echo", "start") + lab(200, 160, "returns", "start") + lab(160, 272, "sea bed"), 320, 282),
    "Distance to the sea bed = speed × time ÷ 2, because the pulse goes there and back.");
}

const coil = (x, y, turns, gap, ry, colour = COPPER) => Array.from({ length: turns }, (_, i) => `<ellipse cx="${x + i * gap}" cy="${y}" rx="6" ry="${ry}" fill="none" stroke="${colour}" stroke-width="3"/>`).join("");

export function relayCircuit() {
  // Cell symbol: a long thin plate and a short thick plate.
  return picture("A relay",
    diagram("Two separate circuits. The first has a switch, a cell and a coil with an iron core. The coil can pull a pivoted iron arm onto a contact. That completes the second circuit, which has a battery and a motor.",
      rect(52, 90, 66, 22, METAL) + coil(62, 101, 6, 9, 20) +
      path("M62 81V62H24V168M24 178V206H44M68 206H103V121", K, 2) + path("M13 168H35", K, 1.8) + path("M17 178H31", K, 4) +
      dot(44, 206, 3, K) + dot(68, 206, 3, K) + path("M44 206L63 193", K, 2) +
      path("M150 164L174 82", "#5b6b7a", 9) + dot(150, 164, 5, "#fff", K) + arrow(158, 101, 126, 101, BLUE) +
      dot(140, 78, 4, K) + path("M140 78V48H306V122M306 158V218H255M226 218H150V169", K, 2) + dot(306, 140, 18, "#fff", K) + lab(306, 146, "M") +
      path("M226 208V228M249 208V228", K, 1.8) + path("M232 213V223M255 213V223", K, 4) + path("M232 218H249", K, 1.4, "none", 'stroke-dasharray="3 3"') +
      lab(64, 150, "coil") + lead(68, 134, 72, 123) + lab(44, 178, "cell", "start") + lab(56, 232, "switch") +
      lab(128, 24, "contacts (open)", "end") + lead(116, 30, 138, 74) + lab(186, 118, "iron arm", "start") + lead(182, 113, 167, 110) +
      lab(296, 182, "motor", "end") + lab(243, 250, "larger supply"), 334, 260),
    "Close the switch: the coil becomes a magnet, pulls the iron arm and closes the contacts. A small current switches on a much larger one.");
}

export function loudspeakerParts() {
  // The coil: turns of wire wound round the middle pole of the magnet. The far side of each turn is paler.
  const far = [96, 105, 114, 123].map(x => path(`M${x} 170C${x - 6} 150 ${x - 2} 118 ${x + 4.5} 106`, "#d9a77f", 3)).join("");
  const near = [96, 105, 114, 123].map(x => path(`M${x + 4.5} 106C${x + 14} 112 ${x + 15} 164 ${x + 9} 170`, COPPER, 4.5)).join("");
  return picture("A moving-coil loudspeaker",
    diagram("A section through a loudspeaker. A permanent magnet has a south pole around the outside and a north pole in the middle. A coil of wire is wound round the middle pole, in the gap, and is fixed to a paper cone. It is joined to an alternating current supply, so the coil and cone move in and out and make sound waves.",
      path("M30 66H122V96H64V180H122V210H30Z", EDGE, 2, "#8fa0b3") + far + path("M64 114H118V162H64Z", EDGE, 2, "#c9838a") + near +
      lab(92, 87, "S") + lab(92, 201, "S") + lab(80, 144, "N") +
      path("M135 108L232 42C222 80 222 196 232 234L135 168Z", "#6d5332", 2, "#d9c29a") + `<ellipse cx="232" cy="138" rx="11" ry="96" fill="#eadcbc" stroke="#6d5332" stroke-width="2"/>` +
      path("M126 108H136M126 168H136", "#6d5332", 3) + path("M132 170V245M148 178V245", K, 1.8) + dot(140, 258, 14, "#fff", K) + lab(140, 264, "~", "middle", 22) +
      arrow(166, 138, 212, 138, BLUE) + arrow(212, 138, 166, 138, BLUE) + [262, 280, 298].map(x => path(`M${x} 104q14 34 0 68`, BLUE, 2.4)).join("") +
      lab(10, 258, "permanent", "start") + lab(10, 278, "magnet", "start") + lead(48, 241, 48, 212) + lab(146, 30, "coil") + lead(142, 37, 126, 108) +
      lab(232, 22, "paper cone") + lead(226, 28, 222, 50) + lab(141.5, 296, "alternating current") + lab(286, 206, "sound"), 320, 304),
    "Current in the coil gives a force (motor effect). Alternating current reverses the force again and again, so the cone vibrates and pushes the air.");
}

export function inducedPd() {
  return picture("Inducing a potential difference",
    diagram("A bar magnet being pushed into a coil of wire. The coil is joined to a voltmeter, which shows a potential difference while the magnet moves.",
      rect(14, 80, 50, 34, "#e3776b") + rect(64, 80, 50, 34, "#8fb0d8") + lab(39, 103, "N") + lab(89, 103, "S") + arrow(30, 62, 110, 62, BLUE) + lab(70, 48, "move") +
      coil(160, 97, 8, 14, 38) + path("M160 135V184H188M258 135V184H232", K, 2) + dot(210, 184, 22, "#fff", K) + lab(210, 191, "V", "middle", 20) +
      lab(70, 140, "magnet") + lab(212, 40, "coil") + lead(212, 46, 212, 60) + lab(210, 228, "voltmeter"), 320, 238),
    "A faster movement, a stronger magnet or more turns gives a bigger p.d. No movement gives none.");
}

export function transformerCore() {
  const turns = (x, ys) => ys.map(y => path(`M${x - 8} ${y}L${x + 42} ${y + 9}`, COPPER, 4)).join("");
  return picture("A step-up transformer",
    diagram("A square iron core. The primary coil on the left has four turns and is joined to an alternating supply. The secondary coil on the right has eight turns and gives a larger potential difference.",
      path("M70 40H250V220H70Z M104 74V186H216V74Z", EDGE, 2, METAL, 'fill-rule="evenodd"') +
      turns(70, [96, 116, 136, 156]) + turns(216, [82, 95, 108, 121, 134, 147, 160, 173]) +
      path("M62 96H26M62 156H26", K, 2) + path("M258 91H294M258 182H294", K, 2) + lab(28, 133, "~", "middle", 30) + lab(160, 24, "iron core") + lead(160, 30, 160, 48) +
      lab(60, 250, "primary coil") + lab(60, 270, "(fewer turns)") + lab(256, 250, "secondary coil") + lab(256, 270, "(more turns)"), 320, 280),
    "The two coils are not joined. A changing magnetic field in the core links them.");
}
