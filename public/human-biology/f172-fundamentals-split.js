/* F172 Fundamentals of genetics and Modes of inheritance were very long pages. This shares their
   teaching and questions out between shorter lessons, so there is time to think and check after each idea.
   Question ids are unchanged. Loads after the f172 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f172/a1"];
  const kit = window.KeystoneHumanFlowKit;
  if (!base || !base.flow || !kit) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name ||
    (name.startsWith("set:") && item.type === "set" && item.id === name.slice(4)) ||
    (name.startsWith("ask:") && item.type === "ask" && item.id === name.slice(4)))).filter(Boolean);
  const protein = kit.begin("f172/a1").mc("protein-order", "Recall", "Which shows the order in which a protein is made from a gene?", 2,
    "DNA is transcribed into mRNA, then mRNA is translated at a ribosome.",
    [["DNA is translated into mRNA, then mRNA is transcribed at a ribosome.", "Transcription makes the mRNA. Translation happens at the ribosome."],
     ["mRNA is transcribed into DNA, then DNA is translated at a ribosome.", "The DNA of the gene is the starting point."],
     ["DNA leaves the nucleus and is translated directly at a ribosome.", "DNA stays in the nucleus. The mRNA copy goes to the ribosome."]],
    "Transcription copies the gene into mRNA in the nucleus. Translation happens at a ribosome.",
    ["Which molecule carries the message out of the nucleus?"], "Read the second paragraph about DNA and protein synthesis.");

  // Each one-page lesson ends with a short written answer.
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  L["f172/a1.meiosis"] = lesson("Follow one pair of homologous chromosomes through meiosis, and explain how meiosis creates variation.",
    ["In meiosis I homologous chromosomes separate; in meiosis II sister chromatids separate.",
      "Crossing over and independent assortment give gametes different combinations of alleles.",
      "Random fertilisation adds further variation."],
    take(["input:meiosis", "set:meiosis", "input:variation", "ask:variation"]).concat(write("meiosis-write",
      "Explain how meiosis can give two gametes from the same person different combinations of alleles.",
      ["In meiosis I homologous chromosomes can swap sections (crossing over).", "Each pair separates independently of the other pairs (independent assortment)."],
      "Crossing over and independent assortment put alleles into new combinations in gametes.",
      "Think about what happens to each pair in meiosis I.", "Read the section on how meiosis creates variation.")));
  L["f172/a1.mitosis"] = lesson("Compare what daughter cells receive after mitosis and after meiosis.",
    ["In mitosis sister chromatids separate, so each daughter nucleus receives both homologous chromosomes.",
      "Mitosis makes genetically identical cells; meiosis does not.",
      "In meiosis I homologous chromosomes separate; in mitosis they do not pair up."],
    take(["input:mitosis", "set:recap", "ask:apply"]));
  L["f172/a1.dna"] = lesson("Describe how DNA is copied and used to make a protein, and why chromosome ends need protection.",
    ["A pairs with T and C pairs with G.", "A gene is transcribed into mRNA, which is translated into a polypeptide.",
      "Telomeres protect the ends of chromosomes and often shorten as cells divide."],
    take(["input:dna", "ask:dna-pair"]).concat([{ type: "ask", id: "protein-order", q: protein }], take(["input:telomeres", "ask:telomere-ends"]), write("protein-write",
      "Describe how a cell uses a gene to make a polypeptide.",
      ["In transcription the gene\u2019s base sequence is copied into mRNA in the nucleus.", "In translation a ribosome reads the mRNA three bases at a time.", "The matching amino acids are joined into a polypeptide."],
      "The gene is transcribed into mRNA, and the mRNA is translated at a ribosome.",
      "Name the two stages and say where each happens.", "Read the section on DNA and protein synthesis.")));
  L["f172/a1.expression"] = lesson("Explain why cells with the same genes can differ, and interpret measurements of gene expression.",
    ["Most nucleated body cells of one person contain the same genes but express different ones.",
      "Phenotype depends on genotype and environment.", "Compare mRNA per cell. A total from more cells can be higher even if each cell makes the same amount."],
    take(["input:expression", "ask:express", "input:message-level", "ask:message-evidence"]).concat(write("expression-write",
      "Explain why a skin cell and a pancreas cell from one person make different proteins.",
      ["Both cells contain the same genes.", "Different genes are expressed (switched on) in each type of cell."],
      "The cells have the same genes but express different ones.",
      "Do the two cells have different genes, or use different ones?", "Read the section on gene expression.")));
  base.goal = "Describe genes, alleles and homologous chromosomes.";
  base.takeHome = ["A gene is a region of DNA with a functional product; alleles are different versions of a gene.",
    "Homologous chromosomes carry the same genes in the same positions, but can carry different alleles.",
    "Chromosomes in body cells are in pairs, one from each parent."];
  base.flow = take(["ask:pre", "input:gene", "set:gene"]).concat(write("genes-write",
    "Explain the difference between a gene and an allele.",
    ["A gene is a region of DNA with a functional product.", "Alleles are different versions of the same gene."],
    "An allele is one version of a gene.",
    "Which one is a version of the other?", "Read the section on genes and alleles."));

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = { gene: "a1", meiosis: "a1.meiosis", variation: "a1.meiosis", mitosis: "a1.mitosis", dna: "a1.dna", telomeres: "a1.dna",
    expression: "a1.expression", "message-level": "a1.expression" };
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    const from = q.unit === "f172" && /^f172\/a1#([\w-]+)$/.exec(q.source || "");
    if (from && HOME[from[1]]) { q.catchup = HOME[from[1]]; taught.add(HOME[from[1]]); }
  });
  // Older questions without a source, so Reteach opens the lesson that teaches them.
  const OLDER = { "f172-w1": "a1.dna", "f172-gene": "a1", "f172-diagram-alleles": "a1", "ls-f172-a1-challenge": "a1.dna" };
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => { if (OLDER[q.id]) q.catchup = OLDER[q.id]; });
  taught.forEach(id => { L["f172/" + id].practice = false; });

  // Modes of inheritance, shared out the same way.
  const two = L["f172/a2"];
  if (!two || !two.flow) return;
  const flow2 = two.flow;
  const takeTwo = names => names.map(name => flow2.find(item => nameOf(item) === name ||
    ((name.startsWith("set:") || name.startsWith("ask:")) && item.type === name.slice(0, 3) && item.id === name.slice(4)))).filter(Boolean);
  const part = (goal, takeHome, flow) => Object.assign({}, two, { goal, takeHome, flow });
  L["f172/a2.patterns"] = part("Predict codominant and X-linked outcomes, and read a pedigree.",
    ["Codominant alleles are both expressed in a heterozygote.",
      "A male has one X chromosome, so one recessive X-linked allele is expressed.",
      "Test each pattern of inheritance against every generation of a pedigree."],
    takeTwo(["input:patterns", "ask:xlinked", "input:pedigree", "ask:pedigree"]).concat(write("patterns-write",
      "Explain why an X-linked recessive condition is more common in males than in females.",
      ["Males have only one X chromosome, so one recessive allele is expressed.", "Females have two X chromosomes and need two copies of the allele."],
      "One recessive allele is enough in a male, but a female needs two.",
      "How many X chromosomes does each sex have?", "Read the section on codominance and sex linkage.")));
  L["f172/a2.mutations"] = part("Describe gene mutations and chromosome changes, and read a karyotype.",
    ["A deletion or insertion of one base shifts the reading frame.",
      "A karyotype shows changes in chromosome number and large changes in structure.",
      "Small changes to a DNA sequence are too small to see in a karyotype."],
    takeTwo(["input:mutation", "ask:frameshift", "input:chromosomes", "ask:chromosome-bands"]).concat(write("mutations-write",
      "Explain why a karyotype can show trisomy 21 but not a single base substitution.",
      ["A karyotype lets the chromosomes be counted, so an extra chromosome 21 can be seen.", "A change to one base is far too small to see."],
      "An extra chromosome can be counted; one changed base cannot be seen.",
      "What can you count or see in the picture?", "Read the section on chromosome pictures.")));
  two.goal = "Use genotype, phenotype and a Punnett square to work out a probability.";
  two.flow = takeTwo(["ask:pre", "input:genotype", "set:genotype", "input:square", "set:square", "input:conditional", "set:recap", "ask:apply"]);

  const HOME2 = { genotype: "a2", square: "a2", conditional: "a2", patterns: "a2.patterns", pedigree: "a2.patterns", mutation: "a2.mutations", chromosomes: "a2.mutations" };
  const UNSOURCED = { "f172-w2": "a2", "f172-recessive": "a2", "f172-inheritance": "a2", "f172-carrier": "a2",
    "f172-codominant-transfer": "a2.patterns", "ls-f172-a2-challenge": "a2", "ls-f172-a2-challenge-2": "a2.patterns" };
  const taught2 = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f172") return;
    const from = /^f172\/a2#(\w+)$/.exec(q.source || "");
    const home = from ? HOME2[from[1]] : UNSOURCED[q.id];
    if (home) { q.catchup = home; taught2.add(home); }
  });
  taught2.forEach(id => { L["f172/" + id].practice = false; });
})();
