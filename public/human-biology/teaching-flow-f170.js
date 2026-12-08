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
    [["The cell has a thin centre and carries oxygen.", "This lists a feature and a job but does not link them."],
     ["The thin centre shortens the distance oxygen diffuses, so oxygen reaches haemoglobin sooner.", ""],
     ["The cell carries oxygen, so it has a thin centre.", "This states the job and reverses the reasoning. Start from the feature and say what it does."]],
    "A structural adaptation is explained by what the feature does, and why that helps the job.",
    ["Look for the sentence that says what the feature does to the oxygen."],
    lesson.activate[1], "");

  const recallRed = choice("Which feature of a mature red blood cell leaves more room for haemoglobin?", 0,
    [["It has lost its nucleus.", ""],
     ["Its centre is thin.", "A thin centre shortens the diffusion distance. It does not create space for haemoglobin."],
     ["Its membrane is flexible.", "Flexibility helps the cell pass through narrow capillaries."]],
    "Without a nucleus, more of the cell's volume holds haemoglobin, which binds oxygen.",
    ["Think about what has been removed from the cell."],
    "Read the red blood cell paragraph again. Find the sentence about the nucleus and haemoglobin.");

  const recallWhite = choice("Which white cell has a multi-lobed nucleus and engulfs particles?", 2,
    [["Lymphocyte", "Many lymphocytes have a large rounded nucleus. B and T cells recognise particular antigens."],
     ["Eosinophil", "An eosinophil often has two nuclear lobes and releases granule proteins outside the cell."],
     ["Neutrophil", ""],
     ["Monocyte", "A monocyte has an indented nucleus and can develop into a macrophage."]],
    "A neutrophil is flexible, moves through tissue and engulfs particles.",
    ["Use the nucleus shape in the table."],
    "Look at the white cell table and compare the nucleus shapes.");

  const trace = [
    choice("Oxygen crosses the membrane of a red cell. Why does the thin centre help it reach haemoglobin quickly?", 1,
      [["It makes room for more haemoglobin.", "Room for haemoglobin comes from losing the nucleus, not from the thin centre."],
       ["It shortens the distance oxygen diffuses.", ""],
       ["It makes the membrane let in more oxygen.", "The membrane is not changed. The distance is."]],
      "Oxygen crosses the membrane and diffuses a short distance to haemoglobin in the thin disc.",
      ["Oxygen crosses the cell membrane and diffuses a short distance to haemoglobin in the thin disc."],
      "Read the red blood cell paragraph and follow the arrow in the diagram.", "Step 1: distance"),
    choice("Why does losing the nucleus increase how much oxygen a red cell can carry?", 0,
      [["More space is available for haemoglobin, which binds oxygen.", ""],
       ["The cell can make new haemoglobin from its nucleus.", "A mature red cell no longer makes new haemoglobin. The gain is space for what it holds."],
       ["Oxygen dissolves in the empty space instead.", "Most oxygen is carried bound to haemoglobin."]],
      "Without a nucleus there is more internal space for haemoglobin. Oxygen can bind there and later be released in tissues.",
      ["Without a nucleus there is more internal space for haemoglobin."],
      "Read the red blood cell paragraph and find the sentence about the nucleus.", "Step 2: capacity"),
    choice("A flexible cell with very little haemoglobin can still enter a capillary. What follows?", 2,
      [["It carries as much oxygen as a normal cell.", "Shape and haemoglobin do different jobs. Little haemoglobin means little oxygen bound."],
       ["It cannot enter the capillary.", "Flexibility is what helps entry, and this cell is flexible."],
       ["It reaches the tissues but carries less oxygen.", ""]],
      "Shape and haemoglobin do different jobs. This cell can get through, but it carries less oxygen.",
      ["Shape and haemoglobin do different jobs."],
      "Read the red blood cell paragraph again. Separate what shape does from what haemoglobin does.", "Step 3: limit")
  ];

  const stem = [
    choice("Where do adult blood-forming stem cells occur?", 1,
      [["In mature red blood cells.", "Mature red cells have no nucleus and cannot divide."],
       ["In the bone marrow.", ""],
       ["In the walls of capillaries only.", "Blood cells are made in the bone marrow."]],
      "Adult blood-forming stem cells are found in the bone marrow, where new blood cells are made.",
      ["Think about where blood cells are made."],
      "Read the stem cell paragraph again and find where adult stem cells stay.", "Recall"),
    choice("A resting adult stem cell begins to divide after nearby cells are lost. What triggers this?", 0,
      [["Local signals from the surrounding tissue.", ""],
       ["The cell becomes pluripotent.", "An adult stem cell stays an adult stem cell. It responds to its surroundings."],
       ["The cell loses its nucleus.", "A dividing cell needs its nucleus."]],
      "A quiescent adult stem cell can be activated by local signals, then divide and produce a cell that differentiates.",
      ["Think about what the cell can detect nearby."],
      "Read the stem cell paragraph again and find what activates a resting stem cell.", "Explain"),
    choice("How does a pluripotent stem cell differ from an adult stem cell?", 2,
      [["It cannot divide.", "Stem cells divide. The difference is what they can become."],
       ["It only forms blood cells.", "That describes a blood-forming adult stem cell."],
       ["It can form a wider range of cell types.", ""]],
      "A pluripotent stem cell can form many body-tissue cell types, while an adult stem cell is limited to the cell types of its own tissue.",
      ["Compare what each cell can become."],
      "Look at the diagram and compare what each stem cell can form.", "Compare")
  ];

  // Later figure scripts add to modelDiagrams, so read them when the lesson renders.
  Object.defineProperty(trace[2], "diagrams", {get: () => [].concat(lesson.modelDiagrams?.[2] || [])});

  const recap = [
    choice("Which pair is correct?", 1,
      [["Eosinophil: carries oxygen.", "Oxygen is carried by haemoglobin in red cells."],
       ["Neutrophil: engulfs particles.", ""],
       ["Monocyte: has no nucleus.", "A monocyte has an indented nucleus."]],
      "A neutrophil engulfs particles.", ["Think of the cell that is flexible and moves through tissue."],
      "Look at the white cell table."),
    choice("A white cell has an unusual nuclear shape. Why is that not enough to state its function?", 0,
      [["The outline helps you recognise the cell. Function depends on the equipment it uses to recognise, engulf or release material.", ""],
       ["Nuclei have no link to the cell's type.", "A nuclear outline can help you recognise a cell."],
       ["White cells all do the same job.", "Different white cells defend the body in different ways."]],
      "Use the nucleus to identify the cell, then look at what it does with material.",
      ["Separate recognising a cell from explaining what it does."],
      "Read the paragraph about white blood cells."),
    choice("A patient has red cells with a normal shape but much less haemoglobin. Which job is most affected?", 2,
      [["Entering narrow capillaries, because the shape is abnormal.", "The shape is normal, so entry is not the problem."],
       ["Diffusing into the cell, because the membrane is thicker.", "Nothing here changes the membrane or the distance."],
       ["Carrying oxygen, because less can bind.", ""]],
      "Haemoglobin binds oxygen, so less haemoglobin means less oxygen is carried even when shape is normal.",
      ["Which part of the cell binds oxygen?"],
      "Go back to the oxygen steps and separate shape from haemoglobin.")
  ].map((q, i) => Object.assign(q, {label: i ? "" : ""}));

  lesson.flow = [
    {type: "ask", heading: "Check your prior understanding", q: prior},
    {type: "input", key: "red", heading: "Red blood cells", explain: [0]},
    {type: "ask", q: recallRed},
    {type: "input", heading: "White blood cells", explain: [1], table: true},
    {type: "set", qs: [recallWhite, lesson.guided]},
    {type: "input", heading: "Stem cells", paragraphs: [
      "Adult stem cells stay in particular tissues, such as the bone marrow where blood cells are made. Most of the time they are quiescent, which means they rest and do not divide.",
      "A local signal, for example after cells are lost, can activate a stem cell. It divides, and one of the new cells can differentiate into a specialised cell. Pluripotent stem cells can form a wider range of cell types than adult stem cells."
    ], figures: () => window.HumanF170StemRecapFigures?.["f170/1.1.1/2"] || []},
    {type: "set", id: "stem", qs: stem},
    {type: "set", id: "q5", reteachInput: "red", heading: "Trace oxygen into a red cell", intro: "Answer each question in turn. Each answer builds on the last, and the hint gives the next step.", qs: trace},
    {type: "ask", id: "q6", heading: "Try it yourself", q: lesson.apply},
    {type: "set", id: "q7", heading: "Check the lesson", qs: recap}
  ];
  lesson.apply.reteach = "Separate the evidence for entry from the evidence for breakdown.";
  // The granule diagram answers this question, so it appears after the learner has compared their explanation.
  Object.defineProperty(lesson.apply, "afterDiagrams", {get: () => (lesson.comparisonDiagrams || []).filter(d => d.assessmentSensitive)});
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();
