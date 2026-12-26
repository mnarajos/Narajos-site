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
  const sign = (x, y, s) => lab(x, y, s, "middle", 22);
  return picture("Charging by rubbing",
    diagram("A cloth and a polythene rod. Electrons move from the cloth to the rod. The rod is then negatively charged and the cloth is equally positively charged.",
      path("M20 34q30 -12 60 0t52 4v52q-24 10 -52 0t-60 0z", EDGE, 2, "#f2dfc4") + rect(176, 50, 132, 28, "#d5dde4", EDGE, 'rx="14"') +
      [46, 76, 106].map(x => sign(x, 70, "+")).join("") + [202, 242, 282].map(x => sign(x, 71, "−")).join("") +
      arrow(122, 64, 186, 64, BLUE) + lab(154, 22, "electrons move") + lab(70, 126, "cloth: positive") + lab(242, 126, "rod: negative"), 320, 138),
    "A polythene rod rubbed with a cloth. Only electrons move, and the two charges are equal in size.");
}

export function gasVolume() {
  const particles = (x, pts) => pts.map(([a, b]) => dot(x + a, b, 6, "#7aa7d6", BLUE)).join("");
  const cylinder = (x, top) => path(`M${x} 30V190H${x + 110}V30`, EDGE, 3) + rect(x + 2, top, 106, 14, METAL) + path(`M${x + 55} ${top}V14`, EDGE, 6);
  return picture("Halving the volume of a gas",
    diagram("Two cylinders with the same eight gas particles. In the second, the piston has been pushed down to halve the volume, so the particles are closer together.",
      cylinder(24, 46) + cylinder(186, 110) +
      particles(24, [[20, 82], [58, 70], [90, 100], [34, 122], [74, 134], [22, 164], [56, 176], [92, 160]]) +
      particles(186, [[18, 140], [48, 134], [78, 146], [96, 132], [24, 170], [52, 162], [74, 178], [96, 166]]) +
      lab(79, 214, "volume V") + lab(241, 214, "volume ½V") + lab(79, 236, "pressure p") + lab(241, 236, "pressure 2p"), 320, 246),
    "Same particles, same temperature. In the smaller volume they hit the walls more frequently.");
}

export function fissionDiagram() {
  const nucleus = (x, y, r) => dot(x, y, r, "#d9b3d6", "#7a4a86");
  const neutron = (x, y) => dot(x, y, 7, "#8b949d", K);
  return picture("Fission of a uranium nucleus",
    diagram("A neutron is absorbed by a large uranium nucleus. The nucleus splits into two smaller nuclei of similar size, three neutrons and gamma rays.",
      neutron(160, 14) + arrow(160, 26, 160, 56) + lab(176, 20, "neutron", "start") + nucleus(160, 92, 34) + lab(204, 98, "uranium", "start") + arrow(160, 130, 160, 162) +
      nucleus(70, 214, 26) + nucleus(250, 214, 26) + lab(70, 264, "smaller nucleus") + lab(250, 264, "smaller nucleus") +
      neutron(122, 182) + neutron(160, 250) + neutron(198, 182) +
      path("M140 208q5 -8 10 0t10 0t10 0t10 0", ORANGE, 2.4) + lab(160, 232, "gamma"), 320, 274),
    "Energy is released. The neutrons can go on to split more nuclei.");
}

export function leverDiagram() {
  return picture("A lever",
    diagram("A bar on a pivot. A large load pushes down close to the pivot. A small effort pushes down far from the pivot, on the other side.",
      rect(20, 90, 280, 12, "#c89b6d") + path("M96 102l-24 42h48z", EDGE, 2, METAL) + rect(30, 52, 44, 38, "#8fa0b3") +
      arrow(52, 102, 52, 190, ORANGE, 4) + arrow(286, 102, 286, 142, ORANGE, 4) + lab(52, 212, "load (large)") + lab(276, 166, "effort (small)", "middle") +
      lab(96, 166, "pivot") + path("M52 30H96M96 30H286M52 22V38M96 22V38M286 22V38", K, 1.4) + lab(74, 18, "short") + lab(191, 18, "long"), 340, 222),
    "The effort is further from the pivot than the load, so a small effort can balance a large load.");
}

export function upthrustDiagram() {
  return picture("Why there is upthrust",
    diagram("A block under water. Short arrows show a small pressure pushing down on its top. Longer arrows show a larger pressure pushing up on its deeper bottom face. The resultant is an upward force called upthrust.",
      rect(20, 24, 280, 232, "#d6eaf6", "none") + path("M20 24H300", BLUE, 2) + rect(100, 108, 120, 70, "#c89b6d") +
      [124, 160, 196].map(x => arrow(x, 76, x, 104, K)).join("") + [124, 160, 196].map(x => arrow(x, 236, x, 182, K)).join("") +
      lab(160, 62, "smaller pressure") + lab(160, 254, "larger pressure") + lab(34, 44, "water", "start"), 320, 264),
    "The bottom is deeper than the top, so the pressure on it is larger. The difference gives an upward force: upthrust.");
}

export function atmosphereColumn() {
  const rows = [[20, 2], [50, 3], [80, 4], [110, 6], [140, 9], [170, 13]];
  const dots = rows.flatMap(([y, count]) => Array.from({ length: count }, (_, i) => dot(100 + (i + .5) * 120 / count + (i % 2 ? 2 : -2), y + (i % 2 ? 7 : -3), 3.6, BLUE)));
  return picture("The atmosphere thins with height",
    diagram("A tall column of air above the ground. There are few molecules near the top and many near the ground.",
      rect(100, 4, 120, 188, "#eef5fb", "none") + dots.join("") + rect(60, 192, 200, 16, "#b9a27e") + lab(160, 228, "ground") +
      arrow(60, 180, 60, 20) + lab(52, 104, "higher", "end") + lab(232, 30, "fewer", "start") + lab(232, 50, "molecules", "start") + lab(232, 154, "more", "start") + lab(232, 174, "molecules", "start"), 320, 236),
    "Higher up there are fewer molecules above, so the weight of air and the pressure are smaller.");
}

const axes = (xName, yName) => path("M46 16V210H308", K, 2) + lab(177, 250, xName) + `<g transform="translate(18 113) rotate(-90)">${lab(0, 0, yName)}</g>`;

export function skydiverGraph() {
  return picture("A skydiver's velocity",
    diagram("A velocity against time graph. The curve rises steeply, then levels off at terminal velocity. When the parachute opens, velocity falls sharply and levels off at a lower terminal velocity.",
      axes("time", "velocity") + path("M46 210C70 110 100 52 160 50H188C196 130 214 160 250 164H304", BLUE, 3) +
      path("M188 50V210", EDGE, 1.2, "none", 'stroke-dasharray="4 4"') + lab(118, 34, "terminal velocity") + lab(194, 84, "parachute", "start") + lab(194, 104, "opens", "start") + lab(256, 130, "new terminal") + lab(256, 150, "velocity"), 320, 260),
    "Where the line is flat, air resistance equals weight and the resultant force is zero.");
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
      rect(30, 176, 260, 14, "#cfd8df") + path("M40 190l-10 12M70 190l-10 12M100 190l-10 12M130 190l-10 12M160 190l-10 12M190 190l-10 12M220 190l-10 12M250 190l-10 12M280 190l-10 12", EDGE, 1.4) +
      path("M160 30V176", K, 1.6, "none", 'stroke-dasharray="6 5"') + path("M60 66L160 176L260 66", ORANGE, 3) + arrow(60, 66, 114, 125.4, ORANGE, 3) + arrow(160, 176, 218, 112.2, ORANGE, 3) +
      path("M133 146Q145 136 160 136Q175 136 187 146", K, 1.4) + lab(139, 126, "i") + lab(181, 126, "r") + lab(160, 20, "normal") + lab(44, 52, "incident ray", "start") + lab(276, 52, "reflected ray", "end") + lab(160, 222, "mirror"), 320, 232),
    "Both angles are measured from the normal, not from the mirror.");
}

export function earParts() {
  return picture("How sound reaches the inner ear",
    diagram("A simplified ear. Sound waves travel down the ear canal to the eardrum. Three small bones pass the vibration to the coiled inner ear, and a nerve carries impulses away.",
      path("M20 62C60 50 80 96 150 94M20 190C60 202 80 140 150 142", "#b0735f", 3) + path("M152 90Q166 118 152 146", "#7a4aa0", 4) +
      path("M162 116L180 100L196 120L214 110", "#8a7a5a", 7) + path("M222 112c0 -34 56 -30 54 4c-2 30 -40 34 -42 8c-1 -20 26 -20 24 -4c-1 8 -10 9 -12 4", "#4f7f55", 5) + path("M270 134q18 22 40 26", "#d98324", 4) +
      [42, 60, 78].map(x => path(`M${x} 100q10 18 0 36`, BLUE, 2.4)).join("") +
      lab(20, 232, "sound wave", "start") + lead(60, 214, 60, 142) + lab(152, 40, "eardrum") + lead(154, 48, 155, 90) +
      lab(196, 206, "small bones") + lead(192, 188, 188, 116) + lab(268, 40, "inner ear") + lead(262, 48, 254, 88) + lab(312, 190, "nerve", "end") + lead(298, 176, 296, 160), 320, 242),
    "Vibrations pass from the air to the eardrum, then to the bones, then to the inner ear. Not to scale.");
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
  return picture("A relay",
    diagram("Two separate circuits. In the first, a switch and cell supply a coil with an iron core. The coil can pull a pivoted iron arm onto a contact, which completes a second circuit that runs a motor from a larger supply.",
      rect(52, 82, 66, 22, METAL) + coil(62, 93, 6, 9, 20) + path("M62 113V190H24V150M24 130V60H62V73", K, 2) + path("M12 130H36M18 150H30", K, 2.4) +
      dot(34, 190, 3, K) + dot(54, 190, 3, K) + rect(36, 186, 16, 8, "#fff", "none") + path("M34 190L50 178", K, 2) +
      path("M140 144L166 70", "#5b6b7a", 9) + dot(140, 144, 5, "#fff", K) + arrow(150, 92, 127, 92, BLUE) +
      dot(136, 62, 4, K) + path("M136 62V40H290V128M290 164V210H140V149", K, 2) + dot(290, 146, 18, "#fff", K) + lab(290, 152, "M") +
      path("M226 200V220M240 204V216", K, 2.4) + rect(229, 205, 8, 10, "#fff", "none") +
      lab(70, 34, "coil") + lead(70, 40, 80, 72) + lab(176, 136, "iron arm", "start") + lead(174, 130, 154, 110) + lab(196, 78, "contacts", "start") + lab(196, 98, "(open)", "start") + lead(192, 74, 142, 64) +
      lab(56, 222, "switch") + lab(290, 190, "motor", "end") + lab(233, 244, "larger supply"), 320, 254),
    "Close the switch: the coil becomes a magnet, pulls the iron arm and closes the contacts. A small current switches on a much larger one.");
}

export function loudspeakerParts() {
  return picture("A loudspeaker",
    diagram("A section through a loudspeaker. A coil of wire fixed to a paper cone sits in the gap of a permanent magnet. An alternating current makes the coil and cone move forwards and back.",
      path("M40 70H130V100H76V118H130V150H76V168H130V198H40Z", EDGE, 2, "#8fa0b3") + rect(102, 108, 46, 52, "none", "none") + coil(100, 109, 5, 9, 6) + coil(100, 159, 5, 9, 6) +
      path("M142 104L240 48M142 164L240 220", "#7a5a3a", 4) + path("M142 104V164", "#7a5a3a", 4) +
      arrow(186, 134, 250, 134, BLUE) + arrow(250, 134, 186, 134, BLUE) + [268, 286, 304].map(x => path(`M${x} 100q14 34 0 68`, BLUE, 2.4)).join("") +
      lab(70, 38, "magnet") + lead(70, 46, 62, 74) + lab(120, 236, "coil") + lead(120, 218, 120, 168) + lab(214, 30, "cone") + lead(214, 38, 222, 58) + lab(286, 236, "sound"), 320, 246),
    "When the current reverses, the force on the coil reverses (motor effect).");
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
