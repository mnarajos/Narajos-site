(function () {
  "use strict";

  const teaching = `<p>Water moves by osmosis from a higher (less negative) water potential to a lower water potential through a partially permeable membrane. In plant tissue, water crosses cell membranes. Water moves in both directions; the net movement is towards the lower water potential.</p><p>Adding sucrose generally lowers a solution’s water potential. Sucrose concentration and water potential are different quantities. At zero net mass change, if equilibrium is reached, the solution and tissue have approximately equal water potentials. A calibration is needed to find a numerical water potential from the concentration.</p>`;
  const table = `<div class="osm-table-wrap"><table><caption>Simulated mean percentage mass change in potato cylinders</caption><thead><tr><th scope="col">Sucrose / mol dm⁻³</th><th scope="col">Mean mass change / %</th></tr></thead><tbody><tr><td>0.00</td><td>+13</td></tr><tr><td>0.10</td><td>+9</td></tr><tr><td>0.20</td><td>+4</td></tr><tr><td>0.30</td><td>−1</td></tr><tr><td>0.40</td><td>−6</td></tr><tr><td>0.50</td><td>−10</td></tr></tbody></table></div>`;
  const tasks = {
    "learn-water": {
      route: "learn", title: "Predict net water movement", intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea</p>${teaching}<p><strong>Worked example:</strong> A sucrose solution at −300 kPa surrounds potato tissue at −600 kPa. The solution has the higher water potential, so there is net movement of water into the tissue across the partially permeable cell membranes.</p></div><figure class="osm-figure"><div class="osm-diagram"><p><strong>Surrounding sucrose solution</strong><br>−300 kPa</p><div class="osm-diagram-path"><span aria-hidden="true">↓</span><span>Net water movement<br>into tissue</span></div><div class="osm-tissue"><strong>Potato tissue</strong><br>−600 kPa</div></div><figcaption>The arrow shows net movement of water into the tissue, across partially permeable cell membranes. Values are illustrative.</figcaption></figure></div>`,
      prompt: "Now a solution at −900 kPa surrounds potato tissue at −600 kPa. What is the initial net direction of water movement?",
      kind: "choice", choices: [["out", "Out of the tissue into the solution"], ["in", "Into the tissue from the solution"], ["none", "There is no net movement"]], answer: "out",
      hints: ["Compare the tissue and sucrose solution water potentials, including their signs.", "−600 kPa is higher than −900 kPa. Net water movement is towards the lower water potential."],
      correct: "Correct. The tissue has the higher water potential, so water moves net out through the partially permeable cell membranes into the solution.", retry: "Compare the water potentials again, then trace net movement from higher to lower.", model: "Water moves net out of the tissue: −600 kPa is higher than −900 kPa, and water crosses the partially permeable cell membranes.", next: "learn-results"
    },
    "learn-results": {
      route: "learn", title: "Explain a change in mass", intro: `<p>Comparable potato cylinders are weighed, placed in sucrose solutions for the same time, gently blotted and weighed again. A cylinder loses mass.</p><p><strong>Worked example: percentage change.</strong> An illustrative cylinder starts at 2.00 g and finishes at 2.10 g. Calculate (final mass − initial mass) ÷ initial mass × 100: (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%. The positive sign shows a gain in mass.</p>`,
      prompt: "For the cylinder that loses mass, explain what the change suggests about the initial water potentials and movement of water. Write your explanation, then compare it with the criteria.", kind: "written", hints: ["Consider whether the cylinder in the sucrose solution gained or lost mass.", "Compare tissue and solution water potentials, then name the partially permeable membranes."],
      model: "The tissue initially had a higher water potential than the surrounding solution. Water moved net out of the potato cells through partially permeable cell membranes by osmosis, so the cylinder lost mass.", criteria: "Compare the initial water potentials; state the direction of net water movement through partially permeable membranes; connect this to the fall in mass.", next: "revise-mass"
    },
    "revise-mass": {
      route: "revise", title: "Calculate percentage change", intro: `<p>In simulated practical results, a potato cylinder starts at 2.50 g and ends at 2.60 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass. Enter a signed number, to one decimal place; the unit is %.", kind: "number", answer: 4, tolerance: 0.000001,
      hints: ["Subtract the initial mass from the final mass.", "Divide the change by the initial mass, then multiply by 100."], correct: "Correct. (2.60 − 2.50) ÷ 2.50 × 100 = +4.0%. The positive sign indicates a gain in mass.", retry: "Use the initial mass as the denominator and keep the sign. Try again.", model: "+4.0%: (2.60 − 2.50) ÷ 2.50 × 100. The cylinder gained mass.", next: "revise-apply"
    },
    "revise-apply": {
      route: "revise", title: "Apply the calculation again", intro: `<p>A second simulated potato cylinder starts at 2.40 g and ends at 2.26 g after soaking and blotting.</p>`,
      prompt: "Calculate the percentage change in mass. Enter a signed number, to one decimal place; the unit is %.", kind: "number", answer: -5.8, tolerance: 0.000001,
      hints: ["Find the final mass minus the initial mass; keep the sign.", "Divide −0.14 g by 2.40 g and multiply by 100."], correct: "Correct. (2.26 − 2.40) ÷ 2.40 × 100 ≈ −5.8%. The cylinder lost mass.", retry: "A fall in mass gives a negative change. Divide by the initial mass and try again.", model: "Approximately −5.8%: (2.26 − 2.40) ÷ 2.40 × 100. The cylinder lost mass.", next: "challenge-loss"
    },
    "challenge-loss": {
      route: "challenge", title: "Identify water loss", intro: `<p>Comparable potato cylinders were placed in different sucrose solutions and weighed before and after soaking. These simulated means come from separate cylinders at each concentration.</p>${table}`,
      prompt: "Which result indicates a net loss of water from the potato cylinders?", kind: "choice", choices: [["gain", "+4% at 0.20 mol dm⁻³"], ["loss", "−1% at 0.30 mol dm⁻³"], ["both", "Both results"]], answer: "loss",
      hints: ["Look at the sign of each percentage change.", "A negative mass change indicates that the cylinders lost mass."], correct: "Correct. A −1% mass change is a fall in mass, consistent with net water loss from the tissue.", retry: "Consider which result shows a decrease in mass. Try again.", model: "The −1% result indicates a fall in mass, consistent with net water loss from the tissue.", next: "challenge-interpret"
    },
    "challenge-interpret": {
      route: "challenge", title: "Estimate the matching concentration", intro: `<p>Comparable potato cylinders were placed in different sucrose concentrations and weighed before and after soaking. The table shows simulated means from separate cylinders at each concentration.</p>${table}`,
      prompt: "Estimate the sucrose concentration at which the mean percentage mass change is zero. Enter a number in mol dm⁻³.", kind: "number", answer: 0.28, tolerance: 0.015,
      hints: ["Estimate the zero-change point between the neighbouring concentrations where the sign changes.", "From +4 to −1, zero is four-fifths of the way between 0.20 and 0.30 mol dm⁻³."], correct: "Correct. Zero lies four-fifths of the way from +4 to −1, so the estimate is 0.28 mol dm⁻³. This is a concentration, not a numerical water potential.", retry: "Locate the sign change and interpolate between the two neighbouring values. Try again.", model: "Approximately 0.28 mol dm⁻³: zero is four-fifths of the way between 0.20 and 0.30 mol dm⁻³. This is a concentration, not a numerical water potential.", next: "challenge-explain"
    },
    "challenge-explain": {
      route: "challenge", title: "Interpret and evaluate", intro: `<p>A student estimates that zero mean mass change occurs at 0.28 mol dm⁻³ sucrose. The estimate comes from the simulated potato data in the preceding task.</p>${table}`,
      prompt: "Explain what this estimate suggests about the tissue’s water potential and evaluate one limitation of the method. Write your answer, then review it against the criteria.", kind: "written", hints: ["For the sucrose solution, what does zero net mass change suggest about net water movement?", "Consider equilibrium, variability or measurements. Concentration is not itself a water potential."],
      criteria: "Explain the zero net movement and approximate equality of water potentials at equilibrium; distinguish concentration from water potential; identify and explain a relevant limitation.", model: "If equilibrium is reached, zero net mass change suggests the sucrose solution and potato tissue have approximately equal water potentials. The estimate 0.28 mol dm⁻³ is a concentration, not a water potential in kPa; a calibration would be needed to find that value. Incomplete equilibrium or variation between cylinders could affect the estimate. Repeats and a controlled soaking time could help assess variation or improve the comparison.", next: null
    }
  };
  const previousTask = { "learn-results": "learn-water", "revise-apply": "revise-mass", "challenge-interpret": "challenge-loss", "challenge-explain": "challenge-interpret" };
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
    incidentalTerms: ["sucrose", "solute", "estimate", "osmosis", "water-potential"],
    targetedTeaching: route => route === "revise" ? `<p>Percentage mass change = (final mass − initial mass) ÷ initial mass × 100. A gain gives a positive result and a loss gives a negative result.</p><p>For example, an illustrative change from 2.00 g to 2.10 g is (2.10 − 2.00) ÷ 2.00 × 100 = +5.0%.</p>${teaching}` : teaching,
    targetedTeachingTitle: route => route === "revise" ? "Revisit percentage change and water potential" : "Revisit water potential",
    reteachTarget: (id, route) => route === "revise" || id === "challenge-interpret" || id === "challenge-explain" ? "learn-results" : "learn-water",
    acceptsPercent: (id, route) => route === "revise",
    invalidNumberMessage: (id, route) => route === "revise" ? "Enter a number for the percentage change; the % sign is optional." : "Enter a number in mol dm⁻³ without a % sign or other unit.",
    extraIntro: (id, returnTask) => id === "learn-results" && (returnTask === "challenge-interpret" || returnTask === "challenge-explain") ? `<p><strong>Worked example: estimate a zero-change concentration.</strong> In a different illustrative dataset, +6% at 0.10 mol dm⁻³ and −2% at 0.20 mol dm⁻³ bracket zero. Assuming a straight line between these points, zero is three-quarters of the way from +6 to −2: 0.10 + (3/4 × 0.10) = 0.175 mol dm⁻³. This is a concentration, not a numerical water potential. If equilibrium was reached, the water potential of the solution at this concentration estimates the tissue’s water potential.</p>` : ""
  });
  window.OsmosisPilot = pilot;
})();
