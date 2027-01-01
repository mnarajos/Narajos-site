/* OCR F173 sections 3.3.1 (chemical tests), 3.4 (blotting) and 3.5.1 (titration): three short lessons.
   Photographs: Mr R Meade, with permission (docs/meade-photo-bank.md). All Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons, FK = window.KeystoneHumanFlowKit, T = window.KeystoneHumanTeaching;
  if (!L || !FK || !T) return;
  const meade = (src, width, height, alt, caption, changes) => ({
    src, width, height, alt, caption,
    source: "/terms/",
    credit: "Mr R Meade, with permission", licence: "Used with permission",
    licenceUrl: "/terms/", changes
  });
  const series = () => meade("/assets/contributed-photos/benedicts-glucose-series-0-to-10.webp", 750, 580,
    "Six test tubes in a wooden rack, numbered 0, 2, 4, 6, 8 and 10 from left to right. The liquids change from bright blue, through blue-green and green, to olive green.",
    "A series of Benedict's tests. The colour changes step by step from blue towards green, so the colour gives a rough measure, not an exact amount.", "Cropped and resized");
  const four = () => meade("/assets/contributed-photos/food-tests-four-positive-results.webp", 960, 720,
    "Four test tubes in a wooden rack against a dark background. From left to right the liquids are blue-black, yellow-brown, purple and cloudy white.",
    "Four positive food tests side by side. Each colour belongs to a different reagent, so name the reagent before you name the molecule.", "Resized");

  // ------------------------------------------------------------ 3.3.1 chemical tests
  (function () {
    const key = "f173/3.3.1.tests";
    const lesson = {
      title: "What do Fehling's, Benedict's, Sudan III and emulsion tests show?",
      goal: "Choose a chemical test for a sugar, lipid or protein, read the result, and say how sure the result is.",
      revision: 1, practice: "a3",
      explain: [
        "Fehling's and Benedict's reagents are blue solutions of copper(II) ions. When they are heated with a reducing sugar such as glucose, or with an aldehyde, the copper(II) is reduced to copper(I) oxide. The colour moves from blue through green, yellow and orange to brick-red as more reducing sugar is present.",
        "The emulsion test and the Sudan III test are for lipids. In the emulsion test the sample is shaken with ethanol, then water is added: dispersed lipid droplets give a cloudy white emulsion. Sudan III is a stain that dissolves in lipid and colours it red. The biuret test turns purple with protein."
      ],
      takeHome: [
        "Benedict's and Fehling's detect reducing sugars and aldehydes. Blue means none detected, not none present.",
        "The emulsion test gives a cloudy white layer and Sudan III stains lipid red; biuret turns purple with protein.",
        "Use controls to check the test worked. A negative result can miss an amount below the detection limit."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "sugars", heading: "Testing for reducing sugars", paragraphs: [
        lesson.explain[0],
        "The colour is only a rough measure of the amount. Under the same test conditions, a green result suggests less reducing substance than a brick-red result. Neither colour identifies a particular sugar. Glucose in urine can indicate high blood glucose, as in diabetes mellitus, so a positive result leads to further tests.",
        "Heat the tube in a hot water bath, not over a flame, and wear eye protection. Common errors are too little heating time, too little reagent and reading the colour against a coloured sample."
      ], photos: () => [series()] },
      { type: "ask", id: "sugar-limit", q: kit.choice("sugar-limit", "Interpret", "Sample X goes green and sample Y goes brick-red with Benedict's. A student says Y is pure glucose. What is wrong?", 1, [
        ["Brick-red shows protein, not sugar.", "Protein turns biuret reagent purple. Benedict's detects reducing sugar."],
        ["The colour shows more reducing sugar, not which sugar.", ""],
        ["Y must contain less sugar than X, because green is stronger.", "Colour moves towards brick-red as the amount of reducing sugar increases."]
      , ["Green shows that no sugar is present at all.", "Green shows a small amount of reducing sugar."]], "The colour is a rough measure of how much reducing sugar is present. Other reducing sugars give the same colours.", ["What does the test detect: one named sugar, or a group?"], "Revisit the paragraph on reducing sugars.") },
      { type: "input", key: "lipids", heading: "Testing for lipids and protein", paragraphs: [
        lesson.explain[1],
        "Ethanol is flammable, so keep it away from flames. Sudan III stains skin and surfaces, so wear gloves. A cloudy or coloured sample makes the emulsion test harder to read, because the white cloudiness is lost against the sample's own colour. Small amounts of lipid may be missed by either test.",
        "Abnormal protein in urine can point to kidney damage, and abnormal lipid levels in blood can point to disorders of fat metabolism. These results can prompt further investigation. They do not identify the cause on their own."
      ], photos: () => [four()] },
      { type: "ask", id: "lipid-colour", q: kit.choice("lipid-colour", "Choose", "A clear sample is shaken with ethanol, then water is added. It stays clear. What does this suggest?", 0, [
        ["No lipid was detected by this test.", ""],
        ["Protein is present, so the sample would turn purple.", "A purple colour needs biuret reagent. The emulsion test does not detect protein."],
        ["Reducing sugar is present, so heating is needed.", "Heating belongs to Benedict's and Fehling's tests, not the emulsion test."]
      , ["Starch is present, so iodine is not needed.", "The emulsion test does not detect starch; iodine does."]], "A cloudy white layer shows lipid. A clear result means none was detected, although a very small amount could be missed.", ["What colour change shows lipid in the emulsion test?"], "Revisit the paragraph on lipids and protein.") },
      { type: "input", key: "controls", heading: "When is a negative result useful?", paragraphs: [
        "Run a known positive and a negative control alongside the unknown under the same conditions. For biuret, a known protein solution should turn violet and water should stay blue. If both controls behave as expected, a blue unknown means no protein was detected by this test.",
        "If the known protein also stays blue, the run has not shown that it can detect protein. Check the reagent and method, then repeat with fresh controls before interpreting the unknown."
      ] },
      { type: "ask", id: "screen", heading: "Try it yourself", q: T.written(
        "A urine reagent test for reducing sugar is positive. Explain why a doctor would not diagnose diabetes from this result alone.",
        ["Other reducing substances can also give a positive result.", "The colour only roughly measures the amount, and the test has limited sensitivity.", "A laboratory test and the patient's other evidence are needed to confirm."],
        "A positive result shows that a reducing substance is present, but several can give it and the test only roughly measures the amount. A confirming laboratory test and clinical evidence are needed.",
        ["What else can give a positive result? What would confirm it?"]) }
    ]);
  })();

  // ------------------------------------------------------------ 3.4 blotting
  (function () {
    const key = "f173/3.4.blots";
    const lesson = {
      title: "Southern, Northern and Western blots: which molecule?",
      goal: "Match a blot to the molecule it detects, and say what electrophoresis and PCR contribute.",
      revision: 1, practice: "a3",
      explain: [
        "Electrophoresis separates molecules by size in a gel. A blot goes one step further: the separated molecules are transferred from the gel onto a membrane, where a labelled probe or antibody binds to one target and shows where it is.",
        "A Southern blot detects DNA, a Northern blot detects RNA and a Western blot detects protein. DNA and RNA are found with a labelled probe that pairs with the target sequence. Protein is found with a labelled antibody."
      ],
      takeHome: [
        "Southern: DNA. Northern: RNA. Western: protein.",
        "Electrophoresis separates by size; the blot then picks out one target on a membrane.",
        "PCR copies a small DNA sample so that enough is present to see on a gel."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "which", heading: "Which blot for which molecule?", paragraphs: [
        ...lesson.explain,
        "Choose by the molecule that answers the question. Whether a gene is present is a question about DNA. A transcript is evidence that the gene has been transcribed. A Western blot can show the protein is present, but a separate measurement is needed to show that it works.",
        "First check the reference. If a known positive sample gives no band, detection may have failed. Even with a working reference, a target present in very small amounts can fall below the detection limit."
      ], photos: () => [].concat(window.KeystoneCourseworkPhotos?.gel || []) },
      { type: "ask", id: "choose-blot", q: kit.choice("choose-blot", "Choose", "A laboratory wants to know whether muscle cells make a particular protein. Which technique fits best?", 2, [
        ["A Southern blot, because it detects DNA.", "A Southern blot shows the gene is present, not that the protein is made."],
        ["A Northern blot, because it detects RNA.", "A Northern blot shows the gene is transcribed, not that protein is present."],
        ["A Western blot, because it detects protein.", ""]
      ], "The question is about the protein itself, so a Western blot with a labelled antibody is the match.", ["Which molecule is the question about?"], "Revisit the paragraph on which blot detects which molecule.") },
      { type: "input", key: "pcr", heading: "Where PCR fits", paragraphs: [
        "A very small DNA sample, such as one from a crime scene, may give no visible bands on a gel. PCR (polymerase chain reaction) makes many copies of the chosen DNA region, so there is enough to see after electrophoresis. The detail of how PCR works is not needed here.",
        "Techniques differ in resolution, which is how well close sizes are told apart. A gel can separate fragments that differ in size, but fragments of very similar size may merge into one band."
      ] },
      { type: "ask", id: "why-pcr", q: kit.choice("why-pcr", "Explain", "Why is PCR often used before DNA gel electrophoresis on a tiny sample?", 0, [
        ["It makes many copies of the DNA so bands can be seen.", ""],
        ["It separates the DNA fragments by size.", "Separation by size is done by electrophoresis, not PCR."],
        ["It turns the DNA into protein so a Western blot can be used.", "PCR copies DNA. It does not make protein."]
      , ["It stains the DNA so that it can be seen.", "A stain is added separately; PCR copies the DNA."]], "PCR increases the amount of the target DNA. Electrophoresis then separates the copies by size.", ["Which step makes more DNA, and which step separates it?"], "Revisit the paragraph on PCR.") },
      { type: "ask", id: "western", heading: "Try it yourself", q: T.written(
        "A gel shows many protein bands. Explain why a Western blot is needed to show whether one particular protein is present.",
        ["The gel separates proteins by size only, so a band does not identify the protein.", "The proteins are transferred to a membrane.", "A labelled antibody binds only to the target protein, so only its band is shown."],
        "The gel only separates proteins by size, so a band does not show which protein it is. In a Western blot the proteins are moved to a membrane and a labelled antibody binds only to the target, showing its band.",
        ["What does a band tell you on its own? What picks out one protein?"]) }
    ]);
  })();

  // ------------------------------------------------------------ 3.5.1 titration
  (function () {
    const key = "f173/3.5.1.titration";
    const lesson = {
      title: "How does a titration find a concentration?",
      goal: "Use titration volumes to calculate a concentration, and choose an indicator or an instrument for the endpoint.",
      revision: 1, practice: "a3",
      explain: [
        "A titration finds the volume of one solution that exactly reacts with a known volume of another. A pipette measures a fixed volume, such as 25.0 cm³, into a flask. The solution of known concentration is added from a burette until the endpoint, when an indicator changes colour.",
        "The concentration of the unknown comes from moles. Moles = concentration (mol/dm³) × volume (dm³). The known solution is called a standard solution; it is made by dissolving a weighed mass and making it up to a known volume in a volumetric flask."
      ],
      takeHome: [
        "A pipette measures a fixed volume; a burette delivers a measured volume to the endpoint.",
        "Moles = concentration × volume in dm³. Use the reaction ratio to compare the two solutions.",
        "The indicator must change colour at the endpoint pH. A pH meter, thermometer or autotitrator can replace a colour change."
      ]
    };
    L[key] = lesson;
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "method", heading: "Running a titration", paragraphs: [
        lesson.explain[0],
        "Swirl the flask as the solution is added. Near the endpoint add it drop by drop. Repeat until two or more titres agree closely, and use only those in the mean. The titre is the volume delivered: subtract the initial burette reading from the final reading.",
        "Acids and alkalis can burn eyes and skin, so wear eye protection. Use a pipette filler, never your mouth. Reading the burette at the wrong eye level, or overshooting the endpoint, are common errors, and the burette reading itself has an uncertainty."
      ], photos: () => [
        meade("/assets/contributed-photos/titration-pipette-in-flask-with-reagent-bottles.webp", 720, 960,
          "A tall 25 cm³ pipette stands in a conical flask on a bench. Behind it are bottles with hazard symbols and a small dropper bottle.",
          "A pipette measures a fixed volume into a flask. The hazard symbols on the bottles show why eye protection is worn.", "Resized; no crop"),
        meade("/assets/contributed-photos/titration-swirled-pink-flask-under-burette.webp", 720, 960,
          "A hand swirls a conical flask holding a pink solution on a white tile, under the tip of a burette.",
          "The flask is swirled by hand under the burette tip. The solution in the flask is pink.", "Resized; no crop")
      ] },
      { type: "ask", id: "titres", q: kit.choice("titres", "Choose", "Four titres are 22.4, 21.1, 21.0 and 21.1 cm³. Which mean should be used?", 1, [
        ["21.4 cm³, the mean of all four.", "The first titre is far from the others. Include only titres that agree closely."],
        ["21.1 cm³, the mean of the three that agree.", ""],
        ["22.4 cm³, because it was done first.", "The first run is usually a rough trial and is not the best estimate."]
      , ["21.0 cm³, because it is the lowest value.", "The lowest titre is not more correct than the others that agree."]], "Titres within a small range of each other are used. The mean of 21.1, 21.0 and 21.1 is about 21.1 cm³.", ["Which results agree closely with each other?"], "Revisit the paragraph on repeating titrations.") },
      { type: "input", key: "calc", heading: "Calculating the concentration", paragraphs: [
        lesson.explain[1],
        "Worked example: 25.0 cm³ of sodium hydroxide of concentration 0.100 mol/dm³ needs 21.1 cm³ of hydrochloric acid, reacting 1 to 1. Moles of alkali = ⟦25.0|1000⟧ × 0.100 = 0.00250. Moles of acid are the same, so concentration = ⟦0.00250|0.0211⟧ = 0.118 mol/dm³.",
        "For a different reaction, use its mole ratio. If two moles of alkali react with each mole of acid, divide the alkali moles by two to find the acid moles. An overshot titre counts excess alkali as if it reacted and overestimates the acid concentration."
      ] },
      { type: "ask", id: "calc-check", q: kit.choice("calc-check", "Calculate", "20.0 cm³ of acid is neutralised by 25.0 cm³ of 0.100 mol/dm³ alkali, reacting 1 to 1. What is the acid concentration?", 2, [
        ["0.0800 mol/dm³", "That swaps the two volumes. Moles of alkali are divided by the acid volume."],
        ["0.100 mol/dm³", "The volumes differ, so the concentrations must differ."],
        ["0.125 mol/dm³", ""]
      , ["0.250 mol/dm³", "This is double the answer. Divide the moles of alkali by the volume of acid in dm³."]], "Moles of alkali = ⟦25.0|1000⟧ × 0.100 = 0.00250. Concentration of acid = ⟦0.00250|0.0200⟧ = 0.125 mol/dm³.", ["Find the moles of the known solution first."], "Revisit the worked example.") },
      { type: "input", key: "endpoint", heading: "Choosing an indicator or an instrument", paragraphs: [
        "An indicator is chosen so that it changes colour at the pH of the endpoint. A weak acid reacting with a strong alkali has an endpoint above pH 7, so an indicator that changes above pH 7, such as phenolphthalein, is suitable. One that changes colour well below pH 7 would change too early.",
        "A pH meter records pH as titrant is added. Look for the steepest change in pH and use smaller additions there to narrow the endpoint interval. A thermometer can track the heat released during neutralisation. When the temperature rises then falls, the peak indicates the endpoint region. An autotitrator adds the solution automatically and finds the endpoint. These are useful for coloured or cloudy samples, but cost more and need calibration."
      ] },
      { type: "ask", id: "instrument", heading: "Try it yourself", q: T.written(
        "A cloudy, coloured sample is to be titrated. Explain why a pH meter may suit it better than an indicator.",
        ["An indicator colour change is hard to see in a coloured or cloudy sample.", "A pH meter measures pH directly, so the endpoint does not depend on judging a colour.", "The meter needs calibrating and costs more."],
        "A colour change is hard to judge in a coloured or cloudy sample. A pH meter measures the pH directly, although it must be calibrated and costs more.",
        ["How is the endpoint found without looking at a colour?"]) }
    ]);
  })();
})();
