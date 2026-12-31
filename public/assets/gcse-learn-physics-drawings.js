// Drawn figures for the GCSE forces and waves Learn lessons.
// Black labels and straight black label lines; force arrows start at the object and their length shows their size.
import { diagram, line, picture } from "./catchup-models.js";

const K = "#000", F = "#b4540a", BLUE = "#2f5f96", GRID = "#d5dbe1", FILL = "#dce8f5";
const lab = (x, y, value, anchor = "middle", size = 17) => `<text x="${x}" y="${y}" fill="${K}" font-size="${size}" text-anchor="${anchor}" font-weight="600">${value}</text>`;
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, K, 1.3);
// A straight arrow with a solid head. "both" adds a head at the start.
function arrow(x1, y1, x2, y2, colour = K, width = 3, both = false) {
  const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + width;
  const head = (x, y, d) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(x - d * (h * c - h * .55 * s)).toFixed(1)} ${(y - d * (h * s + h * .55 * c)).toFixed(1)}L${(x - d * (h * c + h * .55 * s)).toFixed(1)} ${(y - d * (h * s - h * .55 * c)).toFixed(1)}Z" fill="${colour}"/>`;
  const back = h - 2;
  return `<path d="M${(both ? x1 + back * c : x1).toFixed(1)} ${(both ? y1 + back * s : y1).toFixed(1)}L${(x2 - back * c).toFixed(1)} ${(y2 - back * s).toFixed(1)}" stroke="${colour}" stroke-width="${width}"/>${head(x2, y2, 1)}${both ? head(x1, y1, -1) : ""}`;
}
const axes = (x, top, base, right) => `<path d="M${x} ${top}V${base}H${right}" fill="none" stroke="${K}" stroke-width="2"/>`;
// Caption with worked working: one step on each line, and a line with "=" can only break before the "=".
const working = (title, drawing, lines) => {
  const figure = picture(title, drawing, lines.map(l => l.includes("=") ? l.replace(/ /g, "\u00a0").replace("\u00a0=", " =") : l).join("\n"));
  figure.querySelector("figcaption span").style.whiteSpace = "pre-line";
  return figure;
};
const dashed = (d, colour = K) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
const sine = (x0, x1, mid, amp, length) => { let d = ""; for (let x = x0; x <= x1; x += 2) d += `${d ? "L" : "M"}${x} ${(mid - amp * Math.sin((x - x0) / length * 2 * Math.PI)).toFixed(1)}`; return d; };

export function waveTypes() {
  let coils = "";
  for (let i = 0; i < 40; i++) { const u = 16 + i * 7.4; coils += line(u + 11 * Math.sin((u - 16) / 118 * 2 * Math.PI), 196, u + 11 * Math.sin((u - 16) / 118 * 2 * Math.PI), 246, BLUE, 2.2); }
  return picture("Transverse and longitudinal waves",
    diagram("Top: a transverse wave on a rope. The energy moves to the right and each part of the rope moves up and down. Bottom: a longitudinal wave on a spring. The energy moves to the right and each coil moves left and right. Where coils are close together is a compression and where they are spread out is a rarefaction.", `
      ${lab(10, 20, "transverse", "start")}${arrow(196, 14, 308, 14)}${lab(190, 20, "energy", "end")}
      <path d="${sine(16, 306, 92, 36, 145)}" fill="none" stroke="${BLUE}" stroke-width="3.5"/>
      ${arrow(52, 50, 52, 134, F, 2.6, true)}${lab(62, 148, "oscillation", "start")}
      ${lab(10, 178, "longitudinal", "start")}${arrow(196, 172, 308, 172)}${lab(190, 178, "energy", "end")}
      ${coils}
      ${lab(75, 281, "compression")}${lead(75, 265, 75, 249)}
      ${lab(252, 281, "rarefaction")}${lead(252, 265, 252, 249)}
      ${arrow(120, 298, 200, 298, F, 2.6, true)}${lab(160, 322, "oscillation")}
      `, 320, 330),
    "Transverse: the oscillations are perpendicular (at right angles) to the direction of energy transfer. Longitudinal: the oscillations are parallel to it. In both, energy moves along but the material does not.");
}

export function waveMeasurements() {
  return picture("Amplitude and wavelength",
    diagram("A wave drawn either side of a dashed rest position. An arrow from the rest position up to a crest shows the amplitude. An arrow from one crest to the next crest shows the wavelength.", `
      ${dashed("M10 130H310")}
      <path d="${sine(20, 300, 130, 58, 140)}" fill="none" stroke="${BLUE}" stroke-width="3.5"/>
      ${dashed("M55 72V34M195 72V34")}${arrow(55, 40, 195, 40, F, 2.4, true)}${lab(125, 27, "wavelength")}
      ${arrow(195, 130, 195, 74, F, 2.4, true)}${lab(204, 108, "amplitude", "start")}
      ${lab(55, 105, "crest")}${lead(55, 89, 55, 75)}
      ${lab(125, 222, "trough")}${lead(125, 205, 125, 190)}
      ${lab(314, 222, "rest position", "end")}${lead(282, 206, 308, 132)}
      `, 320, 232),
    "Measure the amplitude from the rest position, not from trough to crest. A wavelength is one complete wave.");
}

export function refractionBlock() {
  const rad = d => d * Math.PI / 180, i = rad(50), r = rad(31);
  const inX = 112, inY = 90, height = 100, outX = inX + height * Math.tan(r), outY = inY + height, len = 82;
  const sx = inX - len * Math.sin(i), sy = inY - len * Math.cos(i), ex = outX + 70 * Math.sin(i), ey = outY + 70 * Math.cos(i);
  const arc = (cx, cy, from, to, rr) => `<path d="M${(cx + rr * Math.cos(rad(from))).toFixed(1)} ${(cy + rr * Math.sin(rad(from))).toFixed(1)}A${rr} ${rr} 0 0 ${to > from ? 1 : 0} ${(cx + rr * Math.cos(rad(to))).toFixed(1)} ${(cy + rr * Math.sin(rad(to))).toFixed(1)}" fill="none" stroke="${K}" stroke-width="1.4"/>`;
  return picture("Refraction through a glass block",
    diagram("A ray of light enters the top of a rectangular glass block and bends towards the normal, a dashed line at right angles to the surface. At the bottom of the block it leaves and bends away from the normal, so it is parallel to the ray that went in. i is the angle of incidence and r is the angle of refraction.", `
      <rect x="30" y="${inY}" width="232" height="${height}" fill="${FILL}" stroke="${BLUE}" stroke-width="2"/>
      ${dashed(`M${inX} 26V154`)}${dashed(`M${outX.toFixed(1)} 150V258`)}
      ${line(sx, sy, inX, inY, F, 3)}${arrow(sx, sy, (sx + inX) / 2, (sy + inY) / 2, F, 3)}
      ${line(inX, inY, outX, outY, F, 3)}${arrow(inX, inY, (inX + outX) / 2, (inY + outY) / 2, F, 3)}
      ${line(outX, outY, ex, ey, F, 3)}${arrow(outX, outY, outX + 46 * Math.sin(i), outY + 46 * Math.cos(i), F, 3)}
      ${arc(inX, inY, -140, -90, 30)}${lab(96, 52, "i")}
      ${arc(inX, inY, 90, 59, 46)}${lab(123, 152, "r")}
      ${lab(314, 30, "normal", "end")}${lead(252, 26, inX + 2, 34)}
      ${lab(256, 124, "glass", "end")}${lab(36, 82, "air", "start")}
      `, 320, 262),
    "Higher tier. Light slows down in glass, so it bends towards the normal. It speeds up again as it leaves, so it bends away from the normal.");
}

export function emSpectrum() {
  const groups = [["radio waves", "#f4e3d3"], ["microwaves", "#f6e9c9"], ["infrared", "#f3d5cf"], ["visible light", "#dcefd9"], ["ultraviolet", "#e3dbf2"], ["X-rays", "#dbe6f4"], ["gamma rays", "#d8edee"]];
  return picture("The electromagnetic spectrum",
    diagram("Seven boxes from top to bottom: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. Frequency increases down the list. Wavelength increases up the list.", `
      ${groups.map(([name, colour], n) => `<rect x="76" y="${12 + n * 38}" width="168" height="34" rx="4" fill="${colour}" stroke="#59636f" stroke-width="1.4"/>${lab(160, 35 + n * 38, name)}`).join("")}
      ${arrow(46, 272, 46, 16, F, 3)}<text transform="translate(28 144) rotate(-90)" font-size="17" font-weight="600" text-anchor="middle" fill="${K}">longer wavelength</text>
      ${arrow(274, 16, 274, 272, BLUE, 3)}<text transform="translate(292 144) rotate(90)" font-size="17" font-weight="600" text-anchor="middle" fill="${K}">higher frequency</text>
      `, 320, 284),
    "All of these travel at the same speed in a vacuum. Radio waves have the longest wavelength. Gamma rays have the highest frequency.");
}

export function carFreeBody() {
  return picture("A free body diagram of a car",
    diagram("A car drawn as a box. An arrow up shows the normal contact force and an arrow of the same length down shows the weight. A long arrow to the right shows the driving force and a shorter arrow to the left shows friction.", `
      <rect x="126" y="112" width="68" height="44" rx="5" fill="${FILL}" stroke="${K}" stroke-width="2"/>
      ${arrow(160, 112, 160, 36, F, 3.5)}${arrow(160, 156, 160, 232, F, 3.5)}${arrow(194, 134, 306, 134, F, 3.5)}${arrow(126, 134, 62, 134, F, 3.5)}
      ${lab(160, 24, "normal contact force")}${lab(160, 254, "weight")}
      ${lab(312, 106, "driving", "end")}${lab(312, 126, "force", "end")}${lab(62, 122, "friction")}
      `, 320, 264),
    "Up and down are equal, so they balance. The driving force is longer than the friction arrow, so the resultant force is to the right and the car accelerates.");
}

export function resolveForce() {
  return picture("Resolving a force",
    diagram("A single force points up and to the right from a dot. Its horizontal component points right and its vertical component points up. Dashed lines complete a rectangle with the force as its diagonal.", `
      ${dashed("M250 182V62H60")}
      ${arrow(60, 182, 250, 62, F, 4)}${arrow(60, 182, 250, 182, BLUE, 3)}${arrow(60, 182, 60, 62, BLUE, 3)}
      <circle cx="60" cy="182" r="6" fill="${K}"/>
      ${lab(190, 140, "force", "start")}${lead(186, 132, 158, 122)}
      ${lab(155, 212, "horizontal component")}${lab(10, 40, "vertical component", "start")}
      `, 320, 224),
    "Higher tier. Draw it to scale: the two components at right angles have the same effect as the one force.");
}

export function fallingForces() {
  const faller = (x, air, title) => `${lab(x, 20, title[0], "middle", 16)}${lab(x, 39, title[1], "middle", 16)}<circle cx="${x}" cy="140" r="11" fill="${FILL}" stroke="${K}" stroke-width="2"/>${arrow(x, 151, x, 223, F, 3.5)}${air ? arrow(x, 129, x, 129 - air, BLUE, 3.5) : ""}`;
  return picture("Forces on a falling skydiver",
    diagram("Three stages of a fall. At the start there is only a long weight arrow down. As the skydiver speeds up, a shorter air resistance arrow points up. At terminal velocity the air resistance arrow is the same length as the weight arrow.", `
      ${faller(56, 0, ["start of", "the fall"])}${faller(160, 36, ["speeding", "up"])}${faller(264, 72, ["terminal", "velocity"])}
      <path d="M12 252h26" stroke="${F}" stroke-width="5"/>${lab(46, 258, "weight", "start")}
      <path d="M140 252h26" stroke="${BLUE}" stroke-width="5"/>${lab(174, 258, "air resistance", "start")}
      `, 320, 268),
    "The weight stays the same. Air resistance grows as the speed grows, so the resultant force and the acceleration get smaller until both are zero.");
}

export function skydiverGraph() {
  return picture("A skydiver's velocity–time graph",
    diagram("A velocity–time graph. The velocity rises steeply, then less steeply, and levels off at a high terminal velocity. When the parachute opens the velocity falls quickly and then levels off at a much lower terminal velocity.", `
      ${axes(40, 30, 214, 312)}
      <path d="M40 214C62 130 90 66 140 62H178C186 150 206 170 244 172H304" fill="none" stroke="${BLUE}" stroke-width="3.6"/>
      ${dashed("M178 62V214")}
      ${lab(96, 46, "terminal velocity", "start", 16)}
      ${lab(196, 100, "parachute opens", "start", 16)}
      ${lab(312, 192, "new, lower", "end", 16)}${lab(312, 209, "terminal velocity", "end", 16)}
      ${lab(8, 18, "Velocity", "start")}${lab(176, 240, "Time")}
      `, 320, 248),
    "A flat line means the forces are balanced. When the parachute opens, air resistance is much bigger than weight, so the skydiver slows until the forces balance again.");
}

export function springGraph() {
  return picture("Force and extension for a spring",
    diagram("A graph of force against extension. The line is straight from the origin up to a point marked as the limit of proportionality. After that point the line curves.", `
      ${axes(46, 30, 210, 310)}
      <path d="M46 210L186 80" fill="none" stroke="${BLUE}" stroke-width="3.6"/>
      <path d="M186 80C214 54 246 48 296 48" fill="none" stroke="${F}" stroke-width="3.6"/>
      <circle cx="186" cy="80" r="5" fill="${K}"/>
      ${lab(312, 130, "limit of", "end")}${lab(312, 149, "proportionality", "end")}${lead(222, 116, 190, 85)}
      ${lab(128, 190, "straight line", "start")}${lead(136, 174, 110, 152)}
      ${lab(8, 18, "Force (N)", "start")}${lab(178, 236, "Extension (m)")}
      `, 320, 244),
    "In the straight part, extension is directly proportional to force, and the gradient of this graph is the spring constant.");
}

export function stoppingBars() {
  const m = 3.5, row = (y, speed, think, brake) => `${lab(12, y - 10, speed, "start")}<rect x="12" y="${y}" width="${think * m}" height="32" fill="#f6e9c9" stroke="${K}" stroke-width="1.5"/><rect x="${12 + think * m}" y="${y}" width="${brake * m}" height="32" fill="${FILL}" stroke="${K}" stroke-width="1.5"/>${lab(12 + think * m / 2, y + 22, think + " m", "middle", 15)}${lab(12 + (think + brake / 2) * m, y + 22, brake + " m", "middle", 15)}`;
  return picture("Stopping distance at two speeds",
    diagram("Two bars. At 30 miles per hour the thinking distance is 9 metres and the braking distance is 14 metres. At 60 miles per hour the thinking distance is 18 metres and the braking distance is 55 metres.", `
      ${row(34, "30 mph", 9, 14)}${row(100, "60 mph", 18, 55)}
      <rect x="12" y="158" width="18" height="18" fill="#f6e9c9" stroke="${K}" stroke-width="1.5"/>${lab(38, 173, "thinking distance", "start")}
      <rect x="12" y="186" width="18" height="18" fill="${FILL}" stroke="${K}" stroke-width="1.5"/>${lab(38, 201, "braking distance", "start")}
      `, 320, 212),
    "Typical values from the Highway Code. Doubling the speed doubles the thinking distance but makes the braking distance about four times bigger.");
}

export function pushWall() {
  return picture("A pair of forces",
    diagram("A person pushes a wall. One arrow on the wall points right, showing the force of the person on the wall. An arrow of the same length on the person points left, showing the force of the wall on the person.", `
      <rect x="226" y="34" width="34" height="182" fill="#e4dbd3" stroke="${K}" stroke-width="2"/>
      <g fill="none" stroke="#3d4a55" stroke-width="7" stroke-linecap="round"><path d="M148 92L138 150L112 212M138 150L166 212M147 100L222 104"/></g><circle cx="154" cy="68" r="18" fill="#f1d9c8" stroke="#3d4a55" stroke-width="2.5"/>
      ${arrow(226, 124, 296, 124, F, 4)}${arrow(222, 124, 152, 124, BLUE, 4)}
      ${lab(314, 150, "person", "end", 15)}${lab(314, 167, "on wall", "end", 15)}
      ${lab(192, 148, "wall on", "middle", 15)}${lab(192, 165, "person", "middle", 15)}
      `, 320, 226),
    "The two forces are the same size, in opposite directions, and act on different objects. So they do not cancel out.");
}

export function trolleyCollision() {
  const trolley = (x, y, w, mass) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="4" fill="${FILL}" stroke="${K}" stroke-width="2"/><circle cx="${x + 12}" cy="${y + 40}" r="6" fill="#59636f"/><circle cx="${x + w - 12}" cy="${y + 40}" r="6" fill="#59636f"/>${lab(x + w / 2, y + 23, mass)}`;
  return working("A collision between two trolleys",
    diagram("Before: a 2 kilogram trolley moves right at 6 metres per second towards a 1 kilogram trolley that is not moving. After: the two trolleys are joined and move right together at 4 metres per second.", `
      ${lab(10, 14, "before", "start")}
      ${arrow(36, 44, 108, 44, F, 3.5)}${lab(72, 34, "6 m/s")}${trolley(30, 56, 84, "2 kg")}
      ${lab(230, 34, "0 m/s")}${trolley(196, 56, 68, "1 kg")}
      ${line(10, 108, 310, 108, "#59636f", 2)}
      ${lab(10, 136, "after", "start")}
      ${arrow(130, 160, 202, 160, F, 3.5)}${lab(166, 150, "4 m/s")}${trolley(92, 172, 84, "2 kg")}${trolley(176, 172, 68, "1 kg")}
      ${line(10, 224, 310, 224, "#59636f", 2)}
      `, 320, 232),
    ["momentum = mass × velocity", "Before: 2 × 6 = 12 kg m/s", "After: 3 × 4 = 12 kg m/s", "Total momentum is conserved."]);
}

export function addingForces() {
  const box = (x, y) => `<rect x="${x}" y="${y - 22}" width="56" height="44" rx="5" fill="${FILL}" stroke="${K}" stroke-width="2"/>`;
  return picture("Finding a resultant force",
    diagram("Top: forces of 6 newtons and 4 newtons both act to the right, giving a resultant of 10 newtons to the right. Bottom: 8 newtons acts to the right and 3 newtons to the left, giving a resultant of 5 newtons to the right.", `
      ${lab(10, 20, "same direction: add", "start")}
      ${box(30, 62)}${arrow(86, 50, 206, 50, F, 3.5)}${arrow(86, 76, 166, 76, F, 3.5)}${lab(216, 56, "6 N", "start")}${lab(176, 82, "4 N", "start")}
      ${arrow(58, 108, 258, 108, BLUE, 5)}${lab(160, 132, "resultant 10 N")}
      ${line(10, 146, 310, 146, GRID, 2)}
      ${lab(10, 170, "opposite directions: subtract", "start")}
      ${box(110, 212)}${arrow(166, 212, 286, 212, F, 3.5)}${arrow(110, 212, 65, 212, F, 3.5)}${lab(226, 202, "8 N")}${lab(87, 202, "3 N")}
      ${arrow(138, 250, 213, 250, BLUE, 5)}${lab(176, 276, "resultant 5 N")}
      `, 320, 286),
    "In each example the arrow lengths are to scale. Always give the direction of a resultant force as well as its size.");
}

export function weightEarthMoon() {
  // Both scales run from 0 to 100 N, 1 unit to 1 N. As on a real newtonmeter, the spring stretches and the
  // mass hangs lower when the weight is bigger.
  const CAP = "#2f5f96", STEEL = "#59636f";
  const spring = (x, from, to) => Array.from({length: 11}, (_, n) => {
    const step = (to - from) / 11, y = from + n * step, f = v => v.toFixed(1);
    return `<path d="M${x - 9} ${f(y)}C${x - 7} ${f(y - 3)} ${x + 7} ${f(y - 3)} ${x + 9} ${f(y + step / 2)}" fill="none" stroke="#a9b2bb" stroke-width="1.6"/><path d="M${x + 9} ${f(y + step / 2)}C${x + 7} ${f(y + step / 2 + 4)} ${x - 7} ${f(y + step + 1)} ${x - 9} ${f(y + step)}" fill="none" stroke="${STEEL}" stroke-width="2.4"/>`;
  }).join("");
  const meter = (x, place, weight, reading) => {
    const at = 76 + weight, end = 210 + weight, top = end + 16;
    const ticks = Array.from({length: 21}, (_, k) => k * 5).map(n => `${line(x - 1, 76 + n, x + (n % 20 === 0 ? 10 : n % 10 === 0 ? 7 : 4), 76 + n, K, 1.1)}${n % 20 ? "" : `<text x="${x + 30}" y="${81 + n}" fill="${K}" font-size="13" text-anchor="end">${n}</text>`}`).join("");
    return `${lab(x, 16, place)}${line(x - 34, 26, x + 34, 26, K, 4)}
      <circle cx="${x}" cy="36" r="8" fill="none" stroke="${STEEL}" stroke-width="3"/>
      <rect x="${x - 34}" y="52" width="68" height="138" fill="#eef5fb" stroke="#8fa3b5" stroke-width="1.5"/>
      <rect x="${x - 2}" y="58" width="34" height="126" fill="#fff" stroke="#c3ccd4" stroke-width="1"/>
      ${lab(x + 30, 70, "N", "end", 13)}${ticks}
      <path d="M${x - 29} 58V184" stroke="#fff" stroke-width="3"/>
      ${spring(x - 16, 58, at)}${line(x - 27, at, x + 11, at, "#c0392b", 3.5)}
      ${line(x - 16, at, x - 16, 190, STEEL, 2)}${line(x - 16, 190, x, 196, STEEL, 2)}
      <rect x="${x - 38}" y="42" width="76" height="14" rx="5" fill="${CAP}"/><rect x="${x - 38}" y="184" width="76" height="14" rx="5" fill="${CAP}"/>
      ${line(x, 198, x, end, STEEL, 3)}
      <path d="M${x} ${end}c0 4 8 4 8 11c0 10-16 10-16 1" fill="none" stroke="${STEEL}" stroke-width="3" stroke-linecap="round"/>
      <path d="M${x - 9} ${top + 8}v-3c0-9 18-9 18 0v3" fill="none" stroke="${STEEL}" stroke-width="3"/>
      <path d="M${x - 32} ${top + 8}h64v46c0 5-14 7-32 7s-32-2-32-7z" fill="#d9c27a" stroke="#7d6a2c" stroke-width="2"/>
      <ellipse cx="${x}" cy="${top + 8}" rx="32" ry="5" fill="#ecdca0" stroke="#7d6a2c" stroke-width="1.5"/>
      ${lab(x, top + 31, "mass")}${lab(x, top + 50, "8 kg")}${lab(x, 394, reading)}`;
  };
  return working("The same mass on the Earth and the Moon",
    diagram("An 8 kilogram mass hangs from a newtonmeter with a scale from 0 to 100 newtons. On Earth the spring stretches so that the pointer is at 80 newtons. On the Moon the same 8 kilogram mass stretches it less, so it hangs higher and the reading is 12.8 newtons.", `
      ${meter(86, "Earth", 80, "weight = 80 N")}${meter(234, "Moon", 12.8, "weight = 12.8 N")}
      `, 320, 404),
    ["W = m g", "Earth: W = 8 × 10 = 80 N", "Moon: W = 8 × 1.6 = 12.8 N", "On the Moon, g is about 1.6 N/kg. The mass is the same but the weight is smaller."]);
}

export function workDoneBox() {
  const box = (x, dash) => `<rect x="${x}" y="70" width="62" height="56" rx="4" fill="${dash ? "none" : FILL}" stroke="${K}" stroke-width="2"${dash ? ' stroke-dasharray="6 5"' : ""}/>`;
  return working("Work done pushing a box",
    diagram("A box is pushed to the right along the floor by a force of 30 newtons. A dashed box shows where it ends up. An arrow underneath shows that it moves a distance of 5 metres.", `
      ${box(58, false)}${box(230, true)}
      ${arrow(6, 98, 58, 98, F, 4)}${lab(10, 60, "30 N", "start")}
      ${line(10, 127, 310, 127, "#59636f", 2.5)}
      ${dashed("M89 132V172M261 132V172")}${arrow(89, 160, 261, 160, BLUE, 2.6, true)}${lab(175, 188, "5 m")}
      `, 320, 198),
    ["work done = force × distance", "work done = 30 × 5", "work done = 150 J", "The distance is measured along the direction of the force."]);
}

export function leslieCube() {
  const wave = (x0, x1, y) => { let d = `M${x0} ${y}`; for (let x = x0; x <= x1 - 12; x += 2) d += `L${x} ${(y + 5 * Math.sin((x - x0) / 7)).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="${F}" stroke-width="2.6"/>${arrow(x1 - 18, y, x1, y, F, 2.6)}`; };
  return picture("Comparing surfaces with a Leslie cube",
    diagram("A Leslie cube seen from above, filled with hot water. Its four sides are matt black, shiny black, white and shiny silver. An infrared detector faces the matt black side at a measured distance.", `
      <rect x="62" y="62" width="100" height="100" fill="#f7d9d2" stroke="${K}" stroke-width="1.5"/>
      <path d="M162 62V162" stroke="#222" stroke-width="9"/><path d="M62 62H162" stroke="#555" stroke-width="9"/><path d="M62 62V162" stroke="#fff" stroke-width="6"/><path d="M62 162H162" stroke="#aab4be" stroke-width="9"/>
      ${lab(112, 108, "hot")}${lab(112, 128, "water")}
      ${lab(112, 36, "shiny black")}${lab(112, 194, "shiny silver")}${lab(10, 112, "white", "start")}
      ${wave(170, 252, 112)}
      <rect x="256" y="88" width="30" height="48" rx="5" fill="${FILL}" stroke="${K}" stroke-width="2"/>${lab(271, 74, "detector")}
      ${lab(178, 36, "matt black", "start")}${lead(196, 42, 165, 76)}
      ${dashed("M167 162V216M256 140V216")}${arrow(167, 210, 256, 210, BLUE, 2.4, true)}${lab(212, 236, "same distance")}
      `, 320, 246),
    "Turn the cube so that each side faces the detector in turn. Keep the distance and the water temperature the same. Matt black gives the highest reading and shiny silver the lowest.");
}

export function waveSpeed() {
  return working("Why wave speed is frequency × wavelength",
    diagram("Four whole waves in a row, each 3 metres long. Together they are 12 metres long. They are the waves made in one second by a source with a frequency of 4 hertz.", `
      ${dashed("M16 90H304")}
      <path d="${sine(16, 304, 90, 30, 72)}" fill="none" stroke="${BLUE}" stroke-width="3.5"/>
      ${dashed("M16 90V34M88 90V34M304 90V146")}${dashed("M16 90V146")}
      ${arrow(16, 40, 88, 40, F, 2.4, true)}${lab(52, 27, "3 m")}
      ${arrow(16, 140, 304, 140, F, 2.4, true)}${lab(160, 164, "4 waves × 3 m = 12 m")}
      `, 320, 174),
    ["At 4 Hz, four waves are made each second. So the front of the wave travels 12 m in 1 s.", "wave speed = frequency × wavelength", "wave speed = 4 × 3", "wave speed = 12 m/s"]);
}

// ---- Lessons that had no still drawing ----

const STEEL = "#59636f", WOOD = "#d9b98a", BRASS = "#d9c27a", BRASS_EDGE = "#7d6a2c", SKIN = "#f0c9a8";
const box = (x, y, w, h, fill = FILL, edge = K, width = 2, round = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${fill}" stroke="${edge}" stroke-width="${width}"/>`;
const dot = (x, y, r, fill = K, edge = fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="2"/>`;

const pulley = (x, y) => `${dot(x, y, 12, "#eef1f4", STEEL)}${dot(x, y, 3, STEEL)}`;
// A slotted mass on a hanger, hanging from (x, y).
const hanger = (x, y, discs = 3) => `${line(x, y, x, y + 16 + discs * 12, STEEL, 2.5)}${Array.from({length: discs}, (_, n) => box(x - 14, y + 16 + n * 12, 28, 11, BRASS, BRASS_EDGE, 1.5)).join("")}`;

export function accelerationGraph() {
  const X = t => 56 + t * 56, Y = v => 232 - v * 7;
  const ticks = [0, 1, 2, 3, 4].map(t => `${line(X(t), 232, X(t), 237, K, 1.5)}${lab(X(t), 254, t, "middle", 14)}`).join("")
    + [0, 5, 10, 15, 20, 25].map(v => `${line(51, Y(v), 56, Y(v), K, 1.5)}${line(56, Y(v), X(4), Y(v), GRID, 1)}${lab(46, Y(v) + 5, v, "end", 14)}`).join("");
  return working("The gradient gives the acceleration",
    diagram("A velocity–time graph. The line goes straight from 5 metres per second at 0 seconds to 25 metres per second at 4 seconds. A dashed triangle shows the change in velocity, 20 metres per second, and the time, 4 seconds.", `
      ${ticks}${axes(56, 40, 232, 296)}
      ${line(X(0), Y(5), X(4), Y(25), BLUE, 4)}${dashed(`M${X(0)} ${Y(5)}H${X(4)}V${Y(25)}`, F)}
      ${lab(X(2), Y(5) + 20, "time = 4 s")}${lab(X(4) - 8, Y(12), "change = 20 m/s", "end", 15)}
      ${lab(8, 24, "velocity in m/s", "start", 15)}${lab(176, 276, "time in s", "middle", 15)}
      `, 320, 284),
    ["a = ⟦Δv|t⟧", "a = ⟦25 − 5|4⟧", "a = ⟦20|4⟧", "a = 5 m/s²"]);
}

export function trolleySetup() {
  // Labels sit beside the parts, with no label lines.
  const gate = x => `${line(x, 150, x, 104, STEEL, 4)}${box(x - 9, 66, 18, 42, "#2b2f33", "#111", 1.5, 3)}${dot(x, 92, 3, "#e5483b")}`;
  return working("Trolley, light gates and hanging masses",
    diagram("A trolley with an upright card on a runway on a bench. A string goes from the trolley over a pulley clamped at the end of the bench to masses hanging on a hanger. The card passes through two light gates, which are wired to a data logger.", `
      ${line(24, 166, 24, 270, "#a07c4f", 9)}${line(262, 166, 262, 270, "#a07c4f", 9)}
      ${box(8, 152, 270, 21, WOOD, BRASS_EDGE)}${box(14, 146, 254, 7, "#c9ced4", STEEL, 1.2, 2)}
      ${gate(174)}${gate(230)}
      <path d="M174 150C174 205 130 186 130 212M230 150C230 205 190 188 190 212" fill="none" stroke="#333" stroke-width="1.6"/>
      ${box(46, 78, 24, 32, "#fff", K, 1.6, 1)}${box(30, 110, 68, 28, "#c94f43", "#7a2a22")}${dot(44, 140, 7, "#333")}${dot(84, 140, 7, "#333")}
      ${line(98, 128, 284, 128, K, 1.4)}<path d="M284 128a11 11 0 0 1 11 11" fill="none" stroke="${K}" stroke-width="1.4"/>
      ${line(272, 158, 284, 139, STEEL, 5)}${box(264, 150, 16, 20, STEEL, "#333", 1.2, 2)}${pulley(284, 139)}
      ${hanger(295, 139, 0)}${line(295, 155, 295, 196, K, 1.4)}${hanger(295, 190, 3)}
      ${box(112, 212, 96, 46, "#dfe4e9", STEEL, 2, 6)}${box(122, 220, 46, 22, "#cfe8d4", "#4d6b57", 1.2, 2)}${dot(188, 231, 6, "#555")}
      ${line(47, 71, 69, 71, K, 1.3)}<path d="M46 71l5-3v6zM70 71l-5-3v6z" fill="${K}"/>${lab(58, 62, "card 10 cm")}
      ${lab(64, 129, "trolley", "middle", 16).replace("<text ", '<text style="fill:#fff" ')}
      <text x="134" y="133" text-anchor="middle" font-size="16" font-weight="600" fill="${K}" stroke="#f4f8f7" stroke-width="5" paint-order="stroke">string</text>
      ${lab(202, 56, "light gates")}${lab(296, 119, "pulley")}${lab(72, 168, "runway", "middle", 15)}
      ${lab(299, 265, "masses")}${lab(160, 278, "data logger")}
      `, 332, 288),
    ["The hanging masses pull the trolley.", "Each gate gives a speed:", "speed = ⟦card length|time⟧", "The data logger also times gate to gate:", "acceleration = ⟦speed change|time⟧"]);
}

export function balancedMotion() {
  const block = (y, title, speed) => `${lab(10, y, title, "start")}${box(122, y + 26, 76, 40)}${line(20, y + 67, 300, y + 67, STEEL, 2)}
    ${speed ? `${arrow(122, y + 46, 62, y + 46, F)}${arrow(198, y + 46, 258, y + 46, F)}${lab(92, y + 36, "resistive", "middle", 15)}${lab(236, y + 36, "driving", "middle", 15)}` : ""}
    ${lab(160, y + 92, speed ? "constant velocity" : "stays still")}`;
  return picture("No resultant force",
    diagram("Top: a box at rest with no resultant force stays still. Bottom: a box that is already moving has a driving force and a resistive force of the same size, so it keeps moving at a constant velocity.", `
      ${block(20, "at rest", false)}${block(140, "already moving", true)}
      `, 320, 248),
    "In both, the resultant force is zero. The motion does not change. A moving object does not need a resultant force to keep it moving.");
}

export function forceAndMass() {
  const trolley = (y, mass, a) => `${lab(10, y, `mass = ${mass} kg`, "start")}${box(60, y + 30, 70, 20 + mass * 10, "#c94f43", "#7a2a22")}
    ${dot(74, y + 60 + mass * 10, 9, "#333")}${dot(116, y + 60 + mass * 10, 9, "#333")}${line(20, y + 70 + mass * 10, 300, y + 70 + mass * 10, STEEL, 2)}
    ${arrow(130, y + 42, 210, y + 42, F)}${lab(220, y + 47, "10 N", "start")}
    ${arrow(196, y + 18, 196 + a * 9, y + 18, BLUE)}${lab(186, y + 23, `a = ${a} m/s²`, "end", 15)}`;
  return working("The same force on a bigger mass",
    diagram("Two trolleys each pulled by a 10 newton force. The 1 kilogram trolley accelerates at 10 metres per second squared. The 2 kilogram trolley accelerates at 5 metres per second squared.", `
      ${trolley(20, 1, 10)}${trolley(140, 2, 5)}
      `, 320, 236),
    ["F = m a", "a = ⟦F|m⟧", "1 kg: a = ⟦10|1⟧ = 10 m/s²", "2 kg: a = ⟦10|2⟧ = 5 m/s²"]);
}

export function distanceTimeGraph() {
  const X = t => 46 + t * 8.5, Y = d => 232 - d * 1.8;
  const ticks = [0, 10, 20, 30].map(t => `${line(X(t), 232, X(t), 237, K, 1.5)}${lab(X(t), 254, t, "middle", 14)}`).join("")
    + [0, 25, 50, 75, 100].map(d => `${line(41, Y(d), 46, Y(d), K, 1.5)}${line(46, Y(d), X(30), Y(d), GRID, 1)}${lab(37, Y(d) + 5, d, "end", 14)}`).join("");
  return working("Reading a distance–time graph",
    diagram("A distance–time graph in three parts. From 0 to 10 seconds a sloping line rises to 25 metres. From 10 to 20 seconds the line is horizontal. From 20 to 30 seconds a steeper line rises to 100 metres.", `
      ${ticks}${axes(46, 36, 232, 310)}
      <path d="M${X(0)} ${Y(0)}L${X(10)} ${Y(25)}H${X(20)}L${X(30)} ${Y(100)}" fill="none" stroke="${BLUE}" stroke-width="4"/>
      ${lab(X(8), Y(48), "slow", "middle", 15)}${lead(X(8), Y(44), X(6), Y(16))}
      ${lab(X(15), Y(5), "stationary", "middle", 15)}${lead(X(15), Y(11), X(15), Y(24))}
      ${lab(X(20), Y(78), "faster", "middle", 15)}${lead(X(21.5), Y(74), X(25), Y(63))}
      ${lab(8, 22, "distance in m", "start", 15)}${lab(174, 276, "time in s", "middle", 15)}
      `, 320, 284),
    ["speed = ⟦distance|time⟧", "slow: speed = ⟦25|10⟧ = 2.5 m/s", "faster: speed = ⟦75|10⟧ = 7.5 m/s"]);
}

export function rulerDrop() {
  // Drawn from the site owner's reference photographs: the palm faces us, four straight fingers lie behind the
  // ruler and the thumb closes across the front of it. Each hand is drawn pointing left, with the ruler's centre
  // line at x = 0, and is mirrored for the other arm.
  const EDGE = "#7a4a2e", NAIL = "#fbe6da";
  const place = (x, y, flip, inner) => `<g transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const fingers = [[-12, -36], [-1, -42], [10, -40], [21, -29]].map(([y, tip]) => `<rect x="${tip}" y="${y}" width="${40 - tip}" height="11.5" rx="5.7" fill="${SKIN}" stroke="${EDGE}" stroke-width="1.8"/><path d="M${tip + 13} ${y + 3}v6" stroke="${EDGE}" stroke-width="1"/>`).join("");
  const palm = (sleeve, edge) => `<path d="M21 -17C29 -31 56 -31 72 -17L98 -7V35H74C60 45 34 43 22 35C15 28 15 -9 21 -17Z" fill="${SKIN}" stroke="${EDGE}" stroke-width="1.8"/>
    <rect x="84" y="-13" width="16" height="52" rx="3" fill="${sleeve}" stroke="${edge}" stroke-width="1.8"/>
    <path d="M36 -6C52 2 58 20 55 36M24 6q5 4 4 12" fill="none" stroke="${EDGE}" stroke-width="1.2"/>`;
  const thumb = lift => `<g transform="rotate(${lift} 48 -14)"><path d="M54 -27L1 -23Q-10 -15 0 -7L44 -2Z" fill="${SKIN}"/><path d="M40 -26L1 -23Q-10 -15 0 -7L36 -3" fill="none" stroke="${EDGE}" stroke-width="1.8"/>
    <rect x="-5" y="-20" width="11" height="10" rx="3.5" fill="${NAIL}" stroke="${EDGE}" stroke-width="1"/><path d="M22 -21v5M24 -9v4" stroke="${EDGE}" stroke-width="1"/></g>`;
  // A 30 cm ruler, 4 units to 1 cm, with a mark every 2 cm.
  const ruler = (x, zero) => `${box(x - 10, zero - 126, 20, 134, "#fbeea8", BRASS_EDGE, 1.5, 2)}${Array.from({length: 16}, (_, n) => line(x - 10, zero - n * 8, x - (n % 5 ? 5 : 1), zero - n * 8, K, 1)).join("")}${[0, 10, 20, 30].map(v => `<text x="${x + 3}" y="${zero - v * 4 + 4}" fill="${K}" font-size="10" text-anchor="middle" font-weight="600">${v}</text>`).join("")}`;
  const A = ["#6d4aa0", "#3f2a63"], B = ["#2f7fc1", "#1c4f7c"];
  // One picture: the dropper's arm from the left at the top, the catcher's arm from the right, resting on a bench.
  // top is the y of the picture's top edge. The top of the catcher's index finger is at top + 174.
  // After the catch the dropper's hand is left out: it no longer matters.
  const scene = (top, zero, released) => `${released ? "" : place(150, top + 74, true, fingers)}${place(150, top + 186, false, fingers)}${ruler(150, top + zero)}
    ${released ? "" : place(150, top + 74, true, palm(...A) + thumb(0))}
    ${box(206, top + 222, 44, 9, WOOD, BRASS_EDGE)}${line(240, top + 231, 240, top + 256, STEEL, 5)}
    ${place(150, top + 186, false, palm(...B) + thumb(released ? 0 : 30))}`;
  const T = 226;
  return picture("The ruler drop test",
    diagram("Two pictures, one above the other, seen from the side with the palms facing us. Before the drop: the dropper holds the top of a vertical ruler between thumb and fingers. The catcher rests an arm on a bench with the thumb lifted away from the fingers, and the zero mark at the bottom of the ruler is level with the top of the catcher's index finger. After the drop: the ruler has fallen and the catcher's thumb has closed on it. The distance from the zero mark up to the top of the catcher's index finger is the distance the ruler fell.", `
      ${lab(10, 22, "before drop", "start")}
      ${scene(0, 174, false)}
      ${dashed("M84 174H140", F)}
      ${lab(204, 79, "dropper", "start", 15)}${lead(200, 74, 193, 74)}
      ${lab(96, 216, "catcher", "end", 15)}${lead(99, 211, 107, 211)}
      ${lab(84, 252, "zero level with", "middle", 15)}${lab(84, 270, "top of index finger", "middle", 15)}
      ${line(0, 284, 300, 284, GRID, 2)}
      ${lab(10, 308, "after drop", "start")}
      ${scene(T, 226, true)}
      ${dashed(`M84 ${T + 174}H113M84 ${T + 226}H140`, F)}${arrow(92, T + 174, 92, T + 226, F, 2.4, true)}
      ${lab(78, T + 197, "distance", "end", 15)}${lab(78, T + 215, "fallen", "end", 15)}
      `, 300, T + 262),
    "Rest your arm on the bench. Do not warn the person when you let go. Read the ruler level with the top of the index finger. Repeat and take a mean. A bigger distance means a longer reaction time.");
}

export function vectorArrows() {
  const grid = Array.from({length: 10}, (_, n) => line(20 + n * 30, 20, 20 + n * 30, 200, GRID, 1)).join("") + Array.from({length: 7}, (_, n) => line(20, 20 + n * 30, 290, 20 + n * 30, GRID, 1)).join("");
  return picture("Vectors drawn to scale",
    diagram("Three arrows on squared paper, where one square is 5 newtons. A 10 newton force to the right is two squares long. A 20 newton force to the right is four squares long. A 15 newton force upwards is three squares long.", `
      ${grid}
      ${arrow(50, 50, 110, 50, F, 4)}${lab(122, 56, "10 N to the right", "start", 15)}
      ${arrow(50, 110, 170, 110, F, 4)}${lab(182, 116, "20 N", "start", 15)}
      ${arrow(230, 200, 230, 110, F, 4)}${lab(222, 165, "15 N up", "end", 15)}
      ${arrow(50, 222, 80, 222, K, 2, true)}${lab(92, 228, "1 square = 5 N", "start", 15)}
      `, 320, 236),
    "The length of the arrow shows the size. The way it points shows the direction. Twice the force is drawn twice as long.");
}

const BANDS = [["radio", "broadcasting"], ["microwaves", "satellites, cooking"], ["infrared", "heaters, cameras"], ["visible light", "fibre optics"], ["ultraviolet", "lamps, sun tanning"], ["X-rays", "medical images"], ["gamma rays", "treating cancer"]];
const bandColours = ["#eef4fa", "#e1ecf6", "#d4e4f2", "#fff3c4", "#e9dcf5", "#f6d9d5", "#f0c4be"];

export function emHarm() {
  const rows = BANDS.map(([name], n) => `${box(58, 30 + n * 32, 120, 32, bandColours[n], STEEL, 1, 0)}${lab(118, 51 + n * 32, name, "middle", 15)}`).join("");
  return picture("Which waves can harm us",
    diagram("The electromagnetic spectrum drawn as a column from radio waves at the top to gamma rays at the bottom. Frequency increases downwards. Ultraviolet is linked to sunburn, ageing skin and skin cancer. X-rays and gamma rays are ionising and can cause mutations and cancer.", `
      ${rows}
      ${arrow(34, 34, 34, 250, K, 2.4)}<text transform="translate(22 142) rotate(-90)" fill="${K}" font-size="15" text-anchor="middle" font-weight="600">higher frequency</text>
      ${lab(190, 170, "sunburn,", "start", 15)}${lab(190, 188, "skin cancer", "start", 15)}
      <path d="M184 192h8v60h-8" fill="none" stroke="${K}" stroke-width="1.5"/>${lab(200, 208, "ionising:", "start", 15)}${lab(200, 226, "mutations,", "start", 15)}${lab(200, 244, "cancer", "start", 15)}
      `, 320, 262),
    "The higher the frequency, the more damage the waves can do. Some high-energy ultraviolet can also ionise.");
}

export function emUses() {
  const rows = BANDS.map(([name, use], n) => `${box(36, 12 + n * 36, 112, 36, bandColours[n], STEEL, 1, 0)}${lab(92, 35 + n * 36, name, "middle", 15)}${lab(158, 35 + n * 36, use, "start", 15)}`).join("");
  return picture("One use for each type of wave",
    diagram("The electromagnetic spectrum from radio waves to gamma rays with one use beside each: radio for broadcasting, microwaves for satellites and cooking, infrared for heaters and cameras, visible light for fibre optics, ultraviolet for lamps and sun tanning, X-rays for medical images and gamma rays for treating cancer.", `
      ${rows}
      ${arrow(18, 16, 18, 260, K, 2.4)}<text transform="translate(11 138) rotate(-90)" fill="${K}" font-size="13" text-anchor="middle" font-weight="600">higher frequency</text>
      `, 320, 272),
    "Frequency increases and wavelength decreases going down the list.");
}

export function rippleTank() {
  // Drawn at an angle, as the apparatus looks on the bench. Labels sit beside the parts.
  const front = (n, y0, y1) => { return `M${n} ${y0}L${n + 34} ${y1}`; };
  const waves = (xs, y0, y1, colour, width) => xs.map(x => `<path d="${front(x, y0, y1)}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round"/>`).join("");
  return picture("A ripple tank",
    diagram("A shallow tank of water on four legs. A wooden rod carrying a small motor hangs on two elastic bands so that it just touches the water and makes straight waves. A lamp above the tank casts shadows of the waves on to a white card underneath, which has a ruler beside it.", `
      <path d="M40 318L200 318L246 258L86 258Z" fill="#fff" stroke="${STEEL}" stroke-width="1.6"/>
      ${waves([70, 96, 122, 148, 174], 308, 268, "#8d949c", 4)}
      ${box(34, 322, 170, 12, "#f3d27a", BRASS_EDGE, 1.2, 1)}${Array.from({length: 17}, (_, n) => line(38 + n * 9.8, 322, 38 + n * 9.8, n % 5 ? 326 : 329, K, .8)).join("")}
      ${line(80, 152, 80, 272, "#9aa3ac", 6)}${line(294, 152, 294, 272, "#9aa3ac", 6)}
      <path d="M20 186L260 186L310 130L70 130Z" fill="#e3e7eb" stroke="${STEEL}" stroke-width="2"/>
      <path d="M37 180L253 180L293 136L80 136Z" fill="#bfe0f4" stroke="${BLUE}" stroke-width="1.5"/>
      ${waves([118, 148, 178, 208, 238], 176, 140, "#fff", 3)}
      <path d="M20 186H260L310 130V150L260 206H20Z" fill="#c9d0d7" stroke="${STEEL}" stroke-width="1.6"/>
      ${line(26, 200, 26, 300, STEEL, 7)}${line(254, 200, 254, 300, STEEL, 7)}
      ${line(62, 56, 146, 56, STEEL, 5)}${line(78, 56, 74, 164, "#e08a2c", 2.4)}${line(130, 56, 104, 132, "#e08a2c", 2.4)}
      <path d="M62 172L104 126L116 130L74 176Z" fill="${WOOD}" stroke="${BRASS_EDGE}" stroke-width="1.8"/>
      ${box(78, 134, 30, 20, "#4a525b", "#222", 1.5, 8)}
      ${line(222, 0, 222, 22, STEEL, 4)}<path d="M208 22H236L250 48H194Z" fill="#dfe4e9" stroke="${STEEL}" stroke-width="1.6"/>${dot(222, 54, 8, "#ffe38a", BRASS_EDGE)}
      ${lab(256, 40, "lamp", "start")}${lab(44, 150, "motor", "end")}
      ${lab(112, 116, "wooden rod", "start")}${lab(268, 116, "water")}
      ${lab(150, 250, "wave shadows")}${lab(228, 334, "ruler")}
      `, 320, 342),
    "The lamp casts shadows of the waves on to a white card. Measure across ten waves and divide by 10 to find the wavelength. Multiply the wavelength by the frequency to get the wave speed.");
}

export function stringWaves() {
  const loops = sign => Array.from({length: 3}, (_, n) => `M${56 + n * 64} 104q32 ${(n % 2 ? 1 : -1) * sign * 36} 64 0`).join("");
  return picture("Waves on a string",
    diagram("A signal generator is wired to a vibration generator on a bench. The vibration generator shakes one end of a string. The string passes over a wooden bridge and a pulley clamped to the bench, and is pulled tight by hanging masses. Between the generator and the bridge the string vibrates in three loops. Each loop is half a wavelength.", `
      ${line(22, 162, 22, 250, "#a07c4f", 9)}${line(262, 162, 262, 250, "#a07c4f", 9)}
      ${box(6, 150, 278, 13, WOOD, BRASS_EDGE)}
      ${box(28, 116, 42, 34, "#d9742b", "#7c3f12", 1.8, 5)}${box(24, 112, 50, 8, "#4a525b", "#222", 1.2, 2)}${line(56, 112, 56, 104, STEEL, 5)}
      <path d="${loops(1)}" fill="none" stroke="${BLUE}" stroke-width="3"/><path d="${loops(-1)}" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4"/>
      ${line(248, 104, 290, 104, K, 1.6)}<path d="M290 104a11 11 0 0 1 11 11" fill="none" stroke="${K}" stroke-width="1.6"/>
      <path d="M248 104L260 150H236Z" fill="${WOOD}" stroke="${BRASS_EDGE}" stroke-width="1.8"/>
      ${line(276, 150, 290, 116, STEEL, 6)}${box(268, 146, 18, 22, STEEL, "#333", 1.2, 2)}${pulley(290, 115)}
      ${line(301, 115, 301, 190, K, 1.4)}${hanger(301, 184, 3)}
      ${[120, 184].map(x => dot(x, 104, 4)).join("")}
      ${dashed("M120 96V60M184 96V60")}${arrow(120, 66, 184, 66, F, 2.4, true)}
      <path d="M38 150C30 190 66 176 66 200" fill="none" stroke="#b3362a" stroke-width="2"/><path d="M58 150C58 182 92 176 92 200" fill="none" stroke="#222" stroke-width="2"/>
      ${box(32, 200, 112, 58, "#dfe4e9", STEEL, 2, 6)}${box(42, 210, 54, 26, "#fff", STEEL, 1.2, 2)}<path d="${sine(46, 92, 223, 8, 23)}" fill="none" stroke="${BLUE}" stroke-width="1.8"/>${dot(122, 224, 11, "#4a525b")}${line(122, 224, 129, 217, "#fff", 2)}${dot(66, 247, 4, "#b3362a")}${dot(92, 247, 4, "#222")}
      ${lab(152, 34, "half a")}${lab(152, 52, "wavelength")}
      ${lab(48, 62, "vibration")}${lab(48, 80, "generator")}
      ${lab(232, 184, "bridge")}${lab(294, 92, "pulley")}
      ${lab(318, 262, "masses", "end")}${lab(88, 276, "signal generator")}
      `, 320, 284),
    "The signal generator sets the frequency. Count the loops between the vibration generator and the bridge, and measure that length. Divide by the number of loops, then double it to get the wavelength.");
}


const FIELD = "#2f5f96";
const fieldHead = (x, y, s) => `<path d="M${x + 6 * s} ${y}l${-12 * s} -6v12Z" fill="${FIELD}"/>`;
const fieldLine = d => `<path d="${d}" fill="none" stroke="${FIELD}" stroke-width="1.8"/>`;
const pole = (x, y, letter) => `<circle cx="${x}" cy="${y}" r="13" fill="${letter === "N" ? "#e8a7a1" : "#cfd6dc"}" stroke="${K}" stroke-width="1"/>` + lab(x, y + 6, letter);
export function barMagnetField() {
  // Field lines between two poles are arcs of circles that pass through both poles.
  const cy = 132, half = 56;
  const arcs = [80, 108, 130].map(deg => { const f = deg * Math.PI / 180, R = half / Math.sin(f), h = half * Math.tan(f / 2);
    return [-1, 1].map(s => fieldLine(`M${160 + half} ${cy}A${R.toFixed(1)} ${R.toFixed(1)} 0 ${deg > 90 ? 1 : 0} ${s < 0 ? 0 : 1} ${160 - half} ${cy}`) + fieldHead(160, +(cy + s * h).toFixed(1), -1)).join(""); }).join("");
  return picture("The field around a bar magnet",
    diagram("A bar magnet with south on the left and north on the right. Field lines leave the north pole, curve round outside the magnet and go into the south pole. They are closest together at the poles.",
      arcs + fieldLine(`M226 ${cy}H312M8 ${cy}H94`) + fieldHead(274, cy, 1) + fieldHead(52, cy, 1) +
      `<rect x="94" y="110" width="66" height="44" fill="#cfd6dc" stroke="${K}" stroke-width="1.2"/><rect x="160" y="110" width="66" height="44" fill="#e8a7a1" stroke="${K}" stroke-width="1.2"/>` + lab(127, 139, "S", "middle", 20) + lab(193, 139, "N", "middle", 20), 320, 264),
    "The arrows go from north to south. The lines are closest at the poles, where the field is strongest.");
}
export function wireField() {
  const ring = (rx, ry) => `<ellipse cx="160" cy="120" rx="${rx}" ry="${ry}" fill="none" stroke="${FIELD}" stroke-width="1.8"/>`;
  const head = (x, y) => `<path d="M${x + 7} ${y}l-12 -6v12Z" fill="${FIELD}"/>`;
  // The far half of each circle is drawn before the wire and the near half after it.
  const near = (rx, ry) => `<path d="M${160 - rx} 120A${rx} ${ry} 0 0 0 ${160 + rx} 120" fill="none" stroke="${FIELD}" stroke-width="1.8"/>`;
  const rings = [[36, 13], [66, 24], [118, 43]];
  return picture("The field around a wire",
    diagram("A straight, upright wire with a current flowing up it. The magnetic field lines are circles around the wire. They are closer together near the wire.",
      rings.map(r => ring(...r)).join("") + `<rect x="155" y="22" width="10" height="196" fill="#d98a55" stroke="#8c4a10" stroke-width="1"/>` + rings.map(r => near(...r)).join("") + rings.map(([, ry]) => head(178, 120 + ry * .985)).join("") +
      arrow(186, 74, 186, 28, K, 3) + lab(198, 56, "current", "start") + lab(8, 196, "magnetic field", "start"), 320, 226),
    "The field is strongest close to the wire, where the circles are closest together.");
}
export function solenoidField() {
  const xs = Array.from({length: 7}, (_, i) => 97 + i * 21), cy = 120;
  const back = xs.map(x => `<path d="M${x + 4} 90A9 30 0 0 1 ${x + 4} 150" fill="none" stroke="#a8643a" stroke-width="4"/>`).join("");
  const front = xs.map(x => `<path d="M${x + 4} 90A9 30 0 0 0 ${x + 4} 150" fill="none" stroke="#d98a55" stroke-width="5"/>`).join("");
  const loop = s => [[8, 100, 84], [18, 62, 48]].map(([a, h, out]) => {
    const y = cy + s * a, t = cy + s * h;
    return fieldLine(`M90 ${y}H236C${236 + out} ${y} ${200 + out} ${t} 160 ${t}S${84 - out} ${y} 90 ${y}`) + fieldHead(160, t, -1);
  }).join("");
  return picture("The field of a solenoid",
    diagram("A coil of wire called a solenoid. Inside it the field lines are straight, parallel and close together. Outside, they curve round from the north end on the right to the south end on the left, like the field of a bar magnet.",
      back + loop(-1) + loop(1) + fieldLine("M10 120H310") + front + [102, 112, 120, 128, 138].map(y => `<path d="M176 ${y}l-9 -4v8Z" fill="${FIELD}"/>`).join("") + pole(18, 120, "S") + pole(302, 120, "N"), 320, 240),
    "Inside, the field is strong and uniform (the same everywhere). Outside, it is like the field of a bar magnet.");
}
