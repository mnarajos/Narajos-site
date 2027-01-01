/* F172 Learn additions. The F172 Revise questions (knowledge-revise-f172.js) test specification
   content that the one-page F172 lessons did not teach. Rather than drop those questions, this file
   adds the missing teaching to each lesson: an input, then a check, inserted before the lesson's
   final written question. See docs/human-biology-curriculum/f172-learn-gaps.md.
   Only the opening check of a lesson is GCSE level; these checks are Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const L = window.KeystoneHumanLessons;
  if (!kit || !L) return;

  function add(key, items) {
    const lesson = L[key];
    if (!lesson?.flow) return;
    const k = kit.begin(key);
    const built = items(k.mc);
    const last = lesson.flow.length - 1;
    lesson.flow.splice(last, 0, ...built);
  }
  const fig = (file, height, alt, caption) => ({ src: "/human-biology/" + file + ".svg", width: 280, height, compact: true, alt, caption });
  const FIGS = {
    dna: [fig("f172-base-pairing", 330, "DNA strands A T G C and T A C G pair base by base. Messenger RNA copied from the bottom strand reads A U G C.", "A pairs with T and C pairs with G. In transcription the template strand is copied into mRNA, with U in place of T.")],
    patterns: [fig("f172-x-linked-cross", 340, "A Punnett square of a carrier mother and an unaffected father. The two possible son genotypes are unaffected or affected; each son has a 1 in 2 chance of being affected.", "Sons receive their X from their mother, so half of this couple's sons are expected to be affected.")],
    mutation: [fig("f172-substitution-insertion", 350, "TAC CGA TTG becomes TAC CTA TTG after a substitution, changing one codon, and TAC GCG ATT G after an insertion, changing every later codon.", "A substitution changes one codon at most. Inserting or deleting one base shifts the reading frame.")],
    variation: [fig("f172-crossing-over", 358, "Homologous chromosomes A B and a b swap matching sections, giving A b and a B. Each pair also lines up independently, so 23 pairs give over 8 million kinds of gamete.", "Crossing over and independent assortment produce genetic variation in gametes.")],
    pedigree: [fig("f172-pedigree-patterns", 480, "Two pedigrees. Unaffected parents with an affected daughter fit recessive inheritance. An affected father whose affected children each have an affected parent fits dominant inheritance.", "Use several clues together: one family can fit more than one pattern.")],
    vectors: [fig("f172-viral-vector", 440, "A modified virus carrying a healthy gene binds to a target cell and releases the gene inside. The gene reaches the nucleus, and a ribosome makes a protein.", "1: a modified virus carries the healthy gene. 2: it binds to the target cell and releases the gene inside. 3: the gene reaches the nucleus. 4: the cell uses the gene to make a protein at a ribosome.")],
    crispr: [fig("f172-crispr", 362, "A guide molecule bound to an enzyme finds a chosen DNA sequence. The enzyme cuts both strands of the DNA. The cell repairs the cut, leaving a changed section.", "1: the guide molecule finds the chosen sequence. 2: the enzyme cuts the DNA there. 3: the cell repairs the cut, and this can change the gene.")],
    delivery: [fig("f172-in-vivo-ex-vivo", 360, "In vivo therapy treats cells inside the body. Ex vivo therapy removes cells, treats and checks them, then returns them.", "Ex vivo lets cells be checked before they are returned. Both treat body cells, so the change is not inherited.")]
  };
  const PHOTOS = {
    chromosomes: () => [{ src: "/assets/own-photos/bank/own-024-chromosome-spreads.webp", width: 860, height: 530, compact: true,
      alt: "Stained human cells seen with a microscope, with a measuring scale across the view. Most cells show a round purple nucleus. In three places a cluster of small, separate purple rods and X shapes can be seen: the chromosomes of a dividing cell, spread out.",
      caption: "A human chromosome preparation. Find the three clusters of separate chromosomes. The round purple shapes are nuclei of cells that were not dividing.",
      source: "/terms/", credit: "Author's own photograph", licence: "Used by the author", licenceUrl: "/terms/", changes: "Cropped" }].concat(window.KeystoneCourseworkPhotos?.karyotype || [], [{ src: "/assets/own-photos/human-female-chromosome-spread.webp", width: 1280, height: 904, compact: true,
      alt: "Many short and long purple rods, the chromosomes of one human cell, spread apart on a pale background. Some overlap and they are not arranged in order.",
      caption: "Chromosomes from a woman or girl with Down syndrome, who has an extra copy of chromosome 21. You cannot pick out the extra copy in this spread. A karyotype, which sorts the chromosomes by size and banding pattern, is needed to show it.",
      source: "/terms/", credit: "Author's own photograph", licence: "Used by the author", licenceUrl: "/terms/", changes: "Cropped" }]),
    expression: () => [].concat(window.KeystoneCourseworkPhotos?.rabbitKits || [])
  };
  const input = (key, heading, paragraphs) => Object.assign({ type: "input", key, heading, paragraphs }, FIGS[key] ? { figures: FIGS[key] } : {}, PHOTOS[key] ? { photos: PHOTOS[key] } : {});
  const ask = (id, q) => ({ type: "ask", id, q });

  // ------------------------------------------------------------ a1 fundamentals
  add("f172/a1", mc => [
    input("dna", "DNA, replication and protein synthesis", [
      "DNA is made of two strands held together by pairs of bases. Adenine (A) pairs with thymine (T), and cytosine (C) pairs with guanine (G). Because pairing is complementary, each strand can act as a template when DNA is copied before a cell divides.",
      "A gene's base sequence codes for a polypeptide. In transcription, the sequence of a gene is copied into messenger RNA (mRNA) in the nucleus. RNA uses uracil (U) in place of thymine. In translation, ribosomes read the mRNA three bases at a time and join the matching amino acids into a polypeptide."
    ]),
    ask("dna-pair", mc("dna-pair", "Apply", "One DNA strand reads GATC. Which sequence is on the complementary strand?", 1,
      "CTAG",
      [["GATC", "The complementary strand pairs each base with its partner, so it is not a copy of the same sequence."],
       ["CUAG", "Uracil is found in RNA. DNA uses thymine opposite adenine."],
       ["TCGA", "Pair the bases one by one in order: G with C, A with T, T with A, C with G."]],
      "G pairs with C, A with T, T with A and C with G, giving CTAG.",
      ["Pair each base with its partner in turn."], "Read the first paragraph on base pairing.")),
    input("telomeres", "Why do the ends of chromosomes need protection?", [
      "A human nuclear chromosome is a linear DNA molecule. At each end is a telomere, a stretch of repeated DNA associated with protective proteins. The protected end is kept distinct from a broken DNA strand. This helps prevent chromosomes joining end to end.",
      "When DNA is copied, the very ends can be difficult to copy completely. In many body cells the telomeres shorten over successive divisions. Losing some repeated DNA initially leaves neighbouring genes intact. If the telomeres become too short to protect the ends, the cell may stop dividing.",
      "Telomeres often shorten with age in dividing tissues. Cells in different tissues have different division histories, so a single telomere length cannot give someone's exact age."
    ]),
    ask("telomere-ends", mc("telomere-ends", "Interpret", "Two samples from one person have different average telomere lengths. What could explain the difference?", 1,
      "The cells have undergone different numbers of divisions.",
      [["The shorter ends show that the cells have fewer chromosomes.", "An end can shorten while the number of chromosomes stays the same."],
       ["The longer ends show that every chromosome carries extra genes.", "Telomere length can vary through the number of DNA repeats at the ends."],
       ["The shorter ends show that all the nearby genes have been lost.", "Loss of some telomere repeats can leave the neighbouring genes intact."]],
      "Different histories of cell division could account for different lengths. The lengths alone do not establish how often either cell population divided.",
      ["What happens to the ends of chromosomes in many dividing body cells?"], "Review how repeated DNA protects chromosome ends.")),
    input("expression", "Gene expression and environment", [
      "Almost every body cell contains the same genes, but different cell types switch on different genes. Gene expression uses the information in a gene to make its product. For a protein-coding gene this involves transcription and translation. Gene regulation controls when and how much product is made. This lets specialised cells make proteins suited to their functions.",
      "Phenotype depends on genotype and environment together. Identical twins share the same alleles, yet differences in diet, activity or exposure can make their phenotypes differ.",
      "Environment can also affect a protein already made. In Himalayan rabbits, a temperature-sensitive enzyme works more effectively in cooler skin. Darker fur shows a difference in pigment production. Fur colour alone cannot tell us how much of the enzyme’s mRNA was present."
    ]),
    input("message-level", "How can we measure expression?", [
      "A cell can respond to a signal by changing the amount of mRNA for a particular protein. For example, in cells that make the hormone erythropoietin, a fall in oxygen supply can increase expression of its gene. The kidneys release this hormone into the blood. It stimulates the bone marrow to make more red blood cells, increasing the blood’s capacity to carry oxygen.",
      "To compare expression, measure the amount of the gene’s mRNA in comparable samples. Suppose equal numbers of the same type of cell give 4 units of mRNA before a signal and 12 units afterwards. The later sample has three times as much message per cell on average."
    ]),
    ask("message-evidence", mc("message-evidence", "Interpret", "Equal numbers of cells from one tissue give 8 units of a gene’s mRNA in sample A and 4 units in B. Which conclusion follows from these measurements?", 1,
      "Sample A has twice as much of this message per cell on average.",
      [["Sample A has twice as many copies of the DNA gene per cell.", "The measurement is of mRNA. Gene copy number was not measured."],
       ["Every cell in sample A has exactly twice as much message as every cell in B.", "A total from many cells gives an average and does not show the variation between cells."]],
      "⟦8|4⟧ = 2. With equal cell numbers, the mean amount of this mRNA per cell is twice as high in A.",
      ["Which molecule did the investigation measure?"], "Return to the two samples in the worked example.")),
    ask("express", mc("express", "Link", "Skin cells make keratin and do not make insulin, although they contain the insulin gene. Which explanation is correct?", 2,
      "The insulin gene is not expressed in skin cells.",
      [["Skin cells have lost the insulin gene during development.", "Specialised cells keep almost all their genes. They differ in which genes they express."],
       ["Skin cells have a different allele of the insulin gene from pancreas cells.", "Cells of one person carry the same alleles. The difference is expression, not alleles."],
       ["Insulin is made in every cell but broken down in skin.", "Only cells that express the gene make insulin."]],
      "The gene is present but switched off. Specialised cells differ in which genes are expressed.",
      ["Does the cell lack the gene, or not use it?"], "Read the paragraph on gene expression.")),
    input("variation", "How meiosis creates variation", [
      "In meiosis I, homologous chromosomes pair up and can exchange sections. This crossing over makes new combinations of alleles on a chromosome. Each pair then lines up and separates independently of the other pairs, so gametes can receive different mixtures of chromosomes from the mother and the father. This is independent assortment.",
      "Random fertilisation then joins any one sperm with any one egg, adding further variation between siblings."
    ]),
    ask("variation", mc("variation", "Link", "Why can two children of the same parents carry different combinations of alleles?", 0,
      "Crossing over and independent assortment produce genetic variation in gametes.",
      [["Mitosis in the parents shuffles the alleles in every body cell.", "Mitosis gives identical cells. The shuffling happens when gametes form by meiosis."],
       ["Each child receives every allele carried by both parents.", "Each gamete carries one allele of each gene, so children receive half of each parent's alleles."],
       ["Alleles change at random every time a child is born.", "Variation comes mainly from recombining existing alleles, not from new changes each birth."]],
      "Crossing over and independent assortment in meiosis produce different combinations of alleles in gametes, and random fertilisation combines them.",
      ["Which events in meiosis I mix the alleles?"], "Read the paragraph on meiosis and variation."))
  ]);

  // ------------------------------------------------------------ a2 modes of inheritance
  add("f172/a2", mc => [
    input("patterns", "Codominance and sex linkage", [
      "When two alleles are codominant, both are expressed in a heterozygote. Blood group AB is an example: a person with alleles for A and B makes both A and B antigens.",
      "If both parents have group AB, each can pass on A or B. The four equally likely combinations are AA, AB, BA and BB. AB and BA describe the same genotype, so half the children are expected to express both antigens.",
      "Genes on the X chromosome are sex-linked. Males (XY) have one X chromosome, so a single recessive X-linked allele is expressed. Females (XX) need two copies, and with one copy they are usually unaffected carriers. This is why X-linked recessive conditions, such as red–green colour blindness, are more common in males."
    ]),
    ask("xlinked", mc("xlinked", "Apply", "A carrier mother (XᴿXʳ) and an unaffected father (XᴿY) have a son. What is the chance that he has the X-linked recessive condition?", 1,
      "1 in 2",
      [["1 in 4", "That is the chance for any child. For a son, he gets his X from his mother, so the chance is half."],
       ["0, because only mothers can be affected", "Sons inherit their single X from their mother and can be affected."],
       ["1, because every son is affected", "The mother can pass either Xᴿ or Xʳ, so it is not certain."]],
      "A son receives Y from his father and one of his mother's two X chromosomes, so the chance of Xʳ is 1 in 2.",
      ["Which parent gives a son his X chromosome?"], "Read the paragraph on sex linkage.")),
    input("pedigree", "Reading a pedigree", [
      "A pedigree is a family tree showing who has a condition. In autosomal dominant inheritance, affected people usually have an affected parent, so the condition can appear in successive generations. In autosomal recessive inheritance, two unaffected carriers can have an affected child, so the condition can skip a generation.",
      "Look at several generations and test whether a pattern fits all of them. In a simple pedigree model, a dominant disorder allele shows its effect in everyone who inherits it. A new mutation can also explain a real case with no affected parent.",
      "In the top diagram, two unaffected parents have an affected daughter. Under the autosomal recessive model she received one recessive allele from each parent. Both parents must be carriers. Each has a one-half chance of passing on that allele, so the chance for their next child is ½ × ½ = ¼."
    ]),
    ask("pedigree", mc("pedigree", "Interpret", "Assume everyone with a dominant disorder allele shows the condition and no new mutation has occurred. Two unaffected parents have an affected daughter. Which pattern does this rule out?", 3,
      "Autosomal dominant inheritance.",
      [["Autosomal recessive inheritance.", "Two unaffected carriers can have an affected child, so recessive inheritance fits."],
       ["Any inherited cause at all.", "The observation fits recessive inheritance, so an inherited cause is still possible."],
       ["Inheritance on an autosome.", "Autosomal recessive inheritance fits the observation, so autosomes are not ruled out."]],
      "Under the assumptions given, an affected child with an autosomal dominant allele must have inherited it from an affected parent. Two unaffected carriers can each pass on a recessive allele.",
      ["Under the stated assumptions, who would show the dominant condition?"], "Read the paragraph on pedigrees.")),
    input("mutation", "Mutations and chromosome changes", [
      "A gene mutation changes the base sequence. In a substitution one base is replaced by another; it may change one amino acid or none. A deletion or insertion of one base shifts the reading frame, so every later codon is read differently and the protein is usually badly affected. Other changes include duplication and inversion of a section.",
      "Many common conditions, including type 2 diabetes, involve several genes and environmental influences. A person can inherit an increased risk without necessarily developing the condition. A single-gene Punnett square cannot predict that outcome."
    ]),
    input("chromosomes", "How do you read a chromosome picture?", [
      "Chromosomes can be seen separately only in a dividing cell. The cells are stained and photographed with a microscope, as in the first picture. A karyotype then arranges the chromosomes from one cell by size and banding pattern, as in the second picture. First check the number in each labelled group. In the karyotype, group 21 contains three chromosomes while group 22 contains two. The extra copy of chromosome 21 is evidence of trisomy 21, associated with Down syndrome.",
      "One way an extra copy arises is when chromosomes fail to separate during meiosis. A gamete may then carry two copies of chromosome 21. If the other gamete contributes one copy, the fertilised egg has three. A change in number can also involve sex chromosomes. For example, 47,XXY is associated with Klinefelter syndrome and 45,X with Turner syndrome.",
      "Next compare the band patterns. If a chromosome breaks and a segment is lost, one copy may be shorter than its partner. If a segment reattaches to another chromosome, its bands can appear in a different group. Either change can occur in a cell that still contains 46 chromosomes. Small changes to a DNA sequence can be too small to see in a karyotype."
    ]),
    ask("chromosome-bands", mc("chromosome-bands", "Interpret", "A cell has 46 chromosomes. Part of the band pattern normally seen on chromosome 4 is attached to chromosome 8. Which observation supports a change in structure?", 1,
      "Bands from one chromosome occur on another chromosome.",
      [["There are three whole copies of chromosome number 4.", "The record describes a moved segment. It does not show an extra whole chromosome."],
       ["There are 46 chromosomes in total.", "A count alone cannot locate the segment."],
       ["One DNA base has been replaced by another.", "Individual bases cannot be resolved in this picture."]],
      "A change in location of a chromosome segment is a translocation. The band positions supply the evidence, even when the total chromosome count is unchanged.",
      ["Compare the positions as well as the number of chromosomes."], "Revisit the paragraph about band patterns.")),
    ask("frameshift", mc("frameshift", "Link", "Why does deleting one base usually change a protein more than substituting one base?", 2,
      "It shifts the reading frame, so all later codons change.",
      [["A deletion always removes the whole gene from the chromosome.", "One base is lost, not the gene. The effect comes from the shifted reading frame."],
       ["A substitution can never change an amino acid.", "A substitution can change one amino acid, or none."],
       ["A deletion changes the DNA of every cell in the body.", "Where the change occurs does not explain the larger effect on the protein."]],
      "Bases are read in threes. Losing one base shifts every later codon, so many amino acids can change.",
      ["How are bases read during translation?"], "Read the paragraph on mutations."))
  ]);

  // ------------------------------------------------------------ a3 testing and counselling
  add("f172/a3", mc => [
    input("kinds", "Choosing a genetic test", [
      "A cheek swab can collect cells for a molecular test of a particular DNA sequence. A blood sample can provide white blood cells for a karyotype, which shows chromosome number and large changes in chromosome structure.",
      "To find out how active a gene is in a tissue, an expression test can measure the amount of its messenger RNA (mRNA) in a sample from that tissue. To find out how well an enzyme works, a biochemical test can measure its activity in a suitable sample. The amount of mRNA alone cannot tell you how well the enzyme works.",
      "Tests also differ in purpose. A diagnostic test confirms or rules out a condition in someone with signs. A predictive test looks for a variant in a healthy person before any signs appear. Ancestry tests estimate where a person's ancestors came from and are not health tests."
    ]),
    ask("choose-test", mc("choose-test", "Apply", "A doctor suspects a child has an extra chromosome. Which test fits best?", 0,
      "A karyotype of the child's chromosomes.",
      [["A molecular test for one base change in a single gene.", "A one-variant test examines a single site and does not count whole chromosomes."],
       ["An ancestry test of the child's DNA.", "Ancestry tests estimate origins. They are not designed to detect chromosome changes."],
       ["A measurement of one enzyme's activity in blood.", "A biochemical test measures a gene product, not the number of chromosomes."]],
      "A karyotype shows the number and structure of chromosomes, so it can show an extra chromosome.",
      ["Which test looks at whole chromosomes?"], "Read the paragraph on kinds of test.")),
    input("timing", "Testing before birth and in newborns", [
      "In pregnancy, a screening test estimates the chance that a fetus has a condition. It does not give a definite answer. A diagnostic test, such as testing cells from around the fetus, can confirm or rule out the condition but may carry a small risk.",
      "Newborn screening, such as the heel-prick test, looks for selected conditions where early treatment prevents harm. Phenylketonuria (PKU) is one example: a special diet started early prevents damage.",
      "In IVF, eggs are collected and fertilised in a laboratory. Cells from an embryo can be tested for a known inherited condition before transfer to the uterus. The result can guide the choice of embryo and reduce the chance of passing on that condition.",
      "Testing is an extra step during IVF. There may be no suitable embryo to transfer. Even if one is transferred, it may not implant. A test for one condition cannot rule out unrelated conditions."
    ]),
    ask("screen", mc("screen", "Interpret", "A prenatal screening result shows a higher chance of a chromosomal condition. What should happen next?", 3,
      "Offer a diagnostic test to confirm or rule it out.",
      [["Treat the result as a confirmed diagnosis.", "Screening estimates chance. It does not confirm the condition."],
       ["Repeat the same screening test until it is lower.", "Repeating screening does not give the definite answer a diagnostic test provides."],
       ["Ignore it, because screening results are never useful.", "Screening identifies who may benefit from a diagnostic test."]],
      "Screening identifies a higher chance. A diagnostic test is needed for a definite answer, and the person decides whether to have it.",
      ["Which kind of test gives a definite answer?"], "Read the paragraph on testing before birth.")),
    input("privacy", "Results, relatives and data", [
      "Because variants are inherited, one person's result can carry information about relatives. Results are confidential and are shared only with consent. Some results are uncertain: a variant may be found whose effect is not yet known.",
      "Stored genetic data raise further questions. Databases can help research or identify people, but they raise concerns about privacy and about discrimination, for example by employers or insurers. Most variants change risk rather than making a condition certain."
    ]),
    input("database", "What can a DNA database match show?", [
        "A match compares the DNA markers recorded for two samples. If only a few markers can be read, several people may fit the partial profile. A sample mix-up can also link the right profile to the wrong person. Check the sample record and seek independent evidence before identifying anyone.",
        "A research database can be searched again for a different purpose. Repeated searches to track people raise surveillance concerns. Limit searches to agreed purposes and record who accesses the data. Restricting access also reduces the risk of employers using genetic information to treat applicants unfairly."
    ]),
    ask("sister-risk", mc("sister-risk", "Evaluate", "A woman tests positive for a variant that raises cancer risk. Which statement about her sister is justified?", 1,
      "Her sister may also carry it, and could choose to be tested.",
      [["Her sister certainly carries the same variant.", "Siblings share some alleles, not all, so carrying it is possible but not certain."],
       ["Her sister's doctor must be told without consent.", "Results are confidential and shared only with consent."],
       ["Her sister cannot carry it because only one sibling can.", "Any sibling can inherit the variant from a parent who carries it."]],
      "Relatives may share an inherited variant. Whether to test is their own choice, and results are shared only with consent.",
      ["Do siblings share every allele?"], "Read the paragraph on results and relatives."))
  ]);

  // ------------------------------------------------------------ a4 therapy and engineering
  add("f172/a4", mc => [
    input("ways", "Four ways to correct a genetic defect", [
      "Gene therapy can replace a defective gene with a working copy. It can turn off a defective gene, or turn on a healthy gene. It can also train cells of the immune system to recognise diseased cells, such as cancer cells."
    ]),
    ask("turn-off", mc("turn-off", "Link", "A defective gene makes a harmful protein. Which approach would stop more of the protein being made?", 1,
      "Turning off the defective gene.",
      [["Turning on the defective gene.", "This would make more of the harmful protein."],
       ["Adding more copies of the defective gene.", "Extra copies could make more of the harmful protein."],
       ["Training red blood cells to find the gene.", "The approach trains immune cells, and they recognise diseased cells."]],
      "A gene that is turned off is not used to make its protein.",
      ["What must happen to a gene before its protein is made?"], "Read the four ways again.")),
    input("vectors", "Carrying a gene into cells", [
      "A vector carries a gene into cells. Viruses are often used as vectors, because they naturally enter cells and deliver their genetic material. The virus is changed first, so that it does not cause disease.",
      "The immune system can respond to a virus. This can make later doses less effective."
    ]),
    input("delivery", "Where the cells are treated", [
      "In ex vivo therapy, cells such as blood stem cells are removed, treated in a laboratory and returned, so they can be checked first. In vivo therapy treats cells while they are inside the body, for example after an injection into the blood. In situ therapy puts the gene directly into the affected tissue."
    ]),
    ask("exvivo", mc("exvivo", "Link", "What is one advantage of ex vivo gene therapy over in vivo therapy?", 2,
      "The treated cells can be checked before they are returned.",
      [["It changes every cell in the patient's body.", "Only the removed and treated cells are changed."],
       ["It changes the patient's gametes so children are treated too.", "Blood stem cells are somatic, so the change is not inherited."],
       ["It needs no laboratory work at all.", "Cells are treated in a laboratory before being returned."]],
      "Treating cells outside the body lets them be checked before they go back. In vivo delivery treats cells inside the body.",
      ["Where are the cells when they are treated?"], "Read the paragraph on delivery.")),
    input("germline", "Somatic cells and germline cells", [
      "Somatic therapy changes treated body cells and is not inherited. Germline editing would change eggs, sperm or embryos, so changes, including unintended ones, would pass to future generations."
    ]),
    input("engineering", "What is genetic engineering?", [
      "Genetic engineering moves a gene into another organism to make a product. Bacteria given the human insulin gene make human insulin for people with diabetes. This is different from gene therapy, which changes gene activity in the patient's own cells."
    ]),
    ask("engineer", mc("engineer", "Evaluate", "Which is an example of genetic engineering rather than gene therapy?", 0,
      "Bacteria given the human insulin gene to make insulin.",
      [["Blood stem cells given a working gene and returned to a patient.", "That changes the patient's own cells, so it is gene therapy."],
       ["A virus delivering a gene to a patient's lung cells.", "Delivering a gene to the patient's cells is gene therapy."],
       ["Editing a faulty gene in a patient's liver cells.", "Changing the patient's own cells is a form of gene therapy."]],
      "Engineering bacteria to make a product does not change the patient's cells, so it is genetic engineering, not therapy.",
      ["Whose cells are changed?"], "Read the paragraph on genetic engineering.")),
    input("crispr", "Editing a gene with CRISPR", [
      "Genome editing changes a chosen DNA sequence. CRISPR is one method. A guide molecule finds the chosen sequence, and an enzyme cuts the DNA there. The cell repairs the cut, and this can change the gene.",
      "CRISPR may treat some genetic disorders. However, the enzyme can also cut DNA at the wrong place. This is called an off-target effect. Editing embryos raises ethical concerns, because future generations cannot consent."
    ]),
    ask("crispr-cut", mc("crispr-cut", "Link", "In CRISPR, what does the guide molecule do?", 2,
      "It finds the chosen DNA sequence.",
      [["It repairs the DNA after it has been cut.", "The cell repairs the cut."],
       ["It carries oxygen to the cell being edited.", "It has no role in carrying oxygen."],
       ["It joins two whole chromosomes together.", "It leads the enzyme to one chosen place."]],
      "The guide molecule leads the enzyme to the chosen sequence. The enzyme cuts the DNA.",
      ["What does a guide do?"], "Read the section on CRISPR."))
  ]);
})();
