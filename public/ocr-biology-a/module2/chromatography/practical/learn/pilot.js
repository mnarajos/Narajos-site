(function () {
  "use strict";

  // The existing simulation models paper chromatography. The original diagram
  // below is the site's silica-plate example; both have a moving solvent and a
  // stationary phase, but their reference values must not be treated as identical.
  const teaching = `<p>Chromatography separates substances in a mixture. In paper chromatography, the solvent moves through the paper and carries dissolved pigments. A pigment that dissolves more readily in the solvent and interacts less strongly with the paper generally moves further under the same conditions.</p><p>Put a small concentrated extract on a pencil origin line above the solvent level. If the sample starts in the solvent, it can wash off the paper. Remove the paper before the solvent reaches the top and promptly mark the solvent front. The online activity develops practical understanding; it does not demonstrate hands-on competence.</p>`;
  const measuring = `<p>Measure both distances from the origin line: to the centre of the pigment spot and to the solvent front. Rf = ⟦distance moved by the pigment|distance moved by the solvent front⟧. Use the same units for both distances; Rf is a ratio without units.</p><p>For example, a spot moved 20 mm and the solvent front moved 80 mm from the origin. Its Rf is ⟦20|80⟧ = 0.25. The ratio compares the spot's travel with that of the solvent.</p><p>Compare Rf values only under matched conditions, including the same stationary phase and solvent. A similar Rf and colour can support an identification but do not establish it alone.</p>`;
  const figure = `<figure class="osm-figure"><img src="/assets/required-practicals/rp7-tlc.svg" width="540" height="300" alt="A lidded chamber contains a silica-coated plate. The solvent level is below a pencil baseline with two sample spots; a faint wet line has started to rise from the solvent, and an arrow shows solvent rising up the plate."><figcaption>Site schematic of thin-layer chromatography on a silica-coated plate. The arrow shows the solvent rising. The linked simulation uses paper as its stationary phase.</figcaption></figure>`;
  const tasks = {
    "learn-setup": {
      route: "learn", title: "Set up the chromatogram",
      intro: `<div class="osm-explanation"><div><p class="osm-eyebrow">Key idea</p>${teaching}<p><strong>Worked example:</strong> A pencil origin is above the liquid solvent. As solvent rises through the stationary material, it carries dissolved pigments from that origin.</p></div>${figure}</div>`,
      prompt: "Where should the pencil origin line with its sample spots be when the chromatography run begins?", kind: "choice",
      choices: [["above", "Above the solvent level"], ["below", "Below the solvent level"], ["front", "At the solvent front after the run"]], answer: "above",
      hints: ["Consider what happens to the sample if its starting line is placed directly in the solvent."],
      correct: "Correct. The origin starts above the solvent level, so the sample does not wash directly into the liquid.",
      retry: "Consider whether the sample should start immersed in the liquid or on the stationary material above it. Try again.",
      model: "Above the solvent level. If the origin is submerged, the sample can wash off into the liquid instead of travelling from the origin.", next: "learn-rf"
    },
    "learn-rf": {
      route: "learn", title: "Measure pigment movement",
      intro: `<p class="osm-eyebrow">Key idea and worked example</p>${measuring}<p>A second illustrative spot moved 15 mm from the origin. Its solvent front moved 50 mm from the same origin.</p>`,
      prompt: "Calculate the Rf of the second spot. Enter the ratio as a decimal.", kind: "number", answer: 0.3, tolerance: 0.000001,
      hints: ["Use the distance from the origin to the spot centre as the numerator, and the distance to the solvent front as the denominator."],
      correct: "Correct. Both distances start at the origin: ⟦15|50⟧ = 0.30. Rf has no units.",
      retry: "Divide the spot distance by the solvent-front distance, both from the origin. Enter a decimal ratio.",
      model: "⟦15|50⟧ = 0.30. The spot travelled 0.30 of the distance travelled by the solvent front; the ratio has no units.", next: "learn-apply"
    },
    "learn-apply": {
      route: "learn", title: "Apply the comparison", intro: `<p>A student runs an unfamiliar leaf extract next to a known reference on the same paper, in the same solvent. A clearly separated yellow spot from the extract and a yellow spot from the reference each have centres 24 mm from the origin. The solvent front is 60 mm from the same origin. These measurements are illustrative.</p>`,
      prompt: "What can the student conclude from the two spots?", kind: "choice",
      choices: [["possible", "Their matching colour and Rf support a possible match, but do not prove identity"], ["certain", "The spots must be the same pigment because their Rf values match"], ["different", "The spots must be different pigments because they moved less than the solvent front"]], answer: "possible",
      hints: ["Calculate or compare each spot's Rf, then consider whether different substances can travel similarly."],
      correct: "Correct. Both spots have Rf = ⟦24|60⟧ = 0.40 and the same colour. That supports a possible match under these conditions, but different pigments can give similar results.",
      retry: "Compare the two distances relative to the same solvent front. A matching Rf supports a possibility; consider whether it proves identity.",
      model: "Both spots have Rf 0.40 and the same colour under matched conditions. They may contain the same pigment, but matching results alone do not prove identity.", next: "revise-rf"
    },
    "revise-rf": {
      route: "revise", title: "Calculate an Rf value",
      intro: `<p>In an illustrative paper chromatogram, a pigment spot moved 36 mm and the solvent front moved 60 mm. Both distances are measured from the origin.</p>`,
      prompt: "Calculate the pigment's Rf. Enter the ratio as a decimal.", kind: "number", answer: 0.6, tolerance: 0.000001,
      hints: ["Which distance is the pigment's, and which is the solvent front's? Use the pigment distance as the numerator."],
      correct: "Correct. Rf = ⟦36|60⟧ = 0.60. The two distances have the same units, so the ratio has none.",
      retry: "Divide the pigment distance by the solvent-front distance. Both are measured from the origin.",
      model: "Rf = ⟦36|60⟧ = 0.60. It is a ratio with no units.", next: "revise-apply"
    },
    "revise-apply": {
      route: "revise", title: "Apply the calculation again",
      intro: `<p>In another illustrative chromatogram, a spot centre is 28 mm from the origin and the solvent front is 70 mm from the origin.</p>`,
      prompt: "Calculate this spot's Rf. Enter the ratio as a decimal.", kind: "number", answer: 0.4, tolerance: 0.000001,
      hints: ["Divide the spot-centre distance by the solvent-front distance, both measured from the same origin."],
      correct: "Correct. Rf = ⟦28|70⟧ = 0.40. This ratio has no units.",
      retry: "Use the distance to the spot centre as the numerator and the solvent-front distance as the denominator.",
      model: "Rf = ⟦28|70⟧ = 0.40. The spot travelled 0.40 of the solvent-front distance.", next: "challenge-compare"
    },
    "challenge-compare": {
      teaching: "<ul><li>Relative movement compares a spot’s travel from the origin with the solvent front’s travel.</li><li>Consider the balance between movement with the solvent and interactions with the stationary phase.</li></ul>",
      route: "challenge", title: "Compare pigment movement",
      intro: `<p>Two spots from one unfamiliar leaf extract are separated on the same paper chromatogram. Their centres are 24 mm and 56 mm from the origin. The solvent front is 80 mm from the origin. Treat both spots as clearly resolved.</p>`,
      prompt: "Which spot's movement is most consistent with greater relative retention by the paper under these conditions?", kind: "choice",
      choices: [["near", "The spot 24 mm from the origin"], ["far", "The spot 56 mm from the origin"], ["equal", "The two spots showed equal relative retention"]], answer: "near",
      hints: ["Compare how far each spot travelled relative to the same solvent front."],
      correct: "Correct. The 24 mm spot has the lower Rf, 0.30 rather than 0.70, consistent with greater retention relative to its movement in the solvent under these conditions.",
      retry: "With the same solvent front, consider which spot travelled a smaller fraction of the front's distance. Try again.",
      model: "The 24 mm spot: its Rf is ⟦24|80⟧ = 0.30, compared with ⟦56|80⟧ = 0.70. Its lower relative travel is consistent with greater retention relative to movement in this solvent.", next: "challenge-evaluate"
    },
    "challenge-evaluate": {
      teaching: "<ul><li>Similar measurements can be consistent with more than one explanation.</li><li>Measurement uncertainty matters when comparing close results. Separate evidence for a possible match from proof of identity.</li></ul>",
      route: "challenge", title: "Evaluate pigment evidence",
      intro: `<p>A student runs extracts from two unfamiliar plants side by side on the same paper, in the same solvent. The solvent front is 80 mm from the origin. A clearly resolved green spot in plant A is 56 mm from the origin; a green spot in plant B is 54 mm from the origin. These are illustrative results.</p><p>The student concludes: “The green spots must contain the same pigment.”</p>`,
      prompt: "Evaluate this conclusion and suggest how to improve the evidence. Write your reasoning, then review it against the criteria.", kind: "written",
      hints: ["Compare the spots' movement relative to the same solvent front, then consider whether similar results identify a pigment uniquely."],
      criteria: "Recognise that the similar colour and Rf values are consistent with, but do not prove, a shared pigment; suggest matched known standards and/or further tests, and account for measurement uncertainty or variation.",
      model: "The spots have similar Rf values (⟦56|80⟧ = 0.70 and ⟦54|80⟧ ≈ 0.68) and the same observed colour. That is consistent with, but does not prove, the same pigment: different substances can give similar results and spot-centre measurements are approximate. Run known standards under the same conditions and repeat measurements; further evidence using another method can strengthen identification.", next: null
    }
  };
  const previousTask = { "learn-rf": "learn-setup", "learn-apply": "learn-rf", "revise-apply": "revise-rf", "challenge-evaluate": "challenge-compare" };
  const hintTerms = { "learn-setup": ["solvent", "solvent"], "learn-rf": ["solvent-front", "solvent front"] };
  const wordHelpTargets = {
    "learn-rf": ["rf-value"], "revise-rf": ["rf-value"], "revise-apply": ["rf-value"]
  };
  const routeInfo = {
    learn: { title: "Learn", description: "Understand chromatography and measure pigment movement.", first: "learn-setup" },
    revise: { title: "Revise", description: "Retrieve and apply the Rf calculation.", first: "revise-rf" },
    challenge: { title: "Challenge", description: "Interpret pigment movement and evaluate evidence.", first: "challenge-compare" }
  };
  window.OcrChromatographyPilot = window.NarajosLearningPilot.create({
    practicalId: "ocr-chromatography", pageHeadingId: "chromatography-page-heading", topicHref: "/ocr-biology-a/module2/chromatography/", storagePrefix: "narajos.ocr-a.biology.chromatography.pilot.v1.",
    tasks, previousTask, hintTerms, wordHelpTargets, routeInfo, teaching,
    modeMatches: { "learn-rf": { revise: "revise-rf" }, "revise-rf": { learn: "learn-rf" } },
    incidentalTerms: ["solvent", "solvent-front", "pigment", "chromatography"],
    extraIntro: (id, returnTask) => id === "learn-rf" && returnTask === "challenge-compare" ? `<p><strong>Comparing movement:</strong> Under matched conditions, a lower Rf means less travel relative to the solvent front. This is consistent with greater retention by the stationary phase relative to transport in the solvent. Rf alone does not distinguish the separate effects of retention and solubility.</p>` : "",
    targetedTeaching: (route) => route === "learn" ? teaching + measuring : measuring + teaching,
    targetedTeachingTitle: (route) => route === "learn" ? "Revisit chromatography and Rf" : "Revisit measuring Rf and chromatography",
    invalidNumberMessage: () => "Enter Rf as a decimal ratio, without a unit or % sign.",
    reteachTarget: (id, route) => route === "learn" && id === "learn-setup" ? "learn-setup" : "learn-rf"
  });
})();
