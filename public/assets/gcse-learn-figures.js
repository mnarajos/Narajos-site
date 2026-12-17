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

function muscleCell() {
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

export const gcseLearnFigures = {
  "b1-spec": {after: 1, build: muscleCell}
};
