(function () {
  "use strict";

  const escape = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tissueFigure = `<figure class="osm-figure"><p>On a small screen, scroll the diagram sideways to see both tissues.</p><div class="plant-figure-scroll" tabindex="0" role="region" aria-label="Scrollable plant transport tissue diagram"><img src="/alevel/plant-transport/transport-tissues.svg" width="1400" height="900" alt="A mature xylem vessel is a hollow tube with lignified walls and pits; water moves up. A phloem sieve tube has living elements joined by sieve plates and a neighbouring companion cell with a nucleus and mitochondria. The example shows sap moving from source to sink. Other sieve tubes can transport sap in another direction."></div><figcaption>Simplified longitudinal views, not to scale. The phloem arrow shows one example of source-to-sink movement.</figcaption></figure>`;
  const rootFigure = `<figure class="osm-figure"><p>On a small screen, scroll sideways to follow the routes across the root.</p><div class="plant-figure-scroll" tabindex="0" role="region" aria-label="Scrollable diagram of routes through a root"><img src="/alevel/plant-transport/root-pathways.svg" width="1400" height="940" alt="Simplified root from outside towards its centre: a root hair cell, cortex, endodermis and xylem, with some inner tissues omitted. Solid route A follows connected cell interiors. Dashed route B follows cell walls, meets the band marked 1 in the endodermal wall and turns into the endodermal cell before continuing towards the xylem."></div><figcaption>A simplified model of routes across a root; arrows show direction, not measured rates. The band labelled 1 blocks the wall pathway.</figcaption></figure>`;
  const membraneTeaching = `<p>Water moves by osmosis from higher to lower water potential across a partially permeable membrane. Net diffusion of a solute is down its concentration gradient; a charged ion needs a suitable membrane protein to cross the hydrophobic core of a phospholipid bilayer. Active transport uses energy to move a substance against its gradient.</p><p>Cellulose has polar hydroxyl groups that can form hydrogen bonds with water. Cell walls lie outside the cell-surface membrane; movement within a wall does not in itself require a membrane crossing.</p>`;
  const xylemTeaching = `<p>Water evaporates from mesophyll cell walls and diffuses out through stomata. As leaf water potential falls, water is drawn from the xylem. Tension in the xylem pulls a continuous column upward; cohesion between water molecules helps keep it continuous. Lignin strengthens mature xylem vessel walls.</p>`;
  const phloemTeaching = `<p>At a source, sucrose loading lowers the water potential of sieve-tube sap. Water enters by osmosis, raising hydrostatic pressure. A pressure difference can drive mass flow towards a sink, where sucrose is removed. Different sieve tubes can carry sap in different directions.</p><p>Evidence must be interpreted carefully: sap flowing from a cut aphid stylet suggests pressure above that at the cut end. It does not by itself measure a pressure difference all along a sieve tube.</p>`;
  const tasks = {
    "learn-tissues": {
      route: "learn", title: "Compare transport tissues",
      intro: `<p class="osm-eyebrow">Key idea and worked model</p><p>Mature xylem vessels are hollow tubes made from dead vessel elements with lignified walls. Phloem contains living sieve-tube elements and companion cells. The xylem transports water and mineral ions; phloem transports dissolved substances including sucrose.</p>${tissueFigure}`,
      prompt: "In this supported check, which feature helps a mature xylem vessel resist collapse under tension?", kind: "choice",
      choices: [["lignin", "Its lignified walls"], ["nucleus", "A nucleus in every mature vessel element"], ["sieve", "Sieve plates between its vessel elements"]], answer: "lignin",
      hints: ["What part of the xylem must withstand the pulling force, and how could its structure help?"],
      correct: "Correct. Lignin strengthens the vessel walls, helping them resist collapse under tension.",
      retry: "How would a rigid wall help a hollow tube withstand an inward pull?",
      model: "Lignified walls help a mature xylem vessel resist collapse under tension.", next: "learn-water"
    },
    "learn-water": {
      route: "learn", title: "Compare water potentials",
      intro: `<p class="osm-eyebrow">Key idea</p>${membraneTeaching}<p><strong>Worked example:</strong> If the outside of a cell is −200 kPa and its inside is −500 kPa, the outside has the higher water potential. Water moves net into the cell through its partially permeable membrane.</p>`,
      prompt: "A different cell has a water potential of −300 kPa; the surrounding solution is −700 kPa. What is the initial net movement of water?", kind: "choice",
      choices: [["out", "Out of the cell into the solution"], ["in", "Into the cell from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Compare the two water potentials, including their negative signs."],
      correct: "Correct. −300 kPa is higher than −700 kPa, so water moves net out across the cell-surface membrane by osmosis.",
      retry: "Identify the higher water potential first, then follow net water movement towards the lower one.",
      model: "Water moves net out of the cell by osmosis: −300 kPa is higher than −700 kPa.", next: "learn-xylem"
    },
    "learn-xylem": {
      route: "learn", title: "Explain the transpiration pull",
      intro: `<p class="osm-eyebrow">Key idea</p>${xylemTeaching}<p><strong>Worked link:</strong> Hydrogen bonds between water molecules provide cohesion. They help a pull at the top act on water further down the continuous column.</p>`,
      prompt: "When water evaporates from the leaf, which change helps draw water from the xylem into the leaf?", kind: "choice",
      choices: [["lower", "The water potential of the mesophyll becomes lower"], ["higher", "The water potential of the mesophyll becomes higher"], ["atp", "ATP directly pumps the whole water column up the vessel"]], answer: "lower",
      hints: ["Consider the water potential of the mesophyll after water is lost."],
      correct: "Correct. The mesophyll water potential becomes more negative, so water moves from the xylem towards it.",
      retry: "Consider how losing water affects the mesophyll's water potential and the direction of net water movement.",
      model: "The mesophyll's water potential becomes lower, drawing water from the xylem.", next: "learn-phloem"
    },
    "learn-phloem": {
      route: "learn", title: "Explain pressure in phloem",
      intro: `<p class="osm-eyebrow">Key idea</p>${phloemTeaching}<p><strong>Worked link:</strong> Loading sucrose at the source can draw in water by osmosis and increase the pressure there.</p>`,
      prompt: "Suggest how reducing sucrose loading at the source could affect the pressure there, if other conditions remain the same. Explain your answer and then compare it with the criteria.", kind: "written",
      hints: ["Link the amount of dissolved sucrose to water potential and water movement."],
      criteria: "Relate reduced sucrose loading to a less negative water potential, less net water entry and a lower pressure than otherwise expected.",
      model: "With less sucrose loaded, the sap's water potential may be less negative than otherwise. Less water enters by osmosis, so hydrostatic pressure at the source may be lower.", next: null
    },
    "revise-cohesion": {
      route: "revise", title: "Retrieve a link in xylem transport",
      intro: `<p>In a well-watered plant, evaporation from leaves helps pull a continuous column of water up the xylem.</p>`,
      prompt: "Which interaction helps water molecules remain together in this column?", kind: "choice",
      choices: [["hydrogen", "Hydrogen bonds between water molecules"], ["covalent", "Covalent bonds between separate water molecules"], ["atp", "ATP bonds joining adjacent water molecules"]], answer: "hydrogen",
      hints: ["Consider the attraction between separate polar water molecules."],
      correct: "Correct. Hydrogen bonds between water molecules give cohesion, helping the column remain continuous.",
      retry: "Distinguish the bonds within one water molecule from attractions between water molecules.",
      model: "Hydrogen bonds between water molecules give cohesion.", next: "revise-humidity"
    },
    "revise-humidity": {
      route: "revise", title: "Apply a change in humidity",
      intro: `<p>A well-watered plant is kept under constant light, temperature and air movement. The humidity outside its leaves rises while its stomatal opening remains unchanged.</p>`,
      prompt: "Predict the effect on transpiration rate and explain your prediction. Write your response, then review it.", kind: "written",
      hints: ["Consider the water-vapour difference between the leaf air spaces and the surrounding air."],
      criteria: "Predict a lower rate and link the smaller water-vapour difference to slower net diffusion out of the leaf.",
      model: "Transpiration is expected to decrease. More humid air makes the water-vapour difference between the leaf air spaces and the surrounding air smaller, so net diffusion out is slower.", next: "revise-evidence"
    },
    "revise-evidence": {
      route: "revise", title: "Interpret phloem evidence",
      intro: `<p>Sap flows from a cut aphid stylet left in a sieve tube, without suction.</p>`,
      prompt: "Explain what this observation suggests about pressure, and state one reason it cannot by itself establish the whole mass-flow mechanism. Write your answer, then review it.", kind: "written",
      hints: ["Compare pressure inside the sieve tube with pressure at the cut end; then consider the whole source-to-sink route."],
      criteria: "Identify pressure above that at the cut end; distinguish this observation from measuring a source-to-sink pressure difference or proving the full mechanism.",
      model: "The sap is under higher pressure than the cut end, consistent with pressure-driven flow. The observation alone does not measure the pressure difference from source to sink or establish every part of the mechanism.", next: null
    }
  };
  /* One Challenge per lesson (17 December 2026). Xylem uses only the xylem lesson and earlier
     content (water, osmosis, leaf gas exchange); phloem may also use xylem. The five root
     contexts in questions.json are optional extras after the xylem sequence. */
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const dataTable = (caption, headers, rows) => `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const C = window.ALevelLessonChallenges;
  const trunkFig = id => C.graph(id, 'Graph of the diameter of a tree trunk through one sunny day. The diameter is 812.40 mm at 06:00, 812.38 at 08:00, 812.30 at 10:00, 812.20 at 12:00, 812.15 at 14:00, 812.18 at 16:00, 812.25 at 18:00, 812.31 at 20:00 and 812.35 at 22:00.', {x: {label: 'Time of day', min: 6, max: 22, step: 2, fmt: h => String(h).padStart(2, '0') + ':00'}, y: {label: 'Trunk diameter / mm', min: 812.10, max: 812.45, step: 0.05, fmt: v => v.toFixed(2)}, series: [{points: [[6, 812.40], [8, 812.38], [10, 812.30], [12, 812.20], [14, 812.15], [16, 812.18], [18, 812.25], [20, 812.31], [22, 812.35]], colour: '#c8553d'}]}, 'Simulated data.');
  const trunkTable = id => `<p>The graph shows the diameter of one tree trunk through a sunny day.</p>` + trunkFig(id);
  const potometerFig = C.figure('pt-potometer-fig', 'Diagram of a potometer. A leafy shoot is fixed into a water-filled tube that leads to a horizontal capillary tube. An air bubble in the capillary tube is shown at the start, at 6 mm on a scale in millimetres, and after 4 minutes, at 54 mm. The scale runs from 0 to 60 mm.', '0 0 360 220',
    `<g stroke="#6b8f5e" stroke-width="1.6" fill="#cfe3c4"><ellipse cx="34" cy="38" rx="20" ry="8" transform="rotate(-20 34 38)"/><ellipse cx="68" cy="34" rx="20" ry="8" transform="rotate(20 68 34)"/><ellipse cx="50" cy="20" rx="8" ry="16"/></g><path d="M50 58V112" stroke="#6b8f5e" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M50 104V150H312" fill="none" stroke="#4d6f8f" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M50 100V150H312" fill="none" stroke="#dbe8f3" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<rect x="38" y="96" width="24" height="10" rx="2" fill="#d9c9a8" stroke="#a47a3a" stroke-width="1.2"/>`
    + `<rect x="111" y="146" width="14" height="8" rx="4" fill="#fff" stroke="#4d6f8f" stroke-width="1.2"/>`
    + `<rect x="279" y="146" width="14" height="8" rx="4" fill="#fff" stroke="#4d6f8f" stroke-width="1.2" stroke-dasharray="3 2"/>`
    + `<path d="M90 168H300" stroke="#8a6d3b" stroke-width="1.6"/>` + [0,10,20,30,40,50,60].map(v => `<path d="M${90 + v * 3.5} 168V176" stroke="#8a6d3b" stroke-width="1.2"/><text x="${90 + v * 3.5}" y="190" font-size="11" text-anchor="middle" fill="#000">${v}</text>`).join('')
    + `<text x="195" y="208" font-size="12" text-anchor="middle" fill="#000">Scale / mm</text>`
    + `<path d="M118 145V118" stroke="#000" stroke-width="1"/><text x="118" y="112" font-size="12" text-anchor="middle" fill="#000">Bubble at start</text>`
    + `<path d="M286 145V94" stroke="#000" stroke-width="1"/><text x="286" y="88" font-size="12" text-anchor="end" fill="#000">Bubble after 4 minutes</text>`
    + `<path d="M54 84L96 84" stroke="#000" stroke-width="1"/><text x="100" y="88" font-size="12" fill="#000">Leafy shoot</text>`
    + `<path d="M200 143V132" stroke="#000" stroke-width="1"/><text x="200" y="126" font-size="12" text-anchor="middle" fill="#000">Capillary tube</text>`,
    '', '26rem');
  const ringFig = C.figure('pt-ring-fig', 'Diagram of a tree. The crown of leaves is at the top. A band of bark has been removed all the way round the trunk, leaving pale wood. The trunk is swollen just above the band and normal below it, with roots at the base.', '0 0 300 250',
    `<ellipse cx="110" cy="46" rx="62" ry="38" fill="#cfe3c4" stroke="#6b8f5e" stroke-width="1.6"/>`
    + `<path d="M98 84V126Q98 136 90 142Q84 150 98 158V178H122V158Q136 150 130 142Q122 136 122 126V84Z" fill="#c9a679" stroke="#8a6d3b" stroke-width="1.6" stroke-linejoin="round"/>`
    + `<path d="M98 158H122V172H98Z" fill="#ecdcb8" stroke="#8a6d3b" stroke-width="1.4"/>`
    + `<path d="M98 178L82 214M110 178V218M122 178L138 214" stroke="#8a6d3b" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M134 142L188 112" stroke="#000" stroke-width="1"/><text x="192" y="116" font-size="12" fill="#000">Swelling</text>`
    + `<path d="M124 165L188 165" stroke="#000" stroke-width="1"/><text x="192" y="162" font-size="12" fill="#000">Ring of bark and</text><text x="192" y="176" font-size="12" fill="#000">phloem removed</text>`
    + `<path d="M150 40L192 40" stroke="#000" stroke-width="1"/><text x="196" y="44" font-size="12" fill="#000">Leaves</text>`
    + `<path d="M132 212L192 212" stroke="#000" stroke-width="1"/><text x="196" y="216" font-size="12" fill="#000">Roots</text>`,
    '', '22rem');
  const potometerInfo = `<p>A leafy shoot was set up in a potometer. The diagram shows the position of the air bubble in the capillary tube at the start and after 4 minutes. The radius of the capillary tube was 0.5 mm. Volume of a cylinder = πr²l.</p>` + potometerFig;
  const tracerTable = dataTable("Simulated arrival of radioactivity in the stem below a labelled leaf", ["Point", "Distance from leaf / cm", "Time of peak"], [["A", "10", "10:00"], ["B", "70", "10:45"]]);
  const lessonSets = {
    xylem: {
      "challenge-xy-vessel": {
        route: "challenge", title: "Built for a water column",
        intro: `<p>Water moves up a plant in the xylem as a continuous column.</p>`,
        prompt: "Which feature of xylem vessels allows water to move up as a continuous column?", kind: "choice",
        choices: [["ends", "They are hollow tubes with no end walls"], ["alive", "They contain living cytoplasm"], ["pores", "They have end walls with small pores"], ["thin", "Their walls are thin and flexible"]], answer: "ends",
        hints: ["What would interrupt a column of water moving through a tube?"],
        correct: "Xylem vessels are long, hollow tubes of dead cells with no end walls, so nothing interrupts the water column. Lignin strengthens their walls.", retry: "Xylem vessels are dead cells, strengthened by lignin. What is missing between one cell and the next?",
        model: "They are hollow tubes with no end walls.", next: "challenge-xy-trunk"
      },
      "challenge-xy-trunk": {
        route: "challenge", title: "A shrinking trunk",
        intro: trunkTable('pt-trunk-fig'),
        prompt: "Why was the trunk narrowest in the early afternoon?", kind: "choice",
        choices: [["tension", "Transpiration was fastest, so tension in the xylem pulled the vessel walls inwards"], ["growth", "The tree grows more slowly in the afternoon"], ["sugar", "Sugars were removed from the trunk for respiration"], ["root", "Root pressure was highest, squeezing the trunk"]], answer: "tension",
        hints: ["When is transpiration fastest? What does it do to the water in the xylem?"],
        correct: "Faster transpiration pulls water up the xylem under greater tension, which pulls the vessel walls inwards, so the trunk narrows.", retry: "Think about the water column being pulled up from the leaves.",
        model: "Transpiration was fastest, so tension in the xylem pulled the walls inwards.", next: "challenge-xy-change"
      },
      "challenge-xy-change": {
        route: "challenge", title: "Convert the units",
        intro: trunkTable('pt-change-fig'),
        prompt: "Calculate the decrease in diameter between 06:00 and 14:00. Give your answer in micrometres (µm).", unitLabel: "µm", kind: "number", answer: 250, tolerance: 0.5,
        hints: ["Subtract, then multiply by 1000 (1 mm = 1000 µm)."],
        correct: "812.40 − 812.15 = 0.25 mm = 250 µm.", retry: "Find the difference in mm first, then convert: 1 mm = 1000 µm.",
        model: "250 µm (0.25 mm).", next: "challenge-xy-explain"
      },
      "challenge-xy-explain": {
        route: "challenge", title: "Explain the change",
        intro: trunkTable('pt-explain-fig'),
        prompt: "Use the cohesion-tension theory to explain why the trunk diameter decreased during the day. (4 marks)", kind: "written",
        hints: ["Start at the leaves: what happens to water there? Then what happens in the xylem?"],
        criteria: marks(["Water evaporates from the leaves / transpiration through stomata (increases in the day).", "This lowers the water potential of the mesophyll cells, so water moves out of the xylem into them.", "Water is pulled up the xylem as a continuous column because of cohesion / hydrogen bonds between water molecules.", "This creates tension in the xylem, pulling the walls inwards, so the diameter decreases."]),
        model: "During the day water evaporates from the leaves and diffuses out through the stomata. The water potential of the mesophyll cells falls, so water moves into them from the xylem. Water molecules are held together by hydrogen bonds (cohesion), so a continuous column is pulled up, creating tension that pulls the xylem walls inwards and narrows the trunk.", next: "challenge-xy-air"
      },
      "challenge-xy-air": {
        route: "challenge", title: "Setting up a potometer",
        intro: `<p>When a leafy shoot is set up in a potometer, its stem is cut and fitted to the apparatus under water.</p>`,
        prompt: "Why is the stem cut under water?", kind: "choice",
        choices: [["air", "To stop air entering the xylem, which would break the continuous column of water"], ["clean", "To wash sugars out of the phloem"], ["cool", "To keep the leaves cool so they do not transpire"], ["osmosis", "So that water enters the stem by osmosis"]], answer: "air",
        hints: ["What would an air bubble do to a column held together by cohesion?"],
        correct: "Air in the xylem would break the continuous water column, so water could not be pulled up.", retry: "Think about what keeps the water column continuous.",
        model: "To stop air entering the xylem and breaking the water column.", next: "challenge-xy-rate"
      },
      "challenge-xy-rate": {
        route: "challenge", title: "Calculate the rate",
        intro: potometerInfo,
        prompt: "Calculate the rate of water uptake in mm³ min⁻¹. Give your answer to one decimal place.", unitLabel: "mm³ min⁻¹", kind: "number", answer: 9.4, tolerance: 0.05,
        hints: ["Use the scale to find how far the bubble moved. Volume = πr²l, then divide by the time."],
        correct: "π × 0.5² × 48 = 37.7 mm³; 37.7 ÷ 4 = 9.4 mm³ min⁻¹.", retry: "Work out the volume with πr²l, then divide by the time.",
        model: "9.4 mm³ min⁻¹ (π × 0.25 × 48 = 37.7 mm³ in 4 minutes).", next: "challenge-xy-humid"
      },
      "challenge-xy-humid": {
        route: "challenge", title: "A clear plastic bag",
        intro: `${potometerInfo}<p>A clear plastic bag was then placed over the leaves. The bubble moved more slowly.</p>`,
        prompt: "Explain why. (3 marks)", kind: "written",
        hints: ["What happens to the humidity inside the bag? How does that affect water vapour leaving the stomata?"],
        criteria: marks(["Humidity / water vapour concentration around the leaves increases.", "So the water potential gradient between the air spaces and the air outside is smaller / less water vapour diffuses out through the stomata.", "So less water is pulled up the xylem / less water is taken up."]),
        model: "Water vapour builds up inside the bag, so the humidity rises. The water potential gradient between the air spaces in the leaf and the air outside is smaller, so less water vapour diffuses out through the stomata. Less water is pulled up the xylem, so the bubble moves more slowly.", next: "challenge-xy-evaluate"
      },
      "challenge-xy-evaluate": {
        route: "challenge", title: "Evaluate the claim",
        intro: `${trunkTable('pt-evaluate-fig')}<p>A student claims: “Water rises in the xylem mainly because the roots push it up.”</p>`,
        prompt: "Use the evidence in this Challenge to evaluate this claim. (3 marks)", kind: "written",
        hints: ["Did the potometer shoot have roots? When did the trunk shrink?"],
        criteria: marks(["Against: the cut shoot in the potometer took up water with no roots.", "Against: the trunk was narrowest when transpiration was fastest, showing water is under tension (pulled), not pushed.", "Against: this fits cohesion-tension: water is pulled up from the leaves.", "Limitation: simulated data / one tree / one day."]) + "<p>Any three.</p>",
        model: "The evidence does not support the claim. The cut shoot took up water with no roots attached, and the trunk was narrowest when transpiration was fastest, showing the water was under tension, being pulled rather than pushed. This fits the cohesion-tension theory. The data are simulated, from one tree on one day.", next: null
      }
    },
    phloem: {
      "challenge-ph-source": {
        route: "challenge", title: "Source or sink?",
        intro: `<p>In spring, a stored potato tuber sprouts. Its starch is hydrolysed and the sugars are transported to the growing shoots.</p>`,
        prompt: "In spring, what are the tuber and the growing shoots?", kind: "choice",
        choices: [["source", "The tuber is a source and the shoots are sinks"], ["sink", "The tuber is a sink and the shoots are sources"], ["both", "Both are sources"], ["neither", "Neither, because only leaves can be sources"]], answer: "source",
        hints: ["A source is where sugars are made or released; a sink is where they are used or stored."],
        correct: "The tuber releases sugars (source) and the growing shoots use them (sinks). A storage organ can be a sink at one time and a source at another.", retry: "Leaves are not the only sources: a store that releases sugars is a source.",
        model: "The tuber is a source and the shoots are sinks.", next: "challenge-ph-stylet"
      },
      "challenge-ph-stylet": {
        route: "challenge", title: "An aphid’s stylet",
        intro: `<p>An aphid feeds by pushing its narrow mouthpart, a stylet, into one phloem sieve tube. If the aphid is removed and its stylet is cut, sap keeps flowing out of the stylet without any suction.</p>`,
        prompt: "What does this show about the contents of the sieve tube?", kind: "choice",
        choices: [["pressure", "They are under high hydrostatic pressure"], ["tension", "They are under tension, like xylem"], ["active", "The aphid actively pumps the sap"], ["dead", "Sieve tubes are dead, hollow tubes"]], answer: "pressure",
        hints: ["Sap flows out with nothing pulling it."],
        correct: "Sap flows out with no suction, so the sieve-tube contents are under higher pressure than outside.", retry: "Xylem is under tension; would sap under tension flow out of a cut?",
        model: "The contents are under high hydrostatic pressure.", next: "challenge-ph-speed"
      },
      "challenge-ph-speed": {
        route: "challenge", title: "How fast?",
        intro: `<p>A leaf was given carbon dioxide containing radioactive carbon, ¹⁴C. Detectors on the stem below recorded when the peak of radioactivity passed two points.</p>${tracerTable}`,
        prompt: "Calculate the mean speed of the peak between A and B in cm h⁻¹.", unitLabel: "cm h⁻¹", kind: "number", answer: 80, tolerance: 0.05,
        hints: ["Distance = 70 − 10 cm. Time = 45 minutes = 0.75 h."],
        correct: "60 cm ÷ 0.75 h = 80 cm h⁻¹.", retry: "Use the distance between the points and convert the time to hours.",
        model: "80 cm h⁻¹ (60 cm in 0.75 h).", next: "challenge-ph-massflow"
      },
      "challenge-ph-massflow": {
        route: "challenge", title: "Explain mass flow",
        intro: `<p>Sap in the sieve tubes moves from the labelled leaf towards the roots.</p>`,
        prompt: "Use the mass flow hypothesis to explain how sap moves from a source to a sink. (4 marks)", kind: "written",
        hints: ["Start at the source: sucrose, then water potential, then water, then pressure."],
        criteria: marks(["At the source, sucrose is actively transported into the sieve tubes (by companion cells).", "This lowers the water potential, so water enters the sieve tubes from the xylem by osmosis.", "This increases the hydrostatic pressure at the source.", "At the sink, sucrose is removed (used in respiration or stored), so water leaves and pressure is lower; sap flows from high to low pressure."]),
        model: "At the source, companion cells actively load sucrose into the sieve tubes. This lowers the water potential, so water enters from the xylem by osmosis, raising the hydrostatic pressure. At the sink, sucrose is removed for respiration or storage, water leaves and the pressure is lower, so sap flows from high to low pressure.", next: "challenge-ph-ring"
      },
      "challenge-ph-ring": {
        route: "challenge", title: "A ringed tree",
        intro: `<p>A ring of bark, including the phloem, was removed all the way round a tree trunk. The xylem was left intact. The diagram shows the trunk after some weeks.</p>` + ringFig,
        prompt: "Which explanation fits the swelling?", kind: "choice",
        choices: [["sugar", "Sugars from the leaves could not pass the ring, so they built up above it"], ["water", "Water could not move up past the ring"], ["roots", "Sugars from the roots built up above the ring"], ["xylem", "The xylem was blocked, so water collected above the ring"]], answer: "sugar",
        hints: ["Which tissue was removed, and which way do sugars move from the leaves?"],
        correct: "Phloem was removed, so sugars moving down from the leaves built up above the ring; water still rose in the intact xylem.", retry: "The xylem was left intact, so water still moved up.",
        model: "Sugars from the leaves could not pass the ring, so they built up above it.", next: "challenge-ph-label"
      },
      "challenge-ph-label": {
        route: "challenge", title: "What does the label show?",
        intro: `<p>Radioactivity from the ¹⁴C supplied to the leaf was detected in sap collected from an aphid stylet. A student says this proves the sap contains labelled sucrose.</p>`,
        prompt: "Explain why this conclusion is not justified, and suggest how it could be tested. (2 marks)", kind: "written",
        hints: ["Which molecules could contain carbon from the carbon dioxide?"],
        criteria: marks(["The ¹⁴C could be in other organic substances made from the carbon dioxide, such as amino acids / other sugars.", "Identify the labelled substance, for example by chromatography of the sap."]),
        model: "Carbon from the labelled carbon dioxide could be in other organic substances, such as amino acids, not only sucrose. The labelled substance would need to be identified, for example by separating the sap by chromatography.", next: "challenge-ph-evaluate"
      },
      "challenge-ph-evaluate": {
        route: "challenge", title: "Evaluate the claim",
        intro: `${tracerTable}<p>A student claims: “Sap flowing out of a cut stylet proves the mass flow hypothesis.”</p>`,
        prompt: "Evaluate this claim. (3 marks)", kind: "written",
        hints: ["What does the flow show? What does the hypothesis also need to be true?"],
        criteria: marks(["Supports: outflow without suction indicates higher pressure inside the sieve tube than at the cut end.", "Supports: if both peaks track the same labelled material, their timing is consistent with transport away from the leaf at 80 cm h⁻¹.", "Limit: the observations do not measure a pressure difference from source to sink.", "Limit: they do not establish that sucrose loading caused the pressure difference."]) + "<p>Any three, including at least one point of support and one limitation.</p>",
        model: "Outflow without suction indicates higher pressure inside the sieve tube than at the cut end. The tracer results are compatible with transport away from the leaf. The observations do not establish a pressure difference from source to sink or show that sucrose loading caused it.", next: null
      }
    }
  };
  const previousTask = { "learn-water": "learn-tissues", "learn-xylem": "learn-water", "learn-phloem": "learn-xylem", "revise-humidity": "revise-cohesion", "revise-evidence": "revise-humidity" };
  const routeInfo = {
    learn: { title: "Learn", description: "Build the ideas behind water and sugar transport in plants.", first: "learn-tissues" },
    revise: { title: "Revise", description: "Retrieve and apply key ideas about plant transport.", first: "revise-cohesion" },
    challenge: { title: "Challenge", description: "Apply this lesson to unfamiliar contexts and data.", first: "challenge-xy-vessel" }
  };
  const shortIds = ["apoplast", "casparian", "plasmodesmata", "root-pressure", "aquaporins", "tracer"];
  const criteria = {
    "apoplast-a": "Link the polar hydroxyl groups to hydrogen bonding with water and wetting of the wall.",
    "apoplast-b": "Distinguish movement in wall spaces from net movement through a partially permeable membrane down a water-potential gradient.",
    "apoplast-d": "Identify the additional change in the matrices and a limitation in the evidence; suggest a controlled improvement.",
    "apoplast-e": "Consider another route across living cells and explain why a model matrix does not measure total uptake by a root.",
    "casparian-a": "Explain the interruption of the wall pathway and the need to cross a cell-surface membrane to enter the living-cell route.",
    "casparian-b": "Use the concentrations and the ion's charge to explain the need for a membrane protein and energy for movement against the stated gradient.",
    "casparian-d": "Distinguish dye from mineral ions; use the group results and sample size to qualify the claim.",
    "plasmodesmata-a": "Link the stated cytoplasmic connections to diffusion between cells without crossing another surface membrane.",
    "plasmodesmata-c": "Predict the initial rate and link it to the changed concentration difference.",
    "plasmodesmata-d": "Use the treated tracer result, distinguish tracer spread from water uptake and consider other routes and sample size.",
    "root-pressure-a": "Link ion accumulation to water potential, osmosis across cell membranes and hydrostatic pressure.",
    "root-pressure-c": "Connect ATP availability to ion transport, water potential, water entry and pressure, using cautious language.",
    "root-pressure-d": "Use the low-transpiration conditions and describe an alternative mechanism for upward water movement.",
    "aquaporins-a": "Compare the signed water potentials and state the direction of net water movement by osmosis.",
    "aquaporins-b": "Link more functioning water channels to a greater possible rate under the same maintained gradient.",
    "aquaporins-d": "Distinguish passive movement down a water-potential gradient from direct ATP-powered pumping.",
    "aquaporins-e": "Calculate the actual change, distinguish uptake from transpiration and identify a limitation or further measurement.",
    "tracer-a": "Compare pressure in the sieve tube with the pressure at the cut end.",
    "tracer-c": "Link sucrose loading to water potential, osmosis and a pressure difference driving mass flow.",
    "tracer-d": "Distinguish labelled carbon from the identity of the substance containing it; suggest identification of the substance.",
    "tracer-e": "Explain what outflow supports and what it does not measure about source-to-sink flow; suggest further evidence."
  };
  const hintTerms = {
    "learn-tissues": ["xylem", "xylem"], "learn-xylem": ["water-potential", "water potential"],
    "challenge-apoplast-a": ["cellulose", "cellulose"], "challenge-root-pressure-d": ["transpiration", "transpiration"],
    "challenge-aquaporins-e": ["transpiration", "transpiration"], "challenge-tracer-a": ["hydrostatic-pressure", "hydrostatic pressure"]
  };
  const wordHelpTargets = {
    "learn-water": ["osmosis", "water-potential"], "learn-xylem": ["water-potential"], "revise-cohesion": ["cohesion"],
    "challenge-apoplast-b": ["osmosis", "water-potential"], "challenge-casparian-b": ["active-transport"],
    "challenge-plasmodesmata-c": ["diffusion"], "challenge-root-pressure-a": ["osmosis", "water-potential"],
    "challenge-aquaporins-a": ["osmosis", "water-potential"], "challenge-aquaporins-d": ["osmosis"],
    "challenge-tracer-c": ["osmosis", "water-potential"]
  };
  let pilot = null, pending = null, generation = 0;

  function tableHTML(rows) {
    return `<p>On a small screen, scroll the table sideways if needed.</p><div class="osm-table-wrap" tabindex="0" role="region" aria-label="Scrollable illustrative data table"><table><caption>Illustrative data</caption><thead><tr>${rows[0].map(cell => `<th scope="col">${escape(cell)}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function makePilot(bank) {
    if (!Array.isArray(bank.sets) || bank.sets.length !== shortIds.length) throw new Error("Question bank unavailable");
    const contextPicker = (open, options) => {
      const suffix = (Object.hasOwn(tasks, options.returnTask) ? `&amp;return=${encodeURIComponent(options.returnTask)}` : "") +
        (Object.hasOwn(tasks, options.modeFrom) ? `&amp;from=${encodeURIComponent(options.modeFrom)}` : "");
      const links = bank.sets.slice(0, 5).map((set, i) => `<li><a href="#plant-transport?route=challenge&amp;task=challenge-${shortIds[i]}-a${suffix}">${escape(set.title)}</a></li>`).join("");
      return `<details class="plant-contexts"${open ? " open" : ""}><summary>Choose an unfamiliar context</summary><ul>${links}</ul></details>`;
    };
    const percentTasks = new Set();
    bank.sets.forEach((set, i) => {
      const short = shortIds[i];
      const context = set.context.map(text => `<p>${escape(text)}</p>`).join("") + tableHTML(set.table);
      set.parts.forEach((part, j) => {
        const key = `${short}-${part.id}`, id = `challenge-${key}`, isNumber = typeof part.answer === "number";
        const model = part.points.join(" ") + (part.note ? " " + part.note : "");
        if (isNumber && part.unit === "%") percentTasks.add(id);
        const numericInstruction = isNumber ? (part.unit === "%" ? " Enter a number; the % sign is optional." : ` Enter a number in ${part.unit}, without a unit symbol.`) : " Write your answer, then compare it with the criteria.";
        tasks[id] = {
          route: "challenge", title: `${escape(set.title)} · part ${escape(part.id)}`,
          intro: "", contextIntro: context + (id === "challenge-casparian-a" ? rootFigure : ""),
          prompt: escape(part.prompt + numericInstruction), kind: isNumber ? "number" : "written",
          hints: [part.hint], model: escape(model),
          ...(isNumber ? { answer: part.answer, tolerance: 0.000001, correct: "Correct. " + model, retry: "Recheck the values, units and calculation, then try again." } : { criteria: escape(criteria[key] || "Use the information given and link it to the relevant biology.") }),
          next: j + 1 < set.parts.length ? `challenge-${short}-${set.parts[j + 1].id}` : i + 1 < bank.sets.length ? `challenge-${shortIds[i + 1]}-a` : null
        };
        if (j > 0) previousTask[id] = `challenge-${short}-${set.parts[j - 1].id}`;
        else if (i > 0) previousTask[id] = `challenge-${shortIds[i - 1]}-${bank.sets[i - 1].parts.at(-1).id}`;
      });
    });
    // Keep the optional root sequence separate from the original aphid task URLs.
    Object.values(tasks).forEach(task => { if (task.next === "challenge-tracer-a") task.next = null; });
    delete previousTask["challenge-tracer-a"];
    const rootIds = shortIds.slice(0, 5);
    const isRoot = id => rootIds.some(short => id.startsWith(`challenge-${short}-`));
    const learnRevise = Object.fromEntries(Object.entries(tasks).filter(([, t]) => t.route !== "challenge"));
    const rootTasks = Object.fromEntries(Object.entries(tasks).filter(([id]) => isRoot(id)));
    const tracerTasks = Object.fromEntries(Object.entries(tasks).filter(([id]) => id.startsWith("challenge-tracer-")));
    const isPhloemTask = id => id.startsWith("challenge-ph-") || Object.hasOwn(tracerTasks, id) || id === "learn-phloem" || id === "revise-evidence";
    Object.values(tracerTasks).forEach(task => { task.intro = task.contextIntro; });
    const common = {
      pageHeadingId: "plant-transport-page-heading", topicHref: "#topic-a3", showTopicLink: false,
      storagePrefix: "narajos.plant-transport.pilot.v1.", hintTerms, wordHelpTargets,
      incidentalTerms: ["cellulose", "xylem", "phloem", "sucrose", "transpiration", "osmosis", "water-potential", "diffusion", "active-transport", "hydrostatic-pressure"],
      acceptsPercent: id => percentTasks.has(id),
      invalidNumberMessage: id => percentTasks.has(id) ? "Enter a number for the percentage; the % sign is optional." : "Enter a number in the requested units, without a unit symbol."
    };
    const chain = set => { const prev = {}; Object.keys(set).forEach((id, i, ids) => { if (i) prev[id] = ids[i - 1]; }); return prev; };
    const make = (challengeTasks, first, description) => window.NarajosLearningPilot.create({
      ...common, practicalId: "plant-transport", tasks: {...learnRevise, ...challengeTasks},
      previousTask: {...Object.fromEntries(Object.entries(previousTask).filter(([id]) => learnRevise[id] || challengeTasks[id])), ...chain(challengeTasks)},
      routeInfo: {...routeInfo, challenge: {title: "Challenge", description, first}},
      targetedTeaching: (route, id) => isPhloemTask(id) ? phloemTeaching + membraneTeaching : id.includes("-xy-") || id.includes("root-pressure") || id === "learn-xylem" || id === "revise-cohesion" || id === "revise-humidity" ? xylemTeaching + membraneTeaching : membraneTeaching,
      targetedTeachingTitle: (route, id) => isPhloemTask(id) ? "Revisit phloem transport" : "Revisit water and transport",
      reteachTarget: (id) => id !== "learn-phloem" && isPhloemTask(id) ? "learn-phloem" : id.includes("-xy-") || id.includes("root-pressure") || id === "revise-cohesion" || id === "revise-humidity" ? "learn-xylem" : "learn-water"
    });
    const pilots = {
      xylem: make(lessonSets.xylem, "challenge-xy-vessel", "Apply the xylem lesson to unfamiliar contexts and data."),
      phloem: make(lessonSets.phloem, "challenge-ph-source", "Apply the phloem lesson to unfamiliar contexts and data."),
      roots: make(rootTasks, "challenge-apoplast-a", "Optional extra contexts: water and ions entering roots."),
      tracer: make(tracerTasks, "challenge-tracer-a", "Interpret evidence about phloem transport.")
    };
    let lesson = "xylem";
    return { mount(host, options) {
      const id = options.task || "";
      // Remember which lesson the student came from, so the Challenge tab opens that lesson's sequence.
      if (options.lesson === "phloem" || isPhloemTask(id)) lesson = "phloem";
      else if (options.lesson === "xylem" || id.startsWith("challenge-xy-") || id === "learn-xylem" || id === "revise-cohesion" || isRoot(id)) lesson = "xylem";
      const fromTracer = [id, options.modeFrom, options.returnTask].some(task => Object.hasOwn(tracerTasks, task));
      const fromRoots = isRoot(id) || isRoot(options.modeFrom || "") || isRoot(options.returnTask || "") || (options.route === "challenge" && options.lesson === "roots");
      const which = fromTracer ? "tracer" : fromRoots ? "roots" : lesson;
      Object.entries(rootTasks).forEach(([taskId, task]) => { task.intro = contextPicker(taskId === "challenge-apoplast-a", options) + task.contextIntro; });
      const last = lessonSets.xylem["challenge-xy-evaluate"];
      last.intro = last.intro.split('<details class="plant-contexts"')[0] + contextPicker(false, options).replace("Choose an unfamiliar context", "Optional: more unfamiliar contexts about roots");
      return pilots[which].mount(host, options);
    } };
  }
  function loadPilot() {
    if (pilot) return Promise.resolve(pilot);
    if (!pending) pending = fetch("/alevel/plant-transport/questions.json").then(response => {
      if (!response.ok) throw new Error("Question bank unavailable");
      return response.json();
    }).then(bank => { pilot = makePilot(bank); return pilot; }).catch(error => { pending = null; throw error; });
    return pending;
  }
  function mount(host, options) {
    const current = ++generation;
    let cleanup = null;
    host.innerHTML = '<p role="status">Loading plant transport activities…</p>';
    loadPilot().then(loaded => {
      if (current !== generation || !host.isConnected) return;
      cleanup = loaded.mount(host, options);
      if (options.focus !== false) {
        const heading = host.querySelector(options.modeOverview ? "#osm-mode-heading" : "#osm-task-heading") || host.querySelector("#osm-task-heading");
        heading?.focus({ preventScroll: true });
      }
    }).catch(() => {
      if (current === generation && host.isConnected) host.innerHTML = '<p role="alert">The activities could not be loaded. Please reload this page or return to the topic.</p><p><a href="#topic-a3">Back to topic</a></p>';
    });
    return () => { generation++; if (cleanup) cleanup(); };
  }
  window.PlantTransportPilot = { mount, lessonSets };
})();
