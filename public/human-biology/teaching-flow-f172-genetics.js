/* F172 genetics lessons (a1 to a4) as one page that alternates teaching and questions. Only the
   opening check is GCSE level. New questions are drafts for teacher review. */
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

  // ------------------------------------------------------------ a1 chromosomes, genes and alleles in division
  (function () {
    const k = kit.begin("f172/a1");
    if (!k) return;
    const { lesson, mc, fig } = k;

    const pre = mc("pre", "", "Where is most DNA found in a human cell?", 0,
      "In the nucleus, organised into chromosomes.",
      [["In the cytoplasm, free of any chromosomes.", "Most DNA is in the nucleus. It is organised into chromosomes."],
       ["In the ribosomes, joined to chains of protein.", "Ribosomes contain RNA and protein, not most of the cell’s DNA."],
       ["In the cell membrane, among the phospholipids.", "The cell membrane is a boundary, not the main store of DNA."]],
      "Most DNA is in the nucleus, organised into chromosomes. A small amount is also in mitochondria.",
      ["Think about the organelle that holds chromosomes."], "Read the opening question and its answer.");

    const gene = [
      mc("gene", "Recall", "Which statement describes a gene?", 1,
        "A region of DNA with a functional product.",
        [["A version of an allele that differs between people.", "An allele is a version of a gene."],
         ["A whole chromosome packaged with its proteins.", "A chromosome contains many genes."],
         ["A pair of chromosomes with matching genes.", "That describes a homologous pair."]],
        "A gene is a region of DNA with a functional product. Alleles are versions of a gene.",
        ["Is it a region of DNA, or a whole chromosome?"], "Go back to the definition of a gene."),
      mc("locus", "Apply", "Two homologous chromosomes carry R and r at the same position. What does this show?", 2,
        "The same gene is present, in two different versions.",
        [["Two different genes sit at the same position.", "The same position on homologous chromosomes holds the same gene."],
         ["The two chromosomes are identical copies.", "Identical copies are sister chromatids, and these carry different alleles."],
         ["One chromosome has mutated since replication.", "Homologous chromosomes are separate chromosomes. They can carry different alleles."]],
        "Homologous chromosomes carry the same genes in corresponding positions and can carry different alleles.",
        ["Compare the position and the allele."], "Go back to the definition of a gene."),
      mc("homologue", "Recall", "Which statement about homologous chromosomes is correct?", 3,
        "They carry the same genes in matching positions and can differ in alleles.",
        [["They are two sister chromatids joined at the centromere.", "Sister chromatids are copies of one chromosome."],
         ["They always carry exactly the same alleles as each other in every cell.", "Homologous chromosomes can carry different alleles."],
         ["They carry different genes in different positions.", "Homologous chromosomes carry the same genes in matching positions."]],
        "Homologous chromosomes carry the same genes in corresponding positions and can carry different alleles.",
        ["What is the same, and what can differ?"], "Go back to the definition of a gene.")
    ];

    const meiosis = [
      mc("meiosis-one", "Apply", "In the model, one cell receives the chromosome carrying R at the end of meiosis I. What is it made of?", 1,
        "Two joined R sister chromatids.",
        [["One R chromatid on its own.", "Sister chromatids stay joined until meiosis II."],
         ["An R chromatid joined to an r chromatid.", "Sister chromatids are copies, so they carry the same allele."],
         ["Two joined chromatids, one R and one r.", "Replication copies R to R and r to r."]],
        "In meiosis I the homologous chromosomes move apart, taking their joined sisters with them. Replication copied R into two joined R sister chromatids.",
        ["Replication copies each chromosome."], "Go back to the meiosis steps in the worked example."),
      mc("meiosis-two", "Predict", "What separates in meiosis II in this simplified example?", 0,
        "The sister chromatids of each chromosome.",
        [["The homologous chromosomes of each pair.", "Homologous chromosomes separated in meiosis I."],
         ["The R allele from the gene it belongs to.", "Alleles stay within their chromosomes during division."],
         ["The nucleus from the rest of the cell.", "The nuclear envelope is not what separates here."]],
        "In meiosis I the homologous chromosomes move apart. In meiosis II the sisters separate.",
        ["Which division separates homologous chromosomes?"], "Go back to the meiosis steps in the worked example."),
      mc("sisters", "Interpret", "Why do the two sister chromatids carry the same allele here?", 2,
        "DNA replication copied one chromosome into two, with no crossing over.",
        [["They came from two different parents and happen to carry the same allele.", "Sister chromatids come from one replicated chromosome."],
         ["Meiosis I changed one of them to match the other.", "Meiosis I separates homologous chromosomes. It does not change alleles."],
         ["They are homologous chromosomes from the same pair together.", "Homologous chromosomes are separate chromosomes, which can differ in alleles."]],
        "DNA replication copies each chromosome into a joined pair of sister chromatids. This example tracks a locus unaffected by crossing over.",
        ["What produced the two chromatids?"], "Go back to the meiosis steps in the worked example.")
    ];

    const recap = [
      mc("mitosis", "Apply", "A starting cell has one homologous chromosome carrying E and one carrying e. Sister chromatids separate, and each of two daughter nuclei receives both E and e. Which division fits?", 0,
        "Mitosis.",
        [["Meiosis I.", "In meiosis I the homologous chromosomes separate, so each cell gets only E or only e."],
         ["Meiosis II after a normal meiosis I.", "After normal meiosis I, a cell has only E or only e."],
         ["No division at all.", "Two daughter nuclei each receiving chromosomes means a division occurred."]],
        "In mitosis the sisters of each replicated chromosome separate, so each daughter nucleus receives both chromosomes.",
        ["Which chromosomes separated?"], "Go back to the mitosis step."),
      mc("pairing", "Compare", "Which feature distinguishes mitosis from meiosis I in this example?", 3,
        "In mitosis the homologous chromosomes do not pair up and separate as a pair.",
        [["In mitosis the homologous chromosomes pair up and then separate.", "That describes meiosis I."],
         ["In meiosis I the sister chromatids separate first.", "In meiosis I the homologous chromosomes separate."],
         ["In mitosis the daughter nuclei carry different alleles.", "Each daughter nucleus receives both R and r in mitosis."]],
        "In mitosis the two homologous chromosomes do not pair up and separate as a pair. The sisters separate, so each daughter nucleus receives both R and r.",
        ["What separates in each division?"], "Go back to the mitosis step."),
      mc("daughters", "Predict", "After mitosis of a cell with one R chromosome and one r chromosome, what does each daughter nucleus hold?", 1,
        "One R chromosome and one r chromosome.",
        [["Only the R chromosome, in one nucleus.", "Each daughter nucleus receives both chromosomes."],
         ["Two R chromosomes and no r chromosome.", "Each daughter receives one copy of each chromosome."],
         ["A mixed chromosome with both alleles on it.", "The R and r chromosomes remain separate chromosomes."]],
        "In mitosis the sisters of each replicated chromosome separate, so each daughter nucleus receives both R and r chromosomes.",
        ["Do daughter nuclei match the parent cell?"], "Go back to the mitosis step.")
    ];

    const apply = {
      prompt: "A cell has one homologous chromosome carrying R and one carrying r. Compare what each daughter cell receives after meiosis I with what each daughter nucleus receives after mitosis, and explain the difference.",
      points: ["After mitosis each daughter nucleus receives both an R chromosome and an r chromosome, because sister chromatids separate.",
        "After meiosis I each daughter cell receives only R or only r, as joined sister chromatids, because the homologous chromosomes separate.",
        "The difference arises because homologous chromosomes separate as a pair in meiosis I, whereas in mitosis they do not pair up and separate."],
      explanation: "In mitosis the sisters of each replicated chromosome separate, so both alleles go to each daughter nucleus. In meiosis I the homologous chromosomes separate, so each daughter cell gets one allele.",
      hints: ["Say which chromosomes separate in each division, then which alleles each cell receives."],
      reteach: "For each division, say what separates (homologous chromosomes or sister chromatids). Then say which alleles each daughter cell receives."
    };

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "gene", heading: "Genes, alleles and homologous chromosomes", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "gene", heading: "Name the gene and its alleles", reteachInput: "gene", qs: gene },
      { type: "input", key: "meiosis", table: true, heading: "Tracking one homologous pair through meiosis", review: [1, 2], paragraphs: [lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "meiosis", heading: "Follow the chromosomes", reteachInput: "meiosis", qs: meiosis },
      { type: "input", key: "mitosis", heading: "The same pair in mitosis", review: [3], paragraphs: [lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "mitosis", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a2 Punnett squares and conditional probability
  (function () {
    const k = kit.begin("f172/a2");
    if (!k) return;
    const { lesson, mc, fig } = k;

    const pre = mc("pre", "", "What does heterozygous mean?", 2,
      "Having different alleles of a gene, such as Rr.",
      [["Having two identical alleles of a gene, such as RR.", "That describes a homozygous genotype."],
       ["Having only one allele of a gene in the cell.", "A heterozygous person has two alleles, which differ."],
       ["Having a gene that does not produce a product.", "Heterozygous describes the alleles, not whether the gene works."]],
      "Heterozygous means having different alleles of a gene, such as Rr.",
      ["Are the two alleles the same, or different?"], "Read the opening question and its answer.");

    const genotype = [
      mc("phenotype", "Apply", "For this fictional trait, RR and Rr both give the dominant phenotype. What does this show?", 1,
        "Different genotypes can give the same phenotype.",
        [["The genotype and phenotype are the same thing.", "The genotype names alleles. The phenotype is an observable characteristic."],
         ["Rr must be a different phenotype from RR.", "Here both genotypes give the dominant phenotype."],
         ["The r allele has no effect in any cell.", "The r allele can still be passed on by a carrier."]],
        "Genotype names the alleles. Phenotype is an observable characteristic. One R allele gives the dominant phenotype.",
        ["What is observed, and what is carried?"], "Go back to the genotype and phenotype paragraph."),
      mc("carrier", "Apply", "A carrier with genotype Rr shows the dominant phenotype. What can it pass on?", 3,
        "Either the R allele or the recessive r allele.",
        [["Only the R allele, because it is dominant.", "A carrier can pass on the recessive r allele."],
         ["Only the r allele, because it is recessive.", "A carrier passes on R or r."],
         ["Neither allele, because the phenotype is dominant.", "Gametes carry one allele from the carrier’s pair."]],
        "A carrier with Rr can pass on the recessive r allele as well as the R allele.",
        ["How many alleles does a gamete get?"], "Go back to the genotype and phenotype paragraph.")
    ];

    const square = [
      mc("gametes", "Apply", "For Rr × Rr, what do the possible gametes from each parent carry?", 0,
        "Either R or r, one allele each.",
        [["Both R and r together in the same gamete.", "A gamete carries one allele of each gene."],
         ["Only R, because it is the dominant allele.", "Each parent can pass on R or r."],
         ["Only r, since the parents are carriers.", "Carriers can pass on R or r."]],
        "Put the possible gametes from each parent on the outside of the square. Each carries either R or r.",
        ["How many alleles per gamete?"], "Go back to the Punnett square steps."),
      mc("boxes", "Interpret", "The four boxes of the Rr × Rr square give RR, Rr, Rr and rr. Which statement is correct?", 2,
        "The four boxes are equally likely, so rr has probability 1/4.",
        [["Rr has probability 1/4 because it is the carrier.", "Rr appears in two of the four boxes, so it has probability 1/2."],
         ["RR has probability 1/2 because R is dominant.", "RR appears in one of four equally likely boxes."],
         ["rr cannot occur because both parents show the dominant phenotype.", "rr can occur when both parents are carriers."]],
        "Combine alleles. The four equally likely boxes give RR, Rr, Rr and rr.",
        ["Count the boxes of each genotype."], "Go back to the Punnett square steps.")
    ];

    const guided = [
      mc("two-r", "Calculate", "Use the worked cross. An offspring shows the dominant phenotype. What is the probability that it has two R alleles?", 1,
        "1/3",
        [["1/4", "That counts RR out of all four boxes. The dominant phenotype removes rr."],
         ["1/2", "1/2 is the chance of Rr among all four boxes, before the information is used."],
         ["2/3", "That is the probability that it is Rr, not RR."]],
        "Remove rr, which has the recessive phenotype. Of the three remaining outcomes, one is RR, so the probability is 1/3.",
        ["Remove the box that does not fit the information."], "Go back to the conditional carrier step."),
      mc("carrier-prob", "Calculate", "An offspring of Rr × Rr shows the dominant phenotype. What is the probability that it is a carrier?", 3,
        "2/3",
        [["1/2", "That uses the denominator of four. The dominant phenotype removes rr."],
         ["1/4", "That is the probability of one genotype among four boxes."],
         ["3/4", "That is the probability of the dominant phenotype, not of being a carrier."]],
        "If you know an offspring shows the dominant phenotype, remove rr. Two of the three remaining outcomes are Rr, so the probability is 2/3.",
        ["Which outcomes remain after removing rr?"], "Go back to the conditional carrier step."),
      mc("tt", "Calculate", "A recessive trait appears only in tt. In a cross between Tt and tt, an offspring does not show the trait. What is the probability it carries t?", 2,
        "1",
        [["1/2", "That is the probability of Tt among all offspring, before the information."],
         ["2/3", "That treats the cross as Tt × Tt, where tt is removed."],
         ["0", "The offspring must receive t from the tt parent."]],
        "The tt parent always passes on t. An offspring that does not show the trait must be Tt, so it carries t with probability 1.",
        ["What does the tt parent always pass on?"], "Go back to the conditional carrier step.")
    ];

    const apply = {
      prompt: "In a fictional trait, MM and Mm are purple and mm is white. For Mm × Mm, explain how to find the fraction of purple offspring that have genotype Mm and why the denominator is not four.",
      points: ["The square gives MM, Mm, Mm and mm, each equally likely.",
        "Purple offspring are MM and Mm, so mm is removed. Three outcomes remain and two are Mm, giving 2/3.",
        "The denominator is three, not four, because the information excludes the mm outcome."],
      explanation: "Use the information to remove mm, then count within what remains. Two of the three purple outcomes are Mm, so the fraction is 2/3.",
      hints: ["Which outcome does the information rule out?"],
      reteach: "List the four boxes, remove the outcome that the information excludes, and count within what remains."
    };

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "genotype", prior: true, heading: "Genotype and phenotype", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "genotype", heading: "Link alleles to characteristics", reteachInput: "genotype", qs: genotype },
      { type: "input", key: "square", table: true, heading: "Build the Punnett square", review: [1, 2], paragraphs: [lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "square", heading: "Read the square", reteachInput: "square", qs: square },
      { type: "input", key: "conditional", heading: "When information removes an outcome", review: [3], paragraphs: [lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "conditional", qs: guided },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 genetic tests and consent
  (function () {
    const k = kit.begin("f172/a3");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what each relative inherits from their parents, and what a test result covers. Then link the two.";

    const pre = mc("pre", "", "What is a genetic variant?", 1,
      "A difference in a DNA sequence.",
      [["A change to the shape of a whole chromosome only.", "A variant can be a small difference within a sequence."],
       ["A protein made from a gene in a cell.", "A protein is a gene product, not a difference in DNA."],
       ["A characteristic that can be seen in a person.", "That describes a phenotype, not a DNA difference."]],
      "A genetic variant is a difference in a DNA sequence. A test may look for selected variants.",
      ["Is it about DNA or something observed?"], "Read the opening question and its answer.");

    const tests = [
      mc("vus", "Interpret", "A result reports a variant of uncertain significance. What is a defensible interpretation?", 2,
        "A variant was detected, and its clinical significance remains uncertain.",
        [["It confirms that the person has the condition.", "A variant of uncertain significance does not confirm the condition."],
         ["The variant must be absent from the DNA of the person tested.", "The variant was detected, so it is present."],
         ["It shows that the variant is harmless to health.", "Uncertain significance does not mean it is harmless."]],
        "A test may identify a variant without establishing what effect it will have. Uncertain significance means the effect is unclear.",
        ["Was the variant found? Is its effect known?"], "Go back to the paragraph on what tests look for."),
      mc("scope", "Interpret", "A test looks only for variant A and does not detect it. Which statement is justified?", 0,
        "Variant A was not detected, but variant B outside the scope could be present.",
        [["Variants A and B are both shown to be absent from the whole sample.", "The test did not look for variant B."],
         ["The person cannot have any genetic condition.", "The test addresses only variant A."],
         ["The test result must have been a false result.", "A negative result is expected if A is absent."]],
        "The result only addresses variant A within the limits of the assay. Variant B outside the test’s scope could still be present.",
        ["What did the test look for?"], "Go back to the worked example."),
      mc("survey", "Compare", "How does a test that surveys a larger region differ from one that looks for selected variants?", 3,
        "It can find variants that were not chosen in advance.",
        [["It always shows what effect each variant has.", "A result may identify a variant without establishing its effect."],
         ["It can only find the variants chosen in advance.", "That describes a test for selected variants."],
         ["It removes the need to interpret the result.", "Results of any test still need careful interpretation."]],
        "Some tests look for selected variants. Others survey larger regions. A result may identify a variant without establishing what effect it will have.",
        ["Which test chooses its targets in advance?"], "Go back to the paragraph on what tests look for.")
    ];

    const consent = [
      mc("consent", "Recall", "Which statement describes informed consent for a genetic test?", 1,
        "Discussing the test, the possible results and their implications.",
        [["Agreeing to the test without discussing the results.", "Informed consent includes discussing results and their implications."],
         ["Telling relatives about the result before the person knows.", "Confidentiality needs care."],
         ["Receiving the result without any prior conversation.", "Consent comes before testing, with discussion."]],
        "Informed consent includes discussing the test, possible results and their implications.",
        ["What must be discussed before the test?"], "Go back to the paragraph on consent."),
      mc("relatives", "Evaluate", "A result may matter to relatives. What does this mean for handling it?", 3,
        "Confidentiality needs care, since the information may matter to relatives.",
        [["The result should be shared with every relative automatically at once.", "Confidentiality needs care, so sharing is not automatic."],
         ["The result has no relevance to anyone else.", "Genetic information may matter to relatives."],
         ["Relatives should be tested without consent.", "Each person has to give informed consent."]],
        "Genetic information may also matter to relatives, so confidentiality needs care.",
        ["Who else might the result affect?"], "Go back to the paragraph on consent.")
    ];

    const recap = [
      mc("negative-scope", "Evaluate", "A relative’s test for variant A is negative. Which statement is supported?", 2,
        "It addresses variant A in that sample only.",
        [["The relative cannot carry any variant at all.", "The test did not look for any other variant."],
         ["Every other relative must also test negative.", "Relatives can inherit different combinations of alleles."],
         ["The test proves the condition cannot occur.", "A negative result for A does not exclude other causes."]],
        "A test reports the tested person’s result for the variants covered.",
        ["What does the test cover?"], "Go back to the worked example."),
      mc("assay", "Interpret", "What does ‘within the limits of the assay’ tell you about a negative result?", 0,
        "It applies only to what the assay was designed to detect.",
        [["It applies to every variant anywhere in the genome.", "An assay detects only what it was designed to detect."],
         ["It shows that the sample was handled incorrectly.", "A limit describes scope, not a handling error."],
         ["It means that the result should be ignored.", "The result is valid for its scope."]],
        "That result only addresses variant A within the limits of the assay.",
        ["What can the assay detect?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "tests", heading: "What a genetic test can tell you", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "tests", heading: "Interpret a result", reteachInput: "tests", qs: tests },
      { type: "input", key: "consent", heading: "Consent and confidentiality", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "consent", heading: "Handle a result with care", reteachInput: "consent", qs: consent },
      { type: "input", key: "worked", heading: "A test for one variant", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a4 gene expression and gene therapy
  (function () {
    const k = kit.begin("f172/a4");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say which cells were reached, then how much protein they make and for how long. Then say why symptoms can remain.";

    const pre = mc("pre", "", "What is gene expression?", 0,
      "The use of a gene to make a functional product, such as protein.",
      [["The copying of the whole genome before a cell divides.", "That describes DNA replication."],
       ["The change of a gene into a different allele.", "A change in a gene is a mutation. Expression is the use of the gene."],
       ["The passing of a gene to the next generation.", "That describes inheritance."]],
      "Gene expression is the use of a gene to make a functional product such as RNA or protein.",
      ["Is it about copying DNA or using a gene?"], "Read the opening question and its answer.");

    const methods = [
      mc("missing", "Apply", "The new copy reaches a cell but is not expressed. What is missing?", 2,
        "Production of the functional gene product.",
        [["Delivery of the functional gene copy to the cell.", "The copy has reached the cell."],
         ["Inheritance of the copy by the next generation.", "Expression in the treated cell does not depend on inheritance."],
         ["A second copy of the gene inside the same cell.", "Another copy would not help if the gene is not expressed."]],
        "A gene copy has to be delivered and expressed. Here delivery happened, so what is missing is production of the functional gene product.",
        ["What did delivery achieve, and what has not happened?"], "Go back to the paragraph on gene therapy methods."),
      mc("methods", "Compare", "Which pair names two different approaches to gene therapy?", 1,
        "Supplying a functional copy, and editing DNA.",
        [["Supplying a functional copy, and replicating DNA.", "Replication is not a therapy approach."],
         ["Editing DNA, and passing the gene to children.", "Inheritance is not a therapy approach."],
         ["Changing expression, and removing every cell.", "Removing every cell is not a therapy approach."]],
        "Some approaches supply a functional copy. Others change expression or edit DNA.",
        ["Name two things a therapy can do to a gene."], "Go back to the paragraph on gene therapy methods."),
      mc("proportion", "Interpret", "Why does the proportion of target cells reached matter?", 3,
        "Improvement needs enough relevant cells to make sufficient protein.",
        [["Reaching a single cell always cures the disorder.", "Improvement depends on enough relevant cells."],
         ["Only the method of delivery decides the outcome for the patient.", "Delivery and the proportion of cells reached both matter."],
         ["Reaching more cells cannot change the outcome.", "More cells making protein can change the outcome."]],
        "Delivery and the proportion of target cells reached affect the outcome.",
        ["What must happen in enough cells?"], "Go back to the paragraph on gene therapy methods.")
    ];

    const model = [
      mc("copy", "Predict", "Treated target cells receive and express a functional copy. What may happen?", 0,
        "They may make more of the functional protein.",
        [["They will make less of the functional protein.", "A functional copy can add to protein production."],
         ["They will no longer need any gene product.", "The cells still need the functional product."],
         ["Their descendants are altered in every person.", "Somatic treatment affects treated cells."]],
        "If treated target cells receive and express a functional copy, they may make more of that protein.",
        ["What does expression produce?"], "Go back to the worked example."),
      mc("somatic", "Evaluate", "A somatic treatment alters body cells. Which statement is supported?", 2,
        "It affects treated cells rather than routinely altering inheritance.",
        [["It routinely changes the eggs and sperm cells of the person.", "Egg and sperm cells are separate from treated body cells."],
         ["It cannot affect any cell of the body.", "It affects the treated target cells."],
         ["It is inherited by every child of the person.", "Somatic treatment does not routinely alter inheritance."]],
        "Somatic treatment affects treated cells rather than routinely altering inheritance.",
        ["Which cells were treated?"], "Go back to the worked example."),
      mc("enough", "Predict", "A treatment makes four target cells each produce a small amount of protein. When is improvement likely?", 1,
        "When enough relevant cells make sufficient protein.",
        [["As soon as one cell makes any protein.", "Improvement depends on enough relevant cells."],
         ["Only when no cell is treated at all.", "Improvement needs treated cells."],
         ["When the protein is made for a very short time.", "Duration of expression matters too."]],
        "Improvement depends on whether enough relevant cells make sufficient protein.",
        ["How many cells, and how much protein?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "methods", heading: "Ways to change gene activity", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "methods", heading: "Name what is missing", reteachInput: "methods", qs: methods },
      { type: "input", key: "worked", heading: "From a gene copy to a tissue", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: model },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
