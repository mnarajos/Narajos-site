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
     ["The nuclear envelope.", "The envelope surrounds the DNA. It is not where subunits are assembled."],
     ["The chromosomes.", "Chromosomes carry the genes. Ribosome subunits are assembled in the nucleolus."]],
    "The nucleolus is where ribosomal RNA is made and ribosome subunits are assembled.",
    ["Look for the region inside the nucleus."],
    "Read the nucleus paragraph again and find where subunits are assembled.");

  const mito = [
    choice("What do the cristae (folds of the inner membrane) of a mitochondrion provide?", 2,
      [["Space to store the mitochondrion's DNA.", "Cristae are folds of the inner membrane. Their role is surface area."],
       ["A way for ribosomes to attach to the membrane.", "Mitochondria have their own ribosomes. Cristae are folds of the inner membrane."],
       ["A large surface for aerobic ATP production.", ""],
       ["A site where glycolysis takes place.", "Glycolysis takes place in the cytoplasm. The folds of the inner membrane give a large surface for aerobic ATP production."]],
      "The folds of the inner membrane give a large surface for aerobic ATP production.",
      ["The inner membrane is folded."],
      "Read the mitochondria paragraph and find the first sentence.", "Recall"),
    choice("A cell has an unchanged mitochondrial DNA sequence but its ATP supply falls. Which explanation fits the passage?", 0,
      [["Nuclear gene expression changed, so fewer imported mitochondrial proteins were made.", ""],
       ["Mitochondrial ribosomes can no longer make proteins encoded by nuclear genes.", "Mitochondrial ribosomes make only proteins encoded by mitochondrial DNA. Proteins encoded by nuclear genes are made on cytoplasmic ribosomes and imported."],
       ["All mitochondrial proteins are made from mitochondrial DNA, so the fall cannot be explained.", "Most mitochondrial proteins are encoded by nuclear genes, so changes in nuclear gene expression can change ATP supply even when mitochondrial DNA is unchanged."]],
      "Most mitochondrial proteins are encoded by nuclear genes and imported, so changing nuclear gene expression can change ATP supply.",
      ["Most mitochondrial proteins are made from nuclear genes."],
      "Read the mitochondria paragraph and find where most of its proteins are made.", "Apply")
  ];

  const er = choice("Which organelle has ribosomes on its cytoplasmic surface and receives many proteins made for secretion?", 0,
    [["Rough ER.", ""],
     ["Smooth ER.", "Smooth ER lacks attached ribosomes and makes lipids."],
     ["Golgi apparatus.", "The Golgi modifies and sorts proteins. It does not have ribosomes attached."],
     ["Lysosome.", "A lysosome is a compartment where hydrolytic enzymes work in acidic conditions."]],
    "Rough ER has ribosomes attached and receives many proteins made for secretion.",
    ["Which ER looks rough?"],
    "Read the ER paragraph and compare rough and smooth ER.");

  const golgi = choice("What does the Golgi apparatus do to a protein?", 2,
    [["It makes the polypeptide.", "Ribosomes make the polypeptide."],
     ["It releases the protein outside the cell.", "A vesicle fuses with the cell surface membrane to release it."],
     ["It modifies and sorts the protein.", ""],
     ["It assembles the ribosome subunits.", "The nucleolus assembles ribosome subunits. The Golgi modifies and sorts proteins."]],
    "The Golgi modifies and sorts proteins, for example sending some enzymes towards lysosomes.",
    ["Read the table row for the Golgi."],
    "Look at the table and read the Golgi row.");

  // Each question links more of the cell than the one before: structure and function, a blocked step, then the energy supply.
  const trace = [
    Object.assign(choice("A pancreatic cell secretes large amounts of digestive enzyme. Why does it have extensive rough ER?", 1,
      [["Rough ER digests unwanted polypeptide, so a large amount of it is needed.", "Hydrolytic enzymes in lysosomes digest material. Rough ER has ribosomes that make polypeptide and it receives what they make."],
       ["More attached ribosomes mean more polypeptide is made and taken into the ER.", ""],
       ["Rough ER modifies the polypeptide and sorts it ready for secretion.", "The Golgi modifies and sorts proteins. Rough ER has ribosomes that make the polypeptide."],
       ["Rough ER releases the finished enzyme out of the cell.", "A secretory vesicle fuses with the cell surface membrane to release the enzyme."]],
      "Rough ER has ribosomes on its surface and receives many proteins made for secretion. More rough ER means more polypeptide can be made and taken in.",
      [lesson.model[0]],
      "Read the ER paragraph and the first row of the table.", "Explain the structure"), {id: "trace-structure"}),
    Object.assign(choice("A drug stops vesicles budding off the rough ER. Soon after treatment, where does newly made enzyme collect, and what happens in the Golgi?", 1,
      [["In the Golgi, which receives more protein than usual.", "The enzyme cannot reach the Golgi if vesicles do not leave the rough ER."],
       ["In the rough ER, and the Golgi receives less protein than usual.", ""],
       ["In secretory vesicles, and the Golgi is unaffected.", "Secretory vesicles form from the Golgi, which would receive less enzyme."],
       ["In the cytoplasm, because ribosomes stop making polypeptide.", "Ribosomes still make polypeptide and it still enters the rough ER. The blocked step is leaving it."]],
      "Making the polypeptide and its entry into the rough ER are not blocked. It stays there because carrier vesicles cannot take it on, so the Golgi receives less.",
      [lesson.model[1]],
      "Read the Golgi paragraph and the route in the table.", "Predict a blocked step"), {id: "trace-block"}),
    Object.assign(choice("A poison stops aerobic ATP production in mitochondria. Which outcome best fits the passages?", 2,
      [["Secretion continues as normal, because the Golgi and vesicles do not need energy.", "ATP supplies energy for processes including protein synthesis and vesicle transport, so secretion is affected."],
       ["Only release at the cell surface slows. Production and transport continue as normal.", "ATP is also needed for protein synthesis and for vesicle transport, so earlier steps are affected too."],
       ["Less enzyme is made and vesicle transport slows, so less is secreted.", ""],
       ["Protein synthesis is unaffected, but vesicle transport stops.", "ATP supplies energy for protein synthesis as well as vesicle transport, so both are affected."]],
      "ATP from mitochondria supplies energy for protein synthesis and vesicle transport. Without it, less enzyme is made, vesicles move more slowly and less is secreted.",
      ["Find the sentence in the mitochondria paragraph that says what ATP supplies energy for."],
      "Read the mitochondria paragraph again and list the processes that use ATP.", "Link the organelles"), {id: "trace-atp"})
  ];
  // Later figure scripts add to modelDiagrams, so read them when the lesson renders. Only the structure and route
  // questions have a figure beside them; the third question asks the student to link two parts of the lesson.
  [0, 1].forEach(i => Object.defineProperty(trace[i], "diagrams", {get: () => [].concat(lesson.modelDiagrams?.[i] || [])}));

  const recap = [
    Object.assign(choice("A protein is detected in the rough ER but is missing from the Golgi. Which step do you check first?", 1,
      [["Assembly of the protein by ribosomes.", "The protein is already present in the rough ER, so it has been made."],
       ["Transport from the rough ER to the Golgi.", ""],
       ["Fusion of secretory vesicles with the cell surface.", "A failure at the surface would not explain why the protein is missing from the Golgi."],
       ["Aerobic ATP production in mitochondria.", "Energy supply could matter, but the first point where the protein goes missing is the step from the rough ER to the Golgi. Check that step first."]],
      "Follow the route to the first point where the protein is missing.",
      ["Start with the last compartment where the protein was detected."],
      "Look at the route in the table.", ""), {id: "recap-0"}),
    Object.assign(choice("A mutation stops nucleoli assembling ribosome subunits. Which effect is most directly expected?", 0,
      [["Fewer ribosomes are available, so less protein is made, including on the rough ER.", ""],
       ["The Golgi cannot modify proteins, because it receives no ribosome subunits.", "The Golgi does not use ribosome subunits. It would receive fewer proteins only because fewer are made."],
       ["Messenger RNA can no longer be made, because the nucleolus makes it.", "The nucleolus makes ribosomal RNA and assembles subunits. Messenger RNA is still made, but fewer ribosomes can use it."],
       ["DNA replication stops, because ribosomes copy DNA.", "Ribosomes join amino acids into polypeptides. They do not copy DNA."]],
      "Subunits are assembled in the nucleolus and leave through nuclear pores to form ribosomes. With fewer subunits there are fewer ribosomes, so less protein is made, including on the rough ER.",
      ["Where do ribosome subunits come from, and what do ribosomes make?"],
      "Read the nucleus paragraph and the ER paragraph again.", ""), {id: "recap-nucleolus"}),
    Object.assign(choice("Cells accumulate worn-out organelles. Lysosomal enzymes are made and delivered to lysosomes normally. Which cause best fits?", 2,
      [["The Golgi is not sorting enzymes towards lysosomes.", "The enzymes are delivered normally, so sorting is working."],
       ["Ribosomes are not making enough enzyme polypeptide.", "The enzymes are made, so ribosomes are working."],
       ["The lysosomes are not acidic enough for the enzymes to work well.", ""],
       ["Secretory vesicles cannot fuse with the cell surface membrane.", "That step releases proteins from the cell. It does not break down material inside it."]],
      "Hydrolytic enzymes work in the acidic interior of a lysosome. If the enzymes are made and delivered, a less acidic interior would slow the breakdown of worn-out organelles.",
      ["The enzymes are made and delivered. What else do they need to work?"],
      "Read the paragraph on the Golgi and lysosomes, and find the conditions the enzymes work in.", ""), {id: "recap-lysosome"})
  ];
  recap.forEach(q => { q.reteach = q.reteach || "Read the route table again and find the first point where the protein would be missing."; });

  lesson.flow = [
    {type: "ask", id: "pre", heading: "", q: prior},
    {type: "input", key: "nucleus", heading: "The nucleus and nucleolus", explain: [0]},
    {type: "ask", id: "nuc", q: nucleus},
    {type: "input", key: "mito", heading: "Mitochondria", explain: [1]},
    {type: "set", id: "mito", qs: mito},
    {type: "input", key: "mito-micrograph", heading: "Find the cristae in a micrograph", paragraphs: ["The drawing shows the same mitochondrion as the micrograph. It has two membranes. The outer membrane runs round the edge. The inner membrane folds inwards to make cristae, seen as thin lines across it."],
      photos: [{src: "/assets/micrographs/hb-lung-mitochondrion-tem.webp", width: 640, height: 480, alt: "A grey electron microscope image of a lung cell. A long band crosses the picture, with many thin dark lines running across it.", source: "https://commons.wikimedia.org/wiki/File:Mitochondria_-_TEM.jpg", credit: "Louisa Howard", licence: "Public domain (author release)", licenceUrl: "https://commons.wikimedia.org/wiki/Template:PD-author", changes: "Converted to WebP; full original frame retained."}],
      afterTable: [{src: "/human-biology/f170-mitochondrion-cristae.svg", width: 320, height: 228, alt: "Drawing of the same mitochondrion. Labels point to a crista and to the outer membrane."}]},
    {type: "input", key: "er", heading: "Rough and smooth ER, and ribosomes", explain: [2]},
    {type: "ask", id: "er", q: er},
    {type: "input", key: "golgi", heading: "The Golgi and lysosomes", explain: [3], table: true},
    {type: "set", id: "trace", reteachInput: "golgi", heading: "Check the Golgi, then trace a secreted enzyme", intro: "Answer each question in turn. The first checks the Golgi. The next three follow a secreted enzyme through the cell and ask what follows when something changes.", qs: [Object.assign(golgi, {id: "golgi"}), ...trace]},
    {type: "set", id: "recap", heading: "Check the lesson", qs: recap},
    {type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();
