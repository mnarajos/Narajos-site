(function () {
  "use strict";

  const teaching = `<p>Water moves by osmosis from a higher (less negative) water potential to a lower water potential through a partially permeable membrane. In plant tissue, water crosses cell membranes. Water moves in both directions; the net movement is towards the lower water potential.</p><p>Adding sucrose generally lowers a solution’s water potential. Sucrose concentration and water potential are different quantities. At zero net mass change, if equilibrium is reached, the solution and tissue have approximately equal water potentials. A calibration is needed to find a numerical water potential from the concentration.</p>`;
  const methodTeaching = `<p>Prepare several sucrose concentrations by diluting a stock solution. Use comparable tissue cylinders, equal solution volumes and the same soaking time and temperature. Weigh each cylinder before and after soaking; gently blot away surface solution before the final weighing.</p><p>Blotting prevents liquid on the surface from being included in the final mass. Otherwise the measured difference would mix a change in the tissue with liquid left on its surface.</p>`;
  const graphTeaching = `<p>To estimate a zero-change concentration, find the neighbouring points on either side of zero. For example, suppose an illustrative series changes from +6% at 0.10 mol dm⁻³ to −2% at 0.20 mol dm⁻³. Assuming a straight line between them, zero is three-quarters of the way from +6 to −2: 0.10 + (3/4 × 0.10) = 0.175 mol dm⁻³.</p><p>This is a concentration, not a water potential in kPa. If equilibrium was reached, use a matching calibration for that solution to estimate the tissue's water potential. A zero mean is an estimate; it does not show that every cylinder had zero change.</p>`;
  const table = `<div class="osm-table-wrap" role="region" tabindex="0" aria-label="Osmosis data table"><table><caption>Simulated mean percentage mass change in potato cylinders</caption><thead><tr><th scope="col">Sucrose / mol&nbsp;dm⁻³</th><th scope="col">Mean mass change / %</th></tr></thead><tbody><tr><td>0.00</td><td>+13</td></tr><tr><td>0.10</td><td>+9</td></tr><tr><td>0.20</td><td>+4</td></tr><tr><td>0.30</td><td>−1</td></tr><tr><td>0.40</td><td>−6</td></tr><tr><td>0.50</td><td>−10</td></tr></tbody></table></div>`;
  // The graph and its text table show the same simulated points. The table is
  // an equivalent non-visual representation without giving the crossing away.
  const learningGraph = `<figure class="osm-figure"><p>Vertical axis: mean mass change / %</p><svg viewBox="0 0 300 225" width="300" height="225" aria-hidden="true" style="max-width:100%;height:auto;font:16px system-ui,sans-serif"><rect width="300" height="225" fill="#fff"/><g stroke="#d3dce0" stroke-width="1"><path d="M36 20H282M36 62.5H282M36 105H282M36 147.5H282M36 190H282"/></g><g stroke="#24323e" stroke-width="2" fill="none"><path d="M36 20V190H282"/><path d="M36 105H282" stroke-dasharray="5 4"/><polyline points="36,45.5 118,79.5 200,113.5 282,147.5" stroke="#146c69" stroke-width="3"/></g><g fill="#146c69"><circle cx="36" cy="45.5" r="4"/><circle cx="118" cy="79.5" r="4"/><circle cx="200" cy="113.5" r="4"/><circle cx="282" cy="147.5" r="4"/></g><g fill="#24323e" text-anchor="end"><text x="32" y="25">+10</text><text x="32" y="67.5">+5</text><text x="32" y="110">0</text><text x="32" y="152.5">−5</text><text x="32" y="195">−10</text></g><g fill="#24323e" text-anchor="middle"><text x="36" y="216">0.10</text><text x="118" y="216">0.20</text><text x="200" y="216">0.30</text><text x="282" y="216">0.40</text></g></svg><p>Horizontal axis: sucrose concentration / mol dm⁻³</p><figcaption>Simulated means; the line joins the points. The table gives the same values.</figcaption></figure><div class="osm-table-wrap" role="region" tabindex="0" aria-label="Osmosis data table"><table style="min-width:0;width:100%"><caption>Simulated mean mass change for the graph</caption><thead><tr><th scope="col">Sucrose / mol&nbsp;dm⁻³</th><th scope="col">Mean change / %</th></tr></thead><tbody><tr><td>0.10</td><td>+7</td></tr><tr><td>0.20</td><td>+3</td></tr><tr><td>0.30</td><td>−1</td></tr><tr><td>0.40</td><td>−5</td></tr></tbody></table></div>`;
  const tasks = {
    "learn-water": {
      route: "learn", title: "Predict net water movement", intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea</p>${teaching}<p><strong>Worked example:</strong> A sucrose solution at −300 kPa surrounds potato tissue at −600 kPa. The solution has the higher water potential, so there is net movement of water into the tissue across the partially permeable cell membranes.</p></div><figure class="osm-figure"><div class="osm-diagram"><p><strong>Surrounding sucrose solution</strong><br>−300 kPa</p><div class="osm-diagram-path"><span aria-hidden="true">↓</span><span>Net water movement<br>into tissue</span></div><div class="osm-tissue"><strong>Potato tissue</strong><br>−600 kPa</div></div><figcaption>The arrow shows net movement of water into the tissue, across partially permeable cell membranes. Values are illustrative.</figcaption></figure></div>`,
      prompt: "Now a solution at −900 kPa surrounds potato tissue at −600 kPa. What is the initial net direction of water movement?",
      kind: "choice", choices: [["out", "Out of the tissue into the solution"], ["in", "Into the tissue from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Compare the tissue and sucrose solution water potentials, including their signs.", "Which value is more negative? Trace net water movement from higher to lower water potential."],
      correct: "Correct. The tissue has the higher water potential, so water moves net out through the partially permeable cell membranes into the solution.", retry: "Compare the water potentials again, then trace net movement from higher to lower.", model: "Water moves net out of the tissue: −600 kPa is higher than −900 kPa, and water crosses the partially permeable cell membranes.", next: "learn-results"
    },
    "learn-results": {
      route: "learn", title: "Explain a change in mass", intro: `<p>Comparable potato cylinders are weighed, placed in sucrose solutions for the same time, gently blotted and weighed again. A cylinder loses mass.</p><p><strong>Worked example: percentage change.</strong> An illustrative cylinder starts at 2.00 g and finishes at 2.10 g. Calculate (final mass − initial mass) ÷ initial mass × 100: (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%. The positive sign shows a gain in mass.</p>`,
      prompt: "For the cylinder that loses mass, explain what the change suggests about the initial water potentials and movement of water. Write your explanation, then compare it with the criteria.", kind: "written", hints: ["What does the loss of mass suggest about net water movement between the tissue and sucrose solution?", "Compare tissue and solution water potentials, then name the partially permeable membranes."],
      model: "The tissue initially had a higher water potential than the surrounding solution. Water moved net out of the potato cells through partially permeable cell membranes by osmosis, so the cylinder lost mass.", criteria: "Compare the initial water potentials; state the direction of net water movement through partially permeable membranes; connect this to the fall in mass.", next: "learn-method"
    },
    "learn-method": {
      route: "learn", title: "Prepare a fair comparison", intro: `${methodTeaching}<p><strong>Worked dilution:</strong> To make 20 cm³ of 0.20 mol dm⁻³ solution from a 0.50 mol dm⁻³ stock, mix 8 cm³ of stock with 12 cm³ of water. The final volume is 20 cm³: 0.50 × 8 ÷ 20 = 0.20 mol dm⁻³.</p>`,
      prompt: "Why is each cylinder gently blotted before its final weighing?", kind: "choice",
      choices: [["surface", "To remove surface solution that would otherwise add to the measured mass"], ["inside", "To remove all the water from inside the cells"], ["equal", "To make every cylinder's initial mass equal"]], answer: "surface",
      hints: ["What might the balance measure as well as the tissue if liquid remains on the outside?"],
      correct: "Correct. Surface solution would add to the final reading, so the difference would not describe tissue mass change alone.",
      retry: "Think about liquid on the outside of the cylinder and what the balance measures. Try again.",
      model: "Blotting removes surface solution that would add to the final mass; it does not remove all water from the cells.", next: "learn-graph"
    },
    "learn-graph": {
      route: "learn", title: "Interpret a mass-change graph", intro: `<p>The graph and table show simulated means from separate cylinders. Look for the point where the mean percentage mass change is zero. The line joins neighbouring points; for this estimate, assume it is straight between them.</p>${learningGraph}`,
      prompt: "Estimate the sucrose concentration at zero mean mass change. Enter a number in mol dm⁻³.", kind: "number", answer: 0.275, tolerance: 0.012,
      hints: ["What fraction of the change between the neighbouring readings reaches zero, and how does that fraction apply to the concentration interval?"],
      correct: "Correct. Zero is three-quarters of the way from +3% to −1%, giving about 0.275 mol dm⁻³ (approximately 0.28). This is a concentration, not a water potential in kPa.",
      retry: "The zero is between the +3% and −1% points. Estimate its position between those concentrations.",
      model: "Zero is three-quarters of the way from 0.20 to 0.30 mol dm⁻³, so the estimate is 0.275 mol dm⁻³. A calibration is needed to express water potential in kPa.", next: "learn-transfer"
    },
    "learn-transfer": {
      route: "learn", title: "Apply the evidence to a different tissue", intro: `<p>A different plant tissue is tested in sucrose solutions for the same time. Its simulated mean mass change is +1% at 0.20 mol dm⁻³ and −3% at 0.30 mol dm⁻³. Assume the relationship is straight between these points and equilibrium was reached.</p><div class="osm-table-wrap" role="region" tabindex="0" aria-label="Osmosis data table"><table style="min-width:0;width:100%"><caption>Illustrative calibration for these sucrose solutions at the same temperature</caption><thead><tr><th scope="col">Sucrose / mol&nbsp;dm⁻³</th><th scope="col">Solution water potential / kPa</th></tr></thead><tbody><tr><td>0.20</td><td>−480</td></tr><tr><td>0.225</td><td>−540</td></tr><tr><td>0.30</td><td>−720</td></tr></tbody></table></div>`,
      prompt: "Estimate the tissue's water potential in kPa. Include − if the value is below zero or + if it is above zero.", kind: "number", signed: true, answer: -540, tolerance: 10,
      hints: ["First estimate the concentration where the mean is zero; then look up that solution in the calibration."],
      correct: "Correct. Zero is one-quarter of the way from 0.20 to 0.30, at 0.225 mol dm⁻³. The calibration gives −540 kPa, an estimate of the tissue's water potential if equilibrium was reached.",
      retry: "Find the zero-change concentration first, then use that row of the calibration. Keep the negative sign.",
      model: "The zero-change concentration is 0.225 mol dm⁻³. Its solution water potential is −540 kPa, estimating the tissue's water potential under the stated assumptions.", next: "revise-mass"
    },
    "revise-mass": {
      route: "revise", title: "Calculate percentage change", intro: `<p>In simulated practical results, a potato cylinder starts at 2.50 g and ends at 2.60 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass to one decimal place. Include + for a gain in mass or − for a loss.", kind: "number", signed: true, unitLabel: "%", answer: 4, tolerance: 0.000001,
      hints: ["Find final mass minus initial mass. Which mass is the starting value, and how do you express the ratio as a percentage?", "Divide the change by the initial mass, then multiply by 100."], correct: "Correct. (2.60 − 2.50) ÷ 2.50 × 100 = +4.0%. The positive sign indicates a gain in mass.", retry: "Use the initial mass as the denominator and keep the sign. Try again.", model: "+4.0%: (2.60 − 2.50) ÷ 2.50 × 100. The cylinder gained mass.", next: "revise-apply"
    },
    "revise-apply": {
      route: "revise", title: "Apply the calculation again", intro: `<p>A second simulated potato cylinder starts at 2.40 g and ends at 2.26 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass to one decimal place. Include + for a gain in mass or − for a loss.", kind: "number", signed: true, unitLabel: "%", answer: -5.8, tolerance: 0.000001,
      hints: ["Find final mass minus initial mass and keep the sign. Which mass is the starting value for the percentage?", "Divide the signed change by the initial mass and multiply by 100."], correct: "Correct. (2.26 − 2.40) ÷ 2.40 × 100 ≈ −5.8%. The cylinder lost mass.", retry: "A fall in mass gives a negative change. Divide by the initial mass and try again.", model: "Approximately −5.8%: (2.26 − 2.40) ÷ 2.40 × 100. The cylinder lost mass.", next: "challenge-loss"
    },
    "challenge-loss": {
      route: "challenge", title: "Identify water loss", intro: `<p>Comparable potato cylinders were placed in different sucrose solutions and weighed before and after soaking. These simulated means come from separate cylinders at each concentration.</p>${table}`,
      prompt: "Which result indicates a net loss of water from the potato cylinders?", kind: "choice", choices: [["gain", "+4% at 0.20 mol dm⁻³"], ["loss", "−1% at 0.30 mol dm⁻³"], ["both", "Both results"]], answer: "loss",
      hints: ["Look at the sign of each percentage change.", "Which sign indicates the final mass is below the starting mass?"], correct: "Correct. A −1% mass change is a fall in mass, consistent with net water loss from the tissue.", retry: "Consider which result shows a decrease in mass. Try again.", model: "The −1% result indicates a fall in mass, consistent with net water loss from the tissue.", next: "challenge-interpret"
    },
    "challenge-interpret": {
      route: "challenge", title: "Estimate the matching concentration", intro: `<p>Comparable potato cylinders were placed in different sucrose concentrations and weighed before and after soaking. The table shows simulated means from separate cylinders at each concentration.</p>${table}`,
      prompt: "Estimate the sucrose concentration at which the mean percentage mass change is zero. Enter a number in mol dm⁻³.", kind: "number", answer: 0.28, tolerance: 0.015,
      hints: ["Estimate where zero falls: what fraction of the change between neighbouring readings reaches it, and how does that fraction apply to the concentration interval?", "Compare the change from +4 to zero with the total change from +4 to −1. Apply that proportion to the concentration interval."], correct: "Correct. Zero lies four-fifths of the way from +4 to −1, so the estimate is 0.28 mol dm⁻³. This is a concentration, not a numerical water potential.", retry: "Locate the sign change and interpolate between the two neighbouring values. Try again.", model: "Approximately 0.28 mol dm⁻³: zero is four-fifths of the way between 0.20 and 0.30 mol dm⁻³. This is a concentration, not a numerical water potential.", next: "challenge-explain"
    },
    "challenge-explain": {
      route: "challenge", title: "Interpret and evaluate", intro: `<p>A student estimates that zero mean mass change occurs at 0.28 mol dm⁻³ sucrose. The estimate comes from the simulated potato data in the preceding task.</p>${table}`,
      prompt: "Explain what this estimate suggests about the tissue’s water potential and evaluate one limitation of the method. Write your answer, then review it against the criteria.", kind: "written", hints: ["For the sucrose solution, what does zero net mass change suggest about net water movement?", "Consider equilibrium, variability or measurements. Concentration is not itself a water potential."],
      criteria: "Explain the zero net movement and approximate equality of water potentials at equilibrium; distinguish concentration from water potential; identify and explain a relevant limitation.", model: "If equilibrium is reached, zero net mass change suggests the sucrose solution and potato tissue have approximately equal water potentials. The estimate 0.28 mol dm⁻³ is a concentration, not a water potential in kPa; a calibration would be needed to find that value. Incomplete equilibrium or variation between cylinders could affect the estimate. Repeats and a controlled soaking time could help assess variation or improve the comparison.", next: null
    }
  };
  const previousTask = { "learn-results": "learn-water", "learn-method": "learn-results", "learn-graph": "learn-method", "learn-transfer": "learn-graph", "revise-apply": "revise-mass", "challenge-interpret": "challenge-loss", "challenge-explain": "challenge-interpret" };
  const hintTerms = { "learn-water": ["sucrose", "sucrose"], "learn-results": ["sucrose", "sucrose"], "challenge-interpret": ["estimate", "Estimate"], "challenge-explain": ["sucrose", "sucrose"] };
  // Definitions that supply the task's reasoning are held until the learner
  // checks successfully, reviews their answer or opens the full Help.
  const wordHelpTargets = {
    "learn-water": ["osmosis", "water-potential"],
    "learn-results": ["osmosis", "water-potential"],
    "challenge-explain": ["osmosis", "water-potential"]
  };
  const routeInfo = {
    learn: { title: "Learn", description: "Build understanding of osmosis and the practical.", first: "learn-water" },
    revise: { title: "Revise", description: "Retrieve and apply the mass-change calculation.", first: "revise-mass" },
    challenge: { title: "Challenge", description: "Interpret practical data and evaluate the evidence.", first: "challenge-loss" }
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId: "practical-3", pageHeadingId: "osmosis-page-heading", topicHref: "#topic-a2",
    storagePrefix: "narajos.osmosis-rp3.pilot.v1.",
    tasks, previousTask, hintTerms, wordHelpTargets, routeInfo, teaching,
    modeMatches: { "learn-graph": { challenge: "challenge-interpret" }, "challenge-interpret": { learn: "learn-graph" } },
    incidentalTerms: ["sucrose", "solute", "estimate", "osmosis", "water-potential"],
    targetedTeaching: (route, id) => id === "learn-method" ? methodTeaching : id === "learn-graph" || id === "learn-transfer" ? graphTeaching + teaching : route === "revise" ? `<p>Percentage mass change = (final mass − initial mass) ÷ initial mass × 100. A gain gives a positive result and a loss gives a negative result.</p><p>For example, an illustrative change from 2.00 g to 2.10 g is (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%.</p>${teaching}` : teaching,
    targetedTeachingTitle: (route, id) => id === "learn-method" ? "Revisit the practical method" : id === "learn-graph" || id === "learn-transfer" ? "Revisit zero change and calibration" : route === "revise" ? "Revisit percentage change and water potential" : "Revisit water potential",
    reteachTarget: (id, route) => id === "learn-transfer" ? "learn-graph" : route === "revise" || id === "learn-method" || id === "learn-graph" || id === "challenge-interpret" || id === "challenge-explain" ? "learn-results" : "learn-water",
    acceptsPercent: (id, route) => route === "revise",
    invalidNumberMessage: (id, route) => id === "learn-transfer" ? "Enter the water potential as a number in kPa. Include − for a value below zero or + for a value above zero; do not include a unit or % sign." : route === "revise" ? "Enter the percentage change as a number. Include + for a gain or − for a loss; the % sign is optional." : "Enter a number in mol dm⁻³ without a % sign or other unit.",
    extraIntro: (id, returnTask) => id === "learn-results" && (returnTask === "challenge-interpret" || returnTask === "challenge-explain") ? `<p><strong>Worked example: estimate a zero-change concentration.</strong> In a different illustrative dataset, +6% at 0.10 mol dm⁻³ and −2% at 0.20 mol dm⁻³ bracket zero. Assuming a straight line between these points, zero is three-quarters of the way from +6 to −2: 0.10 + (3/4 × 0.10) = 0.175 mol dm⁻³. This is a concentration, not a numerical water potential. If equilibrium was reached, the water potential of the solution at this concentration estimates the tissue’s water potential.</p>` : ""
  });
  window.OsmosisPilot = pilot;
})();
