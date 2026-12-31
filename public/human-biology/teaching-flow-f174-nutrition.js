/* F174 nutrition lessons (a1, a3 and a4) as one page that alternates teaching and questions. Only
   the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // The staged layout showed these lesson-level diagrams with the explanation, so the first teaching
  // section of each flow keeps them (without repeating a figure that is already placed).
  const lead = lesson => [lesson.explanationDiagram, ...(lesson.explanationDiagrams || []),
    lesson.teachingDiagramModelOnly ? null : lesson.teachingDiagram].filter(Boolean);
  const finishWith = (k, flow) => {
    const first = flow.find(item => item.type === "input");
    const later = flow.filter(item => item.type === "input" && item !== first)
      .map(item => typeof item.figures === "function" ? item.figures() : item.figures || []).flat();
    const own = first.figures;
    first.figures = () => {
      const base = typeof own === "function" ? own() : own || [];
      const seen = new Set([...later, ...base].map(figure => figure.src));
      const added = lead(k.lesson).filter((figure, at, all) => !seen.has(figure.src) && all.findIndex(other => other.src === figure.src) === at);
      return [...added, ...base];
    };
    k.finish(flow);
  };

  // ------------------------------------------------------------ a1 energy intake and nutritional adequacy
  (function () {
    const k = kit.begin("f174/a1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what iron is needed for. Then follow the effect of low iron on haemoglobin and on oxygen delivery, even when energy intake is enough.";

    const pre = mc("pre", "", "Which nutrient mainly supplies amino acids for building proteins?", 0,
      "Protein, which supplies amino acids for synthesis.",
      [["Carbohydrate, which is mainly used to supply energy.", "Carbohydrate mainly supplies energy."],
       ["Fat, which is mainly stored and used to supply energy.", "Fat mainly supplies energy."],
       ["Fibre, which is digested to make amino acids.", "Fibre has other roles and does not supply amino acids."]],
      "Protein supplies amino acids for synthesis, and can also contribute energy.",
      ["Which group is used for building proteins?"], "Read the opening question and its answer.");

    const roles = [
      mc("energy", "Recall", "Which nutrients mainly supply energy?", 1,
        "Carbohydrate and fats.",
        [["Vitamins and minerals.", "Vitamins and minerals are needed for particular functions."],
         ["Fibre and water.", "Fibre and water have other roles."],
         ["Amino acids only.", "Protein can contribute energy but its main role is synthesis."]],
        "Carbohydrate and fats supply energy. Protein supplies amino acids for synthesis and can also contribute energy.",
        ["Which two groups are the main energy sources?"], "Go back to the paragraph on nutrient roles."),
      mc("micro", "Recall", "What is the role of vitamins and minerals?", 2,
        "They are needed for particular physiological functions.",
        [["They are the main sources of energy for cells.", "Carbohydrate and fats are the main energy sources."],
         ["They are only needed in very large quantities.", "They are needed in small amounts for particular functions."],
         ["They are used to build all of the proteins in cells.", "Protein supplies amino acids for synthesis."]],
        "Vitamins and minerals are needed for particular physiological functions.",
        ["Do they supply energy or support functions?"], "Go back to the paragraph on nutrient roles."),
      mc("protein", "Evaluate", guided.prompt, 1,
        "Compare protein quantity and amino acid supply.",
        [["Compare energy alone, in kilojoules per day.", "Energy alone gives limited information about protein."],
         ["Compare the volume of food eaten alone.", "Volume of food does not show protein or amino acids."],
         ["Compare the total mass of each person alone.", "Body mass does not show protein intake."]],
        guided.explanation, guided.hints, "Go back to the paragraph on nutrient roles.")
    ];

    const meals = [
      mc("equal", "Interpret", "Two fictional meals supply similar energy. What can you conclude about their nutrients?", 3,
        "Their energy totals cannot show the same nutrients.",
        [["They must supply all the same vitamins and minerals.", "Similar energy does not show the same vitamins and minerals."],
         ["They must supply the same amount of protein.", "Energy totals do not establish protein content."],
         ["They must supply no iron at all.", "Energy totals say nothing about whether iron is present."]],
        "Two fictional meals supply similar energy. Only one provides a substantial iron source, so their energy totals cannot establish that they contribute equally to iron intake.",
        ["Does energy describe every nutrient?"], "Go back to the worked example."),
      mc("iron", "Link", "Why does iron intake matter for oxygen delivery?", 0,
        "Iron helps make haemoglobin in developing red blood cells.",
        [["Iron is the main energy source for red blood cells in the body.", "Iron supports haemoglobin production. It is not an energy source."],
         ["Iron is converted into oxygen inside the blood plasma itself.", "Iron is not converted into oxygen. Haemoglobin carries it."],
         ["Iron is needed only for white blood cells, not red ones.", "Iron supports haemoglobin production in red blood cells."]],
        "Iron supports haemoglobin production. Low iron over time can reduce haemoglobin and the oxygen-carrying capacity of blood.",
        ["What does iron help to make?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "roles", heading: "What each nutrient group does", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "roles", heading: "Match the nutrient to its role", reteachInput: "roles", qs: roles },
      { type: "input", key: "worked", heading: "Similar energy, different iron", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: meals },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 carbohydrate digestion, absorption and use
  (function () {
    const k = kit.begin("f174/a3");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Separate digestion from absorption. Say what less starch digestion changes, and why glucose that is already present can still be absorbed.";

    const pre = mc("pre", "", "What does an enzyme change?", 2,
      "The rate of a reaction.",
      [["The total amount of product that can ever form.", "An enzyme increases the rate. It does not change the possible product."],
       ["The type of reaction into a different reaction.", "An enzyme speeds up a particular reaction."],
       ["The temperature of the surrounding solution only.", "An enzyme acts on reaction rate, not on temperature."]],
      "An enzyme increases the rate of a reaction. Digestive enzymes break larger molecules into smaller products.",
      ["What does an enzyme speed up?"], "Read the opening question and its answer.");

    const digestion = [
      mc("terms", "Recall", "Which term describes the movement of molecules from the gut into the body?", 0,
        "Absorption.",
        [["Digestion.", "Digestion breaks food molecules down."],
         ["Metabolism.", "Metabolism is the network of chemical reactions in cells."],
         ["Respiration.", "Respiration is one of the metabolic reactions in cells."]],
        "Digestion breaks food molecules down. Absorption moves molecules from the gut into the body. Metabolism is the network of chemical reactions in cells.",
        ["Which term involves crossing the gut wall?"], "Go back to the terms digestion, absorption and metabolism."),
      mc("amylase", "Apply", "What does amylase do to starch?", 1,
        "Breaks starch into smaller carbohydrates.",
        [["Joins glucose units together into starch.", "Amylase breaks starch down. It does not build it."],
         ["Moves glucose across the gut lining.", "Amylase is a digestive enzyme. It does not move molecules across."],
         ["Releases insulin into the blood.", "Insulin signals target tissues. Amylase is a digestive enzyme."]],
        "Amylase breaks starch into smaller carbohydrates. Other enzymes finish the process and release glucose.",
        ["Does amylase build or break down?"], "Go back to the worked example."),
      mc("less-starch", "Predict", "Less starch is digested but absorption works normally. What is the most direct result?", 3,
        "Less glucose is available at the intestinal surface.",
        [["More glucose is available at the intestinal surface.", "Less digestion releases less glucose."],
         ["Glucose cannot cross the intestinal epithelium.", "Absorption is working normally in this example."],
         ["Insulin release stops before any glucose arrives.", "Insulin release is a response to blood glucose, which is not the first change."]],
        "Less starch digestion can mean less glucose is available at the intestinal surface.",
        ["What does less digestion release?"], "Go back to the worked example.")
    ];

    const absorption = [
      mc("surface", "Apply", guided.prompt, 0,
        "Less glucose can pass from the intestine into the body.",
        [["Amylase necessarily stops breaking down starch.", "Digestive enzymes act normally in this example."],
         ["All cells stop using glucose for respiration at once.", "Cells already holding glucose can continue to use it."],
         ["More glucose passes into the blood than before.", "A reduced absorptive surface reduces movement."]],
        guided.explanation, guided.hints, "Go back to the worked example."),
      mc("defect", "Interpret", "An absorptive defect is present. Digestion produces the usual amount of glucose. What happens?", 2,
        "Movement of glucose into the blood can be reduced.",
        [["Digestion produces less glucose than usual.", "Digestion is working normally in this example."],
         ["Glucose crosses the gut lining more quickly.", "A defect in absorption slows movement."],
         ["Starch is converted into glucose in the blood.", "Digestion happens in the gut, before absorption."]],
        "Glucose moves across the epithelium into the blood. An absorptive defect can reduce this movement even when digestion has produced the usual amount of glucose.",
        ["Is the problem before or after digestion?"], "Go back to the worked example.")
    ];

    const use = [
      mc("insulin", "Recall", "When blood glucose rises, what does insulin do?", 1,
        "It signals tissues to take up glucose and store glycogen.",
        [["It breaks starch into glucose in the gut.", "Insulin does not digest starch. Amylase does."],
         ["It moves glucose out of the blood into the gut.", "Insulin acts on target tissues to increase uptake."],
         ["It stops cells from using any glucose.", "Insulin increases uptake of glucose by tissues."]],
        "When blood glucose rises, insulin signals target tissues. Skeletal muscle increases uptake and can store glucose as glycogen.",
        ["Which tissues respond to insulin?"], "Go back to the paragraph on insulin."),
      mc("store", "Recall", "Where can glucose be stored as glycogen?", 3,
        "In skeletal muscle and in the liver.",
        [["In the small intestine and in the stomach.", "The gut absorbs glucose. Glycogen is stored in muscle and liver."],
         ["In red blood cells and in blood plasma.", "Glycogen is stored in muscle and liver."],
         ["In the lungs and in the heart valves.", "Glycogen is stored in muscle and liver."]],
        "Skeletal muscle increases uptake and can store glucose as glycogen. The liver can also increase glycogen storage.",
        ["Which organs store glycogen?"], "Go back to the paragraph on insulin.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "digestion", prior: true, heading: "Digestion of starch", review: [1], paragraphs: [lesson.explain[0], lesson.model[0]], figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "digestion", heading: "Separate digestion from absorption", reteachInput: "digestion", qs: digestion },
      { type: "input", key: "absorption", heading: "Absorption of glucose", review: [2], paragraphs: [lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [1]) },
      { type: "set", id: "absorption", heading: "Predict an absorption change", reteachInput: "absorption", qs: absorption },
      { type: "input", key: "use", table: true, heading: "Using glucose in the body", review: [3], paragraphs: [lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "use", qs: use },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a4 dietary records, BMI and biomarkers
  (function () {
    const k = kit.begin("f174/a4");
    if (!k) return;
    const { lesson, mc, fig } = k;
    lesson.practice = false;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what BMI shows and what it does not. Then say what the record estimates and what the blood test measures, and name one reason that does not need different intakes.";

    const pre = mc("pre", "", "What is a biomarker?", 1,
      "A measurable feature of the body, such as a blood substance.",
      [["A food label that lists the nutrients in a food product.", "A food label describes a food. A biomarker is measured in the body."],
       ["A record of everything a person has eaten in a week.", "That describes a dietary record, not a biomarker."],
       ["A calculation of mass divided by height squared.", "That describes BMI, which is a calculation."]],
      "A biomarker is a measurable feature of the body, such as the concentration of a substance in blood.",
      ["Is it measured in the body or in the food?"], "Read the opening question and its answer.");

    const bmi = [
      mc("calc", "Calculate", "A fictional adult has mass 80 kg and height 2.00 m. What is the BMI?", 1,
        "20 kg/m²",
        [["40 kg/m²", "That divides the mass by the height without squaring it."],
         ["160 kg/m²", "That multiplies the mass by the height."],
         ["78 kg/m²", "That subtracts the height from the mass."]],
        "BMI is mass in kilograms divided by height in metres squared: ⟦80|2.00 × 2.00⟧ = 20 kg/m².",
        ["Square the height first, then divide."], "Go back to the paragraph on BMI."),
      mc("limit", "Interpret", "Two fictional adults have the same BMI and very different muscle mass. What does this show?", 2,
        "BMI cannot partition mass into muscle and fat.",
        [["The adults must have the same body composition.", "The same BMI does not show the same composition."],
         ["BMI measures the muscle mass of each adult directly.", "BMI gives no direct measurement of body composition."],
         ["One of the BMI calculations must be incorrect.", "The same BMI can arise from different compositions."]],
        "BMI describes their mass relative to height. It cannot partition mass into muscle and fat.",
        ["What does BMI use as inputs?"], "Go back to the paragraph on BMI."),
      mc("sweat", "Evaluate", guided.prompt, 3,
        "Loss of water contributes to the change in mass.",
        [["The person may have eaten fewer calories over the month.", "Intake is not the most direct reason a fall after sweating is weak evidence."],
         ["The scale calculates body mass relative to the height.", "A scale measures mass. BMI uses height."],
         ["The person will have lost no body tissue at all.", "A change in mass can reflect fluid as well as body tissue."]],
        guided.explanation, guided.hints, "Go back to the paragraph on BMI.")
    ];

    const records = [
      mc("record", "Recall", "What do dietary records estimate?", 0,
        "Intake of foods and nutrients over time.",
        [["The physiological status of the person at one sampling time.", "A biomarker supplies evidence about physiological status."],
         ["The mass of the person relative to height. It is a BMI calculation.", "That describes BMI, which is a calculation and not a record of intake."],
         ["The absorption of nutrients in the gut. Records cannot show this.", "A record does not measure absorption."]],
        "Dietary records can estimate intake over time. A biomarker supplies evidence about physiological status.",
        ["What does the person report eating?"], "Go back to the paragraph on records and biomarkers."),
      mc("independent", "Interpret", "Why can a biomarker differ even when two food records look similar?", 3,
        "Absorption, use and sampling conditions can change it independently of intake.",
        [["The records must contain recording errors, so cannot be trusted.", "Similar records do not show an error."],
         ["Biomarkers cannot be affected by the diet at all in any person.", "Intake can affect a biomarker, but not only intake."],
         ["The blood test measures what was eaten, directly and exactly.", "A biomarker measures physiology, not intake directly."]],
        "Absorption, use and measurement conditions can affect a biomarker independently of intake.",
        ["What else besides intake affects blood levels?"], "Go back to the paragraph on records and biomarkers.")
    ];

    const worked = [
      mc("check", "Evaluate", "A blood marker differs between two adults with similar food records. What should you check first?", 2,
        "That it measures the right feature under comparable sampling.",
        [["That each adult ate exactly the same food on the day of testing.", "Similar records already suggest similar intake estimates."],
         ["That the adults have exactly the same BMI.", "BMI describes mass relative to height, not the biomarker."],
         ["That the difference proves the adults absorb nutrients differently.", "Absorption could contribute, but it is not established."]],
        "If a blood marker differs, check that it measures the right feature and that sampling conditions are comparable.",
        ["What could make two samples not comparable?"], "Go back to the worked example."),
      mc("different", "Interpret", "The record is evidence about what was eaten. What is the blood marker evidence about?", 1,
        "Physiology, such as absorption, use and status.",
        [["What was eaten, measured more accurately.", "The marker is evidence about physiology, not intake."],
         ["The height of the person, relative to mass.", "That is not what a blood marker measures."],
         ["The quantity of every nutrient in the diet.", "A marker reflects one feature, not every nutrient."]],
        "The record is evidence about what was eaten. The blood marker is evidence about physiology.",
        ["What does the body do with what was eaten?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "bmi", heading: "What BMI shows and what it does not", review: [1], paragraphs: [lesson.explain[0], "An adult weighs 64 kg and is 160 cm tall. Convert the height to metres: 160 ÷ 100 = 1.60 m. Square the height: 1.60 × 1.60 = 2.56 m². BMI = ⟦64|2.56⟧ = 25 kg/m².", lesson.model[0], "An adult BMI chart gives a reference range for comparing a person’s mass relative to their height. Two readings can fall in the same range even if BMI has changed. Compare the readings themselves to follow change over time."], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "bmi", heading: "Use BMI with care", reteachInput: "bmi", qs: bmi },
      { type: "input", key: "records", table: true, heading: "Dietary records and biomarkers", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "records", heading: "Match the evidence to the question", reteachInput: "records", qs: records },
      { type: "input", key: "worked", heading: "Comparing a record with a blood marker", review: [2, 3], paragraphs: [lesson.model[1], lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: worked },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
