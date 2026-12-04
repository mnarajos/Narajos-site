(function () {
  "use strict";

  // The measurements below are invented for these questions, not published data.
  const respiratoryTeaching = `<p>Electron transfer releases energy used to pump protons across the inner mitochondrial membrane. Protons return down their electrochemical gradient through ATP synthase, driving ATP production. Oxygen is the final electron acceptor. A proton leak bypasses ATP synthase; blocking the enzyme and blocking electron transfer act at different steps.</p>`;
  const anaerobicTeaching = `<p>Glycolysis occurs in the cytoplasm and needs oxidised NAD. When oxygen is unavailable, converting pyruvate to lactate oxidises reduced NAD back to NAD, allowing glycolysis to continue. Glycolysis makes a net gain of ATP; the conversion to lactate does not itself make ATP.</p>`;
  const photoTeaching = `<p>The light-dependent reactions supply ATP and reduced NADP for the reduction of GP to triose phosphate. ATP also supports RuBP regeneration. Initially, after a change in light or carbon dioxide, consider both the formation and use of each intermediate; later changes may differ.</p><p>DCPIP reduction in an illuminated chloroplast extract is evidence about electron transfer, not a direct measurement of carbon fixation.</p>`;
  const energyFigure = (id, group) => window.ALevelEnergyMechanismFigures?.render("a5", id, group) || "";
  const teachingForPractice = {
    'ip-respirometer': `<p>Convert the marker distance to a volume using the stated calibration, then divide the volume by time. Removing carbon dioxide makes the gas-volume change an estimate of oxygen uptake if the apparatus is airtight and conditions are stable. A matched non-respiring control can show changes due to the apparatus or surroundings.</p>`,
    'ip-pigments': `<p>Rf is the spot-centre distance divided by the solvent-front distance, both measured from the same origin. Compare values obtained under the same conditions. Matching colour and Rf can support a possible identity but cannot establish it on their own.</p>`,
    'ip-compartments': `<p>In eukaryotic cells, glycolysis occurs in the cytoplasm and makes pyruvate. Pyruvate enters the mitochondrial matrix and is used in reactions that supply reduced coenzymes for electron transfer.</p>` + respiratoryTeaching,
    'ip-cycle': photoTeaching,
    'ip-compare': respiratoryTeaching + photoTeaching
  };
  const table = (caption, headings, rows) => `<div class="osm-table-wrap" role="region" tabindex="0" aria-label="${caption}"><table style="min-width:0;width:100%"><caption>${caption}</caption><thead><tr>${headings.map(x => `<th scope="col" style="padding:.5rem .35rem">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((x, i) => i ? `<td style="padding:.5rem .35rem">${x}</td>` : `<th scope="row" style="padding:.5rem .35rem">${x}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const respData = table("Simulated measurements relative to the untreated control (100)", ["Measurement", "A", "B", "C"], [["Oxygen uptake", "12", "22", "180"], ["Proton gradient", "8", "145", "10"], ["ATP synthesis", "5", "3", "4"]]);
  const photoData = table("Simulated amounts in arbitrary units", ["Substance", "Before", "After"], [["GP", "40", "72"], ["RuBP", "65", "28"], ["Triose phosphate", "32", "15"]]);
  const respiratoryTasks = {
    "resp-predict": {
      route: "challenge", title: "Follow a change in electron transfer",
      intro: `<p>Isolated mitochondria receive oxygen and respiratory substrates. A treatment strongly reduces electron transfer. The membrane remains intact.</p>`,
      prompt: "Which immediate explanation best links this treatment to ATP synthesis?", kind: "choice",
      choices: [["gradient", "Less proton pumping reduces the gradient and ATP production"], ["direct", "Protons cannot move through ATP synthase because the treatment directly blocks it"], ["stronger", "The gradient increases because fewer electrons leave the chain"]], answer: "gradient",
      hints: ["Separate the energy supply for proton pumping from the return path through ATP synthase."],
      correct: "Less electron transfer supplies less energy for pumping. A smaller proton gradient supports less proton flow through ATP synthase and less oxidative phosphorylation.",
      retry: "The treatment acts on electron transfer. Consider the consequence for pumping before deciding what happens at ATP synthase.",
      model: "Less electron transfer releases less energy for proton pumping. The gradient falls and less ATP is made by oxidative phosphorylation.", next: "resp-compare"
    },
    "resp-compare": {
      route: "challenge", title: "Distinguish three interventions",
      intro: `<p>Three different treatments are applied separately to comparable mitochondria with oxygen and substrates available. One inhibits electron transfer; one prevents protons passing through ATP synthase; one increases proton leakage through the inner membrane. Rates and gradients are simulated steady-state values.</p>${respData}`,
      prompt: "Match each treatment to A, B or C. Explain the pattern of oxygen uptake, gradient and ATP for each, and state one limitation of the evidence.", kind: "written",
      hints: ["For each treatment, distinguish pumping protons, returning through ATP synthase and bypassing the enzyme."],
      criteria: "Identify A as electron-transfer inhibition, B as ATP-synthase inhibition and C as a proton leak; link each to the three measurements; recognise that the values are consistent with the model but do not alone prove a unique molecular target.",
      model: "A is consistent with inhibited electron transfer: oxygen uptake and proton pumping fall, so the gradient and ATP synthesis fall. B fits blocked ATP synthase: the gradient builds when proton return through the enzyme is restricted; the steep gradient opposes further pumping, so electron transfer and oxygen uptake fall. C fits a leak: protons bypass the enzyme and the gradient falls, so ATP synthesis falls while electron transfer and oxygen uptake can increase when oxygen and substrates are available. The patterns support these explanations but do not by themselves identify the molecular targets.", next: "resp-transfer"
    },
    "resp-transfer": {
      route: "challenge", title: "When oxygen is unavailable",
      intro: `<p>Two comparable groups of animal cells have glucose but no oxygen. Their initial glycolysis rates and oxidised NAD concentrations are the same. A treatment prevents conversion of pyruvate to lactate without directly inhibiting glycolytic enzymes. After five minutes, the simulated measurements are expressed relative to each group's starting value of 100.</p>${table("Simulated measurements after five minutes", ["Measure", "Control", "Treated"], [["Glycolysis<br>rate", "80", "15"], ["Oxidised<br>NAD", "70", "12"]])}`,
      prompt: "Explain how the treatment could lead to both measurements. Why can the treated cells still make some ATP initially, and why does NAD concentration alone not establish the amount of ATP produced?", kind: "written",
      hints: ["What happens to reduced NAD when pyruvate is converted to lactate? Which pathway can make ATP without oxygen?"],
      criteria: "Connect reduced lactate formation to less regeneration of oxidised NAD and slower glycolysis; identify ATP from glycolysis while NAD remains available; distinguish an NAD concentration at one time from a rate of ATP production.",
      model: "Reducing pyruvate to lactate normally oxidises reduced NAD back to NAD. The treatment limits this regeneration, so less NAD is available for oxidation steps in glycolysis and its rate falls. Some glycolysis and ATP production can continue initially while NAD remains available. The amount of NAD measured at one time is not itself a rate of ATP synthesis; measuring ATP production or glycolysis over time would give further evidence.", next: null
    }
  };
  const photoTasks = {
    "photo-predict": {
      route: "challenge", title: "Follow the supply between reactions",
      intro: `<p>Light intensity is reduced sharply while carbon dioxide remains available. Consider the short interval immediately after the change.</p>`,
      prompt: "Which change most directly slows the conversion of GP to triose phosphate?", kind: "choice",
      choices: [["supply", "The supply of ATP and reduced NADP from the light-dependent reactions falls"], ["carbon", "Rubisco can no longer react with carbon dioxide because light is absent from the stroma"], ["oxygen", "Oxygen from photolysis is the carbon source for GP"]], answer: "supply",
      hints: ["Which products from the light-dependent reactions are needed for the reduction of GP?"],
      correct: "Less ATP and reduced NADP are supplied, so GP is reduced to triose phosphate more slowly. Carbon fixation can continue briefly while RuBP remains.",
      retry: "Identify the substances supplied by the light-dependent reactions and used to reduce GP.",
      model: "ATP and reduced NADP supply falls. GP reduction slows, even though some carbon fixation can continue briefly using existing RuBP.", next: "photo-data"
    },
    "photo-data": {
      route: "challenge", title: "Interpret a changing cycle",
      intro: `<p>Researchers change either light intensity or carbon dioxide availability in a photosynthesising sample. The table shows simulated amounts shortly before and immediately after the change.</p>${photoData}`,
      prompt: "Which change is more consistent with the results: reduced light or reduced carbon dioxide? Explain all three changes, and why the timing matters.", kind: "written",
      hints: ["Compare how formation and use of GP and RuBP initially change when ATP and reduced NADP supply falls."],
      criteria: "Choose reduced light as the more consistent change; link less ATP and reduced NADP to slower GP reduction and less triose phosphate, and slower RuBP regeneration while fixation briefly continues; qualify that the table describes an initial response.",
      model: "Reduced light is more consistent. Reduced supply of ATP and reduced NADP slows GP reduction, so GP accumulates and less triose phosphate forms. Less ATP and triose phosphate slow RuBP regeneration while existing RuBP can still be used in fixation, so RuBP falls. These are initial changes: as RuBP is depleted, fixation can slow and later measurements may differ. The pattern alone does not prove which treatment was used.", next: "photo-dcpip"
    },
    "photo-dcpip": {
      route: "challenge", title: "Evaluate evidence from chloroplasts",
      intro: `<p>In a simulated investigation, equivalent chloroplast extracts and DCPIP are exposed to bright or dim light for 50 seconds. Absorbance falls by 0.30 and 0.15 units respectively. Each has the same volume and starting conditions.</p>`,
      prompt: "Calculate each mean change in absorbance per second. Explain what the comparison suggests, why it does not directly measure carbon fixation, and one suitable control.", kind: "written",
      hints: ["Divide each change by the time. Consider which part of photosynthesis DCPIP can accept electrons from."],
      criteria: "Calculate decreases of 0.006 and 0.003 absorbance units per second; relate DCPIP reduction to electron transfer rather than direct carbon fixation; propose a dark control or an extract-free/non-functional extract control and explain its purpose.",
      model: "The mean decreases are 0.30 ÷ 50 = 0.006 and 0.15 ÷ 50 = 0.003 absorbance units per second. Under the stated conditions the larger bright-light decrease is consistent with faster reduction of DCPIP. DCPIP is an artificial electron acceptor, so this is not a direct measure of carbon dioxide fixation. A dark sample with the same extract and DCPIP helps check whether a decrease also occurs without illumination. Repeats and evidence that the readings remain in a suitable range would strengthen the comparison.", next: null
    }
  };
  const ipTasks = {
    "ip-membrane": {
      route: "practice", title: "Trace an energy transfer", intro: `<p>Draw a labelled section of an inner mitochondrial membrane. Include the matrix and intermembrane space, an electron transfer chain and ATP synthase. This is an original practice task.</p>`,
      prompt: "Add arrows to show proton pumping and proton movement through ATP synthase. Explain how the two movements are linked to ATP synthesis and distinguish the role of oxygen.", kind: "written",
      hints: ["Show separately how the gradient is established and how protons return down it."],
      criteria: "Label the two sides; show pumping from matrix to intermembrane space and return through ATP synthase; connect electron transfer to pumping and the gradient to ATP synthesis; identify oxygen as final electron acceptor.",
      model: "Energy from electron transfer drives protons from the matrix to the intermembrane space. Protons flow down their electrochemical gradient back into the matrix through ATP synthase, driving ATP production from ADP and phosphate. At the end of electron transfer, oxygen accepts electrons and combines with protons to form water. Oxygen is not the proton pump.", next: "ip-compartments"
    },
    "ip-compartments": {
      route: "practice", title: "Follow substrates between compartments",
      intro: `<p>Comparable preparations contain isolated mitochondria with cytoplasmic enzymes removed. Each has oxygen, ADP, phosphate and the necessary cofactors. Glucose, pyruvate or no substrate is added. The table shows simulated mean ATP synthesis rates in relative units; mitochondria may contain some endogenous substrate.</p>${table("Simulated mitochondrial ATP synthesis", ["Added substrate", "Mean rate"], [["None", "3"], ["Glucose", "4"], ["Pyruvate", "68"]])}`,
      prompt: "Calculate the increase above the no-substrate rate for glucose and for pyruvate. Explain the difference and why the results do not show that intact cells cannot use glucose in respiration. Suggest a further comparison.", kind: "written",
      hints: ["First subtract the no-substrate result. Where does glycolysis normally occur and what does it produce?"],
      criteria: "Calculate increases of 1 and 65 relative units; explain that cytoplasmic glycolytic enzymes are absent from these preparations while pyruvate can enter mitochondrial reactions; explain that intact cells can convert glucose to pyruvate in the cytoplasm; propose a controlled further comparison.",
      model: "Above the no-substrate rate, glucose gives 4 − 3 = 1 and pyruvate gives 68 − 3 = 65 relative units. In this preparation the cytoplasmic enzymes of glycolysis are absent, whereas pyruvate can enter mitochondria and supply the link reaction and Krebs cycle, producing reduced coenzymes for electron transfer. Intact cells have cytoplasmic glycolysis, so glucose can be converted to pyruvate before mitochondrial respiration. Compare a preparation supplied with glucose plus a suitable cytoplasmic extract and cofactors against matched controls. These results alone do not establish the only cause of the difference.", next: "ip-respirometer"
    },
    "ip-respirometer": {
      route: "practice", title: "Interpret respiration measurements",
      intro: `<p>An airtight respirometer contains respiring organisms and a separate carbon-dioxide absorber. Temperature and external pressure are controlled. In a calibration, 4.0 cm of marker movement represents 0.16 cm³ of gas. A sample moves 3.0 cm in 6.0 minutes. These measurements are simulated.</p>`,
      prompt: "Calculate oxygen uptake in cm³ min⁻¹. Explain the purpose of the absorber and propose a control for changes unrelated to respiration.", kind: "written",
      hints: ["First convert the marker movement to a gas volume; then divide by time. What gas could otherwise replace oxygen in the chamber?"],
      criteria: "Calculate 0.12 cm³ and 0.020 cm³ min⁻¹; explain that removing carbon dioxide allows the volume decrease to estimate oxygen uptake under the assumptions; suggest a matched non-respiring control and its purpose.",
      model: "3.0 cm represents 0.16 × 3.0 ÷ 4.0 = 0.12 cm³. The estimated rate is 0.12 ÷ 6.0 = 0.020 cm³ min⁻¹. Absorbing carbon dioxide prevents its production replacing oxygen in the chamber, so the volume change estimates oxygen uptake if the apparatus is airtight and temperature and pressure are stable. A matched chamber with non-respiring material helps detect changes due to apparatus or surroundings.", next: "ip-cycle"
    },
    "ip-cycle": {
      route: "practice", title: "Explain a change in photosynthesis",
      intro: `<p>In a simulated investigation, plants are moved from bright light to darkness while carbon dioxide remains available. Soon afterwards GP rises and RuBP falls. A student claims that the rise in GP proves rubisco activity increased.</p>`,
      prompt: "Explain why the observation alone does not establish this claim. Predict what could happen to GP later if RuBP is depleted, and explain what restoring light would allow the chloroplast to make for GP reduction.", kind: "written",
      hints: ["The amount of an intermediate depends on both its formation and its use. What happens if the cycle runs short of RuBP?"],
      criteria: "Explain that GP can accumulate because its reduction slows, without an increased fixation rate; predict that depletion of RuBP limits new GP formation, so its amount can later fall; identify ATP and reduced NADP as products supplied again when light returns.",
      model: "An increase in GP does not prove that rubisco activity increased: GP can build up because less ATP and reduced NADP are supplied and GP is used more slowly, while fixation initially continues. If RuBP becomes depleted, less carbon dioxide can be fixed and GP production falls; GP may subsequently decline. Restoring light allows the light-dependent reactions to supply ATP and reduced NADP again for GP reduction, provided the relevant components remain functional.", next: "ip-pigments"
    },
    "ip-pigments": {
      route: "practice", title: "Evaluate pigment identification",
      intro: `<p>An unfamiliar leaf extract is run beside a reference on the same paper. In solvent A, the green extract spot and reference spot each move 48 mm from the origin; the solvent front moves 80 mm. In a second run with solvent B, the extract and reference spots move 18 mm and 42 mm respectively, with a solvent front of 60 mm. Conditions are matched within each run. The measurements are simulated.</p>`,
      prompt: "Calculate both Rf values in each run. Evaluate the claim that the two spots must contain the same single pigment and suggest one check that would strengthen the conclusion.", kind: "written",
      hints: ["For each run, divide the spot distance by that run's solvent-front distance. Compare the samples within each solvent."],
      criteria: "Calculate 0.60 for both spots in solvent A and 0.30 versus 0.70 in B; explain that matching A results do not establish identity and that different migration in B is evidence against a shared single pigment; propose repeats or another analytical comparison.",
      model: "In solvent A each Rf is 48 ÷ 80 = 0.60. In solvent B the extract is 18 ÷ 60 = 0.30 and the reference is 42 ÷ 60 = 0.70. The matching A values and colour permit a possible match but do not prove it. Their different migration under the matched B conditions is evidence against the spots being the same single pigment. Repeat the runs and use another analytical method to check reproducibility and identity; a spot may also contain more than one substance.", next: "ip-compare"
    },
    "ip-compare": {
      route: "practice", title: "Compare two energy-transfer systems",
      intro: `<p>A learner states: “ATP synthase works in mitochondria but cannot work in chloroplasts because protons move in opposite directions across their membranes.”</p>`,
      prompt: "Evaluate the statement. Compare the membrane, the high-proton side and the direction through ATP synthase in both organelles. Explain one similarity and one difference in the source of energy for establishing the gradient.", kind: "written",
      hints: ["Describe each membrane by naming its two sides. In both cases, through which protein do protons move down their gradient?"],
      criteria: "Correctly identify mitochondrial intermembrane space to matrix and chloroplast thylakoid space to stroma; explain that both use ATP synthase and a proton gradient, while the energy for electron transfer ultimately comes from respiratory substrates or light respectively.",
      model: "ATP synthase operates in both. Protons flow from the intermembrane space to the matrix across the inner mitochondrial membrane, and from the thylakoid space to the stroma across the thylakoid membrane. In each case flow down the gradient through ATP synthase drives ATP synthesis. In respiration, electron transfer involving reduced coenzymes derived from respiratory substrates supplies energy for pumping; in photosynthesis, light excites electrons in chlorophyll and electron transfer supports the gradient. The organelle compartments differ, not the principle.", next: null
    }
  };
  const previous = tasks => Object.fromEntries(Object.entries(tasks).filter(([, t]) => t.next).map(([id, t]) => [t.next, id]));
  const instances = Object.create(null);
  const last = Object.create(null);
  function group(concept) { return ["calvin", "lightdep"].includes(concept) ? "photo" : "resp"; }
  function challenge(concept) {
    if (instances[concept]) return instances[concept];
    const photo = group(concept) === "photo", tasks = photo ? photoTasks : respiratoryTasks;
    return instances[concept] = window.NarajosLearningPilot.create({
      practicalId: "challenge-a5-" + concept, pageHeadingId: "energy-challenge-heading", topicHref: "#topic-a5", showTopicLink: false,
      storagePrefix: "narajos.energy-challenge." + concept + ".v1.", tasks, previousTask: previous(tasks),
      routeInfo: {challenge: {title: "Challenge", description: "Apply the mechanism to new evidence.", first: photo ? "photo-predict" : "resp-predict"}},
      hintTerms: { 'photo-predict': ['light-dependent-reaction', 'light-dependent reactions'], 'resp-compare': ['proton', 'protons'] },
      targetedTeaching: (route, id) => photo ? photoTeaching + energyFigure("calvin", 1) : id === "resp-transfer" ? anaerobicTeaching : respiratoryTeaching + energyFigure("chemios", 0) + energyFigure("chemios", 1), singleReteach: true,
      reteachTarget: () => photo ? "photo-predict" : "resp-predict"
    });
  }
  let practice;
  function independent() {
    return practice ||= window.NarajosLearningPilot.create({
      practicalId: "energy-practice", pageHeadingId: "energy-practice-heading", topicHref: "#topic-a5", showTopicLink: false,
      storagePrefix: "narajos.energy-practice.v1.", tasks: ipTasks, previousTask: previous(ipTasks), allowPaperResponses: true,
      routeInfo: {practice: {title: "Independent Practice", description: "Work in your book or enter your response, then compare it with the model.", first: "ip-membrane"}},
      hintTerms: { 'ip-pigments': ['solvent-front', 'solvent-front'], 'ip-compare': ['proton-gradient', 'gradient'] },
      targetedTeaching: (route, id) => (teachingForPractice[id] || respiratoryTeaching) + (id === "ip-membrane" ? energyFigure("chemios", 0) + energyFigure("chemios", 1) : ""),
      singleReteach: true, reteachTarget: id => id
    });
  }
  function saveLast(key, task) {
    last[key] = task;
    try { sessionStorage.setItem("narajos.energy.last." + key, task); } catch (_) {}
  }
  function lastTask(key) {
    try { return sessionStorage.getItem("narajos.energy.last." + key) || last[key]; } catch (_) { return last[key]; }
  }
  window.ALevelEnergyActivities = { challenge, independent, saveLast, lastTask };
})();
