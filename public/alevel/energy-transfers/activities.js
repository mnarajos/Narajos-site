(function () {
  "use strict";

  // The measurements below are invented for these questions, not published data.
  const respiratoryTeaching = `<p>Electron transfer releases energy used to pump protons across the inner mitochondrial membrane. Protons return down their electrochemical gradient through ATP synthase, driving ATP production. Oxygen is the final electron acceptor. A proton leak bypasses ATP synthase; blocking the enzyme and blocking electron transfer act at different steps.</p>`;
  const photoTeaching = `<p>The light-dependent reactions supply ATP and reduced NADP for the reduction of GP to triose phosphate. ATP also supports RuBP regeneration. Initially, after a change in light or carbon dioxide, consider both the formation and use of each intermediate; later changes may differ.</p><p>DCPIP reduction in an illuminated chloroplast extract is evidence about electron transfer, not a direct measurement of carbon fixation.</p>`;
  const energyFigure = (id, group) => window.ALevelEnergyMechanismFigures?.render("a5", id, group) || "";
  const teachingForPractice = {
    'ip-respirometer': `<p>Convert the marker distance to a volume using the stated calibration, then divide the volume by time. Removing carbon dioxide makes the gas-volume change an estimate of oxygen uptake if the apparatus is airtight and conditions are stable. A matched non-respiring control can show changes due to the apparatus or surroundings.</p>`,
    'ip-pigments': `<p>Rf is the spot-centre distance divided by the solvent-front distance, both measured from the same origin. Compare values obtained under the same conditions. Matching colour and Rf can support a possible identity but cannot establish it on their own.</p>`,
    'ip-compartments': `<p>In eukaryotic cells, glycolysis occurs in the cytoplasm and makes pyruvate. Pyruvate enters the mitochondrial matrix and is used in reactions that supply reduced coenzymes for electron transfer.</p>` + respiratoryTeaching,
    'ip-cycle': photoTeaching,
    'ip-compare': respiratoryTeaching + photoTeaching
  };
  const table = (caption, headings, rows) => `<div class="osm-table-wrap" role="region" tabindex="0" aria-label="${caption}"><table style="min-width:0;width:100%"><caption>${caption}</caption><thead><tr>${headings.map(x => `<th scope="col" style="padding:.5rem .2rem">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((x, i) => i ? `<td style="padding:.5rem .2rem">${x}</td>` : `<th scope="row" style="padding:.5rem .2rem">${x}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* One Challenge per lesson (16 December 2026). Course order: light-dependent reaction →
     chemiosmosis → light-independent reaction → … → glycolysis → anaerobic → link and Krebs →
     oxidative phosphorylation. Each set uses only its lesson, earlier lessons and GCSE knowledge:
     the light-dependent set needs no chemiosmosis detail or Calvin cycle, and the chemiosmosis
     set needs no respiration stages. */
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const lessonTeaching = {
    lightdep: `<p>The light-dependent reaction happens on the <b>thylakoid membranes</b>. Light absorbed by chlorophyll causes <b>photoionisation</b>: electrons are excited and lost. Some of their energy is conserved in the production of <b>ATP</b> and <b>reduced NADP</b>.</p><p><b>Photolysis</b>: light splits water into protons, electrons and oxygen. The electrons replace those lost from chlorophyll.</p>`,
    chemios: `<p>As electrons pass along an <b>electron transfer chain</b> they lose energy, which proton pumps use to move <b>protons</b> across a membrane, building a <b>proton gradient</b>. Protons diffuse back through <b>ATP synthase</b>, which makes ATP from ADP and Pi (chemiosmosis).</p><p>In chloroplasts, protons are pumped into the <b>thylakoid space</b>; in mitochondria, into the <b>intermembrane space</b>. The membrane’s phospholipid bilayer does not let protons pass freely.</p>`,
    calvin: `<p>In the <b>stroma</b>, carbon dioxide reacts with <b>ribulose bisphosphate (RuBP)</b> to form two molecules of <b>glycerate 3-phosphate (GP)</b>, catalysed by <b>rubisco</b>. <b>ATP and reduced NADP</b> from the light-dependent reaction are used to reduce GP to <b>triose phosphate</b>. Some triose phosphate regenerates RuBP, using ATP; some is converted to glucose, amino acids and lipids.</p>`,
    oxphos: `<p>Oxidative phosphorylation happens on the <b>inner mitochondrial membrane</b> (cristae). Reduced coenzymes such as reduced NAD deliver electrons to the electron transfer chain; energy from the electrons is used to pump protons into the <b>intermembrane space</b>. Protons diffuse back through <b>ATP synthase</b> into the matrix, producing ATP. <b>Oxygen is the final electron acceptor</b>, combining with electrons and protons to form water.</p>`
  };
  const C = window.ALevelLessonChallenges;
  const ft = (x, y, text, anchor) => `<text x="${x}" y="${y}" font-size="14" text-anchor="${anchor || "middle"}" fill="#000">${text}</text>`;
  const fl = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#000" stroke-width="1" fill="none"/>`;
  // Thylakoid soaked at one pH and moved to another (Jagendorf experiment). The proton direction is left for the learner.
  const vesicle = (cx, inner, label1, label2, withLabel) => `<rect x="${cx - 138}" y="44" width="276" height="165" rx="8" fill="#e8f0f7"/>`
    + ft(cx, 16, label1) + ft(cx, 32, label2)
    + `<ellipse cx="${cx}" cy="112" rx="60" ry="44" fill="#d8eacb" stroke="#6b8f5e" stroke-width="3"/>`
    + `<rect x="${cx - 4}" y="148" width="8" height="12" fill="#b9a0c9" stroke="#7d6590" stroke-width="1"/>`
    + `<circle cx="${cx}" cy="164" r="8" fill="#b9a0c9" stroke="#7d6590" stroke-width="1"/>`
    + ft(cx, 116, `Inside: pH ${inner}`) + ft(cx + 8, 62, "Outside: pH 8", "start")
    + (withLabel ? fl(cx - 45, 192, cx - 6.6, 168.6) + ft(cx - 95, 203, "ATP synthase", "start") : "");
  const jagendorfFig = C.figure("energy-jagendorf-fig", "Two thylakoids in the dark. The first was soaked at pH 4 and moved to a solution at pH 8, so the pH is 4 inside and 8 outside. The control was soaked at pH 8 and moved to pH 8, so the pH is 8 both inside and outside. Each thylakoid has ATP synthase in its membrane.", "0 0 300 434",
    vesicle(150, 4, "Soaked at pH 4,", "moved to pH 8", true) + `<g transform="translate(0 222)">${vesicle(150, 8, "Soaked at pH 8,", "moved to pH 8", false)}</g>`, "", "20rem");
  const bubbleTable = table("Simulated oxygen bubbles released by pondweed in bright light", ["Treatment", "Bubbles per minute"], [["No herbicide", "48"], ["Herbicide", "12"]]);
  const jagendorfTable = table("Simulated ATP made by thylakoids in the dark / arbitrary units", ["Thylakoids soaked at", "Then moved to", "ATP made"], [["pH 4", "pH 8", "100"], ["pH 8", "pH 8", "2"]]);
  const calvinTable = table("Simulated amounts in arbitrary units", ["Substance", "Before", "After"], [["GP", "40", "72"], ["RuBP", "65", "28"]]);
  const brownTable = table("Simulated measurements in mitochondria from two tissues", ["Tissue", "Oxygen uptake", "ATP made"], [["Muscle", "100", "100"], ["Brown fat", "160", "20"]]);
  const lessonTasks = {
    lightdep: {
      "ld-where": {
        route: "challenge", title: "Where it happens",
        intro: `<p>A chloroplast contains stacks of thylakoid membranes surrounded by fluid called the stroma.</p>`,
        prompt: "Where in the chloroplast are ATP and reduced NADP produced in the light-dependent reaction?", kind: "choice",
        choices: [["thylakoid", "On the thylakoid membranes"], ["stroma", "In the stroma"], ["envelope", "In the outer chloroplast membrane"], ["ribosome", "On the chloroplast ribosomes"]], answer: "thylakoid",
        hints: ["Where is chlorophyll found?"],
        correct: "The light-dependent reaction happens on the thylakoid membranes, where chlorophyll absorbs light.", retry: "The stroma is where the light-independent reaction happens.",
        model: "On the thylakoid membranes.", next: "ld-photoionise"
      },
      "ld-photoionise": {
        route: "challenge", title: "When chlorophyll absorbs light",
        intro: `<p>A molecule of chlorophyll absorbs light energy.</p>`,
        prompt: "What happens to the chlorophyll?", kind: "choice",
        choices: [["lose", "Electrons are excited and lost from the chlorophyll (photoionisation)"], ["gain", "The chlorophyll gains electrons from carbon dioxide"], ["split", "The chlorophyll splits into protons and oxygen"], ["store", "The chlorophyll stores the light as ATP"]], answer: "lose",
        hints: ["Photo- means light; ionisation means losing electrons."],
        correct: "Light excites electrons in chlorophyll and they are lost: photoionisation.", retry: "Chlorophyll is not split, and it does not take electrons from carbon dioxide.",
        model: "Electrons are excited and lost: photoionisation.", next: "ld-source"
      },
      "ld-source": {
        route: "challenge", title: "Where does the oxygen come from?",
        intro: `<p>In 1941, researchers gave algae water containing a heavy form of oxygen, ¹⁸O, and ordinary carbon dioxide. Other algae got ordinary water and carbon dioxide containing ¹⁸O. They measured ¹⁸O in the oxygen gas the algae released.</p>${table("¹⁸O as a percentage of all oxygen atoms (the normal level is about 0.20)", ["Algae given", "In the labelled compound", "In oxygen released"], [["¹⁸O water", "0.85", "0.84"], ["¹⁸O carbon dioxide", "0.68", "0.20"]])}`,
        prompt: "Which conclusion do the results support?", kind: "choice",
        choices: [["water", "The oxygen released comes from water"], ["co2", "The oxygen released comes from carbon dioxide"], ["both", "Half of the oxygen comes from each"], ["neither", "The oxygen comes from glucose"]], answer: "water",
        hints: ["Which group released oxygen with the same ¹⁸O percentage as its labelled compound?"],
        correct: "The oxygen released matched the ¹⁸O level of the water (0.85 and 0.84), but stayed at the normal level (0.20) when only carbon dioxide was labelled: the oxygen comes from water.", retry: "Compare the ¹⁸O in each labelled compound with the ¹⁸O in the oxygen released.",
        model: "The oxygen released comes from water.", next: "ld-photolysis"
      },
      "ld-photolysis": {
        route: "challenge", title: "Explain the result",
        intro: `<p>The oxygen released by the algae contained extra ¹⁸O only when the water was labelled.</p>`,
        prompt: "Use your knowledge of the light-dependent reaction to explain this result. (3 marks)", kind: "written",
        hints: ["Which reaction splits water, and what are its products? What are the electrons used for?"],
        criteria: marks(["Photolysis: light splits water.", "Into protons, electrons and oxygen (so the oxygen released comes from water).", "The electrons replace those lost from chlorophyll (by photoionisation)."]) + "<p>Ignore “carbon dioxide is split”.</p>",
        model: "In photolysis, light splits water into protons, electrons and oxygen, so the oxygen released comes from the labelled water. The electrons replace those lost from chlorophyll by photoionisation.", next: "ld-herbicide"
      },
      "ld-herbicide": {
        route: "challenge", title: "A herbicide",
        intro: `<p>A herbicide stops electrons passing from chlorophyll along the electron transfer chain in the thylakoid membrane.</p>`,
        prompt: "Which products of the light-dependent reaction does the herbicide reduce?", kind: "choice",
        choices: [["atp", "ATP and reduced NADP"], ["glucose", "Glucose and triose phosphate only"], ["co2", "Carbon dioxide"], ["water", "Water"]], answer: "atp",
        hints: ["What is some of the energy from the electrons conserved in?"],
        correct: "Energy from electrons moving along the chain is conserved in ATP and reduced NADP, so less of each is made.", retry: "Carbon dioxide and water are reactants, not products.",
        model: "ATP and reduced NADP.", next: "ld-calc"
      },
      "ld-calc": {
        route: "challenge", title: "Calculate the effect",
        intro: bubbleTable,
        prompt: "Calculate the percentage decrease in the rate of oxygen release with the herbicide.", unitLabel: "%", kind: "number", answer: 75, tolerance: 0,
        hints: ["(48 − 12) ÷ 48 × 100."],
        correct: "(48 − 12) ÷ 48 × 100 = 75%.", retry: "Find the decrease, divide by the original rate, then multiply by 100.",
        model: "75%.", next: "ld-evaluate"
      },
      "ld-evaluate": {
        route: "challenge", title: "Evaluate the conclusion",
        intro: `${bubbleTable}<p>A student concludes: “The herbicide works by stopping light splitting water.”</p>`,
        prompt: "Evaluate this conclusion. (3 marks)", kind: "written",
        hints: ["Where does the herbicide act? If chlorophyll cannot pass on its electrons, are new electrons from water needed?"],
        criteria: marks(["For: oxygen release fell by 75%, and oxygen comes from photolysis of water, so less photolysis occurred.", "Against: the herbicide acts on electron transfer from chlorophyll, not on water directly.", "If chlorophyll cannot pass on electrons, fewer electrons are needed to replace them, so photolysis slows as a consequence.", "Against: bubble counts are a rough measure / simulated / one concentration / no repeats."]) + "<p>Any three, including at least one point for and one against.</p>",
        model: "Oxygen release fell by 75%, so less photolysis occurred. But the herbicide acts on electron transfer from chlorophyll: if chlorophyll cannot pass its electrons on, fewer electrons from water are needed, so photolysis slows as a consequence rather than being stopped directly. Bubble counts are a rough, simulated measure from one concentration.", next: null
      }
    },
    chemios: {
      "ch-where": {
        route: "challenge", title: "Where are protons pumped?",
        intro: `<p>In a chloroplast, electrons pass along an electron transfer chain in the thylakoid membrane.</p>`,
        prompt: "Where does the energy from the electrons move protons to?", kind: "choice",
        choices: [["space", "Into the thylakoid space"], ["stroma", "Into the stroma"], ["cyto", "Into the cytoplasm"], ["inter", "Into the intermembrane space"]], answer: "space",
        hints: ["In chloroplasts, the gradient forms across the thylakoid membrane."],
        correct: "In chloroplasts, protons are pumped into the thylakoid space. (In mitochondria, they go into the intermembrane space.)", retry: "The intermembrane space is in mitochondria.",
        model: "Into the thylakoid space.", next: "ch-why"
      },
      "ch-why": {
        route: "challenge", title: "The way back",
        intro: `<p>Protons build up in the thylakoid space.</p>`,
        prompt: "Why do protons return to the stroma only through ATP synthase?", kind: "choice",
        choices: [["bilayer", "The phospholipid bilayer does not let protons diffuse through it"], ["active", "Protons can only be actively transported"], ["size", "Protons are too large for the membrane"], ["atp", "ATP synthase pumps protons using ATP"]], answer: "bilayer",
        hints: ["Can charged ions diffuse through the hydrophobic part of the bilayer?"],
        correct: "Protons are charged, so they cannot diffuse through the hydrophobic core of the bilayer; they diffuse back through ATP synthase.", retry: "Protons move down their gradient by diffusion, through a protein.",
        model: "The phospholipid bilayer does not let protons diffuse through it.", next: "ch-ph"
      },
      "ch-ph": {
        route: "challenge", title: "How steep is the gradient?",
        intro: `<p>In the light, the pH of the thylakoid space is 4 and the pH of the stroma is 8. pH = −log₁₀[H⁺].</p>`,
        prompt: "How many times greater is the proton concentration in the thylakoid space than in the stroma?", kind: "number", answer: 10000, tolerance: 0,
        hints: ["Each pH unit is a factor of 10. How many pH units apart are they?"],
        correct: "4 pH units apart: 10⁴ = 10 000 times greater.", retry: "A difference of one pH unit is a tenfold difference in proton concentration.",
        model: "10 000 (10⁴).", next: "ch-dark"
      },
      "ch-dark": {
        route: "challenge", title: "ATP in the dark",
        intro: `<p>In 1966, researchers soaked thylakoids in an acid solution at pH 4 in the dark, so the thylakoid space became acidic. They then moved them to a solution at pH 8 containing ADP and Pi, still in the dark.</p>${jagendorfFig}${jagendorfTable}`,
        prompt: "Why was ATP made in the dark?", kind: "choice",
        choices: [["gradient", "A proton gradient formed across the thylakoid membrane, and protons diffused through ATP synthase"], ["light", "Some light must have reached the thylakoids"], ["acid", "The acid supplied phosphate to make ATP"], ["electrons", "Electrons passed along the chain without light"]], answer: "gradient",
        hints: ["After the move, where was the proton concentration higher?"],
        correct: "The thylakoid space was at pH 4 and the solution at pH 8, so protons diffused out through ATP synthase, making ATP without light.", retry: "No light and no electron transfer: what was different across the membrane?",
        model: "A proton gradient formed across the membrane, and protons diffused through ATP synthase.", next: "ch-explain"
      },
      "ch-explain": {
        route: "challenge", title: "Explain the control",
        intro: jagendorfTable,
        prompt: "Explain why thylakoids soaked at pH 8 and moved to pH 8 made almost no ATP, and what this shows about ATP synthesis. (3 marks)", kind: "written",
        hints: ["Was there a difference in proton concentration across the membrane?"],
        criteria: marks(["No difference in pH / proton concentration across the membrane, so no proton gradient.", "So no protons diffuse through ATP synthase / no ATP made.", "Shows ATP synthesis depends on a proton gradient (not on light directly)."]),
        model: "With pH 8 on both sides there was no proton gradient, so protons did not diffuse through ATP synthase and almost no ATP was made. This shows ATP synthesis depends on the proton gradient, not on light directly.", next: "ch-ratio"
      },
      "ch-ratio": {
        route: "challenge", title: "Compare the results",
        intro: jagendorfTable,
        prompt: "How many times more ATP was made with the pH 4 to pH 8 transfer than in the control?", kind: "number", answer: 50, tolerance: 0,
        hints: ["100 ÷ 2."],
        correct: "100 ÷ 2 = 50 times more.", retry: "Divide the larger value by the smaller one.",
        model: "50 times.", next: "ch-leak"
      },
      "ch-leak": {
        route: "challenge", title: "A leaky membrane",
        intro: `<p>A chemical makes the thylakoid membrane permeable to protons. Chloroplasts are kept in bright light.</p>`,
        prompt: "What happens to ATP production, and why?", kind: "choice",
        choices: [["falls", "It falls, because protons leak back across the membrane without passing through ATP synthase"], ["rises", "It rises, because protons move faster"], ["same", "It is unchanged, because electrons still pass along the chain"], ["stops", "It stops, because light can no longer be absorbed"]], answer: "falls",
        hints: ["What happens to the proton gradient if protons can cross the membrane anywhere?"],
        correct: "Protons leak back without passing through ATP synthase, so the gradient falls and less ATP is made.", retry: "Electrons still move, but what happens to the gradient?",
        model: "It falls: protons leak back without passing through ATP synthase.", next: "ch-evaluate"
      },
      "ch-evaluate": {
        route: "challenge", title: "Evaluate the claim",
        intro: `${jagendorfTable}<p>A student says: “ATP synthase in chloroplasts can only make ATP when light is present.”</p>`,
        prompt: "Use the data to evaluate this claim. (3 marks)", kind: "written",
        hints: ["Were the thylakoids in light or dark? What did they need instead?"],
        criteria: marks(["Against: ATP was made in the dark (100 units) when there was a pH difference.", "ATP synthase needs a proton gradient, not light directly.", "In a leaf, light is needed indirectly: it drives electron transfer, which builds the gradient.", "Limitation: simulated / isolated thylakoids / one experiment."]) + "<p>Any three.</p>",
        model: "The data do not support the claim: thylakoids made 100 units of ATP in the dark when there was a pH difference, but almost none without one. ATP synthase needs a proton gradient, not light itself. In a leaf, light is needed indirectly, because it drives the electron transfer that builds the gradient. These are simulated results from isolated thylakoids.", next: null
      }
    },
    calvin: {
      "cv-where": {
        route: "challenge", title: "Where it happens",
        intro: `<p>The light-independent reaction is also called the Calvin cycle.</p>`,
        prompt: "Where in the chloroplast does the Calvin cycle take place?", kind: "choice",
        choices: [["stroma", "In the stroma"], ["thylakoid", "On the thylakoid membranes"], ["space", "In the thylakoid space"], ["cyto", "In the cytoplasm outside the chloroplast"]], answer: "stroma",
        hints: ["The light-dependent reaction uses the thylakoid membranes. Where are the enzymes of the cycle?"],
        correct: "The Calvin cycle happens in the stroma, where rubisco is found.", retry: "The thylakoid membranes are where the light-dependent reaction happens.",
        model: "In the stroma.", next: "cv-rubisco"
      },
      "cv-rubisco": {
        route: "challenge", title: "Fixing carbon dioxide",
        intro: `<p>Rubisco catalyses the first reaction of the Calvin cycle.</p>`,
        prompt: "Which reaction does rubisco catalyse?", kind: "choice",
        choices: [["fix", "Carbon dioxide + RuBP → two molecules of GP"], ["reduce", "GP → triose phosphate, using ATP and reduced NADP"], ["regen", "Triose phosphate → RuBP"], ["photo", "Water → protons, electrons and oxygen"]], answer: "fix",
        hints: ["Rubisco fixes carbon dioxide."],
        correct: "Rubisco catalyses the reaction of carbon dioxide with RuBP, forming two GP.", retry: "Reducing GP and regenerating RuBP come later in the cycle.",
        model: "Carbon dioxide + RuBP → 2 GP.", next: "cv-count"
      },
      "cv-count": {
        route: "challenge", title: "Count the molecules",
        intro: `<p>Each molecule of carbon dioxide that reacts with RuBP forms two molecules of GP.</p>`,
        prompt: "How many molecules of GP are formed when 6 molecules of carbon dioxide are fixed?", kind: "number", answer: 12, tolerance: 0,
        hints: ["Two GP for each carbon dioxide."],
        correct: "6 × 2 = 12 molecules of GP.", retry: "Each carbon dioxide gives two GP.",
        model: "12.", next: "cv-reduce"
      },
      "cv-reduce": {
        route: "challenge", title: "Products from the light-dependent reaction",
        intro: `<p>GP is converted to triose phosphate.</p>`,
        prompt: "Which products of the light-dependent reaction are used in this step?", kind: "choice",
        choices: [["atp", "ATP and reduced NADP"], ["oxygen", "Oxygen and water"], ["co2", "Carbon dioxide and ATP"], ["glucose", "Glucose and reduced NADP"]], answer: "atp",
        hints: ["GP is reduced. What supplies energy and what supplies hydrogen?"],
        correct: "ATP and reduced NADP are used to reduce GP to triose phosphate.", retry: "Oxygen is a waste product of photolysis.",
        model: "ATP and reduced NADP.", next: "cv-calvin"
      },
      "cv-calvin": {
        route: "challenge", title: "The first labelled compound",
        intro: `<p>In the 1950s, Calvin and colleagues gave algae carbon dioxide containing radioactive carbon, ¹⁴C, for a few seconds, then killed them quickly and identified which compounds contained ¹⁴C.</p>${table("Compounds containing ¹⁴C (simplified)", ["Time with ¹⁴C / s", "Labelled compounds"], [["5", "GP"], ["30", "GP, triose phosphate, sugar phosphates"]])}`,
        prompt: "What do the results at 5 seconds show?", kind: "choice",
        choices: [["gp", "Carbon dioxide is first incorporated into GP"], ["glucose", "Carbon dioxide is first incorporated into glucose"], ["tp", "Triose phosphate is made before GP"], ["rubp", "Carbon dioxide is first incorporated into RuBP"]], answer: "gp",
        hints: ["Which compound was labelled first?"],
        correct: "Only GP was labelled after 5 seconds, so carbon dioxide is first incorporated into GP; other compounds are made from it later.", retry: "Look at the 5-second row.",
        model: "Carbon dioxide is first incorporated into GP.", next: "cv-calc"
      },
      "cv-calc": {
        route: "challenge", title: "When the light is reduced",
        intro: `<p>The light intensity on photosynthesising algae was reduced sharply. Carbon dioxide stayed the same. The table shows amounts just before and shortly after the change. The results are simulated.</p>${calvinTable}`,
        prompt: "Calculate the percentage increase in GP.", unitLabel: "%", kind: "number", answer: 80, tolerance: 0,
        hints: ["(72 − 40) ÷ 40 × 100."],
        correct: "(72 − 40) ÷ 40 × 100 = 80%.", retry: "Find the increase, divide by the original amount, then multiply by 100.",
        model: "80%.", next: "cv-explain"
      },
      "cv-explain": {
        route: "challenge", title: "Explain the changes",
        intro: calvinTable,
        prompt: "Explain why GP increased and RuBP decreased when the light intensity was reduced. (4 marks)", kind: "written",
        hints: ["Less light means less of which products? Which steps need them?"],
        criteria: marks(["Less light, so less ATP and reduced NADP from the light-dependent reaction.", "So less GP is reduced to triose phosphate, and GP builds up.", "Less triose phosphate (and less ATP), so less RuBP is regenerated.", "RuBP is still used to fix carbon dioxide, so RuBP falls."]),
        model: "Less light means less ATP and reduced NADP are made. So less GP is reduced to triose phosphate and GP accumulates. With less triose phosphate and ATP, less RuBP is regenerated, while RuBP is still used to fix carbon dioxide, so RuBP falls.", next: "cv-evaluate"
      },
      "cv-evaluate": {
        route: "challenge", title: "Evaluate the claim",
        intro: `${calvinTable}<p>A student says: “The light-independent reaction does not need light, so it would continue at the same rate in the dark.”</p>`,
        prompt: "Use the data and your knowledge to evaluate this claim. (3 marks)", kind: "written",
        hints: ["Does light act on the Calvin cycle directly? What does the cycle need from the light-dependent reaction?"],
        criteria: marks(["Agree in part: light does not act directly on the reactions of the Calvin cycle.", "But it needs ATP and reduced NADP from the light-dependent reaction, which needs light.", "The data show the cycle changed within a short time of reducing light (GP up 80%, RuBP down), so it would slow and stop in the dark.", "Limitation: simulated / short time after the change only."]) + "<p>Any three.</p>",
        model: "Light does not act directly on the Calvin cycle, but the cycle needs ATP and reduced NADP from the light-dependent reaction. The data show GP rose by 80% and RuBP fell soon after the light was reduced, so the cycle slows and would stop in the dark once ATP and reduced NADP run out. The data are simulated and cover only a short time.", next: null
      }
    },
    oxphos: {
      "ox-where": {
        route: "challenge", title: "Where it happens",
        intro: `<p>A mitochondrion has an outer membrane, an inner membrane folded into cristae, and a fluid matrix.</p>`,
        prompt: "Where does oxidative phosphorylation take place?", kind: "choice",
        choices: [["inner", "On the inner mitochondrial membrane (cristae)"], ["matrix", "In the matrix"], ["outer", "On the outer mitochondrial membrane"], ["cyto", "In the cytoplasm"]], answer: "inner",
        hints: ["Where are the electron transfer chain and ATP synthase?"],
        correct: "The electron transfer chain and ATP synthase are in the inner membrane, folded into cristae.", retry: "The matrix is where the link reaction and Krebs cycle happen.",
        model: "On the inner mitochondrial membrane.", next: "ox-acceptor"
      },
      "ox-acceptor": {
        route: "challenge", title: "The end of the chain",
        intro: `<p>Electrons reach the end of the electron transfer chain.</p>`,
        prompt: "What accepts the electrons, and what is formed?", kind: "choice",
        choices: [["oxygen", "Oxygen, which combines with electrons and protons to form water"], ["nad", "NAD, forming reduced NAD"], ["co2", "Carbon dioxide, forming glucose"], ["atp", "ADP, forming ATP"]], answer: "oxygen",
        hints: ["What is the final electron acceptor in aerobic respiration?"],
        correct: "Oxygen is the final electron acceptor; it combines with electrons and protons to form water.", retry: "Reduced NAD gives electrons to the chain; it does not accept them at the end.",
        model: "Oxygen, forming water.", next: "ox-ph"
      },
      "ox-ph": {
        route: "challenge", title: "How steep is the gradient?",
        intro: `<p>In respiring mitochondria, the pH of the intermembrane space is 6.8 and the pH of the matrix is 7.8. pH = −log₁₀[H⁺].</p>`,
        prompt: "How many times greater is the proton concentration in the intermembrane space than in the matrix?", kind: "number", answer: 10, tolerance: 0,
        hints: ["One pH unit is a factor of 10."],
        correct: "One pH unit apart: 10 times greater.", retry: "A difference of one pH unit is a tenfold difference in proton concentration.",
        model: "10.", next: "ox-cyanide"
      },
      "ox-cyanide": {
        route: "challenge", title: "Cyanide",
        intro: `<p>Cyanide stops the last protein of the electron transfer chain passing electrons to oxygen.</p>`,
        prompt: "What happens to oxygen uptake and ATP production by the mitochondria?", kind: "choice",
        choices: [["both", "Both fall"], ["o2up", "Oxygen uptake rises and ATP production falls"], ["atpup", "Oxygen uptake falls and ATP production rises"], ["neither", "Neither changes, because glycolysis continues"]], answer: "both",
        hints: ["If electrons cannot reach oxygen, can the chain keep moving?"],
        correct: "Electrons cannot pass to oxygen, so less oxygen is used, the chain stops, no protons are pumped and ATP production falls.", retry: "Oxygen is used only when it accepts electrons.",
        model: "Both fall.", next: "ox-explain"
      },
      "ox-explain": {
        route: "challenge", title: "Explain the effect of cyanide",
        intro: `<p>Cyanide stops the last protein of the electron transfer chain passing electrons to oxygen.</p>`,
        prompt: "Explain why cyanide stops ATP production by oxidative phosphorylation. (4 marks)", kind: "written",
        hints: ["Follow the chain backwards from oxygen, then the protons."],
        criteria: marks(["Oxygen cannot act as the final electron acceptor / electrons cannot pass to oxygen.", "So electrons stop moving along the electron transfer chain.", "So no energy is released to pump protons into the intermembrane space / no proton gradient.", "So no protons diffuse through ATP synthase, so no ATP is made."]),
        model: "Electrons cannot be passed to oxygen, the final acceptor, so electrons stop moving along the chain. No energy is released to pump protons into the intermembrane space, so there is no proton gradient. No protons diffuse through ATP synthase, so no ATP is made by oxidative phosphorylation.", next: "ox-brown"
      },
      "ox-brown": {
        route: "challenge", title: "Brown fat",
        intro: `<p>Brown fat cells help newborn babies and hibernating mammals keep warm. Their inner mitochondrial membrane contains a protein that lets protons pass back into the matrix without going through ATP synthase.</p>${brownTable}`,
        prompt: "Which explanation fits the brown fat results?", kind: "choice",
        choices: [["leak", "Protons leak back, so the gradient stays low: more electrons move and more oxygen is used, but less ATP is made"], ["slow", "Brown fat respires more slowly, so it uses less oxygen"], ["block", "The protein blocks the electron transfer chain"], ["atp", "More ATP is made because protons move faster"]], answer: "leak",
        hints: ["Brown fat uses more oxygen but makes less ATP."],
        correct: "The leak lowers the gradient, so the chain runs faster (more oxygen used) but fewer protons pass through ATP synthase; the energy is released as heat.", retry: "Check the oxygen uptake: it is higher in brown fat.",
        model: "Protons leak back: more oxygen is used but less ATP is made.", next: "ox-calc"
      },
      "ox-calc": {
        route: "challenge", title: "Calculate the difference",
        intro: brownTable,
        prompt: "Calculate the percentage decrease in ATP made by brown fat mitochondria compared with muscle mitochondria.", unitLabel: "%", kind: "number", answer: 80, tolerance: 0,
        hints: ["(100 − 20) ÷ 100 × 100."],
        correct: "(100 − 20) ÷ 100 × 100 = 80%.", retry: "Find the decrease, divide by the muscle value, then multiply by 100.",
        model: "80%.", next: "ox-evaluate"
      },
      "ox-evaluate": {
        route: "challenge", title: "Evaluate the claim",
        intro: `${brownTable}<p>A student says: “Brown fat mitochondria make less ATP because they respire more slowly.”</p>`,
        prompt: "Use the data and your knowledge to evaluate this claim. (3 marks)", kind: "written",
        hints: ["What does oxygen uptake tell you about the rate of electron transfer?"],
        criteria: marks(["Against: oxygen uptake is higher in brown fat (160 vs 100), so electron transfer / respiration is faster, not slower.", "Less ATP because protons leak back without passing through ATP synthase.", "The energy is released as heat (keeping the animal warm).", "Limitation: simulated / one comparison / no repeats."]) + "<p>Any three.</p>",
        model: "The data contradict the claim: brown fat mitochondria use more oxygen (160 vs 100), so electron transfer is faster, not slower. They make less ATP because protons leak back without passing through ATP synthase, and the energy is released as heat. These are simulated results from one comparison.", next: null
      }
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
  function challenge(concept) {
    if (instances[concept]) return instances[concept];
    const tasks = lessonTasks[concept] || lessonTasks.oxphos, first = Object.keys(tasks)[0];
    return instances[concept] = window.NarajosLearningPilot.create({
      practicalId: "challenge-a5-" + concept, pageHeadingId: "energy-challenge-heading", topicHref: "#topic-a5", showTopicLink: false,
      storagePrefix: "narajos.energy-challenge." + concept + ".v2.", tasks, previousTask: previous(tasks),
      routeInfo: {challenge: {title: "Challenge", description: "Apply this lesson to unfamiliar contexts and data.", first}},
      targetedTeaching: () => (lessonTeaching[concept] || lessonTeaching.oxphos) + (["chemios", "oxphos"].includes(concept) ? energyFigure("chemios", 0) : concept === "calvin" ? energyFigure("calvin", 1) : ""),
      singleReteach: true, reteachTarget: () => first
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
  window.ALevelEnergyActivities = { challenge, independent, saveLast, lastTask, lessonTasks };
})();
