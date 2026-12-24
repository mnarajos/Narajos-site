// One leaf cross-section, drawn in a 205 by 166 unit space, so the Learn figure and the question figure always match.
// The question figure (practice-diagrams/leaf.svg) is this art at twice the size. If this file changes, make that file again.
export const poreX = 137;
export function leafSection({ vein = false } = {}) {
  const wall = "#2f6f4f", pale = "#dcefd9", green = "#c4e6bd", grain = "#3b8a45";
  const row = (y, h, from, to) => {
    const count = Math.round((to - from) / 22.5), width = (to - from) / count;
    return Array.from({length: count}, (_, i) => `<rect x="${(from + i * width + .5).toFixed(1)}" y="${y}" width="${(width - 1).toFixed(1)}" height="${h}" rx="3.5" fill="${pale}" stroke="${wall}" stroke-width="1.2"/>`).join("");
  };
  const grains = points => points.map(([x, y]) => `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="1.7" ry="2.8" fill="${grain}"/>`).join("");
  let art = `<rect x="2" y="3" width="203" height="6" rx="2" fill="#efd08a" stroke="#8a6a2c" stroke-width="1"/>` + row(11, 14, 2, 205);
  for (let i = 0; i < 14; i++) { const x = 2.5 + i * 14.5; art += `<rect x="${x}" y="27" width="13.5" height="43" rx="5" fill="${green}" stroke="${wall}" stroke-width="1.2"/>` + grains([[x + 3.4, 34], [x + 10, 37], [x + 3.4, 45], [x + 10, 49], [x + 3.4, 57], [x + 10, 62]]); }
  // Rounded cells that touch in places, with air spaces left between them.
  const cells = [[17, 82, 16, 10, -4], [48, 84, 16, 11, 6], [79, 82, 15, 10, -3], [109, 84, 15, 11, 8], [13, 105, 11, 11, 10], [38, 108, 15, 11, -8], [70, 106, 16, 11, 5], [101, 109, 14, 11, -6], [19, 133, 17, 12, 5], [53, 132, 16, 11, -6], [84, 133, 15, 12, 8], [109, 135, 10, 10, 0],
    ...(vein ? [[139, 81, 14, 9, -5], [172, 79, 14, 7, 4], [196, 80, 8, 8, 0], [165, 140, 11, 8, 0], [190, 139, 13, 9, -6]] : [[139, 82, 15, 9, -5], [170, 84, 16, 11, 6], [195, 82, 9, 10, 0], [132, 104, 13, 10, 0], [164, 109, 16, 11, -8], [167, 136, 13, 11, 5], [194, 134, 10, 12, 0]])];
  for (const [x, y, rx, ry, turn] of cells) art += `<g transform="rotate(${turn} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${green}" stroke="${wall}" stroke-width="1.2"/>${grains([[x - rx * .55, y - 1], [x, y + ry * .4], [x + rx * .55, y - 1]])}</g>`;
  if (vein) {
    const tube = (x, y, r, fill, edge, width) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${width}"/>`;
    art += `<ellipse cx="172" cy="109" rx="25" ry="22" fill="#f4f7ee" stroke="${wall}" stroke-width="1.2"/>` +
      [[161, 101], [172, 97], [183, 101]].map(([x, y]) => tube(x, y, 5.4, "#fff", "#23558c", 2.4)).join("") +
      [[158, 117], [166, 121], [174, 122], [182, 120], [188, 114], [170, 113], [178, 113]].map(([x, y]) => tube(x, y, 3.4, "#f8dcc4", "#b4540a", 1.3)).join("");
  }
  // Lower epidermis with one stoma between two guard cells.
  art += row(150, 13, 2, 119) + row(150, 13, 157, 205);
  for (const side of [-1, 1]) { const inner = poreX + side * 5, outer = poreX + side * 17; art += `<path d="M${inner + side * 3} 148Q${outer} 147 ${outer} 156.5Q${outer} 166 ${inner + side * 3} 165Q${inner - side} 156.5 ${inner + side * 3} 148Z" fill="${green}" stroke="${wall}" stroke-width="1.4"/>` + grains([[poreX + side * 12, 154], [poreX + side * 12, 160]]); }
  return art;
}
