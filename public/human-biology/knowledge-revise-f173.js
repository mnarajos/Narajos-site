/* F173 Biomedical techniques Revise questions, written to claude/question-audit-checklist.md.
   Each question records:
   - source: the Learn input it tests ("f172/a2#square"), or "learn-gap: <spec ref>" where the
     Learn page does not yet teach the idea. Gap questions are kept; the Learn page is what needs
     extending (see docs/human-biology-curriculum/f172-learn-gaps.md).
   - cras: demand on Complexity, Resources, Abstractness and Strategy, each L, M or H.
   - support: recognise, complete, produce or transfer, so each area fades support in that order.
   Wrong options carry their own feedback. All are Level 3 drafts for teacher review; ids are stable. */
(function () {
  "use strict";
  const K = window.KeystoneHumanKnowledge;
  if (!K) return;
  // General skills from topic areas 4 and 5 (terms, data types, errors) sit with area 1. Writing the assessed investigation and report stays excluded.
  const base = (id, section, level, support, source, cras) => ({
    id: "f173-r-" + id, unit: "f173", area: Number(section[0]) > 3 ? 1 : Number(section[0]), section, level, support, source, cras,
    ...(source.startsWith("f173/3.5.2.colorimetry#") ? {catchup: "3.5.2.colorimetry"} : {}),
    ...(source.startsWith("f173/3.5.3.biosensors#") ? {catchup: "3.5.3.biosensors"} : {}),
    ...(id === "a3-strip" || source.startsWith("f173/3.1.strips#") ? {catchup: "3.1.strips"} : {}),
    ...(id === "a3-centrifuge" ? {catchup: "3.4.centrifugation"} : {}),
    ...(id === "a3-hplc" ? {catchup: "3.4.hplc"} : {}),
    ...(id === "a3-flow" ? {catchup: "3.4.flowcytometry"} : {}),
    ...(source.startsWith("f173/3.4.blots#") ? {catchup: "3.4.blots"} : {}),
    ...(source.startsWith("f173/3.4.electrophoresis#") ? {catchup: "3.4.electrophoresis"} : {}),
    ...(["a1-refpop", "a1-within", "a1-confound"].includes(id) ? {catchup: "1.3"} : {}),
    ...(section === "2.4" ? {catchup: "2.4.microbiology"} : {}),
    ...(source.startsWith("f173/4.3.recording#") ? {catchup: "4.3.recording"} : {}),
    ...(source.startsWith("f173/4.2.skills#") ? {catchup: "4.2.skills"} : {}),
    ...(source.startsWith("f173/5.1.errors#") ? {catchup: "5.1.errors"} : {}),
    ...(source.startsWith("f173/3.5.1.titration#") ? {catchup: "3.5.1.titration"} : {}),
    ...(source.startsWith("f173/2.5.immunoassays#") ? {catchup: "2.5.immunoassays"} : {}),
    ...(source.startsWith("f173/3.3.2.gcms#") ? {catchup: "3.3.2.gcms"} : {}),
    ...(source.startsWith("f173/2.3.haematology#") ? {catchup: "2.3.haematology"} : {}),
    ...(source.startsWith("f173/3.2.2.instruments#") ? {catchup: "3.2.2.instruments"} : {}),
    ...(source.startsWith("f173/3.2.1.cations#") ? {catchup: "3.2.1.cations"} : {}),
    ...(source.startsWith("f173/3.2.1.anions#") ? {catchup: "3.2.1.anions"} : {}),
    samAligned: false, knowledgeOnly: true
  });
  // Longer wording for one wrong option, so the correct answer is not given away by its length.
  const LONGER = {
      "a1-chem": "Histopathology, which looks at stained sections of tissue",
      "a2-confocal": "It uses a beam of electrons to see inside thin sections of tissue",
      "a2-elisa": "The patient is negative, because no colour appeared in their sample",
      "a2-asepsis": "To make the plates clean enough to reuse for the next patient's sample",
      "a3-strip": "Strips can never detect glucose, so the result must be wrong",
      "a3-ms": "The mass spectrometer separates the mixture before chromatography"
  };
  // Single choice: options are [text, feedback]; the correct option has empty feedback.
  const S = (id, section, level, support, source, cras, stem, options, explain, hintCue) => {
    if (LONGER[id]) options = options.map((o, i) => i === 1 ? [LONGER[id], o[1]] : o);
    let shift = 0;
    for (const ch of id) shift = (shift + ch.charCodeAt(0)) % options.length;
    const list = options.map((_, i) => options[(i + shift) % options.length]);
    const correct = list.findIndex(o => !o[1]);
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), {
      type: "single", stem, options: list.map(o => o[0]), optionFeedback: list.map(o => o[1] || null),
      correct, model: list[correct][0], explain, misconception: list.find(o => o[1])[1], hintCue
    }));
  };
  const X = (id, section, level, support, source, cras, rest) =>
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), rest));


  // ------------------------------------------------------------ Area 1 biomedical laboratories
  S("a1-chem", "1.1.2", "warmup", "recognise", "f173/a1#roles", "C:L R:M A:L S:L",
    "Which laboratory discipline would measure the urea concentration in a blood sample?",
    [["Clinical chemistry", ""],
     ["Histopathology", "Histopathology examines tissue, not substances dissolved in blood."],
     ["Virology", "Virology identifies viruses."],
     ["Cytology", "Cytology examines individual cells."]],
    "Clinical chemistry measures substances such as glucose and urea in blood and urine.", "Which discipline measures dissolved substances?");
  X("a1-match", "1.1.2", "core", "complete", "f173/a1#roles", "C:M R:M A:L S:L", {
    type: "match", stem: "Match each laboratory discipline to what it examines.",
    pairs: [["Haematology", "Blood cells and clotting"], ["Histopathology", "Pieces of tissue"], ["Transfusion science", "Blood matched for transfusion"], ["Virology", "Viruses"]],
    model: "Haematology: blood cells; histopathology: tissue; transfusion science: matching blood; virology: viruses.",
    explain: "Each discipline answers a different kind of question about a sample.",
    misconception: "Haematology and histopathology both start with h but study different things: blood and tissue.",
    hintCue: "Haem- refers to blood; histo- refers to tissue." });
  S("a1-anaemia", "1.1.2", "core", "recognise", "f173/a1#roles", "C:M R:M A:M S:L",
    "A patient is tired and pale. The doctor suspects too few red blood cells. Which discipline examines the sample first?",
    [["Haematology", ""],
     ["Microbiology", "Microbiology looks for microorganisms, not a shortage of red cells."],
     ["Histopathology", "A blood sample is examined, not a piece of tissue."],
     ["Immunology", "Immunology studies immune responses, not red-cell numbers."]],
    "Haematology counts and examines blood cells, so it would measure the red cells and haemoglobin.", "Which discipline counts blood cells?");
  S("a1-integrity", "1.2", "core", "recognise", "f173/a1#samples", "C:M R:M A:M S:L",
    "A sample arrives with no patient name on the tube. What should the laboratory do?",
    [["Reject it and ask for a new labelled sample", ""],
     ["Test it and add the name later from memory", "Guessing the owner risks giving a result to the wrong patient."],
     ["Test it and report the result to every ward", "An unidentified result cannot be safely matched to a patient."],
     ["Freeze it until someone claims it", "An unlabelled sample cannot be matched safely, however long it is stored."]],
    "Unlabelled samples cannot be matched to a patient, so they are rejected and a new sample is collected.", "Could the result be matched safely?");
  S("a1-delay", "1.2", "apply", "produce", "f173/a1#samples", "C:M R:M A:M S:M",
    "Two glucose samples come from the same patient at the same time. One is tested at once and one after a long delay without fluoride. Which result is expected?",
    [["The delayed sample shows lower glucose", ""],
     ["The delayed sample shows higher glucose", "Cells in the sample continue to use glucose after collection."],
     ["Both give exactly the same result", "Glucose is used by the cells during the delay."],
     ["The delayed sample shows no glucose at all", "Glucose falls with time but does not usually reach zero."]],
    "Without fluoride, cells keep respiring and use glucose, so the delayed sample reads lower.", "What do the cells in the tube keep doing?");
  S("a1-potassium", "1.2", "apply", "produce", "f173/a1#samples", "C:H R:M A:M S:M",
    "A blood sample was shaken hard and many red cells burst. Which result is most likely to be falsely high?",
    [["Potassium", ""],
     ["Glucose", "Glucose is not the result normally raised by red-cell haemolysis; cell metabolism can lower its measured level."],
     ["White cell count", "Bursting red cells does not increase the number of white cells."],
     ["Platelet count", "Red-cell damage does not add platelets."]],
    "Red cells contain a lot of potassium. When they burst, it enters the plasma and raises the measured level.", "What do red cells contain a lot of?");
  // F173 1.3: fictional measurements and limits for independent interpretation.
  X("reference-limit", "1.3", "apply", "produce", "f173/1.3#groups", "C:M R:M A:L S:M", {
    catchup: "1.3", type: "number", stem: "A fictional marker has reference intervals of 12–28 units/L at ages 18–30 and 18–38 at ages 60–75. A 68-year-old has 41 units/L. By how much does this exceed the relevant upper limit?",
    correct: 3, tolerance: 0, answerUnit: "units/L", model: "3 units/L", explain: "At age 68, use the 60–75 interval. Its upper limit is 38 units/L, so the difference is 41 − 38 = 3 units/L.",
    misconception: "Using the younger group's upper limit gives 13 units/L.", hintCue: "Match the age before choosing a limit." });
  X("reference-outside", "1.3", "apply", "produce", "f173/1.3#variation", "C:M R:M A:L S:M", {
    catchup: "1.3", type: "number", stem: "An interval covers the middle 95% of healthy reference results. In another 240 healthy people from the same population, about how many results would you expect outside either limit in total?",
    correct: 12, tolerance: 0, answerUnit: "results", model: "About 12 results", explain: "About 5% fall outside the interval. 240 × 0.05 = 12 across both tails together.",
    misconception: "Six would be the expected number in just one tail of this central interval.", hintCue: "What proportion lies outside the middle 95%?" });
  X("reference-between", "1.3", "core", "produce", "f173/1.3#variation", "C:L R:L A:L S:L", {
    catchup: "1.3", type: "short", stem: "Ten volunteers each provide one morning sample. Name the type of biological variation between their results.",
    accepted: ["inter-individual variation", "interindividual variation", "inter individual variation", "inter-individual", "interindividual", "between-person variation", "between person variation", "between-individual variation", "between individuals", "variation between individuals", "variation between people", "inter-individual variability", "between-person variability"],
    model: "Inter-individual (between-person) variation", explain: "Each result comes from a different volunteer. Repeated results from one volunteer could instead show within-person variation.",
    misconception: "A common collection time does not make the samples come from one person.", hintCue: "How many individuals contributed results?" });
  X("reference-timing", "1.3", "apply", "transfer", "f173/1.3#variation", "C:M R:M A:M S:M", {
    catchup: "1.3", type: "written", stem: "A hormone usually falls during the day. A person's afternoon reading after starting treatment is lower than their morning reading before treatment. Explain how to make a fairer comparison.",
    markPoints: ["Time of day could account for some or all of the decrease.", "Compare measurements taken at the same time of day before and during treatment."],
    markNotes: [{accept:["a daily rhythm could produce the fall"],notEnough:["there was a change"]},{accept:["compare morning readings at both visits"],notEnough:["use the same person"]}],
    model: "A fall is expected from morning to afternoon even without treatment. Compare readings collected at matching times at the two stages. That reduces this source of variation.",
    explain: "Pairing the person controls differences between people. Matching the time addresses variation within that person.", misconception: "A lower second result alone cannot isolate a treatment effect.", hintCue: "What changed alongside treatment?" });
  X("reference-trend", "1.3", "apply", "transfer", "f173/1.3#groups", "C:M R:M A:M S:M", {
    catchup: "1.3", type: "written", stem: "A person's marker rises from 18 to 29 units/L under comparable conditions. Both results lie within the fictional reference interval of 15–32 units/L. Interpret the change in relation to the reference interval.",
    markPoints: ["Both values fall within the population interval.", "The person's measured value increased, but two results cannot establish why."],
    markNotes: [{accept:["neither reading crosses a reference limit"],notEnough:["there is no change"]},{accept:["an increase of 11 units/L with uncertain cause"],notEnough:["the person definitely has a disorder"]}],
    model: "The measured value rose by 11 units/L. Both readings are typical of the reference population. Previous or repeat results could help judge whether this change is unusual for this person.",
    explain: "A population comparison and a comparison with a person's previous result answer different questions.", misconception: "Two values inside the interval can still differ substantially.", hintCue: "Compare the two readings with each other as well as with the limits." });
  X("reference-missing", "1.3", "apply", "transfer", "f173/1.3#groups", "C:M R:M A:M S:M", {
    catchup: "1.3", type: "written", stem: "A laboratory gives separate intervals for children under 10 and adults over 20. Explain what extra reference information you need to interpret a 15-year-old's result.",
    markPoints: ["Neither supplied interval includes age 15.", "An appropriate interval for adolescents measured using the same method is needed."],
    markNotes: [{accept:["the adolescent is outside both reference groups"],notEnough:["choose the nearer age group"]},{accept:["reference data for a group covering age 15 under comparable conditions"],notEnough:["average the two upper limits"]}],
    model: "Ask for an interval validated for an age group that includes 15-year-olds using this measurement method. The two supplied intervals do not establish typical values during adolescence.",
    explain: "Averaging two age groups assumes a pattern that the data do not show.", misconception: "An age between the two groups need not have limits halfway between theirs.", hintCue: "Does either group actually include this patient?" });
  X("reference-repeat", "1.3", "apply", "transfer", "f173/1.3#variation", "C:M R:M A:M S:M", {
    catchup: "1.3", type: "written", stem: "A lab measures the same stored sample five times. A student uses the spread to describe day-to-day variation in the patient. Explain the problem and describe a suitable comparison.",
    markPoints: ["Repeat measurements of one sample cannot show biological changes between days.", "Collect separate samples from the same person on different days under comparable conditions."],
    markNotes: [{accept:["repeat readings assess measurement variation"],notEnough:["five is too few"]},{accept:["compare fresh samples from the same individual at matched times"],notEnough:["test the stored sample again"]}],
    model: "The stored sample represents one collection. Its repeated readings can show measurement variation. To investigate day-to-day change, compare fresh samples collected from that person under matched conditions on different days.",
    explain: "Separate collection occasions are needed to observe variation within a person over time.", misconception: "Repeating a reading is different from repeating a collection.", hintCue: "How many collection occasions are represented?" });
  S("a1-refpop", "1.3", "core", "recognise", "f173/a1#reference", "C:M R:M A:M S:L",
    "Why is a reference range calculated from many healthy people rather than one?",
    [["Values vary between healthy people", ""],
     ["One person gives a more accurate range", "One measurement cannot establish a reliable population range."],
     ["Healthy people all have the same value", "Values differ between healthy people, which is why a range is needed."],
     ["The range must include people with the disease", "A reference range describes healthy people."]],
    "Healthy people differ, so many are measured to find the spread of typical values.", "Do healthy people all have the same value?");
  S("a1-within", "1.3", "apply", "produce", "f173/a1#reference", "C:M R:M A:H S:M",
    "A healthy person's result differs on two mornings a week apart. Which explanation fits best?",
    [["Values vary within one person from day to day", ""],
     ["The laboratory must have made an error both times", "Small day-to-day changes are expected, not proof of an error."],
     ["The person has developed a disease", "Day-to-day variation occurs in healthy people too."],
     ["Reference ranges are only for children", "Ranges exist for all ages."]],
    "Results vary within one person over time as well as between people, so small changes are expected.", "Is one person's value fixed?");
  S("a1-confound", "1.3", "apply", "produce", "f173/a1#reference", "C:H R:H A:H S:M",
    "A study compares haemoglobin in two diet groups. The groups also differ in their proportions of men and women. Why is a difference in mean haemoglobin hard to interpret?",
    [["The sex distribution could contribute to the difference attributed to diet", ""],
     ["Using means removes any effect of the different sex distributions", "A mean still reflects the mix of people contributing to it."],
     ["A larger sample with the same imbalance would isolate the effect of diet", "A larger sample can retain the same systematic difference between groups."],
     ["Using the same laboratory method would account for the sex imbalance", "Matching methods helps control measurement differences. It does not match the populations."]],
    "Sex can affect typical haemoglobin levels. The two means alone cannot separate its contribution from any contribution made by diet.", "Which factors differ between the groups?");
  X("reference-stress", "1.3", "apply", "transfer", "f173/1.3#variation", "C:M R:M A:M S:M", {
    catchup: "1.3", type: "written", stem: "Stress and eating can both raise a particular marker. A volunteer is calm before eating and stressed when the higher reading is taken after eating. Explain whether these readings establish an effect of food.",
    markPoints: ["The change could reflect eating, stress or both.", "Compare before- and after-food readings at comparable stress levels to investigate the food effect."],
    markNotes: [{accept:["the two influences cannot be separated here"],notEnough:["food raised it"]},{accept:["repeat the comparison with stress held similar"],notEnough:["collect more readings under the same confounded conditions"]}],
    model: "The rise is consistent with a food effect, but stress changed too. Comparing before- and after-food readings when stress is similar would make the food effect easier to interpret.",
    explain: "Measurements from the same person can still be affected by two changing conditions.", misconception: "Following the same person does not automatically control their environment.", hintCue: "Which conditions would need to stay comparable?" });
  X("a1-written", "1.2", "stretch", "transfer", "f173/a1#samples", "C:H R:M A:H S:H", {
    type: "written", stem: "A urine sample for a microbiology culture is left at room temperature overnight before testing. Explain why the result may be misleading and what should be done.",
    markPoints: ["Bacteria in the sample multiply at room temperature, so the count rises.", "A high count could suggest an infection that the patient does not have.", "A new sample should be collected and tested promptly or kept cold."],
    model: "Bacteria multiply overnight, so the count may suggest an infection that is not present; a fresh sample should be tested promptly or refrigerated.",
    explain: "Delay changes the sample, so the result describes the sample, not the patient.",
    misconception: "Do not credit 'the bacteria die' — at room temperature they usually multiply.",
    hintCue: "What do bacteria do at room temperature over a night?" });

  // ------------------------------------------------------------ Area 2 cells and microscopy
  // Independent practice for the graticule lesson (F173 §2.1).
  X("graticule-intervals", "2.1", "warmup", "produce", "f173/2.1.calibration#worked", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "A cell extends from eyepiece mark 6 to mark 21. How many eyepiece units span the cell?",
    correct: 15, tolerance: 0, answerUnit: "eyepiece units", model: "15 eyepiece units",
    explain: "21 − 6 = 15 intervals. Counting both labelled ends as divisions adds one extra unit.", misconception: "Counting both end marks gives 16 marks across 15 intervals.", hintCue: "What distance separates the two readings?" });
  X("graticule-stage-span", "2.1", "apply", "produce", "f173/2.1.calibration#worked", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "Each stage micrometer division is 0.01 mm. Find the distance in µm from stage mark 2 to mark 9.",
    correct: 70, tolerance: 0, answerUnit: "µm", model: "70 µm",
    explain: "Seven divisions span 0.07 mm. Multiplying by 1000 gives 70 µm.", misconception: "A division of 0.01 mm is 10 µm, not 0.01 µm.", hintCue: "Convert the distance after finding the number of intervals." });
  X("graticule-factor", "2.1", "apply", "produce", "f173/2.1.calibration#worked", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "Use the aligned scales to find the length of one eyepiece unit in µm.",
    figure: {src: "/human-biology/f173-graticule-scales.svg", width: 320, height: 178,
      alt: "Two horizontal scales. Eyepiece marks 10, 15 and 20 align with stage marks 2, 4 and 6 respectively. Each stage division represents 10 µm."},
    correct: 4, tolerance: 0, answerUnit: "µm", model: "4 µm",
    explain: "Eyepiece marks 10 to 20 span stage marks 2 to 6. Four stage divisions cover 40 µm, so one eyepiece unit represents 40 ÷ 10 = 4 µm.", misconception: "Dividing the eyepiece span by the stage length gives units per µm, the reciprocal of the required factor.", hintCue: "Which scale gives the known length?" });
  X("graticule-width", "2.1", "apply", "produce", "f173/2.1.calibration#worked", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "At this objective, 1 eyepiece unit represents 1.5 µm. A nucleus extends from eyepiece mark 14 to mark 22. Find its width in µm.",
    correct: 12, tolerance: 0, answerUnit: "µm", model: "12 µm",
    explain: "The nucleus spans 8 units. Multiplying by 1.5 gives 12 µm.", misconception: "The final eyepiece reading includes the distance before the nucleus starts.", hintCue: "Use the difference between the edge readings." });
  X("graticule-check-scale", "2.1", "apply", "produce", "f173/2.1.calibration#worked", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "A reference line is 90 µm long. A student uses a calibration of 3 µm per eyepiece unit. If the calibration is correct, how many eyepiece units should the line span?",
    correct: 30, tolerance: 0, answerUnit: "eyepiece units", model: "30 eyepiece units",
    explain: "90 ÷ 3 = 30 units. Multiplication converts in the opposite direction.", misconception: "The question asks for an eyepiece count, so divide the known length by the length per unit.", hintCue: "How many lengths of 3 µm fit into the reference line?" });
  X("graticule-edge-bound", "2.1", "apply", "produce", "f173/2.1.calibration#reading-range", "C:M R:M A:L S:M", {
    catchup: "2.1.calibration", type: "number", stem: "A cell spans 20 eyepiece units. Each of its two edge readings could be out by 0.5 unit. Treat the calibration of 2 µm per unit as exact. What is the largest possible width in µm?",
    correct: 42, tolerance: 0, answerUnit: "µm", model: "42 µm",
    explain: "The span is largest when the two edges move apart. (20 + 0.5 + 0.5) × 2 = 42 µm.", misconception: "Allowing for just one edge understates the possible width.", hintCue: "Which way would each edge move to give the widest span?" });
  X("graticule-reference", "2.1", "core", "produce", "f173/2.1.calibration#scales", "C:M R:M A:M S:M", {
    catchup: "2.1.calibration", type: "written", stem: "Describe the scale that provides a known length for microscope calibration and explain why it is needed.",
    markPoints: ["The stage micrometer has divisions of known physical length.", "Matching a span on it to the eyepiece divisions gives those divisions a length at the chosen objective."],
    model: "The stage micrometer has divisions of known physical length. Matching a span on it to the eyepiece divisions gives those divisions a length at the chosen objective.", explain: "The eyepiece divisions alone give a count. Their physical length depends on the objective.",
    misconception: "The spacing of marks seen in the eyepiece does not specify their length on the specimen.", hintCue: "Which scale goes on the microscope stage?" });
  X("graticule-alignment", "2.1", "apply", "produce", "f173/2.1.calibration#scales", "C:M R:M A:M S:M", {
    catchup: "2.1.calibration", type: "written", stem: "The zero marks on the stage and eyepiece scales do not line up. Two other pairs of marks coincide. Explain how to use them for calibration.",
    markPoints: ["Use the two coincident pairs as the start and end of the same span.", "Divide the known stage length between them by the number of eyepiece intervals in that span."],
    model: "Use the two coincident pairs as the start and end of the same span. Divide the known stage length between them by the number of eyepiece intervals in that span.", explain: "Zero marks need not coincide. Both scales must describe the same span.",
    misconception: "A single coincident pair gives a position, not a length.", hintCue: "What do two coincident pairs let you compare?" });
  X("graticule-objective", "2.1", "apply", "produce", "f173/2.1.calibration#scales", "C:M R:M A:M S:M", {
    catchup: "2.1.calibration", type: "written", stem: "A student changes to a higher-power objective. The same cell takes up more eyepiece units. Explain how reusing the old factor would affect the calculated width.",
    markPoints: ["The calculated width will be too large.", "At higher power each eyepiece unit spans a shorter specimen distance. The old factor assigns too many micrometres to every unit."],
    model: "The calculated width will be too large. At higher power each eyepiece unit spans a shorter specimen distance. The old factor assigns too many micrometres to every unit.", explain: "The physical width of the cell stays the same when its image is enlarged.",
    misconception: "Keeping the same eyepiece does not preserve its calibration after the objective changes.", hintCue: "Does each unit cover more or less of the specimen now?" });
  X("graticule-bias", "2.1", "apply", "produce", "f173/2.1.calibration#reading-range", "C:M R:M A:M S:M", {
    catchup: "2.1.calibration", type: "written", stem: "Repeat measurements of a reference line agree closely, but their mean is twice its known length. Explain why taking more repeats may leave the discrepancy and describe one calibration check.",
    markPoints: ["Close repeats can share the same incorrect conversion factor. Averaging preserves that bias.", "Check the factor against a stage micrometer at the objective used, or check the stage units and the interval counts used to calculate it."],
    model: "Close repeats can share the same incorrect conversion factor. Averaging preserves that bias. Check the factor against a stage micrometer at the objective used, or check the stage units and the interval counts used to calculate it.", explain: "Agreement between repeats describes repeatability. It does not establish that the length scale is correct.",
    misconception: "More readings cannot correct a factor that doubles every converted length.", hintCue: "Which part of the calculation is shared by every repeat?" });

  S("a2-confocal", "2.1", "core", "recognise", "f173/a2#fluorescence", "C:M R:M A:M S:L",
    "What is the main advantage of a confocal microscope?",
    [["It gives sharp images from one thin plane that can be stacked into 3D", ""],
     ["It uses electrons to see inside thin sections", "That describes TEM."],
     ["It shows the surface topography of a specimen coated in a thin metal layer", "That describes SEM."],
     ["It needs no light at all, because it detects heat given off by the cells", "Confocal microscopes use laser light."]],
    "A pinhole collects light from one plane, so each optical section is sharp and they can be stacked.", "What does the pinhole do?");
  S("a2-cytology", "2.2.1", "core", "recognise", "f173/a2#preparing", "C:M R:M A:M S:L",
    "Cells brushed from the surface of the cervix are examined on a slide. What kind of sample is this?",
    [["An exfoliative cytology sample", ""],
     ["A tissue biopsy for histopathology", "Brushed cells are loose cells, not a piece of tissue."],
     ["A blood film", "The cells come from the cervix, not blood."],
     ["A microbiology culture", "The cells are examined directly, not grown."]],
    "Cells shed or brushed from a surface are exfoliative samples examined in cytology.", "Loose cells or a piece of tissue?");
  X("a2-prep-order", "2.2.2", "core", "complete", "f173/a2#preparing", "C:M R:M A:M S:M", {
    type: "order", stem: "Put the steps for preparing a tissue biopsy for light microscopy in order.",
    items: ["Fix the tissue to preserve it", "Cut thin sections", "Stain the sections", "Mount and examine under the microscope"],
    model: "Fix → section → stain → mount and examine",
    explain: "Fixing preserves the tissue, thin sections let light through, and stains add contrast.",
    misconception: "Staining before sectioning would not let stain reach every cell evenly.",
    hintCue: "What must happen before the tissue can be cut cleanly?" });
  S("a2-fbc", "2.3", "apply", "produce", "f173/2.3.haematology#counts", "C:M R:H A:M S:M",
    "A full blood count shows haemoglobin below the reference range. Which symptom would this most likely help explain?",
    [["Tiredness, because less oxygen is carried", ""],
     ["Fever, because white cells are high", "The result concerns haemoglobin, not white cells."],
     ["Easy bruising, because platelets are high", "Bruising may be linked to abnormal platelet function or low platelet numbers; this result reports haemoglobin instead."],
     ["High blood glucose", "Glucose is measured separately by clinical chemistry."]],
    "Haemoglobin carries oxygen, so a low level reduces oxygen delivery and can cause tiredness.", "What does haemoglobin do?");
  S("a2-elisa", "2.5", "apply", "produce", "f173/2.5.immunoassays#results", "C:H R:H A:H S:M",
    "An antibody test gives no colour for a patient sample and no colour for the positive control. What should be concluded?",
    [["The test run is invalid and must be repeated", ""],
     ["The patient is negative", "Without a working positive control, a negative result cannot be trusted."],
     ["The patient is positive", "No colour appeared for the patient sample."],
     ["The antibody binds every molecule", "Antibodies bind specific molecules."]],
    "The positive control shows the test can detect the target. If it fails, no result from that run is reliable.", "What should the positive control show?");
  S("a2-asepsis", "2.4", "core", "recognise", "f173/a2#preparing", "C:M R:H A:M S:L",
    "Why are used culture plates sterilised before disposal?",
    [["To kill microorganisms so they cannot infect people or spread", ""],
     ["To make the plates reusable for the next patient", "Plates are disposed of, not reused."],
     ["To improve the growth of colonies", "A used plate is going to be disposed of; preparing colonies for further growth is not the aim."],
     ["To remove the patient's name", "Labels are not the reason for sterilising."]],
    "Cultures may contain large numbers of pathogens, so they are sterilised to protect staff and others.", "What could be on the plates?");

  // ------------------------------------------------------------ Area 3 testing biological molecules
  S("a3-iodine", "3.3.1", "warmup", "recognise", "f173/a3#tests", "C:L R:M A:L S:L",
    "Which result shows that starch is present?",
    [["Iodine solution turns blue-black", ""],
     ["Biuret reagent turns purple", "Biuret detects protein."],
     ["Benedict's reagent turns brick-red", "Benedict's detects reducing sugars."],
     ["A cloudy white layer forms", "That is the emulsion test for lipids."]],
    "Iodine turns from orange-brown to blue-black with starch.", "Which reagent is used for starch?");
  X("a3-sort", "3.3.1", "core", "complete", "f173/a3#tests", "C:M R:M A:L S:L", {
    type: "match", stem: "Match each test to the molecule it detects.",
    pairs: [["Benedict's reagent, heated", "Reducing sugar"], ["Biuret reagent", "Protein"], ["Iodine solution", "Starch"], ["Emulsion test", "Lipid"]],
    model: "Benedict's: reducing sugar; Biuret: protein; iodine: starch; emulsion: lipid.",
    explain: "Each reagent gives a colour or appearance change with one type of molecule.",
    misconception: "Benedict's and Biuret both start blue; Benedict's needs heating and detects reducing sugar.",
    hintCue: "Biuret detects the peptide bonds in protein." });
  S("a3-strip", "3.1", "apply", "produce", "f173/a3#tests", "C:M R:M A:M S:M",
    "A urine reagent strip shows glucose. Why is a laboratory blood test still done?",
    [["To assess blood glucose control after a positive urine screen", ""],
     ["Strips can never detect glucose", "A urine reagent strip can detect glucose; the result is not automatically wrong."],
     ["Urine glucose proves diabetes on its own, so no other test is needed", "Urine glucose alone is insufficient to establish a diagnosis."],
     ["The strip changes colour at random, so it cannot be relied on at all", "Strips react to the analyte, but they are less precise."]],
    "The strip detected glucose in urine. An appropriate blood test provides different evidence about blood glucose control.", "How precise is a strip?");
  X("a3-rf", "3.4", "apply", "produce", "f173/a3#worked", "C:M R:M A:M S:M", {
    type: "number", stem: "A spot moves 3.6 cm from the baseline and the solvent front moves 9.0 cm. Calculate the Rf value.",
    correct: 0.4, tolerance: 0.005, answerUnit: "", model: "0.40",
    explain: "Rf = ⟦distance moved by spot|distance moved by solvent front⟧ = ⟦3.6|9.0⟧ = 0.40.",
    misconception: "Dividing the solvent front by the spot distance gives 2.5, which is upside down.",
    hintCue: "Divide the smaller distance by the larger." });
  X("a3-predict-spot", "3.4", "apply", "produce", "f173/a3#worked", "C:M R:M A:M S:M", {
    type: "number", stem: "A reference dye has an Rf of 0.65 in this solvent. The solvent front travels 80 mm from the baseline. How far from the baseline would you expect the centre of the dye spot to be?",
    correct: 52, tolerance: 0.01, answerUnit: "mm", model: "52 mm",
    explain: "Rf = ⟦spot distance|solvent-front distance⟧. Multiply both sides by the solvent-front distance: 0.65 × 80 mm = 52 mm.",
    misconception: "Dividing 80 by 0.65 would put the spot beyond the solvent front.",
    hintCue: "What fraction of the solvent-front distance does the spot travel?" });
  X("a3-overlapping-standards", "3.4", "apply", "transfer", "f173/a3#worked", "C:M R:M A:M S:M", {
    type: "written", stem: "On one chromatogram, two different reference dyes give spots at the same height. A sample gives one spot at that height. Could this result distinguish a sample containing just one dye from a mixture of both? Explain.",
    markPoints: ["Both dyes travelled the same distance in this solvent.", "If both were present, their spots could overlap and appear as one. One spot is compatible with either dye alone or both together."],
    model: "No. The reference dyes reached the same height. In a mixture, their spots could lie on top of one another, so one visible spot cannot distinguish the possibilities.",
    explain: "Compare the references with each other as well as with the sample. A solvent that separates these two references could help distinguish them.",
    misconception: "Counting visible spots can underestimate the number of substances present.",
    hintCue: "Where would each dye appear if both were in the sample?" });
  S("a3-ms", "3.3.2", "apply", "produce", "f173/3.3.2.gcms#identify", "C:H R:H A:H S:M",
    "Why is gas chromatography often followed by mass spectrometry when testing a blood sample for a drug?",
    [["The mass spectrometer helps identify each separated substance", ""],
     ["The mass spectrometer separates the mixture first", "Chromatography separates; the mass spectrometer identifies."],
     ["Mass spectrometry counts blood cells", "It detects ions by mass-to-charge ratio."],
     ["Gas chromatography cannot separate mixtures", "Separation is what gas chromatography does."]],
    "The column separates components. A mass spectrum can then be compared with reference spectra to support identification.", "Which method separates and which identifies?");
  X("a3-written", "3.4", "stretch", "transfer", "f173/a3#separation", "C:H R:M A:H S:H", {
    type: "written", stem: "A forensic scientist compares DNA from a crime scene with DNA from a suspect using gel electrophoresis. Explain how the fragments are separated and why a matching pattern does not on its own prove guilt.",
    markPoints: ["An electric field moves the DNA fragments through the gel.", "Smaller fragments move further, so fragments separate by size into bands.", "A match shows the DNA could have come from the suspect, but other evidence is needed to show how it got there."],
    model: "Fragments move through the gel in an electric field and separate by size; a match links DNA to a person but not how or when it got to the scene.",
    explain: "Electrophoresis separates by size. A match is evidence of a source, not of an action.",
    misconception: "Do not credit 'larger fragments move further' — smaller fragments move further.",
    hintCue: "Which fragments travel furthest, and what does a match actually show?" });

  // ---- NEA gap fixes (21 Dec): chemical tests, blotting and titration (specification 3.3.1, 3.4, 3.5.1)
  S("a3-benedict-negative", "3.3.1", "core", "produce", "f173/3.3.1.tests#sugars", "C:M R:M A:M S:M",
    "A urine sample is heated with Benedict's reagent and stays blue. Which conclusion is correct?",
    [["No reducing sugar was detected at the sensitivity of this test", ""],
     ["There is definitely no sugar of any kind in the urine", "A negative result for one category of sugar does not rule out every kind."],
     ["The reagent has turned positive for protein", "Biuret detects protein; Benedict's does not."],
     ["The sample must be starch, so it needs iodine", "A blue Benedict's result does not by itself identify starch."]],
    "Benedict's turns from blue to green, yellow, orange or brick-red as reducing sugar increases. Blue means none detected, not none present.", "What does the test detect, and how sensitive is it?");
  S("a3-fehling-aldehyde", "3.3.1", "core", "recognise", "f173/3.3.1.tests#sugars", "C:M R:M A:M S:L",
    "Fehling's test on a sample gives a brick-red precipitate. What does this show?",
    [["A reducing sugar or aldehyde is present", ""],
     ["A lipid is present", "Lipids are detected by the emulsion test or Sudan III."],
     ["A protein is present", "Protein turns biuret reagent purple."],
     ["Starch is present", "Starch turns iodine blue-black."]],
    "Fehling's and Benedict's reagents are reduced by aldehydes and reducing sugars, forming a brick-red copper(I) oxide precipitate.", "Which compounds reduce copper(II) ions?");
  S("a3-lipid-tests", "3.3.1", "core", "produce", "f173/3.3.1.tests#lipids", "C:M R:M A:M S:M",
    "A sample is shaken with ethanol, then water is added. A cloudy white layer forms. A Sudan III test on another portion would show what?",
    [["Red-stained lipid droplets", ""],
     ["A blue-black colour", "Blue-black is iodine with starch."],
     ["No stain, because Sudan III detects sugars", "Sudan III is a fat-soluble dye; it is not used to detect sugars."],
     ["A purple solution", "Purple is the biuret test for protein."]],
    "A cloudy emulsion shows lipid. Sudan III dissolves in lipid and stains it red, so both tests point to the same compound.", "What does Sudan III dissolve in?");
  X("blot-dna", "3.4", "core", "produce", "f173/3.4.blots#which", "C:L R:L A:L S:L", {
    type: "short", stem: "Which blot detects fragments containing a particular DNA sequence?",
    accepted: ["Southern", "Southern blot", "Southern blotting"], model: "Southern blot",
    explain: "A complementary probe detects the DNA sequence.", misconception: "A Northern blot detects RNA.", hintCue: "Which blot tests the gene itself?" });
  X("blot-antibody", "3.4", "core", "produce", "f173/3.4.blots#which", "C:L R:L A:L S:L", {
    type: "short", stem: "What type of recognition molecule binds the target protein on a Western blot?",
    accepted: ["antibody", "antibodies", "primary antibody", "specific antibody", "labelled antibody", "labeled antibody"], model: "An antibody",
    explain: "An antibody recognises part of the protein. The detected signal marks its position.", misconception: "Base pairing is used to recognise nucleic acid sequences.", hintCue: "What can bind a specific antigen?" });
  X("blot-stage", "3.4", "core", "complete", "f173/3.4.blots#which", "C:M R:M A:L S:L", {
    type: "order", stem: "Order these stages to show how a blot reveals a particular molecule in a mixture.",
    items: ["Separate the molecules in a gel", "Transfer the separated pattern onto a membrane", "Allow a detector to bind its target", "Record the signal from the bound detector"],
    model: "Separate → transfer → bind → record.", explain: "Transfer preserves the band positions so the signal can be linked to a separated band.",
    misconception: "Transfer alone does not identify the target.", hintCue: "When is the band pattern established?" });
  X("blot-probe", "3.4", "core", "produce", "f173/3.4.blots#which", "C:M R:L A:M S:L", {
    type: "written", stem: "Explain how a labelled nucleic acid probe picks out one sequence among many on a membrane.",
    markPoints: ["The probe binds by complementary base pairing.", "Its label gives a detectable signal where the probe has bound."],
    markNotes: [{accept:["matching complementary bases"],notEnough:["it sticks"]},{accept:["the label reveals the position"],notEnough:["the membrane makes a copy"]}],
    model: "Bases in the probe pair with complementary bases in the target sequence. The label makes the position of the bound probe detectable.",
    explain: "Complementarity accounts for binding. The label accounts for detection.", misconception: "The label itself does not select the sequence.", hintCue: "What determines which sequence binds?" });
  X("blot-comigration", "3.4", "apply", "transfer", "f173/3.4.blots#which", "C:M R:M A:M S:M", {
    type: "written", stem: "Two proteins migrate the same distance in a gel. Explain how a Western blot could show whether one particular protein is present there.",
    markPoints: ["Band position alone cannot distinguish the two proteins.", "An antibody specific to the protein can give a signal at that position after transfer."],
    markNotes: [{accept:["similar migration need not mean identical protein"],notEnough:["there is one band"]},{accept:["target-specific antibody binding on the membrane"],notEnough:["compare the band heights again"]}],
    model: "Either protein could account for a band at that position. After transfer, an antibody that recognises the target can reveal whether the target contributes to that band.",
    explain: "The antibody adds evidence about identity to the separation evidence.", misconception: "A visible band can contain more than one protein.", hintCue: "What information does an antibody add?" });
  X("blot-transcript", "3.4", "apply", "transfer", "f173/3.4.blots#which", "C:M R:M A:M S:M", {
    type: "written", stem: "Both samples contain a gene. Only sample B gives a Northern blot signal for its RNA. Describe what this result shows about B and what it leaves uncertain about A.",
    markPoints: ["The target RNA was detected in B.", "RNA in A might be absent or below the detection limit."],
    markNotes: [{accept:["there is evidence of transcription in B"],notEnough:["only B has the gene"]},{accept:["failure to detect RNA is not proof of zero RNA"],notEnough:["A definitely never transcribed the gene"]}],
    model: "The target transcript was detected in B. No transcript was detected in A, but an amount below the detection limit could give that result.",
    explain: "Both samples already have evidence for the DNA.", misconception: "Silence on an RNA blot does not show that the DNA is missing.", hintCue: "What molecule made the signal?" });
  X("blot-function", "3.4", "apply", "transfer", "f173/3.4.blots#which", "C:M R:M A:M S:M", {
    type: "written", stem: "An antibody detects an enzyme on a Western blot. Explain why this result alone cannot show that the enzyme catalyses its reaction.",
    markPoints: ["The antibody detected the enzyme protein.", "The blot did not measure substrate conversion or product formation."],
    markNotes: [{accept:["presence of the target protein"],notEnough:["a band is visible without saying what it represents"]},{accept:["a separate activity measurement is needed"],notEnough:["repeat the same blot"]}],
    model: "The signal supports the presence of the enzyme protein. To establish activity, evidence is needed that it catalyses substrate conversion. Antibody binding does not measure that.",
    explain: "Amount of protein and enzyme activity answer different questions.", misconception: "Detection does not establish function.", hintCue: "What change would give evidence of catalysis?" });
  X("blot-amplification", "3.4", "apply", "transfer", "f173/3.4.blots#why-pcr", "C:M R:M A:M S:M", {
    type: "written", stem: "A student says PCR and a Southern blot do the same job because both involve a particular DNA sequence. Compare their purposes.",
    markPoints: ["PCR increases the number of copies of a target DNA region.", "A Southern blot detects fragments containing the sequence on a membrane."],
    markNotes: [{accept:["amplifies the chosen DNA"],notEnough:["makes a signal"]},{accept:["a probe locates the target after separation and transfer"],notEnough:["copies the target again"]}],
    model: "PCR makes more copies of a region. A Southern blot reveals which separated fragments contain the target sequence. Detecting a sequence on the blot does not copy it.",
    explain: "Both methods can be selective, but their outputs differ.", misconception: "A more visible signal need not mean new DNA was made.", hintCue: "Which method changes the number of copies?" });
  X("blot-control", "3.4", "apply", "transfer", "f173/3.4.blots#which", "C:M R:M A:M S:M", {
    type: "written", stem: "A reference known to contain the protein gives no Western blot signal. The test sample also gives no signal. Explain why the sample result is inconclusive.",
    markPoints: ["The known reference failed to produce its expected signal.", "A problem with detection could also explain the sample result, even if the protein is present."],
    markNotes: [{accept:["the positive control failed"],notEnough:["both lanes agree"]},{accept:["the sample should be reassessed with a working control"],notEnough:["both must lack the protein"]}],
    model: "The reference should have shown a band. Because the test failed to detect known protein, the missing sample band cannot establish that the protein is absent.",
    explain: "A known positive reference checks that detection is working.", misconception: "Agreement between two blank lanes is uninformative if one should be positive.", hintCue: "What was expected in the reference lane?" });
  S("a3-blot-choice", "3.4", "apply", "produce", "f173/3.4.blots#which", "C:H R:M A:H S:M",
    "A laboratory wants to know whether a gene is being transcribed in liver cells. Which blot detects the molecule that shows this?",
    [["Northern blot, which detects RNA", ""],
     ["Southern blot, which detects DNA", "Southern blots show the gene is present, not that it is being transcribed."],
     ["Western blot, which detects protein", "A Western blot shows the protein product, not transcription itself."],
     ["Any of the three, because they all detect the same molecule", "Each blot detects a different molecule: DNA, RNA or protein."]],
    "Transcription makes mRNA, so a Northern blot is used. Southern detects DNA and Western detects protein.", "Which molecule is made when a gene is transcribed?");
  S("a3-titration-indicator", "3.5.1", "apply", "produce", "f173/3.5.1.titration#endpoint", "C:M R:M A:H S:M",
    "A weak acid is titrated with a strong base. The endpoint is above pH 7. Which choice of indicator is best?",
    [["One that changes colour above pH 7, such as phenolphthalein", ""],
     ["One that changes colour below pH 4, such as methyl orange", "That would change colour well before the equivalence point."],
     ["Any indicator, because the colour change is the same", "The indicator must change colour over the pH range at the endpoint."],
     ["Universal indicator, because it covers every pH", "Its gradual colour change makes the endpoint hard to judge."]],
    "The indicator should change colour sharply over the pH range that includes the endpoint. A pH meter can replace an indicator.", "Where does the colour change need to happen?");
  X("a3-titration-calc", "3.5.1", "apply", "produce", "f173/3.5.1.titration#calc", "C:M R:M A:M S:M", {
    type: "number", stem: "A 25.0 cm³ sample of acid is neutralised by 20.0 cm³ of 0.100 mol/dm³ sodium hydroxide, reacting 1 to 1. Calculate the acid concentration in mol/dm³.",
    correct: 0.08, tolerance: 0.0005, answerUnit: "", model: "0.0800",
    explain: "Moles of alkali = ⟦20.0|1000⟧ × 0.100 = 0.00200. Moles of acid are the same, so concentration = ⟦0.00200|0.0250⟧ = 0.0800 mol/dm³.",
    misconception: "Using 25.0 cm³ for the alkali and 20.0 cm³ for the acid gives 0.125.",
    hintCue: "Find moles of alkali first, then divide by the acid volume in dm³." });

  X("titre-delivered", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#method", "C:M R:M A:M S:M", {
    type: "number",
    stem: "The burette reads 3.65 cm³ before a titration and 21.90 cm³ at the endpoint. Calculate the titre in cm³.",
    correct: 18.25,
    tolerance: 0.0001,
    answerUnit: "cm³",
    model: "18.25 cm³",
    explain: "Subtract the starting reading from the final reading: 21.90 − 3.65 = 18.25 cm³.",
    misconception: "The final reading alone is the titre only if the burette started at zero.",
    hintCue: "Which volume was delivered between the two readings?"
  });
  X("titre-concordant", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#method", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A rough titre is 20.80 cm³. The accurate runs give 20.25, 20.35 and 20.65 cm³. Use runs within 0.10 cm³ of each other. Calculate their mean titre in cm³.",
    correct: 20.3,
    tolerance: 0.0001,
    answerUnit: "cm³",
    model: "20.30 cm³",
    explain: "20.25 and 20.35 differ by 0.10. Their mean is (20.25 + 20.35) ÷ 2 = 20.30 cm³.",
    misconception: "The rough run locates the endpoint. The 20.65 reading lies outside the stated range.",
    hintCue: "Which two accurate runs meet the agreement criterion?"
  });
  X("titre-ratio", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#calc", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A 10.0 cm³ acid sample reacts with 12.0 cm³ of 0.200 mol/dm³ alkali. Two moles of alkali react with each mole of acid. Calculate the acid concentration in mol/dm³.",
    correct: 0.12,
    tolerance: 0.0001,
    answerUnit: "mol/dm³",
    model: "0.120 mol/dm³",
    explain: "The alkali supplies 0.0120 × 0.200 = 0.00240 mol. The acid contains half as many moles. Dividing 0.00120 mol by 0.0100 dm³ gives 0.120 mol/dm³.",
    misconception: "Applying a 1:1 ratio doubles the calculated acid concentration.",
    hintCue: "How many moles of acid react with the measured alkali?"
  });
  X("titre-overshoot", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#calc", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A student adds excess standard alkali to an acid sample and uses this titre to calculate the acid concentration. Explain how this affects the calculated concentration.",
    markPoints: ["The recorded alkali volume exceeds the volume needed to react with the acid.", "The calculation assigns too many moles to the fixed acid sample, so its estimated concentration is too high."],
    markNotes: [
      {accept: ["More alkali was delivered than was needed for neutralisation."], notEnough: ["The titre is wrong. Say which way the volume changes."]},
      {accept: ["The calculation counts extra alkali as if it reacted, so it overestimates the amount of acid in the same sample volume."], notEnough: ["The acid becomes more concentrated. Its calculated concentration changes, not the original sample."]}
    ],
    model: "The excess volume makes the calculation overestimate the alkali that reacted. This overestimates the acid moles in the pipetted volume and gives too high a concentration.",
    explain: "Trace the effect from volume through moles to concentration.",
    misconception: "The acid concentration in the original sample has not changed.",
    hintCue: "Does all the delivered alkali react with acid?"
  });
  X("titre-colour", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#endpoint", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A red sample masks the indicator colour. Justify using a calibrated pH meter to locate the endpoint.",
    markPoints: ["The sample colour obscures the indicator change.", "A meter measures pH independently of colour; the rapid change in pH identifies the endpoint region."],
    markNotes: [
      {accept: ["The background colour hides the indicator transition."], notEnough: ["The sample is red. Connect this to the difficulty in judging the endpoint."]},
      {accept: ["The meter can detect a sharp change in pH even when no colour change can be seen."], notEnough: ["A meter is more accurate. Explain which signal it measures."]}
    ],
    model: "The red sample makes the indicator change difficult to judge. Meter readings reveal the steep change in pH even when the colour is obscured.",
    explain: "Connect the sample property to the measurement the instrument makes.",
    misconception: "A pH of 7 is not a universal endpoint.",
    hintCue: "Which measured change remains detectable?"
  });
  X("titre-curve", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#endpoint", "C:M R:M A:M S:M", {
    type: "written",
    stem: "The pH readings after adding 14, 15, 16 and 17 cm³ of alkali are 4.3, 4.8, 9.1 and 9.5 respectively. Interpret the readings to locate the endpoint interval. Explain how to narrow it on a repeat.",
    markPoints: ["The steepest rise occurs between 15 and 16 cm³.", "Take pH readings after smaller additions in that interval."],
    markNotes: [
      {accept: ["The largest pH change is from 4.8 to 9.1, between 15 and 16 cm³."], notEnough: ["Exactly 15.5 cm³. The readings only locate an interval."]},
      {accept: ["Test more closely spaced volumes between 15 and 16 cm³ and record the pH at each."], notEnough: ["Repeat at the same four volumes. That leaves the interval just as wide."]}
    ],
    model: "The pH rises by 4.3 between 15 and 16 cm³. On a repeat, add smaller volumes and record pH more frequently within that range.",
    explain: "The readings bracket the steep rise. They do not give an exact endpoint volume.",
    misconception: "A higher final pH does not make 17 cm³ the endpoint.",
    hintCue: "Compare changes between adjacent readings."
  });
  X("titre-thermal", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#endpoint", "C:M R:M A:M S:M", {
    type: "written",
    stem: "During a neutralisation, the temperature rises as titrant is added and then falls. Explain how the temperature pattern can help locate the endpoint in an opaque sample.",
    markPoints: ["The peak or change from rising to falling temperature indicates the endpoint region in these data.", "A temperature reading does not depend on seeing an indicator change."],
    markNotes: [
      {accept: ["Use the titrant volume where the temperature trend turns from rising to falling."], notEnough: ["Give the peak temperature alone. The endpoint is located by the volume at that change."]},
      {accept: ["A temperature probe can track the reaction even when the mixture hides a colour change."], notEnough: ["The mixture gets clearer. A change in clarity is unnecessary."]}
    ],
    model: "Locate the volume near the temperature peak, where the rising trend changes. A thermometer can follow this change in an opaque mixture.",
    explain: "Compare the direction of change with the volume added.",
    misconception: "A single high temperature without its associated volume or neighbouring readings cannot establish an endpoint.",
    hintCue: "Where does the trend change?"
  });
  X("titre-auto", "3.5.1", "apply", "transfer", "f173/3.5.1.titration#endpoint", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A laboratory will titrate many similar samples. Compare using an autotitrator with judging each indicator endpoint by eye.",
    markPoints: ["The autotitrator dispenses titrant and detects the endpoint using an instrument, reducing differences between observers.", "It requires calibration or has a higher equipment cost; visual titration uses simpler equipment."],
    markNotes: [
      {accept: ["An instrument applies the same endpoint rule across samples; different people may judge an indicator colour differently."], notEnough: ["It is always right. Its result still depends on setup and calibration."]},
      {accept: ["A visual setup costs less, or the automated equipment needs calibration. Either comparison is relevant."], notEnough: ["It is better. Give a specific trade-off."]}
    ],
    model: "An autotitrator can apply the same endpoint criterion throughout the batch. It costs more and needs calibration. With a visual indicator, staff judge the colour change themselves.",
    explain: "A useful comparison links the method to a consequence for repeated measurements.",
    misconception: "Consistent results can still be biased if the instrument is poorly calibrated.",
    hintCue: "Who or what decides when the endpoint has been reached?"
  });

  // ---- Ions, strips and colorimetry (specification 3.1, 3.2.1, 3.5.2); taught in the four lessons added 21 Dec
  S("a3-cation-ammonium", "3.2.1", "core", "produce", "f173/3.2.1.cations#gas", "C:M R:M A:M S:M",
    "A sample is warmed with sodium hydroxide solution. The gas given off turns damp red litmus paper blue. Which ion is present?",
    [["NH\u2084\u207a, which releases ammonia gas", ""],
     ["Na\u207a, which makes the litmus alkaline", "Sodium ions form no gas; they are found by their yellow flame."],
     ["Ca\u00b2\u207a, which makes a white solid", "Calcium gives a white precipitate with sodium hydroxide, not a gas."],
     ["H\u207a, which makes the litmus acidic", "Acidic conditions would not turn red litmus blue."]],
    "Warming ammonium ions with sodium hydroxide gives ammonia, an alkaline gas that turns damp red litmus blue.", "Which alkaline gas is released?");
  S("a3-cation-copper", "3.2.1", "core", "produce", "f173/3.2.1.cations#hydroxide", "C:M R:M A:M S:M",
    "Sodium hydroxide gives a pale blue precipitate that stays when more is added. Which ion fits best?",
    [["Cu\u00b2\u207a, which forms a blue hydroxide", ""],
     ["Al\u00b3\u207a, which forms a white hydroxide", "Aluminium gives a white precipitate that dissolves in excess."],
     ["Fe\u00b3\u207a, which forms a brown hydroxide", "Iron(III) gives a red-brown precipitate."],
     ["Mg\u00b2\u207a, which forms a clear solution", "Magnesium gives a white precipitate, not a clear solution."]],
    "A pale blue precipitate of copper(II) hydroxide does not dissolve in excess sodium hydroxide.", "What colour is the precipitate?");
  X("ion-potassium", "3.2.1", "core", "produce", "f173/3.2.1.cations#gas", "C:M R:M A:M S:M", {
    type: "short",
    stem: "A clean loop gives no flame colour. A single salt gives a lilac flame on the same loop. Identify its metal ion.",
    accepted: ["potassium", "potassium ion", "potassium ions", "K+", "K⁺"],
    model: "Potassium (K⁺).",
    explain: "Potassium ions give a lilac flame. Sodium gives yellow.",
    misconception: "A flame colour identifies the metal ion rather than the anion.",
    hintCue: "Which metal ion gives lilac?"
  });
  X("ion-aluminium", "3.2.1", "core", "produce", "f173/3.2.1.cations#hydroxide", "C:M R:M A:M S:M", {
    type: "short",
    stem: "An unknown contains aluminium or magnesium ions. Its white hydroxide precipitate dissolves in excess sodium hydroxide. Which metal ion is present?",
    accepted: ["aluminium", "aluminum", "aluminium ion", "aluminum ion", "Al3+", "Al³⁺"],
    model: "Aluminium (Al³⁺).",
    explain: "Both candidates form a white solid. Dissolving in excess distinguishes aluminium here.",
    misconception: "Colour alone cannot distinguish these candidates.",
    hintCue: "Use the second observation."
  });
  X("ion-ammonia", "3.2.1", "core", "produce", "f173/3.2.1.cations#gas", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Which gas turns damp red litmus blue in the ammonium test?",
    accepted: ["ammonia", "ammonia gas", "NH3", "NH₃"],
    model: "Ammonia (NH₃).",
    explain: "Ammonium is the ion in the sample. Ammonia is the gas detected by the paper.",
    misconception: "Ammonium itself is not the gas.",
    hintCue: "Name the gas, rather than the dissolved ion."
  });
  X("ion-white-limit", "3.2.1", "apply", "transfer", "f173/3.2.1.cations#hydroxide", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A sample may contain calcium or magnesium ions. A white precipitate remains in excess sodium hydroxide. Assess the claim that the sample contains calcium.",
    markPoints: ["Calcium fits the observations.", "Magnesium gives the same result, so this test does not distinguish them."],
    markNotes: [{"accept": ["calcium is consistent with a persistent white solid"], "notEnough": ["calling the result negative because the solid stays"]}, {"accept": ["magnesium also matches both observations"], "notEnough": ["identifying calcium from white alone"]}],
    model: "Calcium is possible, but magnesium also gives a white precipitate that remains in excess. Another distinguishing observation is needed.",
    explain: "Check every proposed identification against both observations.",
    misconception: "A match with one ion does not exclude another match.",
    hintCue: "How would magnesium behave?"
  });
  X("ion-iron-time", "3.2.1", "apply", "transfer", "f173/3.2.1.cations#hydroxide", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two iron solutions give brown precipitates when photographed ten minutes after adding sodium hydroxide. Explain which earlier observation would help distinguish iron(II) from iron(III).",
    markPoints: ["Record the initial colour as the solid forms.", "Iron(II) starts green and browns in air; iron(III) is red-brown from the start."],
    markNotes: [{"accept": ["observe the freshly formed solid"], "notEnough": ["comparing only the two late photographs"]}, {"accept": ["green changing to brown versus initially red-brown"], "notEnough": ["brown without saying when it appears"]}],
    model: "Compare the fresh precipitates. An initially green solid that browns supports iron(II); an immediately red-brown solid supports iron(III).",
    explain: "The sequence of colours carries more information than the final image.",
    misconception: "A brown solid seen only at the end cannot identify the starting ion uniquely.",
    hintCue: "When should the colour first be recorded?"
  });
  X("ion-flame-blank", "3.2.1", "apply", "transfer", "f173/3.2.1.cations#gas", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An empty loop gives a yellow flame. The same loop gives yellow with the unknown. Explain why the sample result is inconclusive and how to check it.",
    markPoints: ["Contamination on the loop could give the yellow colour.", "Clean or replace the loop and confirm the blank gives no colour before retesting."],
    markNotes: [{"accept": ["sodium could already be on the wire"], "notEnough": ["assuming all yellow light came from the unknown"]}, {"accept": ["repeat with a loop that first gives a colourless blank"], "notEnough": ["repeating with the same unchecked loop"]}],
    model: "The empty loop already gave the sodium colour. Repeat with a clean loop that gives no colour on its own.",
    explain: "The blank shows whether the apparatus contributes the observation.",
    misconception: "Repeating with the same contaminated loop preserves the error.",
    hintCue: "What produced the colour before the sample was added?"
  });
  X("ion-mixture", "3.2.1", "apply", "transfer", "f173/3.2.1.cations#gas", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A mixed sample gives a strong yellow flame. Assess the claim that it contains sodium but no potassium.",
    markPoints: ["Yellow supports the presence of sodium.", "A strong sodium colour may mask lilac, so potassium cannot be excluded."],
    markNotes: [{"accept": ["yellow is consistent with sodium ions"], "notEnough": ["identifying sodium metal in the sample"]}, {"accept": ["yellow can obscure a weaker lilac flame"], "notEnough": ["assuming no potassium because no lilac is visible"]}],
    model: "The yellow flame supports sodium. Potassium could also be present because a weak lilac flame can be masked.",
    explain: "A positive signal for one ion need not exclude other ions.",
    misconception: "The brightest colour does not identify every ion in a mixture.",
    hintCue: "Would a faint second colour be visible?"
  });
  X("ion-green", "3.2.1", "apply", "transfer", "f173/3.2.1.cations#hydroxide", "C:M R:M A:M S:M", {
    type: "written",
    stem: "The possible ions are iron(II), nickel(II) and copper(II). A green precipitate forms. Interpret this observation before the sample has stood in air.",
    markPoints: ["Iron(II) and nickel(II) both fit green.", "Copper(II) is less consistent because its hydroxide is pale blue."],
    markNotes: [{"accept": ["both nickel(II) and iron(II) remain possible"], "notEnough": ["choosing one green hydroxide without further evidence"]}, {"accept": ["copper(II) would give blue"], "notEnough": ["excluding copper without linking this to its expected observation"]}],
    model: "The initial green solid narrows the possibilities to iron(II) or nickel(II). It does not distinguish them. Copper(II) would give a pale blue solid.",
    explain: "Use the stated candidates to narrow the identification.",
    misconception: "Green alone is insufficient evidence for iron(II).",
    hintCue: "Which two candidates share the observation?"
  });
  X("ion-iodide", "3.2.1", "core", "produce", "f173/3.2.1.anions#halide", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Dilute nitric acid followed by silver nitrate gives a pale yellow precipitate. The sample contains chloride or iodide. Identify the anion.",
    accepted: ["iodide", "iodide ion", "iodide ions", "I−", "I-"],
    model: "Iodide (I⁻).",
    explain: "Silver iodide is pale yellow; silver chloride is white.",
    misconception: "Iodine is the element; iodide is the dissolved ion.",
    hintCue: "Name the ion in the original solution."
  });
  X("ion-carbonate", "3.2.1", "core", "produce", "f173/3.2.1.anions#others", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Adding dilute acid releases a gas that turns limewater cloudy. Which ion fits this observation in a choice between sulfate and carbonate?",
    accepted: ["carbonate", "carbonate ion", "carbonate ions", "CO3²⁻", "CO3^2-", "CO3 2-", "CO₃²⁻", "CO32-"],
    model: "Carbonate.",
    explain: "Carbonate reacts with dilute acid to produce carbon dioxide, which turns limewater cloudy.",
    misconception: "The question asks for the dissolved ion rather than the gas.",
    hintCue: "Which candidate releases carbon dioxide with acid?"
  });
  X("ion-phosphate", "3.2.1", "core", "produce", "f173/3.2.1.anions#others", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Warming a sample with acidified ammonium molybdate produces a yellow precipitate. Which anion does this support?",
    accepted: ["phosphate", "phosphate ion", "phosphate ions", "PO4^3-", "PO43-", "PO₄³⁻"],
    model: "Phosphate.",
    explain: "Use both the reagent and the colour. A yellow precipitate in the molybdate test supports phosphate.",
    misconception: "A pale yellow silver halide forms with a different reagent.",
    hintCue: "Which test uses molybdate?"
  });
  X("ion-halide-acid", "3.2.1", "apply", "transfer", "f173/3.2.1.anions#halide", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A technician acidifies a sample with hydrochloric acid before adding silver nitrate. A white precipitate appears. Explain why this cannot establish that the original sample contained chloride.",
    markPoints: ["Hydrochloric acid introduces chloride ions.", "They can form white silver chloride even if the original sample contained none."],
    markNotes: [{"accept": ["the acid itself supplied chloride"], "notEnough": ["claiming all acids contain chloride"]}, {"accept": ["silver ions can precipitate chloride introduced with the acid"], "notEnough": ["saying only that the wrong acid was used"]}],
    model: "Chloride from the acid can form the white solid. Repeat on a fresh portion using dilute nitric acid.",
    explain: "Consider what each reagent adds to the sample.",
    misconception: "A white precipitate can be genuine even when the conclusion about the sample is wrong.",
    hintCue: "Where else could the chloride have come from?"
  });
  X("ion-carbonate-interference", "3.2.1", "apply", "transfer", "f173/3.2.1.anions#others", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Barium chloride gives a white precipitate in a sample that was not acidified. The possible ions are carbonate and sulfate. Explain why acidification matters here.",
    markPoints: ["Carbonate and sulfate can both give a white barium precipitate.", "Acid first removes carbonate so it cannot mimic a sulfate result."],
    markNotes: [{"accept": ["either candidate can make a white barium salt"], "notEnough": ["identifying sulfate from white alone"]}, {"accept": ["acid reacts with carbonate before barium is added"], "notEnough": ["saying acid makes the precipitate easier to see"]}],
    model: "The white solid could contain barium carbonate. Acidifying a fresh portion before the barium test removes the carbonate interference.",
    explain: "Use the order of reagents to reject an alternative explanation.",
    misconception: "The colour by itself does not distinguish these two solids.",
    hintCue: "Which candidate reacts with acid?"
  });
  X("ion-failed-control", "3.2.1", "apply", "transfer", "f173/3.2.1.anions#others", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A known sulfate solution and an unknown both stay clear in a sulfate test. Assess the conclusion that the unknown contains no sulfate.",
    markPoints: ["The known positive failed to give its expected white precipitate.", "The test has not demonstrated detection, so repeat with working reagents and controls."],
    markNotes: [{"accept": ["known sulfate should have produced a precipitate"], "notEnough": ["treating the known sulfate solution as a blank"]}, {"accept": ["repeat the test after confirming the positive control works"], "notEnough": ["declaring the unknown sulfate-free"]}],
    model: "The known sulfate should have given a white solid. Its failure leaves the unknown result inconclusive.",
    explain: "A negative unknown can be interpreted only when the test is working at the relevant concentration.",
    misconception: "Two clear tubes do not validate each other.",
    hintCue: "What was the known solution expected to do?"
  });
  X("ion-nitrate", "3.2.1", "apply", "transfer", "f173/3.2.1.anions#others", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two portions of an unknown are warmed with sodium hydroxide. Only the portion with aluminium foil releases a gas that turns damp red litmus blue. Interpret the difference.",
    markPoints: ["The gas is ammonia.", "Ammonia production only with aluminium supports nitrate; ammonium would give ammonia with the alkali alone."],
    markNotes: [{"accept": ["gas is ammonia or NH₃"], "notEnough": ["giving ammonium as the gas"]}, {"accept": ["only the foil-containing portion released ammonia, supporting nitrate"], "notEnough": ["claiming nitrate solely because litmus turned blue"]}],
    model: "The litmus result indicates ammonia. Its appearance only with aluminium supports nitrate as its source.",
    explain: "Compare the portion without foil before attributing the gas to nitrate.",
    misconception: "Detecting ammonia alone does not establish its source.",
    hintCue: "Which reagent differs between the portions?"
  });
  X("ion-halide-light", "3.2.1", "apply", "transfer", "f173/3.2.1.anions#halide", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A student compares a sample photographed in yellow light with a chloride reference photographed in daylight. Describe how to improve the colour comparison and explain why.",
    markPoints: ["Observe or photograph both under the same neutral lighting, ideally side by side.", "Different lighting can change the apparent colour and lead to a false match."],
    markNotes: [{"accept": ["view both samples side by side in the same neutral light"], "notEnough": ["comparing two images under their original different lights"]}, {"accept": ["lighting can make the same precipitate appear different"], "notEnough": ["saying only that photographs can be unreliable"]}],
    model: "Place the reference and sample side by side under the same light against the same background. Then a colour difference is less likely to come from the lighting.",
    explain: "Control viewing conditions when the decision depends on a subtle colour difference.",
    misconception: "Enlarging two differently lit images does not remove the difference in lighting.",
    hintCue: "Which viewing condition should be matched?"
  });

  S("a3-anion-chloride", "3.2.1", "core", "produce", "f173/3.2.1.anions#halide", "C:M R:M A:M S:M",
    "A sample is acidified with dilute nitric acid and silver nitrate is added. A white precipitate forms. Which ion fits?",
    [["Chloride, which forms silver chloride", ""],
     ["Iodide, which forms silver iodide", "Silver iodide is pale yellow."],
     ["Sulfate, which forms silver sulfate", "Sulfate is usually tested using acidified barium reagent."],
     ["Carbonate, which forms silver carbonate", "Acid removes carbonate before silver nitrate is added."]],
    "Silver chloride is white. Silver iodide is pale yellow. Acid is added first to remove carbonate.", "Which silver halide is white?");
  S("a3-anion-sulfate", "3.2.1", "core", "produce", "f173/3.2.1.anions#others", "C:M R:M A:M S:M",
    "A sample is acidified with hydrochloric acid and barium chloride is added. A white precipitate forms. What is present?",
    [["Sulfate ions", ""],
     ["Chloride ions, from the acid", "The acid supplies chloride ions, but they do not precipitate with barium."],
     ["Nitrate ions, which give ammonia", "Nitrate is tested with sodium hydroxide and aluminium foil."],
     ["Hydroxide ions, which make it alkaline", "Hydroxide is shown by a high pH, not a barium precipitate."]],
    "Barium sulfate is insoluble and white. The acid first removes carbonate, which would also give a white precipitate.", "Which ion does barium test for?");
  X("strip-key", "3.1", "apply", "transfer", "f173/3.1.strips#use", "C:M R:M A:M S:M", {
    type:"written",stem:"Use the teaching key to report both sample readings. Explain why the ketone reading cannot give an exact concentration.",
    figure:{src:"/human-biology/f173-strip-key.svg",width:340,height:240,alt:"Key: pH amber 5, olive 7, teal 9. Ketones cream negative, rose trace, plum positive. Sample: pH olive; ketones rose."},
    markPoints:["The pH is approximately 7.", "The ketone category is trace.", "The ketone scale reports categories with no exact concentration."],
    markNotes:[{accept:["pH 7"],notEnough:["olive without interpreting the key"]},{accept:["trace ketones"],notEnough:["rose without interpreting the key"]},{accept:["semi-quantitative or categorical result"],notEnough:["trace equals a particular concentration without a numerical scale"]}],
    model:"The olive pH pad matches 7. The rose ketone pad matches trace. The ketone key gives categories, so it cannot supply an exact concentration.",
    explain:"Read each pad against the row for its analyte.",misconception:"The pH numbers do not apply to the ketone row.",hintCue:"Which row belongs to each sample pad?" });
  X("strip-time-error", "3.1", "apply", "transfer", "f173/3.1.strips#use", "C:M R:M A:M S:M", {
    type:"written",stem:"A pad should be read at 60 seconds. It is first compared with the chart at three minutes. Explain why a close match to a chart colour does not make this reading reliable.",
    markPoints:["The pad colour may have continued changing.", "The key was designed for the specified time, so the late match may represent the wrong category."],
    markNotes:[{accept:["the reaction can continue"],notEnough:["the colour looks clear"]},{accept:["repeat with a fresh strip at the correct time"],notEnough:["subtract a fixed amount from the reading"]}],
    model:"The colour can continue developing after 60 seconds. A strong match at three minutes may therefore give a different category from the intended reading.",
    explain:"The reading time is part of the measurement.",misconception:"An easy colour match is not evidence of correct timing.",hintCue:"When do the reference colours apply?" });
  X("strip-ph", "3.1", "core", "produce", "f173/3.1.strips#meaning", "C:L R:L A:L S:L", {
    type:"short",stem:"A pH pad reads 5. Is this sample acidic, neutral or alkaline?",
    accepted:["acidic","acid","an acid","acidic urine"],model:"Acidic",
    explain:"A pH below 7 is acidic.",misconception:"A pH value does not identify which acid is present.",hintCue:"Compare 5 with neutral pH 7." });
  X("strip-ketone-context", "3.1", "apply", "transfer", "f173/3.1.strips#meaning", "C:M R:M A:M S:M", {
    type:"written",stem:"A urine strip detects ketones after a period of fasting. Explain why this result alone cannot establish that the person has diabetes.",
    markPoints:["Fasting can increase ketone production when fat supplies more energy.", "The strip detects ketones without identifying why they were produced."],
    markNotes:[{accept:["ketones may be made during fat breakdown"],notEnough:["the person missed a meal without linking it to ketones"]},{accept:["fasting and poorly controlled diabetes can both produce ketones"],notEnough:["the strip rules out diabetes"]}],
    model:"During fasting the body may use more fat for energy and produce ketones. The pad detects their presence; it cannot distinguish fasting from diabetes as their cause.",
    explain:"A result can have more than one biological explanation.",misconception:"A positive result for a metabolite is not itself a diagnosis.",hintCue:"Which other condition in the question could affect fuel use?" });
  X("strip-control-missing", "3.1", "apply", "transfer", "f173/3.1.strips#other", "C:M R:M A:M S:M", {
    type:"written",stem:"A cassette requires a control line. A line appears at the test mark only. Explain how this result should be reported.",
    markPoints:["The result is invalid because the required control line is absent.", "The test mark cannot be interpreted as a valid positive or negative result."],
    markNotes:[{accept:["report an invalid test"],notEnough:["report positive"]},{accept:["repeat using a new cassette according to its instructions"],notEnough:["the missing control means the target is absent"]}],
    model:"Report the test as invalid. Without the required control there is insufficient evidence that the test ran correctly. A new cassette is needed before reporting the target result.",
    explain:"The test and control marks answer different questions.",misconception:"A visible test line cannot replace a missing procedural control.",hintCue:"Which mark must appear for any valid reading?" });
  X("strip-target", "3.1", "core", "produce", "f173/3.1.strips#other", "C:M R:L A:M S:M", {
    type:"written",stem:"Compare what is detected by a pregnancy strip and by a strip designed to detect antibodies in a sample.",
    markPoints:["The pregnancy strip detects the hormone hCG.", "The antibody test detects the target antibody in the sample."],
    markNotes:[{accept:["human chorionic gonadotrophin"],notEnough:["the strip detects pregnancy without naming the analyte"]},{accept:["antibodies made by the person"],notEnough:["both detect a hormone"]}],
    model:"The pregnancy strip detects hCG. The antibody strip detects a particular antibody in the sample. Antibodies used as reagents on a pregnancy strip do not make antibodies its target.",
    explain:"Distinguish the detection reagent from the molecule being tested for.",misconception:"Not all strip tests detect the same type of molecule.",hintCue:"What is present in the person's sample?" });
  X("strip-low-level", "3.1", "apply", "transfer", "f173/3.1.strips#other", "C:M R:M A:M S:M", {
    type:"written",stem:"A valid screening strip reads negative. A more sensitive laboratory method detects a small amount of the target in the same sample. Explain how both findings can be consistent.",
    markPoints:["The amount may be below the strip's detection threshold.", "The laboratory method can detect a lower amount and therefore register the target."],
    markNotes:[{accept:["too little to generate the strip signal"],notEnough:["the strip must be broken"]},{accept:["the methods have different detection limits"],notEnough:["the laboratory created the substance"]}],
    model:"There may be too little target to give a detectable strip response, but enough for the more sensitive method. A valid negative screen does not establish zero concentration.",
    explain:"A detection limit affects the meaning of a negative result.",misconception:"Two methods can respond differently to the same low concentration.",hintCue:"Which method can detect a smaller amount?" });
  S("a3-strip-protein", "3.1", "core", "produce", "f173/3.1.strips#meaning", "C:M R:M A:M S:M",
    "A urine strip shows protein but no glucose. Which statement is the best reading of this result?",
    [["It flags possible kidney damage that needs follow-up", ""],
     ["It proves the person has diabetes mellitus", "A protein result on a strip cannot on its own show that a person has diabetes."],
     ["It shows the person has a urinary tract infection", "Leukocytes and nitrite are the strip markers linked to infection."],
     ["It shows the strip was read at the wrong time", "Nothing in the result suggests a timing error."]],
    "Protein in urine can point to kidney damage, but a strip is only a screen, so further tests confirm the cause.", "What can protein in urine point to?");
  X("colour-blank", "3.5.2", "core", "produce", "f173/3.5.2.colorimetry#how", "C:M R:L A:M S:M", {
    type: "written", stem: "A reagent has a pale colour before the substance being measured is added. Describe a suitable blank and explain why water alone is unsuitable.",
    markPoints: ["Use the solvent and reagent in the same proportions, leaving out the substance being measured.", "This accounts for light absorbed by the reagent. Water alone would leave that absorbance in the sample reading."],
    markNotes: [{"accept": ["reagent blank without analyte"], "notEnough": ["water only"]}, {"accept": ["corrects for background absorption"], "notEnough": ["sets the machine without explaining what is corrected"]}],
    model: "Use the same solvent and reagent as in the sample, without the substance being measured. The reagent itself absorbs light, so zeroing with water alone would leave its contribution in the reading.",
    explain: "The blank should match the background in the sample.", misconception: "A blank can contain a coloured reagent.", hintCue: "What absorbs light before the test substance is added?" });
  X("colour-smudge", "3.5.2", "apply", "transfer", "f173/3.5.2.colorimetry#cuvette", "C:M R:M A:M S:M", {
    type: "written", stem: "A fingerprint on the clear side of a cuvette blocks some of the light. Explain how this affects the apparent absorbance of the sample.",
    markPoints: ["Less light reaches the detector.", "The instrument records a higher absorbance although the sample concentration is unchanged."],
    markNotes: [{"accept": ["transmission falls"], "notEnough": ["the solution gets darker"]}, {"accept": ["reading rises although the amount of dye stays the same"], "notEnough": ["the fingerprint increases dye concentration"]}],
    model: "Less light reaches the detector, so the apparent absorbance rises. The fingerprint has changed the light reaching the detector without changing the sample.",
    explain: "Wiping the clear faces helps the reading reflect the solution.", misconception: "Less transmitted light means higher apparent absorbance.", hintCue: "What does the detector receive?" });
  X("colour-beyond-standards", "3.5.2", "apply", "transfer", "f173/3.5.2.colorimetry#curve", "C:M R:M A:M S:M", {
    type: "written", stem: "The highest standard has absorbance 0.65. An unknown reads 0.91. Explain how to obtain a concentration supported by the calibration data.",
    markPoints: ["Dilute the unknown by a known factor and measure again until the reading lies within the standard range.", "Read the diluted concentration from the curve and multiply by the total dilution factor."],
    markNotes: [{"accept": ["make a measured dilution that reads between the standards"], "notEnough": ["add an unknown volume of water"]}, {"accept": ["scale the result back to the original concentration"], "notEnough": ["report the diluted result as the original"]}],
    model: "Dilute the sample by a known factor and measure it again. Once the reading is within the calibrated range, read off the concentration and multiply by the dilution factor.",
    explain: "The standards give no evidence that the curve continues in the same way above 0.65.", misconception: "Extending the line assumes its shape beyond the measured standards.", hintCue: "How could you bring the unknown into the measured range?" });
  X("colour-original", "3.5.2", "apply", "transfer", "f173/3.5.2.colorimetry#curve", "C:M R:M A:M S:M", {
    type: "number", stem: "A 2 mL sample is diluted to a total volume of 10 mL. The calibration curve gives 7 mg/L for the diluted sample. Calculate the original concentration in mg/L.",
    correct: 35, tolerance: 0, answerUnit: "mg/L", model: "35 mg/L", explain: "The total volume is five times the sample volume. The original concentration was 5 × 7 = 35 mg/L.",
    misconception: "Use the total volume of 10 mL to find the factor.", hintCue: "How many times does the original volume fit into the final volume?" });
  X("colour-filter", "3.5.2", "core", "produce", "f173/3.5.2.colorimetry#how", "C:L R:M A:L S:L", {
    type: "number", stem: "Absorbance is 0.18 at 450 nm, 0.62 at 520 nm and 0.09 at 630 nm. Which wavelength gives the strongest absorption?",
    correct: 520, tolerance: 0, answerUnit: "nm", model: "520 nm", explain: "The largest absorbance is 0.62. It was measured at 520 nm.", misconception: "The largest wavelength need not give the largest absorbance.", hintCue: "Compare the absorbances first." });
  X("colour-cloudy", "3.5.2", "apply", "transfer", "f173/3.5.2.colorimetry#cuvette", "C:M R:M A:M S:M", {
    type: "written", stem: "Two samples contain the same dye. One is clear and the other contains suspended particles. Explain why a higher absorbance reading for the cloudy sample cannot establish that it contains more dye.",
    markPoints: ["Particles can scatter light away from the detector.", "The reading can therefore rise even if the dye concentration is unchanged."],
    markNotes: [{"accept": ["scattering reduces transmitted light"], "notEnough": ["the solution is cloudy without saying how that matters"]}, {"accept": ["the higher reading may reflect particles rather than extra dye"], "notEnough": ["the higher reading proves there is more dye"]}],
    model: "Particles can scatter light away from the detector. The instrument then records less transmitted light, which can mimic the effect of a higher dye concentration.",
    explain: "A comparison with clear standards assumes the loss of light is due to the dye.", misconception: "A colorimeter cannot tell why less light reached its detector.", hintCue: "What else in the cloudy sample can affect the light?" });
  S("a3-colorimeter-wavelength", "3.5.2", "apply", "produce", "f173/3.5.2.colorimetry#how", "C:M R:M A:H S:M",
    "A red solution is measured in a colorimeter. Which light should be chosen?",
    [["Blue-green, which the solution absorbs most", ""],
     ["Red, because the solution looks red", "A red solution transmits red light, so little would be absorbed."],
     ["Any colour, because all are absorbed equally", "Absorption depends strongly on the wavelength."],
     ["No light, because the blank sets the reading", "Light must pass through the sample to measure absorbance."]],
    "The best wavelength is the one the solution absorbs most. A red solution absorbs blue-green light.", "Which colour does a red solution absorb?");
  X("a3-calibration-read", "3.5.2", "apply", "produce", "f173/3.5.2.colorimetry#curve", "C:M R:M A:M S:M", {
    type: "number", stem: "Standards of 10 and 30 mg/dm\u00b3 give absorbances of 0.20 and 0.60, on a straight line through zero. An unknown reads 0.50. Give its concentration in mg/dm\u00b3.",
    correct: 25, tolerance: 0, answerUnit: "mg/dm³", model: "25 mg/dm³",
    explain: "Absorbance rises by 0.20 for every 10 mg/dm\u00b3, so 0.50 is 25 mg/dm\u00b3. The unknown is halfway between the two standards.",
    misconception: "Reading the absorbance as the concentration gives 0.5.",
    hintCue: "How many mg/dm\u00b3 does each 0.10 of absorbance represent?" });
  S("a3-serial-dilution", "3.5.2", "apply", "produce", "f173/3.5.2.colorimetry#curve", "C:M R:M A:H S:M",
    "5 cm\u00b3 of an 80 mmol/dm\u00b3 solution is mixed with 5 cm\u00b3 of water. Then 5 cm\u00b3 of that is mixed with another 5 cm\u00b3 of water. What is the final concentration?",
    [["20 mmol/dm\u00b3, halved twice", ""],
     ["40 mmol/dm\u00b3, halved once", "The second dilution must also be taken into account."],
     ["10 mmol/dm\u00b3, divided by eight", "Dividing by eight assumes more dilution steps than the two described."],
     ["80 mmol/dm\u00b3, unchanged", "Adding water lowers the concentration."]],
    "Each step doubles the total volume, so the concentration is halved: 80 to 40 to 20 mmol/dm\u00b3.", "How much does each step halve it?");

  // ---- Instruments, separation and biosensors (3.2.2, 3.4, 3.5.3), added 21 Dec
  X("inst-lamp", "3.2.2", "core", "produce", "f173/3.2.2.instruments#principles", "C:M R:M A:M S:M", {
    type: "short",
    stem: "An element-specific lamp shines through a cloud of sample atoms. Which technique measures the light lost from the beam?",
    accepted: ["AAS", "atomic absorption", "atomic absorption spectroscopy", "atomic absorption spectrometry"],
    model: "Atomic absorption spectroscopy (AAS).",
    explain: "The atoms absorb light at a characteristic wavelength. The detector measures the reduction in transmitted light.",
    misconception: "Atomic emission uses light given out by excited atoms.",
    hintCue: "What happens to light from the lamp?"
  });
  X("inst-ratio", "3.2.2", "core", "produce", "f173/3.2.2.instruments#principles", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Which ion property determines separation in the mass spectrometer of an ICP-MS instrument?",
    accepted: ["mass-to-charge ratio", "mass to charge ratio", "mass/charge ratio", "mass-to-charge", "mass to charge", "m/z", "ratio of mass to charge"],
    model: "Mass-to-charge ratio (m/z).",
    explain: "Mass and charge together determine the separation. For ions with the same charge, different masses give different m/z values.",
    misconception: "A wavelength belongs to the optical methods.",
    hintCue: "Two properties of the ion enter the ratio."
  });
  X("inst-calibration", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#choosing", "C:M R:M A:M S:M", {
    type: "number",
    stem: "On a straight calibration line, 2 mg/L gives 18 signal units and 6 mg/L gives 42 units. An unknown gives 24 units. Calculate its concentration in mg/L.",
    correct: 3,
    tolerance: 0.001,
    answerUnit: "mg/L",
    model: "3 mg/L.",
    explain: "The 24-unit rise between standards corresponds to 4 mg/L, so 6 signal units correspond to 1 mg/L. The unknown is 6 units above the lower standard: 2 + 1 = 3 mg/L.",
    misconception: "Dividing the unknown signal by a standard signal assumes the line passes through zero.",
    hintCue: "How far above the lower standard is the unknown?"
  });
  X("inst-optics", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#principles", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compare the source of the measured light in atomic absorption and atomic emission spectroscopy.",
    markPoints: ["In AAS an external lamp supplies light; atoms absorb part of that beam.", "In AES excited atoms or ions in the sample give out the light being measured."],
    markNotes: [{"accept": ["reduction of transmitted light from a lamp"], "notEnough": ["saying only both use light"]}, {"accept": ["light emitted as excited particles lose energy"], "notEnough": ["describing absorption as light given off"]}],
    model: "AAS measures how much of the lamp beam is absorbed. AES detects light given out by excited particles in the sample.",
    explain: "Follow the light from its source to the detector in each instrument.",
    misconception: "A flame does not make both instruments emission instruments.",
    hintCue: "Where did the measured light originate?"
  });
  X("inst-two-readings", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#principles", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two samples give an emission line at the same wavelength. Sample B gives the stronger signal under identical calibrated conditions. Interpret the wavelength and the signal strength separately.",
    markPoints: ["The matching characteristic wavelength supports the same element in both samples.", "Within the calibrated range, the stronger signal supports a higher concentration in B."],
    markNotes: [{"accept": ["same element contributes that line"], "notEnough": ["assuming all elements in both samples are identical"]}, {"accept": ["greater concentration of that element in B"], "notEnough": ["saying that brighter means a heavier element"]}],
    model: "The wavelength identifies the emitting element. With the same conditions and a valid calibration, the stronger line indicates more of that element per unit volume.",
    explain: "Distinguish identity from amount.",
    misconception: "One matching line does not show that the mixtures have identical composition.",
    hintCue: "Which feature is used for identity?"
  });
  X("inst-blank", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#choosing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A reagent blank gives a lead signal similar to the signal from a blood sample. Explain why the sample reading alone is weak evidence of lead in the blood.",
    markPoints: ["The blank contains no blood but gives a lead signal, suggesting background or contamination.", "The result does not show a clear contribution from the blood above that background."],
    markNotes: [{"accept": ["lead may come from reagents or equipment"], "notEnough": ["assuming the blank contains a known lead standard"]}, {"accept": ["check the contamination or background and repeat with a suitable blank"], "notEnough": ["reporting the full sample signal as blood lead"]}],
    model: "A similar signal appears without blood. Check the reagents and equipment and establish the background before attributing the signal to the patient sample.",
    explain: "A sensitive instrument can detect contamination as well as an element from the sample.",
    misconception: "Sensitivity does not establish where an element came from.",
    hintCue: "What was missing from the blank?"
  });
  X("inst-element-only", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#choosing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "ICP-MS detects iron in a prepared solution made from tissue. Assess the claim that the result by itself identifies iron(III) in the original tissue.",
    markPoints: ["The measurement supports the presence of iron as an element.", "The sample preparation and plasma measurement do not preserve evidence of the original oxidation state in this test."],
    markNotes: [{"accept": ["iron was detected"], "notEnough": ["claiming that the tissue contained iron metal"]}, {"accept": ["separate chemical evidence would be needed to distinguish iron(II) from iron(III)"], "notEnough": ["treating a detected ion charge as its original state"]}],
    model: "The result identifies elemental iron in the sample. The plasma produces ions for measurement. That does not establish which form of iron was present in the tissue.",
    explain: "Keep the original chemical form separate from the ions measured inside the instrument.",
    misconception: "Elemental analysis alone does not identify an original compound.",
    hintCue: "At what stage were the measured ions produced?"
  });
  X("inst-choose", "3.2.2", "apply", "transfer", "f173/3.2.2.instruments#choosing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A laboratory needs results for five trace elements from one sample. Its AAS setup measures one element at a time. Justify using ICP-MS and describe one limitation.",
    markPoints: ["ICP-MS can measure multiple elements at low concentrations in one run.", "It needs expensive equipment, trained staff or careful contamination control."],
    markNotes: [{"accept": ["sensitivity and multi-element analysis match this sample"], "notEnough": ["saying it is the best machine without a reason"]}, {"accept": ["a specific cost or quality-control limitation"], "notEnough": ["claiming all alternatives cannot detect metals"]}],
    model: "ICP-MS meets the need for several low-level measurements in one run. Contamination control is especially important because tiny amounts from reagents or equipment may also be detected.",
    explain: "Tie the choice to both the number of elements and their concentration.",
    misconception: "High sensitivity does not remove the need for calibration.",
    hintCue: "Which two requirements must the technique meet?"
  });

  S("a3-aas", "3.2.2", "core", "produce", "f173/3.2.2.instruments#principles", "C:M R:M A:M S:M",
    "In atomic emission spectroscopy, what identifies the element?",
    [["The wavelengths of light it gives out", ""], ["The mass of the pellet it forms", "A pellet belongs to centrifugation."], ["The time it takes to leave a column", "That is retention time, used in chromatography."], ["The colour of a reagent pad", "Reagent pads belong to test strips."]],
    "Each element's hot atoms give out its own wavelengths.", "What do hot atoms give out?");
  S("a3-icpms", "3.2.2", "core", "produce", "f173/3.2.2.instruments#choosing", "C:M R:M A:M S:M",
    "What is one disadvantage of ICP-MS for routine diagnosis?",
    [["It is expensive and needs trained staff", ""], ["It can only measure one element", "ICP-MS measures many elements in one run."], ["It cannot detect very small amounts", "It is very sensitive."], ["It works only on gas samples", "Liquid samples are used."]],
    "ICP-MS is powerful but costly to buy and run.", "Think about cost.");
  X("spin-liquid", "3.4", "core", "produce", "f173/3.4.centrifugation#steps", "C:L R:M A:L S:L", {
    catchup: "3.4.centrifugation", type: "short", stem: "What is the general laboratory term for the liquid above a pellet after centrifugation?",
    accepted: ["supernatant", "the supernatant", "supernatant fluid", "supernatant liquid"], model: "Supernatant",
    explain: "The pellet is the settled material. The supernatant can still contain dissolved substances and suspended particles.", misconception: "Plasma names a blood component; the question asks for the general term.", hintCue: "Which term describes the part above the sediment?" });
  X("spin-plasma", "3.4", "core", "produce", "f173/3.4.centrifugation#spin", "C:L R:M A:L S:L", {
    catchup: "3.4.centrifugation", type: "short", stem: "A blood tube contains an anticoagulant. What is the name of the upper fluid layer after the cells have settled during centrifugation?",
    accepted: ["plasma", "blood plasma"], model: "Plasma",
    explain: "The blood was kept from clotting. Its upper layer is plasma.", misconception: "Serum is the fluid obtained after blood has clotted.", hintCue: "Recall the liquid component of circulating blood." });
  X("spin-middle", "3.4", "core", "produce", "f173/3.4.centrifugation#spin", "C:M R:M A:L S:L", {
    catchup: "3.4.centrifugation", type: "written", stem: "Describe where white blood cells collect in a centrifuged sample of anticoagulated blood and which other blood component collects with them.",
    markPoints: ["White cells concentrate in the narrow band between the red cells and plasma.", "Platelets also concentrate in this band."],
    markNotes: [{accept:["the buffy coat above the packed red cells"],notEnough:["at the bottom"]},{accept:["thrombocytes"],notEnough:["plasma"]}],
    model: "White blood cells and platelets concentrate in the thin band just above the packed red cells, below the plasma.", explain: "Use the neighbouring layers to locate the band.", misconception: "The thin band contains more than one type of blood component.", hintCue: "Which layer lies between the red cells and plasma?" });
  X("spin-volume", "3.4", "apply", "transfer", "f173/3.4.centrifugation#spin", "C:M R:M A:M S:M", {
    catchup: "3.4.centrifugation", type: "number", stem: "The scale shows anticoagulated blood after centrifugation. Calculate the percentage of the sample occupied by packed red cells.",
    figure: {src:"/human-biology/f173-separated-blood-column.svg",width:320,height:238,alt:"Volume scale in mL. The bottom layer extends from zero to 2 mL. A narrow middle band lies just above it. The top layer ends at 5 mL."},
    correct: 40, tolerance: 0, answerUnit: "%", model: "40%",
    explain: "The bottom layer occupies 2 mL of the 5 mL sample. The percentage is 2 ÷ 5 × 100% = 40%.", misconception: "Use the total sample as the denominator, including all three layers.", hintCue: "Read both volumes from the same scale." });
  X("spin-glucose", "3.4", "apply", "transfer", "f173/3.4.centrifugation#spin", "C:M R:M A:L S:M", {
    catchup: "3.4.centrifugation", type: "written", stem: "A student expects the upper layer of a centrifuged blood sample to contain no glucose because most cells have settled. Explain the error.",
    markPoints: ["Glucose is dissolved in the plasma.", "Settling the cells separates them from the liquid but does not remove its dissolved glucose."],
    markNotes: [{accept:["glucose is present in the fluid between the cells"],notEnough:["blood carries glucose"]},{accept:["a clear layer can contain dissolved substances"],notEnough:["all glucose is in the pellet"]}],
    model: "Glucose can be dissolved in plasma. Spinning separates the suspended cells, so the plasma above them still contains glucose.", explain: "Distinguish a suspended cell from a dissolved molecule.", misconception: "A clear sample need not be chemically pure.", hintCue: "Which part of blood carries dissolved nutrients?" });
  X("spin-fraction", "3.4", "apply", "transfer", "f173/3.4.centrifugation#steps", "C:M R:M A:M S:M", {
    catchup: "3.4.centrifugation", type: "written", stem: "A first spin of broken-open cells produces a pellet rich in nuclei. Explain which fraction should be retained to obtain a later pellet rich in mitochondria.",
    markPoints: ["The supernatant should be retained because many mitochondria remain suspended after the first spin.", "A faster spin of that supernatant can sediment the mitochondria."],
    markNotes: [{accept:["keep the liquid above the nuclear pellet because smaller organelles remain there"],notEnough:["keep the pellet because it contains organelles"]},{accept:["spin the retained liquid again at a higher speed"],notEnough:["spin the nuclear pellet again"]}],
    model: "Retain the liquid above the first pellet. Many mitochondria are still in it. A faster spin of this fraction can collect mitochondria in a second pellet.", explain: "Follow the material you want through the separation.", misconception: "The first pellet and the second pellet come from different steps.", hintCue: "Where are the particles that have yet to settle?" });
  X("spin-remix", "3.4", "apply", "transfer", "f173/3.4.centrifugation#steps", "C:M R:M A:L S:M", {
    catchup: "3.4.centrifugation", type: "written", stem: "Some of the first pellet is accidentally transferred with the supernatant. Explain how this could affect the contents of the second pellet.",
    markPoints: ["The transferred material can include nuclei from the first pellet.", "These nuclei can settle again alongside mitochondria during the second spin."],
    markNotes: [{accept:["the liquid now contains material that was already separated out"],notEnough:["there is a mistake"]},{accept:["the next pellet may contain more nuclear material than intended"],notEnough:["it will contain only nuclei"]}],
    model: "Nuclei carried across with the liquid can settle again. The second pellet may therefore contain nuclear material as well as mitochondria.", explain: "Track the misplaced material into the next fraction.", misconception: "A faster spin cannot undo transfer of the wrong material.", hintCue: "What was concentrated in the first pellet?" });
  X("spin-purity", "3.4", "apply", "transfer", "f173/3.4.centrifugation#steps", "C:M R:M A:M S:M", {
    catchup: "3.4.centrifugation", type: "written", stem: "A microscope field from a pellet contains many mitochondria and a few other cell fragments. Assess the claim that the pellet contains only mitochondria.",
    markPoints: ["The other visible fragments contradict the claim of purity.", "The field supports the presence of many mitochondria, but does not establish the exact composition of the whole pellet."],
    markNotes: [{accept:["at least two kinds of material are visible"],notEnough:["there are lots of mitochondria"]},{accept:["the field may not represent all parts of the pellet"],notEnough:["none of the material is mitochondrial"]}],
    model: "The field contains mitochondria, but the other fragments show that this pellet is mixed. A single field does not give the proportion of mitochondria throughout the pellet.", explain: "Use the direct evidence first, then state the limit of the observation.", misconception: "Finding the intended organelle does not establish purity.", hintCue: "Which observation is enough to rule out the word ‘only’?" });
  X("spin-choice", "3.4", "apply", "transfer", "f173/3.4.centrifugation#spin", "C:M R:M A:L S:M", {
    catchup: "3.4.centrifugation", type: "written", stem: "A laboratory needs a plasma sample and a result for its glucose concentration. Explain which of these two aims centrifuging anticoagulated blood can achieve on its own.",
    markPoints: ["Centrifugation separates the cells so the plasma layer can be collected.", "The separation does not measure glucose concentration; a further measurement is needed."],
    markNotes: [{accept:["it prepares plasma for a later test"],notEnough:["it makes glucose"]},{accept:["the height of the plasma layer gives volume, not glucose concentration"],notEnough:["a taller layer always means more concentrated glucose"]}],
    model: "Spinning allows the plasma layer to be collected separately from the cells. Its volume does not tell the laboratory how much glucose is dissolved per unit volume. That needs a separate test.", explain: "Separate preparing the specimen from measuring a substance in it.", misconception: "A visible layer is not a concentration reading.", hintCue: "Which result can you read from the tube?" });
  S("a3-centrifuge", "3.4", "core", "produce", "f173/3.4.centrifugation#steps", "C:M R:M A:M S:M",
    "A mixture of broken-open cells is spun gently. Which organelles would you expect to concentrate in the first pellet?",
    [["Mainly nuclei, the largest parts", ""], ["Mainly ribosomes, the smallest", "The smallest parts need the fastest spins."], ["Only water and dissolved ions", "Dissolved substances stay in the liquid."], ["Mainly mitochondria alone", "Mitochondria need a faster spin."]],
    "Nuclei are large and settle relatively readily in this mixture. The first pellet can contain other material.", "Which parts are largest?");
  X("flow-side", "3.4", "core", "produce", "f173/3.4.flowcytometry#principle", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "short",
    stem: "Name the scatter signal most closely associated with internal granularity in a cell.",
    accepted: ["side scatter", "side-scattered light", "side scattered light", "SSC", "side light scatter"],
    model: "Side scatter",
    explain: "Granules and other internal structures influence light scattered to the side.",
    misconception: "Forward scatter is more closely related to size.",
    hintCue: "Think of the detector position relative to the laser beam."
  });
  X("flow-cluster", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#plot", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "Compare the positions of groups P and Q on both axes. Interpret what their positions suggest about the cells.",
    figure: {"src": "/human-biology/f173-flow-sample-groups.svg", "width": 344, "height": 224, "alt": "Forward scatter increases rightwards and side scatter increases upwards. Groups P and Q span similar horizontal positions. Group P lies above Q."},
    markPoints: ["The groups overlap horizontally, suggesting broadly similar sizes.", "P lies higher, suggesting greater internal complexity."],
    markNotes: [{"accept": ["Their forward scatter covers much the same range."], "notEnough": ["They are exactly the same size."]}, {"accept": ["P has more side scatter, consistent with greater granularity."], "notEnough": ["P contains more cells."]}],
    model: "The similar forward scatter suggests comparable sizes. P shows higher side scatter, consistent with greater internal complexity.",
    explain: "Read each axis separately before giving the biological interpretation.",
    misconception: "Vertical position is a scatter measurement, not a count.",
    hintCue: "Which coordinate differs most?"
  });
  X("flow-overlap", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#plot", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "Two cell types overlap on a forward-scatter versus side-scatter plot. Explain how a fluorescent antibody could help distinguish them if only one type carries its target.",
    markPoints: ["The antibody binds the target on the cells that carry it.", "Fluorescence separates marker-positive events from the others even when scatter is similar."],
    markNotes: [{"accept": ["Labelled antibody binds selectively to the marker."], "notEnough": ["The antibody makes cells larger."]}, {"accept": ["The detector measures a separate signal from the label."], "notEnough": ["The two groups must move apart on the scatter axes."]}],
    model: "The antibody binds its marker on one type. Fluorescence provides another measurement even when the two types scatter light similarly.",
    explain: "Select a marker that addresses what scatter alone cannot distinguish.",
    misconception: "Scatter and fluorescence are separate measurements.",
    hintCue: "Which signal comes from the label?"
  });
  X("flow-double", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#principle", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "Two attached cells pass the laser together and are recorded as one event. Explain the effect on the event count and its interpretation.",
    markPoints: ["Two cells contribute one event.", "The combined signal may be mistaken for that of a single cell."],
    markNotes: [{"accept": ["The number of recorded events is lower than the cell count in this example."], "notEnough": ["The machine records two normal cells."]}, {"accept": ["A stronger signal may come from a pair rather than a larger individual cell."], "notEnough": ["The signal is necessarily exactly doubled."]}],
    model: "The pair contributes one event. A signal produced by two cells could then be interpreted as a property of one cell.",
    explain: "Interpreting each dot as one cell depends on measuring cells individually.",
    misconception: "One event need not always represent one cell.",
    hintCue: "What does the instrument actually record?"
  });
  X("flow-fraction", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#plot", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "number",
    stem: "A sample gives 1,200 single-cell events. Of these, 180 are positive for marker M. Calculate the percentage of measured cells positive for M.",
    correct: 15,
    tolerance: 0,
    answerUnit: "%",
    model: "15%",
    explain: "180 ÷ 1,200 × 100% = 15%. The denominator includes all measured cells.",
    misconception: "Dividing by the negative cells gives a ratio of positives to negatives instead.",
    hintCue: "Which count represents the whole sample?"
  });
  X("flow-denominator", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#plot", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "Sample A has 90 marker-positive cells among 300 measured. Sample B has 120 among 600. Compare their marker-positive proportions.",
    markPoints: ["A is 30% positive.", "B is 20% positive, so the proportion is higher in A."],
    markNotes: [{"accept": ["90 in 300 is three tenths."], "notEnough": ["A has fewer positives."]}, {"accept": ["One fifth in B is below three tenths in A."], "notEnough": ["B is higher because 120 exceeds 90."]}],
    model: "A is 90 ÷ 300 = 30% positive. B is 120 ÷ 600 = 20%, so the higher proportion is in A.",
    explain: "Different totals require comparison using a common denominator.",
    misconception: "A higher event count can coincide with a lower proportion.",
    hintCue: "How many positive events would each have per hundred?"
  });
  X("flow-shared", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#principle", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "A blood sample contains two cell types that both carry marker M. Assess the claim that every M-positive event belongs to the first type.",
    markPoints: ["Either type can bind the antibody.", "A distinguishing marker or other independent evidence is needed."],
    markNotes: [{"accept": ["The marker is shared."], "notEnough": ["The brighter cell must be the first type."]}, {"accept": ["An antibody to a marker unique to one of these two types could separate them."], "notEnough": ["Measuring more M-positive events proves their identity."]}],
    model: "Both types can be M-positive. Another marker that distinguishes the types would be needed to identify the first type among those events.",
    explain: "Judge a marker by which candidate cells can carry it.",
    misconception: "Detecting a marker is not always a unique identification.",
    hintCue: "What do the two possible cell types share?"
  });
  X("flow-tissue", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#principle", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "A team wants to locate abnormal cells within intact layers of a tissue. Explain one limitation of using flow cytometry for that aim.",
    markPoints: ["Flow cytometry normally measures cells separated in suspension.", "Separation loses the original spatial relationships."],
    markNotes: [{"accept": ["Cells pass through the beam individually."], "notEnough": ["The laser cannot detect cells."]}, {"accept": ["The measurement cannot locate the cell within its original layer."], "notEnough": ["No information about individual cells is obtained."]}],
    model: "To run the tissue cells through the instrument they are separated. Their signals may identify a group, but do not show its original location within the tissue.",
    explain: "Choose a technique that preserves the feature being investigated.",
    misconception: "Many single-cell measurements do not reconstruct tissue architecture.",
    hintCue: "What is lost when the cells are separated?"
  });
  X("flow-frequency", "3.4", "apply", "transfer", "f173/3.4.flowcytometry#plot", "C:M R:M A:M S:M", {
    catchup: "3.4.flowcytometry",
    type: "written",
    stem: "A marker-positive group falls from 20% of measured white cells to 10%. Assess whether its number per millilitre must have fallen.",
    markPoints: ["The values are proportions of measured white cells.", "The white-cell concentration or a count per known volume is needed."],
    markNotes: [{"accept": ["The denominator may have changed between samples."], "notEnough": ["Ten percentage points means ten cells."]}, {"accept": ["If the total concentration doubled, the marker-positive concentration could stay the same."], "notEnough": ["A smaller percentage always means fewer per millilitre."]}],
    model: "The group makes up a smaller fraction. Without the total white-cell concentration, its number per millilitre cannot be determined.",
    explain: "A fraction and a concentration answer different questions.",
    misconception: "A percentage has no volume denominator.",
    hintCue: "What measurement would turn the fraction into a count per millilitre?"
  });
  S("a3-flow", "3.4", "core", "produce", "f173/3.4.flowcytometry#principle", "C:M R:M A:M S:M",
    "In flow cytometry, which property does forward scatter help estimate?",
    [["Cell size", ""], ["The DNA sequence of each cell", "Scatter gives no sequence."], ["The pH inside each cell", "Scatter does not measure pH."], ["The age of the patient", "A cell measurement does not give this."]],
    "Light scattered forwards relates to cell size.", "What property affects how light passes round a cell?");
  X("hplc-interval", "3.4", "core", "produce", "f173/3.4.hplc#trace", "C:L R:M A:L S:L", {
    catchup: "3.4.hplc",
    type: "short",
    stem: "What term describes the time from sample injection until a substance reaches its peak signal at the detector?",
    accepted: ["retention time", "the retention time"],
    model: "Retention time",
    explain: "Read the time at the peak along the horizontal axis.",
    misconception: "Peak area measures the detector response over the peak.",
    hintCue: "Name the time recorded for the substance."
  });
  X("hplc-column", "3.4", "apply", "transfer", "f173/3.4.hplc#column", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "Two substances travel through the same HPLC column. Explain why the substance held more strongly by the column usually gives the later peak.",
    markPoints: ["It spends more time held by the stationary material.", "It reaches the detector later."],
    markNotes: [{"accept": ["It spends less time moving with the liquid."], "notEnough": ["It is heavier."]}, {"accept": ["It has a longer retention time."], "notEnough": ["Its peak is larger."]}],
    model: "The more strongly held substance spends less time travelling with the liquid, so it takes longer to reach the detector.",
    explain: "Link the interaction in the column to the time on the trace.",
    misconception: "A large peak does not mean strong retention.",
    hintCue: "Which phase carries the substance along?"
  });
  X("hplc-standard", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "A standard peaks at 5 minutes under the same conditions as the sample shown. Assess the evidence that the sample contains that substance.",
    figure: {src: "/human-biology/f173-hplc-sample-trace.svg", width: 360, height: 194, alt: "Sample trace with detector signal against time. Peak P is centred at 3 minutes and peak Q at 5 minutes."},
    markPoints: ["Peak Q at 5 minutes matches the standard", "A different substance might also leave at that time."],
    markNotes: [{"accept": ["The later peak has the expected retention time."], "notEnough": ["The sample has two peaks."]}, {"accept": ["Retention time alone cannot confirm identity."], "notEnough": ["The later peak must be the standard."]}],
    model: "Peak Q at 5 minutes matches the standard, so the substance may be present. Another substance could produce a peak at the same time.",
    explain: "Identify the matching observation and the limit of that evidence.",
    misconception: "A time match is not a unique chemical identification.",
    hintCue: "Could anything else give that peak?"
  });
  X("hplc-shape", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "For equal injections of the same substance, peak A is taller than peak B. Both have the same area. Assess the claim that sample A has the higher concentration. The detector responds proportionally in both runs.",
    markPoints: ["The areas are equal.", "The evidence supports equal concentrations."],
    markNotes: [{"accept": ["The total detector responses are the same."], "notEnough": ["A is taller."]}, {"accept": ["A narrower peak can be taller without containing more."], "notEnough": ["Sample A must be stronger."]}],
    model: "The equal areas support equal concentrations. A taller, narrower peak need not have a larger area.",
    explain: "Base this comparison on the signal across the whole peak.",
    misconception: "Height alone can mislead when widths differ.",
    hintCue: "Which measurement combines width and height?"
  });
  X("hplc-volume", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "Sample B gives twice the peak area of sample A for the same substance. Twice as much liquid was injected for B. Explain why this does not establish a higher concentration in B.",
    markPoints: ["A larger injection can contain more substance at the same concentration.", "Compare equal injection volumes or account for their difference."],
    markNotes: [{"accept": ["Doubling the volume at fixed concentration doubles the amount injected."], "notEnough": ["B contains more."]}, {"accept": ["Compare area per unit volume under matching conditions."], "notEnough": ["Use the taller peak."]}],
    model: "Twice the liquid can deliver twice the amount even at equal concentrations. Compare equal volumes under the same conditions.",
    explain: "Separate amount injected from amount per unit volume.",
    misconception: "A doubled response need not mean a doubled concentration.",
    hintCue: "What else changed between runs?"
  });
  X("hplc-calibration", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "number",
    stem: "A 6 mg/L standard has peak area 90 units. A sample gives area 60 for the same substance. Equal volumes were injected and area is directly proportional to concentration. Calculate the sample concentration.",
    correct: 4,
    tolerance: 0,
    answerUnit: "mg/L",
    model: "4 mg/L",
    explain: "The sample gives 60 ÷ 90 of the standard response. Its concentration is 6 × 60 ÷ 90 = 4 mg/L.",
    misconception: "A smaller area than the standard requires a smaller concentration.",
    hintCue: "What fraction of the standard response did the sample give?"
  });
  X("hplc-conditions", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "A reference was run on one column and the sample on a different type of column. Their peaks appeared at different times. Explain why this alone cannot exclude the reference substance.",
    markPoints: ["Different columns can retain the same substance differently.", "Compare with the reference under the sample conditions."],
    markNotes: [{"accept": ["Its interaction with the stationary material can change."], "notEnough": ["The machine is expensive."]}, {"accept": ["Run the reference on the same column with the same method."], "notEnough": ["Compare the peak heights."]}],
    model: "Changing columns can change how long the substance is retained. Repeat the reference run under the sample conditions before interpreting the time difference.",
    explain: "A comparison needs a reference measured by the same method.",
    misconception: "A retention time is not fixed across all methods.",
    hintCue: "What changed besides the sample?"
  });
  X("hplc-overlap", "3.4", "apply", "transfer", "f173/3.4.hplc#trace", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "Two known substances give a single overlapping peak when run together. Assess whether its area can give the separate amount of each substance.",
    markPoints: ["Both substances can contribute to the response.", "The area alone cannot separate their contributions."],
    markNotes: [{"accept": ["Their signals overlap."], "notEnough": ["There is one substance."]}, {"accept": ["They would need to be resolved or measured independently."], "notEnough": ["Divide the area in half."]}],
    model: "The peak can include signal from both substances. Its area alone cannot tell how much came from each.",
    explain: "One recorded peak need not represent a single substance.",
    misconception: "Equal contributions cannot be assumed.",
    hintCue: "What contributes to the recorded signal?"
  });
  X("hplc-choose", "3.4", "apply", "transfer", "f173/3.4.hplc#column", "C:M R:M A:M S:M", {
    catchup: "3.4.hplc",
    type: "written",
    stem: "A laboratory needs to measure two dissolved drugs that its HPLC method separates. Explain one reason to choose HPLC and one practical limitation.",
    markPoints: ["Separate peaks can be compared with suitable drug standards.", "The equipment is costly."],
    markNotes: [{"accept": ["A suitable calibration allows each separated drug to be measured."], "notEnough": ["HPLC is accurate."]}, {"accept": ["The method requires trained staff."], "notEnough": ["It cannot measure dissolved substances."]}],
    model: "The column separates the drugs so each peak can be measured against its own standard. The equipment is expensive.",
    explain: "Connect the benefit to the two substances in this sample.",
    misconception: "Separation alone does not give a concentration without a reference or calibration.",
    hintCue: "What can the laboratory do with two resolved peaks?"
  });
  S("a3-hplc", "3.4", "core", "produce", "f173/3.4.hplc#trace", "C:M R:M A:M S:M",
    "Two equal sample volumes are run under the same conditions. What does a larger peak area for the same substance suggest?",
    [["More of that substance", ""], ["A longer retention time", "Retention time is read along the horizontal axis."], ["A stronger hold on the column", "How strongly it is held affects time, not area."], ["A different substance", "Identity is judged from retention time against a standard."]],
    "Peak area relates to the amount of substance.", "What does a bigger signal mean?");
  X("gel-reference", "3.4", "core", "produce", "f173/3.4.electrophoresis#gel", "C:L R:L A:L S:L", {
    type: "short", stem: "What is the reference mixture of known DNA fragment lengths run alongside sample lanes called?",
    accepted: ["ladder", "DNA ladder", "size ladder", "DNA size ladder", "molecular weight marker", "size marker", "DNA size marker", "molecular size marker"], model: "DNA ladder (size marker)",
    explain: "Compare the position of a sample band with bands of known fragment length.", misconception: "The wells hold the samples; they do not give a fragment length.", hintCue: "What is the reference lane called?" });
  X("gel-shortest", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#gel", "C:M R:M A:M S:M", {
    type: "written", stem: "Compare sample lanes A and B. Explain which contains the shortest visible DNA fragment, using the wells as your reference.",
    figure: {src:"/assets/diagram-bank/dna-gel-four-lanes.svg",width:360,height:330,alt:"Wells are at the top. From top to bottom, the ladder has four bands. A has bands level with the first and third, B with the second and fourth, and C with the first and third."},
    markPoints: ["Lane B has a band farther from its well than either band in lane A.", "Shorter DNA fragments move more easily through the gel and travel farther during the same run."],
    markNotes: [{accept:["the lowest B band is farthest from the start"],notEnough:["B has two bands"]},{accept:["the gel slows longer DNA more"],notEnough:["short DNA has a positive charge"]}],
    model: "Lane B contains the shortest visible fragment. Its lowest band travelled farthest from its well. Shorter DNA fragments pass through the gel mesh more easily.",
    explain: "Compare distances from the wells, not the number of bands.", misconception: "Two lanes with two bands need not contain the same fragment lengths.", hintCue: "Which sample band ended farthest from the wells?" });
  X("gel-size", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#gel", "C:M R:M A:L S:M", {
    type: "number", stem: "On one DNA gel, ladder fragments of 900, 600 and 300 base pairs travel 12, 20 and 33 mm respectively. A sample band travels 20 mm. Estimate its length in base pairs.",
    correct:600,tolerance:0,answerUnit:"base pairs",model:"600 base pairs",
    explain:"Compare bands from the same run. The 600-base-pair reference travelled the same 20 mm.",misconception:"Distance in millimetres is not fragment length in base pairs.",hintCue:"Find the reference with the same travel distance." });
  X("gel-resolution", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#gel", "C:M R:M A:M S:M", {
    type:"written",stem:"A mixture contains two fragments of very similar length but shows one broad band. Explain how both fragments could be present.",
    markPoints:["Similar lengths can migrate similar distances.", "If the bands overlap, the gel cannot resolve them separately."],
    markNotes:[{accept:["similar mobility through the gel"],notEnough:["both are DNA"]},{accept:["two signals can appear as one band"],notEnough:["one fragment must have disappeared"]}],
    model:"The fragments move nearly the same distance. Their bands can overlap, so a single visible band may contain both lengths.",
    explain:"Resolution limits how small a difference the method can distinguish.",misconception:"One visible band does not guarantee one molecular species.",hintCue:"What if two bands occupy almost the same position?" });
  X("gel-sequence-limit", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#gel", "C:M R:M A:M S:M", {
    type:"written",stem:"Two DNA bands align on a size-separating gel. Explain whether this establishes that the fragments have the same base sequence.",
    markPoints:["The alignment supports similar fragment lengths.", "Different base sequences can have the same number of base pairs."],
    markNotes:[{accept:["similar sizes within the resolution of the gel"],notEnough:["the bands look identical"]},{accept:["base order can differ at the same length"],notEnough:["they contain the same bases without considering order"]}],
    model:"The bands are consistent with fragments of similar length. Two fragments can have the same length but a different order of bases, so alignment alone cannot establish identical sequences.",
    explain:"Size separation does not read base order.",misconception:"Matching positions are evidence about migration, not sequence identity.",hintCue:"What property does this gel separate?" });
  X("electro-ions", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#other", "C:M R:M A:M S:M", {
    type:"written",stem:"A positive ion and a negative ion are free to move in still liquid between two electrodes. Describe the direction each moves when a voltage is applied.",
    markPoints:["The positive ion moves towards the negative electrode.", "The negative ion moves towards the positive electrode."],
    markNotes:[{accept:["cation towards the cathode"],notEnough:["both move towards the positive electrode"]},{accept:["anion towards the anode"],notEnough:["charge only affects speed"]}],
    model:"The positive ion moves towards the negative electrode. The negative ion moves towards the positive electrode. Opposite charges attract.",
    explain:"DNA is one negatively charged example; other particles can have the opposite charge.",misconception:"Electrophoresis does not move every particle in the same direction.",hintCue:"Which electrode attracts each charge?" });
  X("electro-cell", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#other", "C:M R:M A:M S:M", {
    type:"written",stem:"Two groups of whole cells have similar diameters but different surface charges. Explain why they could move differently during electrophoresis.",
    markPoints:["An electric field acts on the charged cell surfaces.", "Different surface charges can give different migration speeds or directions despite similar cell size."],
    markNotes:[{accept:["the cells carry net surface charge"],notEnough:["the cells contain DNA"]},{accept:["their electrical mobilities can differ"],notEnough:["the heavier cells settle first"]}],
    model:"The electric field acts on the cell surfaces. Differences in surface charge can change migration even when the cells have similar diameters.",
    explain:"Here the moving objects are intact cells.",misconception:"Settling under gravity is a different process.",hintCue:"Which part of an intact cell interacts with the surrounding liquid?" });
  X("electro-protein", "3.4", "apply", "transfer", "f173/3.4.electrophoresis#other", "C:M R:M A:M S:M", {
    type:"written",stem:"Two proteins of the same size carry different net charges under the test conditions. Explain why a DNA size ladder alone cannot predict where each protein will finish.",
    markPoints:["Protein migration under these conditions depends on charge as well as size.", "A DNA ladder relates the migration of DNA fragments to their lengths, not the migration of those proteins."],
    markNotes:[{accept:["the proteins need not move alike even at the same size"],notEnough:["they both contain amino acids"]},{accept:["suitable protein references would be needed for comparison"],notEnough:["use a longer DNA ladder"]}],
    model:"The proteins can move differently because their charges differ. The DNA ladder gives reference positions for DNA fragments. It does not calibrate protein migration under these conditions.",
    explain:"A useful reference must fit both the material and the separation method.",misconception:"Size is not the only influence on the migration of these proteins.",hintCue:"Which property differs between the proteins?" });
  X("electro-target-copy", "3.4", "core", "produce", "f173/3.4.electrophoresis#other", "C:L R:L A:L S:L", {
    type:"short",stem:"Which technique makes many copies of a chosen DNA region before electrophoresis when there is very little starting material?",
    accepted:["PCR","polymerase chain reaction","the polymerase chain reaction"],model:"Polymerase chain reaction (PCR)",
    explain:"PCR increases the amount of target DNA available to detect. Electrophoresis separates fragments.",misconception:"A gel separates existing DNA without copying it.",hintCue:"What does the abbreviation for this copying technique stand for?" });
  S("a3-electro", "3.4", "core", "produce", "f173/3.4.electrophoresis#gel", "C:M R:M A:M S:M",
    "Which way does DNA move during electrophoresis, and why?",
    [["To the positive end, as DNA is negative", ""], ["To the negative end, as DNA is positive", "DNA carries a negative charge."], ["Upwards, as DNA is very light", "The voltage, not weight, moves it."], ["Nowhere, as DNA has no charge", "DNA is charged, so it moves."]],
    "Opposite charges attract.", "What is the charge on DNA?");
  X("sensor-hormone", "3.5.3", "core", "produce", "f173/3.5.3.biosensors#choose", "C:L R:L A:L S:L", {
    type: "short", stem: "Which hormone does a home pregnancy test detect?",
    accepted: ["hCG", "human chorionic gonadotrophin", "human chorionic gonadotropin"], model: "Human chorionic gonadotrophin (hCG)",
    explain: "Antibodies in the test bind hCG.", misconception: "The test detects a hormone rather than an embryo.", hintCue: "Which hormone is abbreviated to three letters?" });
  X("sensor-binding", "3.5.3", "core", "produce", "f173/3.5.3.biosensors#choose", "C:L R:L A:L S:L", {
    type: "short", stem: "Which type of protein binds the target hormone on a pregnancy test strip?",
    accepted: ["antibody", "antibodies", "monoclonal antibody", "monoclonal antibodies", "immunoglobulin"], model: "Antibody",
    explain: "An antibody has a binding site for the target. Glucose test strips typically use an enzyme instead.", misconception: "The hormone is the target rather than the recognition protein.", hintCue: "Which protein binds an antigen?" });
  X("sensor-sequence", "3.5.3", "core", "complete", "f173/3.5.3.biosensors#parts", "C:M R:M A:M S:L", {
    type: "order", stem: "Order the events in an enzyme-based glucose meter.",
    items: ["Blood reaches the strip", "Glucose reacts at the enzyme layer", "The meter measures an electrical signal", "The display shows a glucose concentration"],
    model: "Sample reaches strip → enzyme reaction → electrical measurement → displayed concentration.",
    explain: "The meter uses its calibration to relate the measured signal to the amount of glucose.", misconception: "The display reports a measurement made earlier in the chain.", hintCue: "Which event needs the sample to have reached the enzyme?" });
  X("sensor-range", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#parts", "C:M R:M A:M S:M", {
    type: "number", stem: "In its calibrated range, a sensor gives 8 µA at 4 mmol/L and 16 µA at 8 mmol/L. The relationship is linear. Calculate the concentration for 12 µA.",
    correct: 6, tolerance: 0, answerUnit: "mmol/L", model: "6 mmol/L",
    explain: "12 µA is halfway between 8 and 16 µA. The concentration is halfway between 4 and 8 mmol/L, which is 6 mmol/L.", misconception: "Current and concentration have different units.", hintCue: "Where does 12 lie between the two known signals?" });
  X("sensor-threshold", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#choose", "C:M R:M A:M S:M", {
    type: "written", stem: "A valid strip test gives a negative result. Explain how the target molecule could still be present.",
    markPoints: ["The test needs a minimum signal to give a positive result.", "A low target concentration can produce a signal below that threshold."],
    markNotes: [{accept:["a detection limit"],notEnough:["the strip passed its check"]},{accept:["there may be too little target to detect"],notEnough:["there is definitely no target"]}],
    model: "The target could be present at a concentration too low to generate a positive signal. The strip reports that it did not detect the target in this sample.",
    explain: "A valid test can still have a detection limit.", misconception: "A negative result does not establish zero concentration.", hintCue: "How strong must a signal be to register?" });
  X("sensor-control", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#choose", "C:M R:M A:M S:M", {
    type: "written", stem: "A control should read 4.8–5.2 mmol/L. A meter reads 6.4 mmol/L twice. Explain why agreement between the readings is insufficient for using this meter with these strips.",
    markPoints: ["The readings agree with each other but both exceed the known range.", "The system may give consistently biased results and needs checking before sample results are trusted."],
    markNotes: [{accept:["repeatable but outside the expected range"],notEnough:["the two results agree"]},{accept:["repeat the control with properly stored strips and investigate if it still fails"],notEnough:["average the two values"]}],
    model: "Both readings are high for this control. Their agreement shows repeatability, but the check against a known value failed. Check the meter and strips before relying on a sample reading.",
    explain: "Repeat measurements and a known control answer different questions.", misconception: "A repeatable error can affect both readings.", hintCue: "Compare 6.4 with the expected range." });
  X("sensor-select", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#choose", "C:M R:M A:M S:M", {
    type: "written", stem: "A laboratory needs to track small changes in glucose concentration. Compare a positive-or-negative glucose strip with a calibrated glucose meter for this purpose.",
    markPoints: ["A threshold strip can stay positive while the concentration changes.", "A numerical meter reading allows comparison over time within its range and precision."],
    markNotes: [{accept:["a strip only shows which side of its threshold the sample lies"],notEnough:["both detect glucose"]},{accept:["compare numerical results if changes are large enough for the meter to resolve"],notEnough:["any meter detects every change"]}],
    model: "The strip may give the same positive result at several concentrations. The meter gives numerical values, so it can show a change large enough to measure within its calibrated range.",
    explain: "Match the output to the question being asked.", misconception: "Detecting a substance and measuring how much is present are different tasks.", hintCue: "Could two concentrations produce the same strip result?" });
  X("sensor-specificity", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#parts", "C:M R:M A:M S:M", {
    type: "written", stem: "A student wants to measure a different sugar with a glucose strip by changing the display units. Explain why this change would be insufficient.",
    markPoints: ["The enzyme on the strip recognises glucose.", "Changing the units cannot make the enzyme recognise the other sugar or generate a signal specific to it."],
    markNotes: [{accept:["the active site is specific to glucose"],notEnough:["the screen is small"]},{accept:["a suitable recognition element for the other sugar is needed"],notEnough:["change the units again"]}],
    model: "The enzyme determines which sugar produces the reaction. Changing display units changes how a value is reported, but leaves that recognition step unchanged.",
    explain: "Choose the recognition element to match the target.", misconception: "The screen does not select the molecule.", hintCue: "Which part first interacts with the sugar?" });
  X("sensor-storage", "3.5.3", "apply", "transfer", "f173/3.5.3.biosensors#choose", "C:M R:M A:M S:M", {
    type: "written", stem: "An opened pack of glucose strips was left in a damp room. Explain why the effect on the reading cannot be corrected by simply adding a fixed amount.",
    markPoints: ["Damp may impair the strips and alter the response to glucose.", "The size and direction of the error are unknown, so a fixed correction is unsupported."],
    markNotes: [{accept:["the strips may no longer give their calibrated response"],notEnough:["the room was damp"]},{accept:["use correctly stored strips and check with a known control"],notEnough:["always add one unit"]}],
    model: "Damp can damage the strips. The storage history gives no measurement of the resulting error. Use correctly stored strips and check the system with a known control.",
    explain: "A storage problem identifies a possible source of error, not its magnitude.", misconception: "Damage need not cause the same shift in every reading.", hintCue: "What evidence gives the size of the error?" });
  S("a3-biosensor", "3.5.3", "core", "produce", "f173/3.5.3.biosensors#parts", "C:M R:M A:M S:M",
    "What does the transducer in a biosensor do?",
    [["Turns the change into a signal", ""], ["Recognises the target molecule", "The enzyme or antibody does the recognising."], ["Stores the sample until later", "It does not store samples."], ["Destroys any other molecules", "It does not remove other molecules."]],
    "The transducer converts a chemical change into a measurable signal.", "What is produced for the display?");
  S("a3-transmission", "3.5.2", "core", "produce", "f173/3.5.2.colorimetry#cuvette", "C:M R:M A:M S:M",
    "A colorimeter shows 80 %T. What percentage of the light does not pass through?",
    [["20%, absorbed or scattered", ""], ["80%, absorbed by the sample", "80% is the light that passes through."], ["100%, as nothing is seen", "Most of the light passes."], ["8%, a tenth of the reading", "This calculation takes a tenth of the reading rather than finding the remainder."]],
    "100% minus 80% is 20%.", "What is left after the transmitted light?");

  // ---- Specification coverage questions, added 22 Dec
  X("haem-range", "2.3", "apply", "transfer", "f173/2.3.haematology#counts", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A laboratory reports haemoglobin of 109 g/L. The applicable reference range is 120–160 g/L. Calculate how far the result falls below the lower limit, in g/L.",
    correct: 11,
    tolerance: 0.001,
    answerUnit: "g/L",
    model: "11 g/L.",
    explain: "Use the lower limit: 120 − 109 = 11 g/L.",
    misconception: "Subtracting from 160 uses the upper limit rather than the boundary crossed.",
    hintCue: "Which end of the range is nearest to the result?"
  });
  X("haem-film", "2.3", "apply", "transfer", "f173/2.3.haematology#counts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compare the central cell with the surrounding round cells in this blood film. Use one visible feature to support identifying the central cell as a white blood cell.",
    figure: {"src": "/assets/micrographs/hb-wbc-neutrophil.webp", "width": 300, "height": 300, "alt": "The central cell contains a dark structure with connected lobes. Surrounding round cells have pale centres.", "credit": "Echinaceapallida", "source": "https://commons.wikimedia.org/wiki/File:Blood-neutrophil1.jpg", "licence": "https://creativecommons.org/licenses/by-sa/4.0/", "adaptation": "Cropped to one cell, resized and converted to WebP; no colour or brightness change."},
    markPoints: ["The central cell contains a dark, lobed structure consistent with a stained nucleus.", "The surrounding mature red cells show no such nucleus, supporting the distinction."],
    markNotes: [{"accept": ["several connected dark lobes within the central cell"], "notEnough": ["saying only that it is purple"]}, {"accept": ["the round red cells have pale centres without a dark nucleus"], "notEnough": ["claiming the pale centres are nuclei"]}],
    model: "The central cell has a dark, lobed nucleus. The surrounding round cells lack a visible nucleus. That contrast supports a white blood cell among mature red cells.",
    explain: "Connect the location and shape of the stained structure to the identification.",
    misconception: "The colour of the surrounding background is not a cell feature.",
    hintCue: "Compare what is visible inside each cell."
  });
  X("haem-method", "2.3", "apply", "transfer", "f173/2.3.haematology#counts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A doctor asks whether the platelet count is low and whether red cells are unusually shaped. Justify using both a full blood count and a stained blood film.",
    markPoints: ["The full blood count gives a platelet count per volume for comparison with a reference range.", "The film shows individual red-cell shapes, which a count alone cannot establish."],
    markNotes: [{"accept": ["quantitative platelet result"], "notEnough": ["stating only that blood is tested"]}, {"accept": ["microscopic examination reveals morphology"], "notEnough": ["assuming a low count identifies the cells’ shape"]}],
    model: "Use the count to compare platelets with the laboratory range. Examine the film to see individual red cells and assess their shape.",
    explain: "Choose the measurement that answers each question.",
    misconception: "The number of cells in one pictured field is not a platelet count per litre.",
    hintCue: "Which question needs numbers and which needs an image?"
  });
  X("haem-iron", "2.3", "apply", "transfer", "f173/2.3.haematology#counts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient has low haemoglobin and low ferritin. Explain what each finding contributes to an assessment of iron deficiency anaemia.",
    markPoints: ["Low haemoglobin relative to the applicable range supports anaemia.", "Low ferritin supports depleted iron stores and helps explain the anaemia."],
    markNotes: [{"accept": ["reduced haemoglobin concentration"], "notEnough": ["assuming haemoglobin measures iron stores directly"]}, {"accept": ["supports iron deficiency as a cause"], "notEnough": ["claiming low ferritin establishes the reason the iron was lost"]}],
    model: "Haemoglobin indicates whether anaemia is present. Ferritin adds evidence about iron stores. Together the results support iron deficiency anaemia, though they do not explain why stores are low.",
    explain: "Separate evidence about the condition from evidence about its cause.",
    misconception: "Low haemoglobin alone does not identify iron deficiency.",
    hintCue: "Which result describes iron stores?"
  });
  X("haem-group", "2.3", "core", "produce", "f173/2.3.haematology#typing", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Red cells clump with both anti-A and anti-B reagents. What is their ABO group?",
    accepted: ["AB", "group AB", "blood group AB", "type AB"],
    model: "Group AB.",
    explain: "Each reagent clumps cells carrying its matching antigen, so both A and B antigens are present.",
    misconception: "Group O cells lack both antigens and would not clump with either reagent.",
    hintCue: "Which two antigens were detected?"
  });
  X("haem-compatibility", "2.3", "apply", "transfer", "f173/2.3.haematology#typing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A group B patient has anti-A antibodies. Explain why transfusing group A red cells could harm this patient.",
    markPoints: ["Anti-A in the recipient can bind to A antigens on the donor red cells.", "This can cause clumping and destruction of the transfused red cells."],
    markNotes: [{"accept": ["recipient antibodies recognise donor A antigens"], "notEnough": ["reversing the source of the antibody and antigen"]}, {"accept": ["agglutination or haemolysis can cause a transfusion reaction"], "notEnough": ["saying only that the groups differ"]}],
    model: "The recipient’s anti-A can bind to A antigens on the donated cells. They may clump and be destroyed, causing a transfusion reaction.",
    explain: "Track which blood supplies the antibodies and which supplies their target.",
    misconception: "ABO group alone does not cover every clinical compatibility check.",
    hintCue: "Where are the A antigens in this scenario?"
  });
  X("haem-high-count", "2.3", "apply", "transfer", "f173/2.3.haematology#counts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A white cell count is above the laboratory reference range. Assess the conclusion that the patient definitely has an infection.",
    markPoints: ["The count is compatible with infection but is not specific to it.", "Additional findings such as symptoms, examination or further investigations are needed to assess the cause."],
    markNotes: [{"accept": ["other causes can increase white cell count"], "notEnough": ["treating above-range as a diagnosis"]}, {"accept": ["a blood film or other appropriate evidence can inform further assessment"], "notEnough": ["repeating the diagnostic claim without further evidence"]}],
    model: "An infection could raise the count. The result measures the number of cells, not what made it rise. Other findings are needed to interpret it.",
    explain: "State the observation before interpreting possible causes.",
    misconception: "One result outside a range cannot identify a unique disease.",
    hintCue: "What did the laboratory actually measure?"
  });

  S("a2-iron-test", "2.3", "core", "produce", "f173/2.3.haematology#counts", "C:M R:M A:M S:M",
    "A patient has anaemia. Why is the iron level in the blood measured?",
    [["To investigate whether iron deficiency could be contributing", ""], ["To find the patient's ABO blood group", "Blood typing finds the blood group."], ["To count the white blood cells", "A blood count does that."], ["To check for a bacterial infection", "Iron level does not show infection."]],
    "Anaemia has several causes. Iron studies help assess whether iron deficiency is contributing; serum iron alone does not establish the cause.", "What might the anaemia be caused by?");
  S("a2-blood-group-o", "2.3", "core", "produce", "f173/2.3.haematology#typing", "C:M R:M A:M S:M",
    "A blood sample does not clump with anti-A or with anti-B. What is the blood group?",
    [["Group O", ""], ["Group A", "Group A cells clump with anti-A."], ["Group B", "Group B cells clump with anti-B."], ["Group AB", "Group AB cells clump with both."]],
    "No clumping means that neither antigen A nor antigen B is present.", "Which group has neither antigen?");
  X("findings-label", "2.4", "apply", "transfer", "f173/2.4.microbiology#reports", "C:M R:M A:L S:M", {
    type: "written", stem: "The specimen label says P14. Its report says P41. Explain why the finding cannot yet be assigned to P14.",
    markPoints: ["The identifiers refer to different records.", "The link between the specimen and the result must be verified before attributing the result to a person."],
    markNotes: [{accept: ["The codes differ."], notEnough: ["Something is wrong. State the mismatch."]}, {accept: ["The finding could belong to another specimen."], notEnough: ["It must be a typing error. That assumes the cause."]}],
    model: "The codes differ. Until the laboratory verifies which specimen the report describes, the result cannot be attributed to P14.",
    explain: "A result can be technically correct and still be attached to the wrong record.", misconception: "Similar-looking codes do not establish identity.", hintCue: "What link is missing?" });
  X("findings-scope", "2.4", "apply", "transfer", "f173/2.4.microbiology#reports", "C:M R:M A:M S:M", {
    type: "written", stem: "A report says “target not detected in this sample”. Explain why “the sample contains no microorganisms” goes beyond the evidence.",
    markPoints: ["The report concerns one target.", "Other microorganisms could be present without being reported by this test."],
    markNotes: [{accept: ["Only the stated target was tested for."], notEnough: ["The test could be wrong. Consider its scope."]}, {accept: ["The test gives no result for other organisms."], notEnough: ["The sample must contain others. Their presence is unknown."]}],
    model: "The result concerns the named target. It gives no evidence about whether other microorganisms were present.",
    explain: "Keep a negative conclusion within the scope of the test and specimen.", misconception: "A negative result for one target does not establish sterility.", hintCue: "What was the test designed to detect?" });
  X("findings-cause", "2.4", "apply", "transfer", "f173/2.4.microbiology#reports", "C:M R:M A:M S:M", {
    type: "written", stem: "A skin sample contains an organism also found on healthy skin. Explain why this finding alone cannot establish the cause of a rash.",
    markPoints: ["The result establishes presence in the sample.", "Presence on healthy skin provides another explanation for the finding, independent of the rash."],
    markNotes: [{accept: ["The organism was detected."], notEnough: ["The patient has an infection. This assumes causation."]}, {accept: ["It may have been present before the rash as part of the usual skin microbiota."], notEnough: ["It can never cause illness. The evidence does not show that either."]}],
    model: "The organism was present, but it also occurs on healthy skin. It could have been there independently of the rash.",
    explain: "Laboratory findings are interpreted alongside clinical evidence.", misconception: "Finding an organism does not by itself show that it caused the symptoms.", hintCue: "What could explain the same finding on healthy skin?" });
  X("findings-coverage", "2.4", "apply", "produce", "f173/2.4.microbiology#reports", "C:M R:M A:L S:M", {
    type: "number", stem: "A batch contains 25 reports. Two are pending and three are invalid. Of the completed, valid reports, five are positive. Calculate the percentage positive among the completed, valid reports.",
    correct: 25, tolerance: 0.001, answerUnit: "%", model: "25%.", explain: "25 − 2 − 3 = 20 valid reports. 5 ÷ 20 × 100% = 25%.", misconception: "Including pending or invalid reports treats an unknown outcome as negative.", hintCue: "Which reports have an interpretable outcome?" });
  S("findings-observation", "2.4", "core", "complete", "f173/2.4.microbiology#reports", "C:M R:M A:L S:M",
    "A laboratory photograph shows two pale circular patches. Which entry records only what is visible?",
    [["Two pale, roughly circular patches are visible", ""], ["Two different species are present", "Patch count does not establish species count."], ["Both patches contain the same species", "Similar appearance alone does not establish identity."], ["The sample is contaminated", "The picture alone does not explain how the patches arose."]],
    "Record the number, shape and appearance separately from any interpretation.", "What can a reader check directly in the photograph?");
  X("findings-invalid", "2.4", "core", "produce", "f173/2.4.microbiology#reports", "C:L R:M A:L S:L", {
    type: "short", stem: "A laboratory reports that a test failed its quality check. Which status applies to its result: positive, negative or invalid?",
    accepted: ["invalid", "invalid result", "invalid test", "inconclusive", "uninterpretable"], model: "Invalid.", explain: "A failed quality check prevents interpretation in either direction.", misconception: "A negative result requires a valid test.", hintCue: "Can the result be interpreted?" });
  X("findings-disposal", "2.4", "apply", "produce", "f173/2.4.microbiology#safe", "C:M R:M A:L S:M", {
    type: "written", stem: "A used laboratory container looks clean. Explain why appearance alone cannot establish that it is safe for ordinary waste.",
    markPoints: ["Microorganisms can be present without being visible.", "Discarding contaminated material could expose people who handle the waste."],
    markNotes: [{accept: ["The absence of visible residue does not establish sterility."], notEnough: ["It looks dirty. The question says it looks clean."]}, {accept: ["People handling waste could come into contact with microorganisms."], notEnough: ["It is unsafe. Explain who could be exposed."]}],
    model: "Microorganisms can remain on a surface that looks clean. Ordinary disposal could expose waste handlers, so the laboratory's waste rules still apply.",
    explain: "The disposal decision depends on the material’s use and hazard.", misconception: "Visual inspection cannot establish sterility.", hintCue: "What could be present but invisible?" });
  S("findings-role", "2.4", "core", "complete", "f173/2.4.microbiology#safe", "C:M R:M A:L S:L",
    "A sample is contaminated during handling. Which consequence concerns the validity of the report?",
    [["The reported finding may come from outside the original sample", ""], ["The original sample must have contained the reported organism", "Contamination introduces another possible source."], ["Every result in the batch must be negative", "One contamination event does not establish other outcomes."], ["A result recorded twice becomes valid", "Copying the same result does not resolve its origin."]],
    "Asepsis helps preserve the link between the specimen and the reported finding.", "Which answer concerns where the finding came from?");
  S("a2-lawn-plate", "2.4", "core", "produce", "f173/2.4.microbiology#plates", "C:M R:M A:M S:M",
    "Which plate is most suitable for testing antibiotic discs?",
    [["A lawn plate, with even growth", ""], ["A streak plate, with single colonies", "Single colonies do not show clear zones around discs."], ["An uninoculated sterile plate", "There would be no bacteria to test."], ["A plate left open to the air", "That would be contaminated."]],
    "Even growth over the surface lets clear zones around the discs be compared.", "Which plate has bacteria all over the surface?");
  X("assay-target", "2.5", "core", "produce", "f173/2.5.immunoassays#principle", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Which hormone is the target of a urine pregnancy immunoassay?",
    accepted: ["hCG", "human chorionic gonadotrophin", "human chorionic gonadotropin"],
    model: "Human chorionic gonadotrophin (hCG).",
    explain: "The antibody recognises hCG. The label makes binding detectable.",
    misconception: "The antibody in the strip is the reagent; hCG is the target in the sample.",
    hintCue: "Give the hormone name or its abbreviation."
  });
  X("assay-binding", "2.5", "apply", "transfer", "f173/2.5.immunoassays#principle", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An assay uses an antibody carrying a coloured label. Explain the separate roles of the binding site and the label.",
    markPoints: ["The antibody binding site preferentially recognises the target.", "The label provides a detectable signal when it accumulates at the readout."],
    markNotes: [{"accept": ["complementary shape or chemistry enables binding"], "notEnough": ["saying the dye selects the hormone"]}, {"accept": ["allows binding to be seen or measured"], "notEnough": ["describing the label as the target"]}],
    model: "The binding site determines which molecules the antibody recognises. The label makes the captured material detectable.",
    explain: "Trace recognition and readout separately.",
    misconception: "A darker label does not by itself make recognition more specific.",
    hintCue: "Which part recognises the target?"
  });
  X("assay-cross", "2.5", "apply", "transfer", "f173/2.5.immunoassays#principle", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An assay gives a signal in a sample containing a molecule similar to its target. A separate measurement finds no target. Explain a possible reason for the signal.",
    markPoints: ["The similar molecule may bind to the assay antibody.", "This can generate a signal that is interpreted as target present: a false positive."],
    markNotes: [{"accept": ["cross-reaction because the molecules share a feature recognised by the antibody"], "notEnough": ["saying that all antibodies bind all proteins"]}, {"accept": ["the signal can come from another molecule"], "notEnough": ["assuming the separate result is certainly wrong"]}],
    model: "The similar molecule may fit the antibody binding site and generate a signal. This would give a positive result even though the target is absent.",
    explain: "Use cross-reactivity as a possible explanation, rather than proof of what happened.",
    misconception: "High specificity does not guarantee perfect specificity.",
    hintCue: "What besides the intended target could have bound?"
  });
  X("assay-strips", "2.5", "apply", "transfer", "f173/2.5.immunoassays#results", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Both strips show a line at T. Use the diagram to interpret each strip. For this assay, a positive result requires a line at both C and T.",
    figure: {src: "/human-biology/f173-assay-lines.svg", width: 340, height: 148, alt: "Strip L has vertical lines at C and T. Strip M has a vertical line at T only."},
    markPoints: ["Strip L has both lines, supporting target detected.", "Strip M has no C line, so its result is invalid even though T is visible."],
    markNotes: [{"accept": ["L is a valid positive"], "notEnough": ["reporting a concentration from the line"]}, {"accept": ["M must be repeated with a fresh test"], "notEnough": ["calling M negative or positive from T alone"]}],
    model: "L has the control and test lines required for a positive reading. M lacks the control line; its test line cannot be interpreted.",
    explain: "Check the control before reading the test line.",
    misconception: "A test line cannot validate its own strip.",
    hintCue: "Which strip meets the stated rule?"
  });
  X("assay-calibration", "2.5", "apply", "transfer", "f173/2.5.immunoassays#results", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A hormone assay gives signals of 12 and 28 units for standards of 4 and 12 ng/mL respectively. A sample gives 18 units. Calculate its concentration in ng/mL on the straight line between the standards.",
    correct: 7,
    tolerance: 0.001,
    answerUnit: "ng/mL",
    model: "7 ng/mL.",
    explain: "A change of 16 signal units corresponds to 8 ng/mL. The sample is 6 signal units above the lower standard, so add 3 ng/mL to 4 ng/mL.",
    misconception: "The detector signal of 18 units is not itself a concentration of 18 ng/mL.",
    hintCue: "Find the change in concentration for each additional signal unit."
  });
  X("assay-monitor", "2.5", "apply", "transfer", "f173/2.5.immunoassays#results", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A clinic wants to know whether a hormone concentration fell between two visits. Both qualitative tests are positive. Justify the type of measurement needed.",
    markPoints: ["A positive qualitative test indicates detection at each visit but gives no concentration.", "Use comparable quantitative measurements with a calibration to compare the two concentrations."],
    markNotes: [{"accept": ["both could remain above the detection threshold despite a fall"], "notEnough": ["assuming two positive tests mean equal concentrations"]}, {"accept": ["report a numerical value with units at each visit"], "notEnough": ["repeating the same positive/negative reading"]}],
    model: "Both visits could yield positive results even if the concentration fell. The clinic needs calibrated concentration measurements on comparable samples from the two visits.",
    explain: "Choose the output that answers the clinical question.",
    misconception: "Counting the number of positive tests does not measure the size of a change.",
    hintCue: "What information is missing from a positive result?"
  });
  X("assay-marker", "2.5", "apply", "transfer", "f173/2.5.immunoassays#principle", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An immunoassay measures PSA in blood. A result is above the laboratory reference range. Assess the claim that this establishes prostate cancer.",
    markPoints: ["The assay measures a protein concentration rather than directly identifying cancer.", "An elevated value can have other causes and needs interpretation alongside further clinical evidence."],
    markNotes: [{"accept": ["PSA is the measured target"], "notEnough": ["saying the assay detected cancer cells"]}, {"accept": ["the result can support further assessment"], "notEnough": ["stating an elevated result proves a diagnosis"]}],
    model: "The assay detects PSA and the result is above the range. The measurement alone cannot distinguish cancer from other causes of a raised PSA.",
    explain: "Separate specificity for a molecule from specificity for a disease.",
    misconception: "An antibody can recognise its intended target even when the proposed diagnosis is incorrect.",
    hintCue: "What exactly does the antibody recognise?"
  });

  S("a2-qual-quant", "2.5", "core", "produce", "f173/2.5.immunoassays#results", "C:M R:M A:M S:M",
    "Which statement describes a qualitative result?",
    [["It shows whether a substance is present", ""], ["It gives a concentration with a unit", "That is a quantitative result."], ["It is always more accurate", "Qualitative results are not always more accurate."], ["It needs no control to be valid", "Controls are still needed."]],
    "Qualitative results say present or absent. Quantitative results say how much.", "Which kind of result has no number?");
  S("a2-assay-false-negative", "2.5", "core", "produce", "f173/2.5.immunoassays#results", "C:M R:M A:M S:M",
    "Why can a pregnancy test taken very early give a false negative?",
    [["The hCG concentration is still too low", ""], ["The antibodies bind every hormone", "The antibodies are specific to hCG."], ["The control line always fails early", "The control line does not depend on the stage of pregnancy."], ["Urine contains no hormones at all", "Urine does contain hormones."]],
    "Every test has a lowest concentration that it can detect.", "How much hCG is there very early on?");
  S("a3-strip-limit-other", "3.1", "core", "produce", "f173/3.1.strips#other", "C:M R:M A:M S:M",
    "A urine strip is positive for leukocytes. What is the most reasonable conclusion?",
    [["Infection is possible; confirm it", ""], ["A urinary infection is now certain", "A strip is a screening test, not a diagnosis."], ["The person certainly has diabetes mellitus", "Glucose, not leukocytes, is linked to diabetes."], ["The strip must be out of date", "Nothing suggests that the strip is faulty."]],
    "Leukocytes can occur with inflammation or infection. Symptoms and other findings help establish the cause.", "Is a strip a screening test or a diagnosis?");
  X("gcms-retention", "3.3.2", "core", "produce", "f173/3.3.2.gcms#separate", "C:M R:M A:M S:M", {
    type: "short",
    stem: "What term means the time between injecting a sample and detecting a particular chromatographic peak?",
    accepted: ["retention time", "the retention time"],
    model: "Retention time.",
    explain: "Read along the time axis to the peak. Peak area measures a different property.",
    misconception: "The time of the final peak is not the retention time for every component.",
    hintCue: "Give the name of the interval for one component."
  });
  X("gcms-phase", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#separate", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A dissolved compound decomposes before it can be vaporised. Compare GC and LC for separating it intact.",
    markPoints: ["GC requires the compound to enter the gas phase without breaking down.", "LC carries the dissolved compound through the column with a liquid and is therefore the better fit here."],
    markNotes: [{"accept": ["decomposition would change what is analysed by GC"], "notEnough": ["saying GC cannot analyse any liquid sample"]}, {"accept": ["a liquid mobile phase avoids the need to vaporise the compound"], "notEnough": ["saying only that LC is more accurate"]}],
    model: "GC would risk measuring breakdown products. LC can separate the dissolved compound without first turning it into a gas.",
    explain: "Select the method from the sample property that matters.",
    misconception: "The original sample being liquid does not by itself rule out GC.",
    hintCue: "What must happen before a compound can travel in a carrier gas?"
  });
  X("gcms-coelute", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two reference compounds have the same retention time but different mass spectra. An unknown has that retention time. Explain what additional comparison would help distinguish the references.",
    markPoints: ["Compare the unknown spectrum with both reference spectra.", "Use the pattern of m/z peaks and relative intensities because retention time alone fits both."],
    markNotes: [{"accept": ["compare the whole ion pattern with both candidates"], "notEnough": ["matching only one ion common to both"]}, {"accept": ["matching characteristic peaks can favour one candidate"], "notEnough": ["assuming the shared retention time settles identity"]}],
    model: "Compare the positions and relative intensities of the unknown’s spectral peaks with both references. Their shared retention time cannot distinguish them.",
    explain: "Seek evidence that differs between the two candidates.",
    misconception: "Repeating the same retention-time comparison does not resolve the ambiguity.",
    hintCue: "Which measurement differs between the references?"
  });
  X("gcms-trace", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M", {
    type: "written",
    stem: "The trace shows a sample run. Reference P peaks at 2 minutes and reference Q at 4 minutes under the same conditions. The spectrum at the later sample peak differs from Q. Assess the identification of that peak as Q.",
    figure: {src: "/human-biology/f173-gcms-sample-trace.svg", width: 340, height: 182, alt: "Detector signal against time in minutes. A small peak is centred at 2 minutes and a taller peak at 4 minutes."},
    markPoints: ["Its retention time agrees with Q.", "The spectrum disagrees, so the two observations do not jointly support a confident identification."],
    markNotes: [{"accept": ["the later peak is at about four minutes"], "notEnough": ["identifying Q from peak height"]}, {"accept": ["check other reference spectra or for overlapping components"], "notEnough": ["ignoring the conflicting spectrum"]}],
    model: "The later peak lies at 4 minutes, which fits Q. The mismatch in the mass spectrum weakens that identification; another compound might leave the column at the same time.",
    explain: "Use the trace and the spectral evidence together.",
    misconception: "A retention-time match alone does not prove identity.",
    hintCue: "Which piece of evidence supports Q and which weakens it?"
  });
  X("gcms-overlap", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A broad chromatographic peak contains ions characteristic of two different references. Explain how incomplete separation could produce this result.",
    markPoints: ["Two components can leave the column at similar times.", "Their ions can contribute to the spectrum measured over the same interval."],
    markNotes: [{"accept": ["two substances reach the detector together"], "notEnough": ["assuming a broad peak always means two compounds"]}, {"accept": ["both ion patterns may be represented"], "notEnough": ["assuming every detected ion must come from a single compound"]}],
    model: "If two substances emerge together, their detector signals can overlap. The recorded spectrum may include contributions from both.",
    explain: "A peak is a measured signal; it need not represent a pure substance.",
    misconception: "A second set of ions is a reason to investigate overlap, not proof by itself.",
    hintCue: "What would the detector receive if two components emerged together?"
  });
  X("gcms-area", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M", {
    type: "number",
    stem: "For the same compound, 2 mg/L gives a peak area of 50 units and 6 mg/L gives 150 units. A sample gives 125 units. Calculate its concentration in mg/L using the straight calibration line.",
    correct: 5,
    tolerance: 0.001,
    answerUnit: "mg/L",
    model: "5 mg/L.",
    explain: "The increase of 100 area units corresponds to 4 mg/L. The sample is 75 units above the lower standard, so add 3 mg/L to 2 mg/L.",
    misconception: "Retention time identifies where a peak appears; use area here to estimate concentration.",
    hintCue: "How far is 125 between the two standard areas?"
  });
  X("gcms-quantity", "3.3.2", "apply", "transfer", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compounds U and V give equal peak areas. The detector gives twice as much area for each milligram of U as for each milligram of V. Interpret the equal areas.",
    markPoints: ["The detector responds more strongly to U per milligram.", "Equal areas therefore require less U than V: half as much U under the stated response."],
    markNotes: [{"accept": ["the same mass would produce a larger U signal"], "notEnough": ["assuming equal response for both"]}, {"accept": ["V is present at twice the mass of U"], "notEnough": ["equating peak area with mass without calibration"]}],
    model: "Half as much U gives the same signal as V. Peak areas for different compounds need their own response information before amounts can be compared.",
    explain: "Distinguish response per milligram from total detector response.",
    misconception: "Equal areas need not represent equal masses.",
    hintCue: "Which compound needs less mass to give the same signal?"
  });

  S("a3-gc-suitable", "3.3.2", "core", "produce", "f173/3.3.2.gcms#separate", "C:M R:M A:M S:M",
    "Which sample is most suitable for gas chromatography?",
    [["Alcohol in blood, which forms a gas", ""], ["A large protein that is damaged by heating", "GC needs the sample to become a gas without breaking down."], ["Whole red blood cells", "Cells cannot be turned into a gas."], ["A solid piece of bone", "Bone cannot be turned into a gas for GC."]],
    "GC suits small molecules that turn into a gas without breaking down.", "What must happen to a sample in GC?");
  S("a3-lcms-order", "3.3.2", "core", "produce", "f173/3.3.2.gcms#identify", "C:M R:M A:M S:M",
    "In LC-MS, what happens first?",
    [["Chromatography separates the mixture", ""], ["The mass spectrometer sorts ions", "That happens after separation."], ["A stain is added to the column", "No stain is used."], ["The sample is spun in a centrifuge", "Centrifugation is a different technique."]],
    "The column separates components first. The mass spectrum then supplies evidence about identity.", "Which part comes first in the name?");

  // ---- General investigation skills (4.2, 4.3, 5.1), with examples unrelated to the assessed task; added 22 Dec
  S("a1-null-hypothesis", "4.2.1", "core", "produce", "f173/4.2.skills#hypothesis", "C:M R:M A:M S:M",
    "A student predicts that caffeine raises heart rate. What is the null hypothesis?",
    [["Caffeine makes no difference to heart rate", ""], ["Caffeine raises the heart rate", "This repeats the student's prediction rather than setting up a null hypothesis."], ["Caffeine might affect the body", "That is too vague to test."], ["Heart rate is measured in beats", "That is not a prediction."]],
    "A null hypothesis states that there is no difference or no effect.", "Which statement predicts no effect?");
  S("a1-support-not-proof", "4.2.1", "core", "produce", "f173/4.2.skills#hypothesis", "C:M R:M A:M S:M",
    "A result agrees with a student's hypothesis. Which wording is best?",
    [["The result supports the hypothesis", ""], ["The result proves the hypothesis", "One investigation has limits, so it cannot prove it."], ["The result rejects the hypothesis", "The result agrees with the hypothesis."], ["The result replaces the hypothesis", "The hypothesis is what the result is judged against."]],
    "Evidence supports a hypothesis. More evidence increases confidence.", "Can one test prove something?");
  S("a1-contamination-false", "4.2.3", "core", "produce", "f173/4.2.skills#method", "C:M R:M A:M S:M",
    "A pipette used for a glucose solution is reused for a water sample. What could this cause?",
    [["A false positive result for glucose", ""], ["A false negative result for glucose", "The contamination adds glucose to the water sample; it does not remove glucose from it."], ["A more accurate result for glucose", "Contamination makes the result less accurate."], ["No effect on the result at all", "A reused pipette can carry material from its previous sample."]],
    "Glucose carried over on the pipette would be detected in the water sample.", "What is left on the pipette?");
  S("a1-hazard-risk", "4.2.4", "core", "produce", "f173/4.2.skills#method", "C:M R:M A:M S:M",
    "Which statement names a hazard?",
    [["Hydrochloric acid is an irritant", ""], ["Acid may splash on the skin", "A possible exposure describes a risk; a hazard is a property capable of causing harm."], ["Wear gloves and eye protection", "Gloves and eye protection are control measures used to reduce exposure."], ["Rinse the skin with water", "Rinsing is an emergency measure used after exposure; it does not name a harmful property."]],
    "A hazard is the thing that could cause harm.", "Which statement names the harmful thing?");
  S("a1-hazard-symbol", "4.2.4", "core", "produce", "f173/4.2.skills#method", "C:M R:M A:M S:M",
    "A bottle carries a hazard symbol showing a flame. What does it mean?",
    [["The contents are flammable", ""], ["The contents are corrosive", "Corrosive is shown by liquid damaging a hand and a surface."], ["The contents are a biohazard", "A biohazard has its own symbol."], ["The contents must be heated", "A symbol is a warning, not an instruction."]],
    "A flame symbol warns that the substance catches fire easily.", "What does a flame suggest?");
  X("record-groups", "4.3", "apply", "produce", "f173/4.3.recording#types", "C:M R:M A:L S:M", {
    "type": "short",
    "stem": "Blood groups A, B, AB and O are entered as codes 1 to 4. Are the underlying data qualitative or quantitative?",
    "accepted": [
      "qualitative",
      "qualitative data",
      "categorical",
      "categorical data",
      "nominal",
      "nominal data"
    ],
    "model": "Qualitative.",
    "explain": "The codes label categories. A larger code does not mean a greater amount.",
    "misconception": "Numbers used as labels do not turn blood group into a measurement.",
    "hintCue": "What does the code represent?"
  });
  X("record-count", "4.3", "apply", "produce", "f173/4.3.recording#types", "C:M R:M A:L S:M", {
    "type": "short",
    "stem": "A monitor counts complete heartbeats over ten seconds. Which type of quantitative data is this count?",
    "accepted": [
      "discrete",
      "discrete data",
      "discrete quantitative",
      "discrete quantitative data"
    ],
    "model": "Discrete.",
    "explain": "The count increases in whole beats.",
    "misconception": "Time is measured continuously, but the recorded outcome here is a count.",
    "hintCue": "Could the count include half a complete beat?"
  });
  X("record-heading", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "written",
    "stem": "A results column headed “Size” contains pupil diameters measured in millimetres. Describe a heading that identifies the measurement and its unit.",
    "markPoints": [
      "The quantity is pupil diameter.",
      "The unit is millimetres (mm)."
    ],
    "markNotes": [
      {
        "accept": [
          "Diameter of pupil"
        ],
        "notEnough": [
          "Size could refer to area or diameter."
        ]
      },
      {
        "accept": [
          "mm or millimetres"
        ],
        "notEnough": [
          "A number alone gives no unit."
        ]
      }
    ],
    "model": "Pupil diameter / mm.",
    "explain": "Pupil diameter (mm) is equally clear. All values in that column use the same unit.",
    "misconception": "The unit alone does not identify what was measured.",
    "hintCue": "What length was actually measured?"
  });
  X("record-spread", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "written",
    "stem": "Two sets of reaction times both average 250 ms. Set A contains 249, 250 and 251 ms. Set B contains 210, 250 and 290 ms. Compare what the individual readings show.",
    "markPoints": [
      "Set A has much less spread than set B.",
      "The readings span 2 ms in A and 80 ms in B."
    ],
    "markNotes": [
      {
        "accept": [
          "Set A is more consistent."
        ],
        "notEnough": [
          "The means are equal. This misses the comparison of repeats."
        ]
      },
      {
        "accept": [
          "The ranges are 2 ms and 80 ms."
        ],
        "notEnough": [
          "Set B has a bigger value. Consider the spread of the whole set."
        ]
      }
    ],
    "model": "Set A spans only 2 ms, while set B spans 80 ms. The equal means hide the greater variation in B.",
    "explain": "Keeping each repeat lets another reader assess the spread.",
    "misconception": "The more consistent set is not necessarily closer to the true value.",
    "hintCue": "Compare the highest and lowest time in each set."
  });
  X("record-trace", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "written",
    "stem": "A flask cools for 20 minutes. The question is whether its temperature briefly rises between the start and end. Justify a recording method.",
    "markPoints": [
      "Record temperature at short, regular intervals using a suitable thermometer or temperature logger.",
      "Frequent readings can reveal a rise between the endpoints."
    ],
    "markNotes": [
      {
        "accept": [
          "Use a temperature probe connected to a logger."
        ],
        "notEnough": [
          "Use a computer. Say what it records."
        ]
      },
      {
        "accept": [
          "Choose intervals shorter than the rise you want to detect."
        ],
        "notEnough": [
          "It is faster. Explain why frequent readings matter."
        ]
      }
    ],
    "model": "Use a temperature logger and set an interval short enough to capture the expected rise. Start and end readings alone could miss it.",
    "explain": "A timed series preserves changes between the endpoints.",
    "misconception": "A single average does not show when a rise happened.",
    "hintCue": "Which part of the temperature history must be visible?"
  });
  X("record-image", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "written",
    "stem": "Two cells have the same recorded width. A reader wants to compare the shapes of their nuclei. Justify one additional way of recording the observation.",
    "markPoints": [
      "Keep an image or accurate labelled drawing of each cell.",
      "Each nuclear outline remains visible for comparison."
    ],
    "markNotes": [
      {
        "accept": [
          "Photomicrographs at a stated scale."
        ],
        "notEnough": [
          "A larger table does not record the outline."
        ]
      },
      {
        "accept": [
          "The reader can compare round and elongated profiles."
        ],
        "notEnough": [
          "More detail. Specify the feature."
        ]
      }
    ],
    "model": "Keep a labelled photomicrograph of each cell. It preserves the outline of each nucleus so the reader can compare their shapes.",
    "explain": "Width reduces a complex shape to one measurement.",
    "misconception": "Equal widths do not imply identical shapes.",
    "hintCue": "What record would let the reader see an outline?"
  });
  X("record-missing", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "written",
    "stem": "A pulse sensor disconnected during the third reading. The table records 0 beats per minute. Explain how to correct the record.",
    "markPoints": [
      "Mark the result as missing and record the disconnection.",
      "Zero would indicate a measured value and would distort a mean if included."
    ],
    "markNotes": [
      {
        "accept": [
          "Enter “no reading” and note the sensor fault."
        ],
        "notEnough": [
          "Leave it blank without a reason."
        ]
      },
      {
        "accept": [
          "Exclude the missing observation when calculating a mean."
        ],
        "notEnough": [
          "Call it zero because no signal arrived."
        ]
      }
    ],
    "model": "Record “no reading — sensor disconnected”. A value of zero would imply a measurement and would lower the calculated mean.",
    "explain": "Record the reason alongside the missing observation so the decision can be checked.",
    "misconception": "A missing reading is different from a measured zero.",
    "hintCue": "Did the instrument make a measurement?"
  });
  X("record-mean", "4.3", "apply", "produce", "f173/4.3.recording#tables", "C:M R:M A:L S:M", {
    "type": "number",
    "stem": "Three valid volumes are 4.2, 4.4 and 4.3 mL. A fourth entry is marked “no reading”. Calculate the mean of the recorded volumes in mL.",
    "correct": 4.3,
    "tolerance": 0.001,
    "answerUnit": "mL",
    "model": "4.3 mL.",
    "explain": "The recorded volumes total 12.9 mL. Divide by three valid readings to obtain 4.3 mL.",
    "misconception": "Dividing by four would treat an absent measurement as zero.",
    "hintCue": "How many measurements actually contributed to the total?"
  });
  X("skills-outcome", "4.2.2", "core", "produce", "f173/4.2.skills#method", "C:L R:M A:L S:L", {
    type: "short", stem: "A student changes the thickness of a glove and measures the time taken to fasten six buttons. Which type of variable is the time taken?",
    accepted: ["dependent", "dependent variable", "response variable", "outcome variable"], model: "Dependent variable.",
    explain: "Time is the measured outcome. Glove thickness is the factor deliberately changed.", misconception: "A variable can change without being deliberately set by the investigator.", hintCue: "Which term describes the outcome?" });
  X("skills-rate", "4.2.2", "apply", "produce", "f173/4.2.skills#method", "C:M R:M A:L S:M", {
    type: "number", stem: "A breathing monitor records 18 complete breaths in 45 seconds. Calculate the breathing rate in breaths per minute.",
    correct: 24, tolerance: 0.001, answerUnit: "breaths/min", model: "24 breaths per minute.",
    explain: "18 ÷ 45 gives breaths per second. Multiply by 60 to express the same rate per minute.", misconception: "18 is a count over 45 seconds. It needs converting to a rate over a minute.", hintCue: "How many seconds are in the time unit requested?" });
  X("skills-control", "4.2.2", "apply", "transfer", "f173/4.2.skills#method", "C:M R:M A:M S:M", {
    type: "written", stem: "A student compares two insulating sleeves. Identical cups of water begin at 60 °C in the same room. One cup is measured after five minutes and the other after ten. Explain one change that would make the temperature comparison fair.",
    markPoints: ["Measure both cups after the same elapsed time.", "A longer interval gives water more time to cool, so the measured difference could be due to time as well as the sleeve."],
    markNotes: [{accept:["Use the same measurement times for both cups."],notEnough:["Keep conditions the same. Identify the condition."]},{accept:["Extra cooling time could account for a lower temperature."],notEnough:["It makes it more accurate. Explain what could affect the comparison."]}],
    model: "Read both cups after five minutes. Otherwise the second cup has longer to lose heat, which could account for a temperature difference between the sleeves.",
    explain: "Either common interval is suitable. What matters is comparing the sleeves over equal cooling times.", misconception: "Equal starting temperatures alone do not control cooling time.", hintCue: "Which condition differs alongside the sleeve?" });
  X("skills-resolution", "4.2.2", "apply", "transfer", "f173/4.2.skills#method", "C:M R:M A:L S:M", {
    type: "written", stem: "A technician expects a mass change of about 0.04 g. One balance displays mass to 0.1 g and another to 0.01 g. Both cover the sample mass. Justify a choice of balance.",
    markPoints: ["Select the balance displaying 0.01 g increments.", "The expected change spans four display increments on that balance but is smaller than one increment on the other."],
    markNotes: [{accept:["Choose the balance reading to the nearest hundredth of a gram."],notEnough:["Use the better balance. Identify it."]},{accept:["The finer scale can distinguish changes this small."],notEnough:["It is more accurate. Display spacing alone does not establish accuracy."]}],
    model: "I would use the 0.01 g balance. A 0.04 g change spans four of its display increments, so it can resolve the expected change.",
    explain: "Resolution describes the smallest displayed step. A check against a reference mass addresses a different question about agreement with a known value.", misconception: "More decimal places alone do not guarantee agreement with a reference.", hintCue: "Compare the expected change with each display increment." });
  X("skills-hypothesis", "4.2.1", "apply", "produce", "f173/4.2.skills#hypothesis", "C:M R:M A:L S:M", {
    type: "written", stem: "People read the same printed text under two light levels. Describe a null hypothesis for the time taken to finish reading.",
    markPoints: ["Use reading time as the outcome.", "Predict no difference between the two light levels."],
    markNotes: [{accept:["Time to finish the passage."],notEnough:["Reading ability is too broad for the stated measurement."]},{accept:["The mean time will be the same under both lights."],notEnough:["Dim light slows reading predicts a difference."]}],
    model: "Mean reading time will be the same at both light levels.", explain: "A null hypothesis names the measured outcome and predicts no effect of the changed condition.", misconception: "A question about whether light affects reading does not state a prediction.", hintCue: "What would no effect mean for these two readings?" });
  S("a1-data-continuous", "4.3", "core", "produce", "f173/4.3.recording#types", "C:M R:M A:M S:M",
    "Which is an example of continuous data?",
    [["The absorbance of a solution", ""], ["The number of colonies", "A count is discrete."], ["The colour of a precipitate", "Colour is qualitative."], ["The blood group of a sample", "Blood group is a category."]],
    "Continuous data can take any value in a range.", "Which is measured on a scale?");
  S("a1-table-precision", "4.3", "core", "produce", "f173/4.3.recording#tables", "C:M R:M A:M S:M",
    "A burette is read to the nearest 0.05 cm\u00b3. Which set of readings is recorded correctly?",
    [["12.40, 12.55 and 12.50", ""], ["12.4, 12.55 and 12.5", "The number of decimal places should be the same."], ["12, 13 and 13", "This loses the precision of the burette."], ["12.400, 12.550 and 12.500", "This claims more precision than the burette has."]],
    "Record every reading to the same number of decimal places, matching the instrument.", "How many decimal places does the burette give?");
  S("a1-graph-choice", "5.1.1", "core", "produce", "f173/5.1.errors#errors", "C:M R:M A:M S:M",
    "Absorbance was measured for five known concentrations. Which graph is most suitable?",
    [["A line graph with a line of best fit", ""], ["A pie chart of the five readings", "A pie chart shows parts of a whole."], ["A bar chart of categories", "Both variables here are continuous."], ["A tally chart of the readings", "A tally chart counts items."]],
    "Two continuous variables are shown on a line graph.", "Are both variables continuous?");
  S("a1-anomaly-treat", "5.1.2", "core", "produce", "f173/5.1.errors#errors", "C:M R:M A:M S:M",
    "The cuvette was visibly dirty for the 0.67 reading only. The other absorbances were 0.41, 0.42 and 0.40. Which readings should be averaged?",
    [["Leave out 0.67 and average the rest", ""], ["Average all four readings", "One reading is much further from the others; consider whether it should be included."], ["Use 0.67, as it is the largest", "The largest reading is not the best one."], ["Change 0.67 to 0.41 first", "Readings are never changed."]],
    "Record the contaminated reading and the reason for excluding it. Use the three clean-cuvette readings for the mean.", "Which readings were made under comparable conditions?");
  S("a1-valid-repeatable", "5.3", "core", "produce", "f173/5.1.errors#terms", "C:M R:M A:M S:M",
    "Three repeats give almost the same value, but the balance was not zeroed. How are the results described?",
    [["Repeatable, but not accurate", ""], ["Accurate, but not repeatable", "The repeats agree, so they are repeatable."], ["Both repeatable and accurate", "The balance error shifts every reading."], ["Neither repeatable nor accurate", "The repeats agree closely."]],
    "Close repeats are repeatable. A systematic error still makes them inaccurate.", "Do the repeats agree? Is the balance right?");
  X("errors-random", "5.1.2", "core", "produce", "f173/5.1.errors#errors", "C:L R:M A:L S:L", {
    type: "short", stem: "What type of measurement error causes unpredictable scatter between readings?",
    accepted: ["random", "random error", "random errors", "random measurement error", "random variation"], model: "Random error.",
    explain: "Its direction and size can vary between repeats.", misconception: "A systematic offset shifts readings consistently.", hintCue: "Think about whether the direction is predictable." });
  X("errors-mean", "5.1.1", "apply", "produce", "f173/5.1.errors#errors", "C:M R:M A:L S:M", {
    type: "number", stem: "Three valid mass readings are 6.2, 6.4 and 6.3 g. Calculate the mean mass in grams.",
    correct: 6.3, tolerance: 0.001, answerUnit: "g", model: "6.3 g.",
    explain: "Mean = ⟦6.2 + 6.4 + 6.3|3⟧ = 6.3 g.", misconception: "Divide by the number of readings after adding them.", hintCue: "How many masses contribute to the total?" });
  X("errors-volume-bound", "5.1.1", "apply", "transfer", "f173/5.1.errors#uncertainty", "C:M R:M A:M S:M", {
    type: "number", stem: "A burette reads 3.20 mL before delivery and 23.20 mL afterwards. Each reading has a maximum uncertainty of 0.05 mL. Calculate the maximum percentage uncertainty in the volume delivered from these readings.",
    correct: 0.5, tolerance: 0, answerUnit: "%", model: "0.5%.",
    explain: "The delivered volume is 23.20 − 3.20 = 20.00 mL. The two readings could err in opposite directions, giving a maximum uncertainty of 0.10 mL. Percentage uncertainty = (0.10 ÷ 20.00) × 100% = 0.5%.",
    misconception: "An answer of 0.25% counts the uncertainty of only one reading.", hintCue: "Which two readings determine the delivered volume?" });
  X("errors-reference", "5.1.2", "apply", "produce", "f173/5.1.errors#errors", "C:M R:M A:L S:M", {
    type: "number", stem: "A thermometer reads 22.4 °C in a reference bath at 22.0 °C. It has the same offset in a sample and displays 25.1 °C. Calculate the corrected sample temperature.",
    correct: 24.7, tolerance: 0.001, answerUnit: "°C", model: "24.7 °C.",
    explain: "The thermometer reads 0.4 °C high. Subtract 0.4 from 25.1 to obtain 24.7 °C.", misconception: "Adding the offset would increase the original error.", hintCue: "Decide which reading is higher in the reference bath." });
  X("errors-dye-plot", "5.1.2", "apply", "transfer", "f173/5.1.errors#pattern", "C:M R:M A:M S:M", {
    type: "number", stem: "A technician plots absorbance against dye concentration. At which concentration does the reading depart from the trend of the other standards?",
    figure: {src: "/human-biology/f173-dye-standards.svg", width: 360, height: 236,
      alt: "Dye concentration (mg/L) and absorbance: 1, 0.10; 2, 0.20; 3, 0.30; 4, 0.15; 5, 0.50."},
    correct: 4, tolerance: 0, answerUnit: "mg/L", model: "4 mg/L.",
    explain: "The other four points rise by 0.10 absorbance per 1 mg/L. At 4 mg/L the absorbance is 0.15, well below the expected 0.40. Keep the result and investigate the difference.",
    misconception: "The highest absorbance fits the trend. An extreme value can still follow the pattern.", hintCue: "Compare each point with the line suggested by the others. Which axis gives concentration?" });
  X("errors-unexplained", "5.1.2", "apply", "transfer", "f173/5.1.errors#errors", "C:M R:M A:M S:M", {
    type: "written", stem: "One of five readings is unexpectedly low. The notebook records no problem. Describe the checks the technician should make before deciding whether to exclude it.",
    markPoints: ["Keep the original result and check the record, equipment or procedure for a possible cause.", "Repeat under comparable conditions if possible. Any exclusion needs a reason beyond the result looking unusual."],
    markNotes: [
      {accept: ["Keep the original reading and compare it with the instrument record to check for a copying error."], notEnough: ["Check for mistakes. Say what you would check."]},
      {accept: ["Repeat the measurement under the same conditions if possible. Record a reason for any exclusion, such as a confirmed equipment fault."], notEnough: ["Leave it out because it lowers the mean."]}
    ],
    model: "Keep the reading. Check the procedure and repeat the measurement under the same conditions if possible. Record the evidence used to decide whether the reading belongs in the analysis.",
    explain: "An unusual value can be a real observation. Its distance from the others is a reason to investigate.", misconception: "Removing a result just to tighten the spread can hide real variation.", hintCue: "What evidence would distinguish a faulty measurement from real variation?" });
  X("errors-plan", "5.1.2", "apply", "transfer", "f173/5.1.errors#errors", "C:M R:M A:M S:M", {
    type: "written", stem: "Two technicians time the same colour change. Their reaction times vary unpredictably. Explain why averaging several independent timings can improve the estimate.",
    markPoints: ["Some timings may be early and others late.", "Opposing deviations can partly cancel in the mean, reducing the influence of any one timing."],
    markNotes: [
      {accept: ["Compared with the endpoint, some readings may be too short and others too long."], notEnough: ["The results vary. Say in which directions they could vary."]},
      {accept: ["Early and late errors can offset one another, so a single mistimed reading has less influence on the mean."], notEnough: ["The average must be correct. A consistent delay could still affect it."]}
    ],
    model: "Early and late timings can partly offset one another. Averaging several reduces the influence of a single reaction time.", explain: "The improvement depends on variation in both directions. A consistent delay can still bias the mean.", misconception: "More readings cannot guarantee the true value.", hintCue: "How might an early and a late timing affect their average?" });
  X("errors-validity", "5.3", "apply", "transfer", "f173/5.1.errors#terms", "C:M R:M A:M S:M", {
    type: "written", stem: "A student compares two enzyme concentrations. Only the more concentrated sample is warmed. Each sample gives consistent repeat timings. Explain why these results cannot isolate the effect of concentration.",
    markPoints: ["Temperature varies with concentration and can affect enzyme activity.", "Consistent repeats do not distinguish which change caused the difference. Use the same temperature for both concentrations."],
    markNotes: [
      {accept: ["Enzyme activity depends on temperature, and the concentrated sample is also warmer."], notEnough: ["It was an unfair test. Identify the second variable."]},
      {accept: ["Hold temperature constant so a difference can be attributed to concentration. Repeating the original comparison keeps both differences."], notEnough: ["Take more readings at the two original temperatures. This leaves the variables changing together."]}
    ],
    model: "Temperature and concentration both changed. Either could affect the timings, so keep temperature constant to isolate the effect of concentration.", explain: "Repeating each condition tests repeatability. Controlling the comparison helps make it valid.", misconception: "Agreement between repeats does not remove a confounding variable.", hintCue: "Which two conditions differ between the samples?" });
  X("errors-accuracy", "5.3", "core", "produce", "f173/5.1.errors#terms", "C:L R:M A:L S:L", {
    type: "short", stem: "Which term describes how close a measurement is to an accepted reference value?",
    accepted: ["accuracy", "accurate", "measurement accuracy"], model: "Accuracy.",
    explain: "Use a reference to judge accuracy. Repeating measurements shows how closely they agree.", misconception: "Repeatability concerns agreement between repeats.", hintCue: "What is the measurement being compared with?" });
})();
