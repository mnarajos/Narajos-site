(function () {
  "use strict";

  // Temperature in water is the existing site's colorimeter method. Ethanol
  // concentration is a separate investigation with its own matched blanks.
  const teaching = `<p>Beetroot betalain is stored in the vacuole. Pigment escaping an intact cell crosses the vacuolar membrane (tonoplast) and then the cell-surface membrane before entering the surrounding solution. The cell wall is outside the cell-surface membrane.</p><p>Rinse equal-sized pieces after cutting to remove pigment already released from damaged cells. Place them in equal volumes of distilled water for the same time at different water-bath temperatures. Remove the pieces, bring liquids to the same measurement temperature and use clean matched cuvettes. Zero the colorimeter with distilled water and measure absorbance at the same wavelength.</p><p>Under matched optical conditions, greater absorbance is evidence of greater pigment concentration, provided pigment stability is comparable and other absorbers do not interfere. With equal volumes this supports a comparison of pigment released; the reading alone cannot identify which membrane changed or failed first. High temperatures can disrupt membrane structure, increasing leakage.</p><p>For an ethanol concentration investigation, vary ethanol concentration instead and keep temperature and exposure time controlled. Use appropriate blanks matched to each solution and optical conditions; this is a different method from the water-bath comparison.</p>`;
  const tasks = {
    "revise-barriers": {
      route: "revise", title: "Trace the pigment", intro: `<p>In a temperature investigation, pigment leaves the vacuole of a beetroot cell and enters the surrounding water.</p>`,
      prompt: "Which membranes does pigment cross on its way out of an intact cell?", kind: "choice",
      choices: [["both", "The tonoplast, then the cell-surface membrane"], ["surface", "The cell-surface membrane only"], ["wall", "The cell wall only"]], answer: "both",
      hints: ["Start with the pigment in the vacuole and trace its path out of the cell."],
      correct: "The vacuole is surrounded by the tonoplast. Pigment leaving the cell also crosses its cell-surface membrane; the cell wall lies outside it.",
      retry: "Start at the vacuole, then consider the boundary of the whole cell. Try again.",
      model: "Pigment crosses the tonoplast and then the cell-surface membrane on its way from the vacuole into the surrounding solution.", next: "revise-method"
    },
    "revise-method": {
      route: "revise", title: "Compare temperature treatments", intro: `<p>Equal-sized beetroot discs are treated for 10 minutes in equal volumes of distilled water. These simulated results use the same wavelength and clean matched cuvettes. Assume comparable pigment stability and no interfering absorbers.</p><div class="osm-table-wrap" role="region" tabindex="0" aria-label="Temperature and disc preparation"><table><caption>Temperature and disc preparation</caption><thead><tr><th scope="col">Tube</th><th scope="col">Water bath / °C</th><th scope="col">Disc</th><th scope="col">Absorbance</th></tr></thead><tbody><tr><td>P</td><td>25</td><td>Rinsed</td><td>0.10</td></tr><tr><td>Q</td><td>55</td><td>Unrinsed</td><td>0.69</td></tr><tr><td>R</td><td>55</td><td>Rinsed</td><td>0.44</td></tr></tbody></table></div>`,
      prompt: "Which pair gives the fairest comparison of temperature?", kind: "choice",
      choices: [["pq", "P and Q"], ["pr", "P and R"], ["qr", "Q and R"]], answer: "pr",
      hints: ["The cuvettes are matched. What should change, and what else could affect the pigment readings?"],
      correct: "P and R differ in temperature but both discs were rinsed. Rinsing removes pigment already released by cutting, which could otherwise add to the reading.",
      retry: "Choose different temperatures while keeping rinsing the same. Pigment released by cutting can affect an unrinsed disc's result.",
      model: "P and R: both discs were rinsed and their temperatures differ. P and Q also differ in rinsing, while Q and R have the same temperature.", next: "revise-evidence"
    },
    "revise-evidence": {
      route: "revise", title: "Interpret the reading", intro: `<p>In the matched-volume comparison, the rinsed 55 °C disc gives an absorbance of 0.44 and the rinsed 25 °C disc gives 0.10. Assume appropriate blanks, matched optical conditions, comparable pigment stability and no interfering absorbers.</p>`,
      prompt: "What can these readings support?", kind: "choice",
      choices: [["release", "The reading supports greater pigment release at 55 °C; it does not identify which membrane changed first"], ["tonoplast", "Only the tonoplast became permeable at 55 °C"], ["surface", "The cell-surface membrane failed before the tonoplast"]], answer: "release",
      hints: ["Consider what the colorimeter measures in the surrounding solution and what it cannot observe inside cells."],
      correct: "Greater absorbance is evidence of more pigment in the water under these conditions. Equal volumes allow a comparison of pigment released, but the reading does not identify which membrane changed first.",
      retry: "Absorbance measures light absorbed by the solution, not individual membranes. Consider the matched volumes too.",
      model: "The reading supports greater pigment release into the equal volume of water at the warmer temperature under the stated assumptions. Absorbance cannot distinguish which membrane changed or failed first.", next: "revise-transfer"
    },
    "revise-transfer": {
      route: "revise", title: "Apply the method to ethanol", intro: `<p>A second investigation varies the concentration of ethanol in water around equal-sized rinsed beetroot discs. It is separate from the temperature investigation.</p>`,
      prompt: "Which design best isolates the effect of ethanol concentration?", kind: "choice",
      choices: [["matched", "Keep temperature and exposure time constant, use equal solution volumes and appropriate matched blanks"], ["both", "Increase temperature as ethanol concentration increases"], ["unrinsed", "Use unrinsed discs and vary exposure time with concentration"]], answer: "matched",
      hints: ["When comparing pigment release, change one named variable and consider exposure conditions and the solution used to zero the instrument."],
      correct: "Changing ethanol concentration while controlling temperature, time and volume makes a fairer comparison. Appropriate blanks matched to the solutions account for their optical contribution.",
      retry: "Do not change temperature or time along with ethanol concentration. Consider the blank as well as the treatment.",
      model: "Vary ethanol concentration in water while controlling temperature, exposure time, disc size and solution volume; use appropriate matched blanks. This is a separate investigation from varying temperature in water.", next: null
    },
    "learn-reteach": {
      route: "learn", title: "Revisit membrane permeability", intro: `<p class="osm-eyebrow">Reteach</p>${teaching}`,
      prompt: "A rinsed disc releases pigment into water. Which two membranes did pigment from its vacuoles cross to leave intact cells?", kind: "choice",
      choices: [["both", "Tonoplast and cell-surface membrane"], ["one", "Cell-surface membrane only"], ["wall", "Cell wall only"]], answer: "both",
      hints: ["Trace the pigment from the vacuole through the boundary of the cell."],
      correct: "Pigment crosses the tonoplast and the cell-surface membrane before entering the surrounding water.",
      retry: "The vacuole has its own membrane as well as the membrane around the cell.",
      model: "The tonoplast around the vacuole and the cell-surface membrane around the cell.", next: null
    }
  };
  // Hint links explain incidental vocabulary only. The definitions of the
  // assessed barriers, reading and blank remain unavailable before Help.
  const hintTerms = {
    "revise-barriers": ["pigment", "pigment"],
    "revise-method": ["cuvette", "cuvettes"],
    "revise-evidence": ["colorimeter", "colorimeter"],
    "revise-transfer": ["pigment", "pigment"]
  };
  const wordHelpTargets = {
    "revise-barriers": ["tonoplast"],
    "revise-evidence": ["absorbance"],
    "revise-transfer": ["colorimeter-blank"],
    "learn-reteach": ["tonoplast"]
  };
  const routeInfo = {
    learn: { title: "Reteach", description: "Revisit pigment leakage and fair comparisons.", first: "learn-reteach" },
    revise: { title: "Revise", description: "Retrieve and apply the beetroot permeability practical.", first: "revise-barriers" }
  };
  window.OcrBeetrootPracticalPilot = window.NarajosLearningPilot.create({
    practicalId: "ocr-beetroot-practical", pageHeadingId: "lesson-heading", topicHref: "/ocr-biology-a/module2/membranes/",
    storagePrefix: "narajos.ocr-a.biology.membrane.practical-pilot.v1.", tasks, routeInfo, teaching,
    preserveReturnWhenCurrent: true,
    hintTerms, wordHelpTargets, incidentalTerms: ["pigment", "cuvette", "colorimeter"],
    previousTask: { "revise-method": "revise-barriers", "revise-evidence": "revise-method", "revise-transfer": "revise-evidence" },
    reteachTarget: () => "learn-reteach",
    targetedTeaching: () => teaching
  });
})();
