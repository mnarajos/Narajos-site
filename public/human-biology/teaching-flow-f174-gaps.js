/* F174 Nutrition and metabolism: Learn teaching for the F174 Revise questions in knowledge-revise-f174.js.
   - f174/a2 "Nutrition-related conditions" was a short Recap. It becomes a one-page lesson here,
     keeping its three Recap figures beside the matching teaching.
   - f174/a1, a3 and a4 gain inputs with a check each, inserted before the final question.
   Only the opening check of a lesson is GCSE level. All new teaching and checks are Level 3 drafts for
   teacher review. Saved answers are keyed by the explicit ids below. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const T = window.KeystoneHumanTeaching;
  const L = window.KeystoneHumanLessons;
  if (!kit || !T || !L) return;
  const fig = (file, height, alt, caption) => ({ src: "/human-biology/" + file + ".svg", width: 280, height, compact: true, alt, caption });
  const input = (key, heading, paragraphs, extra) => Object.assign({ type: "input", key, heading, paragraphs }, extra || {});
  const ask = (id, q, heading) => Object.assign({ type: "ask", id, q }, heading ? { heading } : {});

  // ------------------------------------------------------------ a2 nutrition-related conditions (new one-page lesson)
  (function () {
    const foodResponses = [
      "Lactase breaks down lactose, the sugar in milk, in the small intestine. If lactase activity is low, some lactose stays in the gut and holds water there by osmosis. This can cause diarrhoea. In the large intestine, bacteria ferment the remaining lactose and produce gas, which can cause bloating.",
      "In coeliac disease, an immune response to gluten damages the villi. The smaller surface area reduces nutrient absorption.",
      "In a food allergy, the immune system reacts to a food protein. A severe reaction can narrow the airways and cause blood vessels to widen and leak fluid. Blood pressure can fall sharply, reducing blood flow to organs. This is anaphylactic shock, a medical emergency."
    ];
    L["f174/a2"] = {
      revision: 1,
      goal: "Explain how too little, too much or the wrong handling of a nutrient can cause a condition.",
      explain: [
        "A deficiency happens when the body gets too little of a nutrient for a function that needs it. Too little iron means less haemoglobin can be made, so blood carries less oxygen (anaemia). Vitamin D helps the gut absorb calcium; a shortage in children softens growing bones (rickets). Vitamin C is needed to make collagen; a shortage causes scurvy, with bleeding gums and poor wound healing. During starvation, the body uses stored fat and breaks down muscle protein to supply energy. Muscle mass falls and the person becomes weaker. Kwashiorkor is a form of severe malnutrition in which fluid collects in the tissues (oedema). This swelling can hide loss of muscle mass.",
        foodResponses.join(" "),
        "Too much can also harm. A long-term excess of energy intake over use is stored as fat, raising the risk of obesity, type 2 diabetes, fatty liver and coronary heart disease. In phenylketonuria (PKU), the enzyme that normally converts the amino acid phenylalanine to tyrosine has little or no activity, so phenylalanine builds up and harms the brain unless the diet limits it. Dehydration happens when water lost is greater than water taken in, for example in diarrhoea or hot weather.",
        "Nutrition labels help compare foods. Values are usually given per 100 g and per portion. Traffic-light labels show red, amber or green for fat, saturated fat, sugars and salt. Dietary reference values describe how much most people need, and needs change with age, sex, pregnancy and activity."
      ],
      apply: T.written("A child has bowed legs and an X-ray shows soft, poorly mineralised bones. The child rarely goes outside and eats little oily fish or egg. Explain the likely cause.",
        ["The child is likely to have rickets.",
         "Vitamin D is made in skin exposed to sunlight and found in oily fish and eggs.",
         "Vitamin D is needed to absorb calcium from the gut.",
         "Too little calcium in growing bone leaves the bones soft, so they bend."],
        "Little sunlight and few vitamin D foods mean low vitamin D, so less calcium is absorbed and growing bones stay soft and bend: rickets.",
        ["Which vitamin is linked to sunlight, and what does it help absorb?"])
    };
    const k = kit.begin("f174/a2");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Name the vitamin linked to sunlight, then say what it helps the gut absorb and why bones need it.";
    // The three Recap figures for f174/a2, kept beside the matching teaching.
    const RECAP = {
      iron: fig("iron-blood-oxygen", 280, "A schematic chain shows less iron available over time, less haemoglobin potentially being made and a possible fall in the oxygen-carrying capacity of blood.", "Follow this example from low iron to blood oxygen-carrying capacity. Other deficiencies can affect different functions."),
      water: fig("water-balance", 250, "A small arrow enters a body representing water intake. A thicker arrow leaves the body representing a greater water loss over time. The arrow widths are schematic.", "Compare intake and loss over time. The thicker arrow represents greater loss in this example; it is not a measurement."),
      body: fig("body-composition", 280, "Two equal-height bars represent equal total body mass but have different proportions of fat mass and other mass. The bars are illustrative rather than measured values.", "Compare equal totals with different compositions. Neither bar establishes an individual's health or nutritional status.")
    };

    const pre = mc("pre", "", "Which nutrient is needed to make haemoglobin?", 1, "Iron",
      [["Calcium", "Calcium is needed for bones and teeth, not haemoglobin."],
       ["Vitamin C", "Vitamin C helps the body absorb iron, but iron is the part of haemoglobin."],
       ["Fibre", "Fibre helps digestion and is not part of haemoglobin."]],
      "Iron is part of haemoglobin, the protein in red blood cells that carries oxygen.",
      ["Which mineral is in red blood cells?"], "Iron is part of haemoglobin.");
    const anaemia = mc("anaemia", "Link", "Why can a diet low in iron make a person tired and breathless?", 0,
      "Less haemoglobin is made, so blood carries less oxygen.",
      [["Iron is the main fuel for respiration in muscles.", "Glucose and fats fuel respiration. Iron is needed for haemoglobin."],
       ["Low iron stops the lungs from filling with air.", "Ventilation is not the problem. The blood carries less oxygen."],
       ["Iron is needed to make the heart beat faster.", "Low iron reduces oxygen carriage; a faster heart rate is a response to that."]],
      "Iron is needed for haemoglobin. Less haemoglobin means less oxygen reaches the tissues.",
      ["What does haemoglobin carry?"], "Read the first paragraph.");
    const deficiency = [
      mc("scurvy", "Link", "A sailor on a long voyage without fresh fruit develops bleeding gums and wounds that heal slowly. Which deficiency fits?", 2,
        "Vitamin C",
        [["Vitamin D", "Vitamin D deficiency affects calcium absorption and bones, causing rickets."],
         ["Iron", "Iron deficiency causes anaemia, not bleeding gums."],
         ["Protein", "A protein shortage causes wasting, not these specific signs."]],
        "Vitamin C is needed to make collagen. Without it, gums bleed and wounds heal poorly: scurvy.",
        ["Which vitamin is found in fresh fruit?"], "Read the first paragraph."),
      mc("rickets", "Link", "Why can a shortage of vitamin D cause soft bones even when a child eats enough calcium?", 1,
        "Vitamin D is needed to absorb calcium from the gut.",
        [["Vitamin D is the main mineral stored in bone.", "Calcium and phosphate are the bone minerals. Vitamin D is a vitamin."],
         ["Vitamin D breaks down calcium in the blood.", "Vitamin D helps absorption; it does not break calcium down."],
         ["Calcium cannot be eaten in food.", "Calcium is in many foods. Absorption is the problem."]],
        "Without vitamin D, less of the calcium eaten is absorbed, so growing bones are poorly mineralised.",
        ["What does vitamin D help the gut do?"], "Read the first paragraph.")
    ];
    const handling = [
      mc("lactose", "Interpret", "A test shows low lactase activity in the small intestine. After drinking milk, the person develops bloating and diarrhoea. Which mechanism links the test result to these symptoms?", 3,
        "Lactose intolerance: too little lactase to digest lactose.",
        [["A milk allergy, because an immune reaction always causes bloating.", "An allergy is an immune response and can cause rash or breathing problems."],
         ["Coeliac disease, because milk contains gluten.", "Gluten is in wheat, barley and rye, not milk."],
         ["Scurvy, because milk contains no vitamin C.", "Scurvy is a vitamin C deficiency and does not follow one drink."]],
        "Low lactase activity explains why lactose remains in the gut. Water drawn into the gut can cause diarrhoea, while bacterial fermentation produces gas. Symptoms alone would not distinguish an intolerance from an allergy.",
        ["Is the immune system involved?"], "Read the second paragraph."),
      mc("coeliac", "Link", "Why can coeliac disease cause weight loss and anaemia?", 0,
        "Damaged villi absorb fewer nutrients, including iron.",
        [["Gluten is a toxin that destroys red blood cells directly.", "The immune reaction damages the villi; gluten does not destroy red cells."],
         ["Coeliac disease stops the stomach making acid.", "The damage is to the small intestine lining."],
         ["People with coeliac disease cannot eat protein.", "Only gluten triggers the reaction; other proteins are eaten."]],
        "The immune reaction to gluten damages the villi, so less of each nutrient, including iron, is absorbed.",
        ["Which part of the gut is damaged?"], "Read the second paragraph.")
    ];
    const recap = mc("recap", "Evaluate", "Which statement correctly separates a food allergy from a food intolerance?", 2,
      "An allergy involves the immune system; an intolerance does not.",
      [["An intolerance can cause anaphylaxis; an allergy cannot.", "Anaphylaxis is a severe allergic, immune reaction."],
       ["Both are caused by too little of a digestive enzyme.", "That describes some intolerances, such as lactose intolerance."],
       ["An allergy only causes bloating and diarrhoea.", "Allergies can cause rash, swelling or anaphylaxis."]],
      "Allergy is an immune response to a food protein. Intolerance, such as lactose intolerance, does not involve that response.",
      ["Which one involves the immune system?"], "Read the second paragraph.");
    const label = mc("label", "Apply", "A label shows red for salt and green for sugars. What does this mean?", 1,
      "The food is high in salt and low in sugars per 100 g.",
      [["The food is low in salt and high in sugars per 100 g.", "Red means high and green means low."],
       ["The food contains no salt at all.", "Red means a high amount, not none."],
       ["The colours show how much energy the food gives.", "The colours are for fat, saturated fat, sugars and salt."]],
      "Traffic-light labels use red for high, amber for medium and green for low amounts.",
      ["What does red mean on a traffic light label?"], "Read the final paragraph.");

    k.finish([
      ask("pre", pre, "Check your prior understanding"),
      input("deficiency", "How does a missing nutrient affect a particular tissue?", [
        lesson.explain[0],
        "Vitamin A is needed to make the light-sensitive pigment used by rod cells in the retina. A deficiency can make it difficult to see in dim light even when daytime vision seems normal.",
        "Folate supports cell division. Very early in pregnancy, the neural tube forms and closes as the nervous system develops. Low folate availability increases the risk that part of the tube will not close fully, which can result in spina bifida. Taking folic acid before conception helps ensure folate is available during this early stage."
      ], { review: [1], figures: [RECAP.iron] }),
      ask("anaemia", anaemia),
      { type: "set", id: "deficiency", heading: "Link a deficiency to its signs", reteachInput: "deficiency", qs: deficiency },
      input("handling", "Intolerance, coeliac disease and allergy", foodResponses, { review: [2], figures: [Object.assign(fig("f174-coeliac-villi", 530, "Two sections of small intestine lining. The healthy lining has tall, narrow villi. In coeliac disease the villi are short and wide, with many immune cells in the tissue.", "In coeliac disease the villi are short and wide, so there is less surface to absorb nutrients."), { width: 320 })], photos: () => [].concat(window.KeystoneCourseworkPhotos?.coeliac || []) }),
      { type: "set", id: "handling", heading: "Tell the conditions apart", reteachInput: "handling", qs: handling },
      input("excess", "Excess, PKU and dehydration", [lesson.explain[2]], { review: [3], figures: [RECAP.water, RECAP.body] }),
      ask("recap", recap, "Check the lesson"),
      input("labels", "Food labels and reference values", [lesson.explain[3]], { review: [4] }),
      ask("label", label),
      ask("apply", lesson.apply, "Try it yourself")
    ]);
  })();

  // ------------------------------------------------------------ additions to a1, a3 and a4
  function add(key, items) {
    const lesson = L[key];
    if (!lesson?.flow) return;
    const built = items(kit.begin(key).mc);
    lesson.flow.splice(lesson.flow.length - 1, 0, ...built);
  }

  add("f174/a1", mc => [
    input("macro", "Carbohydrates, proteins and lipids", [
      "Carbohydrates include sugars, such as glucose, and starch, a long chain of glucose units stored in plants; glycogen is the animal store. Proteins are chains of amino acids folded into shapes such as enzymes, antibodies and collagen. Lipids include triglycerides, made of glycerol and three fatty acids, and phospholipids in cell membranes.",
      "Per gram, fat releases about 37 kJ, and carbohydrate and protein each release about 17 kJ."
    ], { figures: [fig("f174-energy-per-gram", 282, "A bar chart: fat about 37 kJ per gram, carbohydrate and protein about 17 kJ per gram.", "Fat gives about twice as much energy per gram. Values are approximate.")] }),
    ask("x-energy", mc("x-energy", "Apply", "A food contains 10 g of fat and 10 g of carbohydrate. Which supplies more energy?", 2,
      "The fat, at about 370 kJ compared with 170 kJ.",
      [["The carbohydrate, because sugars are released fastest.", "Speed of release is different from the energy per gram."],
       ["Both the same, because the masses are equal.", "Equal masses release different amounts: fat about 37 kJ/g, carbohydrate about 17."],
       ["Neither, because only protein supplies energy.", "Fat and carbohydrate are the main energy sources."]],
      "Fat releases about 37 kJ/g and carbohydrate about 17 kJ/g, so 10 g of fat gives about twice as much energy.",
      ["Multiply each mass by its energy per gram."], "Read the energy values in the paragraph.")),
    input("micro", "Vitamins and minerals", [
      "Vitamins are organic molecules with complex structures. The body needs small amounts. Carrots supply a pigment the body can turn into vitamin A for vision in dim light. The body cannot make vitamin C. Foods such as peppers supply it for making collagen.",
      "Oily fish supplies vitamin D, which helps the intestine absorb calcium. The skin can also make vitamin D when exposed to sunlight.",
      "B vitamins help the body use nutrients. For example, vitamin B12 from eggs or fish helps the body make red blood cells.",
      "Minerals are chemical elements. Milk supplies calcium for bones, teeth and blood clotting. Lentils supply iron for haemoglobin. White fish supplies iodine for making the thyroid hormone thyroxine. The body cannot make these elements, so the diet must supply them."
    ]),
    ask("x-mineral", mc("x-mineral", "Link", "Why is iodine added to table salt in some countries?", 0,
      "Iodine is needed to make the hormone thyroxine.",
      [["Iodine helps the gut absorb calcium.", "Vitamin D helps calcium absorption, not iodine."],
       ["Iodine is part of the haemoglobin molecule.", "Iron, not iodine, is part of haemoglobin."],
       ["Iodine prevents scurvy.", "Vitamin C prevents scurvy."]],
      "The thyroid uses iodine to make thyroxine, so too little can affect metabolism.",
      ["Which gland and hormone use iodine?"], "Read the paragraph on vitamins and minerals.")),
    input("fortification", "Why add nutrients to a food?", [
      "Fortification means adding a vitamin or mineral to a food during manufacture. For example, a producer can add vitamin B12 to a breakfast cereal. People who seldom eat foods containing B12 can then obtain some from a food they already eat.",
      "Check the label for the nutrient and its amount per serving. Fortification can increase intake, but the total also depends on how much of the food a person eats."
    ])
  ]);

  add("f174/a3", mc => [
    input("villi", "Villi, blood and lymph", [
      "A villus is a projection of the small-intestine lining. Its surface is one cell thick. Microvilli on the exposed surface of the epithelial cells add still more area for absorption. Capillaries carry absorbed glucose and amino acids away in the blood.",
      "Fat takes a different route. Fats are digested to fatty acids and glycerol. These are absorbed into a lacteal, the lymph vessel in the centre of the villus. Lymph later carries the fat to the blood.",
      "Absorption moves nutrients across the intestinal lining into the body. Assimilation happens when cells incorporate or use absorbed nutrients. An amino acid entering the blood has been absorbed. Incorporating it into a new muscle protein is assimilation."
    ], { figures: [Object.assign(fig("f174-villus-lacteal", 366, "One villus has an outer epithelium covered in microvilli, a lacteal in the centre and a blood capillary running round it. Wavy arrows labelled glucose and amino acids start outside the villus and end in the capillary. Wavy arrows labelled fatty acids and glycerol start outside the villus and end in the lacteal.", "Trace the two routes. Glucose and amino acids pass into the capillary. Fatty acids and glycerol pass into the lacteal. The microvilli are drawn larger than they are."), { width: 408 })] }),
    ask("x-lacteal", mc("x-lacteal", "Link", "Which vessel in a villus do fatty acids and glycerol pass into?", 3,
      "The lacteal, a lymph vessel in the villus.",
      [["The capillaries, with glucose and amino acids.", "Glucose and amino acids enter the capillaries. Fatty acids and glycerol enter the lacteal."],
       ["The hepatic portal vein directly from the stomach.", "Fatty acids and glycerol are absorbed in the small intestine and first enter lymph."],
       ["The large intestine, which absorbs most fats.", "The large intestine is an organ. The question asks for a vessel inside a villus."]],
      "Fatty acids and glycerol pass into the lacteal. They travel in lymph before reaching the bloodstream.",
      ["Which vessel in a villus carries lymph?"], "Read the paragraph on villi.")),
    ask("absorb-or-use", window.KeystoneHumanTeaching.written(
      "After a meal, glucose from the intestine appears in the blood. Later, liver cells incorporate some of that glucose into glycogen. Identify where absorption ends in this example and explain which observation demonstrates assimilation.",
      ["Link absorption to glucose crossing the intestinal lining and entering the blood.", "Explain that incorporation into glycogen shows the liver cells using absorbed glucose."],
      "Glucose has been absorbed by the time it has crossed the intestinal lining into the blood. Transport to the liver moves that glucose around the body. Its incorporation into glycogen shows assimilation because the cells have used it to build a storage molecule.",
      ["Which observation shows transport? Which shows the nutrient becoming part of a different molecule?"]
    )),
    input("liver", "The liver in metabolism", [
      "The liver stores glucose as glycogen. When blood glucose falls, glucagon from the pancreas makes the liver break glycogen down and release glucose; insulin has the opposite effect. It stores fat-soluble vitamins (A, D, E and K) and iron. Excess amino acids are deaminated: the amino group is removed and turned into ammonia, then into urea, which the kidneys excrete. The liver makes bile, which is stored in the gall bladder and emulsifies fats in the small intestine. It also breaks down alcohol and many drugs.",
      "Ghrelin from the stomach helps signal hunger. Leptin from fat tissue signals energy stores and usually reduces appetite. A blood test measures the amount of a hormone present. It cannot show by itself how strongly a person responded to it.",
      "When blood water potential falls, the pituitary releases ADH, so the kidneys reabsorb more water and make more concentrated urine."
    ], { figures: [fig("f174-deamination-urea", 360, "Excess amino acid, amino group removed, ammonia, urea made in the liver, then excreted in urine by the kidneys.", "Urea is made in the liver and excreted by the kidneys."), fig("f174-adh-feedback", 344, "Blood water potential falls, more ADH is released, the kidneys reabsorb more water, urine is concentrated, and water potential rises back.", "ADH is part of a negative feedback loop.")] }),
    ask("x-urea", mc("x-urea", "Link", "Where is urea made, and from what?", 1,
      "In the liver, from the amino groups of excess amino acids.",
      [["In the kidneys, from glucose filtered out of the blood.", "The kidneys excrete urea; it is made in the liver from amino groups."],
       ["In the liver, from fatty acids.", "Urea comes from the amino groups of proteins, not from fats."],
       ["In the gall bladder, from bile.", "The gall bladder stores bile; it does not make urea."]],
      "Deamination in the liver removes amino groups, which become ammonia and then urea.",
      ["Which molecules contain nitrogen?"], "Read the paragraph on the liver.")),
    ask("x-adh", mc("x-adh", "Apply", "After a long run on a hot day, a runner's urine is dark and small in volume. Which explanation fits?", 0,
      "Blood water potential fell, so more ADH caused more water reabsorption.",
      [["ADH release fell, so the kidneys reabsorbed less water.", "Less ADH would give more dilute urine, the opposite of what was seen."],
       ["Leptin rose after the run, so the runner felt less thirsty than usual.", "Leptin affects appetite, not water reabsorption."],
       ["The liver made extra urea from the water lost.", "Urea comes from amino groups, not from water."]],
      "Losing water in sweat lowers blood water potential. More ADH means more water is reabsorbed, so urine is concentrated.",
      ["What does ADH make the kidneys do?"], "Read the paragraph on hormones and balance."))
  ]);

  add("f174/a4", mc => [
    input("monitoring", "Glucose monitors and growth charts", [
      "A glucose biosensor uses an enzyme, such as glucose oxidase, that reacts only with glucose. The reaction produces an electrical signal that rises with glucose concentration. Finger-prick meters give a single reading; continuous monitors read tissue fluid every few minutes, so they show trends but can lag behind blood glucose.",
      "Children are compared with growth charts. A child on the 25th percentile for height is taller than about 25% of children of the same age and sex. Following one line over time matters more than a single point."
    ]),
    ask("x-percentile", mc("x-percentile", "Interpret", "A boy's weight was on the 50th percentile at 2 years and the 9th at 4 years. What does this suggest?", 2,
      "He has gained weight more slowly than expected, so it should be checked.",
      [["He has lost weight, because the percentile number fell.", "A falling percentile can mean slower gain, not loss of weight."],
       ["He is unhealthy, because the 9th percentile is always abnormal.", "Being on a low line is common; crossing lines downwards is the concern."],
       ["Nothing, because percentiles do not change with age.", "Percentiles can be compared over time; that is their use."]],
      "Crossing down from the 50th to the 9th percentile shows slower growth than other boys of his age and needs review.",
      ["Compare his position at both ages."], "Read the paragraph on growth charts.")),
    input("imaging", "Choosing an investigation", [
      "Endoscopy passes a camera into the gut to view the lining directly and take a biopsy. Ultrasound uses sound waves to image soft tissue and is safe in pregnancy. X-rays show bone well. CT combines many X-rays to give detailed cross-sections. MRI uses magnets and radio waves to image soft tissue in detail without ionising radiation. A history and simple measurements come first, and the choice of test depends on the question being asked. Management targets the cause: insulin replacement and glucose monitoring in type 1 diabetes, energy- and nutrient-rich feeding and supplements in malnutrition, and diet and activity changes for obesity and fatty liver."
    ]),
    ask("x-image", mc("x-image", "Apply", "A doctor wants to see the lining of the small intestine and take a sample to check for coeliac damage. Which investigation fits?", 3,
      "Endoscopy with a biopsy.",
      [["An X-ray of the abdomen.", "X-rays show bone well but not the detail of the gut lining."],
       ["An ultrasound scan.", "Ultrasound images soft tissue but cannot take a sample of the lining."],
       ["An MRI scan of the head.", "The problem is in the gut, not the head."]],
      "Endoscopy views the lining directly and can take a biopsy to look for damaged villi.",
      ["Which method can take a sample?"], "Read the paragraph on investigations."))
  ]);
})();
