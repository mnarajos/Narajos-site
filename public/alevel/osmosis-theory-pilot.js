(function () {
  "use strict";

  const core = `<p>Water potential describes the tendency of water to move. At atmospheric pressure, pure water has a water potential of 0 kPa. Of two negative values, the one closer to zero is higher.</p><p>Across a partially permeable membrane, water moves in both directions. If the water potentials differ, net movement by osmosis is from the higher water potential to the lower one.</p>`;
  const pressure = `<p>In a plant cell, pressure potential can contribute to the cell's total water potential. For a simple model, total water potential = solute potential + pressure potential.</p><p>For example, if solute potential is −700 kPa and pressure potential is +200 kPa, total water potential is −500 kPa. Compare this total with the surrounding solution, not with the solute term alone.</p>`;
  const compareFigure = window.ALevelGuidedFigures?.render("osmosis", 0) || "";
  const movementFigure = window.ALevelGuidedFigures?.render("osmosis", 1) || "";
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
      model: "The solution initially has the higher water potential. Water moves net into cells across partially permeable membranes by osmosis, increasing the tissue's mass.", next: "challenge-total"
    },
    "challenge-total": {
      route: "challenge", title: "Combine water-potential components", intro: `<p>For this model of a plant cell, total water potential = solute potential + pressure potential. Solute potential is −900 kPa and pressure potential is +250 kPa.</p>`,
      prompt: "Calculate the cell's total water potential. Enter a signed number in kPa.", kind: "number", signed: true, answer: -650, tolerance: 0.01,
      hints: ["Add the signed solute and pressure terms; the pressure term is positive."],
      correct: "Correct. −900 + 250 = −650 kPa. This is the total water potential to compare with the solution.",
      retry: "Add the positive pressure term to the negative solute term and retain the sign.",
      model: "Total water potential is −900 + 250 = −650 kPa.", next: "challenge-predict"
    },
    "challenge-predict": {
      route: "challenge", title: "Apply the total potential", intro: `<p>A plant cell has solute potential −900 kPa and pressure potential +250 kPa. In this model, total water potential is their sum. The surrounding solution is initially at −700 kPa.</p>`,
      prompt: "What is the initial net direction of water movement?", kind: "choice",
      choices: [["out", "Out of the cell into the solution"], ["in", "Into the cell from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Calculate the cell's total water potential before comparing it with the solution."],
      correct: "Correct. The cell's total is −650 kPa, higher than the solution's −700 kPa, so water initially moves net out. Potentials can change as the cell loses water.",
      retry: "Add the cell's two components first. Compare that total, including its sign, with −700 kPa.",
      model: "The cell's total is −900 + 250 = −650 kPa. This is higher than −700 kPa, so water initially moves net out into the solution.", next: null
    }
  };
  const previousTask = { "learn-movement": "learn-compare", "learn-cells": "learn-movement", "learn-apply": "learn-cells", "revise-explain": "revise-direction", "challenge-predict": "challenge-total" };
  const routeInfo = {
    learn: { title: "Learn", description: "Build understanding of osmosis and water potential.", first: "learn-compare" },
    revise: { title: "Revise", description: "Retrieve and apply water-potential reasoning.", first: "revise-direction" },
    challenge: { title: "Challenge", description: "Apply water-potential components to a new situation.", first: "challenge-total" }
  };
  window.OsmosisTheoryPilot = window.NarajosLearningPilot.create({
    practicalId: "theory-a2-osmosis", pageHeadingId: "osmosis-theory-heading", topicHref: "#topic-a2", storagePrefix: "narajos.osmosis-theory.pilot.v1.",
    tasks, previousTask, routeInfo,
    modeMatches: { "learn-movement": { revise: "revise-direction" }, "revise-direction": { learn: "learn-movement" } },
    hintTerms: { "learn-compare": ["water-potential", "water potential"] },
    wordHelpTargets: { "learn-compare": ["water-potential"], "learn-movement": ["osmosis", "water-potential"], "learn-apply": ["osmosis", "water-potential"] },
    incidentalTerms: ["osmosis", "water-potential", "solute", "turgor-pressure"],
    targetedTeaching: route => route === "challenge" ? pressure + core : core,
    targetedTeachingTitle: route => route === "challenge" ? "Revisit water-potential components" : "Revisit water potential and osmosis",
    invalidNumberMessage: () => "Enter a signed number in kPa, without a unit or % sign.",
    reteachTarget: (id, route) => route === "challenge" ? "learn-cells" : id === "learn-compare" ? "learn-compare" : "learn-movement"
  });
})();
