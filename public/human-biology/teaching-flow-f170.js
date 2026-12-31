/* Pilot: "Use the shape and contents of a blood cell" (F170 1.1.1) as one page
   that alternates input and questions. The worked example is now a short
   supported question set. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.1"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (prompt, answer, options, explanation, hints, reteach, label) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {reteach, label});

  const prior = choice("A red cell has a thin centre. Which sentence explains the step between that feature and the cell's job?", 1,
    [["The cell has a thin centre and the cell carries oxygen around the body.", "This lists a feature and a job but does not link them."],
     ["A thin centre shortens the diffusion distance, so oxygen reaches haemoglobin sooner.", ""],
     ["The cell carries oxygen around the body, so it has a thin centre.", "This states the job and reverses the reasoning. Start from the feature and say what it does."]],
    "A structural adaptation is explained by what the feature does, and why that helps the job.",
    ["Look for the sentence that says what the feature does to the oxygen."],
    lesson.activate[1], "");

  // Level 3 recall: each option pairs a feature with a consequence, so the student must hold all three links.
  const recallRed = Object.assign(choice("Which row correctly links a feature of a mature red blood cell to its consequence?", 3,
    [["Loss of the nucleus: a shorter diffusion distance.", "A shorter diffusion distance comes from the thin centre. Losing the nucleus makes room for haemoglobin."],
     ["Thin centre: more haemoglobin per cell.", "Room for haemoglobin comes from losing the nucleus. The thin centre shortens the diffusion distance."],
     ["Flexible membrane: more oxygen bound.", "Flexibility helps the cell pass through narrow capillaries. How much oxygen binds depends on the haemoglobin."],
     ["Loss of the nucleus: more haemoglobin per cell.", ""]],
    "Without a nucleus, more of the cell's volume holds haemoglobin, which binds oxygen.",
    ["Each feature changes one thing: the distance, the amount of haemoglobin or the passage through capillaries."],
    "Read the red blood cell paragraph again. Note what each of the three features does."), {id: "red-pair"});

  // A parasite too large to engulf separates engulfment, antibody release and granule release.
  const whiteLarge = Object.assign(choice("A parasite is too large for any white cell to engulf. Which action best explains how white cells can still damage it?", 1,
    [["A neutrophil encloses the parasite in a compartment and digests it.", "Engulfment needs a target small enough to enclose. This parasite is too large."],
     ["An eosinophil releases granule proteins onto the parasite's surface.", ""],
     ["A monocyte becomes a macrophage that takes the parasite inside.", "A macrophage also engulfs material, so it cannot enclose a target this large."],
     ["A resting lymphocyte releases antibodies from its receptors.", "Antibodies are released by plasma cells, which arise from activated B cells. A resting lymphocyte's receptors recognise antigens."]],
    "Granule release can act on an external target without enclosing it. Eosinophils use this against parasites too large to engulf.",
    ["Which cells in the table act on material outside the cell?"],
    "Look at the white cell table. Compare engulfing a particle with releasing granule proteins."), {id: "white-large"});

  const recallWhite = choice("Which white cell has a multi-lobed nucleus and engulfs particles?", 2,
    [["Lymphocyte", "Many lymphocytes have a large rounded nucleus. B and T cells recognise particular antigens."],
     ["Eosinophil", "An eosinophil often has two nuclear lobes and releases granule proteins outside the cell."],
     ["Neutrophil", ""],
     ["Monocyte", "A monocyte has an indented nucleus and can develop into a macrophage."]],
    "A neutrophil is flexible, moves through tissue and engulfs particles.",
    ["Use the nucleus shape in the table."],
    "Look at the nucleus shapes in the diagram above.");

  // Each question changes one feature of the cell and asks what follows, so the student separates shape, contents and flexibility.
  const trace = [
    Object.assign(choice("A condition makes red cells spherical instead of biconcave. Their volume, flexibility and haemoglobin content stay the same. Which change is best predicted?", 2,
      [["They bind less oxygen, because a sphere has less room for haemoglobin.", "The volume and haemoglobin content are unchanged, so the amount of oxygen bound is unchanged. Shape changes the distance to the haemoglobin."],
       ["They cannot enter capillaries, because they have lost their flexibility.", "Flexibility is unchanged. Shape alone does not remove it."],
       ["Oxygen has further to diffuse to the haemoglobin, so uptake and release slow.", ""],
       ["Nothing changes, because the amount of haemoglobin per cell is the same.", "Content is not the only factor. A thin centre shortens the diffusion distance, so changing the shape changes how quickly oxygen reaches the haemoglobin."]],
      "Losing the thin centre lengthens the diffusion path to the haemoglobin, so oxygen is taken up and released more slowly. The amount of haemoglobin has not changed.",
      ["The question holds three things constant. Which feature is left that shape affects?"],
      "Read the red blood cell paragraph. Find the feature that shortens the diffusion distance.", "Change the shape"), {id: "oxygen-shape"}),
    Object.assign(choice("In a simple model, a red cell keeps a nucleus filling one third of its volume. Haemoglobin is at the same concentration in the rest of the cell. Compared with a normal cell, how much oxygen can it bind?", 0,
      [["About two thirds as much, because only two thirds of the cell holds haemoglobin.", ""],
       ["The same amount, because the concentration of haemoglobin is unchanged.", "The concentration is the same, but the nucleus takes up volume that haemoglobin could fill. The amount per cell depends on how much volume holds it."],
       ["About one third as much, because one third of the cell is lost.", "Only the nucleus's one third is lost. Two thirds of the cell still holds haemoglobin."],
       ["More, because the nucleus can make extra haemoglobin.", "A mature red cell does not make new haemoglobin. A nucleus would take up room."]],
      "Without a nucleus the whole volume can hold haemoglobin. A nucleus filling one third would leave about two thirds of the capacity.",
      ["Work out what fraction of the cell can still hold haemoglobin."],
      "Read the red blood cell paragraph. Find the sentence about the nucleus and haemoglobin.", "Change the contents"), {id: "oxygen-nucleus"}),
    Object.assign(choice("Patient X has normally shaped, flexible red cells with half the usual haemoglobin. Patient Y has normally shaped cells with normal haemoglobin, but their membranes have become stiff. Which row gives the main problem for each?", 3,
      [["X: difficulty passing through narrow capillaries. Y: less oxygen carried per cell.", "These are the wrong way round. Less haemoglobin lowers the oxygen carried. Stiffness affects passage through capillaries."],
       ["X: a longer diffusion distance. Y: less oxygen carried per cell.", "Neither patient's cells have changed shape, so the diffusion distance is unchanged."],
       ["X: less oxygen carried per cell. Y: a longer diffusion distance.", "Stiffness does not change the thickness of the cell. It limits how well the cell squeezes through narrow capillaries."],
       ["X: less oxygen carried per cell. Y: difficulty passing through narrow capillaries.", ""]],
      "Haemoglobin binds oxygen, so half as much haemoglobin means less oxygen carried. A stiff membrane does not change the haemoglobin, but it makes narrow capillaries harder to pass.",
      ["For each patient, ask which of the three features has changed."],
      "Read the red blood cell paragraph again. Separate what shape, haemoglobin and flexibility each do.", "Separate the causes"), {id: "oxygen-causes"})
  ];

  // Moved from the end-of-lesson check: it follows the white cell table directly.
  const whiteMonocyte = Object.assign(choice("Which observation would best show that a white cell is a monocyte rather than a neutrophil?", 2,
      [["Its nucleus has several distinct lobes joined by thin strands.", "Several nuclear lobes describe a neutrophil."],
       ["It takes small particles inside a compartment in its cytoplasm.", "Neutrophils and monocytes both engulf particles, so this does not separate them."],
       ["After entering tissue, it enlarges and develops into a macrophage.", ""],
       ["It releases granule proteins onto a parasite too large to engulf.", "That describes an eosinophil."]],
      "A monocyte can develop into a macrophage after entering tissue. A neutrophil does not, and both engulf particles.",
      ["Which observation would be true for only one of the two cells?"],
      "Look at the white cell table and compare the neutrophil row with the monocyte row."), {id: "recap-monocyte"});

  const stem = [
    Object.assign(choice("Which description fits a quiescent adult stem cell?", 1,
      [["It has differentiated into a specialised cell and can no longer divide.", "A quiescent stem cell has not differentiated. It is resting."],
       ["It rests in its tissue until a local signal activates it.", ""],
       ["It divides continuously to renew the cells of its tissue.", "Quiescent means resting. Most of the time the cell is not dividing."],
       ["It can form any cell type in the body, including nerve and muscle.", "That describes a pluripotent stem cell. An adult stem cell usually forms the cell types of its own tissue."]],
      "A quiescent adult stem cell rests in its tissue and can be activated by a local signal, for example after cells are lost.",
      ["Quiescent means resting."],
      "Read the stem cell paragraph again and find what quiescent means.", "Recall"), {id: "stem-quiescent"}),
    Object.assign(choice("Many cells in a tissue are lost. Which sequence best describes how stem cells help to restore it?", 2,
      [["A quiescent stem cell differentiates first, then divides to make a new stem cell.", "A differentiated cell is no longer a stem cell. In this sequence the stem cell divides first and one new cell then differentiates."],
       ["A stem cell becomes pluripotent first, then divides to replace the lost cells.", "An adult stem cell does not become pluripotent. It responds to a signal and divides."],
       ["A local signal activates a quiescent stem cell; it divides and one new cell differentiates.", ""],
       ["Specialised cells revert to stem cells first, then divide to replace the lost cells.", "Stem cells are the source of replacement cells here. The passage does not describe specialised cells reverting."]],
      "A local signal activates a quiescent stem cell. It divides, and one of the new cells differentiates into a specialised cell. The other can remain a stem cell, so the store is renewed.",
      ["Start with what activates a resting stem cell, then say what it does next."],
      "Read the stem cell paragraph again. Put the steps in order.", "Apply"), {id: "stem-sequence"}),
    Object.assign(choice("In a study, marrow stem cells produced several blood cell types. Embryonic stem cells produced nerve, muscle and gut cells. Which conclusion is supported?", 3,
      [["The marrow cells produced more kinds of body tissue.", "Red and white cells are different cell types within blood tissue."],
       ["The embryonic cells divided faster than the marrow cells.", "The results list the cell types produced. They give no division rates."],
       ["The embryonic cells produced every type of body cell.", "The study reports three examples. It did not test every possible outcome."],
       ["The embryonic cells produced a wider range of tissues in this study.", ""]],
      "The marrow cells formed different blood cells. The embryonic cells formed cells from several tissues. This supports a wider observed range under the conditions tested.",
      ["Compare the tissues represented by the cell types in each group."],
      "Look at the stem-cell diagram and compare what each group produced.", "Evaluate"), {id: "stem-observed-range"})
  ];

  // Later figure scripts add to modelDiagrams, so read them when the lesson renders.
  // The capacity and flexibility figures show the causes, so they appear with the feedback.
  Object.defineProperty(trace[2], "afterDiagrams", {get: () => [].concat(lesson.modelDiagrams?.[2] || [])});

  const recap = [
    Object.assign(choice("A white cell has an unusual nuclear shape. Why is that not enough to state its function?", 0,
      [["The outline helps identify the cell, but function depends on the equipment it uses.", ""],
       ["Nuclei have no link to cell type, so the outline gives no information at all.", "A nuclear outline can help you recognise a cell."],
       ["All white cells do the same job, so nuclear shape cannot tell them apart.", "Different white cells defend the body in different ways."],
       ["A nucleus changes shape as the cell moves, so it cannot identify any cell.", "A nuclear outline is a useful clue to identity. The point is that function depends on the cell's equipment."]],
      "Use the nucleus to identify the cell, then look at what it does with material.",
      ["Separate recognising a cell from explaining what it does."],
      "Read the paragraph about white blood cells."), {id: "q7-1"}),
    Object.assign(choice("Red blood cells cannot divide once they are mature. Which statement best explains how the supply of red cells is maintained?", 1,
      [["Mature red cells divide in the bone marrow, then move out into the blood.", "A mature red cell has no nucleus and cannot divide."],
       ["Marrow stem cells divide; descendants differentiate into red cells that lose their nuclei.", ""],
       ["White blood cells change into red cells whenever the body needs more of them.", "White cells keep their nuclei and have different functions. They do not become red cells."],
       ["Red cells make a new nucleus when their haemoglobin supply starts to run low.", "A mature red cell does not make a new nucleus or new haemoglobin."]],
      "Adult stem cells in the bone marrow divide. Some descendants differentiate into red cells, which lose their nucleus as they mature and so cannot divide.",
      ["Where do adult blood-forming stem cells stay, and what do their descendants become?"],
      "Go back to the stem cell paragraph and the red blood cell paragraph."), {id: "recap-supply"})
  ];

  lesson.flow = [
    {type: "ask", heading: "Check your prior understanding", q: prior},
    {type: "input", key: "red", heading: "Red blood cells", explain: [0]},
    {type: "ask", id: "red-pair", q: recallRed},
    {type: "input", heading: "Recognise a white blood cell", paragraphs: [
      "White blood cells have nuclei. A nuclear outline can help you recognise a cell."
    ], figures: () => (lesson.explainDiagrams?.[1] || []).filter(d => /white-cell-nuclei/.test(d.src)),
    photoGrid: true, photoNote: "Now compare the drawing with real stained blood films. Each photograph is at a different magnification, so do not compare cell sizes.", photos: () => lesson.whiteCellPhotos || []},
    {type: "ask", id: "q4-0", q: recallWhite},
    {type: "input", heading: "Link the feature to the job", paragraphs: [
      "To explain a white cell's function, look for the equipment it uses to recognise, engulf or release material."
    ], table: true},
    {type: "ask", id: "recap-monocyte", q: whiteMonocyte},
    {type: "input", heading: "Apply it to a new observation", paragraphs: [
      "Some targets are too large to enclose. Compare engulfing a small particle with releasing granule contents towards a target outside the cell."
    ], figures: () => (lesson.explainDiagrams?.[1] || []).filter(d => /white-cell-defence/.test(d.src))},
    {type: "ask", id: "white-large", q: whiteLarge},
    {type: "set", id: "oxygen", reteachInput: "red", heading: "Apply what you know about red cells", intro: "Answer each question in turn. Each one changes one feature of the cell and asks what follows.", qs: trace},
    {type: "input", heading: "Adult stem cells at work", paragraphs: [
      "Adult stem cells occur in tissues including bone marrow, skin and the intestinal lining. They supply replacement cells: marrow stem cells supply blood cells, while skin and intestinal stem cells renew their linings. Some remain quiescent for long periods: alive but not actively dividing.",
      "A local signal, for example after cells are lost, can activate a stem cell. It divides, and one of the new cells can differentiate into a specialised cell. The other can remain a stem cell, so the store is renewed."
    ], figures: () => window.HumanF170StemRecapFigures?.["f170/1.1.1/2"] || []},
    {type: "set", id: "stem", qs: [stem[0], stem[1]]},
    {type: "input", heading: "Adult and pluripotent stem cells", paragraphs: [
      "Pluripotent stem cells, for example from an early embryo, can form most of the cell types in the body. Adult stem cells usually form a more restricted range of cell types associated with their tissue. Their main role is maintenance and repair, whereas embryonic stem cells contribute to development."
    ]},
    {type: "ask", id: "stem-observed-range", q: stem[2]},
    {type: "input", heading: "Stem cells in the laboratory", paragraphs: [
      "In vitro means outside the body. Under suitable culture conditions, human pluripotent stem cells can multiply for long periods while remaining undifferentiated. This expands the supply of stem cells. Changing signals in the culture can then induce differentiation into specialised cells; the outcome depends on the cells and conditions.",
      "For example, researchers needing repeated supplies of a specialised cell can first expand the stem-cell population, then guide some cells to differentiate. Self-renewal maintains a source; differentiation produces cells with the required specialised features. These are different outcomes."
    ]},
    {type: "ask", id: "stem-culture-apply", heading: "Use the research plan", q: Object.assign(window.KeystoneHumanTeaching.choice(
      "Researchers keep one pluripotent cell population undifferentiated and induce differentiation in a separate group. Which account explains both parts of the plan?", 2,
      [["Both groups must stop dividing before either can supply cells for research.", "The undifferentiated population can multiply to maintain the source."],
       ["Differentiation maintains the stem-cell source; self-renewal makes specialised cells.", "These roles are reversed. Self-renewal maintains stem cells; differentiation produces specialised features."],
       ["Self-renewal maintains a continuing source; changed signals produce specialised cells in the separate group.", ""],
       ["Pluripotency means every cell becomes the required type without changing the conditions.", "Pluripotency is a capacity. Suitable conditions and signals are needed to guide the outcome."]],
      "Keeping a self-renewing population provides a continuing source. Changed signals can guide a separate group to specialise for current investigations.",
      ["Separate maintaining a source from producing cells for a particular job."]), {id: "stem-culture-apply", reteach: "Return to the culture example and distinguish expansion from differentiation."})},
    {type: "set", id: "q7", heading: "Check the lesson", qs: recap},
    {type: "ask", id: "q6", heading: "Try it yourself", q: lesson.apply}
  ];
  lesson.apply.reteach = "Separate the evidence for entry from the evidence for breakdown.";
  // The granule diagram answers this question, so it appears after the learner has compared their explanation.
  Object.defineProperty(lesson.apply, "afterDiagrams", {get: () => (lesson.comparisonDiagrams || []).filter(d => d.assessmentSensitive)});
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.1"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-stem-culture-source", "Apply: stem-cell supplies"]];
})();
