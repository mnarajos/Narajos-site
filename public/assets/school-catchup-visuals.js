import { airSac, arrow, blue, circle, compare, diagram, ink, line, node, periodicOutline,
  picture, rust, steps, teal, text, violet, waterArrow } from "./catchup-models.js";
import { photo } from "./catchup-photos.js";

function cells() {
  const host = node("div");
  const comparison = node("div", "", "school-cell-comparison");
  const views = [
    ["Cheek cell", "cheek", "Cheek cell with a cell membrane, cytoplasm, ribosomes, mitochondria and a nucleus containing DNA. Mitochondria are ovals with folded interiors."],
    ["Palisade cell", "palisade", "Palisade cell with a cell wall, cell membrane, cytoplasm, vacuole, ribosomes, chloroplasts, mitochondria and a nucleus containing DNA. Chloroplasts have stacks; mitochondria have folds."]
  ].map(([title, file, alt]) => {
    const figure = node("figure");
    const image = node("img");
    image.src = "/assets/ks3-diagrams/" + file + "-cell.svg";
    image.width = 360;
    image.height = 280;
    image.alt = alt;
    figure.append(node("figcaption", title), image);
    if (file === "palisade") figure.append(node("p", "In this specialised leaf cell, chloroplasts absorb light for photosynthesis."));
    return [title, figure];
  });
  const controls = node("div", "", "ks3-model-controls");
  const choices = ["Compare both", ...views.map(([title]) => "Inspect " + title.toLowerCase())];
  const buttons = choices.map((choice, index) => {
    const button = node("button", choice, "ks3-model-button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      views.forEach(([, figure], i) => { figure.hidden = index > 0 && index !== i + 1; });
      buttons.forEach((item, i) => item.setAttribute("aria-pressed", String(index === i)));
    });
    return button;
  });
  const option = node("label", "", "school-diagram-option");
  const greyscale = node("input");
  greyscale.type = "checkbox";
  greyscale.addEventListener("change", () => host.classList.toggle("school-greyscale", greyscale.checked));
  option.append(greyscale, " Greyscale");
  controls.append(...buttons);
  comparison.append(...views.map(([, figure]) => figure));
  host.append(controls, comparison, option, node("p", "Structures are enlarged for clarity."));
  return host;
}

function osmosis(forQuestion = false) {
  const water = [[55,56],[38,82],[103,60],[84,112],[47,135],[113,150],[58,168],[124,177],[22,100],[138,152],
    [217,53],[212,112],[250,81],[265,172],[206,163],[235,137]];
  const solute = [[116,100],[94,154],[205,78],[241,55],[275,101],[209,139],[246,166],[272,124]];
  const drawing = `
    <rect x="14" y="33" width="292" height="154" rx="10" fill="#e6f3fa" stroke="${ink}" stroke-width="2"/>
    <rect x="154" y="32" width="12" height="155" fill="#90b8c8" stroke="${blue}"/>
    ${[54,81,108,135,162].map(y => line(154,y,166,y,"white",3)).join("")}
    ${water.map(([x,y]) => circle(x,y,4,"white",blue)).join("")}
    ${solute.map(([x,y]) => `<rect x="${x-5}" y="${y-5}" width="10" height="10" rx="1" fill="${violet}"/>`).join("")}
    ${forQuestion ? "" : [54,81,108].map(y => waterArrow(130,190,y)).join("")+waterArrow(190,130,135)}
    ${text(77,23,"A · more dilute",ink,17)}${text(237,23,"B · more concentrated",ink,17)}
    ${text(160,207,"Partially permeable membrane",ink,17)}
    ${circle(42,229,4,"white",blue)}${text(53,234,"Water",ink,17,"start")}
    <rect x="157" y="224" width="10" height="10" fill="${violet}"/>
    ${text(173,234,"Dissolved particles",ink,17,"start")}`;
  const description = "Equal volumes divided by a partially permeable membrane. Side A is more dilute, with more water particles and fewer dissolved particles. Side B is more concentrated, with fewer water particles and more dissolved particles.";
  return forQuestion ? picture("Sides A and B", diagram(description, drawing, 320, 244))
    : picture("Net water movement A → B",
      diagram(description + " Blue wavy arrows show water crossing the membrane: three point from A to B and one points from B to A.", drawing, 320, 244),
      "The blue wavy arrows show water. It crosses both ways, but more crosses from A to B.");
}

function activeTransport() {
  const root = diagram("A root hair extends from a root cell into a space between soil particles.", `
    <rect x="10" y="33" width="297" height="113" rx="18" fill="#f5eadb"/>
    <path d="M14 54Q43 24 70 41T97 72Q67 92 33 84Z M20 112Q43 96 70 107L116 148H23Z M123 48Q151 22 194 41L170 74H111Z"
      fill="#d5b58a" stroke="#8a6441" stroke-width="2"/>
    <path d="M310 61H227Q198 61 186 81L86 92Q72 95 77 104Q80 111 92 110L195 107Q209 126 228 128H310Z"
      fill="#d8efe3" stroke="${teal}" stroke-width="4"/>
    ${circle(252,94,12,"#b496cd",violet)}
    ${line(172,108,172,142,ink,1.7)}${text(172,163,"Root hair",ink,19)}
    ${text(63,25,"Soil",ink,19)}
    ${text(263,51,"Root cell",teal,19)}
    <rect x="89" y="83" width="45" height="33" rx="5" fill="none" stroke="${rust}" stroke-width="2" stroke-dasharray="4 4"/>`,320,172);
  const membrane = diagram("In the magnified membrane, fewer ions are outside than inside. One ion moves through a protein from outside into the cell using energy from respiration.", `
    <rect x="12" y="36" width="296" height="111" rx="9" fill="#e8f3ef"/>
    <path d="M147 36h26v111h-26Z" fill="#abcdbf" stroke="${teal}"/>
    <path d="M148 70q12 7 24 0v42q-12-7-24 0Z" fill="#e0c9eb" stroke="${violet}" stroke-width="2.5"/>
    ${[[53,61],[66,122],[201,52],[226,66],[267,56],[290,76],[222,121],[265,108],[287,134]].map(([x,y]) => circle(x,y,5,"#d8964e",rust)).join("")}
    ${circle(112,90,5,"#d8964e",rust)}${arrow(120,90,207,90,blue,3.5)}
    ${text(75,24,"Soil water",ink,19)}${text(240,24,"Inside cell",ink,19)}
    ${text(74,166,"Fewer ions",rust,19)}${text(250,166,"More ions",rust,19)}
    ${line(160,112,180,187,ink,1.7)}${text(160,207,"Membrane protein",ink,19)}`,320,218);
  return compare(picture("Root hair in the soil", root, "Zoom in where the root hair takes up mineral ions."),
    picture("Across the cell membrane", membrane, "Energy from respiration allows the cell to move ions into the side with the higher concentration."));
}

function mitosis() {
  const chromosome = (x,y,paired) => line(x,y-11,x,y+11,violet,4) + line(x-3,y+1,x+3,y+1,ink,2) +
    (paired ? line(x+8,y-11,x+8,y+11,violet,4) + line(x+5,y+1,x+11,y+1,ink,2) : "");
  const nucleus = (x,y) => circle(x,y,28,"#ede5f3",violet,2);
  const cell = (x,y,r) => circle(x,y,r,"#e7f4eb",teal,2.5);
  return steps("From one cell to two", [
    ["Copy DNA", () => picture("The cell copies its DNA before mitosis",
      diagram("One original cell with a nucleus containing two matching copies of one chromosome.",
        cell(160,80,57)+nucleus(160,80)+chromosome(156,80,true)+text(160,157,"Two matching copies")), "One chromosome is shown as an example.")],
    ["Separate the copies", () => picture("Mitosis separates the chromosome copies",
      diagram("There is still one cell. Separate nuclei form, each around one copy of the chromosome.",
        `<ellipse cx="160" cy="80" rx="102" ry="53" fill="#e7f4eb" stroke="${teal}" stroke-width="2.5"/>`+
        nucleus(108,80)+nucleus(211,80)+chromosome(108,80,false)+chromosome(211,80,false)+text(160,158,"Two nuclei in one cell")),
      "One chromosome is shown as an example. Each new nucleus has one copy.")],
    ["Divide the cell", () => picture("Two genetically identical cells",
      diagram("Two separate cells, each with one nucleus and one matching copy of the chromosome.",
        cell(92,80,48)+cell(228,80,48)+nucleus(92,80)+nucleus(228,80)+chromosome(92,80,false)+chromosome(228,80,false)+text(160,156,"A full set of DNA in each cell")),
      "One chromosome is shown as an example.")]
  ]);
}

function atom(title, neutrons, shellCounts, note, highlightNeutron = false, lostElectron = false, protons = 11) {
  const centreX = 160, centreY = 120;
  const drawing = shellCounts.map((count, shell) => {
    const radius = 46 + shell * 30;
    return circle(centreX,centreY,radius,"none","#95acb2") + Array.from({length:count}, (_, index) => {
      const angle = -Math.PI / 2 + index * (2*Math.PI / count);
      const x = centreX + radius * Math.cos(angle), y = centreY + radius * Math.sin(angle);
      const outer = shell === shellCounts.length - 1;
      return circle(x,y,outer ? 6 : 4.5,outer && count === 1 ? "#edab65" : blue,outer && count === 1 ? rust : blue);
    }).join("");
  }).join("") + circle(centreX,centreY,34,"#e5eeef",teal,2) +
    text(160,114,protons + " p⁺",teal,19) + text(160,137,neutrons + " n",highlightNeutron ? rust : ink,19) +
    (lostElectron ? circle(160,14,6,"white",rust,2) + line(155,18,165,9,rust,2) : "");
  return picture(title,diagram(title + ". " + protons + " protons, " + neutrons + " neutrons, electron arrangement " + shellCounts.filter(Boolean).join(", ") + ".",drawing,320,229),note);
}

function atomicNumber() {
  const sodium23 = () => atom("Sodium-23 atom",12,[2,8,1],"11 electrons · no overall charge");
  return steps("Isotope and ion comparisons", [
    ["Change a neutron", () => compare(sodium23(),
      atom("Sodium-24 atom",13,[2,8,1],"One more neutron · still 11 protons",true))],
    ["Remove an electron", () => compare(sodium23(),
      atom("Sodium-23 ion",12,[2,8,0],"10 electrons · charge +1",false,true))]
  ]);
}

function groups() {
  const host = node("div");
  host.append(periodicOutline(), compare(
    atom("Lithium · 2, 1",4,[2,1],"One electron in the outer shell.",false,false,3),
    atom("Sodium · 2, 8, 1",12,[2,8,1],"One electron in the outer shell.")));
  return host;
}

function droppedBall() {
  const frames = [
    ["Held up",47,"Gravitational potential store of the ball and Earth."],
    ["Falling",91,"Energy transfers to the kinetic store as the ball speeds up."],
    ["At rest",132,"The ball and floor warm slightly. Some energy also transfers by sound."]
  ];
  return compare(...frames.map(([title,y,note],index) => picture(title,
    diagram("The same ball " + ["held above the ground","falling towards the ground","resting on the ground"][index] + ".", `
    <rect x="17" y="145" width="286" height="16" fill="#c4d6d4"/>${line(17,145,303,145,teal,2)}
    ${circle(160,y,13,"#e7aa64",rust,2.5)}
    ${index===0 ? '<path d="M20 64H144q10 0 10-9h-10V49H20" fill="#ebd3c3" stroke="#9d6a53" stroke-width="2"/>' : ""}
    ${index===1 ? arrow(198,72,198,126,blue,3.5) : ""}`,320,174),note)));
}

function power() {
  function timeline(totals) {
    const panel = node("div", "", "catchup-clock");
    for (const [label, seconds, perSecond, total] of [["A",2,100,200],["B",10,50,500]]) {
      const row = node("div");
      const blocks = node("div", "", "catchup-clock-grid");
      blocks.setAttribute("role", "img");
      blocks.setAttribute("aria-label", seconds + " one-second blocks, each showing " + perSecond + " joules.");
      for (let i = 0; i < seconds; i++) {
        blocks.append(node("span", "", "catchup-clock-cell " + (perSecond === 100 ? "higher-rate" : "lower-rate")));
      }
      row.append(node("strong", label + " · " + perSecond + " W for " + seconds + " s"), blocks);
      if (totals) row.append(node("strong", perSecond + " J × " + seconds + " = " + total + " J"));
      panel.append(row);
    }
    const figure = node("figure", "", "catchup-picture");
    figure.append(panel,node("figcaption",totals ? "B transfers more energy in total because it runs for longer." :
      "Each block is one second. A taller block shows more energy transferred in that second."));
    return figure;
  }
  return steps("Joules each second", [["Compare the seconds", () => timeline(false)], ["Reveal both totals", () => timeline(true)]]);
}

function efficiencyNote() {
  return picture("Useful energy as a fraction of input", diagram(
    "A device receives 10 joules. Four joules are transferred usefully, and six joules are transferred in other ways. Four of ten equal blocks are highlighted.", `
    ${Array.from({length:10},(_,i)=>`<rect x="${20+i*28}" y="44" width="24" height="34" rx="2" fill="${i<4?'#a9d3c9':'#e9eeee'}" stroke="${i<4?teal:ink}"/>`).join("")}
    ${text(76,101,"4 J useful",teal,14)}${text(216,101,"6 J other",ink,14)}
    ${text(160,140,"10 J total input",ink,15)}`,320,160),
    "Read the four shaded blocks as 4 J out of 10 J supplied: the useful fraction is 40%: ⟦4|10⟧ = 0.4.");
}

export function maintainedGradient() {
  return picture("Keeping oxygen moving into blood", diagram(
    "Air in an air sac has more oxygen than incoming blood. Ventilation refreshes the air and blood flow carries oxygen away. A net oxygen arrow points across the wall into the blood.", `
    <rect x="24" y="34" width="272" height="61" rx="7" fill="#e6f3fa" stroke="${teal}" stroke-width="2"/>
    <rect x="24" y="100" width="272" height="48" rx="7" fill="#f8e2de" stroke="${rust}" stroke-width="2"/>
    ${[[68,51],[105,66],[145,51],[190,66],[226,51],[262,67]].map(([x,y])=>circle(x,y,4,"white",blue)).join("")}
    ${[[67,116],[106,116]].map(([x,y])=>circle(x,y,4,"white",blue)).join("")}
    ${arrow(160,74,160,118,blue,3)}${arrow(195,124,270,124,rust,2.5)}
    ${text(160,22,"Air refreshed by breathing",blue,16)}${text(160,168,"Blood flows away",rust,16)}
    ${text(80,88,"More oxygen",ink,16)}${text(80,141,"Less oxygen",ink,16)}`,320,180),
    "Follow oxygen into the blood. Ventilation and blood flow help maintain a concentration difference; dots represent oxygen, not all particles present.");
}

export function alveoliSurface() {
  const air = "#e6f3fa";
  const ring = [0, 1, 2, 3, 4, 5].map(k => {
    const angle = (-90 + 60 * k) * Math.PI / 180;
    return [240 + 30 * Math.cos(angle), 128 + 30 * Math.sin(angle)];
  });
  const alveoli = [[240, 128], ...ring].map(([x, y]) => circle(x, y, 14.5, air, teal, 3)).join("");
  const tube = x => `<rect x="${x - 9}" y="14" width="18" height="76" fill="${air}"/>${line(x - 9, 14, x - 9, 90, teal, 3)}${line(x + 9, 14, x + 9, 90, teal, 3)}`;
  return picture("Alveoli give a large surface area", diagram(
    "Two air spaces at the end of an airway, drawn in the same space. On the left, one large air space has a small boundary. On the right, seven small alveoli fill the same space and have a much larger total boundary.", `
    ${circle(80,128,46,air,teal,3)}${tube(80)}
    <rect x="72" y="76" width="16" height="12" fill="${air}"/>
    <circle cx="240" cy="128" r="46" fill="none" stroke="#7b8a90" stroke-width="2" stroke-dasharray="5 5"/>
    ${alveoli}${tube(240)}
    <rect x="232" y="80" width="16" height="10" fill="${air}"/>
    ${text(80,206,"One large air space",ink,17)}${text(80,227,"Small surface area",rust,17)}
    ${text(240,206,"Many alveoli",ink,17)}${text(240,227,"Large surface area",teal,17)}`,320,236),
    "Both drawings fill the same space at the end of an airway. The outline of each air space is the surface where gases cross. Many small alveoli have more outline than one large air space. Alveoli are drawn as simplified circles.");
}

export function year9OpeningSupplement(id) {
  if (id === "atomic-number") {
    const media = node("lesson-media");
    media.setAttribute("resource", "atom-symbol");
    return media;
  }
  if (id === "mitosis") {
    return photo("onion-root-mitosis", "Cells dividing in an onion root tip",
      "The root tip grows by mitosis. Most cells show a round nucleus. In a few, the chromosomes can be seen as dark threads: some lined up across the middle, some being pulled apart.");
  }
  if (id === "ionic-conduction") {
    return photo("molten-salt", "A molten salt",
      "This salt has been heated until it melted. As a solid its ions were held in place. Now they can move, so the liquid can conduct electricity.");
  }
  if (id === "periodic-table") {
    return photo("potassium-water", "Potassium reacting with water",
      "A Group 1 metal in water gives off hydrogen and leaves an alkaline solution, which turns the indicator pink. Lithium and sodium react in the same way, but less vigorously.");
  }
  return id === "energy-transfer" ? efficiencyNote() : null;
}

function gasExchange() {
  return steps("Gas exchange at the lung surface", [
    ["Healthy alveolus", () => airSac(true)],
    ["Make the barrier thicker", () => airSac(true,true)]
  ]);
}

// Three states of one enzyme model. The streamlined Enzymes lesson shows them in
// the section that teaches each one: Cool and Higher temperature together, then Above the optimum.
function enzymeExample(changed, warm) {
  const solid = changed ? "M46 76H137l23 26 25-26h89v54q0 26-26 26H72q-26 0-26-26Z" :
    "M46 76H133v28h54V76h87v54q0 26-26 26H72q-26 0-26-26Z";
  return diagram(changed ? "The substrate keeps its shape. The active site is now a V-shaped recess and cannot fit the substrate."
    : "An orange rectangular substrate fits the rectangular pocket in a teal enzyme.", `
    <path d="${solid}"${changed ? ' transform="translate(0 20)"' : ""} fill="#b6ded3" stroke="${teal}" stroke-width="2.5"/>
    <rect x="135" y="${changed ? 42 : 76}" width="50" height="26" rx="2" fill="#f5bc73" stroke="${rust}" stroke-width="2"/>
    ${text(160,28,"Substrate",ink,20)}
    ${text(160,changed ? 160 : 140,"Enzyme",ink,20)}
    ${changed ? text(250,75,"Active site",ink,20) + line(216,80,193,80,ink) + line(193,80,175,106.4,ink) : ""}
    ${warm ? arrow(109,65,129,82,rust)+arrow(211,65,191,82,rust) : ""}`, 320, 210);
}
const enzymeStages = {
  cool: ["Cool", () => picture("The substrate fits", enzymeExample(false,false),"At a lower temperature there are fewer successful collisions each second.")],
  warm: ["Higher temperature", () => picture("Same shape, more successful collisions", enzymeExample(false,true),"More kinetic energy, so more successful collisions and a faster rate.")],
  heat: ["Above the optimum", () => picture("The active site changes shape", enzymeExample(true,false),"The enzyme is denatured and the substrate no longer fits.")]
};
function enzymes() {
  return steps("How temperature changes enzyme activity", Object.values(enzymeStages));
}
export const enzymeHeated = () => enzymeStages.heat[1]();

// The four stages of the lock and key model, with the part names written on
// the picture, so the animation that follows has something to be matched to.
const enzymeBody = "M46 76H133v28h54V76h87v54q0 26-26 26H72q-26 0-26-26Z";
function mechanismStage(stage) {
  const body = `<path d="${enzymeBody}" fill="#b6ded3" stroke="${teal}" stroke-width="2.5"/>`;
  const piece = (x, y, w, fill) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="2" fill="${fill}" stroke="${rust}" stroke-width="2"/>`;
  const enzymeLabel = text(160, 146, "Enzyme", ink, 18);
  if (stage === 0) return diagram("A substrate above an enzyme. The substrate has the same shape as the active site, a rectangular pocket in the enzyme.", `${body}${piece(135, 30, 50, "#f5bc73")}
    ${arrow(160, 62, 160, 74, rust)}${text(160, 22, "Substrate", ink, 18)}${text(237, 55, "Active site", ink, 18)}${line(196, 59, 171, 89, ink, 1.5)}${enzymeLabel}`);
  if (stage === 1) return diagram("The substrate sits in the active site of the enzyme. Together they are the enzyme-substrate complex.", `${body}${piece(135, 76, 50, "#f5bc73")}
    ${text(160, 22, "Enzyme–substrate complex", ink, 18)}${line(160, 30, 160, 70, ink, 1.5)}${enzymeLabel}`);
  if (stage === 2) return diagram("The substrate is still in the active site and is being changed into two products.", `${body}${piece(135, 76, 23, "#f5bc73")}${piece(162, 76, 23, "#fbe3c0")}
    ${text(160, 22, "The reaction happens here", ink, 18)}${line(160, 30, 160, 70, ink, 1.5)}${enzymeLabel}`);
  return diagram("The two products have left the active site. The enzyme has the same shape as before.", `${body}${piece(70, 30, 30, "#f5bc73")}${piece(220, 30, 30, "#fbe3c0")}
    ${arrow(128, 60, 108, 50, rust)}${arrow(192, 60, 212, 50, rust)}${text(85, 22, "Product", ink, 18)}${text(235, 22, "Product", ink, 18)}${enzymeLabel}`);
}
export const enzymeMechanism = () => steps("The four stages of the lock and key model", [
  ["1 Binding", () => picture("The substrate fits the active site", mechanismStage(0), "The shapes are complementary.")],
  ["2 Complex", () => picture("An enzyme–substrate complex forms", mechanismStage(1), "The substrate is bound to the active site.")],
  ["3 Reaction", () => picture("The reaction takes place", mechanismStage(2), "The substrate becomes products while it is bound.")],
  ["4 Release", () => picture("The products leave", mechanismStage(3), "The enzyme is unchanged and can be used again.")]
]);

// A substrate with a different shape does not fit: why each enzyme is specific.
export function enzymeSpecific() {
  const drawing = `<path d="${enzymeBody}" fill="#b6ded3" stroke="${teal}" stroke-width="2.5"/>
    ${circle(160, 44, 16, "#f5bc73", rust, 2)}${text(160, 20, "Different substrate", ink, 18)}${arrow(160, 64, 160, 72, rust)}
    ${text(237, 55, "Active site", ink, 18)}${line(196, 59, 171, 89, ink, 1.5)}${text(160, 146, "Enzyme", ink, 18)}`;
  return picture("A substrate with a different shape",
    diagram("A round substrate above an enzyme whose active site is a rectangular pocket. The round substrate does not fit the pocket.", drawing),
    "Its shape is not complementary to the active site, so it cannot bind.");
}

// Rate of reaction against temperature for an enzyme with an optimum of 40 °C.
// Labels are black and the colour is kept for the curve (docs/diagram-standard.md).
export function enzymeRateGraph() {
  const left = 58, right = 304, base = 176, top = 46;
  const x = t => left + t * (right - left) / 70;
  const y = r => base - r * (base - top);
  const points = [[0,.02],[10,.12],[20,.3],[30,.62],[37,.9],[40,1],[43,.9],[47,.56],[52,.2],[57,.04],[60,0]];
  // Smooth the curve through the points (Catmull-Rom converted to cubic segments).
  const at = i => points[Math.max(0, Math.min(points.length - 1, i))];
  let path = `M${x(points[0][0]).toFixed(1)} ${y(points[0][1]).toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [x(p1[0]) + (x(p2[0]) - x(p0[0])) / 6, y(p1[1]) + (y(p2[1]) - y(p0[1])) / 6];
    const c2 = [x(p2[0]) - (x(p3[0]) - x(p1[0])) / 6, y(p2[1]) - (y(p3[1]) - y(p1[1])) / 6];
    path += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x(p2[0]).toFixed(1)} ${y(p2[1]).toFixed(1)}`;
  }
  const ticks = [0,10,20,30,40,50,60,70].map(t => line(x(t), base, x(t), base + 5, ink, 1.5) + text(x(t), base + 21, String(t), ink, 18)).join("");
  const drawing = `
    ${line(left, base, right + 8, base, ink, 2)}${line(left, base, left, top - 8, ink, 2)}
    ${ticks}
    <path d="${path}" fill="none" stroke="${teal}" stroke-width="4" stroke-linecap="round"/>
    ${text(x(40), top - 14, "Highest rate", ink, 18)}
    ${text((left + right) / 2, 218, "Temperature (°C)", ink, 18)}
    <text transform="translate(18 ${(base + top) / 2}) rotate(-90)" fill="${ink}" font-size="18" text-anchor="middle" font-weight="650">Rate of reaction</text>`;
  return picture("Rate of reaction against temperature",
    diagram("Graph of reaction rate against temperature, with ticks every 10 °C from 0 to 70 °C. At 0 °C the curve is near the baseline. At 20 °C it is about a third of the way up the plot, at 40 °C it reaches the top, and at 60 °C it is back at the baseline.", drawing, 320, 226),
    "The rate rises, reaches a peak, then falls steeply. Rate is shown in arbitrary units.");
}

function conduction() {
  const solid = [[62,60],[117,60],[172,60],[227,60],[62,109],[117,109],[172,109],[227,109]];
  const liquid = [[57,60],[135,52],[202,75],[252,105],[79,110],[129,126],[175,108],[241,57]];
  function ions(title, points, moving) {
    const signs = [true,false,true,false,false,true,false,true];
    return picture(title, diagram(moving ?
      "Positive and negative ions are mixed. Positive ions move toward the negative electrode on the left and negative ions move toward the positive electrode on the right." :
      "Positive and negative ions form a regular lattice. They vibrate in position and do not move across the solid.", `
      ${moving ? line(22,35,22,136,ink,5)+line(294,35,294,136,ink,5)+text(22,25,"−")+text(294,25,"+") : ""}
      ${points.map(([x,y],i) => circle(x,y,13,signs[i] ? "#e7b783" : "#cce4f1",signs[i] ? rust : blue) + text(x,y+5,signs[i] ? "+" : "−",ink,19)).join("")}
      ${moving ? arrow(202,151,55,151,rust)+arrow(117,161,264,161,blue) : text(160,154,"Vibrate in fixed positions",teal,20)}
      `,320,179),moving ? "Positive ions move towards the negative electrode on the left; negative ions move towards the positive electrode on the right." : "The ions have charge, but they cannot flow through the solid.");
  }
  return compare(ions("Solid salt",solid,false),ions("Molten salt",liquid,true));
}

function melting() {
  // Ice: two fused hexagonal rings, the pattern of an ice crystal drawn flat. Every molecule is
  // joined to its neighbours by dashed attractions. Liquid: the same ten molecules, no pattern.
  const R = 60, centres = [[84, 98], [84 + R * Math.sqrt(3), 98]];
  const key = ([x, y]) => `${Math.round(x)},${Math.round(y)}`;
  const vertices = new Map(), edges = new Map();
  centres.forEach(([cx, cy], ring) => {
    const ids = [-90, -30, 30, 90, 150, 210].map(angle => {
      const point = [cx + R * Math.cos(angle * Math.PI / 180), cy + R * Math.sin(angle * Math.PI / 180)];
      if (!vertices.has(key(point))) vertices.set(key(point), {point, outward: angle});
      return key(point);
    });
    ids.forEach((id, i) => {
      const other = ids[(i + 1) % 6], edge = [id, other].sort().join("|");
      edges.set(edge, [id, other]);
    });
  });
  const molecule = ([x, y], outward) => {
    const hydrogen = [outward - 55, outward + 55].map(angle => [x + 27 * Math.cos(angle * Math.PI / 180), y + 27 * Math.sin(angle * Math.PI / 180)]);
    return hydrogen.map(([hx, hy]) => line(x, y, hx, hy, blue, 4)).join("") +
      circle(x, y, 12, "#e3a48e", rust) + hydrogen.map(([hx, hy]) => circle(hx, hy, 6, "white", blue)).join("");
  };
  const dash = ([x1, y1], [x2, y2]) => {
    const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length;
    return line(x1 + ux * 21, y1 + uy * 21, x2 - ux * 21, y2 - uy * 21, violet, 2.5, "5 4");
  };
  const ice = [...vertices.values()];
  const iceSvg = [...edges.values()].map(([from, to]) => dash(vertices.get(from).point, vertices.get(to).point)).join("") +
    ice.map(({point, outward}) => molecule(point, outward)).join("");
  const liquid = [[52, 62, 20], [112, 44, 200], [170, 66, 100], [226, 50, 300], [78, 118, 60], [142, 112, 250], [198, 128, 140], [248, 104, 330], [38, 150, 10], [106, 168, 220]];
  const liquidSvg = [[0, 1], [1, 2], [4, 5], [6, 7]].map(([i, j]) => dash([liquid[i][0], liquid[i][1]], [liquid[j][0], liquid[j][1]])).join("") +
    liquid.map(([x, y, angle]) => molecule([x, y], angle)).join("");
  const state = (title, description, body, caption) => picture(title, diagram(description, body, 280, 200), caption);
  const panel = node("div");
  panel.append(compare(
    state("Ice", "Ten water molecules in a regular pattern of hexagonal rings, as in an ice crystal. Dashed lines join every molecule to its neighbours. Solid blue lines join atoms within each molecule.", iceSvg, "Every molecule is held in place by attractions to its neighbours."),
    state("Liquid water", "The same ten water molecules in the liquid, with no regular pattern. Only a few dashed lines remain. Each molecule still has its two blue bonds.", liquidSvg, "Some attractions are overcome. Whole molecules move past one another.")),
    node("p", "Solid blue lines join atoms within a molecule. Dashed lines show attractions between molecules.", "catchup-molecule-legend"));
  return panel;
}

const models = {
  "cell-structures": cells, osmosis, "active-transport": activeTransport, mitosis,
  "atomic-number": atomicNumber, "periodic-table": groups, "energy-stores": droppedBall,
  "energy-transfer": power, "gas-exchange": gasExchange, enzymes, "ionic-conduction": conduction,
  "molecular-melting": melting
};

export function year9Visual(id) {
  const region = node("div", "", "school-evidence-visual catchup-model");
  region.append(models[id]());
  return region;
}

export const osmosisQuestionDiagram = () => osmosis(true);
