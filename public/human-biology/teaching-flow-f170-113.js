/* F170 1.1.3 "Organelles working together" as one page that alternates input and
   questions. Saved answers are keyed by the explicit ids below, so keep them when
   teaching is added or moved. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.3"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (prompt, answer, options, explanation, hints, reteach, label) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {reteach, label});

  const prior = choice("What do ribosomes join together?", 0,
    [["Amino acids, to make a polypeptide.", ""],
     ["Nucleotides, to make DNA.", "DNA is copied by enzymes in the nucleus. Ribosomes build polypeptides."],
     ["Fatty acids, to make phospholipids.", "Smooth ER makes lipids. Ribosomes make polypeptides."]],
    "Ribosomes join amino acids into a polypeptide. Some ribosomes are attached to the rough endoplasmic reticulum.",
    ["Think about what a protein is made of."], lesson.activate[1]);

  const nucleus = choice("Which structure inside the nucleus is where ribosome subunits are assembled?", 1,
    [["The nuclear pore.", "Pores let selected molecules pass between the nucleus and cytoplasm."],
     ["The nucleolus.", ""],
     ["The nuclear envelope.", "The envelope surrounds the DNA. It is not where subunits are assembled."]],
    "The nucleolus is where ribosomal RNA is made and ribosome subunits are assembled.",
    ["Look for the region inside the nucleus."],
    "Read the nucleus paragraph again and find where subunits are assembled.");

  const mito = [
    choice("What do the cristae of a mitochondrion provide?", 2,
      [["Space to store DNA.", "Cristae are folds of the inner membrane. Their role is surface area."],
       ["A way for ribosomes to attach.", "Mitochondria have their own ribosomes. Cristae are folds of the inner membrane."],
       ["A large surface for aerobic ATP production.", ""]],
      "The folds of the inner membrane give a large surface for aerobic ATP production.",
      ["The inner membrane is folded."],
      "Read the mitochondria paragraph and find the first sentence.", "Recall"),
    choice("A cell has an unchanged mitochondrial DNA sequence but its ATP supply falls. Which explanation fits the passage?", 0,
      [["Nuclear gene expression changed, so fewer imported mitochondrial proteins were made.", ""],
       ["Mitochondrial ribosomes are now making nuclear proteins.", "Mitochondrial ribosomes make some mitochondrial proteins. They do not make nuclear proteins."],
       ["The nucleolus has become a mitochondrion.", "The nucleolus assembles ribosome subunits. It does not become another organelle."]],
      "Most mitochondrial proteins are encoded by nuclear genes and imported, so changing nuclear gene expression can change ATP supply.",
      ["Most mitochondrial proteins are made from nuclear genes."],
      "Read the mitochondria paragraph and find where most of its proteins are made.", "Apply")
  ];

  const er = choice("Which organelle has ribosomes on its cytoplasmic surface and receives many proteins made for secretion?", 0,
    [["Rough ER.", ""],
     ["Smooth ER.", "Smooth ER lacks attached ribosomes and makes lipids."],
     ["Lysosome.", "A lysosome is a compartment where hydrolytic enzymes work in acidic conditions."]],
    "Rough ER has ribosomes attached and receives many proteins made for secretion.",
    ["Which ER looks rough?"],
    "Read the ER paragraph and compare rough and smooth ER.");

  const golgi = choice("What does the Golgi apparatus do to a protein?", 2,
    [["It makes the polypeptide.", "Ribosomes make the polypeptide."],
     ["It releases the protein outside the cell.", "A vesicle fuses with the cell surface membrane to release it."],
     ["It modifies and sorts the protein.", ""]],
    "The Golgi modifies and sorts proteins, for example sending some enzymes towards lysosomes.",
    ["Read the table row for the Golgi."],
    "Look at the table and read the Golgi row.");

  const trace = [
    choice("A digestive enzyme is made for secretion. Where is it made, and where does the polypeptide go next?", 1,
      [["Made in the Golgi, then moves to the nucleus.", "The Golgi processes and sorts proteins. It does not make polypeptides."],
       ["Made on ribosomes attached to the rough ER, then enters the rough ER.", ""],
       ["Made in a lysosome, then moves to the cell surface.", "Lysosomes contain enzymes that digest material. They do not make this enzyme."]],
      "Ribosomes attached to the rough ER make the enzyme, using instructions from the nucleus, and the polypeptide enters the rough ER.",
      [lesson.model[0]],
      "Read the ER paragraph and the first row of the table.", "Step 1: make it"),
    choice("Which structures then carry the enzyme to the Golgi and from the Golgi to the cell surface?", 0,
      [["Carrier vesicles, then a secretory vesicle.", ""],
       ["Nuclear pores, then the nuclear envelope.", "Pores connect the nucleus and cytoplasm. They do not carry this enzyme."],
       ["Mitochondria, then lysosomes.", "Mitochondria supply ATP. They do not carry the enzyme."]],
      "Carrier vesicles move it to the Golgi for processing and sorting, and a secretory vesicle carries it from the Golgi to the surface.",
      [lesson.model[1]],
      "Read the Golgi paragraph and the table rows for the Golgi and secretory vesicle.", "Step 2: move it"),
    choice("The step where vesicles fuse with the cell surface fails. Where does the enzyme collect?", 2,
      [["In the nucleolus.", "The nucleolus assembles ribosome subunits."],
       ["In the rough ER only.", "Making and moving the enzyme to the surface still happens before the failed step."],
       ["In secretory vesicles inside the cell.", ""]],
      "The enzyme can still be made and carried to the surface. It collects in vesicles inside the cell and less appears outside.",
      [lesson.model[2]],
      "Look at the last row of the table and think about the step that fails.", "Step 3: release it")
  ];
  // Later figure scripts add to modelDiagrams, so read them when the lesson renders.
  trace.forEach((q, i) => Object.defineProperty(q, "diagrams", {get: () => [].concat(lesson.modelDiagrams?.[i] || [])}));

  const recap = [
    choice("A protein is detected in the rough ER but is missing from the Golgi. Which step do you check first?", 1,
      [["Assembly of the protein by ribosomes.", "The protein is already present in the rough ER."],
       ["Delivery from the rough ER to the Golgi.", ""],
       ["Fusion with the cell surface.", "A failure at the surface would not explain why the protein is missing from the Golgi."]],
      "Follow the route to the first point where the protein is missing.",
      ["Start with the last compartment where the protein was detected."],
      "Look at the route in the table."),
    lesson.followup
  ];
  recap.forEach(q => { q.reteach = q.reteach || "Read the route table again and find the first point where the protein would be missing."; });

  lesson.flow = [
    {type: "ask", id: "pre", heading: "", q: prior},
    {type: "input", key: "nucleus", heading: "The nucleus and nucleolus", explain: [0]},
    {type: "ask", id: "nuc", q: nucleus},
    {type: "input", key: "mito", heading: "Mitochondria", explain: [1]},
    {type: "set", id: "mito", qs: mito},
    {type: "input", key: "er", heading: "Rough and smooth ER, and ribosomes", explain: [2]},
    {type: "ask", id: "er", q: er},
    {type: "input", key: "golgi", heading: "The Golgi and lysosomes", explain: [3], table: true},
    {type: "set", id: "trace", reteachInput: "golgi", heading: "Check the Golgi, then trace a secreted enzyme", intro: "Answer each question in turn. The first checks the Golgi. The next three follow one enzyme through the cell, and each answer builds on the last.", qs: [Object.assign(golgi, {id: "golgi"}), ...trace.map((q, i) => Object.assign(q, {id: "trace-" + i}))]},
    {type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply},
    {type: "set", id: "recap", heading: "Check the lesson", qs: recap}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();
