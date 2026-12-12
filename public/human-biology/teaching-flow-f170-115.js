/* F170 1.1.5 "Copying DNA and separating chromosomes" as one page that alternates input and
   questions. Only the opening check is GCSE level; every later question needs the specification
   content or a Level 3 use of it (progression standard, section 6). The counting questions use
   different chromosome numbers from the teaching diagram, so they cannot be answered by reading it.
   Saved answers are keyed by the explicit ids below. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.5"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (id, label, prompt, answer, options, explanation, hints, reteach) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {id, label, reteach});
  const interphase = lesson.activate[1];

  const pre = choice("pre", "", "During which phase of the cell cycle is DNA copied?", 1,
    [["G1", "In G1 the cell grows and makes proteins. The DNA is copied later."],
     ["S phase", ""],
     ["G2", "In G2 the cell continues preparing for division. The DNA has already been copied."],
     ["Prophase", "Prophase is the first stage of mitosis. The DNA was copied earlier, in S phase."]],
    "DNA is copied during S (synthesis) phase of interphase. The cell then prepares for division in G2.",
    ["The S stands for synthesis."], interphase);

  const chromosome = choice("chrom", "Recall", "Which description fits one replicated chromosome?", 0,
    [["Two sister chromatids joined at the centromere region, with two DNA molecules.", ""],
     ["Two chromosomes joined at the centromere region, with two DNA molecules.", "The sister chromatids are still one chromosome until they separate."],
     ["One chromatid containing one DNA molecule.", "That is a chromosome before S phase. A replicated chromosome has two chromatids."],
     ["One DNA molecule folded into two chromatids.", "Each chromatid has its own DNA molecule, so there are two after replication."]],
    "After S phase a chromosome has two sister chromatids held together around the centromere region. It is still one chromosome, and it has two DNA molecules.",
    ["Count the chromatids, then count the DNA molecules in each."],
    "Read the first paragraph and look at the labelled sister chromatids in the photograph and diagram.");

  const count = [
    choice("count-s", "Apply", "A model body cell has six chromosomes before S phase. After S phase, how many chromosomes and how many DNA molecules does it have?", 2,
      [["12 chromosomes, 12 DNA molecules", "Replication doubles the DNA, but the sister chromatids stay joined. The chromosomes are still six."],
       ["6 chromosomes, 6 DNA molecules", "S phase copies the DNA, so there are more DNA molecules than before."],
       ["6 chromosomes, 12 DNA molecules", ""],
       ["12 chromosomes, 24 DNA molecules", "Each chromosome has two DNA molecules after replication. There is no further doubling."]],
      "Replication gives each of the six chromosomes two sister chromatids. There are still six chromosomes, with 12 DNA molecules.",
      ["Count chromosomes by their centromere regions, and DNA molecules by the chromatids."],
      "Go back to the paragraph about replicated chromosomes."),
    choice("count-dna", "Link", "A cell has 8 units of DNA in G1. How much DNA does it contain in G2, and in each daughter cell after mitosis and cytokinesis?", 0,
      [["16 in G2; 8 in each daughter", ""],
       ["16 in G2; 16 in each daughter", "The 16 units are shared between the two daughter cells, so each receives half."],
       ["8 in G2; 4 in each daughter", "DNA is copied in S phase, before division, so there are 16 units in G2."],
       ["16 in G2; 4 in each daughter", "Each daughter cell receives one copy of each chromosome, which is 8 units, not 4."]],
      "S phase doubles the DNA from 8 to 16 units. Mitosis and cytokinesis share the copies equally, so each daughter cell has 8 units, the same as the original G1 cell.",
      ["When does the DNA content double, and when does it halve?"],
      "Go back to the interphase paragraph and the counting diagram.")
  ];

  const stage = choice("stage", "Recall", "Which event marks the start of anaphase?", 1,
    [["The chromosomes align across the equator of the cell.", "That is metaphase, which comes before anaphase."],
     ["Sister chromatids separate into daughter chromosomes.", ""],
     ["Nuclei re-form around the two sets of chromosomes.", "That is telophase, which follows anaphase."],
     ["Spindle fibres attach at the centromere regions.", "Attachment happens earlier, after the nuclear envelope has broken down."]],
    "In anaphase the sister chromatids separate. Each is now a daughter chromosome and is pulled towards one end of the cell.",
    ["Think about what happens to the sister chromatids."],
    "Read the paragraph about the stages of mitosis and follow the diagram.");

  const stages = [
    choice("ana-count", "Apply", "A model body cell has six chromosomes before S phase. How many chromosomes does it contain just after sister chromatids separate in anaphase, before cytokinesis?", 3,
      [["6", "Six was the number before S phase. Each separated chromatid is now a daughter chromosome, so there are more."],
       ["24", "There are 12 chromatids, not 24. Each separated chromatid counts as one daughter chromosome."],
       ["3", "The cell has not halved. Each daughter cell will receive six chromosomes after division."],
       ["12", ""]],
      "Before separation there are six replicated chromosomes, each with two sister chromatids. After separation each chromatid is a chromosome, so the cell briefly has 12, six at each end.",
      ["How many chromatids were there before they separated?"],
      "Go back to the paragraph on anaphase: each separated chromatid is now a daughter chromosome."),
    choice("ana-drug", "Predict", "A drug stops spindle fibres attaching to the centromere regions. Which part of mitosis can no longer be completed?", 2,
      [["Chromosomes can no longer condense during prophase.", "Condensation takes place in prophase, before the spindle fibres attach."],
       ["The nuclear envelope can no longer break down.", "Spindle fibres attach after the nuclear envelope has broken down, so breakdown is not prevented."],
       ["Chromosomes cannot align or be separated in anaphase.", ""],
       ["DNA can no longer be copied during S phase.", "S phase is before mitosis and does not involve the spindle."]],
      "Spindle fibres attach at the centromere regions and move the chromosomes. Without attachment the chromosomes cannot align at the equator, and the sister chromatids cannot be pulled apart.",
      ["What do the spindle fibres do once they attach?"],
      "Read the paragraph on the stages again, from prophase to anaphase.")
  ];

  const cytokinesis = choice("cyto", "Recall", "Which row correctly describes cytokinesis?", 1,
    [["Divides the nucleus; an animal cell forms a cell plate.", "Mitosis divides the nucleus. A cell plate forms in plant cells."],
     ["Divides the cytoplasm; an animal cell forms a cleavage furrow.", ""],
     ["Divides the cytoplasm; a plant cell forms a cleavage furrow.", "A plant cell forms a cell plate. An animal cell forms a cleavage furrow."],
     ["Divides the nucleus; a plant cell forms a cell plate.", "Mitosis divides the nucleus. Cytokinesis divides the cytoplasm."]],
    "Mitosis divides the nucleus and cytokinesis divides the cytoplasm. An animal cell forms a cleavage furrow and a plant cell forms a cell plate.",
    ["Which structure divides the nucleus, and which divides the cytoplasm?"],
    "Read the paragraph on cytokinesis and compare the animal and plant cells in the diagram.");

  const marrow = [
    choice("marrow-evidence", "Interpret", "A marrow cell's DNA content doubles. Later, two nuclei are visible inside a single cell boundary. What has happened?", 0,
      [["The DNA has been copied and the nucleus has divided, but not the cell.", ""],
       ["DNA replication alone has produced the two nuclei in the cell.", "S phase copies DNA. The two sets must then be separated into nuclei by mitosis."],
       ["Two daughter cells now exist, because two nuclei are visible.", "There is only one cell boundary, so the cytoplasm has not yet divided."],
       ["Mitosis has not started, because a nucleus is still present.", "Two nuclei show that the nucleus has already divided. Cytokinesis has not yet followed."]],
      "Count nuclei and cell boundaries separately. DNA copying comes first, then division of the nucleus, then division of the cytoplasm.",
      ["Which evidence concerns DNA, which a nucleus and which a whole cell?"],
      "Read the paragraph on mitosis and cytokinesis. Separate dividing the nucleus from dividing the cell."),
    choice("marrow-red", "Link", "Early erythroblasts in marrow can divide, but mature erythrocytes cannot enter mitosis. Which explanation is best?", 3,
      [["Mature erythrocytes are resting in G0 and re-enter mitosis when more red cells are needed.", "Mature human erythrocytes have lost their nucleus, so they cannot re-enter mitosis. New red cells come from dividing precursors in the marrow."],
       ["Haemoglobin prevents a spindle from forming.", "Haemoglobin carries oxygen. The barrier is the missing nucleus, which means there are no chromosomes."],
       ["Mature erythrocytes divide by cytokinesis alone, without mitosis.", "Cytokinesis follows mitosis. With no nucleus there is no mitosis to complete."],
       ["Mature erythrocytes have no nucleus, so there are no chromosomes to copy or separate.", ""]],
      "A mature human erythrocyte has lost its nucleus and so has no chromosomes. Dividing precursors in the marrow replace the red cells that wear out.",
      ["What is missing from a mature red cell that mitosis needs?"],
      "Read the end of the cytokinesis paragraph and look at the diagram of the red cell lineage.")
  ];

  const recap = [
    choice("recap-late", "Interpret", "A cell has two separate groups of chromosomes at opposite ends, a furrow narrowing its middle, and nuclear envelopes re-forming around each group. Which stage fits best?", 2,
      [["Late anaphase", "In anaphase the nuclear envelope has not yet re-formed around the two groups."],
       ["Metaphase", "In metaphase the chromosomes are aligned at the equator, not at opposite ends."],
       ["Telophase", ""],
       ["Prophase", "In prophase the chromosomes condense and the nuclear envelope breaks down."]],
      "Nuclei re-forming around the two groups marks telophase, and the narrowing furrow shows the cytoplasm dividing in cytokinesis.",
      ["Which stage has nuclei re-forming?"],
      "Read the paragraph on the stages and compare the later stages in the diagram."),
    choice("recap-limits", "Evaluate", "A single micrograph shows a cell with a rounded nucleus and no visible chromosomes. Which conclusion is justified?", 1,
      [["It is in S phase, because its DNA looks diffuse and spread out.", "A diffuse nucleus does not show that DNA is being copied. Evidence of DNA synthesis would be needed."],
       ["It is in interphase, but one image cannot show whether it is in G1, S or G2.", ""],
       ["It is in prophase, because the nucleus has not yet broken down.", "In prophase the chromosomes condense and become visible. None can be seen here."],
       ["It cannot be a dividing cell, because no chromosomes are visible.", "Chromosomes are too diffuse to see in interphase, in cells that do divide."]],
      "Chromosomes are usually too diffuse to distinguish in an interphase nucleus. A single image shows interphase but cannot place the cell in G1, S or G2.",
      ["What can and cannot be seen in an interphase nucleus?"],
      "Read the paragraph on interphase at the start of the lesson.")
  ];

  const apply = lesson.apply;
  apply.reteach = "Use the positions of the stained structures. A claim about copying DNA would need evidence of DNA synthesis, which one image does not show.";

  lesson.flow = [
    {type: "ask", id: "pre", heading: "Check your prior understanding", q: pre},
    {type: "input", key: "chrom", visual: true, prior: true, heading: "Interphase and chromosomes", paragraphs: [interphase], explain: [0]},
    {type: "ask", id: "chrom", q: chromosome},
    {type: "set", id: "count", heading: "Count chromosomes and DNA", reteachInput: "chrom", qs: count},
    {type: "input", key: "mitosis", heading: "Mitosis", explain: [1]},
    {type: "ask", id: "stage", q: stage},
    {type: "set", id: "stages", heading: "Apply the stages", reteachInput: "mitosis", qs: stages},
    {type: "input", key: "cyto", heading: "Cytokinesis, and cells that cannot divide", explain: [2]},
    {type: "ask", id: "cyto", q: cytokinesis},
    {type: "set", id: "marrow", heading: "Cells that divide, and cells that cannot", reteachInput: "cyto", qs: marrow},
    {type: "set", id: "recap", heading: "Check the lesson", qs: recap},
    {type: "ask", id: "apply", heading: "Try it yourself", q: apply}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();

/* DNA foundations: keep the existing staged-check ids when placing teaching and practice on
   one page. The main division lesson above retains every existing flow and question key. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.5.dna"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (id, label, prompt, answer, options, explanation, hints, reteach) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {id, label, reteach});
  const gene = choice("gene-context", "Apply",
    "A researcher compares a DNA sequence carrying information for one protein with a person's complete DNA set. Which description distinguishes them?", 2,
    [["The sequence is a genome; the complete set is one gene.", "This reverses the scale: a gene is a sequence within the genome."],
     ["Both are genes, because both contain DNA bases.", "Containing bases does not make the complete DNA set a single gene."],
     ["The sequence is a gene; the complete set is the genome.", ""],
     ["The complete set contains only genes, with no other DNA.", "The genome also includes DNA outside genes."]],
    "A gene carries information for a functional product, such as this protein. The genome is the complete DNA set and includes genes and other DNA.",
    ["Compare a sequence carrying one set of instructions with the complete set."],
    "Return to the paragraph distinguishing genes from the genome.");
  const project = Object.assign(T.written(
    "A team uses the human reference genome to investigate a condition. Explain one way the reference can help, and why having a reference does not guarantee a treatment for every person with the condition.",
    ["The reference supports comparisons that help locate or investigate genes associated with the condition.",
     "Understanding an association can support research into tests or treatments, but does not itself demonstrate a successful treatment.",
     "People's DNA and other influences on health vary; a reference is not an identical genome shared by everyone."],
    "Comparing sequences with a reference can help researchers investigate genes associated with a condition. This is a starting point for research: it does not establish that a proposed treatment works or is suitable for every person. Accept another relevant use of the reference, linked to a sound limitation; all three illustrative points are not compulsory.",
    ["Distinguish a research resource from evidence that a treatment works."]),
    {id: "project-context", label: "Explain", reteach: "Return to the paragraph on what the Human Genome Project provides and what it cannot guarantee."});
  Object.assign(lesson.guided, {id: "guided", label: "Apply", reteach: "Match each base with its complementary partner using the worked example."});
  Object.assign(lesson.apply, {id: "apply", label: "Explain", reteach: "Trace how each original strand guides a new complementary strand."});
  Object.assign(lesson.followup, {id: "followup", label: "Link", reteach: "Follow one original strand into a copied DNA molecule."});
  lesson.flow = [
    {type: "input", key: "pairing", heading: "How are the strands joined?", explain: [0, 1]},
    {type: "input", key: "template-model", heading: lesson.modelTitle, paragraphs: lesson.model},
    {type: "ask", id: "guided", q: lesson.guided},
    {type: "input", key: "gene-genome", heading: "A gene within a genome", explain: [2]},
    {type: "ask", id: "gene-context", q: gene},
    {type: "input", key: "copying", heading: "How does pairing preserve information?", explain: [3]},
    {type: "ask", id: "apply", heading: "Explain it independently", q: lesson.apply},
    {type: "ask", id: "followup", q: lesson.followup},
    {type: "input", key: "genome-project", heading: "What can a reference genome help us do?", explain: [4]},
    {type: "ask", id: "project-context", heading: "Use the idea in research", q: project}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.5.dna"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-dna-copy-transfer", "Apply: DNA copying"]];
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/1.1.5.dna"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-genome-reference-use", "Apply: genome-reference evidence"]];
})();
