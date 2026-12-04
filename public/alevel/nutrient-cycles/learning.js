(function () {
  "use strict";

  // The shared pilot provides the controls, session restoration and support.
  // Existing Topic 5 diagrams remain the single maintained illustrations.
  const figures = window.ALevelEnergyNeuralFigures;
  const figure = (concept, group) => figures?.render("a5", concept, group) || "";
  const cycles = `<p>Saprobionts secrete enzymes that hydrolyse large organic molecules outside their cells. They absorb soluble products and, during metabolism, may release ammonium. In aerobic conditions, nitrifying bacteria oxidise ammonium to nitrite and then nitrate. Under low-oxygen conditions, denitrifying bacteria can convert nitrate to nitrogen gas. Nitrogen fixation brings nitrogen from the atmosphere into ammonium compounds.</p>`;
  const phosphorus = `<p>Saprobionts can release phosphate from organic material. In a mycorrhizal association, fungal hyphae extend through soil and can transfer phosphate and water to a plant; the plant supplies carbohydrates to the fungus. The benefit depends on the organisms and conditions.</p>`;
  const water = `<p>Soluble nitrate and phosphate can be carried from soil into water. Nutrient enrichment can increase algal growth, and an algal bloom can shade submerged plants. When plants and algae die, saprobionts decompose their material and respire aerobically, which can reduce dissolved oxygen. A measured association can have more than one explanation.</p>`;
  const tracer = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated labelled nitrogen results"><table><caption>Simulated results after two hours</caption><thead><tr><th scope="col">Soil condition</th><th scope="col">Added labelled nitrogen recovered in nitrate</th></tr></thead><tbody><tr><th scope="row">Aerated</th><td>24%</td></tr><tr><th scope="row">Low oxygen</th><td>8%</td></tr></tbody></table></div>`;
  const wetland = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated stream measurements"><table><caption>Simulated water measurements taken at the same time</caption><thead><tr><th scope="col">Site</th><th scope="col">Nitrate / mg L⁻¹</th><th scope="col">Dissolved oxygen / mg L⁻¹</th></tr></thead><tbody><tr><th scope="row">Upstream</th><td>1.2</td><td>8.6</td></tr><tr><th scope="row">Downstream</th><td>3.4</td><td>5.8</td></tr></tbody></table></div>`;
  const fungi = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated phosphate results"><table><caption>Simulated mean labelled phosphorus in each plant after 24 hours</caption><thead><tr><th scope="col">Barrier</th><th scope="col">Labelled phosphorus / mg</th></tr></thead><tbody><tr><th scope="row">Hyphae excluded</th><td>1.2</td></tr><tr><th scope="row">Hyphae can pass</th><td>2.0</td></tr></tbody></table></div>`;

  const tasks = {
    "learn-decomposition": {
      route: "learn", concept: "nitrogen", title: "From dead material to ammonium",
      intro: `<p>Dead organisms and waste contain nitrogen in organic compounds. Saprobionts release extracellular enzymes that hydrolyse large molecules into small soluble products, which they absorb. Their metabolism can release nitrogen as ammonium ions: <strong>ammonification</strong>.</p>${figure("nitrogen", 0)}<p><strong>Worked example:</strong> A saprobiont secretes proteases onto a dead leaf. Proteins are hydrolysed into soluble amino acids; the saprobiont absorbs them and can release ammonium while using them. The enzyme acts outside the cell; ammonium release follows metabolism.</p>`,
      prompt: "A treatment reduces secretion of these extracellular enzymes but leaves the saprobionts alive. What is the most direct effect on leaf proteins?", kind: "choice",
      choices: [["breakdown", "Less protein is hydrolysed outside the cells"], ["inside", "The proteins are hydrolysed more slowly inside the saprobiont cells"], ["direct", "The proteins become ammonium without being hydrolysed"]], answer: "breakdown",
      hints: ["Where do the secreted enzymes act, and what do they do to proteins?"],
      correct: "Less protein is hydrolysed outside the cells. If fewer soluble products are available for microbial metabolism, ammonium release may also fall.",
      retry: "Follow the secreted enzymes to their immediate action on the large molecules. Where does the hydrolysis take place?",
      model: "The direct effect is less extracellular hydrolysis of protein, so fewer soluble products may be available for uptake.", next: "learn-oxygen"
    },
    "learn-oxygen": {
      route: "learn", concept: "nitrogen", title: "Compare nitrogen pathways",
      intro: `<p>Nitrifying bacteria oxidise ammonium to nitrite and then nitrate in aerobic conditions. Denitrifying bacteria can convert nitrate to nitrogen gas when oxygen is scarce. Nitrogen-fixing bacteria use nitrogen gas as a source of nitrogen; this is a separate pathway.</p>${figure("nitrogen", 1)}${figure("nitrogen", 2)}<p><strong>Worked reasoning:</strong> If oxygen restricts nitrifiers while ammonium remains available, nitrification may slow. That prediction concerns a process, not a guaranteed change in the amount of nitrate: nitrate can also enter or leave the soil in other ways.</p>`,
      prompt: "Nitrifying bacteria and ammonium are present, but oxygen becomes limiting. Which change is most directly expected?", kind: "choice",
      choices: [["slow", "Nitrification may slow"], ["fixed", "Nitrogen fixation must stop in every organism"], ["amount", "Nitrate concentration must become zero immediately"]], answer: "slow",
      hints: ["Identify the pathway whose oxidation of ammonium requires oxygen."],
      correct: "Nitrification requires oxygen, so its rate may fall when oxygen limits the bacteria. The nitrate concentration also depends on other inputs and losses.",
      retry: "Distinguish the oxygen-requiring conversion from the amount already present in the soil.",
      model: "Nitrification may slow because its bacteria need oxygen. An existing nitrate pool need not immediately disappear.", next: "learn-phosphorus"
    },
    "learn-phosphorus": {
      route: "learn", concept: "phosphorus", title: "Follow phosphate and the fungus",
      intro: `<p>Weathering can release phosphate from rock. Plants absorb phosphate and use it in molecules such as ATP and DNA; feeding transfers it to animals. Saprobionts can release phosphate from dead material and waste.</p>${figure("phosphorus", 0)}<p>Mycorrhizae are associations between some fungi and plant roots. Fungal hyphae extend into soil and can increase the uptake of water and phosphate; the plant supplies carbohydrates to the fungus.</p>${figure("phosphorus", 1)}`,
      prompt: "Explain how the fungus and the plant can each benefit when phosphate is scarce. Write an explanation, then review it.", kind: "written",
      hints: ["Follow phosphate in one direction and a product of photosynthesis in the other."],
      criteria: "Look for the hyphae extending the soil explored; phosphate uptake or transfer to the plant; and carbohydrate supplied from the plant to the fungus. The benefit depends on the association and conditions.",
      model: "Fungal hyphae can reach more soil and transfer phosphate to the plant, helping it obtain phosphate for molecules such as ATP. The plant supplies carbohydrate to the fungus. The size of the benefit depends on the conditions and organisms.", next: "learn-transfer"
    },
    "learn-transfer": {
      route: "learn", concept: "fertil", title: "Apply pathways to changing soil",
      intro: `<p>In one field, soil is waterlogged and low in oxygen. It later drains and becomes more aerated. The field contains ammonium, nitrate and microorganisms. Neither uptake by organisms nor nitrate losses were measured.</p>`,
      prompt: "Suggest how greater aeration could affect nitrification and denitrification. Explain why the nitrate concentration cannot be predicted with certainty from this information alone.", kind: "written",
      hints: ["Compare each pathway's oxygen conditions, then consider what else can change the nitrate pool."],
      criteria: "Check for a plausible increase in aerobic nitrification and a possible reduction in denitrification under the changed conditions. Explain that nitrate concentration also depends on other inputs, uptake, losses and their relative rates.",
      model: "Greater aeration may increase nitrification if ammonium and active nitrifiers are available, while denitrification may decrease as low-oxygen conditions become less extensive. Nitrate concentration also depends on uptake and losses, such as leaching, so the net change cannot be determined from the oxygen change alone.", next: "learn-water"
    },
    "learn-water": {
      route: "learn", concept: "fertil", title: "From fertiliser to water quality",
      intro: `<p>Harvesting can remove mineral nutrients from farmland. Fertilisers can replace them, but some soluble nitrate and phosphate may be carried into water. Release rates vary: manure can contain both organic matter and soluble ions, and manufactured fertilisers do not all release ions at the same rate.</p>${window.ALevelFertiliserRelease?.render("a5", "fertil", 0) || ""}<p><strong>Worked reasoning:</strong> Extra nutrients can increase algal growth. An algal bloom may shade submerged plants, reducing their photosynthesis. When plants and algae die, saprobionts decompose their material and respire aerobically. This can lower dissolved oxygen, harming other aerobic organisms. This chain is a possible consequence, not proof that every nutrient input causes it.</p>`,
      prompt: "After a bloom, oxygen in a lake falls as dead algae decompose. Explain a possible link between decomposition and the oxygen fall. Give one reason a single oxygen reading cannot establish the cause.", kind: "written",
      hints: ["What do decomposers use oxygen for? What else could affect dissolved oxygen?"],
      criteria: "Look for aerobic respiration by decomposers using oxygen during breakdown of the dead algae. Explain that one reading cannot show change over time or isolate other factors, such as temperature, mixing or other organisms' respiration.",
      model: "Saprobionts decomposing the algae respire aerobically and use dissolved oxygen. Their respiration could contribute to a fall in oxygen, but one reading does not show how oxygen changed or separate this contribution from temperature, water mixing or other organisms' respiration.", next: null
    },
    "challenge-tracer": {
      route: "challenge", concept: "nitrogen", title: "Compare labelled nitrogen",
      intro: `<p>Scientists give equal quantities of labelled ammonium nitrogen to comparable soil cores. A label can be followed when nitrogen moves into another compound. Conditions are the same except for oxygen supply. The values below are <strong>simulated</strong>.</p>${tracer}`,
      prompt: "Calculate the difference between the two percentages in percentage points. Enter the number without a % sign.", kind: "number", answer: 16, tolerance: 0.01, unitLabel: "percentage points",
      hints: ["Subtract the smaller percentage from the larger percentage."],
      correct: "24 − 8 = 16 percentage points. These are fractions recovered after two hours, not direct measurements of an instantaneous rate.",
      retry: "Subtract 8 from 24; percentage points are the difference between percentages.",
      model: "24% − 8% = 16 percentage points.", next: "challenge-tracer-interpret"
    },
    "challenge-tracer-interpret": {
      route: "challenge", concept: "nitrogen", title: "Interpret the tracer evidence",
      intro: `<p>The same simulated investigation tracked labelled nitrogen added as ammonium. The table shows the fraction recovered in nitrate after two hours; it does not show every nitrogen pool.</p>${tracer}`,
      prompt: "Suggest why less labelled nitrogen is recovered in nitrate under low oxygen. Explain one reason the two readings alone cannot establish the precise cause.", kind: "written",
      hints: ["Link oxygen to nitrification, then consider what a single end-point does and does not record."],
      criteria: "Look for the oxygen requirement of nitrification and a plausible reduction in conversion of ammonium towards nitrate. Also distinguish the end-point fraction recovered from an instantaneous rate and allow for other movements or losses of labelled nitrogen.",
      model: "Low oxygen may restrict the nitrifying microorganisms, reducing conversion from ammonium through nitrite to nitrate. The fraction recovered after two hours is an end-point: labelled nitrogen may also enter other pools or leave the measured nitrate pool. The readings alone do not identify the precise rate or unique cause.", next: "challenge-fungi"
    },
    "challenge-fungi": {
      route: "challenge", concept: "phosphorus", title: "Evaluate a phosphate pathway",
      intro: `<p>In a <strong>simulated</strong> investigation, roots remain on one side of a barrier and an equal amount of labelled phosphate is added on the other. Both barriers permit dissolved phosphate and comparable water flow; one permits fungal hyphae to cross and the other excludes them. Four pots are used per treatment.</p>${fungi}`,
      prompt: "Use the results to explain how hyphae could help the plant obtain phosphate. State one limitation of the evidence or one useful additional control.", kind: "written",
      hints: ["Compare the labelled phosphorus in the plants, then consider what the barrier comparison does not isolate."],
      criteria: "Compare 2.0 mg with 1.2 mg; explain access by hyphae and transfer of phosphate to the plant. Acknowledge that a mean of four pots without spread does not establish variability or significance, or suggest a suitable control or independent repeat.",
      model: "Plants with a barrier allowing hyphae contained 2.0 mg labelled phosphorus on average, compared with 1.2 mg when hyphae were excluded. Hyphae could reach the labelled soil and transfer phosphate towards the root. The means alone do not show variation or prove that hyphae are the sole cause; replicate the treatment independently and use an appropriate fungus-free comparison.", next: "challenge-water"
    },
    "challenge-water": {
      route: "challenge", concept: "fertil", title: "Evaluate a water-quality claim",
      intro: `<p>A stream was sampled once upstream and once downstream of a farming area, at the same time. The following readings are <strong>simulated</strong>; no earlier readings or other sources were measured.</p>${wetland}`,
      prompt: "A student concludes that fertiliser caused oxygen depletion downstream. Use the measurements to evaluate the claim and suggest one way to investigate it further.", kind: "written",
      hints: ["Compare nitrate and oxygen between the same two sites. Then consider what the readings cannot identify."],
      criteria: "Compare both quantities with units: nitrate is 2.2 mg L⁻¹ higher and dissolved oxygen 2.8 mg L⁻¹ lower downstream. Describe a plausible nutrient-enrichment pathway, but do not infer the source, timing, cause or statistical significance from these measurements alone. Suggest a targeted comparison or repeated sampling.",
      model: "Nitrate is 2.2 mg L⁻¹ higher downstream and dissolved oxygen is 2.8 mg L⁻¹ lower. Nutrient enrichment could contribute to algal growth and later oxygen use during decomposition, but these single spatial measurements do not identify the nitrate source or establish that it caused the oxygen difference. Repeated matched sampling before and after rainfall, including other possible inputs, would improve the investigation.", next: null
    }
  };

  const previousTask = {
    "learn-oxygen": "learn-decomposition", "learn-phosphorus": "learn-oxygen", "learn-transfer": "learn-phosphorus", "learn-water": "learn-transfer",
    "challenge-tracer-interpret": "challenge-tracer", "challenge-fungi": "challenge-tracer-interpret", "challenge-water": "challenge-fungi"
  };
  const routeInfo = {
    learn: { title: "Learn", description: "Build and apply nutrient-cycle reasoning.", first: "learn-decomposition" },
    challenge: { title: "Challenge", description: "Use unfamiliar evidence about soil, plants and water.", first: "challenge-tracer" }
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId: "nutrient-cycles", pageHeadingId: "nutrient-cycles-heading", topicHref: "#topic-a5",
    storagePrefix: "narajos.alevel.nutrient-cycles.v1.", tasks, previousTask, routeInfo,
    targetedTeaching: (_route, id) => tasks[id].concept === "phosphorus" ? phosphorus : tasks[id].concept === "fertil" ? water : cycles,
    reteachTarget: id => tasks[id].concept === "phosphorus" ? "learn-phosphorus" : tasks[id].concept === "fertil" ? "learn-water" : "learn-decomposition",
    invalidNumberMessage: () => "Enter the difference as a number in percentage points, without a % sign."
  });

  window.ALevelNutrientCycles = {
    mount(host, options = {}) {
      const route = Object.hasOwn(routeInfo, options.route) ? options.route : "learn";
      const id = tasks[options.task]?.route === route ? options.task : routeInfo[route].first;
      const unmount = pilot.mount(host, options);
      // Revise remains the maintained Topic 5 bank, not a duplicate pilot task.
      const revise = document.createElement("a");
      revise.href = `#lesson-a5-${tasks[id].concept}`;
      revise.textContent = "Revise";
      host.querySelector(".osm-routes a").after(revise);
      const practice = document.createElement("p");
      const link = document.createElement("a");
      link.href = "/alevel/independent-practice/nutrient-cycles/";
      link.textContent = "Independent Practice";
      practice.append(link);
      host.querySelector(".osm-heading").append(practice);
      return unmount;
    }
  };
})();
