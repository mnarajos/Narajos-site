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
      retry: "Look at the xylem side of the model and identify the material in its walls.",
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
  const previousTask = { "learn-water": "learn-tissues", "learn-xylem": "learn-water", "learn-phloem": "learn-xylem", "revise-humidity": "revise-cohesion", "revise-evidence": "revise-humidity" };
  const routeInfo = {
    learn: { title: "Learn", description: "Build the ideas behind water and sugar transport in plants.", first: "learn-tissues" },
    revise: { title: "Revise", description: "Retrieve and apply key ideas about plant transport.", first: "revise-cohesion" },
    challenge: { title: "Challenge", description: "Use familiar biology to reason through unfamiliar plant transport contexts.", first: "challenge-apoplast-a" }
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
      const links = bank.sets.map((set, i) => `<li><a href="#plant-transport?route=challenge&amp;task=challenge-${shortIds[i]}-a${suffix}">${escape(set.title)}</a></li>`).join("");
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
    const shared = window.NarajosLearningPilot.create({
      practicalId: "plant-transport", pageHeadingId: "plant-transport-page-heading", topicHref: "#topic-a3", showTopicLink: false,
      storagePrefix: "narajos.plant-transport.pilot.v1.", tasks, previousTask, hintTerms, wordHelpTargets, routeInfo,
      incidentalTerms: ["cellulose", "xylem", "phloem", "sucrose", "transpiration", "osmosis", "water-potential", "diffusion", "active-transport", "hydrostatic-pressure"],
      targetedTeaching: (route, id) => id.includes("tracer") || id === "learn-phloem" || id === "revise-evidence" ? phloemTeaching + membraneTeaching : id.includes("root-pressure") || id === "learn-xylem" || id === "revise-cohesion" || id === "revise-humidity" ? xylemTeaching + membraneTeaching : membraneTeaching,
      targetedTeachingTitle: (route, id) => id.includes("tracer") || id === "learn-phloem" || id === "revise-evidence" ? "Revisit phloem transport" : "Revisit water and transport",
      reteachTarget: (id) => id.includes("tracer") || id === "revise-evidence" ? "learn-phloem" : id.includes("root-pressure") || id === "revise-cohesion" || id === "revise-humidity" ? "learn-xylem" : "learn-water",
      acceptsPercent: id => percentTasks.has(id),
      invalidNumberMessage: id => percentTasks.has(id) ? "Enter a number for the percentage; the % sign is optional." : "Enter a number in the requested units, without a unit symbol."
    });
    return { mount(host, options) {
      Object.entries(tasks).forEach(([id, task]) => {
        if (task.route === "challenge") task.intro = contextPicker(id === routeInfo.challenge.first, options) + task.contextIntro;
      });
      return shared.mount(host, options);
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
  window.PlantTransportPilot = { mount };
})();
