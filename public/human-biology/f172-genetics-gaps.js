/* OCR F172 2.1.2 (chi-squared), 2.2.1 (gene mutations), 2.2.2 (acquired mutations), 2.3.1 (disorders and pedigrees).
   Diagrams are drawn for these lessons; family and count data are invented for teaching.
   Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons, FK = window.KeystoneHumanFlowKit, T = window.KeystoneHumanTeaching;
  if (!L || !FK || !T) return;
  const docsSrc = "/terms/";
  const fig = (file, width, height, alt, caption) => ({ src: "/assets/diagram-bank/" + file, width, height, alt, caption, source: docsSrc, credit: "Drawn for Narajos", licence: "Used by the author", licenceUrl: docsSrc, changes: "Original figure" });
  const place = id => { let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
  const choice = (kit, id, stem, correct, wrong, explain, hint, review) => ({ type: "ask", id, q: kit.mc(id, "Choose", stem, place(id) % (wrong.length + 1), correct, wrong, explain, [hint], review) });
  const written = (id, stem, points, model, hint) => ({ type: "ask", id, heading: "Try it yourself", q: T.written(stem, points, model, [hint]) });
  function build(key, title, goal, explain, takeHome, steps) {
    L[key] = { title, goal, revision: 1, practice: "a2", explain, takeHome };
    const kit = FK.begin(key);
    kit.finish(steps(kit, explain));
  }

  build("f172/2.1.2.chisquare", "Do the results fit the expected ratio?",
    "Predict outcomes for two unlinked genes and use chi-squared to compare observed counts with the prediction.",
    ["In a dihybrid cross two genes are followed at once. Here the two genes are on different autosomes. Their alleles assort independently as gametes form. With random fertilisation, each cell in a square of equally likely gametes represents the same probability. Real offspring counts can differ from the predictions by chance.",
     "First find each expected number (E) from the ratio. For each group, subtract E from the observed number (O), square the answer and divide by E. Add these to give chi-squared. Degrees of freedom are the number of groups minus 1. Below the critical value at the 5% level, the difference is not significant. At or above it, reject the expected ratio at that level. A non-significant result does not prove the ratio is correct."],
    ["Expected numbers come from the ratio and the total.", "Degrees of freedom = number of groups − 1.", "Smaller than the critical value: the difference may well be due to chance."],
    (kit, e) => [
      { type: "input", key: "square", heading: "What does one box represent?", paragraphs: [e[0],
        "Each AaFf parent produces four equally likely gametes: AF, Af, aF and af. In the square, follow row Af to column aF. The offspring receives A and a at one gene, f and F at the other. Its genotype is AaFf."],
        photos: () => [{src: "/human-biology/dihybrid-cross-plain.svg", width: 360, height: 300,
          alt: "Both parents produce AF, Af, aF and af. In that column order, the AF row reads AAFF, AAFf, AaFF, AaFf. The Af row reads AAFf, AAff, AaFf, Aaff. The aF row reads AaFF, AaFf, aaFF, aaFf. The af row reads AaFf, Aaff, aaFf, aaff.",
          caption: "Each parent supplies one allele of each gene."}] },
      choice(kit, "box-genotype", "One gamete is aF. The other is af. Which genotype forms?", "aaFf",
        [["AaFf", "Neither gamete supplies a capital A."], ["aaFF", "Only one of the gametes supplies a capital F."]],
        "Both gametes supply a, while one supplies F and the other f.", "Pair the alleles one gene at a time.", "Read the row and column labels."),
      { type: "input", key: "ratios", heading: "Why do genotype and phenotype counts differ?", paragraphs: [
        "Suppose A is completely dominant to a, and F to f. Four of the 16 boxes have genotype AaFf, but nine show both dominant traits: each only needs at least one A and one F. Counting the other phenotypes gives three with only the first dominant trait, three with only the second, and one with neither.",
        "Different parents give different ratios. For AaFf × aaff, the second parent makes only af gametes. Pair af with each of the first parent's four gametes: AaFf, Aaff, aaFf and aaff. The four genotypes are equally likely. Here each has a different phenotype, giving a 1:1:1:1 ratio for both genotypes and phenotypes."] },
      { type: "input", key: "expected", heading: "Expected numbers", paragraphs: ["Worked example: 160 offspring in a 9:3:3:1 ratio. There are 16 parts, so one part is 10. The expected numbers are 90, 30, 30 and 10."] },
      choice(kit, "expected-number", "In a 9:3:3:1 ratio with 320 offspring, how many are expected in the group with 9 parts?", "180 offspring are expected.",
        [["90 offspring are expected.", "90 is the number for 160 offspring, not 320."], ["9 offspring are expected.", "9 is the number of parts, not the number of offspring."], ["20 offspring are expected.", "20 is the number for one part; this group has 9 parts."]],
        "320 ÷ 16 = 20 for each part, and 9 × 20 = 180.", "How many offspring make one part?", "Revisit expected numbers."),
      { type: "input", key: "test", heading: "Calculating chi-squared", paragraphs: [e[1], "Worked example: observed 96, 27, 24 and 13. The four values are 0.4, 0.3, 1.2 and 0.9, so chi-squared = 2.8. With 3 degrees of freedom the critical value is 7.82. 2.8 is smaller, so the difference is not significant."],
        photos: () => [fig("chi-square-formula.svg", 360, 100, "Chi squared equals the sum of observed minus expected, squared, divided by expected.", "O is the observed number and E is the expected number.")] },
      choice(kit, "significant", "A cross gives chi-squared = 11.4. The critical value is 7.82. What does this show?", "The difference is significant.",
        [["The difference is due to chance.", "A value above the critical value makes chance an unlikely explanation."], ["The results fit the ratio well.", "A large chi-squared means a poor fit."], ["The critical value must be wrong.", "The critical value comes from a table and is not changed by the result."]],
        "11.4 is larger than 7.82, so the observed numbers differ significantly from the expected ratio.", "Is 11.4 above or below 7.82?", "Revisit the calculation."),
      written("chi-written", "A student expects 30 and observes 24. Work out this group's contribution to chi-squared, showing your steps.",
        ["O − E = 24 − 30 = −6.", "Square it: 36.", "Divide by E: 36 ÷ 30 = 1.2."],
        "Observed minus expected is 24 − 30 = −6. Squaring gives 36. Dividing by the expected number, 30, gives 1.2.", "Subtract, square, then divide by E.")
    ]);

  build("f172/2.2.1.genemutations", "How can a DNA sequence change?",
    "Recognise substitution, deletion, duplication and inversion in a sequence and predict possible effects on a protein.",
    ["A gene mutation is a change in the sequence of DNA bases. In a substitution, one base is swapped for another. In a deletion, one or more bases are lost. In a duplication, a section is repeated. In an inversion, a section of double-stranded DNA turns end for end. The strand shown now has the complementary bases in reverse order. For example, GGA pairs with CCT. After inversion the strand shown reads TCC. In a coding sequence, bases are read in triplets that specify amino acids or a stop signal.",
     "A substitution may change one amino acid, make a stop signal early or, because several triplets code for the same amino acid, change nothing. A deletion or duplication whose length is not a multiple of three shifts every triplet after it: a frameshift. This usually changes many amino acids, so the protein may not fold or work properly."],
    ["Substitution swaps; deletion loses; duplication repeats; inversion reverses.", "A change not in a multiple of three causes a frameshift.", "A changed protein may work differently, or not at all."],
    (kit, e) => [
      { type: "input", key: "types", heading: "Four types of change", paragraphs: [e[0]], photos: () => [fig("gene-mutation-sequences.svg", 396, 342,
        "Five DNA sequences in groups of three bases. The original is TAC GGA CTT. The substitution changes one base. The deletion loses one G. The duplication repeats GGA. The inversion changes GGA to TCC on the strand shown.",
        "Compare each sequence with the original. Coloured boxes mark the changed section.")] },
      choice(kit, "name-type", "The sequence CCA AAC becomes CCA GTT after one section changes. Which type of mutation is this?", "An inversion of one section.",
        [["A deletion of one triplet.", "The sequence is the same length, so nothing has been lost."], ["A duplication of bases.", "No section appears twice."], ["A substitution of one base.", "All three bases of the final triplet differ. A single base substitution cannot explain this."]],
        "AAC pairs with TTG. After the section turns end for end, the strand shown reads GTT.", "What happens to both strands when the section turns?", "Revisit the four types."),
      { type: "input", key: "effects", heading: "Effects on the protein", paragraphs: [e[1]] },
      choice(kit, "frameshift", "Which change is most likely to cause a frameshift?", "Deleting one base near the start.",
        [["Swapping one base for another.", "A substitution keeps the number of bases the same."], ["Deleting three bases together.", "Three bases is one whole triplet, so later triplets are unchanged."], ["Inverting a section of three bases.", "An inversion keeps the number of bases the same."]],
        "Losing one base moves every later triplet along.", "Which change is not a multiple of three?", "Revisit effects on the protein."),
      written("mutation-written", "Explain why a substitution may have no effect on the protein.",
        ["Several different triplets code for the same amino acid.", "The new triplet may code for the same amino acid, so the protein sequence (and shape) is unchanged."],
        "More than one triplet can code for the same amino acid. If the substituted triplet still codes for the original amino acid, the amino acid sequence does not change, so the protein folds and works as before.", "Think about how many triplets code for one amino acid.")
    ]);

  build("f172/2.2.2.acquired", "Are all mutations inherited?",
    "Distinguish acquired from inherited mutations, give factors that raise the risk and link a mutation to the phenotype.",
    ["A child can inherit a change in DNA through the egg or sperm that forms the fertilised egg. Its daughter cells copy that change as they divide. A change that first appears in a skin cell can also pass to its daughter cells. These cells form part of the skin and do not produce eggs or sperm.",
     "Mutations can happen by chance when DNA is copied. Agents that increase the mutation rate are called mutagens. Examples include UV radiation, X-rays and some chemicals in tobacco smoke. Some viruses can also contribute to DNA changes. A mutation can change whether a gene is switched on or how the protein works, and so change the phenotype. Many mutations have no visible effect, and cells can repair much damage. Several mutations in the same cell line can lead to cancer."],
    ["An inherited change reaches the child through a gamete. A change confined to body cells can pass to daughter cells within that person.", "UV, X-rays, tobacco chemicals and some viruses raise the risk.", "Mutation → changed expression or protein → possible change in phenotype."],
    (kit, e) => [
      { type: "input", key: "kinds", heading: "Acquired and inherited", paragraphs: [e[0]] },
      choice(kit, "which-inherited", "A mutation is found in every cell of a child and in the father's sperm. What is it?", "An inherited mutation.",
        [["An acquired mutation.", "An acquired mutation is only in the cells descended from one body cell."], ["A repaired mutation.", "A repaired change would no longer be there."], ["A mutation caused by sunlight.", "Sunlight causes acquired mutations in body cells such as skin."]],
        "The sperm carried the change into the fertilised egg. Descendant cells copy its DNA.", "Where did the child's first cell come from?", "Revisit the two kinds."),
      { type: "input", key: "causes", heading: "What can a mutation change?", paragraphs: [e[1], "For example, a cell may make less of an enzyme that helps produce a pigment. Less pigment could make a patch of tissue paler, even if each enzyme molecule works normally. A different DNA change might leave both enzyme activity and pigment production unaffected."] },
      choice(kit, "skin-uv", "UV light causes a mutation in a skin cell. Can the person's children inherit it?", "No, it is not in a gamete.",
        [["Yes, all mutations are passed on.", "Only mutations in eggs or sperm can be passed on."], ["Yes, if the skin cell divides.", "Division copies it into more skin cells, not into gametes."], ["No, because UV cannot change DNA.", "UV light can damage DNA; what matters is which cell is affected."]],
        "A skin cell is a body cell, so the change stays in that person.", "Which cells make children?", "Revisit causes and effects."),
      written("acquired-written", "Explain how a mutation in a gene could change a person's phenotype.",
        ["The base sequence changes.", "This can change the amino acid sequence, or how much protein is made.", "The protein may then not work as before, which changes a characteristic."],
        "A change in the base sequence can change the amino acid sequence or switch the gene's expression up or down. The protein then works differently or is made in a different amount, which can change the characteristic it controls.", "Follow: DNA, protein, characteristic.")
    ]);

  build("f172/2.3.1.pedigrees", "What can a family tree tell us about a disorder?",
    "Classify genetic disorders and use a pedigree to support dominant or recessive X-linked inheritance.",
    ["Single-gene disorders are caused by a mutation in one gene, for example cystic fibrosis. Chromosomal disorders involve a whole or part chromosome, for example Down syndrome (an extra chromosome 21). Complex disorders involve several genes and the environment, for example type 2 diabetes.",
     "An X-linked gene is on the X chromosome. Females have two X chromosomes and males have one, plus a Y. In the XX/XY model used here, a father passes his X chromosome to every daughter and his Y to every son. If his X carries a dominant condition allele, all his daughters inherit it. A son could still inherit a condition allele from his mother. With a recessive one, mostly males are affected, and an unaffected mother who carries the allele can have an affected son. A small family tree supports a pattern but may not rule out others."],
    ["Single-gene, chromosomal and complex disorders differ in their cause.", "An affected father passes his X-linked allele to daughters. Sons receive his Y.", "X-linked recessive: mostly males; carrier mothers can have affected sons."],
    (kit, e) => [
      { type: "input", key: "classes", heading: "Three kinds of genetic disorder", paragraphs: [e[0]] },
      choice(kit, "classify", "Which kind of disorder is caused by having three copies of chromosome 21?", "A chromosomal disorder.",
        [["A single-gene disorder.", "A whole chromosome carries many genes."], ["A complex disorder.", "Complex disorders involve several genes and the environment."]],
        "An extra whole chromosome is a chromosomal change.", "Is it one gene or a whole chromosome?", "Revisit the three kinds."),
      { type: "input", key: "xlinked", heading: "X-linked patterns", paragraphs: [e[1], "For the examples, assume full expression and no new mutation. If an unaffected mother carries an X-linked recessive allele and the father is unaffected, each son has a one-in-two chance of receiving the allele. Each daughter receives the father’s usual allele and has a one-in-two chance of being a carrier. Each birth is a separate event. With an autosomal recessive condition, a child of either sex can be affected if both parents pass on the recessive allele."], photos: () => [fig("x-linked-two-families.svg", 360, 400,
        "Two family trees. In family P an affected father and unaffected mother have two affected daughters and two unaffected sons. In family Q two unaffected parents have one affected son, one unaffected son and two unaffected daughters.",
        "Two invented families, P and Q.")] },
      choice(kit, "family-p", "If family P’s condition is X-linked dominant, which observation follows from the father passing on his X chromosome?", "Both daughters inherit his condition allele.",
        [["Both sons inherit his condition allele.", "Each son receives his father’s Y chromosome."], ["The mother must carry his allele.", "The parents do not inherit alleles from each other."], ["The daughters can pass the allele only to daughters.", "A mother can pass an X chromosome to either a son or a daughter."]],
        "The observation fits X-linked dominant inheritance. In a small family, an autosomal condition could also produce this pattern by chance.", "Which children receive the father's X?", "Revisit X-linked patterns."),
      written("pedigree-written", "Assume family Q’s condition is X-linked recessive, with full expression and no new mutation. Explain what the affected son tells you about his unaffected mother.",
        ["The son receives his X chromosome from his mother.", "The affected son carries the recessive condition allele on that X.", "The mother is unaffected and has a usual allele on her other X, so she is a carrier."],
        "The son received the condition allele on his mother’s X chromosome. She is unaffected, so under this model she also has a usual allele on her other X. The pedigree alone does not prove the condition is X-linked.", "Which parent gives a son his X chromosome?")
    ]);
})();
