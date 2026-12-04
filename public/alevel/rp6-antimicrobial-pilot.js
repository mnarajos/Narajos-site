(function () {
  "use strict";

  const teaching = `<p>A clear zone is an area without <strong>visible growth</strong> under the test conditions. The appearance alone does not show whether microorganisms were killed. The size also depends on the amount applied and how the substance diffuses through the agar.</p><p>A solvent-only disc helps check whether the disc and solvent produce a visible zone in that test. It does not by itself exclude every other explanation.</p><p>For a circular total zone of diameter 14 mm and a disc of diameter 4 mm, the area of clear agar around the disc is π × 7² − π × 2² = 45π ≈ 141 mm². The total diameter crosses the centre and includes the disc.</p>`;
  const plate = `<figure class="osm-figure"><img src="/assets/required-practicals/rp6-evidence-plate.svg" width="480" height="330" alt="Schematic plate: discs A, B and C have dashed circular boundaries around them. There is no outer dashed boundary around the solvent-only disc. The table gives the diameters."><figcaption>Illustrative schematic: the dashed line marks each clear-zone edge. Use the table for measurements.</figcaption></figure>`;
  const table = `<div class="osm-table-wrap" role="region" tabindex="0" aria-label="Simulated total zone diameter data"><table style="min-width:0;width:100%"><caption>Simulated results; each disc is 6 mm across</caption><thead><tr><th scope="col">Disc</th><th scope="col">Total diameter / mm</th></tr></thead><tbody><tr><th scope="row">A</th><td>20</td></tr><tr><th scope="row">B</th><td>16</td></tr><tr><th scope="row">C</th><td>10</td></tr><tr><th scope="row">Solvent only</th><td>6</td></tr></tbody></table></div>`;
  const context = `<p>These simulated results compare three antimicrobials A, B and C applied to equal discs with the same mass concentration and solution volume. A separate disc has the same volume of solvent but no antimicrobial. All are tested on the same organism. The diameters include each disc.</p>${plate}${table}`;
  const tasks = {
    "challenge-control": {
      route: "challenge", title: "Interpret the control", intro: context,
      prompt: "What does the solvent-only result contribute to this comparison?", kind: "choice",
      choices: [["control", "It shows no visible inhibition beyond the disc for this control under these conditions"], ["all", "It proves that no other factor affected any of the zones"], ["killed", "It proves that every microorganism under disc A was killed"]], answer: "control",
      hints: ["Compare the total control diameter with the diameter of the disc itself; consider only what can be seen."],
      correct: "The control has the same 6 mm diameter as its disc, so no clear region extends beyond it. This helps assess the disc and solvent in this test; it cannot rule out every other difference.",
      retry: "Compare 6 mm with the disc diameter. A clear zone shows no visible growth, not whether cells were killed.",
      model: "The solvent-only control has no visible clear zone beyond the 6 mm disc under these conditions. It helps assess the disc and solvent, but does not eliminate every other possible influence.", next: "challenge-area"
    },
    "challenge-area": {
      route: "challenge", title: "Calculate the clear agar area",
      intro: `<p>In a different simulated test, a circular total zone is 18 mm across, including a 6 mm disc. Calculate only the area of clear agar around the disc. Use π = 3.142.</p>`,
      prompt: "What is the clear agar area in mm²? Give your answer to 3 significant figures.", kind: "number", unitLabel: "mm²", answer: 226, tolerance: 0.000001,
      hints: ["Find the two radii first. Subtract the area of the disc from the area of the total zone."],
      correct: "The zone radius is 9 mm and the disc radius is 3 mm. Clear agar area = 3.142 × (9² − 3²) = 226 mm² to 3 significant figures.",
      retry: "Use each diameter to find its radius, then subtract the disc area from the total circular area. Round to 3 significant figures.",
      model: "The radii are 9 mm and 3 mm. The clear agar area is 3.142 × (9² − 3²) = 226.224 mm², or 226 mm² to 3 significant figures. Subtract areas, not diameters.", next: "challenge-compare"
    },
    "challenge-compare": {
      route: "challenge", title: "Evaluate an inference", intro: `${context}<p>A student says, “A will be the most effective treatment for this organism in a patient.”</p>`,
      prompt: "Evaluate the claim using the evidence and its limitations. Write your answer, then review it.", kind: "written",
      hints: ["State what is larger on this plate, then distinguish that observation from how a treatment might work in a patient."],
      criteria: "Compare the total zone diameters accurately; explain that the plate measures absence of visible growth under these conditions, not clinical effectiveness or necessarily killing; identify diffusion and at least one reason the result may not transfer to a patient.",
      model: "A has the largest total zone on this plate: 20 mm, compared with 16 mm for B and 10 mm for C. This supports greater inhibition of visible growth at this distance under the test conditions. Zone size also depends on diffusion through agar and the amount applied, and absence of visible growth does not establish that cells were killed. Conditions in a patient and drug safety or delivery may differ, so the plate alone does not establish which treatment will work best in a patient.", next: "challenge-design"
    },
    "challenge-design": {
      route: "challenge", title: "Compare and improve a repeat",
      intro: `<p>In another simulated run, the same mass concentrations and disc sizes are used, but the volume of <em>each</em> solution added to its disc is doubled. The solvent-only disc also receives double the volume. The total zone diameters rise from 20, 16 and 10 mm to 24, 20 and 14 mm for A, B and C respectively.</p>`,
      prompt: "A student says the volume cannot affect the result because the concentrations are unchanged. Evaluate this statement and propose a more reliable comparison.", kind: "written",
      hints: ["Concentration and the total amount placed on a disc are different. Consider what repeated observations can and cannot show."],
      criteria: "Explain that a larger volume at the same concentration adds more antimicrobial; describe the larger measured zones without claiming that a single run proves the cause; propose matched volumes and conditions, solvent controls, and independently prepared repeats with variation reported.",
      model: "At the same concentration, doubling the volume doubles the amount applied. All three measured zones are larger in the second run, consistent with volume affecting the result, but one run at each volume does not establish the cause or reveal the spread of results. Use matched disc sizes, solution volumes, concentrations, organism and incubation conditions, with an appropriate solvent-only control at each volume. Repeat with independently prepared plates and report the variation as well as the mean.", next: null
    },
    "learn-reteach": {
      route: "learn", title: "Revisit inhibition zones", intro: teaching,
      prompt: "What does a clear zone directly show?", kind: "choice",
      choices: [["visible", "No visible microbial growth in that area under these conditions"], ["dead", "Every microorganism in the zone was killed"], ["patient", "The best treatment for any patient"]], answer: "visible",
      hints: ["Distinguish an observation on a plate from a claim about survival or treatment in a patient."],
      correct: "The zone shows no visible growth under the test conditions. It does not by itself establish killing or clinical effectiveness.",
      retry: "The plate shows the visible pattern of growth. It does not directly measure survival or response in a patient.",
      model: "A clear zone indicates no visible growth in that area under the stated test conditions. The observation alone does not establish whether all cells were killed or predict clinical effectiveness.", next: null
    }
  };

  window.RP6EvidencePilot = window.NarajosLearningPilot.create({
    practicalId: "practical-6", pageHeadingId: "rp6-page-heading", topicHref: "#topic-a4", showTopicLink: false, singleReteach: true,
    storagePrefix: "narajos.rp6-evidence.v1.", tasks,
    routeInfo: {
      learn: { title: "Learn", description: "Revisit the evidence and calculation.", first: "learn-reteach" },
      challenge: { title: "Challenge", description: "Use zone measurements to evaluate evidence.", first: "challenge-control" }
    },
    previousTask: { "challenge-area": "challenge-control", "challenge-compare": "challenge-area", "challenge-design": "challenge-compare" },
    teaching, targetedTeaching: () => teaching,
    reteachTarget: () => "learn-reteach",
    invalidNumberMessage: () => "Enter the area as a number in mm², without the unit symbol."
  });
})();
