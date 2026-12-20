(function () {
  "use strict";

  // The shared pilot provides the controls, session restoration and support.
  // Existing Topic 5 diagrams remain the single maintained illustrations.
  const figures = window.ALevelEnergyNeuralFigures;
  const figure = (concept, group) => figures?.render("a5", concept, group) || "";
  const cycles = `<p>Saprobionts secrete enzymes that hydrolyse large organic molecules outside their cells. They absorb soluble products and, during metabolism, may release ammonium. In aerobic conditions, nitrifying bacteria oxidise ammonium to nitrite and then nitrate. Under low-oxygen conditions, denitrifying bacteria can convert nitrate to nitrogen gas. Nitrogen fixation brings nitrogen from the atmosphere into ammonium compounds.</p>`;
  const phosphorus = `<p>Weathering and decomposition can release phosphate into soil. Plants absorb phosphate and use it in molecules including DNA and ATP. In a mycorrhizal association, fungal hyphae extend through soil and can transfer phosphate and water to a plant; the plant supplies carbohydrates to the fungus. The benefit depends on the organisms and conditions.</p>`;
  const fertiliser = `<p>Harvesting can remove nutrients from a field. Fertilisers replace them, but rain can carry soluble ions through soil before the crop absorbs them. Release rate, crop uptake, soil conditions and application timing all affect the risk of loss.</p>`;
  const water = `<p>Soluble nitrate and phosphate can be carried from soil into water. Nutrient enrichment can increase algal growth, and an algal bloom can shade submerged plants. When plants and algae die, saprobionts decompose their material and respire aerobically, which can reduce dissolved oxygen. A measured association can have more than one explanation.</p>`;
  const tracer = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated labelled nitrogen results"><table><caption>Simulated results after two hours</caption><thead><tr><th scope="col">Soil condition</th><th scope="col">Added labelled nitrogen recovered in nitrate</th></tr></thead><tbody><tr><th scope="row">Aerated</th><td>24%</td></tr><tr><th scope="row">Low oxygen</th><td>8%</td></tr></tbody></table></div>`;
  const wetland = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated stream measurements"><table class="water-evidence"><caption>Simulated water measurements taken at the same time</caption><thead><tr><th scope="col">Measurement</th><th scope="col" aria-label="Site A, upstream">A</th><th scope="col" aria-label="Site B, downstream">B</th></tr></thead><tbody><tr><th scope="row">Nitrate / mg L⁻¹</th><td>1.2</td><td>3.4</td></tr><tr><th scope="row">Dissolved oxygen / mg L⁻¹</th><td>8.6</td><td>5.8</td></tr></tbody></table></div>`;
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
      model: "Nitrification may slow because its bacteria need oxygen. An existing nitrate pool need not immediately disappear.", next: "learn-transfer"
    },
    "learn-phosphate-flow": {
      route: "learn", concept: "phosphorus", title: "Follow phosphate through organisms",
      intro: `<p>Weathering can release phosphate from rock. Plants absorb phosphate and use it in molecules such as ATP and DNA; feeding transfers it to animals. Saprobionts can release phosphate from dead material and waste.</p>${figure("phosphorus", 0)}<p><strong>Worked example:</strong> If less phosphate is available to a plant, it may have less of a raw material needed to make new DNA. Growth depends on other conditions too, so a phosphate shortage is not the only possible explanation for slower growth.</p>`,
      prompt: "A plant absorbs less phosphate while other requirements are unchanged. Which process could be directly limited by this shortage?", kind: "choice",
      choices: [["dna", "Making new DNA containing phosphate"], ["fixation", "Fixing atmospheric nitrogen into ammonium"], ["gas", "Releasing gaseous phosphorus as the normal final step of the cycle"]], answer: "dna",
      hints: ["Which named molecule contains phosphate?"],
      correct: "DNA contains phosphate. A shortage can limit its synthesis, although growth can depend on several other factors.",
      retry: "Follow phosphate into a molecule used by the plant, rather than a separate nitrogen pathway.",
      model: "Making new DNA could be limited because DNA contains phosphate.", next: "learn-phosphorus"
    },
    "learn-phosphorus": {
      route: "learn", concept: "phosphorus", title: "Follow phosphate and the fungus",
      intro: `<p>Mycorrhizae are associations between some fungi and plant roots. Fungal hyphae extend into soil and can increase the uptake of water and phosphate; the plant supplies carbohydrates to the fungus.</p>${figure("phosphorus", 1)}<p><strong>Worked example:</strong> If hyphae reach phosphate beyond the roots, phosphate transferred to the plant can help it make ATP. In return, the fungus receives carbohydrate from the plant. The size of the benefit depends on the conditions.</p>`,
      prompt: "Explain how the fungus and the plant can each benefit when phosphate is scarce. Write an explanation, then review it.", kind: "written",
      hints: ["Follow phosphate in one direction and a product of photosynthesis in the other."],
      criteria: "Look for the hyphae extending the soil explored; phosphate uptake or transfer to the plant; and carbohydrate supplied from the plant to the fungus. The benefit depends on the association and conditions.",
      model: "Fungal hyphae can reach more soil and transfer phosphate to the plant, helping it obtain phosphate for molecules such as ATP. The plant supplies carbohydrate to the fungus. The size of the benefit depends on the conditions and organisms.", next: null
    },
    "learn-transfer": {
      route: "learn", concept: "nitrogen", title: "Apply pathways to changing soil",
      intro: `<p>In one field, soil is waterlogged and low in oxygen. It later drains and becomes more aerated. The field contains ammonium, nitrate and microorganisms. Neither uptake by organisms nor nitrate losses were measured.</p>`,
      prompt: "Suggest how greater aeration could affect nitrification and denitrification. Explain why the nitrate concentration cannot be predicted with certainty from this information alone.", kind: "written",
      hints: ["Compare each pathway's oxygen conditions, then consider what else can change the nitrate pool."],
      criteria: "Check for a plausible increase in aerobic nitrification and a possible reduction in denitrification under the changed conditions. Explain that nitrate concentration also depends on other inputs, uptake, losses and their relative rates.",
      model: "Greater aeration may increase nitrification if ammonium and active nitrifiers are available, while denitrification may decrease as low-oxygen conditions become less extensive. Nitrate concentration also depends on uptake and losses, such as leaching, so the net change cannot be determined from the oxygen change alone.", next: null
    },
    "learn-fertiliser": {
      route: "learn", concept: "fertil", title: "Replace nutrients after harvest",
      intro: `<p>Harvesting can remove mineral nutrients from farmland. Fertilisers can replace them, but some soluble nitrate and phosphate may be carried into water. Release rates vary: manure can contain both organic matter and soluble ions, and manufactured fertilisers do not all release ions at the same rate.</p>${window.ALevelFertiliserRelease?.render("a5", "fertil", 0) || ""}<p><strong>Worked example:</strong> A soluble nitrate solution applied just before heavy rain supplies nitrate that can be washed through the soil before plants absorb it. The risk depends on the material, soil, uptake and weather.</p>`,
      prompt: "A farmer wants to reduce the risk of losing soluble nitrate. Which action would most directly reduce the opportunity for rain to carry it away immediately after application?", kind: "choice",
      choices: [["timing", "Avoid applying it just before heavy rain"], ["extra", "Apply more immediately before heavy rain"], ["replace", "Assume all fertilisers release nutrients at exactly the same rate"]], answer: "timing",
      hints: ["Consider when the nitrate is available in the soil compared with the rainfall."],
      correct: "Avoiding application just before heavy rain can reduce the opportunity for nitrate to be washed away; uptake and soil conditions also matter.",
      retry: "Compare the timing of soluble nitrate application with the rain that could carry it through the soil.",
      model: "Avoid applying soluble nitrate immediately before heavy rain, while considering soil and crop conditions.", next: "learn-water"
    },
    "learn-water": {
      route: "learn", concept: "fertil", title: "From fertiliser to water quality",
      intro: `<p><strong>Worked reasoning:</strong> Extra nutrients can increase algal growth. An algal bloom may shade submerged plants, reducing their photosynthesis. When plants and algae die, saprobionts decompose their material and respire aerobically. This can lower dissolved oxygen, harming other aerobic organisms. This chain is a possible consequence, not proof that every nutrient input causes it.</p>`,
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
      model: "Low oxygen may restrict the nitrifying microorganisms, reducing conversion from ammonium through nitrite to nitrate. The fraction recovered after two hours is an end-point: labelled nitrogen may also enter other pools or leave the measured nitrate pool. The readings alone do not identify the precise rate or unique cause.", next: null
    },
    "challenge-fungi-predict": {
      route: "challenge", concept: "phosphorus", title: "Predict a phosphate transfer",
      intro: `<p>Roots and labelled phosphate are separated by a barrier. One barrier permits fungal hyphae to cross; a comparison barrier excludes them. Both permit dissolved phosphate and comparable water flow. Suppose hyphae transfer phosphate to the plant from beyond the barrier.</p>`,
      prompt: "If the transfer increases the amount obtained and other relevant conditions are the same, which outcome would support that prediction?", kind: "choice",
      choices: [["more", "More labelled phosphorus in plants when hyphae can cross"], ["less", "Less labelled phosphorus in plants when hyphae can cross"], ["oxygen", "An equal oxygen reading without measuring labelled phosphorus"]], answer: "more",
      hints: ["Follow the label from beyond the barrier into the plant."],
      correct: "More labelled phosphorus in plants when hyphae can cross would be consistent with transfer, though further controls and repeats are needed to test the explanation.",
      retry: "Compare the predicted labelled phosphorus in the plants when fungal access differs.",
      model: "More labelled phosphorus when hyphae can cross is consistent with the proposed transfer; it is not proof by itself.", next: "challenge-fungi"
    },
    "challenge-fungi": {
      route: "challenge", concept: "phosphorus", title: "Evaluate a phosphate pathway",
      intro: `<p>In a <strong>simulated</strong> investigation, roots remain on one side of a barrier and an equal amount of labelled phosphate is added on the other. Both barriers permit dissolved phosphate and comparable water flow; one permits fungal hyphae to cross and the other excludes them. Four pots are used per treatment.</p>${fungi}`,
      prompt: "Use the results to explain how hyphae could help the plant obtain phosphate. State one limitation of the evidence or one useful additional control.", kind: "written",
      hints: ["Compare the labelled phosphorus in the plants, then consider what the barrier comparison does not isolate."],
      criteria: "Compare 2.0 mg with 1.2 mg; explain access by hyphae and transfer of phosphate to the plant. Acknowledge that a mean of four pots without spread does not establish variability or significance, or suggest a suitable control or independent repeat.",
      model: "Plants with a barrier allowing hyphae contained 2.0 mg labelled phosphorus on average, compared with 1.2 mg when hyphae were excluded. Hyphae could reach the labelled soil and transfer phosphate towards the root. The means alone do not show variation or prove that hyphae are the sole cause; replicate the treatment independently and use an appropriate fungus-free comparison.", next: null
    },
    "challenge-water-predict": {
      route: "challenge", concept: "fertil", title: "Predict an oxygen change",
      intro: `<p>Imagine that decomposition of dead algae increases the rate of aerobic microbial respiration in a lake. Assume all other oxygen inputs and losses remain unchanged for the period considered.</p>`,
      prompt: "What would this change predict about dissolved oxygen, and why?", kind: "choice",
      choices: [["fall", "It may fall because aerobic respiration uses oxygen"], ["rise", "It must rise because respiration releases oxygen"], ["nitrate", "It must remain unchanged because nitrate is not oxygen"]], answer: "fall",
      hints: ["How would more aerobic respiration affect the balance of oxygen inputs and losses?"],
      correct: "Greater aerobic respiration uses oxygen; under the stated assumptions dissolved oxygen may fall.",
      retry: "Consider whether aerobic respiration uses or releases oxygen, and keep the stated assumptions in view.",
      model: "Dissolved oxygen may fall because aerobic respiration uses oxygen while the other inputs and losses are held unchanged.", next: "challenge-water"
    },
    "challenge-water": {
      route: "challenge", concept: "fertil", title: "Evaluate a water-quality claim",
      intro: `<p>A stream was sampled once upstream (site A) and once downstream (site B) of a farming area, at the same time. The following readings are <strong>simulated</strong>; no earlier readings or other sources were measured.</p>${wetland}`,
      prompt: "A student concludes that fertiliser caused oxygen depletion downstream. Use the measurements to evaluate the claim and suggest one way to investigate it further.", kind: "written",
      hints: ["Compare nitrate and oxygen between the same two sites. Then consider what the readings cannot identify."],
      criteria: "Compare both quantities with units: nitrate is 2.2 mg L⁻¹ higher and dissolved oxygen 2.8 mg L⁻¹ lower downstream. Describe a plausible nutrient-enrichment pathway, but do not infer the source, timing, cause or statistical significance from these measurements alone. Suggest a targeted comparison or repeated sampling.",
      model: "Nitrate is 2.2 mg L⁻¹ higher downstream and dissolved oxygen is 2.8 mg L⁻¹ lower. Nutrient enrichment could contribute to algal growth and later oxygen use during decomposition, but these single spatial measurements do not identify the nitrate source or establish that it caused the oxygen difference. Repeated matched sampling before and after rainfall, including other possible inputs, would improve the investigation.", next: null
    }
  };

  /* Fuller lesson-scoped Challenges (17 December 2026): each lesson starts with a choice question,
     mixes formats and ends with an evaluation. Existing tracer, fungal-barrier and stream tasks are kept. */
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const yieldTable = `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Simulated wheat yields"><table><caption>Simulated mean wheat yield from comparable plots</caption><thead><tr><th scope="col">Plots</th><th scope="col">Yield / tonnes per hectare</th></tr></thead><tbody><tr><th scope="row">No fertiliser</th><td>6.0</td></tr><tr><th scope="row">Nitrate fertiliser</th><td>8.4</td></tr></tbody></table></div>`;
  Object.assign(tasks, {
    "challenge-n-ammonium": {
      route: "challenge", concept: "nitrogen", title: "Breaking down dead leaves",
      intro: `<p>Fallen leaves contain nitrogen in proteins. Fungi and bacteria in the soil break the leaves down.</p>`,
      prompt: "What do these saprobionts release from the nitrogen in the proteins?", kind: "choice",
      choices: [["ammonium", "Ammonium ions (ammonification)"], ["nitrate", "Nitrate ions directly"], ["gas", "Nitrogen gas"], ["protein", "Whole proteins, which roots absorb"]], answer: "ammonium",
      hints: ["This is the first step in recycling nitrogen from dead organisms."],
      correct: "Saprobionts hydrolyse the proteins and release ammonium ions: ammonification.", retry: "Nitrate is made from ammonium by other bacteria, later.",
      model: "Ammonium ions: ammonification.", next: "challenge-n-nitrify"
    },
    "challenge-n-nitrify": {
      route: "challenge", concept: "nitrogen", title: "Ammonium to nitrate",
      intro: `<p>In well-aerated soil, ammonium ions are converted to nitrite ions and then to nitrate ions.</p>`,
      prompt: "Which process is this, and what does it need?", kind: "choice",
      choices: [["nitrification", "Nitrification, by nitrifying bacteria; it needs oxygen"], ["denitrification", "Denitrification, by denitrifying bacteria; it needs oxygen"], ["fixation", "Nitrogen fixation; it needs nitrogen gas"], ["nitrifyanaerobic", "Nitrification; it happens fastest without oxygen"]], answer: "nitrification",
      hints: ["The ammonium is oxidised."],
      correct: "Nitrifying bacteria oxidise ammonium to nitrite and then nitrate: nitrification, which needs oxygen.", retry: "Denitrification removes nitrate as nitrogen gas in low-oxygen soil.",
      model: "Nitrification by nitrifying bacteria; it needs oxygen.", next: "challenge-n-clover"
    },
    "challenge-n-clover": {
      route: "challenge", concept: "nitrogen", title: "Clover before wheat",
      intro: `<p>Farmers sometimes grow clover in a field and plough it into the soil before sowing wheat. Clover has swellings called nodules on its roots.</p>`,
      prompt: "Why does this increase the nitrogen available to the wheat?", kind: "choice",
      choices: [["fix", "Nitrogen-fixing bacteria in the nodules convert nitrogen gas into ammonium, which ends up in the soil"], ["absorb", "Clover absorbs nitrate from the air through its leaves"], ["denitrify", "Bacteria in the nodules convert nitrate into nitrogen gas"], ["photo", "Clover makes nitrogen during photosynthesis"]], answer: "fix",
      hints: ["What do bacteria in root nodules do with nitrogen gas?"],
      correct: "Nitrogen-fixing bacteria in the nodules convert nitrogen gas to ammonium; when the clover is ploughed in and decomposed, this nitrogen is released into the soil.", retry: "Converting nitrate to nitrogen gas would remove nitrogen from the soil.",
      model: "Nitrogen-fixing bacteria in the nodules convert nitrogen gas into ammonium.", next: "challenge-n-waterlog"
    },
    "challenge-n-waterlog": {
      route: "challenge", concept: "nitrogen", title: "A waterlogged field",
      intro: `<p>After weeks of heavy rain, a field becomes waterlogged and its soil has very little oxygen.</p>`,
      prompt: "Which change in soil nitrate is most likely, and why?", kind: "choice",
      choices: [["falls", "It falls, because denitrifying bacteria convert nitrate to nitrogen gas"], ["rises", "It rises, because nitrifying bacteria work faster without oxygen"], ["fixes", "It rises, because nitrogen fixation needs waterlogged soil"], ["same", "It stays the same, because bacteria do not affect nitrate"]], answer: "falls",
      hints: ["Which bacteria are favoured in anaerobic soil?"],
      correct: "In anaerobic soil, denitrifying bacteria convert nitrate to nitrogen gas, and nitrification (which needs oxygen) slows.", retry: "Nitrification needs oxygen.",
      model: "It falls: denitrifying bacteria convert nitrate to nitrogen gas.", next: "challenge-tracer"
    },
    "challenge-n-explain": {
      route: "challenge", concept: "nitrogen", title: "From leaf to nitrate",
      intro: `<p>Nitrogen in the proteins of fallen leaves can later be absorbed by roots as nitrate.</p>`,
      prompt: "Describe how the nitrogen in the leaf proteins becomes nitrate in the soil. (3 marks)", kind: "written",
      hints: ["Two groups of microorganisms are involved, and one step needs oxygen."],
      criteria: marks(["Saprobionts decompose the proteins / secrete enzymes and absorb the products.", "Ammonium ions are released (ammonification).", "Nitrifying bacteria oxidise ammonium to nitrite and then nitrate (nitrification), which needs oxygen."]),
      model: "Saprobionts secrete enzymes that hydrolyse the proteins, and release ammonium ions: ammonification. In aerated soil, nitrifying bacteria oxidise the ammonium to nitrite and then to nitrate.", next: "challenge-n-evaluate"
    },
    "challenge-n-evaluate": {
      route: "challenge", concept: "nitrogen", title: "Evaluate the explanation",
      intro: `${tracer}<p>A student says: “Less labelled nitrogen ended up in nitrate in low-oxygen soil only because denitrifying bacteria removed it as nitrogen gas.”</p>`,
      prompt: "Evaluate this explanation. (3 marks)", kind: "written",
      hints: ["Which other step needs oxygen? What was actually measured?"],
      criteria: marks(["For: denitrification is favoured in low-oxygen soil and converts nitrate to nitrogen gas.", "Against: nitrification needs oxygen, so less ammonium was converted to nitrate in the first place.", "Against: only nitrate was measured; nitrogen gas / other pools were not, so the cause cannot be separated.", "Limitation: simulated / one time point / no repeats given."]) + "<p>Any three, including at least one point for and one against.</p>",
      model: "Denitrification is favoured in low-oxygen soil, so some nitrate may have been lost as nitrogen gas. But nitrification also needs oxygen, so less ammonium would have become nitrate in the first place. Only nitrate was measured, not nitrogen gas, so “only” cannot be supported. The data are simulated from one time point.", next: null
    },
    "challenge-p-molecule": {
      route: "challenge", concept: "phosphorus", title: "Where phosphate is used",
      intro: `<p>Plants absorb phosphate ions from the soil.</p>`,
      prompt: "Which molecule does the plant NOT need phosphate to make?", kind: "choice",
      choices: [["cellulose", "Cellulose"], ["atp", "ATP"], ["phospholipid", "Phospholipids"], ["dna", "DNA"]], answer: "cellulose",
      hints: ["Which of these is made only of glucose?"],
      correct: "Cellulose is a polymer of β-glucose and contains no phosphorus. ATP, phospholipids and DNA all contain phosphate.", retry: "ATP, phospholipids and nucleic acids all contain phosphate groups.",
      model: "Cellulose.", next: "challenge-p-rock"
    },
    "challenge-p-rock": {
      route: "challenge", concept: "phosphorus", title: "Where phosphate comes from",
      intro: `<p>Unlike nitrogen, phosphorus has no common gas in the atmosphere.</p>`,
      prompt: "What is the main original source of phosphate ions in soil?", kind: "choice",
      choices: [["rock", "Weathering and erosion of rocks"], ["air", "Fixation of phosphorus gas by bacteria"], ["rain", "Lightning in the atmosphere"], ["photo", "Photosynthesis"]], answer: "rock",
      hints: ["Where is most phosphate stored on Earth?"],
      correct: "Phosphate ions are released from rocks by weathering and erosion; some phosphate forms sediments that become rock over long periods.", retry: "There is no phosphorus-fixing step from the air.",
      model: "Weathering and erosion of rocks.", next: "challenge-fungi-predict"
    },
    "challenge-p-percent": {
      route: "challenge", concept: "phosphorus", title: "How much more?",
      intro: fungi,
      prompt: "Calculate the percentage increase in labelled phosphorus when hyphae can pass. Give your answer to the nearest whole number.", unitLabel: "%", kind: "number", answer: 67, tolerance: 0.5,
      hints: ["(2.0 − 1.2) ÷ 1.2 × 100."],
      correct: "(2.0 − 1.2) ÷ 1.2 × 100 = 67%.", retry: "Divide the increase by the value without hyphae, then multiply by 100.",
      model: "67%.", next: "challenge-p-explain"
    },
    "challenge-p-explain": {
      route: "challenge", concept: "phosphorus", title: "Both partners benefit",
      intro: `<p>Mycorrhizae are associations between fungi and plant roots.</p>`,
      prompt: "Explain how both the plant and the fungus benefit. (3 marks)", kind: "written",
      hints: ["What do the hyphae add to the root system? What does the plant give the fungus?"],
      criteria: marks(["Fungal hyphae increase the surface area for absorption.", "So the plant takes up more water and inorganic ions such as phosphate.", "The fungus receives carbohydrates (e.g. sugars) from the plant."]),
      model: "The fungal hyphae spread through the soil and increase the surface area for absorption, so the plant takes up more water and phosphate. In return, the fungus receives carbohydrates from the plant.", next: "challenge-fungi"
    },
    "challenge-f-harvest": {
      route: "challenge", concept: "fertil", title: "Why add fertiliser?",
      intro: `<p>In a natural grassland, plants die and decompose where they grew. In a wheat field, the crop is harvested and taken away.</p>`,
      prompt: "Why can harvesting increase the need to replace nutrients in the wheat field?", kind: "choice",
      choices: [["removed", "Harvesting removes nitrogen and phosphorus in the crop, so they are not returned to the soil by decomposition"], ["faster", "Wheat photosynthesises faster than grass"], ["bacteria", "Wheat fields contain no saprobionts"], ["water", "Wheat needs more water than grass"]], answer: "removed",
      hints: ["What happens to the nutrients in each type of plant?"],
      correct: "Harvesting transfers the crop’s nitrogen- and phosphorus-containing compounds out of the field, so adding fertiliser can help replace them.", retry: "Think about where the nutrients in the plants end up.",
      model: "Harvesting removes nutrients in the crop, so they are not recycled into the soil.", next: "challenge-f-yield"
    },
    "challenge-f-yield": {
      route: "challenge", concept: "fertil", title: "Calculate the gain",
      intro: yieldTable,
      prompt: "Calculate the percentage increase in yield with nitrate fertiliser.", unitLabel: "%", kind: "number", answer: 40, tolerance: 0.05,
      hints: ["(8.4 − 6.0) ÷ 6.0 × 100."],
      correct: "(8.4 − 6.0) ÷ 6.0 × 100 = 40%.", retry: "Divide the increase by the yield without fertiliser, then multiply by 100.",
      model: "40%.", next: "challenge-f-leach"
    },
    "challenge-f-leach": {
      route: "challenge", concept: "fertil", title: "Manure or artificial fertiliser?",
      intro: `<p>Heavy rain is forecast the day after a farmer spreads fertiliser.</p>`,
      prompt: "Which fertiliser is less likely to lose most of its nitrogen by leaching straight away?", kind: "choice",
      choices: [["manure", "Manure, because much of its nitrogen is in organic compounds released slowly by decomposition"], ["artificial", "Soluble nitrate fertiliser, because it is absorbed immediately"], ["same", "Both lose the same amount, because rain affects all fertilisers equally"], ["neither", "Neither can be leached, because ions bind tightly to soil"]], answer: "manure",
      hints: ["Which form is soluble straight away?"],
      correct: "Soluble nitrate can be washed out before the crop absorbs it; much of the nitrogen in manure is released gradually as saprobionts decompose it.", retry: "Leaching removes soluble ions.",
      model: "Manure: its nitrogen is released slowly by decomposition.", next: "challenge-f-explain"
    },
    "challenge-f-explain": {
      route: "challenge", concept: "fertil", title: "Explain the fish deaths",
      intro: `<p>Nitrate leached from fields into a lake. Some weeks later, many fish died.</p>`,
      prompt: "Explain how the leached nitrate could lead to the fish deaths. (5 marks)", kind: "written",
      hints: ["Algae → light → plants → saprobionts → oxygen → fish."],
      criteria: marks(["Nitrate causes rapid growth of algae (an algal bloom).", "Algae block light, so plants below cannot photosynthesise and die.", "Saprobionts decompose the dead plants (and algae).", "Saprobionts use oxygen in aerobic respiration, so dissolved oxygen falls.", "Fish (and other aerobic organisms) die from lack of oxygen."]),
      model: "Nitrate causes rapid growth of algae, an algal bloom. The algae block light, so plants below cannot photosynthesise and die. Saprobionts decompose the dead plants and use oxygen in aerobic respiration, so the dissolved oxygen falls and fish die.", next: "challenge-water-predict"
    }
  });

  // Keep each subtopic's routes and next actions within the selected concept.
  // The separate assignment brings the three concepts together afterwards.
  const sequences = {
    nitrogen: { learn: ["learn-decomposition", "learn-oxygen", "learn-transfer"], challenge: ["challenge-n-ammonium", "challenge-n-nitrify", "challenge-n-clover", "challenge-n-waterlog", "challenge-tracer", "challenge-tracer-interpret", "challenge-n-explain", "challenge-n-evaluate"] },
    phosphorus: { learn: ["learn-phosphate-flow", "learn-phosphorus"], challenge: ["challenge-p-molecule", "challenge-p-rock", "challenge-fungi-predict", "challenge-p-percent", "challenge-p-explain", "challenge-fungi"] },
    fertil: { learn: ["learn-fertiliser", "learn-water"], challenge: ["challenge-f-harvest", "challenge-f-yield", "challenge-f-leach", "challenge-f-explain", "challenge-water-predict", "challenge-water"] }
  };
  const modeMatches = {
    "learn-decomposition": { challenge: "challenge-n-ammonium" }, "learn-oxygen": { challenge: "challenge-n-waterlog" },
    "learn-transfer": { challenge: "challenge-n-evaluate" },
    "challenge-n-ammonium": { learn: "learn-decomposition" }, "challenge-n-nitrify": { learn: "learn-decomposition" },
    "challenge-n-clover": { learn: "learn-decomposition" }, "challenge-n-waterlog": { learn: "learn-oxygen" },
    "challenge-tracer": { learn: "learn-oxygen" }, "challenge-tracer-interpret": { learn: "learn-oxygen" },
    "challenge-n-explain": { learn: "learn-decomposition" }, "challenge-n-evaluate": { learn: "learn-transfer" },
    "learn-phosphate-flow": { challenge: "challenge-p-molecule" }, "learn-phosphorus": { challenge: "challenge-fungi-predict" },
    "challenge-p-molecule": { learn: "learn-phosphate-flow" }, "challenge-p-rock": { learn: "learn-phosphate-flow" },
    "challenge-fungi-predict": { learn: "learn-phosphorus" }, "challenge-p-percent": { learn: "learn-phosphorus" },
    "challenge-p-explain": { learn: "learn-phosphorus" }, "challenge-fungi": { learn: "learn-phosphorus" },
    "learn-fertiliser": { challenge: "challenge-f-harvest" }, "learn-water": { challenge: "challenge-f-explain" },
    "challenge-f-harvest": { learn: "learn-fertiliser" }, "challenge-f-yield": { learn: "learn-fertiliser" },
    "challenge-f-leach": { learn: "learn-fertiliser" }, "challenge-f-explain": { learn: "learn-water" },
    "challenge-water-predict": { learn: "learn-water" }, "challenge-water": { learn: "learn-water" }
  };
  const pilots = {};
  for (const [concept, routes] of Object.entries(sequences)) {
    const scopedTasks = {}, previousTask = {};
    for (const ids of Object.values(routes)) ids.forEach((id, index) => {
      scopedTasks[id] = { ...tasks[id], next: ids[index + 1] || null };
      if (index) previousTask[id] = ids[index - 1];
    });
    const routeInfo = {
      learn: { title: "Learn", description: "Build and apply understanding.", first: routes.learn[0] },
      challenge: { title: "Challenge", description: "Apply this lesson to unfamiliar contexts and data.", first: routes.challenge[0] }
    };
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId: `nutrient-${concept}`, pageHeadingId: "nutrient-cycles-heading", topicHref: "#topic-a5",
      storagePrefix: "narajos.alevel.nutrient-cycles.v1.", tasks: scopedTasks, previousTask, routeInfo, modeMatches, singleReteach: true,
      targetedTeaching: (_route, id) => concept === "phosphorus" ? phosphorus : concept === "fertil" ? id === "learn-fertiliser" ? fertiliser : water : cycles,
      reteachTarget: () => concept === "phosphorus" ? "learn-phosphorus" : concept === "fertil" ? "learn-water" : "learn-decomposition",
      invalidNumberMessage: id => id === "challenge-tracer" ? "Enter the difference as a number in percentage points, without a % sign." : "Enter a number, without a % sign."
    });
  }

  window.ALevelNutrientCycles = {
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots, options.concept) ? options.concept : "nitrogen";
      const route = options.route === "challenge" ? "challenge" : "learn";
      const id = sequences[concept][route].includes(options.task) ? options.task : sequences[concept][route][0];
      const unmount = pilots[concept].mount(host, { ...options, route, task: id });
      // Revise remains the maintained Topic 5 bank, not a duplicate pilot task.
      const revise = document.createElement("a");
      revise.href = `#lesson-a5-${concept}`;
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
