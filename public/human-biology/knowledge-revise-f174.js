/* F174 Nutrition and metabolism Revise questions, written to claude/question-audit-checklist.md.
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
  const base = (id, section, level, support, source, cras) => ({
    ...(id === "a3-salt-limit" ? {catchup: "3.3.3.saltwater"} : {}),
    id: "f174-r-" + id, unit: "f174", area: Number(section[0]), section, level, support, source, cras,
    ...(id === "a1-protein" ? {catchup: "1.1"} : {}),
    ...(["a4-bmi", "a4-bmi-reference", "a4-athlete", "a4-biosensor", "a4-cgm", "a4-endoscopy", "a4-mri"].includes(id) ? {catchup: "a4"} : {}),
    ...(id === "a4-percentile" ? {catchup: "4.2.1"} : {}),
    ...(id === "a2-pku" ? {catchup: "2.2.3"} : {}),
    ...(source.startsWith("f174/4.2.2.biomarkers#") ? {catchup: "4.2.2.biomarkers"} : {}),
    ...(["a4-sort", "a4-obesity"].includes(id) || source.startsWith("f174/4.3.1.management#") ? {catchup: "4.3.1.management"} : {}),
    ...(["a3-glycogen", "a3-bile"].includes(id) || source.startsWith("f174/3.2.2.liverjobs#") ? {catchup: "3.2.2.liverjobs"} : {}),
    samAligned: false, knowledgeOnly: true
  });
  // Longer wording for one wrong option, so the correct answer is not given away by its length.
  const LONGER = {
      "a1-surface": "It breaks every large molecule into glucose before the food is swallowed",
      "a1-hydrolysis": "Oxygen, to burn the molecules in the same way as respiration",
      "a1-assimilation": "Absorption, because the molecules have entered the body",
      "a2-protein-energy": "Muscles store all the body's glucose, so they shrink first",
      "a2-coeliac": "The teeth, which cannot chew gluten properly",
      "a2-pku": "Phenylalanine causes an allergic reaction that damages the gut",
      "a3-deamination": "They are stored as extra protein in the liver for later use",
      "a3-leptin": "Leptin causes hunger, so high leptin explains why they are hungry",
      "a4-biosensor": "It turns glucose into insulin so the meter can measure it",
      "a4-mri": "MRI uses more X-rays than CT to give sharper images"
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



  X("rate-asleep", "3.1.2", "core", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    catchup: "3.1.2", type: "written", stem: "Explain why an adult uses energy even while asleep. Give one example.",
    markPoints: ["An essential process continues during sleep, for example the heartbeat.", "Energy is needed to keep that process going, for example to contract cardiac muscle."],
    markNotes: [
      {accept: ["The heart still beats.", "Breathing continues."], notEnough: ["The person is alive. Name a process."]},
      {accept: ["Cardiac muscle uses energy to contract.", "The diaphragm uses energy to contract during inhalation."], notEnough: ["Energy is used. Say what for."]}
    ],
    model: "The heart continues to pump blood. Cardiac muscle uses energy each time it contracts.",
    explain: "Movement during exercise is one source of energy demand. Essential processes also use energy at rest.",
    misconception: "A sleeping person still uses energy to breathe and pump blood.",
    hintCue: "What movement continues inside the body during sleep?"
  });
  X("rate-term", "3.1.2", "core", "produce", "f174/3.1.2", "C:L R:M A:L S:L", {
    "catchup": "3.1.2",
    "type": "short",
    "stem": "What term means the energy a body uses per unit of time?",
    "accepted": [
      "metabolic rate"
    ],
    "misconception": "Energy intake measures energy consumed in food.",
    "model": "Metabolic rate.",
    "explain": "A rate relates the energy used to the time taken.",
    "hintCue": "Think of the term for the body’s rate of energy use."
  });
  X("rate-time", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "number",
    "stem": "A monitor records 210 kJ used in 35 minutes. Calculate the average energy used per minute.",
    "correct": 6,
    "tolerance": 0,
    "answerUnit": "kJ/min",
    "misconception": "Multiplying energy by time does not give energy per minute.",
    "model": "6 kJ/min",
    "explain": "Divide 210 kJ by 35 minutes to get 6 kJ/min.",
    "hintCue": "What does “per minute” mean?"
  });
  X("rate-duration", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "number",
    "stem": "During a walk a person uses 18 kJ each minute. Calculate the energy used in a quarter of an hour.",
    "correct": 270,
    "tolerance": 0,
    "answerUnit": "kJ",
    "misconception": "Use the same time unit as the rate.",
    "model": "270 kJ",
    "explain": "A quarter of an hour is 15 minutes. The walker uses 18 × 15 = 270 kJ.",
    "hintCue": "How many minutes did the walk last?"
  });
  X("rate-mass", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "number",
    "stem": "A 75 kg person uses 900 kJ over two hours. Calculate the average rate in kJ per kilogram per hour.",
    "correct": 6,
    "tolerance": 0,
    "answerUnit": "kJ/kg/h",
    "misconception": "Dividing by mass alone leaves a total for two hours.",
    "model": "6 kJ/kg/h",
    "explain": "900 ÷ 2 = 450 kJ per hour. Dividing by 75 kg gives 6 kJ per kilogram per hour.",
    "hintCue": "Which two quantities are in the denominator?"
  });
  X("rate-percent", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "number",
    "stem": "A person uses 240 kJ per hour at rest and 360 kJ per hour during an activity. Calculate the percentage increase from rest.",
    "correct": 50,
    "tolerance": 0,
    "answerUnit": "%",
    "misconception": "Use the starting rate as the denominator.",
    "model": "50 %",
    "explain": "The increase is 120 kJ per hour. Divide 120 by 240 kJ per hour and multiply by 100 to get 50%.",
    "hintCue": "Find the difference before converting it to a percentage."
  });
  X("rate-rest", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "written",
    "stem": "Two adults have the same mass and are resting. One has more muscle tissue. Explain why their resting energy use per hour could differ.",
    "markPoints": [
      "Body composition differs even at the same total mass.",
      "Muscle generally uses more energy at rest than the same mass of fat tissue."
    ],
    "markNotes": [
      {
        "accept": [
          "Their proportions of muscle and fat differ."
        ],
        "notEnough": [
          "They weigh different amounts."
        ]
      },
      {
        "accept": [
          "More metabolically active tissue can increase resting energy demand."
        ],
        "notEnough": [
          "One must have exercised during the measurement."
        ]
      }
    ],
    "misconception": "Both adults are resting. Their muscle and fat proportions can differ even at the same body mass.",
    "model": "The same mass can include different amounts of muscle and fat. More muscle can raise resting energy use because it uses more energy at rest than an equal mass of fat.",
    "explain": "Use the tissue difference to explain variation at rest.",
    "hintCue": "What can differ even when two people have the same total mass?"
  });
  X("rate-total", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "written",
    "stem": "Adult A uses 600 kJ in two hours. Adult B uses 450 kJ in one hour. Explain which adult has the higher average metabolic rate during the measurement.",
    "markPoints": [
      "A uses 300 kJ per hour and B uses 450 kJ per hour.",
      "B has the higher rate despite using less energy over the full measurement."
    ],
    "markNotes": [
      {
        "accept": [
          "600 divided by 2 gives 300 per hour, compared with 450 per hour."
        ],
        "notEnough": [
          "Compare 600 with 450 directly."
        ]
      },
      {
        "accept": [
          "B uses more energy in the same time."
        ],
        "notEnough": [
          "A used more overall."
        ]
      }
    ],
    "misconception": "A used more energy in total, but the measurements lasted different lengths of time. Compare energy used in one hour.",
    "model": "B has the higher rate. A averages 300 kJ per hour, while B averages 450 kJ per hour.",
    "explain": "Use the same time interval for both people.",
    "hintCue": "How much energy does each use in one hour?"
  });
  X("rate-reference", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "written",
    "stem": "A group’s estimated energy requirement is 9,000 kJ a day. Explain why this value alone cannot establish how much energy one member used yesterday.",
    "markPoints": [
      "The value is an estimate for a group.",
      "Individual activity or another relevant factor may differ from the group assumption."
    ],
    "markNotes": [
      {
        "accept": [
          "The estimate does not measure this individual."
        ],
        "notEnough": [
          "It is a number in kJ."
        ]
      },
      {
        "accept": [
          "A long walk yesterday could increase their energy use."
        ],
        "notEnough": [
          "People are different. Identify one relevant difference."
        ]
      }
    ],
    "misconception": "A group estimate cannot tell you how active this individual was yesterday.",
    "model": "The estimate describes typical needs. A member who was unusually active yesterday could have used more energy than the estimate.",
    "explain": "Distinguish a group estimate from an individual measurement.",
    "hintCue": "What information is available about that person’s day?"
  });
  X("rate-compare", "3.1.2", "apply", "produce", "f174/3.1.2", "C:M R:M A:M S:M", {
    "catchup": "3.1.2",
    "type": "written",
    "stem": "A researcher measures one adult immediately after climbing stairs and another after sitting quietly. Describe one change that would make this a fairer comparison of resting metabolic rates. Explain your choice.",
    "markPoints": [
      "Allow both to rest under comparable conditions before measuring.",
      "Recent activity raises energy use, so it could explain a difference between the readings."
    ],
    "markNotes": [
      {
        "accept": [
          "Measure both after an equivalent period of quiet rest."
        ],
        "notEnough": [
          "Use the same calculator."
        ]
      },
      {
        "accept": [
          "Muscles use extra energy during activity and recovery."
        ],
        "notEnough": [
          "It makes it fair. Explain what could affect the rate."
        ]
      }
    ],
    "misconception": "Recent exercise can keep energy use elevated during recovery. Compare measurements after similar periods of rest.",
    "model": "Let both adults rest before taking the measurements. Recent exercise can raise energy demand, so the first reading may include the effect of climbing stairs.",
    "explain": "Control the recent activity when the question is about resting rates.",
    "hintCue": "Which condition differs before the readings?"
  });

  // ------------------------------------------------------------ Area 1 nutrients and health
  S("a1-protein", "1.1", "warmup", "recognise", "f174/a1#macro", "C:L R:M A:L S:L",
    "What are proteins made of?",
    [["Chains of amino acids", ""],
     ["Chains of glucose units", "Chains of glucose form starch or glycogen."],
     ["Glycerol and three fatty acids", "That describes a triglyceride, a lipid."],
     ["Single sugar molecules", "Single sugars are monosaccharides, such as glucose."]],
    "Proteins are chains of amino acids folded into a particular shape.", "What units join to make a protein?");
  X("a1-match", "1.2", "core", "complete", "f174/a1#micro", "C:M R:M A:L S:L", {
    type: "match", stem: "Match each vitamin or mineral to a function.",
    pairs: [["Vitamin A", "Vision in dim light"], ["Vitamin D", "Absorbing calcium"], ["Iodine", "Making thyroxine"], ["Calcium", "Bones, teeth and clotting"]],
    model: "Vitamin A: vision; vitamin D: calcium absorption; iodine: thyroxine; calcium: bones, teeth and clotting.",
    explain: "Each vitamin or mineral is needed for particular functions.",
    misconception: "Vitamin D and calcium are linked but different: vitamin D helps absorb calcium.",
    hintCue: "Which one is a hormone ingredient?" });
  S("a1-vitmin", "1.2", "core", "recognise", "f174/a1#micro", "C:M R:M A:M S:L",
    "What is the difference between a vitamin and a mineral?",
    [["Vitamins are organic compounds; minerals are inorganic elements", ""],
     ["Vitamins supply energy; minerals do not", "Neither vitamins nor minerals supply significant energy."],
     ["Minerals are needed in larger amounts than all nutrients", "Minerals are needed in small amounts too."],
     ["Vitamins are only found in meat", "Vitamins are found in many foods, including fruit and vegetables."]],
    "Vitamins are organic compounds; minerals such as iron and calcium are inorganic elements.", "Which is a single element?");
  X("a1-energy", "3.1.1", "apply", "produce", "f174/1.1#amounts", "C:M R:M A:L S:M", {
    catchup: "1.1", type: "number", stem: "A snack contains 12 g of carbohydrate and 4 g of fat. Using 17 kJ/g for carbohydrate and 37 kJ/g for fat, calculate the energy in kJ.",
    correct: 352, tolerance: 0, answerUnit: "kJ", model: "352 kJ",
    explain: "12 × 17 = 204 kJ and 4 × 37 = 148 kJ, giving 352 kJ.",
    misconception: "Using one energy value for both nutrients gives the wrong total.",
    hintCue: "Work out each nutrient separately, then add." });
  S("a1-surface", "1.3.1", "core", "recognise", "f174/a3#digestion", "C:M R:H A:M S:L",
    "How does chewing help chemical digestion?",
    [["It breaks food into smaller pieces, giving enzymes more surface to act on", ""],
     ["It breaks all large molecules into glucose", "Chewing does not break the bonds inside large molecules."],
     ["It absorbs nutrients into the blood", "Absorption happens in the small intestine."],
     ["It removes the need for enzymes", "Enzymes are still needed to hydrolyse large molecules."]],
    "Mechanical digestion increases the surface area that enzymes can act on.", "What does chewing change about the food pieces?");
  S("a1-hydrolysis", "1.3.1", "core", "recognise", "f174/a3#digestion", "C:M R:M A:M S:L",
    "Digestive enzymes break large food molecules by hydrolysis. What does hydrolysis use?",
    [["Water, to break bonds between units", ""],
     ["Oxygen, to burn the molecules", "That describes respiration, not hydrolysis."],
     ["Heat from the stomach", "Enzymes work at body temperature. Heat does not break the bonds here."],
     ["Light energy", "Light is not involved in digestion."]],
    "Hydrolysis breaks bonds by adding water, splitting polymers into their units.", "Hydro- means water.");
  S("a1-villi", "1.3.2", "apply", "produce", "f174/a3#villi", "C:M R:M A:M S:M",
    "Which feature of villi most directly increases the rate of absorption?",
    [["A large surface area from villi and microvilli", ""],
     ["A thick wall to protect against acid", "A thin wall speeds absorption; acid is in the stomach."],
     ["A small blood supply to keep nutrients in the gut", "A good blood supply carries nutrients away and keeps gradients steep."],
     ["Muscle that pushes food back to the stomach", "Gut muscle moves food onwards, and it does not absorb."]],
    "More surface area means more membrane for nutrients to cross, so absorption is faster.", "What do the folds increase?");
  S("a1-assimilation", "1.3.2", "apply", "produce", "f174/a3#villi", "C:H R:M A:H S:M",
    "Amino acids absorbed from the gut are used by muscle cells to build new proteins. What is this step called?",
    [["Assimilation", ""],
     ["Absorption", "Absorption moves molecules from the gut into the blood; using them comes after."],
     ["Digestion", "Digestion breaks molecules down; this step builds them up."],
     ["Egestion", "Egestion removes undigested waste from the body."]],
    "Assimilation is when cells use absorbed molecules, for example to build proteins.", "Is this breaking down, taking in or using?");

  // ------------------------------------------------------------ Area 2 diets and disorders
  S("a2-drv", "2.1.1", "warmup", "recognise", "f174/a2#labels", "C:L R:M A:M S:L",
    "Why do dietary reference values differ between a teenager and an older adult?",
    [["Needs change with age, growth and activity", ""],
     ["Older adults need no vitamins", "Adults still need vitamins; amounts may differ."],
     ["Teenagers do not need protein", "Growing teenagers need protein for new tissue."],
     ["Reference values are the same for everyone", "One reference value is not suitable for every individual."]],
    "Growth, age, sex, pregnancy and activity all change how much of a nutrient a person needs.", "What changes as people grow and age?");
  X("a2-label-calc", "2.1.2", "core", "produce", "f174/a2#labels", "C:M R:M A:L S:M", {
    type: "number", stem: "A cereal has 20 g of sugars per 100 g. How many grams of sugars are in a 45 g portion?",
    correct: 9, tolerance: 0, answerUnit: "g", model: "9 g",
    explain: "45 g is 0.45 of 100 g, so 0.45 × 20 = 9 g of sugars.",
    misconception: "Reading 20 g as the portion value forgets the label is per 100 g.",
    hintCue: "Scale from 100 g to the portion size." });
  X("a2-wound-repair", "2.2.1", "apply", "produce", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "A person with scurvy has a cut that is healing slowly. Explain how the nutrient deficiency can delay repair.",
    markPoints: ["Vitamin C is needed to make normal collagen.", "Collagen gives new tissue strength as the edges of the cut join. A shortage of normal collagen slows repair."],
    markNotes: [{accept: ["Too little vitamin C impairs collagen formation."], notEnough: ["The person needs vitamins."]},
      {accept: ["Less strong connective tissue forms across the wound."], notEnough: ["The cut heals slowly."]}],
    model: "In scurvy, too little vitamin C is available to make normal collagen. The new tissue joining the cut needs collagen for strength, so the wound takes longer to heal.",
    explain: "Link the missing nutrient to the protein it helps the body make, then explain what that protein does at the cut.",
    misconception: "Naming vitamin C identifies the deficiency. Explaining delayed repair also requires the role of collagen.",
    hintCue: "Which structural protein helps give healing skin its strength?" });
  X("a2-rickets", "2.2.1", "apply", "produce", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "A child with vitamin D deficiency has calcium in their diet but develops rickets. Explain why their growing bones can still soften.",
    markPoints: ["Less calcium is absorbed from the gut when vitamin D is in short supply.", "Less calcium is available to mineralise the growing bones, so they can soften or bend."],
    markNotes: [{accept: ["less calcium passes from the intestine into the blood"], notEnough: ["the child needs more calcium"]},
      {accept: ["less mineral is deposited in growing bone"], notEnough: ["bones are unhealthy"]}],
    model: "Vitamin D helps the gut absorb calcium. Even with calcium in food, less may reach the growing bones, leaving them poorly mineralised and soft.",
    explain: "Calcium intake and calcium absorption are different steps.", misconception: "Vitamin D helps make calcium available. It does not turn into calcium.", hintCue: "Trace the calcium from food to growing bone." });
  X("a2-night-vision", "2.2.1", "apply", "produce", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "A person with a confirmed vitamin A deficiency sees well in daylight but struggles at dusk. Explain the difference.",
    markPoints: ["Vitamin A is needed to make the light-sensitive pigment in rod cells.", "Rods support vision in low light, so a shortage of their pigment makes dim-light vision worse."],
    markNotes: [{accept: ["less visual pigment is available in retinal rods"], notEnough: ["vitamin A is good for eyes"]},
      {accept: ["rods become less sensitive to weak light"], notEnough: ["it gets dark at dusk"]}],
    model: "The retina needs vitamin A to make the pigment in rod cells. With less pigment, rods are less sensitive to weak light, so the difficulty is most noticeable at dusk.",
    explain: "The light conditions help link the symptom to the affected cells.", misconception: "The symptom alone would not establish vitamin A deficiency.", hintCue: "Which retinal cells work in dim light?" });
  X("a2-folate-timing", "2.2.1", "apply", "transfer", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "Explain how folic acid taken before pregnancy can lower the chance of spina bifida.",
    markPoints: ["Folate supports cell division when the neural tube is forming and closing.", "Closure happens early, so taking folic acid beforehand can make folate available during that stage."],
    markNotes: [{accept: ["folate supports early development and closure of the neural tube"], notEnough: ["the baby needs vitamins"]},
      {accept: ["the neural tube closes before some people know they are pregnant"], notEnough: ["earlier is always better"]}],
    model: "Cells divide as the neural tube forms and closes early in pregnancy. Taking folic acid before pregnancy helps supply folate at that time and reduces the risk of incomplete closure.",
    explain: "Timing matters because the tube closes early in development.", misconception: "Lower risk does not mean every case of spina bifida can be prevented.", hintCue: "When does the structure affected in spina bifida develop?" });
  X("a2-oedema", "2.2.1", "apply", "transfer", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "A child with kwashiorkor has lost muscle but their body mass has hardly changed. Explain how swelling could account for these measurements.",
    markPoints: ["Oedema means extra fluid has collected in the tissues.", "The extra fluid adds mass and can mask the loss of muscle."],
    markNotes: [{accept: ["the swollen tissues contain retained water"], notEnough: ["the child looks bigger"]},
      {accept: ["fluid gain offsets tissue loss on the scales"], notEnough: ["the scales are inaccurate"]}],
    model: "Fluid collects in the tissues in kwashiorkor. Its mass can offset the mass of muscle lost, so a similar body mass can hide worsening malnutrition.",
    explain: "A scale measures the combined mass of tissues and body water.", misconception: "Swelling alone does not show that muscle has grown.", hintCue: "What else contributes to body mass besides muscle?" });
  X("a2-iron-oxygen", "2.2.1", "apply", "produce", "f174/a2#deficiency", "C:M R:M A:M S:M", {
    type: "written", stem: "A person with iron-deficiency anaemia breathes normally at rest. Explain why their blood can still carry less oxygen.",
    markPoints: ["Iron is needed to make haemoglobin, so a shortage can reduce the amount of haemoglobin in the blood.", "Less haemoglobin is available to bind and carry oxygen."],
    markNotes: [{accept: ["the blood contains less haemoglobin because iron is in short supply"], notEnough: ["the blood is weak"]},
      {accept: ["there are fewer haemoglobin binding sites for oxygen"], notEnough: ["less air enters the lungs"]}],
    model: "Iron is needed to make haemoglobin. With less haemoglobin available, a given volume of blood can carry less oxygen even when air is reaching the lungs normally.",
    explain: "Breathing brings air to the lungs. Oxygen transport in blood also depends on haemoglobin.", misconception: "Iron deficiency affects oxygen transport even without an airway problem.", hintCue: "Which substance in red blood cells binds oxygen?" });
  S("a2-scurvy", "2.2.1", "core", "recognise", "f174/a2#deficiency", "C:M R:M A:M S:L",
    "Why does a lack of vitamin C cause poor wound healing?",
    [["Vitamin C is needed to make collagen", ""],
     ["Vitamin C carries oxygen in the blood", "Haemoglobin carries oxygen; vitamin C is not the oxygen-carrying molecule."],
     ["Vitamin C makes platelets stick together", "Platelets help blood to clot. Vitamin C has a different job in healing."],
     ["Vitamin C is a source of energy for cells", "Vitamins do not supply significant energy."]],
    "Collagen strengthens skin, gums and blood vessels, so too little slows healing.", "Which protein needs vitamin C?");
  S("a2-protein-energy", "2.2.1", "apply", "produce", "f174/a2#deficiency", "C:M R:M A:H S:M",
    "During long-term starvation, why do muscles waste?",
    [["Muscle protein is broken down to supply energy and amino acids", ""],
     ["Muscles store all the body's glucose", "Glycogen stores are small and are used early."],
     ["Starvation causes muscles to fill with fat", "Starvation is a shortage of food energy; filling muscle with fat does not explain the wasting."],
     ["Muscles stop receiving oxygen", "The cause is lack of food energy, not oxygen."]],
    "When energy and protein intake are too low, the body breaks down muscle protein.", "Where does the body get energy when food runs out?");
  S("a2-coeliac", "2.2.2", "core", "recognise", "f174/a2#handling", "C:M R:M A:M S:L",
    "In coeliac disease, which structures are damaged by the immune reaction to gluten?",
    [["The villi of the small intestine", ""],
     ["The teeth", "Chewing is a mechanical process; the immune reaction does not damage the teeth."],
     ["The stomach muscles", "The stomach muscles are not the structures damaged by this immune reaction."],
     ["The kidney tubules", "The kidneys are not the site of the reaction."]],
    "Damage to the villi reduces the surface for absorption.", "Where are nutrients absorbed?");
  X("a2-sort", "2.2.2", "apply", "complete", "f174/a2#handling", "C:H R:M A:M S:M", {
    type: "sort", stem: "Sort each feature into food allergy or lactose intolerance.", groups: ["Food allergy", "Lactose intolerance"],
    rows: [["Involves the immune system", 0], ["Caused by too little lactase", 1], ["Can cause anaphylaxis", 0], ["Bacteria ferment undigested sugar", 1]],
    model: "Allergy: immune response and anaphylaxis. Intolerance: too little lactase and fermentation.",
    explain: "An allergy is an immune response; lactose intolerance is a shortage of an enzyme.",
    misconception: "Both cause symptoms after eating, but only an allergy involves the immune system.",
    hintCue: "Which one involves an enzyme shortage?" });
  S("a2-anaphylaxis", "2.2.2", "apply", "produce", "f174/a2#handling", "C:M R:H A:M S:M",
    "A person with a peanut allergy has swelling of the throat after eating. What is the immediate treatment?",
    [["An injection of adrenaline", ""],
     ["A glass of milk", "Milk does not reverse an allergic reaction."],
     ["An injection of insulin", "Insulin lowers glucose; it does not treat anaphylaxis."],
     ["A lactase tablet", "Lactase helps lactose intolerance, not allergy."]],
    "Anaphylaxis is life-threatening and is treated with adrenaline, then emergency care.", "Which hormone opens the airways?");
  S("a2-pku", "2.2.3", "apply", "produce", "f174/a2#excess", "C:H R:H A:H S:M",
    "Why do people with PKU follow a diet low in phenylalanine?",
    [["They convert phenylalanine too slowly, so it can accumulate and harm the brain", ""],
     ["Phenylalanine causes an allergic reaction", "PKU is an enzyme disorder, not an allergy."],
     ["They cannot absorb any amino acids", "Other amino acids are absorbed normally."],
     ["Phenylalanine is a sugar they cannot digest", "Phenylalanine is an amino acid."]],
    "Reduced enzyme activity slows conversion to tyrosine. Limiting dietary phenylalanine helps keep its level within the managed range.", "Which conversion is slower?");
  X("a2-written", "2.2.3", "stretch", "transfer", "f174/a2#excess", "C:H R:M A:H S:H", {
    type: "written", stem: "Explain how a long-term energy intake greater than energy use can increase the risk of type 2 diabetes.",
    markPoints: ["Extra energy is stored as fat, so body fat increases.", "Obesity is linked to target cells responding less to insulin.", "Blood glucose can stay high if extra insulin secretion cannot compensate."],
    model: "A sustained energy surplus can increase fat storage. Greater adiposity can reduce how effectively tissues respond to insulin. If insulin secretion cannot compensate, blood glucose may remain high.",
    explain: "Link the stored energy to obesity, then obesity to insulin response.",
    misconception: "Do not credit 'eating sugar causes diabetes' on its own; the link is through energy balance and insulin response.",
    hintCue: "What happens to extra energy, and what does that change about insulin?" });

  // OCR F174 2.2.3. Independent practice uses fictional observations.
  X("excess-balance", "2.2.3", "apply", "produce", "f174/2.2.3#energy", "C:M R:M A:L S:M", {
    catchup: "2.2.3", type: "number", stem: "Over 20 days, mean daily energy intake is 9,100 kJ and mean daily use is 8,800 kJ. Calculate the total surplus in kJ.",
    correct: 6000, tolerance: 0, answerUnit: "kJ", model: "6,000 kJ",
    explain: "The daily difference is 300 kJ. Over 20 days the surplus is 20 × 300 = 6,000 kJ.",
    misconception: "300 kJ is the daily surplus. The question asks for the whole period.", hintCue: "What period does each mean cover?" });
  X("excess-product", "2.2.3", "core", "produce", "f174/2.2.3#pku", "C:L R:L A:L S:L", {
    catchup: "2.2.3", type: "short", stem: "Name the amino acid normally formed when the enzyme affected in PKU acts on phenylalanine.",
    accepted: ["tyrosine", "L-tyrosine"], model: "Tyrosine", explain: "The enzyme converts phenylalanine into tyrosine.",
    misconception: "Phenylalanine is the substance the enzyme acts on.", hintCue: "Recall the product of the conversion." });
  X("excess-pressure", "2.2.3", "core", "produce", "f174/2.2.3#energy", "C:L R:L A:L S:L", {
    catchup: "2.2.3", type: "short", stem: "Name the condition in which arterial blood pressure remains persistently high.",
    accepted: ["hypertension", "arterial hypertension", "systemic hypertension"], model: "Hypertension",
    explain: "Hypertension describes persistently raised blood pressure. A person may have no symptoms.",
    misconception: "High blood cholesterol is a different measurement.", hintCue: "Recall the term for persistently high pressure." });
  X("excess-exertion", "2.2.3", "apply", "transfer", "f174/2.2.3#artery", "C:M R:L A:M S:M", {
    catchup: "2.2.3", type: "written", stem: "A narrowed coronary artery supplies enough blood at rest. Explain why the person may experience chest pain when climbing stairs.",
    markPoints: ["The working heart muscle needs more oxygen during exertion.", "The narrowed artery can limit the rise in blood flow needed to meet that demand."],
    markNotes: [{accept:["greater oxygen demand for respiration"],notEnough:["the person needs air"]},{accept:["oxygen delivery cannot rise sufficiently"],notEnough:["there is no blood flow"]}],
    model: "The heart works harder on the stairs. Blood flow through the narrowed artery may fail to increase enough to supply the oxygen the heart muscle now needs, which can cause pain.",
    explain: "Compare oxygen supply with demand during activity.", misconception: "A narrowed artery can still carry blood.", hintCue: "Which muscle does the artery supply?" });
  X("excess-liver", "2.2.3", "core", "produce", "f174/2.2.3#energy", "C:M R:L A:M S:L", {
    catchup: "2.2.3", type: "written", stem: "A scan shows excess fat within liver cells. Explain why this finding alone cannot establish a long-term dietary energy surplus.",
    markPoints: ["The scan shows a store of fat in liver cells.", "It gives no comparison of energy intake and expenditure over time."],
    markNotes: [{accept:["evidence of fat accumulation"],notEnough:["the liver is unhealthy"]},{accept:["other causes could explain the finding"],notEnough:["the scan might be wrong"]}],
    model: "The scan shows where fat has accumulated. It does not record how much energy the person consumed or used over previous months.",
    explain: "An observation about storage cannot by itself establish the cause.", misconception: "A single observation cannot measure a long-term balance.", hintCue: "What quantities would establish a surplus?" });
  X("excess-compensation", "2.2.3", "apply", "transfer", "f174/2.2.3#energy", "C:M R:M A:M S:M", {
    catchup: "2.2.3", type: "written", stem: "Muscle cells respond less strongly to insulin. After a meal, blood glucose still returns to its usual range. Explain how extra insulin secretion could account for this.",
    markPoints: ["Each given amount of insulin now has a smaller effect on glucose uptake.", "More insulin can compensate sufficiently for glucose uptake to continue."],
    markNotes: [{accept:["lower insulin sensitivity"],notEnough:["there is no response to insulin"]},{accept:["more insulin can overcome part of this resistance"],notEnough:["the pancreas makes glucose"]}],
    model: "The muscle cells can still respond. A higher insulin concentration can stimulate sufficient glucose uptake despite their lower sensitivity.",
    explain: "Reduced sensitivity does not imply complete loss of response.", misconception: "Insulin resistance can be present before glucose stays elevated.", hintCue: "Is some response to insulin still possible?" });
  X("excess-thirst", "2.2.3", "apply", "transfer", "f174/2.2.3#energy", "C:M R:M A:M S:M", {
    catchup: "2.2.3", type: "written", stem: "A person with high blood glucose has glucose in their urine. Explain how this could contribute to thirst.",
    markPoints: ["More water leaves the body with the glucose in the urine.", "The extra water loss can increase thirst."],
    markNotes: [{accept:["urinary glucose increases water loss by osmosis"],notEnough:["sugar leaves the body"]},{accept:["the body needs to replace lost water"],notEnough:["sugar tastes sweet"]}],
    model: "When glucose is lost in the urine, it keeps more water in the urine too. Losing that extra water can make the person thirsty.",
    explain: "Follow the water from the body into the urine.", misconception: "Thirst alone has many possible causes.", hintCue: "Which loss increases the need to drink?" });
  X("excess-essential", "2.2.3", "apply", "transfer", "f174/2.2.3#pku", "C:M R:L A:M S:M", {
    catchup: "2.2.3", type: "written", stem: "Explain why a child with PKU still needs some phenylalanine in their diet.",
    markPoints: ["Phenylalanine is an essential amino acid needed to make proteins for growth.", "A limited intake balances this need with the risk of accumulation."],
    markNotes: [{accept:["dietary phenylalanine supplies a building block for new proteins"],notEnough:["all nutrients are good"]},{accept:["supply has to match the limited capacity to process it"],notEnough:["give unlimited protein"]}],
    model: "Growth requires new proteins containing phenylalanine. The diet must supply this essential amino acid while allowing for slower conversion to tyrosine.",
    explain: "A reduced ability to process phenylalanine does not remove the need for it.", misconception: "Complete exclusion would remove an essential building block.", hintCue: "What does a growing child use amino acids for?" });
  X("excess-salt", "2.2.3", "apply", "transfer", "f174/2.2.3#energy", "C:M R:M A:M S:M", {
    catchup: "2.2.3", type: "written", stem: "A food diary shows a high salt intake. The person feels well. Explain what further evidence would help establish whether they have hypertension.",
    markPoints: ["Blood pressure should be measured repeatedly under appropriate conditions.", "High salt intake can raise risk and hypertension can occur without symptoms."],
    markNotes: [{accept:["a series of blood pressure readings"],notEnough:["measure salt again"]},{accept:["feeling well cannot exclude hypertension"],notEnough:["salt proves high pressure"]}],
    model: "Repeated blood pressure measurements can show whether pressure stays high. The diary shows a risk factor and the absence of symptoms cannot exclude hypertension.",
    explain: "Distinguish evidence of persistent high pressure from evidence about diet.", misconception: "A risk factor cannot establish an individual diagnosis.", hintCue: "Which quantity defines this condition?" });
  X("excess-cholesterol", "2.2.3", "core", "produce", "f174/2.2.3#artery", "C:M R:L A:L S:M", {
    catchup: "2.2.3", type: "written", stem: "Explain how raised LDL cholesterol can reduce the space available for blood to flow through a coronary artery.",
    markPoints: ["Cholesterol can accumulate in plaques within the artery wall.", "A plaque can project into the lumen and narrow it."],
    markNotes: [{accept:["fatty deposits develop in the wall"],notEnough:["fat floats in the blood"]},{accept:["the channel through the artery becomes narrower"],notEnough:["the blood is thicker"]}],
    model: "Raised LDL cholesterol can contribute to plaque formation in the artery wall. As plaque grows it may narrow the lumen.",
    explain: "Locate the change in the wall and then describe its effect on the lumen.", misconception: "Atherosclerotic narrowing is not caused by a lump of dietary fat travelling from a meal.", hintCue: "Distinguish the wall from the space inside it." });

  // ------------------------------------------------------------ Area 3 metabolism and its control
  S("a3-glycogen", "3.2.2", "warmup", "recognise", "f174/a3#liver", "C:L R:M A:M S:L",
    "In which form does the liver store glucose?",
    [["Glycogen", ""],
     ["Glucagon", "Glucagon is a hormone involved in blood glucose control; it is not the storage molecule."],
     ["Starch", "Starch is the plant store."],
     ["Urea", "Urea is a waste product from amino acids."]],
    "The liver stores glucose as glycogen and releases it when blood glucose falls.", "Glyco-gen: generates glucose.");
  S("a3-deamination", "3.2.1", "core", "recognise", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:L",
    "What happens to excess amino acids in the liver?",
    [["The amino group is removed and turned into urea", ""],
     ["They are stored as protein in the liver", "The liver can use amino acids to make proteins, but it does not store surplus amino acids for later."],
     ["They are excreted unchanged in urine", "Urine removes waste products; excess amino acids are normally processed in the liver first."],
     ["They are turned into bile", "Bile is made from other substances and emulsifies fat."]],
    "Deamination removes the amino group, which becomes ammonia and then urea.", "What contains nitrogen?");
  S("a3-bile", "3.2.3", "core", "recognise", "f174/a3#liver", "C:M R:M A:M S:L",
    "What does bile do in the small intestine?",
    [["Emulsifies fats into small droplets", ""],
     ["Digests proteins into amino acids", "Proteases digest proteins."],
     ["Absorbs glucose into the blood", "Villi absorb glucose."],
     ["Makes urea from ammonia", "That happens in the liver."]],
    "Emulsifying gives lipase a larger surface of fat to act on.", "What does an emulsion do to fat?");
  X("a3-order", "3.2.3", "core", "complete", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "order", stem: "Put the steps from excess amino acid to excretion in order.",
    items: ["Amino group removed in the liver", "Ammonia formed", "Ammonia converted to urea", "Urea filtered and excreted by the kidneys"],
    model: "Deamination → ammonia → urea → excretion in urine",
    explain: "Ammonia is toxic, so the liver converts it to urea, which the kidneys excrete.",
    misconception: "Urea is made in the liver, not the kidneys.",
    hintCue: "Start in the liver." });
  S("a3-ghrelin", "3.3.1", "apply", "produce", "f174/a3#liver", "C:M R:H A:M S:M",
    "Ghrelin levels rise before a meal and fall after eating. What effect does this have?",
    [["Hunger increases before a meal and falls after", ""],
     ["Blood glucose falls before a meal", "Blood glucose is controlled by several hormones; this choice does not describe ghrelin’s main role before a meal."],
     ["Water reabsorption increases", "A different hormone, ADH, controls water reabsorption."],
     ["Fat stores release leptin before a meal", "Fat tissue does release leptin, but ghrelin does not cause this."]],
    "Ghrelin from the stomach increases hunger; levels fall after eating.", "Which hormone signals hunger?");
  S("a3-leptin", "3.3.1", "apply", "produce", "f174/a3#liver", "C:H R:H A:H S:M",
    "A study finds high leptin in some people with obesity, yet they still feel hungry. What is a cautious conclusion?",
    [["Their response to leptin may be reduced; more evidence is needed", ""],
     ["Leptin causes hunger", "Leptin normally reduces appetite."],
     ["Leptin has no link to appetite", "Leptin is linked to reduced appetite."],
     ["Their fat tissue makes no leptin", "The study found high leptin."]],
    "High leptin with continued hunger suggests reduced response, but one study cannot show cause.", "What normally happens when leptin is high?");
  S("a3-glucagon", "3.3.2", "core", "recognise", "f174/a3#liver", "C:M R:M A:M S:L",
    "Blood glucose falls during exercise. Which hormone acts on the liver to raise it?",
    [["Glucagon", ""],
     ["Insulin", "Insulin lowers blood glucose."],
     ["Glycogen", "Glycogen is the store, not a hormone."],
     ["Leptin", "Leptin affects appetite."]],
    "Glucagon stimulates the liver to break down glycogen and release glucose.", "Which hormone opposes insulin?");
  X("a3-written", "3.3.3", "stretch", "transfer", "f174/a3#liver", "C:H R:M A:H S:H", {
    type: "written", stem: "Explain how the body responds to drinking a large volume of water.",
    markPoints: ["Blood water potential rises.", "The pituitary releases less ADH.", "The kidneys reabsorb less water.", "A larger volume of dilute urine is produced."],
    model: "Water potential rises, less ADH is released, the kidneys reabsorb less water, so more dilute urine is made.",
    explain: "This is negative feedback: the response brings water potential back towards normal.",
    misconception: "Do not credit 'more ADH' — ADH falls when there is extra water.",
    hintCue: "Does ADH go up or down?" });

  // ------------------------------------------------------------ Area 4 nutrition and metabolic conditions
  X("support-meditation", "4.3.3", "core", "produce", "f174/4.3.3", "C:L R:M A:L S:L", {
    "catchup": "4.3.3",
    "type": "short",
    "stem": "Which practice trains attention, for example by repeatedly focusing on breathing?",
    "accepted": ["meditation", "mindfulness meditation"],
    "model": "Meditation.",
    "explain": "Meditation involves practising attention. Some people use it to manage stress.",
    "misconception": "A conversation about worries is a different form of support.",
    "hintCue": "Think about what the person practises independently."
  });
  X("support-counselling", "4.3.3", "core", "produce", "f174/4.3.3", "C:L R:M A:L S:L", {
    "catchup": "4.3.3",
    "type": "short",
    "stem": "A person wants to talk through worries about eating with a trained practitioner. Name the complementary approach based on that conversation.",
    "accepted": ["counselling", "counseling"],
    "model": "Counselling.",
    "explain": "Counselling gives the person time to explore concerns with a trained listener.",
    "misconception": "Advice about the nutrient content of a meal is a different task.",
    "hintCue": "Which approach focuses on discussing concerns?"
  });
  X("support-hypnotherapy", "4.3.3", "core", "produce", "f174/4.3.3", "C:L R:M A:L S:L", {
    "catchup": "4.3.3",
    "type": "short",
    "stem": "Which complementary approach uses focused attention and suggestion to try to change an experience or behaviour?",
    "accepted": ["hypnotherapy", "clinical hypnotherapy", "hypnosis"],
    "model": "Hypnotherapy.",
    "explain": "Hypnotherapy uses suggestion when attention is focused.",
    "misconception": "Focusing attention alone does not distinguish this approach from meditation.",
    "hintCue": "Which method specifically uses suggestion?"
  });
  X("support-access", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "A clinic offers free counselling at 10 am on weekdays. A patient works rotating shifts. Explain one limitation of this offer for the patient.",
    "markPoints": ["Work shifts may coincide with appointments.", "Missed sessions could make regular support difficult."],
    "markNotes": [{"accept": ["An appointment may fall during work."], "notEnough": ["Counselling costs too much. The sessions are free."]}, {"accept": ["The patient might miss the chance to discuss worries regularly."], "notEnough": ["The timing is bad. Explain its effect on access."]}],
    "model": "Even without a fee, an appointment may clash with work. The patient may struggle to attend regularly enough to receive the support they want.",
    "explain": "Availability at the clinic does not guarantee access for an individual.",
    "misconception": "The timing is bad. Explain its effect on access.",
    "hintCue": "What would this patient need to do at 10 am?"
  });
  X("support-preference", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "A patient wants support with anxiety around meals. They prefer speaking privately to practising an exercise on their own. Justify a choice between counselling and meditation for this patient.",
    "markPoints": ["Counselling fits the preference for a private conversation.", "A trained practitioner can help the patient explore the concerns around meals."],
    "markNotes": [{"accept": ["Choose individual counselling because they want to talk."], "notEnough": ["Counselling is always better."]}, {"accept": ["The patient can describe particular worries and discuss ways to cope."], "notEnough": ["It will cure the anxiety."]}],
    "model": "Individual counselling fits their wish to talk privately. They can explore particular worries about meals with a trained practitioner.",
    "explain": "Use the person’s preference and the purpose of the support.",
    "misconception": "It will cure the anxiety.",
    "hintCue": "What does this patient want to be able to do?"
  });
  X("support-measure", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "A group practises meditation to manage worry before meals. Describe a measurement that could show whether their worry changes over four weeks.",
    "markPoints": ["Measure the participants’ own reported worry about meals.", "Use the same measure at the start and end."],
    "markNotes": [{"accept": ["Ask participants to rate their worry on a scale."], "notEnough": ["Measure body mass."]}, {"accept": ["Repeat the same rating after four weeks and compare it with the starting value."], "notEnough": ["Ask once whether they enjoyed the sessions."]}],
    "model": "Ask each participant to rate worry before meals on the same scale at the start and end. Compare each person’s two ratings.",
    "explain": "Choose a measure of the experience the group wants to change.",
    "misconception": "Ask once whether they enjoyed the sessions.",
    "hintCue": "What would measure worry directly?"
  });
  X("support-difference", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "number",
    "stem": "On the same stress scale, the meditation group’s mean falls from 7 to 4. A comparison group’s mean falls from 6 to 5. By how many points is the fall larger in the meditation group?",
    "correct": 2,
    "tolerance": 0,
    "answerUnit": "points",
    "model": "2 points",
    "explain": "The first fall is 7 − 4 = 3 points. The second is 6 − 5 = 1 point. The difference between the falls is 2 points.",
    "misconception": "Comparing the final means alone gives a difference of one point and ignores the starting values.",
    "hintCue": "Calculate each group’s change first."
  });
  X("support-parallel", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "Two groups receive the same nutritional care. One also receives counselling. Both report the same fall in meal-related worry. Explain what these findings show about the extra sessions.",
    "markPoints": ["Both groups report an improvement.", "The observed changes give no evidence of an additional reduction with counselling in this comparison."],
    "markNotes": [{"accept": ["Reported worry fell in both groups."], "notEnough": ["Only the counselling group felt better."]}, {"accept": ["The group offered counselling did not improve more on this measure."], "notEnough": ["Counselling never helps anyone."]}],
    "model": "Worry fell in both groups. The extra sessions were not associated with a larger fall here, so this comparison gives no evidence of an added benefit on this measure.",
    "explain": "Limit the conclusion to the outcome and groups measured.",
    "misconception": "Counselling never helps anyone.",
    "hintCue": "Which group’s change would show what happened with usual care alone?"
  });
  X("support-iron", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "After hypnotherapy a patient says they feel calmer. Explain why the team still needs separate evidence to judge whether their iron stores have recovered.",
    "markPoints": ["The report describes wellbeing.", "Iron stores require a relevant biological measure, such as a comparison of iron-status blood tests over time."],
    "markNotes": [{"accept": ["The patient reports a change in how they feel."], "notEnough": ["Feeling calmer means the treatment failed."]}, {"accept": ["Compare an appropriate measure such as ferritin with its earlier value."], "notEnough": ["Feeling calmer proves the iron deficiency has resolved."]}],
    "model": "Feeling calmer is evidence about the patient’s experience. A change in iron stores needs separate evidence, such as a change in serum ferritin interpreted by the care team.",
    "explain": "A benefit in one outcome does not establish improvement in another.",
    "misconception": "Feeling calmer proves the iron deficiency has resolved.",
    "hintCue": "Which outcome was actually measured?"
  });
  X("support-reviews", "4.3.3", "apply", "transfer", "f174/4.3.3", "C:M R:M A:M S:M", {
    "catchup": "4.3.3",
    "type": "written",
    "stem": "A clinic shares three positive reviews of hypnotherapy and claims that most patients find it helpful. Explain why the reviews alone cannot support the word “most”.",
    "markPoints": ["The clinic gives selected positive experiences.", "The number and experiences of all patients are unknown, so the proportion helped cannot be determined."],
    "markNotes": [{"accept": ["Patients with neutral or negative experiences may be missing."], "notEnough": ["People wrote reviews."]}, {"accept": ["There is no denominator for the three reviews."], "notEnough": ["Three is a small number. Explain what information is missing."]}],
    "model": "Three patients report a benefit. Without knowing how many people received support and what the others reported, the proportion who found it helpful is unknown.",
    "explain": "A testimonial tells you about one person’s experience.",
    "misconception": "Three is a small number. Explain what information is missing.",
    "hintCue": "Who is missing from the group of reviewers?"
  });
  X("a4-bmi", "4.2.1", "warmup", "produce", "f174/a4#bmi", "C:L R:M A:L S:L", {
    type: "number", stem: "An adult is 180 cm tall, weighs 81 kg and has a waist circumference of 85 cm. Calculate BMI to 1 decimal place.",
    correct: 25, tolerance: 0, answerUnit: "kg/m²", model: "25.0 kg/m²",
    explain: "Use height and mass. Convert 180 cm to 1.8 m, then square the height. BMI = ⟦81|1.8 × 1.8⟧ = 25.0 kg/m².",
    misconception: "Waist circumference is a separate measurement. Dividing by 1.8 without squaring it gives 45.",
    hintCue: "Square the height first." });
  X("a4-bmi-reference", "4.2.1", "apply", "produce", "f174/a4#bmi", "C:M R:M A:M S:M", {
    type: "written", stem: "An adult’s BMI readings six months apart are 19 and 23 kg/m². The chart places both in its 18.5–24.9 band. Explain what the chart comparison and the two readings each show.",
    markPoints: ["Both readings fall in the same reference band for adults.", "BMI increased over the six months even though the band stayed the same."],
    markNotes: [{accept:["both values are within the stated interval"],notEnough:["both values are average"]},{accept:["mass relative to height rose by 4 kg/m²"],notEnough:["the adult gained 4 kg of fat"]}],
    model: "The chart puts both readings in the same adult reference band. The second BMI is 4 kg/m² higher than the first. Comparing the values reveals a change that the band alone would hide.",
    explain: "Use the chart for the reference comparison and the earlier reading for the change over time.", misconception: "BMI measures mass relative to height. A change in BMI does not tell us how much fat changed.", hintCue: "What is the comparison point in each case?" });
  S("a4-athlete", "4.2.1", "core", "recognise", "f174/a4#bmi", "C:M R:M A:M S:L",
    "A rugby player has a BMI of 31 but little body fat. Why?",
    [["BMI cannot tell muscle mass from fat mass", ""],
     ["The player must have too much body fat", "A high BMI alone does not prove that a person has excess body fat."],
     ["BMI is only calculated for children", "BMI is used for adults."],
     ["Muscle has no mass", "Muscle is dense and adds to mass."]],
    "BMI uses total mass, so a lot of muscle can give a high BMI without much fat.", "Does BMI separate muscle from fat?");
  S("a4-biosensor", "4.2.3", "core", "recognise", "f174/a4#monitoring", "C:M R:M A:M S:L",
    "Why does a glucose biosensor use the enzyme glucose oxidase?",
    [["It reacts only with glucose, so the signal reflects glucose", ""],
     ["It turns glucose into insulin", "No enzyme turns glucose into insulin."],
     ["It works on any sugar equally", "Glucose oxidase does not react equally with every sugar."],
     ["It stores glucose for later", "It is used to measure glucose, not store it."]],
    "The enzyme's specificity means the electrical signal depends on glucose concentration.", "What makes the reading specific?");
  S("a4-cgm", "4.2.3", "apply", "recognise", "f174/a4#monitoring", "C:M R:M A:L S:L",
    "After exercise, finger-prick readings fall from 6.0 to 4.5 mmol/L. At the second reading a continuous glucose monitor shows 5.2 mmol/L. Which explanation fits this pattern?",
    [["Glucose in tissue fluid may still be catching up with the fall in blood glucose", ""],
     ["The difference shows a fixed calibration error", "A fixed offset would need evidence from repeated paired readings under stable conditions."],
     ["The monitor records the average glucose concentration since exercise began", "It estimates glucose in tissue fluid at intervals. It does not average all readings since exercise began."],
     ["Glucose in tissue fluid fell before glucose in the blood", "An earlier fall in tissue fluid would tend to give a lower monitor reading during the fall."]],
    "Glucose moves between blood and tissue fluid. During a fall, the tissue-fluid reading can remain higher for a time. One pair of readings cannot establish the cause of the difference.", "Which fluid does each device sample?");
  X("a4-lining-evidence", "4.1.2", "apply", "produce", "f174/a4#imaging", "C:M R:L A:L S:M", {
    catchup: "a4", type: "written", stem: "A clinician needs to see the surface of the stomach lining and collect cells from a changed area. Compare what endoscopy and an ultrasound scan alone can provide.",
    markPoints: ["Endoscopy gives a direct view of the lining so the clinician can select an area for a biopsy.", "Ultrasound uses sound waves to form an image. The scan alone does not collect a sample for examining the cells."],
    markNotes: [{accept:["a camera guides sampling of the visible patch"],notEnough:["endoscopy looks inside"]},{accept:["an ultrasound image provides structural information but no tissue specimen"],notEnough:["ultrasound is safe"]}],
    model: "With endoscopy the clinician can see the patch and take a small tissue sample from it. Ultrasound can image structures using sound waves, but the scan alone supplies no cells to examine.",
    explain: "Link each method to the evidence the clinician needs.", misconception: "Seeing a change on an image does not show what its cells look like under a microscope.", hintCue: "Which evidence needs a piece of tissue?" });
  S("a4-endoscopy", "4.1.2", "core", "recognise", "f174/a4#imaging", "C:M R:H A:M S:L",
    "Which investigation shows bone best?",
    [["An X-ray", ""],
     ["An endoscopy", "Endoscopy views the inside of the gut."],
     ["A blood glucose test", "This measures glucose, not structure."],
     ["A growth chart", "Growth charts track size over time."]],
    "Dense bone absorbs X-rays, so it shows clearly.", "Which method passes through soft tissue?");
  S("a4-mri", "4.1.2", "apply", "produce", "f174/a4#imaging", "C:H R:H A:M S:M",
    "Why might MRI be chosen over CT to look at the liver of a young patient?",
    [["MRI images soft tissue in detail without ionising radiation", ""],
     ["MRI uses more X-rays to give sharper images", "MRI uses magnets and radio waves, not X-rays."],
     ["CT cannot image any organ", "CT gives detailed cross-sections."],
     ["MRI takes a biopsy at the same time", "Endoscopy or a needle takes a biopsy."]],
    "MRI avoids ionising radiation and shows soft tissue well.", "Which method avoids radiation?");
  X("a4-sort", "4.3.1", "apply", "complete", "f174/a4#imaging", "C:M R:H A:M S:M", {
    type: "sort", stem: "Sort each approach to the condition it mainly targets.", groups: ["Type 1 diabetes", "Malnutrition"],
    rows: [["Regular insulin replacement", 0], ["Energy- and protein-rich feeding", 1], ["Monitoring blood glucose before meals", 0], ["Supplements for missing vitamins and minerals", 1]],
    model: "Type 1 diabetes: insulin and monitoring. Malnutrition: nutrient-rich feeding and supplements.",
    explain: "Management targets the cause: missing insulin, or missing nutrients.",
    misconception: "Type 1 diabetes is not treated by diet alone because insulin is missing.",
    hintCue: "What is missing in each condition?" });
  X("a4-record-omission", "4.1.1", "apply", "transfer", "f174/a4#records", "C:M R:M A:M S:M", {
    catchup: "a4", type: "written", stem: "A food diary lists every meal but leaves out snacks eaten on the way home. Explain how this affects the daily energy estimate and what information would improve it.",
    markPoints: ["The missing snacks contributed energy, so summing the recorded meals underestimates intake.", "Record what each snack was and how much was eaten to estimate its energy contribution."],
    markNotes: [{accept:["Actual intake exceeds the recorded intake by the energy in the snacks."],notEnough:["The diary is inaccurate. Identify the missing intake."]},{accept:["Record the product and portion, or the energy shown on the packet and the fraction eaten."],notEnough:["Count the snacks. A count alone gives neither the foods nor their portion sizes."]}],
    model: "The snacks contributed energy to actual intake. The diary therefore underestimates the daily total. Record the type and portion of each snack so its energy can be included.",
    explain: "The omission changes the estimate. It does not change how much energy the person consumed.", misconception: "A low recorded total proves that actual intake was low.", hintCue: "Which energy is included in the person's intake but missing from the sum?" });
  X("a4-written", "4.2.2", "stretch", "transfer", "f174/a4#records", "C:H R:M A:H S:H", {
    type: "written", stem: "A patient's food diary suggests a good iron intake, but a blood test shows low iron. Explain two possible reasons for this.",
    markPoints: ["The diary may not record what was actually eaten.", "Iron may be poorly absorbed, for example because of coeliac disease.", "Iron may be lost, for example through bleeding.", "Sampling or measurement conditions may affect the blood result."],
    model: "The diary may be inaccurate, or iron may be poorly absorbed or lost, or the sample conditions may affect the result.",
    explain: "A record shows intake; a biomarker shows status. Absorption, loss and measurement link the two.",
    misconception: "Do not credit 'the test is wrong' without a reason.",
    hintCue: "What happens between eating iron and it appearing in blood?" });

  // ------------------------------------------------------------ further Area 1 and 4
  S("a1-lipid", "1.1", "core", "recognise", "f174/a1#macro", "C:M R:M A:M S:L",
    "Which molecule forms the main structure of cell membranes?",
    [["Phospholipid", ""],
     ["Triglyceride, the main fat stored for energy", "Triglycerides are mainly energy stores; they do not form the main structure of cell membranes."],
     ["Glycogen", "Glycogen is a carbohydrate store in liver and muscle."],
     ["Collagen", "Collagen is a structural protein in skin and tendons."]],
    "Phospholipids form the bilayer of cell membranes.", "Which lipid has a phosphate group?");
  X("glucose-sketch", "1.1", "apply", "produce", "f174/1.1#glucose", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "Draw the alpha-glucose ring on paper. Label its ring oxygen, external carbon group and hydroxyl groups. Describe one feature you checked.",
    markPoints: ["Five carbons and one oxygen form the ring.", "The external CH₂OH and four ring OH groups occupy the correct positions."],
    markNotes: [{"accept": ["O occupies one ring corner"], "notEnough": ["oxygen anywhere"]}, {"accept": ["OH directions are equivalent when the drawing is rotated"], "notEnough": ["four OH labels without bonds"]}],
    model: "With O at the upper right, CH₂OH points up from the carbon to its left. From the carbon to its right, clockwise, the OH groups point down, down, up and down. An equivalent rotated drawing is valid.", explain: "Five carbons and one oxygen form the ring. The external CH₂OH and four ring OH groups occupy the correct positions.",
    misconception: "Counting six carbons in the ring leaves an extra carbon when you add CH₂OH.", hintCue: "Start with the ring framework." });
  X("amino-sketch", "1.1", "apply", "produce", "f174/1.1#amino", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "Draw a general amino acid on paper using R for the side chain. Describe the groups attached through nitrogen and carbon.",
    markPoints: ["The central carbon has four bonds, to H, R, the amino group and the carboxyl group.", "The amino group attaches through N and the carboxyl group through C."],
    markNotes: [{"accept": ["H₂N–CH(R)–COOH"], "notEnough": ["a list of four groups without their bonds"]}, {"accept": ["NH₃⁺ and COO⁻ correctly attached in the charged form"], "notEnough": ["COOH attached through oxygen"]}],
    model: "One condensed drawing is H₂N–CH(R)–COOH. Check each bond around the central carbon. Equivalent orientations and correctly charged forms are valid.", explain: "The central carbon has four bonds, to H, R, the amino group and the carboxyl group. The amino group attaches through N and the carboxyl group through C.",
    misconception: "Attaching COOH through an oxygen changes the connectivity.", hintCue: "Trace each bond away from the central carbon." });
  X("starch-elements", "1.1", "apply", "produce", "f174/1.1#glucose", "C:M R:L A:L S:M", {
    catchup: "1.1", type: "written", stem: "Describe the elemental composition of starch. Explain why finding the same elements in an unknown substance would be insufficient to identify it as starch.",
    markPoints: ["Carbon, hydrogen and oxygen are present.", "Element names alone do not show whether glucose units are joined into long chains."],
    markNotes: [
      {accept: ["C, H and O in any order"], notEnough: ["glucose, which is a molecule"]},
      {accept: ["glucose also contains these elements but is a single sugar", "other molecules can contain the same elements arranged differently"], notEnough: ["the test is unreliable"]}
    ],
    model: "Starch contains carbon, hydrogen and oxygen. A glucose molecule also contains all three. The list of elements cannot show whether many glucose units are joined into a starch chain.",
    explain: "Distinguish what atoms are present from how they are joined.",
    misconception: "Glucose is a building unit of starch. It is not a chemical element.",
    hintCue: "Compare one glucose molecule with a chain of glucose units." });
  X("glucose-formula", "1.1", "core", "produce", "f174/1.1#glucose", "C:L R:L A:L S:L", {
    catchup: "1.1", type: "short", stem: "In the six-membered ring form of glucose, how many carbon atoms lie outside the ring?", accepted: ["1", "one", "1 carbon", "one carbon", "1 carbon atom", "one carbon atom"],
    model: "1", explain: "Five carbons and one oxygen form the six-membered ring. The carbon in CH₂OH lies outside it.",
    misconception: "The ring oxygen occupies a corner but does not count as a carbon.", hintCue: "Count carbon atoms separately from ring corners." });
  X("amino-side", "1.1", "apply", "produce", "f174/1.1#amino", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "A drawing shows H₂N–CH₂–COOH. Explain how it fits the general amino acid structure even though no letter R appears.",
    markPoints: ["The side chain in this molecule is hydrogen.", "Its central carbon still has an amino group, a carboxyl group and two hydrogen atoms."],
    markNotes: [{"accept": ["R is H in glycine"], "notEnough": ["glycine has no side chain at all"]}, {"accept": ["both H atoms are on the central carbon"], "notEnough": ["two hydrogens somewhere in the molecule"]}],
    model: "This is glycine. Replacing R with H gives a second hydrogen on the central carbon while retaining the amino and carboxyl groups.", explain: "The side chain in this molecule is hydrogen. Its central carbon still has an amino group, a carboxyl group and two hydrogen atoms.",
    misconception: "R represents the variable group, so a particular amino acid need not contain the written letter R.", hintCue: "Account for both hydrogens on the middle carbon." });
  X("protein-rebuild", "1.1", "apply", "produce", "f174/1.1#amino", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "Explain how protein in lentils supplies material for making human collagen.",
    markPoints: ["Digestion breaks dietary protein into amino acids.", "Cells can join absorbed amino acids in the sequence needed for collagen."],
    markNotes: [{"accept": ["protein is hydrolysed to amino acids"], "notEnough": ["protein gets smaller"]}, {"accept": ["cells assemble amino acids into collagen"], "notEnough": ["lentil protein becomes collagen intact"]}],
    model: "Amino acids released by digestion are absorbed. Human cells use them as building blocks for collagen.", explain: "Digestion breaks dietary protein into amino acids. Cells can join absorbed amino acids in the sequence needed for collagen.",
    misconception: "Eating a protein does not move that intact protein into a tendon.", hintCue: "Which units can cells reuse?" });
  X("starch-unit", "1.1", "core", "produce", "f174/1.1#glucose", "C:L R:L A:L S:L", {
    catchup: "1.1", type: "short", stem: "Name the sugar released when starch in rice is fully digested.", accepted: ["glucose", "d-glucose"],
    model: "glucose", explain: "Starch consists of linked glucose units. Cells can use absorbed glucose in respiration.",
    misconception: "Maltose can form during digestion and still needs breaking down.", hintCue: "Distinguish the chain from its individual units." });
  X("essential-amino", "1.1", "apply", "produce", "f174/1.1#amino", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "Two amino acids are both needed for growth. Explain why only one might be essential in the diet.",
    markPoints: ["Cells can make enough of a non-essential amino acid.", "An essential amino acid must be supplied in the diet because the body cannot make enough."],
    markNotes: [{"accept": ["the body synthesises sufficient quantities of one"], "notEnough": ["one is unnecessary"]}, {"accept": ["the other must be obtained from food"], "notEnough": ["one comes from plants"]}],
    model: "Both can be needed for protein synthesis. Essential describes the need for a dietary supply.", explain: "Cells can make enough of a non-essential amino acid. An essential amino acid must be supplied in the diet because the body cannot make enough.",
    misconception: "Non-essential does not mean that proteins can always be made without that amino acid.", hintCue: "Consider where each amino acid comes from." });
  X("equal-mass-energy", "3.1.1", "apply", "produce", "f174/1.1#amounts", "C:M R:L A:L S:M", {
    catchup: "1.1", type: "written", stem: "Three portions each contain 5 g of a different nutrient: fat, protein or carbohydrate. Compare the energy supplied by the portions and explain your comparison.",
    markPoints: ["The fat supplies the most energy. The protein and carbohydrate supply about the same amount.", "The masses are equal, but fat supplies about 37 kJ per gram compared with about 17 kJ per gram for both protein and carbohydrate."],
    markNotes: [{accept:["about 185 kJ from fat and about 85 kJ from each of the others"],notEnough:["fat has more calories"]},{accept:["each gram of fat supplies just over twice the energy of a gram of either of the others"],notEnough:["they all weigh 5 g"]}],
    model: "Fat supplies about 185 kJ. Protein and carbohydrate each supply about 85 kJ. All three masses are equal, so the difference comes from the energy per gram: about 37 kJ for fat and 17 kJ for the other two.",
    explain: "A comparison using relative amounts is enough. Numerical working is another way to show the same relationship.",
    misconception: "Protein can supply energy as well as providing amino acids for growth and repair.", hintCue: "Which two nutrients have similar energy values per gram?" });
  X("meal-energy-protein", "1.1", "apply", "produce", "f174/1.1#amounts", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written",
    stem: "A meal is changed by removing some beans and adding enough oil to keep its energy content the same. Explain how the change affects the supply of building materials for growth.",
    markPoints: ["Removing beans reduces the protein available for digestion to amino acids.", "The added oil replaces energy but does not replace those amino acids for making new body proteins."],
    markNotes: [
      {accept: ["less dietary protein supplies fewer amino acids"], notEnough: ["beans are healthy"]},
      {accept: ["the body needs amino acids for growth even if energy intake stays the same"], notEnough: ["the person will definitely stop growing"]}
    ],
    model: "The meal supplies less protein from beans, so digestion releases fewer amino acids. Oil supplies energy as fat. It cannot replace those amino acids for building new proteins.",
    explain: "The question concerns the change to one meal. The rest of the diet also contributes to growth.",
    misconception: "Equal energy content does not guarantee an equal supply of amino acids.",
    hintCue: "Which products of digestion do cells use to build proteins?" });
  X("triglyceride-food", "1.1", "apply", "produce", "f174/1.1#lipids", "C:M R:L A:L S:L", {
    catchup: "1.1", type: "written",
    stem: "Describe a triglyceride molecule and give one example of a food rich in triglycerides.",
    markPoints: ["One glycerol molecule is joined to three fatty acids.", "A suitable lipid-rich food is identified."],
    markNotes: [
      {accept: ["a glycerol backbone bonded to three fatty acid chains"], notEnough: ["three glycerol molecules and one fatty acid"]},
      {accept: ["a food such as olive oil, butter, nuts or seeds"], notEnough: ["a food described only as high in energy"]}
    ],
    model: "A triglyceride has three fatty acids attached to one glycerol. Sunflower oil is one food rich in triglycerides.",
    explain: "Count the fatty acids attached to a single glycerol. Other lipid-rich foods are valid.",
    misconception: "Glucose units build starch. A triglyceride contains glycerol and fatty acids.",
    hintCue: "Recall the backbone and what attaches to it." });
  X("source-pair", "1.1", "apply", "produce", "f174/1.1#glucose", "C:M R:L A:M S:M", {
    catchup: "1.1", type: "written", stem: "Describe a food source and a building unit for each nutrient: starch and protein.",
    markPoints: ["A valid starchy source is paired with glucose.", "A valid protein source is paired with amino acids."],
    markNotes: [{"accept": ["rice or bread, with glucose as the starch unit"], "notEnough": ["potato with no building unit"]}, {"accept": ["lentils or fish, with amino acids as the protein units"], "notEnough": ["eggs with no building unit"]}],
    model: "Potatoes contain starch built from glucose. Eggs contain proteins built from amino acids. Other correctly paired examples are valid.", explain: "A valid starchy source is paired with glucose. A valid protein source is paired with amino acids.",
    misconception: "Many foods contain more than one nutrient. Identify the nutrient you mean in each example.", hintCue: "Pair each food with its nutrient before naming the unit." });
  X("amino-evidence", "1.1", "core", "produce", "f174/1.1#amino", "C:L R:L A:L S:L", {
    catchup: "1.1", type: "short", stem: "Name the element in an amino group that distinguishes an amino acid from glucose.", accepted: ["nitrogen", "N"],
    model: "nitrogen", explain: "NH₂ contains nitrogen. Glucose contains only carbon, hydrogen and oxygen.",
    misconception: "Oxygen is present in both structures.", hintCue: "Compare the elements in each structure." });

  // F174 §4.2.1: selected WHO reference values and new fictional visits.
  const growthVisits = {src: "/human-biology/f174-growth-three-visits.svg", width: 300, height: 246,
    alt: "Girls’ weight-for-age chart. At 6, 9 and 12 months the child weighs 8, 8.5 and 8.5 kg. Reference weights at these ages are 6.4, 7.3 and 7.9 kg for the 15th percentile, 7.3, 8.2 and 8.9 kg for the 50th, and 8.3, 9.3 and 10.2 kg for the 85th."};
  X("growth-read", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "number", figure: {...growthVisits, alt: "Weight in kilograms is marked at whole numbers. At six months the first dot is on the 8 kg line. The dots at nine and twelve months are halfway between the 8 and 9 kg lines."}, stem: "Use the chart to read the child’s weight at the middle visit. Give your answer in kilograms.",
    correct: 8.5, tolerance: 0, answerUnit: "kg", model: "8.5 kg",
    explain: "At nine months the black dot is halfway between 8 and 9 kg, so the weight is 8.5 kg.", misconception: "The reference lines describe the distribution. The dots mark this child’s measurements.", hintCue: "Find the visit on the age axis before reading the weight axis." });
  X("growth-change", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "number", figure: growthVisits, stem: "Use the chart to calculate the child’s weight gain from six to twelve months, in grams.",
    correct: 500, tolerance: 0, answerUnit: "g", model: "500 g",
    explain: "The weight increased from 8 to 8.5 kg. The difference of 0.5 kg is 500 g.", misconception: "The final weight is not the weight gained.", hintCue: "Find the difference in kilograms first." });
  X("growth-expected", "4.2.1", "apply", "produce", "f174/4.2.1#axes", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "number", stem: "At a given age, about how many of 200 children from the reference population would you expect to weigh at or below the 15th percentile?",
    correct: 30, tolerance: 0, answerUnit: "children", model: "30 children",
    explain: "15% of 200 = 0.15 × 200 = 30 children.", misconception: "A percentile describes a proportion, not a fixed number of children in every group.", hintCue: "What proportion of the reference group lies at or below this point?" });
  X("growth-shift", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", figure: growthVisits, stem: "Between the last two visits the child’s weight was unchanged. Use the curves to explain why her position relative to the median changed.",
    markPoints: ["At nine months the child is above the median curve; at twelve months she is below it.", "The median weight rises with age over this interval while the child’s weight stays at 8.5 kg."],
    markNotes: [{accept: ["first above, then below the 50th percentile"], notEnough: ["her weight fell"]}, {accept: ["the reference median increased"], notEnough: ["the axes changed"]}],
    model: "At nine months the median is below 8.5 kg. By twelve months it is above 8.5 kg. The reference changed with age while the child’s measured weight stayed the same.", explain: "At nine months the child is above the median curve; at twelve months she is below it.", misconception: "Falling relative to a centile curve need not mean losing weight.",
    hintCue: "Compare each dot with the solid 50th percentile curve." });
  X("growth-choice", "4.2.1", "apply", "produce", "f174/4.2.1#axes", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", stem: "A record gives a girl’s length in centimetres at nine months. Justify a suitable reference chart and explain why weight-for-age is unsuitable.",
    markPoints: ["The record gives length while the weight chart requires a mass in kilograms.", "Use a length-for-age chart appropriate for her age and sex."],
    markNotes: [{accept: ["length is not mass"], notEnough: ["the number is too big"]}, {accept: ["girls’ length-for-age reference"], notEnough: ["any girls’ chart"]}],
    model: "Plot the length on a girls’ length-for-age chart for this age. Centimetres measure a different quantity from the kilograms on a weight chart.", explain: "The record gives length while the weight chart requires a mass in kilograms.", misconception: "A chart for the right age and sex can still have the wrong measurement axis.",
    hintCue: "Which quantity would go on the vertical axis?" });
  X("growth-cause", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", stem: "A child’s weight crosses a centile curve downwards. Explain why the chart alone cannot establish the cause. Describe one further piece of evidence that would help assess whether low energy intake contributed.",
    markPoints: ["The chart records growth relative to a reference and does not measure dietary intake.", "A feeding history covering the same period gives evidence about intake, such as smaller portions or fewer feeds."],
    markNotes: [{accept: ["weight pattern rather than intake"], notEnough: ["the dot is lower"]}, {accept: ["a food record showing what the child actually consumed", "a caregiver reports that the child took less milk during an illness"], notEnough: ["another weight without information about intake", "an illness without evidence of a change in feeding"]}],
    model: "The chart shows how weight changed relative to the reference. It does not record what the child ate. A feeding history could help assess whether her intake changed during that period.", explain: "The chart records growth relative to a reference and does not measure dietary intake.", misconception: "Repeat weighing can help confirm the growth pattern. It cannot show how much the child ate.",
    hintCue: "What information about food intake was actually measured?" });
  X("growth-age-error", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", stem: "A weight measured at nine months was plotted at twelve months. The reference curves rise between those ages. Explain how this could affect the apparent centile.",
    markPoints: ["The weight was compared with the reference for older children.", "The same weight can lie on a lower centile at the older age. Correct the age before interpreting the point."],
    markNotes: [{accept: ["compared with older children"], notEnough: ["the scale is broken"]}, {accept: ["the plotted position may be lower relative to the reference"], notEnough: ["the child lost weight"]}],
    model: "The point is too far right, so the weight is compared with the reference for older children. It appears on a lower centile than it would at nine months. Correcting the age moves the point left without changing the measured weight.", explain: "The weight was compared with the reference for older children.", misconception: "A plotting error can change the comparison without changing the child’s actual mass.",
    hintCue: "Which coordinate is wrong?" });
  X("growth-same-end", "4.2.1", "apply", "produce", "f174/4.2.1#worked", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", stem: "Two girls weigh 8.5 kg at twelve months. One has gained 1.2 kg since six months and the other has gained 0.5 kg. Interpret the shared final weight in light of the different gains.",
    markPoints: ["They are at the same weight-for-age position on the same reference at twelve months.", "Their earlier weights and gains differ, so the final point cannot describe each growth trajectory."],
    markNotes: [{accept: ["same age and weight gives the same plotted point"], notEnough: ["they grew equally fast"]}, {accept: ["different changes over time"], notEnough: ["same point means identical histories"]}],
    model: "The girls can share a final centile while having reached it along different paths. Use serial measurements to compare their growth.", explain: "They are at the same weight-for-age position on the same reference at twelve months.", misconception: "Equal current weights do not imply equal growth rates.",
    hintCue: "Which part of the record is missing from the final dot?" });
  X("growth-single", "4.2.1", "apply", "produce", "f174/4.2.1#axes", "C:M R:M A:M S:M", {
    catchup: "4.2.1", type: "written", stem: "A child’s only recorded weight lies near the 50th percentile. Explain one valid conclusion and one claim that would need more evidence.",
    markPoints: ["The weight is near the median of the relevant age and sex reference group.", "One point cannot establish steady growth, nutritional adequacy or a cause. A supported example is sufficient."],
    markNotes: [{accept: ["about half the reference group weighs less"], notEnough: ["the child is average in every respect"]}, {accept: ["cannot infer the earlier growth pattern"], notEnough: ["the child must have a balanced diet"]}],
    model: "The child weighs about as much as the reference median at that age. Earlier weights would be needed to say whether growth has been steady.", explain: "The weight is near the median of the relevant age and sex reference group.", misconception: "A median weight cannot establish that all nutritional needs are met.",
    hintCue: "What requires more than one visit?" });

  S("a4-percentile", "4.2.1", "core", "recognise", "f174/a4#monitoring", "C:M R:M A:M S:L",
    "A girl's height is on the 75th percentile. What does this mean?",
    [["She is taller than about 75% of girls of her age", ""],
     ["She is 75% of her adult height", "Percentiles compare with other children, not adult height."],
     ["She is shorter than about 75% of girls of her age", "The 75th percentile is above most girls."],
     ["Her height is 75 cm", "A percentile is a position, not a measurement."]],
    "A percentile shows position compared with children of the same age and sex.", "Compared with whom?");
  S("a4-obesity", "4.3.1", "apply", "produce", "f174/a4#imaging", "C:M R:H A:H S:M",
    "Which approach mainly targets the cause of fatty liver linked to obesity?",
    [["Reducing energy intake and increasing activity", ""],
     ["Regular insulin injections for everyone with the condition", "Insulin replaces a missing hormone; it is not the main approach here."],
     ["A low-phenylalanine diet", "That is for PKU."],
     ["Iron supplements", "Iron treats iron deficiency, not fatty liver."]],
    "Losing excess fat by changing energy balance can reduce fat in the liver.", "What caused the excess fat?");

  // ---- NEA gap fix (21 Dec): deamination and transamination (specification 3.2.1)
  X("amino-transfer-term", "3.2.1", "core", "produce", "f174/3.2.1.aminogroups#two", "C:L R:M A:L S:L", {
    type: "short",
    stem: "A liver cell transfers an amino group from one molecule to another to make a different amino acid. Name this process.",
    accepted: ["transamination"],
    model: "Transamination.",
    explain: "The nitrogen is reused in another amino acid.",
    misconception: "Deamination removes an amino group and can release ammonia.",
    hintCue: "Think about the destination of the amino group."
  });
  X("amino-toxic-product", "3.2.3", "core", "produce", "f174/3.2.1.aminogroups#two", "C:L R:M A:L S:L", {
    type: "short",
    stem: "Which toxic nitrogen-containing substance is released by deamination and converted to urea in the liver?",
    accepted: ["ammonia", "NH3", "NH₃"],
    model: "Ammonia.",
    explain: "Conversion to urea allows waste nitrogen to be transported for excretion in a less toxic form.",
    misconception: "Urea is the product of the next stage.",
    hintCue: "Which substance must the liver convert?"
  });
  X("amino-label", "3.2.1", "apply", "transfer", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A harmless label follows the nitrogen of one amino group. Later, the label is in a different amino acid. Explain how transamination accounts for the observation.",
    markPoints: ["The original amino group was transferred to another molecule.", "Its nitrogen became part of the newly formed amino acid."],
    markNotes: [{"accept": ["The original amino acid donated its amino group."], "notEnough": ["The original molecule moved to another cell."]}, {"accept": ["The label follows the nitrogen into the product."], "notEnough": ["The nitrogen was excreted in urea."]}],
    model: "The original amino acid donated its labelled amino group to another molecule. That molecule became a different amino acid containing the label.",
    explain: "Track the group that carries the label.",
    misconception: "The nitrogen was excreted in urea.",
    hintCue: "Which part of the original amino acid contained the label?"
  });
  X("amino-carbon", "3.2.1", "apply", "transfer", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A learner says the whole of a surplus amino acid must leave the body in urine. Explain one possible use of its carbon part after deamination.",
    markPoints: ["Deamination removes the nitrogen-containing amino group, leaving a carbon skeleton.", "The carbon skeleton can be used in respiration or converted to another substance such as fat."],
    markNotes: [{"accept": ["The carbon part remains after the amino group is removed."], "notEnough": ["All of the amino acid becomes urea."]}, {"accept": ["It can provide a substrate for respiration."], "notEnough": ["It is useful. Identify a use."]}],
    model: "Removal of the amino group leaves a carbon skeleton. The liver can use that skeleton in respiration while nitrogen is disposed of as urea.",
    explain: "The nitrogen and carbon parts can follow different routes.",
    misconception: "It is useful. Identify a use.",
    hintCue: "Which part remains after removal of the amino group?"
  });
  X("amino-roles", "3.2.3", "apply", "transfer", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A learner says that finding urea in urine shows the kidneys made it. Explain how urea reaches the urine.",
    markPoints: ["The liver produces urea from ammonia and releases it into the blood.", "The kidneys remove urea from the blood for excretion in urine."],
    markNotes: [{"accept": ["Blood carries urea away from the liver."], "notEnough": ["The kidneys make urea from protein."]}, {"accept": ["Urea is filtered from blood in the kidneys."], "notEnough": ["The urine carries it to the kidneys."]}],
    model: "The liver makes urea from ammonia. Blood carries urea to the kidneys, where it is filtered and can leave in urine.",
    explain: "Distinguish production, transport and excretion.",
    misconception: "The urine carries it to the kidneys.",
    hintCue: "Which organ first converts ammonia?"
  });
  X("amino-essential", "3.2.1", "apply", "transfer", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A person eats very little of one essential amino acid. Explain why transamination alone cannot make up the shortfall.",
    markPoints: ["Transamination can produce some amino acids by transferring amino groups.", "The body cannot make enough of an essential amino acid, so it must be supplied by the diet."],
    markNotes: [{"accept": ["Nitrogen can be reused to form certain amino acids."], "notEnough": ["Transamination produces all amino acids."]}, {"accept": ["The missing essential amino acid must come from food."], "notEnough": ["More nitrogen alone solves the shortage."]}],
    model: "Transamination lets the body make some amino acids. It cannot supply enough of an essential amino acid, so the diet must provide it.",
    explain: "An amino group is only part of an amino acid.",
    misconception: "More nitrogen alone solves the shortage.",
    hintCue: "What does essential mean in nutrition?"
  });
  X("amino-detox", "3.2.3", "apply", "transfer", "f174/3.2.1.aminogroups#two", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Ammonia is still being formed, but liver cells convert less of it to urea. Explain one likely change in the blood and why it matters.",
    markPoints: ["Ammonia can accumulate when less is converted to urea.", "Accumulation is harmful because ammonia is toxic."],
    markNotes: [{"accept": ["Ammonia concentration may rise."], "notEnough": ["All liver functions have stopped."]}, {"accept": ["Less nitrogen is converted into its less toxic transport form."], "notEnough": ["The kidneys are damaged. The change described is in the liver."]}],
    model: "Ammonia may build up in the blood because it is being produced faster than the liver converts it to urea. This is harmful because ammonia is toxic.",
    explain: "Compare production with removal before predicting the change.",
    misconception: "The kidneys are damaged. The change described is in the liver.",
    hintCue: "What normally prevents ammonia from accumulating?"
  });
  S("a3-transamination", "3.2.1", "apply", "produce", "f174/3.2.1.aminogroups#two", "C:H R:M A:H S:M",
    "Which statement correctly separates transamination from deamination in the liver?",
    [["Transamination moves an amino group to another molecule; deamination removes it, leading to urea", ""],
     ["Transamination makes urea; deamination makes glucose", "Transamination does not make urea."],
     ["Both processes release the amino group as free protein", "Neither process makes protein from the amino group."],
     ["Transamination removes the amino group from fats", "Both processes act on amino acids, not fats."]],
    "Transamination passes an amino group to a keto acid, making a different amino acid. Deamination removes it, and it is converted to urea for excretion.", "Is the amino group moved on or removed?");

  for (const question of K.questions) {
    if (question.source?.startsWith("f174/3.2.1.aminogroups#")) question.catchup = "3.2.1.aminogroups";
  }

  // ---- Specification coverage questions, added 22 Dec
  X("liver-iron", "3.2.2", "core", "produce", "f174/3.2.2.liverjobs#fats", "C:L R:L A:L S:L", {
    type:"short",stem:"Which mineral stored in the liver can later be used to make haemoglobin?",
    accepted:["iron","Fe"],model:"Iron",
    explain:"Iron is part of the haem group in haemoglobin.",misconception:"Glycogen is a carbohydrate store.",hintCue:"Which element helps haemoglobin carry oxygen?" });
  X("liver-between-meals", "3.2.2", "apply", "transfer", "f174/3.2.2.liverjobs#fats", "C:M R:M A:M S:M", {
    type:"written",stem:"Between meals, glucose absorption from the intestine falls. Explain how the liver can use a stored carbohydrate to help maintain blood glucose.",
    markPoints:["Liver cells break down glycogen.", "They release glucose into the blood, helping supply other tissues."],
    markNotes:[{accept:["glycogen is converted to glucose"],notEnough:["the liver breaks down glucagon"]},{accept:["glucose enters the circulation"],notEnough:["the liver releases glycogen"]}],
    model:"Liver cells break down glycogen and release glucose into the blood. Other tissues can then take up glucose even when little is entering from the intestine.",
    explain:"Glycogen is the store. Glucose is the substance released.",misconception:"Glucagon is a hormone, not a carbohydrate store.",hintCue:"In what form does carbohydrate travel in blood?" });
  X("liver-fat-synthesis", "3.2.1", "apply", "transfer", "f174/3.2.2.liverjobs#fats", "C:M R:M A:M S:M", {
    type:"written",stem:"A meal supplies more carbohydrate than is needed immediately. Describe how some of its carbon can end up in stored fat.",
    markPoints:["The liver can use excess carbohydrate to make fatty acids.", "Fatty acids can be incorporated into fat for storage."],
    markNotes:[{accept:["excess glucose can be converted to fatty acids"],notEnough:["carbohydrate is absorbed"]},{accept:["the fatty acids form triglycerides that can be stored"],notEnough:["all the glucose must become fat"]}],
    model:"Liver cells can use excess glucose to make fatty acids. Those fatty acids can be incorporated into triglycerides and stored.",
    explain:"The carbon atoms can become part of a different type of molecule.",misconception:"Storage as glycogen is one possible fate of excess carbohydrate.",hintCue:"Which components of stored fat can the liver make?" });
  X("liver-nitrogen-route", "3.2.3", "core", "complete", "f174/3.2.2.liverjobs#detox", "C:M R:M A:M S:L", {
    type:"order",stem:"Order these events in the removal of nitrogen from excess amino acids.",
    items:["Amino groups are removed from excess amino acids","The liver converts the resulting ammonia into urea","Blood carries the urea to the kidneys","Urea leaves the body in urine"],
    model:"Removal of amino groups → urea formation in the liver → transport in blood → excretion in urine.",
    explain:"The liver makes the less toxic nitrogenous waste. The kidneys excrete it.",misconception:"Making urea and removing it from the body are different processes.",hintCue:"Where is urea formed before the blood carries it away?" });
  X("liver-bile-surface", "3.2.3", "apply", "transfer", "f174/3.2.2.liverjobs#detox", "C:M R:M A:M S:M", {
    type:"written",stem:"Less bile reaches the small intestine, but lipase is still present. Explain why fat digestion could be slower.",
    markPoints:["Less emulsification leaves larger fat droplets.", "These provide less surface area for lipase to act on for the same amount of fat."],
    markNotes:[{accept:["fewer small droplets form"],notEnough:["there is less fat"]},{accept:["there is less contact between lipase and fat"],notEnough:["bile is the enzyme"]}],
    model:"With less bile, fewer large droplets are dispersed into small ones. The same amount of fat then has less exposed surface for lipase, so digestion can be slower.",
    explain:"Bile salts help expose fat to lipase. Lipase catalyses digestion.",misconception:"Emulsification changes droplet size without breaking down the fat molecules.",hintCue:"Which part of a droplet is accessible to lipase?" });
  X("liver-alcohol-rate", "3.2.3", "apply", "transfer", "f174/3.2.2.liverjobs#detox", "C:M R:M A:M S:M", {
    type:"written",stem:"Alcohol is entering the bloodstream faster than the body removes it. Explain why the amount in the body can rise while liver enzymes are breaking it down.",
    markPoints:["The liver is metabolising some alcohol during this time.", "More enters than is removed over the same interval, so the total rises."],
    markNotes:[{accept:["breakdown and absorption can occur at the same time"],notEnough:["the liver stops working"]},{accept:["net gain because the input rate exceeds removal"],notEnough:["all alcohol stays in the body"]}],
    model:"Liver enzymes are metabolising alcohol, but they remove less than is entering over the same time. The difference adds to the amount already in the body.",
    explain:"The direction of change depends on both rates.",misconception:"A rising amount does not show that metabolism has stopped.",hintCue:"Compare what enters with what leaves over the same minute." });
  X("liver-storage-evidence", "3.2.2", "apply", "transfer", "f174/3.2.2.liverjobs#fats", "C:M R:M A:M S:M", {
    type:"number",stem:"A teaching model starts with 80 g of liver glycogen. Its store rises to 96 g after a meal. Calculate the percentage increase relative to the starting store.",
    correct:20,tolerance:0,answerUnit:"%",model:"20%",explain:"The store gained 16 g. Relative to its starting value, 16 ÷ 80 × 100% = 20%.",
    misconception:"16 g is the mass gained, not the percentage increase.",hintCue:"Which value was the starting store?" });
  S("a3-cholesterol-liver", "3.2.1", "core", "produce", "f174/3.2.2.liverjobs#fats", "C:M R:M A:M S:M",
    "Which statement about cholesterol is correct?",
    [["The liver makes it, and cells need some", ""], ["It is only harmful and has no use", "Cholesterol is needed for cell membranes."], ["It is a vitamin stored in bones", "Cholesterol is a lipid, not a vitamin."], ["It is made only in the kidneys", "Several tissues make cholesterol, so it is not made only in the kidneys."]],
    "Cholesterol is needed for membranes and some hormones, but too much in the blood raises the risk of heart disease.", "Where is cholesterol made?");
  S("a3-liver-store", "3.2.2", "core", "produce", "f174/3.2.2.liverjobs#fats", "C:M R:M A:M S:M",
    "Why can taking too much vitamin A over time be harmful?",
    [["It is stored in the liver and builds up", ""], ["It is excreted in urine each day", "Vitamin A is fat-soluble and is not quickly removed from the body in urine."], ["It is turned straight into glucose", "Vitamin A is not converted to glucose."], ["It cannot be absorbed from food", "Vitamin A is absorbed from food."]],
    "Fat-soluble vitamins are stored in the liver, so an excess can build up.", "Is vitamin A stored or excreted?");
  S("a3-detox-drugs", "3.2.3", "core", "produce", "f174/3.2.2.liverjobs#detox", "C:M R:M A:M S:M",
    "How does the liver deal with many drugs?",
    [["It changes their chemical structure", ""], ["It stores them as glycogen", "Glycogen is a store of glucose."], ["It turns them into bile salts", "Drugs are not made into bile salts."], ["It passes them to the lungs", "The lungs exchange gases; passing drugs to them is not the liver’s main way of dealing with them."]],
    "Liver enzymes metabolise many drugs. This can aid excretion, but some products are still active or harmful.", "What does detoxification mean?");
  X("salt-ion", "3.3.3", "core", "produce", "f174/3.3.3.saltwater", "C:L R:M A:L S:L", {
    catchup: "3.3.3.saltwater",
    type: "short",
    stem: "Which positively charged ion in table salt is needed for nerve impulses?",
    accepted: ["sodium", "sodium ion", "sodium ions", "Na+", "Na⁺"],
    model: "Sodium (Na⁺).",
    explain: "Sodium chloride contains sodium ions and chloride ions. Sodium ions help carry electrical signals in nerves.",
    misconception: "Chloride is the negatively charged ion.",
    hintCue: "Which part of the compound name identifies the positive ion?"
  });
  X("salt-portions", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "number",
    stem: "A soup contains 0.8 g of salt per 100 g. An adult eats 250 g of it and gets another 3.4 g of salt from other food that day. Calculate their total salt intake. Give your answer in grams.",
    correct: 5.4,
    tolerance: 0.001,
    answerUnit: "g",
    model: "5.4 g",
    explain: "The soup supplies 2.5 × 0.8 = 2.0 g. Adding the other food gives 5.4 g.",
    misconception: "The label gives salt per 100 g, not per bowl.",
    hintCue: "How many 100 g portions make up this bowl?"
  });
  X("salt-daily-mean", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "number",
    stem: "A three-day food diary records 5.4 g, 7.2 g and 6.3 g of salt. By how many grams does the mean daily intake exceed an adult limit of 6 g per day?",
    correct: 0.3,
    tolerance: 0.001,
    answerUnit: "g/day",
    model: "0.3 g/day",
    explain: "The total is 18.9 g. The daily mean is 18.9 ÷ 3 = 6.3 g, which exceeds 6 g by 0.3 g per day.",
    misconception: "A total for three days cannot be compared directly with a one-day limit.",
    hintCue: "First put the diary and the limit on the same time basis."
  });
  X("salt-cell-size", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "The fluid around a cell becomes more concentrated as its salt concentration rises. Explain what happens to the cell’s volume.",
    markPoints: ["The surrounding fluid has a lower water potential than the cell contents.", "Water leaves the cell and its volume decreases."],
    markNotes: [{"accept": ["The water potential outside falls relative to that inside."], "notEnough": ["The fluid gets saltier. Explain how water potential changes."]}, {"accept": ["The cell loses water and shrinks."], "notEnough": ["Salt pulls the whole cell out of shape. Identify what moves."]}],
    model: "The water potential outside the cell falls. Water leaves the cell, so its volume decreases.",
    explain: "Link the change outside the cell to the direction of water movement.",
    misconception: "Salt pulls the whole cell out of shape. Identify what moves.",
    hintCue: "Which side now has the lower water potential?"
  });
  X("salt-retention", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "A person loses water and their blood water potential falls. Explain how a change in kidney water reabsorption helps restore it.",
    markPoints: ["The kidneys reabsorb more water into the blood.", "Retaining more water dilutes the blood and raises its water potential towards normal."],
    markNotes: [{"accept": ["Less water is lost in urine."], "notEnough": ["The kidneys absorb salt. Follow the water."]}, {"accept": ["Blood solutes become less concentrated."], "notEnough": ["The blood returns to normal. Give the direction of change."]}],
    model: "More water returns to the blood and less leaves in urine. This dilutes the blood and raises its water potential towards its usual value.",
    explain: "The response opposes the original fall in water potential.",
    misconception: "The blood returns to normal. Give the direction of change.",
    hintCue: "Where must the retained water go?"
  });
  X("salt-dilute", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "A healthy adult drinks water after resting. Later they pass a larger volume of more dilute urine. Explain how this response helps regulate blood water potential.",
    markPoints: ["The absorbed water initially dilutes the blood and raises its water potential.", "The kidneys reabsorb less water, removing some excess in urine."],
    markNotes: [{"accept": ["Water potential rises after absorption."], "notEnough": ["The blood contains more salt after drinking."]}, {"accept": ["More water leaves the body, bringing water potential back down."], "notEnough": ["The kidneys make water. They change how much is excreted."]}],
    model: "Drinking dilutes the blood, raising its water potential. Less water is reabsorbed, so excess water leaves in urine and blood water potential falls back towards normal.",
    explain: "Start with the change caused by drinking.",
    misconception: "The kidneys make water. They change how much is excreted.",
    hintCue: "What does the extra absorbed water do to blood solute concentration?"
  });
  X("salt-work", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "Two people eat similar meals. One spends a shift sweating heavily in a hot kitchen. The other works in a cool office. Explain why their water and salt losses may differ.",
    markPoints: ["The hot working conditions increase sweating.", "Sweat contains both water and dissolved salts, so greater sweating can increase losses of both."],
    markNotes: [{"accept": ["The kitchen worker sweats more to lose heat."], "notEnough": ["They ate different foods. The question says the meals were similar."]}, {"accept": ["More sweat carries away more water and sodium chloride."], "notEnough": ["Sweating removes only water."]}],
    model: "The kitchen worker sweats more to lose heat. Sweat carries both water and dissolved salts, so the worker may lose more of each despite similar meals.",
    explain: "Compare losses rather than assuming a particular intake is needed.",
    misconception: "Sweating removes only water.",
    hintCue: "Which route of loss differs between the workers?"
  });
  X("salt-limit", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "An adult’s diary shows 4.8 g of salt in one day. A student says they must add 1.2 g to meet a 6 g daily maximum. Explain the error.",
    markPoints: ["A maximum is an upper limit on intake.", "Being below it does not by itself show that the person needs more salt."],
    markNotes: [{"accept": ["6 g is a ceiling."], "notEnough": ["4.8 is less than 6. Explain the meaning of the limit."]}, {"accept": ["The diary alone does not establish a deficiency."], "notEnough": ["Everyone must reach 6 g each day."]}],
    model: "The 6 g value is an upper limit. Being 1.2 g below it does not establish a need to add salt.",
    explain: "A maximum and an individual requirement answer different questions.",
    misconception: "Everyone must reach 6 g each day.",
    hintCue: "What does the word maximum tell you?"
  });
  X("salt-pressure", "3.3.3", "apply", "transfer", "f174/3.3.3.saltwater", "C:M R:M A:M S:M", {
    catchup: "3.3.3.saltwater",
    type: "written",
    stem: "An adult often chooses foods high in salt. Explain how this pattern could increase the risk of stroke over time.",
    markPoints: ["A high salt intake can contribute to higher blood pressure.", "Persistently raised blood pressure increases the risk of stroke."],
    markNotes: [{"accept": ["Salt-related water retention can raise arterial pressure."], "notEnough": ["Salt is bad for the heart. Identify the intermediate change."]}, {"accept": ["Hypertension increases the chance of damage to blood vessels supplying the brain."], "notEnough": ["One salty meal proves a stroke will occur."]}],
    model: "A high salt intake over time can raise blood pressure. Persistent high blood pressure increases stroke risk.",
    explain: "Use a qualified causal link. Individual risk varies.",
    misconception: "One salty meal proves a stroke will occur.",
    hintCue: "Which long-term change in the circulation links the two?"
  });
  S("a3-salt-limit", "3.3.3", "core", "produce", "f174/3.3.3.saltwater#needs", "C:M R:M A:M S:M",
    "A person eats 9 g of salt a day. The limit is 6 g. By what percentage is their intake above the limit?",
    [["50%", ""], ["33%", "Divide the extra 3 g by the limit of 6 g, not by 9 g."], ["150%", "This gives the total intake relative to the limit; the question asks for the amount above it."], ["3%", "3 is the extra in grams, not a percentage."]],
    "The extra is 3 g. 3 ÷ 6 × 100% = 50%.", "Divide the extra by the limit.");
  S("a4-staff-info", "4.1.1", "core", "produce", "f174/4.3.1.management#people", "C:M R:M A:M S:M",
    "Which information would a dietitian collect with a food diary?",
    [["What a person eats and drinks each day", ""], ["The detailed structure of the person's liver", "A scan or biopsy shows liver structure."], ["The person's blood group", "Blood typing finds the blood group."], ["The pressure in the arteries", "A cuff measures blood pressure."]],
    "A food diary records dietary information over time.", "What is written in a food diary?");
  X("marker-glucose", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A clinic wants to know whether a person’s blood glucose is low during a brief episode of dizziness. Explain which glucose measurement answers that question.",
    markPoints: ["Measure blood glucose during the episode.", "HbA1c reflects a longer period and can miss a brief low."],
    markNotes: [{"accept": ["A contemporaneous blood glucose reading."], "notEnough": ["Measure glucose several days later."]}, {"accept": ["An average cannot establish the level during the episode."], "notEnough": ["HbA1c never changes."]}],
    model: "A blood glucose reading during the episode measures the level at the time of interest. HbA1c reflects recent months and cannot establish a brief low.",
    explain: "Match the time covered by the test to the time in the question.",
    misconception: "Dizziness by itself does not establish low glucose.",
    hintCue: "Is the clinic asking about a moment or a longer period?"
  });
  X("marker-lipids", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "After a change in diet, a second blood test gives a lower triglyceride result. Assess the claim that blood cholesterol must also have fallen.",
    markPoints: ["Triglycerides and cholesterol are different lipids.", "The direction of change in cholesterol is unknown because only the triglyceride results are given."],
    markNotes: [{"accept": ["The test reported only triglycerides."], "notEnough": ["Both are fats."]}, {"accept": ["Cholesterol could have stayed the same or risen while triglycerides fell.", "Compare cholesterol results from both occasions to find out."], "notEnough": ["Assume both change by the same amount."]}],
    model: "The result shows a change in triglycerides. It cannot establish the trend in cholesterol without cholesterol measurements from both occasions.",
    explain: "Use the name of the lipid measured to judge what the result can show.",
    misconception: "A lipid measurement does not stand for every lipid.",
    hintCue: "Which measurement is missing?"
  });
  X("marker-meal", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A first triglyceride sample was collected fasting. The second was collected two hours after a meal and gave a higher result. Assess whether this shows a lasting rise.",
    markPoints: ["A recent meal may affect triglycerides.", "Compare repeat measurements under similar conditions before concluding the rise persists."],
    markNotes: [{"accept": ["The samples were collected under different conditions."], "notEnough": ["Eating makes every blood test invalid."]}, {"accept": ["Use the same preparation requested by the laboratory for the comparison."], "notEnough": ["Two readings always prove a trend."]}],
    model: "The higher value may reflect the different sampling conditions. Comparable repeat measurements would provide stronger evidence of a lasting rise.",
    explain: "Separate a short-term influence from a sustained change.",
    misconception: "Some lipid tests can use non-fasting samples. Comparability matters here.",
    hintCue: "What differed apart from the date?"
  });
  X("marker-vitamin", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A laboratory flags a blood vitamin B12 result below its reference interval. Assess the claim that this proves the person eats too little B12.",
    markPoints: ["The result supports a low circulating B12 level.", "Reduced absorption is another possible explanation."],
    markNotes: [{"accept": ["The measured value is low relative to the laboratory interval."], "notEnough": ["The diet must lack all vitamins."]}, {"accept": ["Dietary and other evidence is needed to distinguish intake from absorption."], "notEnough": ["Low intake is impossible."]}],
    model: "The blood result supports a low B12 level. Both low intake and reduced absorption could contribute, so the test alone does not establish dietary intake.",
    explain: "Separate the measured substance from an explanation for its level.",
    misconception: "A blood concentration is not a food intake record.",
    hintCue: "How might a vitamin fail to reach the blood despite adequate intake?"
  });
  X("marker-electrolyte", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A laboratory gives a blood potassium reference interval of 3.5–5.0 mmol/L. Two samples from the same person give 3.2 and then 3.8 mmol/L. Interpret the change using this interval.",
    markPoints: ["The first value is below the laboratory interval.", "The second value is within the interval."],
    markNotes: [{"accept": ["3.2 is below 3.5 mmol/L."], "notEnough": ["Both results are low."]}, {"accept": ["The concentration increased into the stated interval."], "notEnough": ["This proves the cause has been corrected."]}],
    model: "Potassium increased from below the interval to within it. These two results describe a change in blood concentration but do not explain its cause.",
    explain: "Use the interval for the specified electrolyte and sample.",
    misconception: "An in-range value does not identify why a previous value was low.",
    hintCue: "Compare each value to both ends of the interval."
  });
  X("marker-hormone", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#samples", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A hormone varies over the day. Saliva was collected at 08:00 on Monday and 20:00 on Friday. Explain how to improve a comparison intended to show a change across the week.",
    markPoints: ["Collect samples at a comparable time on each day.", "Time of day could explain a difference between the original results."],
    markNotes: [{"accept": ["Use the same time and collection method on both days."], "notEnough": ["Collect a larger tube only on Friday."]}, {"accept": ["Matching time reduces variation due to the daily hormone pattern."], "notEnough": ["All hormones are constant throughout the day."]}],
    model: "Sample at the same time using the same method. A difference between morning and evening may reflect the daily hormone pattern rather than a change across the week.",
    explain: "Control a sampling condition known to influence the biomarker.",
    misconception: "Ease of collection does not remove time-of-day effects.",
    hintCue: "Which two time scales are mixed together?"
  });
  X("marker-urine", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#samples", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two urine samples contain different concentrations of the same dissolved substance. The person drank much more water before the second sample. Explain why the lower second concentration does not establish a fall in blood concentration.",
    markPoints: ["More dilute urine can give a lower concentration of the substance.", "The measurements are from urine and do not directly measure concentration in blood."],
    markNotes: [{"accept": ["More water per amount of solute can lower the urine concentration."], "notEnough": ["Water destroys the substance."]}, {"accept": ["A blood measurement is needed to test the claim about blood."], "notEnough": ["Urine is always unreliable."]}],
    model: "A more dilute urine sample can give a lower concentration. Neither sample directly measured blood, so this comparison cannot establish a fall in blood concentration.",
    explain: "Identify both the specimen and what can change its concentration.",
    misconception: "A concentration in one body fluid cannot simply be copied to another.",
    hintCue: "Which fluid was actually measured?"
  });
  X("marker-tissue", "4.2.2", "apply", "transfer", "f174/4.2.2.biomarkers#samples", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A team needs to see whether the villi in a person’s small intestine are shortened. Justify using a tissue sample for this question and describe one disadvantage.",
    markPoints: ["A biopsy preserves tissue structure for examination.", "One disadvantage is the risk or discomfort of obtaining tissue. Another is that the sample represents only a small part of the lining."],
    markNotes: [{"accept": ["The villi themselves can be examined under a microscope."], "notEnough": ["It measures blood vitamin levels."]}, {"accept": ["The procedure can cause discomfort or bleeding.", "A small biopsy may miss a change elsewhere in the lining."], "notEnough": ["It always damages the whole intestine."]}],
    model: "A sample of intestinal lining lets the team examine the villi directly. Taking the biopsy is invasive, so the benefit of seeing the tissue must justify the procedure.",
    explain: "Give one disadvantage. A well-explained sampling limitation is as valid as a risk to the patient.",
    misconception: "A low nutrient level alone does not show villus shape.",
    hintCue: "What feature must the sample preserve?"
  });
  S("a4-hba1c", "4.2.2", "core", "produce", "f174/4.2.2.biomarkers#markers", "C:M R:M A:M S:M",
    "What does an HbA1c result show?",
    [["Average blood glucose over recent months", ""], ["Blood glucose at that moment only", "A single glucose reading shows that."], ["The amount of insulin in the blood that day", "HbA1c is haemoglobin with glucose attached."], ["The level of cholesterol in blood", "Cholesterol is measured separately."]],
    "Glucose attaches to haemoglobin over the life of red cells, so HbA1c reflects the average.", "Does HbA1c show a moment or an average?");
  S("a4-saliva-sample", "4.2.2", "core", "produce", "f174/4.2.2.biomarkers#samples", "C:M R:M A:M S:M",
    "What is one advantage of a saliva sample for measuring a hormone?",
    [["It is easy and painless to collect", ""], ["It contains the highest hormone levels", "Ease of collection does not depend on saliva having the highest concentration."], ["It never varies through the day", "Levels vary through the day."], ["It shows the lining of the gut", "A biopsy shows the gut lining."]],
    "Saliva can be collected without a needle. For hormones with a daily pattern, sampling time matters.", "Think about collecting the sample.");
  X("manage-deficiency", "4.3.1", "apply", "transfer", "f174/4.3.1.management#treat", "C:M R:M A:M S:M", {
    type:"written",stem:"A person gets enough energy from food but poorly absorbs iron. Explain why simply increasing the energy intake may leave the deficiency unchanged.",
    markPoints:["Energy intake does not measure the amount of iron absorbed.", "Management needs to address the iron deficiency and its cause."],
    markNotes:[{accept:["the extra food may supply little usable iron"],notEnough:["all malnutrition means too few calories"]},{accept:["investigate the absorption problem"],notEnough:["increase calories alone"]}],
    model:"The person already gets enough energy. Extra energy does not correct poor iron absorption. The team needs to address the iron deficit and investigate why iron is poorly absorbed.",
    explain:"Match support to the nutrient and cause.",misconception:"A person can have a nutrient deficiency at any body weight.",hintCue:"Which substance is failing to reach the body in sufficient amounts?" });
  X("manage-insulin", "4.3.1", "apply", "transfer", "f174/4.3.1.management#treat", "C:M R:M A:M S:M", {
    type:"written",stem:"A student says that an appropriate diet can replace insulin treatment in type 1 diabetes. Explain the biological problem with this claim.",
    markPoints:["The pancreas makes too little insulin.", "Food choices can change the glucose entering the blood but cannot replace the missing hormone."],
    markNotes:[{accept:["loss of insulin-producing cells"],notEnough:["the blood contains sugar"]},{accept:["insulin still needs to be supplied"],notEnough:["avoid sugar completely"]}],
    model:"Type 1 diabetes leaves the body without enough insulin. Food choices affect how much glucose enters the blood, but they do not supply the missing insulin.",
    explain:"Diet and hormone replacement have different functions.",misconception:"Avoiding sweet foods cannot restore insulin production.",hintCue:"What would still be missing after a change of diet?" });
  X("manage-diabetes-type", "4.3.1", "apply", "transfer", "f174/4.3.1.management#treat", "C:M R:M A:M S:M", {
    type:"written",stem:"Two people use insulin. Explain why this treatment alone does not establish that both have type 1 diabetes.",
    markPoints:["Type 1 diabetes requires replacement of insufficient insulin.", "Some people with type 2 diabetes also require insulin when their own insulin and other management are insufficient."],
    markNotes:[{accept:["insulin replaces a hormone in type 1"],notEnough:["they both have high glucose"]},{accept:["insulin can also be used in type 2"],notEnough:["type 2 is always managed by diet alone"]}],
    model:"Insulin is essential in type 1 diabetes. People with type 2 diabetes may also need it if their bodies cannot maintain glucose control. Treatment alone cannot distinguish the types.",
    explain:"The underlying problem matters as well as the treatment.",misconception:"Using insulin is not exclusive to type 1 diabetes.",hintCue:"Can someone with type 2 need more insulin than their body can supply?" });
  X("manage-obesity-options", "4.3.1", "apply", "transfer", "f174/4.3.1.management#treat", "C:M R:M A:M S:M", {
    type:"written",stem:"Compare the roles of peer support and bariatric surgery in managing obesity.",
    markPoints:["Peer support can help a person sustain changes in eating or activity.", "Bariatric surgery changes the digestive system and is an option for selected patients after specialist assessment."],
    markNotes:[{accept:["shared experiences may help someone follow a plan"],notEnough:["a group guarantees weight loss"]},{accept:["some procedures reduce stomach capacity"],notEnough:["everyone with obesity needs surgery"]}],
    model:"Peer support can help someone maintain changes they have chosen. Bariatric surgery physically alters the digestive system and requires specialist assessment of potential benefits and risks.",
    explain:"Support and surgery act in different ways and can be used together.",misconception:"A support group cannot determine eligibility for surgery.",hintCue:"Which approach changes anatomy?" });
  X("manage-liver-outcome", "4.3.1", "apply", "transfer", "f174/4.3.1.management#treat", "C:M R:M A:M S:M", {
    type:"written",stem:"A person with fatty liver disease takes a medicine to lower blood cholesterol. Their cholesterol falls. Explain why this result alone does not establish that liver fat has fallen.",
    markPoints:["The result measures cholesterol in blood.", "Fat stored in the liver is a different outcome and needs evidence about the liver itself."],
    markNotes:[{accept:["lower blood cholesterol may reduce cardiovascular risk"],notEnough:["all fats are the same"]},{accept:["a suitable liver assessment is needed"],notEnough:["assume both changed by the same amount"]}],
    model:"The result shows that blood cholesterol fell. It does not measure fat stored in liver cells. A change in liver fat would need separate evidence, such as a comparison of suitable scans.",
    explain:"A measured improvement in one outcome cannot quantify another.",misconception:"Blood cholesterol and liver fat are different measurements.",hintCue:"Which tissue was measured?" });
  X("manage-food-guidance", "4.3.2", "apply", "transfer", "f174/4.3.1.management#people", "C:M R:M A:L S:M", {
    type: "written", stem: "A town wants residents to understand healthy eating advice. Some residents already understand it but struggle to follow their plan. Explain how a food agency and a peer support group could help with these different needs.",
    markPoints: ["A food agency can publish practical guidance for the public about healthy food choices.", "Group members can share experience or encouragement that helps someone keep to their plan."],
    markNotes: [{accept: ["a public campaign could explain how to choose a balanced meal"], notEnough: ["give everyone the same treatment plan"]}, {accept: ["members could share ways of managing a difficulty between meetings"], notEnough: ["the group gives advice"]}],
    model: "A food agency could explain healthy choices in a public campaign. In a peer group, residents could discuss what makes their plan difficult and share ways to keep going.",
    explain: "Link each kind of support to a specific need.", misconception: "Knowing what a plan recommends does not mean it is easy to follow.", hintCue: "Which residents need information, and which need help putting it into practice?" });
  X("manage-team-plan", "4.3.2", "apply", "transfer", "f174/4.3.1.management#people", "C:M R:M A:L S:M", {
    type: "written", stem: "A diabetes nurse learns that a patient now works nights. Their dietitian's meal plan assumes daytime work. Explain why the two professionals should discuss this change when reviewing the plan with the patient.",
    markPoints: ["The nurse has relevant information about when the patient can eat.", "Sharing it lets the team agree a realistic plan with the patient and give consistent advice."],
    markNotes: [{accept: ["the current meal times may clash with work or sleep"], notEnough: ["the patient has diabetes"]}, {accept: ["the dietitian can adjust the plan and the nurse can support the agreed changes"], notEnough: ["teamwork is good"]}],
    model: "The shift change may make the original meal times difficult. If the nurse shares this information with the dietitian, they can agree suitable times with the patient and both support the same plan.",
    explain: "Connect the information one professional holds to a decision the team can improve.", misconception: "A new work schedule alone does not show that the patient's nutrient requirements have changed.", hintCue: "What assumption in the existing plan has changed?" });
  X("manage-dietitian", "4.3.2", "core", "produce", "f174/4.3.1.management#people", "C:L R:L A:L S:L", {
    type:"short",stem:"Which healthcare professional specialises in assessing nutrient needs and devising a therapeutic diet?",
    accepted:["dietitian","dietician","registered dietitian","registered dietician","clinical dietitian"],model:"Dietitian",
    explain:"A dietitian can assess intake and agree a nutritional plan as part of the clinical team.",misconception:"Peer support offers encouragement but does not replace specialist nutritional assessment.",hintCue:"Which professional specialises in dietary treatment?" });
  S("a4-nafld-plan", "4.3.1", "core", "produce", "f174/4.3.1.management#treat", "C:M R:M A:M S:M",
    "What is the first step in managing non-alcoholic fatty liver disease?",
    [["Changes to diet and activity", ""], ["Insulin injections every day", "Insulin is used to treat diabetes; it is not the general first step for managing fatty liver."], ["A high-energy feeding plan with supplements", "That is used for malnutrition."], ["Removing the liver by surgery", "That is not a treatment for fatty liver."]],
    "Fatty liver disease is managed first by a healthier diet and more activity.", "What causes fat to build up?");
  S("a4-specialist-nurse", "4.3.2", "core", "produce", "f174/4.3.1.management#people", "C:M R:M A:M S:M",
    "What is the role of a diabetes specialist nurse?",
    [["Teaching self-care and doing check-ups", ""], ["Interpreting X-ray images", "A radiologist does that."], ["Studying biopsies in a hospital laboratory", "A pathologist does that."], ["Performing bariatric surgery", "A surgeon does that."]],
    "A specialist nurse educates, advises and reviews the person regularly.", "Who sees the person regularly?");
})();
