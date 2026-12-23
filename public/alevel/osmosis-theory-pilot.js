(function () {
  "use strict";

  const core = `<p>Water potential describes the tendency of water to move. At atmospheric pressure, pure water has a water potential of 0 kPa. Of two negative values, the one closer to zero is higher.</p><p>Across a partially permeable membrane, water moves in both directions. If the water potentials differ, net movement by osmosis is from the higher water potential to the lower one.</p>`;
  const compareFigure = window.ALevelGuidedFigures?.render("osmosis", 0) || "";
  const movementFigure = window.ALevelGuidedFigures?.render("osmosis", 1) || "";
  const C = window.ALevelLessonChallenges;
  const osmosisRP3Table = id => `<p>The graph shows the change in mass of potato cylinders after 24 hours in sucrose solutions of different concentrations. There was one potato cylinder at each concentration.</p>` + C.graph(id, "Graph of the change in mass of potato cylinders after 24 hours against sucrose concentration. The changes at 0.0, 0.2, 0.4 and 0.6 mol dm⁻³ are +12, +5, −2 and −8 per cent.", {x: {label: "Sucrose concentration / mol dm⁻³", min: 0, max: 0.6, step: 0.1, fmt: v => v.toFixed(1)}, y: {label: "Change in mass / %", min: -10, max: 15, step: 5, zeroLine: true, fmt: v => v > 0 ? "+" + v : String(v).replace("-", "−")}, series: [{points: [[0, 12], [0.2, 5], [0.4, -2], [0.6, -8]], colour: "#c8553d"}]}, "Simulated data.");
  const tasks = {
    "learn-compare": {
      route: "learn", title: "Compare water potentials", intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea and worked example</p>${core}<p>For example, −200 kPa is higher than −600 kPa because −200 is closer to zero.</p></div>${compareFigure}</div>`,
      prompt: "Which of these two water potentials is higher?", kind: "choice",
      choices: [["high", "−150 kPa"], ["low", "−650 kPa"], ["equal", "They are equal"]], answer: "high",
      hints: ["On a number line, which water potential is closer to zero?"],
      correct: "Correct. −150 kPa is higher because it is closer to zero than −650 kPa.",
      retry: "Keep the minus signs and compare which value is closer to zero. Try again.",
      model: "−150 kPa is higher than −650 kPa: it is closer to zero on the number line.", next: "learn-movement"
    },
    "learn-movement": {
      route: "learn", title: "Predict net movement", intro: `<lesson-animation resource="osmosis-utube-ks5"></lesson-animation><div class="osm-explanation"><div><p>Compare the water potential on each side of the partially permeable membrane. Water can cross in both directions; the larger overall movement is the net movement.</p><p><strong>Worked example:</strong> If the solution is at −200 kPa and the cell is at −600 kPa, the solution has the higher water potential and water moves net into the cell.</p></div>${movementFigure}</div>`,
      prompt: "A cell is initially at −350 kPa and the surrounding solution is at −800 kPa. What is the initial net direction of water movement?", kind: "choice",
      choices: [["out", "Out of the cell into the solution"], ["in", "Into the cell from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Which side has the higher water potential, including the minus signs?"],
      correct: "Correct. −350 kPa is higher than −800 kPa, so water moves net from the cell into the solution across its partially permeable membrane.",
      retry: "Compare the signed values, then trace net movement from higher to lower water potential.",
      model: "Water moves net out of the cell: −350 kPa is higher than −800 kPa, and water crosses the partially permeable membrane.", next: "learn-cells"
    },
    "learn-cells": {
      route: "learn", title: "Connect movement to cells", intro: `<p>When a cell gains water, its volume and internal pressure can change. A plant cell's wall resists expansion, so the cell can become more turgid. A red blood cell has no cell wall and can burst if enough water enters.</p><p>These consequences depend on the initial conditions and how the water potentials change; a wall does not stop water crossing the cell membrane.</p><lesson-animation resource="osmosis-red-blood-cells-ks5"></lesson-animation><lesson-animation resource="osmosis-plant-cells-ks5"></lesson-animation>`,
      prompt: "A plant cell and a red blood cell each start at −600 kPa in a solution at −200 kPa. Which statement best describes their initial response?", kind: "choice",
      choices: [["gain", "Both gain water overall; the plant cell may become more turgid, while the red blood cell may burst"], ["wall", "The plant cell cannot take in water because its wall blocks osmosis"], ["reverse", "Both initially lose water because −600 kPa is higher than −200 kPa"]], answer: "gain",
      hints: ["First compare the water potentials. Then consider what a cell wall changes when the cell expands."],
      correct: "Correct. The solution initially has the higher water potential, so both cells gain water overall. The plant cell wall resists expansion; a red blood cell has no wall and may burst.",
      retry: "Compare −200 and −600 kPa, then separate the direction of water movement from the effect of a cell wall.",
      model: "Water initially enters both cells. The plant cell wall resists expansion and can increase turgor; the red blood cell lacks a wall and may burst if enough water enters.", next: "learn-apply"
    },
    "learn-apply": {
      route: "learn", title: "Apply the idea to a new membrane", intro: `<p>Two solutions are separated by a membrane that water can cross. Each solution is initially at −550 kPa. Assume the solutes cannot cross the membrane.</p>`,
      prompt: "What is the initial net movement of water?", kind: "choice",
      choices: [["balanced", "Water crosses both ways, with no net movement"], ["stops", "All movement of water across the membrane stops"], ["oneway", "Water moves only from the left solution to the right"]], answer: "balanced",
      hints: ["Compare the water potentials on the two sides, then distinguish individual movement from net movement."],
      correct: "Correct. Equal water potentials mean no net water movement, although individual water molecules still cross in both directions.",
      retry: "Equal water potentials do not mean that individual water molecules stop moving. Try again.",
      model: "Water crosses both ways. With equal water potentials there is no net movement between the solutions.", next: "revise-direction"
    },
    "revise-direction": {
      route: "revise", title: "Retrieve the direction", intro: `<p>A plant cell is initially at −700 kPa in a surrounding solution at −400 kPa.</p>`,
      prompt: "What is the initial net direction of water movement?", kind: "choice",
      choices: [["in", "Into the cell"], ["out", "Out of the cell"], ["none", "No net movement"]], answer: "in",
      hints: ["Compare the signed water potentials on the two sides of the membrane."],
      correct: "Correct. −400 kPa is higher than −700 kPa, so water moves net into the cell.",
      retry: "The value nearer zero is higher. Trace net movement towards the lower water potential.",
      model: "Water initially moves net into the cell because the surrounding solution has the higher water potential.", next: "revise-explain"
    },
    "revise-explain": {
      route: "revise", title: "Explain a mass gain", intro: `<p>A tissue sample initially at −700 kPa is placed in a solution at −250 kPa. Its mass increases after soaking.</p>`,
      prompt: "Explain the initial water movement and how it relates to the change in mass. Write your explanation, then review it against the criteria.", kind: "written",
      hints: ["Compare the initial water potentials, name the membrane and link net movement to mass."],
      criteria: "Identify the solution as having the higher initial water potential; describe net movement into cells across partially permeable membranes by osmosis; link water uptake to increased mass.",
      model: "The solution initially has the higher water potential. Water moves net into cells across partially permeable membranes by osmosis, increasing the tissue's mass.", next: "challenge-highest"
    },
    "challenge-highest": {
      route: "challenge", title: "Which is highest?",
      intro: `<p>Three solutions are kept at atmospheric pressure.</p><div class="osm-table-wrap" tabindex="0" role="region" aria-label="Water potentials of three solutions"><table><caption>Water potential of three solutions</caption><thead><tr><th scope="col">Solution</th><th scope="col">Water potential / kPa</th></tr></thead><tbody><tr><th scope="row">Pure water</th><td>0</td></tr><tr><th scope="row">0.2 mol dm⁻³ sucrose</th><td>−540</td></tr><tr><th scope="row">0.5 mol dm⁻³ sucrose</th><td>−1450</td></tr></tbody></table></div>`,
      prompt: "Which solution has the highest water potential?", kind: "choice",
      choices: [["water", "Pure water"], ["low", "0.2 mol dm⁻³ sucrose"], ["high", "0.5 mol dm⁻³ sucrose"], ["same", "They are all the same"]], answer: "water",
      hints: ["Of two negative numbers, the one closer to zero is higher."],
      correct: "At atmospheric pressure, pure water is at 0 kPa, the highest value in this table. Both sucrose solutions have lower water potentials.", retry: "−1450 is lower than −540: it is further below zero.",
      model: "Pure water (0 kPa).", next: "challenge-blood"
    },
    "challenge-blood": {
      route: "challenge", title: "Red blood cells in water",
      intro: `<p>Red blood cells are placed in pure water. After a few minutes many of them have burst.</p>`,
      prompt: "Which explanation is correct?", kind: "choice",
      choices: [["osmosis", "Water entered by osmosis, from a higher water potential outside to a lower water potential inside, and there is no cell wall"], ["active", "Water was actively transported into the cells"], ["solute", "Solutes moved into the cells by osmosis"], ["out", "Water left the cells by osmosis, so they collapsed"]], answer: "osmosis",
      hints: ["Compare the water potential of pure water with that of the cytoplasm."],
      correct: "Water moved by osmosis from the higher water potential outside to the lower water potential inside. Animal cells have no cell wall, so they swell and burst.", retry: "Osmosis is the movement of water, not solutes, and it is passive.",
      model: "Water entered by osmosis from higher to lower water potential; with no cell wall, the cells burst.", next: "challenge-drip"
    },
    "challenge-drip": {
      route: "challenge", title: "A hospital drip",
      intro: `<p>An intravenous fluid has a water potential close to that of blood plasma. Consider its effect on red blood cells compared with pure water.</p>`,
      prompt: "Why does this fluid cause less change in red blood cell volume than pure water?", kind: "choice",
      choices: [["equal", "Its water potential is close to that of the plasma, so it causes much less net movement of water into or out of red blood cells than pure water"], ["higher", "It has a higher water potential than blood, so water enters the cells"], ["salt", "The cells need sodium ions to carry out osmosis"], ["energy", "It provides energy for the cells"]], answer: "equal",
      hints: ["What would pure water do to red blood cells?"],
      correct: "A fluid close to plasma in water potential causes little change in the gradient across the red blood cell membrane. Pure water would lower the solute concentration outside the cells, favouring net water entry.", retry: "Pure water has a higher water potential than blood and would make cells burst.",
      model: "The fluid is close to plasma in water potential, so it causes much less net movement than pure water would.", next: "challenge-percent"
    },
    "challenge-percent": {
      route: "challenge", title: "Percentage change in mass",
      intro: `<p>In required practical 3, a potato cylinder of mass 2.50 g was left in 0.6 mol dm⁻³ sucrose solution. Its final mass was 2.30 g.</p>`,
      prompt: "Calculate the percentage change in mass. Enter a signed number.", unitLabel: "%", kind: "number", signed: true, answer: -8, tolerance: 0.05,
      hints: ["(final − initial) ÷ initial × 100. A loss is negative."],
      correct: "⟦2.30 − 2.50|2.50⟧ × 100% = −8.0%.", retry: "Subtract the initial mass from the final mass first; a loss gives a negative value.",
      model: "−8.0%.", next: "challenge-curve"
    },
    "challenge-curve": {
      route: "challenge", title: "Find the no-change point",
      intro: osmosisRP3Table('osm-curve-fig'),
      prompt: "Assume the change is linear between 0.2 and 0.4 mol dm⁻³. Estimate the sucrose concentration that would give no change in mass. Give your answer to two decimal places.", unitLabel: "mol dm⁻³", kind: "number", answer: 0.34, tolerance: 0.02,
      hints: ["Find where the line crosses zero. Or calculate: between 0.2 and 0.4 the change falls by 7 percentage points. How far along must it go to fall by 5?"],
      correct: "0.2 + 0.2 × ⟦5|7⟧ = 0.34 mol dm⁻³.", retry: "The change is +5 at 0.2 and −2 at 0.4. Find the fraction of the gap needed to reach 0.",
      model: "0.34 mol dm⁻³ (0.2 + 0.2 × 5/7).", next: "challenge-explain"
    },
    "challenge-explain": {
      route: "challenge", title: "Explain the results",
      intro: osmosisRP3Table('osm-explain-fig'),
      prompt: "Explain why the potato gained mass in pure water but lost mass in 0.6 mol dm⁻³ sucrose. (3 marks)", kind: "written",
      hints: ["Compare the water potential of the potato cells with each solution."],
      criteria: "<p>Mark points:</p><ul><li>In pure water, the water potential outside is higher than inside the potato cells, so water enters by osmosis and mass increases.</li><li>In 0.6 mol dm⁻³ sucrose, the water potential outside is lower than inside the cells, so water leaves by osmosis and mass decreases.</li><li>Osmosis is across a partially permeable (cell-surface) membrane.</li></ul>",
      model: "In pure water the water potential outside is higher than in the potato cells, so water enters by osmosis across the partially permeable membrane and mass increases. In 0.6 mol dm⁻³ sucrose the water potential outside is lower, so water leaves by osmosis and mass decreases.", next: "challenge-blot"
    },
    "challenge-blot": {
      route: "challenge", title: "Before weighing",
      intro: `<p>After removing each cylinder from its solution, the student blotted it gently with paper towel before weighing.</p>`,
      prompt: "Why?", kind: "choice",
      choices: [["surface", "To remove solution from the surface, so the mass only reflects water gained or lost by the tissue"], ["dry", "To dry out the tissue so all cylinders have the same water content"], ["sugar", "To remove sucrose that had entered the cells"], ["stop", "To stop osmosis by sealing the surface"]], answer: "surface",
      hints: ["What would liquid on the outside add to the mass?"],
      correct: "Surface liquid would add mass that is not water taken up by the tissue, so blotting the same way each time makes the results valid.", retry: "Blotting removes liquid on the outside only.",
      model: "To remove surface solution so the mass reflects water gained or lost by the tissue.", next: "challenge-evaluate"
    },
    "challenge-evaluate": {
      route: "challenge", title: "Evaluate the conclusion",
      intro: `${osmosisRP3Table('osm-evaluate-fig')}<p>The student concludes: “The water potential of this potato is equal to that of 0.34 mol dm⁻³ sucrose solution.”</p>`,
      prompt: "Evaluate this conclusion. (3 marks)", kind: "written",
      hints: ["How was 0.34 found? How many concentrations and repeats were there?"],
      criteria: "<p>Mark points:</p><ul><li>For: 0.34 mol dm⁻³ is the estimated zero-mass-change point. If mass changes mainly reflect water movement, this is consistent with similar initial water potentials.</li><li>Against: assumes a straight line between 0.2 and 0.4; more concentrations in this range would give a better estimate.</li><li>Against: one cylinder per concentration / no repeats, so an anomalous result could not be identified.</li><li>Against: may apply only to this potato / tissue; simulated results.</li></ul><p>Any three, including at least one point for and one against.</p>",
      model: "Assuming mass change mainly reflects water movement, the zero-change estimate is consistent with the potato tissue and solution having similar initial water potentials. The estimate of 0.34 mol dm⁻³ assumes a straight line between the two tested concentrations. Closely spaced concentrations and replicate cylinders would help assess the uncertainty. These simulated results do not establish exact equality or a value for other potatoes.", next: null
    }
  };
  const previousTask = { "learn-movement": "learn-compare", "learn-cells": "learn-movement", "learn-apply": "learn-cells", "revise-explain": "revise-direction", "challenge-blood": "challenge-highest", "challenge-drip": "challenge-blood", "challenge-percent": "challenge-drip", "challenge-curve": "challenge-percent", "challenge-explain": "challenge-curve", "challenge-blot": "challenge-explain", "challenge-evaluate": "challenge-blot" };
  const routeInfo = {
    learn: { title: "Learn", description: "Build understanding of osmosis and water potential.", first: "learn-compare" },
    revise: { title: "Revise", description: "Retrieve and apply water-potential reasoning.", first: "revise-direction" },
    challenge: { title: "Challenge", description: "Apply this lesson to unfamiliar contexts and data.", first: "challenge-highest" }
  };
  window.OsmosisTheoryPilot = window.NarajosLearningPilot.create({
    practicalId: "theory-a2-osmosis", pageHeadingId: "osmosis-theory-heading", topicHref: "#topic-a2", storagePrefix: "narajos.osmosis-theory.pilot.v1.",
    tasks, previousTask, routeInfo,
    modeMatches: { "learn-movement": { revise: "revise-direction" }, "revise-direction": { learn: "learn-movement" } },
    hintTerms: { "learn-compare": ["water-potential", "water potential"] },
    wordHelpTargets: { "learn-compare": ["water-potential"], "learn-movement": ["osmosis", "water-potential"], "learn-apply": ["osmosis", "water-potential"] },
    incidentalTerms: ["osmosis", "water-potential", "solute", "turgor-pressure"],
    targetedTeaching: () => core,
    targetedTeachingTitle: () => "Revisit water potential and osmosis",
    invalidNumberMessage: id => id === "challenge-curve" ? "Enter a number in mol dm⁻³, without a unit." : "Enter a signed number, without a unit or % sign.",
    reteachTarget: (id, route) => route === "challenge" ? "learn-movement" : id === "learn-compare" ? "learn-compare" : "learn-movement"
  });
})();
