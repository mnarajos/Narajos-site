/* F172 Fundamentals of genetics was one very long page. This shares its existing teaching and
   questions out between shorter lessons, so there is time to think and check after each idea.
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

  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  L["f172/a1.meiosis"] = lesson("Follow one pair of homologous chromosomes through meiosis, and explain how meiosis creates variation.",
    ["In meiosis I homologous chromosomes separate; in meiosis II sister chromatids separate.",
      "Crossing over and independent assortment give gametes different combinations of alleles.",
      "Random fertilisation adds further variation."],
    take(["input:meiosis", "set:meiosis", "input:variation", "ask:variation"]));
  L["f172/a1.mitosis"] = lesson("Compare what daughter cells receive after mitosis and after meiosis.",
    ["In mitosis sister chromatids separate, so each daughter nucleus receives both homologous chromosomes.",
      "Mitosis makes genetically identical cells; meiosis does not.",
      "In meiosis I homologous chromosomes separate; in mitosis they do not pair up."],
    take(["input:mitosis", "set:recap", "ask:apply"]));
  L["f172/a1.dna"] = lesson("Describe how DNA is copied and used to make a protein, and why chromosome ends need protection.",
    ["A pairs with T and C pairs with G.", "A gene is transcribed into mRNA, which is translated into a polypeptide.",
      "Telomeres protect the ends of chromosomes and often shorten as cells divide."],
    take(["input:dna", "ask:dna-pair"]).concat([{ type: "ask", id: "protein-order", q: protein }], take(["input:telomeres", "ask:telomere-ends"])));
  L["f172/a1.expression"] = lesson("Explain why cells with the same genes can differ, and interpret measurements of gene expression.",
    ["Cells of one person have the same genes but switch on different ones.",
      "Phenotype depends on genotype and environment.", "Equal numbers of cells must be compared when measuring mRNA."],
    take(["input:expression", "ask:express", "input:message-level", "ask:message-evidence"]));
  base.goal = "Describe genes, alleles and homologous chromosomes.";
  base.takeHome = ["A gene is a region of DNA with a functional product; alleles are different versions of a gene.",
    "Homologous chromosomes carry the same genes in the same positions, but can carry different alleles.",
    "Chromosomes in body cells are in pairs, one from each parent."];
  base.flow = take(["ask:pre", "input:gene", "set:gene"]);

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = { gene: "a1", meiosis: "a1.meiosis", variation: "a1.meiosis", mitosis: "a1.mitosis", dna: "a1.dna", expression: "a1.expression" };
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    const from = q.unit === "f172" && /^f172\/a1#(\w+)$/.exec(q.source || "");
    if (from && HOME[from[1]]) { q.catchup = HOME[from[1]]; taught.add(HOME[from[1]]); }
  });
  taught.forEach(id => { L["f172/" + id].practice = false; });
})();
