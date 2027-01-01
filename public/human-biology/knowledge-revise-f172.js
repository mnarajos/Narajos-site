/* F172 Genetics Revise questions, written to claude/question-audit-checklist.md.
   Each question records:
   - source: the Learn input it tests ("f172/a2#square"), or "learn-gap: <spec ref>" where the
     Learn page does not yet teach the idea. Gap questions are kept; the Learn page is what needs
     extending (see docs/human-biology-curriculum/f172-learn-gaps.md).
   - cras: demand on Complexity, Resources, Abstractness and Strategy, each L, M or H.
   - support: recognise, complete, produce or transfer, so each area fades support in that order.
   Wrong options carry their own feedback. All are Level 3 drafts for teacher review; ids are stable. */
(function () {
  "use strict";
  const K = window.KeystoneHumanKnowledge;
  if (!K) return;
  const base = (id, section, level, support, source, cras) => ({
    id: "f172-r-" + id, unit: "f172", area: Number(section[0]), section, level, support, source, cras,
    ...(["a2-disorder-class", "a2-xlinked-dominant"].includes(id) ? {catchup: "2.3.1.pedigrees"} : {}),
    ...(source.startsWith("f172/2.1.2.chisquare#") ? {catchup: "2.1.2.chisquare"} : {}),
    ...(source.startsWith("f172/2.1.1.incomplete#") ? {catchup: "2.1.1.incomplete"} : {}),
    ...(source.startsWith("f172/2.2.1.genemutations#") ? {catchup: "2.2.1.genemutations"} : {}),
    ...(source.startsWith("f172/1.3.2.nationaldata#") ? {catchup: "1.3.2.nationaldata"} : {}),
    ...(source.startsWith("f172/2.2.2.acquired#") ? {catchup: "2.2.2.acquired"} : {}),
    ...(source.startsWith("f172/1.3.1.evolution#") ? {catchup: "1.3.1.evolution"} : {}),
    samAligned: false, knowledgeOnly: true
  });
  // Longer wording for one wrong option, so the correct answer is not given away by its length.
  const LONGER = {
      "a1-homologous": "They always carry identical alleles at every gene along their length",
      "a1-environment": "The twins must have different genotypes, even though they are identical",
      "a2-codominance": "A is dominant to B, so the B allele is only partly expressed",
      "a2-sexlinked": "Males have two X chromosomes, so they inherit two copies of the allele",
      "a3-scope": "The person has no genetic variants at all in any of their genes",
      "a3-counsel": "To decide on the person's behalf whether they should have the test, using the risk estimate",
      "a3-uncertain": "The person will definitely develop the condition linked to that gene",
      "a3-screen": "Screening gives a definite diagnosis and the diagnostic test estimates risk",
      "a3-pgd": "The fetus during pregnancy, using a sample of fluid from around it",
      "a4-aim": "To replace every gene in every cell of the body with a new copy",
      "a4-somatic": "It changes every cell in the body, including those that make gametes",
      "a4-delivery": "The gene copy must be faulty, because a working copy always succeeds",
      "a4-engineering": "It changes the patient's own insulin genes in the cells of the pancreas",
      "a4-editing": "It can only change bacterial DNA and cannot be used in human cells"
  };
  // A third value of true marks feedback reviewed for display before a retry.
  const S = (id, section, level, support, source, cras, stem, options, explain, hintCue) => {
    if (LONGER[id]) options = options.map((o, i) => i === 1 ? [LONGER[id], o[1]] : o);
    let shift = 0;
    for (const ch of id) shift = (shift + ch.charCodeAt(0)) % options.length;
    const list = options.map((_, i) => options[(i + shift) % options.length]);
    const correct = list.findIndex(o => !o[1]);
    const retryOptions = list.flatMap((option, index) => option[2] === true ? [index] : []);
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), {
      type: "single", stem, options: list.map(o => o[0]), optionFeedback: list.map(o => o[1] || null),
      ...(retryOptions.length ? {safeOptionFeedback: retryOptions} : {}),
      correct, model: list[correct][0], explain, misconception: list.find(o => o[1])[1], hintCue
    }));
  };
  const X = (id, section, level, support, source, cras, rest) =>
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), rest));

  // ------------------------------------------------------------ Area 1 fundamentals
  S("a1-allele", "1.2", "warmup", "recognise", "f172/a1#gene", "C:L R:M A:L S:L",
    "What is an allele?",
    [["A version of a gene", ""],
     ["A whole chromosome", "A chromosome carries many genes and is much larger than a single gene."],
     ["A pair of homologous chromosomes", "Homologous chromosomes carry many genes; they are not a form of a single gene."],
     ["A protein made by a gene", "A protein is a gene product made from amino acids; it is not itself a gene."]],
    "Alleles are different versions of the same gene, found at the same position on homologous chromosomes.",
    "Think about R and r on the two chromosomes.");
  S("a1-allele-evidence", "1.2", "core", "recognise", "f172/a1#gene", "C:M R:M A:M S:L",
    "Which observation shows that a person carries two different alleles of a gene?",
    [["The two copies of the gene differ at one DNA base.", ""],
     ["The two copies of the gene came from different parents.", "Both parents can pass on the same allele. Different parental origins alone do not establish different alleles.", true],
     ["One cell makes more of the gene’s protein than another.", "Cells can make different amounts of a protein even when they carry the same alleles.", true],
     ["A chromosome has two copies of the gene after DNA replication.", "Replication usually copies the same sequence. Counting copies does not establish which alleles are present.", true]],
    "A difference in the DNA sequence of the same gene distinguishes one allele from another.",
    "Which observation compares the DNA sequences themselves?");
  S("a1-homologous", "1.2", "core", "recognise", "f172/a1#gene", "C:M R:M A:M S:L",
    "Which statement about a pair of homologous chromosomes is correct?",
    [["They carry the same genes in the same positions, but may carry different alleles", ""],
     ["They always carry identical alleles at every gene", "The word ‘always’ is too strong; homologous chromosomes are not necessarily identical."],
     ["They carry different genes in different positions along their length", "A difference in gene position would mean the chromosomes were not homologous."],
     ["They are the two sister chromatids that form when one chromosome replicates", "Sister chromatids are copies made by replication. Homologous chromosomes come from different parents."]],
    "Homologous chromosomes match gene for gene, but the allele of each gene can differ between them.",
    "Compare 'same gene' with 'same allele'.");
  X("a1-meiosis-order", "1.2", "core", "complete", "f172/a1#meiosis", "C:M R:M A:M S:M", {
    type: "order", stem: "Put the events for one homologous pair in meiosis in order.",
    items: ["DNA is replicated, so each chromosome has two sister chromatids", "Homologous chromosomes separate in meiosis I", "Sister chromatids separate in meiosis II", "Four haploid nuclei are formed"],
    model: "Replication → homologous chromosomes separate → sisters separate → four haploid nuclei",
    explain: "Replication comes first. Meiosis I separates homologous chromosomes and meiosis II separates sister chromatids, giving four haploid nuclei.",
    misconception: "Sister chromatids do not separate in meiosis I; homologous chromosomes do.",
    hintCue: "Which separation halves the number of chromosomes?" });
  S("a1-mitosis-alleles", "1.2", "core", "recognise", "f172/a1#mitosis", "C:M R:M A:M S:L",
    "A cell with alleles R and r divides by mitosis. Which alleles does each daughter nucleus receive?",
    [["Both R and r", ""],
     ["Only R or only r", "That describes a gamete from meiosis. In mitosis homologous chromosomes do not separate."],
     ["Two copies of R and no r", "Losing one of the two named alleles would not preserve this parent cell’s chromosome set."],
     ["Neither, because alleles are lost in mitosis", "Mitosis keeps the full set of chromosomes and alleles."]],
    "In mitosis sister chromatids separate, so each daughter nucleus gets one copy of both homologous chromosomes, and so both alleles.",
    "Do the homologous chromosomes separate from each other in mitosis?");
  X("a1-sort-division", "1.2", "apply", "complete", "f172/a1#meiosis", "C:M R:H A:M S:M", {
    type: "sort", stem: "Sort each outcome into mitosis or meiosis.", groups: ["Mitosis", "Meiosis"],
    rows: [["Daughter nuclei carry both R and r", 0], ["Each gamete carries R or r, not both", 1], ["Homologous chromosomes separate from each other", 1], ["Used to replace cells in a growing tissue", 0], ["Halves the chromosome number", 1]],
    model: "Mitosis keeps both alleles and the full number; meiosis separates homologous chromosomes and halves the number.",
    explain: "Separation of homologous chromosomes in meiosis I is what puts R and r into different gametes.",
    misconception: "Both processes separate sister chromatids, so that alone does not tell them apart.",
    hintCue: "Which process separates the homologous chromosomes?" });
  S("a1-dna", "1.1", "core", "recognise", "f172/a1#dna", "C:L R:H A:M S:L",
    "One strand of DNA has the base sequence ATGC. What is the sequence on the complementary strand?",
    [["TACG", ""],
     ["ATGC", "The complementary strand pairs each base with its partner, so it is not identical."],
     ["UACG", "Uracil is found in RNA, not DNA."],
     ["GCAT", "This sequence does not pair with each base in the order shown."]],
    "A pairs with T and C pairs with G, so ATGC pairs with TACG.",
    "Pair each base in turn.");
  X("a1-transcription", "1.1", "core", "complete", "f172/a1#dna", "C:L R:H A:M S:L", {
    type: "short", stem: "Name the process in which the base sequence of a gene is copied into messenger RNA.",
    accepted: ["transcription"], model: "Transcription",
    explain: "Transcription copies a gene's sequence into mRNA. Translation then uses the mRNA to make a polypeptide.",
    misconception: "Translation is the step at the ribosome, not the copying of DNA.",
    hintCue: "It happens in the nucleus, before the ribosome is involved." });
  S("a1-expression", "1.2", "apply", "produce", "f172/a1#expression", "C:M R:H A:H S:M",
    "A liver cell and a muscle cell contain the same genes but make different proteins. What explains this?",
    [["Different genes are expressed in each cell type", ""],
     ["Each cell type has lost the genes it does not use", "Both cells keep the full set of genes."],
     ["Liver cells and muscle cells have different alleles of every gene", "They come from one person and carry the same alleles."],
     ["Muscle cells have no DNA in their nucleus", "Muscle cells contain DNA."]],
    "Specialised cells contain the same genes but switch different genes on, so they make different proteins.",
    "Do the cells have different genes, or use them differently?");
  S("a1-environment", "1.3.1", "apply", "produce", "f172/a1#expression", "C:M R:M A:M S:M",
    "Identical twins have the same alleles but one is noticeably heavier than the other. What does this show?",
    [["Environment can contribute to phenotype as well as genotype", ""],
     ["The twins must have different genotypes", "Identical twins share the same alleles."],
     ["Body mass is controlled only by one gene", "Body mass is influenced by more than one gene."],
     ["Genotype has no effect on body mass", "A shared genetic background can still influence body mass."]],
    "Same genotype with different phenotype points to environmental effects, such as diet and activity.",
    "What is the same, and what differs?");
  X("a1-crossing", "1.3.1", "stretch", "transfer", "f172/a1#variation", "C:H R:M A:H S:H", {
    type: "written", stem: "Two siblings have the same parents but different combinations of alleles. Explain two events in meiosis that produce this variation.",
    markPoints: ["Crossing over exchanges sections between homologous chromosomes, giving new combinations of alleles on a chromosome.", "Independent assortment means each homologous pair separates independently, so gametes get different mixes of maternal and paternal chromosomes.", "Random fertilisation then combines any one sperm with any one egg."],
    model: "Crossing over and independent assortment give each gamete a different combination of alleles, and random fertilisation adds further variation.",
    explain: "Variation between siblings comes from different gametes. Name the event and say what it changes.",
    misconception: "Mitosis does not create new combinations of alleles.",
    hintCue: "Think about what happens to homologous chromosomes in meiosis I." });

  // ------------------------------------------------------------ Area 2 modes of inheritance
  S("a2-genotype", "2.1.1", "warmup", "recognise", "f172/a2#genotype", "C:L R:M A:L S:L",
    "A person's genotype is Rr. What does Rr describe?",
    [["The alleles the person carries for this gene", ""],
     ["The person's observable characteristic", "That is the phenotype."],
     ["Two different genes found on the same chromosome", "The two letters refer to the same gene, not two separate genes."],
     ["A person who has two recessive alleles for this gene", "rr would be two recessive alleles. Rr is heterozygous."]],
    "Genotype names the alleles. Rr is heterozygous: one dominant and one recessive allele.",
    "Genotype or phenotype?");
  X("a2-square", "2.1.1", "core", "complete", "f172/a2#square", "C:M R:M A:L S:L", {
    type: "number", stem: "Two parents are Rr and rr. What percentage of offspring are expected to be rr?",
    correct: 50, tolerance: 0, answerUnit: "%", model: "50%",
    explain: "Gametes: R or r from the first parent, r from the second. Outcomes Rr, Rr, rr, rr, so half are rr.",
    misconception: "This is not a cross between two carriers, so the answer is not 25%.",
    hintCue: "List the gametes from each parent, then fill the four boxes." });
  X("a2-conditional", "2.1.1", "apply", "produce", "f172/a2#conditional", "C:H R:M A:M S:M", {
    type: "short", stem: "Two carriers (Rr × Rr) have a child who shows the dominant phenotype. What is the probability that the child is a carrier? Give a fraction.",
    accepted: ["2/3", "two thirds", "2 / 3"], model: "2/3",
    explain: "The child is not rr, so the possible outcomes are RR, Rr and Rr. Two of these three are carriers.",
    misconception: "Using 1/2 forgets that rr has already been ruled out.",
    hintCue: "Remove the outcome the phenotype rules out, then count again." });
  // F172 2.1.1: transfer the single-gene model to new, explicitly defined traits.
  X("intermediate-name", "2.1.1", "core", "produce", "f172/2.1.1.incomplete#blend", "C:L R:L A:L S:L", {
    type: "short", stem: "In a single-gene trait, the heterozygote has a phenotype between those of the two homozygotes. Name this inheritance pattern.",
    accepted: ["incomplete dominance", "partial dominance", "incomplete inheritance", "semi-dominance", "semidominance"], model: "Incomplete dominance",
    explain: "The two homozygotes and the intermediate heterozygote have distinguishable phenotypes.", misconception: "In codominance, the two effects can be distinguished in the heterozygote.", hintCue: "Which genotype shows the intermediate phenotype?" });
  X("intermediate-genotype", "2.1.1", "core", "produce", "f172/2.1.1.incomplete#blend", "C:L R:M A:L S:L", {
    type: "short", stem: "In a flower model, VV gives violet petals and PP gives pale petals. With incomplete dominance, give the genotype of a plant with intermediate-coloured petals.",
    accepted: ["VP", "PV", "V/P", "P/V", "V P", "P V"], model: "VP (or PV)",
    explain: "An intermediate plant carries one allele of each kind.", misconception: "Two copies of the same allele give one of the two endpoint phenotypes.", hintCue: "Which two alleles would a heterozygote carry?" });
  S("intermediate-marker", "2.1.1", "apply", "transfer", "f172/2.1.1.incomplete#blend", "C:M R:M A:M S:M",
    "In a model, one gene controls pigment amount. The two homozygotes produce 2 and 10 units. The heterozygote produces 7 units. Which interpretation fits?",
    [["The heterozygote has an intermediate phenotype", ""],
     ["The higher-pigment allele shows complete dominance", "With complete dominance, the heterozygote would match the higher-pigment homozygote."],
     ["Both pigment amounts appear separately in the heterozygote", "The result describes one measured amount, not two separately detectable effects."],
     ["Intermediate inheritance would require exactly 6 units", "An intermediate amount can be closer to one homozygote than the other."]],
    "Seven lies between 2 and 10. The phenotype can be intermediate without being their arithmetic mean.", "Compare the value with each homozygote.");
  X("intermediate-backcross", "2.1.1", "apply", "produce", "f172/2.1.1.incomplete#cross", "C:M R:M A:M S:M", {
    type: "number", stem: "In snapdragons, RR is red, RW pink and WW white. A pink plant is crossed with a white plant. What percentage of the offspring are expected to be pink?",
    correct: 50, tolerance: 0, answerUnit: "%", model: "50%", explain: "The white plant supplies W. Half the pink plant’s gametes supply R, giving RW. The other half give WW.",
    misconception: "The 1 : 2 : 1 ratio applies to two heterozygous parents.", hintCue: "List the alleles each parent can supply." });
  X("intermediate-count", "2.1.1", "apply", "produce", "f172/2.1.1.incomplete#cross", "C:M R:M A:M S:M", {
    type: "number", stem: "Two heterozygous plants are crossed. The trait shows incomplete dominance. Among 120 offspring, how many would you expect to have either homozygous phenotype in total?",
    correct: 60, tolerance: 0, answerUnit: "offspring", model: "60 offspring", explain: "Each homozygous genotype has probability ¼. Together they account for ½, so the expected total is 120 × ½ = 60.",
    misconception: "30 is the expected count for only one of the homozygous phenotypes.", hintCue: "How many of the four Punnett-square boxes contain two identical alleles?" });
  X("intermediate-parents", "2.1.1", "apply", "transfer", "f172/2.1.1.incomplete#cross", "C:M R:M A:M S:M", {
    type: "written", stem: "In a flower cross, RR is red, RW pink and WW white. The offspring include both red and white plants. Interpret the offspring colours to determine the parental genotypes.",
    markPoints: ["An RR offspring must receive R from both parents, and a WW offspring must receive W from both.", "Each parent must therefore carry both alleles, giving RW × RW."],
    markNotes: [{accept:["each parent supplied R in one offspring and W in another"],notEnough:["there are two colours"]},{accept:["both parents are heterozygous"],notEnough:["one red and one white parent"]}],
    model: "Both parents supplied R to the red offspring and W to the white offspring. Each parent must be RW.",
    explain: "Work backwards from each homozygous offspring.", misconception: "RR × WW produces only RW offspring.", hintCue: "Where did both copies of R in the red plant come from?" });
  X("intermediate-evidence", "2.1.1", "apply", "transfer", "f172/2.1.1.incomplete#blend", "C:M R:M A:M S:M", {
    type: "written", stem: "Two crosses each give three phenotypes in a 1 : 2 : 1 ratio. Explain what else you need to distinguish incomplete dominance from codominance.",
    markPoints: ["The ratio can occur in both patterns when heterozygotes are crossed.", "Compare the heterozygote with both homozygotes for an intermediate trait or two distinguishable effects."],
    markNotes: [{accept:["both crosses can give the same genotype proportions"],notEnough:["collect more counts alone"]},{accept:["check whether both products can be detected separately or the measured trait is intermediate"],notEnough:["look at the parents"]}],
    model: "The ratio alone fits both patterns. Inspect the heterozygote’s phenotype. An intermediate value supports incomplete dominance. Two separately expressed features support codominance.",
    explain: "The important evidence is the expression of the trait in the heterozygote.", misconception: "Three phenotype categories do not uniquely identify the inheritance pattern.", hintCue: "What distinguishes the two patterns in a single organism?" });
  X("intermediate-chance", "2.1.1", "apply", "transfer", "f172/2.1.1.incomplete#cross", "C:M R:M A:M S:M", {
    type: "written", stem: "Four offspring of pink RW snapdragons are all pink. A student rejects the RW × RW model because no offspring is white. Explain the problem.",
    markPoints: ["The expected ratio describes probabilities across many offspring.", "Four offspring can all inherit RW by chance."],
    markNotes: [{accept:["white is possible rather than required in every four"],notEnough:["the ratio is wrong"]},{accept:["a small sample can depart from expectation"],notEnough:["the next plant must be white"]}],
    model: "RW × RW gives a ½ chance of pink for each offspring. Four pink offspring in succession are possible. One small family need not show the expected proportions.",
    explain: "The boxes in a Punnett square represent possible outcomes.", misconception: "Offspring do not use up the boxes one at a time.", hintCue: "Does the previous offspring change the next gamete combination?" });
  X("intermediate-gametes", "2.1.1", "apply", "produce", "f172/2.1.1.incomplete#cross", "C:M R:L A:M S:M", {
    type: "written", stem: "A pink snapdragon has genotype RW. A student labels all its gametes RW. Explain which labels the gametes should have and why.",
    markPoints: ["Each gamete carries one allele of the gene.", "Gametes from RW can carry R or W, with either expected half the time."],
    markNotes: [{accept:["the two alleles separate into gametes"],notEnough:["split the colour"]},{accept:["label one type R and the other W"],notEnough:["all gametes carry the pink allele"]}],
    model: "RW describes the parent. Its two alleles separate during gamete formation. Label the two possible gamete types R and W.",
    explain: "An intermediate phenotype does not create a new allele.", misconception: "A gamete carries one copy at this locus.", hintCue: "How many alleles of the gene enter one gamete?" });
  X("intermediate-square", "2.1.1", "apply", "produce", "f172/2.1.1.incomplete#cross", "C:M R:M A:M S:M", {
    type: "written", stem: "In a model, TT plants are tall, SS short and TS intermediate. Draw a Punnett square on paper for TS × TT. Describe the expected phenotypes.",
    markPoints: ["The TS parent contributes T or S and the TT parent contributes only T.", "The offspring are expected to be half TT (tall) and half TS (intermediate)."],
    markNotes: [{accept:["a correctly labelled two-cell or four-cell square"],notEnough:["TS shown as a gamete"]},{accept:["equal numbers expected in the tall and intermediate groups"],notEnough:["half tall and half short"]}],
    model: "Put T and S for the heterozygote along one edge. Put T for the tall parent on the other edge. The boxes contain TT and TS in equal proportions. No offspring can be SS.",
    explain: "Predict the genotypes before assigning the phenotypes.", misconception: "A short offspring would need S from both parents.", hintCue: "Which parent can supply S?" });
  S("a2-codominance", "2.1.1", "core", "recognise", "f172/a2#patterns", "C:M R:H A:M S:L",
    "A person has blood group AB. What does this show about the alleles for A and B?",
    [["They are codominant, so both are expressed", ""],
     ["A is dominant to B", "If A were dominant, the person would be group A."],
     ["B is recessive to A", "Both antigens are present, so neither allele is hidden."],
     ["The person must have three alleles", "Three alleles would be more than the usual number carried at this gene in a diploid cell."]],
    "With codominance both alleles are expressed in the phenotype, so both A and B antigens are present.",
    "Are both antigens present or only one?");
  S("a2-sexlinked", "2.1.1", "apply", "produce", "f172/a2#patterns", "C:H R:H A:M S:M",
    "Red–green colour blindness is X-linked recessive. Why is it more common in males?",
    [["Males have one X chromosome, so one recessive allele is expressed", ""],
     ["Males have two X chromosomes", "Two X chromosomes are not the usual male sex-chromosome pattern."],
     ["The allele is carried on the Y chromosome", "It is X-linked, so it is on the X chromosome."],
     ["Females cannot inherit the allele", "Females can inherit it and are usually carriers."]],
    "A male has no second X to carry a dominant allele, so a single recessive allele produces the condition.",
    "How many X chromosomes does a male have?");
  X("a2-sort-pattern", "2.3.1", "apply", "complete", "f172/a2#pedigree", "C:H R:H A:M S:M", {
    type: "sort", stem: "Sort each pedigree clue to the pattern it most suggests.", groups: ["Autosomal dominant", "Autosomal recessive"],
    rows: [["Affected children with two unaffected parents", 1], ["Every affected person has an affected parent", 0], ["Condition appears in every generation", 0], ["Condition skips a generation", 1]],
    model: "Skipping generations and unaffected parents suggest recessive; affected in every generation suggests dominant.",
    explain: "A recessive condition can be carried by unaffected parents. A dominant one is usually visible in each generation.",
    misconception: "One pedigree feature on its own rarely proves the pattern.",
    hintCue: "Can an unaffected parent pass on the condition?" });
  X("a2-family-models", "2.3.1", "apply", "transfer", "f172/a2#pedigree", "C:H R:M A:M S:H", {
    type: "written", stem: "Assume single-gene autosomal inheritance, full expression and no new mutation. Could dominant inheritance, recessive inheritance or both explain the pedigree? For each possible pattern, explain how these parents could have both an affected and an unaffected child.",
    figure: {src: "/human-biology/f172-family-a.svg", width: 400, height: 204,
      alt: "An unaffected father and an affected mother have an affected son and an unaffected daughter."},
    markPoints: ["Both autosomal models fit the family.", "In the dominant model the mother must have one affected allele and one unaffected allele. The father has two unaffected alleles.", "In the recessive model the affected mother has two recessive alleles. The unaffected father must carry one recessive allele to have an affected child."],
    model: "Both fit. For a dominant condition, the affected mother could pass the dominant allele to her son and the other allele to her daughter. For a recessive condition, both children receive a recessive allele from their mother. A carrier father could give their son a second recessive allele and their daughter the dominant allele.",
    explain: "An affected parent and child are consistent with dominant inheritance. Testing the carrier-father possibility shows why that observation alone cannot settle the pattern.",
    misconception: "Seeing the trait in successive generations does not rule out recessive inheritance.",
    hintCue: "Try assigning two alleles to each parent under each model." });
  X("a2-dominant-family-risk", "2.3.1", "apply", "transfer", "f172/a2#pedigree", "C:M R:M A:M S:M", {
    type: "number", stem: "Two parents with the same fully expressed autosomal dominant condition have an unaffected child. Assume no new mutation. Calculate the percentage chance that their next child will have the condition.",
    correct: 75, tolerance: 0, answerUnit: "%", model: "75%.",
    explain: "The unaffected child received a recessive allele from each parent. Both affected parents must therefore be heterozygous. In Aa × Aa, three of the four equally likely outcomes have at least one dominant allele.",
    misconception: "25% is the chance of an unaffected child. A previous birth does not change the chance for the next child.",
    hintCue: "Which allele must each parent have passed to the unaffected child?" });
  X("a2-family-exclusion", "2.3.1", "apply", "transfer", "f172/a2#pedigree", "C:M R:M A:M S:M", {
    type: "written", stem: "In another family, two affected parents have an unaffected child. Assume a single autosomal gene, full expression of the condition and no new mutation. Explain which inheritance pattern you can rule out.",
    markPoints: ["Autosomal recessive inheritance can be ruled out.", "If the condition were recessive, both affected parents would have two recessive alleles. Every child would inherit two recessive alleles and be affected."],
    model: "Recessive inheritance cannot fit. Each affected parent would have only the recessive allele to pass on, so an unaffected child would be impossible under this model.",
    explain: "Two affected parents can have an unaffected child under the dominant model if both parents are heterozygous and each passes on the recessive allele.",
    misconception: "Affected parents need not have two copies of a dominant condition allele.",
    hintCue: "Under a recessive model, which alleles could each affected parent pass on?" });
  S("a2-mutation", "2.2.1", "core", "recognise", "f172/a2#mutation", "C:M R:H A:M S:L",
    "A DNA sequence changes from TAC CGA to TAC CTA. What type of mutation is this?",
    [["Substitution", ""],
     ["Deletion", "No base is lost. The number of bases is the same."],
     ["Duplication", "No section is repeated."],
     ["Inversion", "The altered sequence is not simply the original sequence in reverse order."]],
    "One base is replaced by another (G to T), which is a substitution.",
    "Count the bases before and after.");
  S("a2-frameshift", "2.2.1", "apply", "produce", "f172/a2#mutation", "C:H R:H A:H S:M",
    "Gene A has one base inserted near its start. Gene B has one base substituted near its start. Which protein is likely to be more changed, and why?",
    [["Gene A's, because the insertion shifts every later codon", ""],
     ["Gene B's, because a substitution always changes every amino acid", "A substitution changes one codon at most, so few amino acids change."],
     ["Neither, because single-base changes never affect proteins", "A single-base change can alter a protein; it is not always harmless."],
     ["Both equally, because each changes one base", "The number of bases affected alone does not determine how much the protein changes."]],
    "Bases are read in threes. An inserted base shifts every later codon, so many amino acids change. A substitution changes one codon at most.",
    "How are bases read on the way to amino acids?");
  S("a2-chromosome", "2.3.2", "core", "recognise", "f172/a2#mutation", "C:M R:H A:M S:L",
    "A karyotype shows three copies of chromosome 21. Which change is this?",
    [["A change in chromosome number", ""],
     ["A substitution in one gene", "A substitution changes one base, not a whole chromosome."],
     ["An X-linked recessive allele", "Chromosome 21 is an autosome."],
     ["A change only in chromosome shape", "An extra copy is not merely a change to a chromosome’s shape."]],
    "An extra chromosome 21 (trisomy 21) is a change in chromosome number, as in Down syndrome.",
    "Count the copies.");
  // F172 §1.3.1: interpret co-inheritance using fictional family records.
  X("mapping-marker", "1.3.1", "core", "produce", "f172/1.3.1#markers", "C:L R:M A:L S:L", {
    catchup: "1.3.1", type: "short", stem: "What is the term for an identifiable DNA sequence at a known position that can be tracked through a family?",
    accepted: ["genetic marker","DNA marker","marker","molecular marker"], model: "genetic marker", explain: "A genetic marker provides a known position against which inheritance can be compared.",
    misconception: "A marker need not be the gene responsible for a trait.", hintCue: "Think of an identifiable position." });
  X("mapping-exchange", "1.3.1", "core", "produce", "f172/1.3.1#markers", "C:L R:M A:L S:L", {
    catchup: "1.3.1", type: "short", stem: "Name the meiotic process in which non-sister chromatids of homologous chromosomes exchange corresponding sections.",
    accepted: ["crossing over","crossing-over","crossover","cross over","homologous recombination"], model: "crossing over", explain: "Crossing over can separate a marker from the gene allele it previously accompanied.",
    misconception: "Independent assortment involves the distribution of chromosomes, not an exchange of corresponding sections.", hintCue: "Which process exchanges parts of chromatids?" });
  X("mapping-traceable", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "number", stem: "Of 100 family records, 80 reveal which combination was inherited. Six of those 80 contain a changed combination. What percentage of traceable inheritances changed?",
    correct: 7.5, tolerance: 0, answerUnit: "%", model: "7.5%",
    explain: "6 ÷ 80 × 100% = 7.5%. The other 20 records cannot be classified.", misconception: "Using all 100 records treats unknown combinations as unchanged.", hintCue: "Which records have a known outcome?" });
  X("mapping-unchanged", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "number", stem: "In 120 traceable inheritances, a marker stayed with the same gene allele 108 times. What percentage showed a changed combination?",
    correct: 10, tolerance: 0, answerUnit: "%", model: "10%",
    explain: "120 − 108 = 12 changed combinations. 12 ÷ 120 × 100% = 10%.", misconception: "108 ÷ 120 gives the percentage that stayed together.", hintCue: "Which outcome does the question ask for?" });
  X("mapping-estimate", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "number", stem: "A marker changed combination in 8% of a large group of traceable inheritances. At the same rate, how many changed combinations would you expect among another 150?",
    correct: 12, tolerance: 0, answerUnit: "inheritances", model: "12 inheritances",
    explain: "0.08 × 150 = 12 expected changes. The actual count may differ.", misconception: "Eight percent means eight per hundred, not eight in every group.", hintCue: "Scale the proportion to the new group size." });
  X("mapping-pair", "1.3.1", "apply", "produce", "f172/1.3.1#markers", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "written", stem: "One chromosome of a homologous pair carries T with R. The other carries t with r. A gamete contains T with r. Explain how this combination can form without a mutation.",
    markPoints: ["Crossing over can occur between the gene and marker on non-sister chromatids of homologous chromosomes.", "Exchange between the positions brings existing T and r variants onto the same chromatid."],
    markNotes: [{accept: ["exchange between gene and marker"], notEnough: ["chromosomes simply duplicate"]}, {accept: ["a new combination of existing variants"], notEnough: ["a new allele must form"]}],
    model: "During meiosis, two non-sister chromatids can cross over between the gene and marker. This places T and r on the same chromatid. A gamete can inherit that combination without either allele changing.", explain: "Exchange between the positions brings existing T and r variants onto the same chromatid.", misconception: "Crossing over elsewhere on the chromosome need not separate these two positions.",
    hintCue: "Where must an exchange occur to separate the original pair?" });
  X("mapping-compare", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "written", stem: "Marker U separated from a gene allele in 4 of 20 inheritances. Marker V stayed with the allele in 91 of 100. Justify which marker appears closer to the gene.",
    markPoints: ["Compare the same outcome for both markers: 20% and 9% separated, or 80% and 91% stayed together.", "V stayed with the allele more often, supporting closer linkage in these records."],
    markNotes: [{accept: ["4/20 exceeds 9/100, or 16/20 is less than 91/100"], notEnough: ["4 is less than 91: these counts describe different outcomes"]}, {accept: ["V separated less often, supporting closer linkage"], notEnough: ["V must cause the trait"]}],
    model: "V appears closer. For U, 4 out of 20 separated (20%). For V, 9 out of 100 separated (9%). A marker closer to the gene is less likely to be separated from it by crossing over.",
    explain: "You can also compare the proportions that stayed together: 80% for U and 91% for V.",
    misconception: "U’s count records separation. V’s count records staying together. Choose the same outcome before comparing proportions.",
    hintCue: "For each marker, how often did the original combination stay together?" });
  X("mapping-causal", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "written", stem: "A marker is usually inherited with a condition. Explain how the marker could help locate the gene even if it has no effect on health.",
    markPoints: ["The marker has a known position and can be inherited alongside a nearby gene.", "Frequent co-inheritance points to a region but does not demonstrate that the marker alters biological function."],
    markNotes: [{accept: ["its position identifies a chromosome region"], notEnough: ["it cures the condition"]}, {accept: ["the nearby gene could cause the trait"], notEnough: ["the marker must be harmful"]}],
    model: "The marker’s position is known. If the marker and the condition are usually inherited together, the gene involved may lie nearby. This helps locate the gene even if the marker itself has no effect on health.", explain: "Frequent co-inheritance points to a region but does not demonstrate that the marker alters biological function.", misconception: "Co-inheritance is evidence about position, not proof of a causal effect.",
    hintCue: "Which fact about the marker is already known?" });
  X("mapping-distance", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "written", stem: "A marker changed combination in 5% of the records. A student reports that it lies five DNA bases from the gene. Explain the error.",
    markPoints: ["Five percent describes an observed proportion of inheritances, not a physical length.", "The data can indicate relative linkage but do not give a distance in bases."],
    markNotes: [{accept: ["a fraction of recorded combinations"], notEnough: ["five crossing overs in each meiosis"]}, {accept: ["relative position only, not an exact base count"], notEnough: ["percent and bases are equivalent"]}],
    model: "Five out of every hundred traceable inheritances showed separation in this sample. That frequency cannot be read as five bases of DNA.", explain: "The data can indicate relative linkage but do not give a distance in bases.", misconception: "A percentage has no unit of DNA length.",
    hintCue: "What was counted to obtain the percentage?" });
  X("mapping-none", "1.3.1", "apply", "produce", "f172/1.3.1#comparison", "C:M R:M A:M S:M", {
    catchup: "1.3.1", type: "written", stem: "In a small family sample, no changed combinations were recorded for a marker and a gene. Assess whether this establishes that the marker and gene occupy the same position.",
    markPoints: ["A small sample can miss a separation that occurs infrequently.", "The result is consistent with close linkage, but additional records could reveal changed combinations."],
    markNotes: [{accept: ["an uncommon exchange may be absent by chance"], notEnough: ["the result is impossible"]}, {accept: ["close but distinct positions remain possible"], notEnough: ["the marker and gene must be identical"]}],
    model: "No separation was observed in these records. A rare exchange between distinct nearby positions could have been missed.", explain: "The result is consistent with close linkage, but additional records could reveal changed combinations.", misconception: "Zero observed events does not establish zero probability.",
    hintCue: "Could a rare event fail to appear in a small sample?" });

  // F172 §2.3.3: family evidence and observed group risk.
  X("complex-polygenic", "2.3.3", "core", "produce", "f172/2.3.3#inheritance", "C:L R:M A:L S:L", {
    catchup: "2.3.3", type: "short", stem: "Which term describes inheritance in which variants at many genes contribute to a trait?",
    accepted: ["polygenic","polygenic inheritance","polygenicity"], model: "polygenic", explain: "Polygenic inheritance involves more than one gene.",
    misconception: "Having several alleles at one gene is a different idea.", hintCue: "What does the prefix for ‘many’ suggest?" });
  X("complex-tendency", "2.3.3", "core", "produce", "f172/2.3.3#inheritance", "C:L R:M A:L S:L", {
    catchup: "2.3.3", type: "short", stem: "Name the inherited tendency that increases a person’s chance of developing a condition.",
    accepted: ["genetic predisposition","inherited predisposition","genetic susceptibility","inherited susceptibility","predisposition"], model: "genetic predisposition", explain: "A genetic predisposition changes the probability of developing a condition.",
    misconception: "Inheriting a tendency does not mean the condition will develop.", hintCue: "The term describes susceptibility." });
  X("complex-proportion", "2.3.3", "apply", "produce", "f172/2.3.3#groups", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "number", stem: "Of 160 people initially without type 2 diabetes, 24 developed it during eight years of follow-up. Everyone was followed for all eight years. What percentage developed the condition?",
    correct: 15, tolerance: 0, answerUnit: "%", model: "15%",
    explain: "24 ÷ 160 × 100% = 15% over eight years.", misconception: "Use everyone at risk at the start as the denominator.", hintCue: "Which group could develop the condition during follow-up?" });
  X("complex-relative", "2.3.3", "apply", "produce", "f172/2.3.3#groups", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "number", stem: "Over the same period, 12 of 60 people with a family history developed a condition, compared with 15 of 150 without a family history. How many times as high was the observed risk in the first group?",
    correct: 2, tolerance: 0, answerUnit: "times", model: "2 times",
    explain: "12 ÷ 60 = 20%, while 15 ÷ 150 = 10%. The ratio is 20 ÷ 10 = 2.", misconception: "Comparing the case counts alone would overlook the different group sizes.", hintCue: "Find a risk for each group before comparing them." });
  X("complex-difference", "2.3.3", "apply", "produce", "f172/2.3.3#groups", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "number", stem: "Over five years the observed risk was 14% in one group and 9% in another. What was the difference in percentage points?",
    correct: 5, tolerance: 0, answerUnit: "percentage points", model: "5 percentage points",
    explain: "14 − 9 = 5 percentage points.", misconception: "A percentage-point difference uses subtraction. A risk ratio uses division.", hintCue: "Which comparison asks for the gap between two percentages?" });
  X("complex-pedigree", "2.3.3", "apply", "produce", "f172/2.3.3#family", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "written", stem: "Type 2 diabetes occurs in three successive generations. Explain why this observation alone does not establish dominant single-gene inheritance.",
    markPoints: ["Many variants can contribute to susceptibility to type 2 diabetes.", "Relatives can share exposures as well as variants, so cases can cluster without one dominant allele."],
    markNotes: [{accept: ["polygenic condition"], notEnough: ["it skips generations"]}, {accept: ["shared exposures may also contribute"], notEnough: ["all family disorders are dominant"]}],
    model: "Affected people in successive generations show family clustering. Several genes and shared environments can produce that pattern without dominant inheritance at one gene.", explain: "Relatives can share exposures as well as variants, so cases can cluster without one dominant allele.", misconception: "A pattern that resembles dominant inheritance does not establish its mechanism.",
    hintCue: "What else can make relatives resemble each other?" });
  X("complex-siblings", "2.3.3", "apply", "produce", "f172/2.3.3#family", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "written", stem: "Two siblings grow up together. Only one develops a complex condition. Explain one inherited reason and one environmental reason their outcomes could differ.",
    markPoints: ["Siblings can inherit different combinations of risk variants.", "They can have different exposures or activity patterns even while sharing a home."],
    markNotes: [{accept: ["different combinations of risk alleles"], notEnough: ["one inherited the disease gene"]}, {accept: ["different diets or opportunities for activity"], notEnough: ["the environment matters"]}],
    model: "Each sibling can inherit a different combination of variants and have different environmental exposures. Both can affect the chance of developing the condition.", explain: "They can have different exposures or activity patterns even while sharing a home.", misconception: "Sharing parents does not mean siblings inherit identical combinations of alleles.",
    hintCue: "Which influences can vary within one household?" });
  X("complex-activity", "2.3.3", "apply", "produce", "f172/2.3.3#family", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "written", stem: "Explain how regular physical activity could reduce the risk of type 2 diabetes in someone with an inherited predisposition.",
    markPoints: ["Physical activity can improve the response of body cells to insulin.", "This can help regulate blood glucose even though the inherited risk variants remain."],
    markNotes: [{accept: ["cells respond better to insulin"], notEnough: ["exercise is healthy"]}, {accept: ["improved blood glucose regulation"], notEnough: ["the risk alleles disappear"]}],
    model: "Activity can improve insulin sensitivity and help control blood glucose. It can reduce risk without changing the alleles inherited from the parents.", explain: "This can help regulate blood glucose even though the inherited risk variants remain.", misconception: "A reduced risk does not guarantee prevention.",
    hintCue: "What can change in body cells without their inherited alleles changing?" });
  X("complex-association", "2.3.3", "apply", "produce", "f172/2.3.3#groups", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "written", stem: "A study finds more cases of a complex condition in families with a history of it. Researchers recorded family history but no information about diet or activity. Explain what limits their interpretation of the family pattern.",
    markPoints: ["Family history captures both shared genetic and environmental influences.", "Without measuring other influences, the study cannot attribute the difference specifically to genes."],
    markNotes: [{accept: ["shared environment as well as genes"], notEnough: ["the study is biased"]}, {accept: ["diet or activity may contribute to the difference"], notEnough: ["family history proves genetic causation"]}],
    model: "The association could reflect inherited variants, shared exposures or both. The records cannot separate their contributions.", explain: "Without measuring other influences, the study cannot attribute the difference specifically to genes.", misconception: "A family association alone is insufficient evidence of a purely inherited cause.",
    hintCue: "What could relatives share besides variants?" });
  X("complex-individual", "2.3.3", "apply", "produce", "f172/2.3.3#groups", "C:M R:M A:M S:M", {
    catchup: "2.3.3", type: "written", stem: "In a fictional group with a family history, 20% developed a condition over six years. A participant says that staying unaffected for six years means they have no inherited susceptibility. Assess that conclusion.",
    markPoints: ["Most members of that group stayed unaffected during the study, even though some could carry risk variants.", "The six-year group result cannot determine one participant’s genotype or lifetime outcome."],
    markNotes: [{accept: ["susceptibility can exist without disease"], notEnough: ["the chance is zero"]}, {accept: ["six years is not a lifetime prediction"], notEnough: ["everyone eventually develops it"]}],
    model: "Remaining unaffected during the study is compatible with carrying risk variants. The figure describes the group over six years and does not establish this person’s genotype or future health.", explain: "The six-year group result cannot determine one participant’s genotype or lifetime outcome.", misconception: "A person can carry risk variants without developing the condition.",
    hintCue: "Which facts about this individual did the study actually measure?" });

  X("a2-polygenic", "2.3.3", "stretch", "transfer", "f172/a2#mutation", "C:H R:M A:H S:H", {
    type: "written", stem: "A family pedigree for type 2 diabetes does not fit a simple dominant or recessive pattern. Explain why.",
    markPoints: ["Type 2 diabetes is influenced by many genes, each with a small effect (polygenic).", "Environmental factors such as diet and activity also affect whether it develops.", "So relatives share some risk alleles, but the condition does not follow single-gene ratios."],
    model: "Many genes and environmental factors contribute, so inheritance raises risk rather than following a single-gene pattern.",
    explain: "Complex conditions combine many genes and environment, so a pedigree shows clustering, not clear ratios.",
    misconception: "A complex condition is not caused by one dominant or recessive allele.",
    hintCue: "How many genes contribute, and what else matters?" });

  // ------------------------------------------------------------ Area 3 testing and counselling
  S("a3-scope", "3.1.2", "warmup", "recognise", "f172/a3#worked", "C:L R:L A:M S:L",
    "A test looks only for variant A and does not detect it. What does the result show?",
    [["Variant A was not detected, within the limits of the test", ""],
     ["The person has no genetic variants at all", "The test looked for one variant only."],
     ["Variant B is also absent", "Variant B is outside the test's scope."],
     ["The person cannot develop the condition", "Other variants or causes are not ruled out."]],
    "A result only answers the question the test asked. Other variants were not looked for.",
    "What did the test look for?");
  S("a3-counsel", "3.1.1", "core", "recognise", "f172/a3#consent", "C:L R:M A:M S:L",
    "What is the role of a genetic counsellor?",
    [["To help people understand a condition, its risks and their choices, so they can decide", ""],
     ["To decide whether the person should have a test", "The person decides. The counsellor supports the decision."],
     ["To carry out the laboratory test and report the result to the person's doctor", "Testing is done in a laboratory. Counselling explains and supports."],
     ["To give a treatment for the condition and monitor how well it is working", "Counselling informs. It is not a treatment."]],
    "Counsellors explain risk and what a test can and cannot show, and support informed decisions made by the person.",
    "Who makes the decision?");
  X("a3-before-after", "3.1.1", "core", "complete", "f172/a3#consent", "C:M R:M A:M S:L", {
    type: "sort", stem: "Sort each purpose into counselling before or after a test.", groups: ["Before a test", "After a test"],
    rows: [["Help decide whether to be tested", 0], ["Explain what the result means", 1], ["Explain what the test can and cannot show", 0], ["Discuss implications for relatives", 1]],
    model: "Before: deciding and understanding limits. After: interpreting the result and its implications.",
    explain: "Counselling supports both the decision to test and the understanding of the result.",
    misconception: "Counselling is not only given after a result.",
    hintCue: "Which tasks need a result to exist?" });
  S("a3-uncertain", "3.3.1", "apply", "produce", "f172/a3#tests", "C:M R:M A:H S:M",
    "A test identifies a variant whose effect is unknown. How should the result be described?",
    [["A variant was found, but its effect on health is uncertain", ""],
     ["The person will definitely develop the condition", "Finding a variant does not establish its effect."],
     ["The test has failed and must be ignored", "The test worked. The interpretation is uncertain."],
     ["The variant cannot be passed to children", "Whether it can be inherited does not depend on knowing its effect."]],
    "A result may identify a variant without establishing what effect it will have, so uncertainty is reported.",
    "Does finding a variant tell you its effect?");
  S("a3-family", "3.3.1", "apply", "produce", "f172/a3#privacy", "C:M R:H A:H S:M",
    "Why can a person's genetic result raise issues for their relatives?",
    [["Relatives may share the same variant", ""],
     ["Relatives' results are always identical to the person's", "Being related does not mean that two people have identical genetic results."],
     ["Results are automatically sent to all relatives", "Genetic test results are confidential; they are not automatically sent to relatives."],
     ["Genetic variants cannot be inherited", "Some genetic variants pass from parents to children, so they are not all non-inheritable."]],
    "Because variants are inherited, one person's result can carry information about relatives' risk, which raises consent and privacy questions.",
    "Who else could carry the same allele?");
  S("a3-screen", "3.2.2", "core", "recognise", "f172/a3#timing", "C:M R:H A:M S:L",
    "What is the difference between a prenatal screening test and a diagnostic test?",
    [["Screening estimates risk; a diagnostic test confirms whether a condition is present", ""],
     ["Screening gives a definite diagnosis", "A screening result is not by itself a definite diagnosis."],
     ["Diagnostic tests can only be done after the baby has been born", "Diagnostic tests can be done before birth."],
     ["They are the same test, and the names are used for different groups of people", "They have different purposes and accuracy."]],
    "Screening identifies higher chance. A diagnostic test gives a definite answer, often with more risk or cost.",
    "Which one gives a definite answer?");
  S("a3-newborn", "3.2.2", "apply", "produce", "f172/a3#timing", "C:M R:H A:M S:M",
    "Why are newborn babies screened for some genetic conditions, such as PKU?",
    [["Early treatment can prevent harm before symptoms appear", ""],
     ["Screening cures the condition", "Screening identifies babies; treatment follows."],
     ["It diagnoses every possible genetic condition", "Only selected conditions are screened."],
     ["It tells parents which conditions their other children have", "It tests the newborn only."]],
    "For conditions such as PKU, early diet changes can prevent damage, so finding them early matters.",
    "Why does timing matter?");
  X("embryo-result-limit", "3.2.3", "apply", "transfer", "f172/a3#timing", "C:M R:L A:M S:M", {
    type: "written", stem: "An IVF clinic tests an embryo for a condition that runs in a family. The result indicates that the embryo is unaffected. Explain how the result could guide transfer and why it cannot guarantee a live birth.",
    markPoints: ["The result can help the family and clinic choose an embryo less likely to develop the condition tested for.", "After transfer, the embryo must still implant and continue developing before a live birth can occur."],
    markNotes: [{accept:["the finding can inform selection for this particular inherited condition"],notEnough:["the test cured the embryo"]},{accept:["a transferred embryo may not implant, or the pregnancy may not continue"],notEnough:["it might not work, without saying which later step is uncertain"]}],
    model: "The result can guide the choice of an embryo with a low risk of the family’s condition. Testing occurs before transfer. A transferred embryo still needs to implant and develop, so the result cannot establish that a baby will be born.",
    explain: "A genetic finding and the outcome of a future pregnancy answer different questions.",
    misconception: "Testing provides information about the embryo. It does not change its inherited variants.", hintCue: "What still has to happen after the embryo is transferred?" });
  S("a3-pgd", "3.2.3", "apply", "produce", "f172/a3#timing", "C:H R:H A:H S:M",
    "In preimplantation testing, what is tested?",
    [["Cells from embryos made by IVF, before one is transferred to the uterus", ""],
     ["The fetus during pregnancy", "That is prenatal testing."],
     ["The parents' blood, to see which alleles they carry, and nothing else", "Parental blood can show carrier status; it does not test the cells made during IVF."],
     ["Sperm cells from the father, tested before they fertilise an oocyte", "A sperm cell alone has not yet formed an embryo."]],
    "Embryos are produced by IVF, a few cells are tested, and an embryo without the variant can be chosen for transfer.",
    "When is the embryo tested?");
  X("a3-partial-match", "3.3.2", "apply", "transfer", "f172/a3#database", "C:M R:M A:M S:M", {
    type: "written", stem: "Only four markers could be read from a sample. One database profile matches all four. Explain why this result alone cannot establish who supplied the sample.",
    markPoints: ["Other people may share the four marker results.", "The database search compares only those markers and the profiles it contains. A possible source may be absent."],
    markNotes: [{accept:["People can match at these four markers and differ at others."],notEnough:["DNA is unreliable. Identify what limits this comparison."]},{accept:["The actual source could share these markers and have no profile in the database."],notEnough:["There was only one match. This refers only to the searched records."]}],
    model: "The four markers are consistent with the listed person. Someone outside the database could have the same four results. More markers or independent evidence would help distinguish the possible sources.",
    explain: "A unique match within the searched records does not rule out people outside them.", misconception: "A DNA database contains a profile for everyone.", hintCue: "Who was included in the comparison?" });
  X("a3-database-search", "3.3.2", "apply", "transfer", "f172/a3#database", "C:M R:M A:M S:M", {
    type: "written", stem: "Volunteers agreed to store DNA profiles for a health study. A transport company asks to use them to identify travellers. Explain the surveillance concern and one safeguard that addresses it.",
    markPoints: ["People could be identified or tracked for a purpose outside the agreed study.", "Restrict access or searches to the approved health study, or require a separate consent decision for the proposed use."],
    markNotes: [{accept:["Repeated searches could reveal where a volunteer has travelled."],notEnough:["The data are private. Explain what the company could learn."]},{accept:["Deny the company access to the research profiles."],notEnough:["Store the data carefully. Specify a measure that limits this use."]}],
    model: "Matching profiles could identify volunteers as they travel. They agreed to health research. Restrict database searches to that purpose and refuse the company's request.",
    explain: "Consider what people agreed to and who can run a search. A secure database can still be misused by someone with access.", misconception: "Agreement to DNA storage covers every later search.", hintCue: "Compare the purpose of the original study with the proposed search." });
  X("a3-insurance", "3.3.2", "stretch", "transfer", "f172/a3#privacy", "C:H R:M A:H S:H", {
    type: "written", stem: "An employer asks to see applicants' genetic test results. Evaluate whether this would be justified.",
    markPoints: ["Genetic results are confidential and sharing them needs consent.", "Most variants change risk, not certainty, so a result does not predict future health or ability to work.", "Using results could lead to discrimination against people who are, and may stay, healthy."],
    model: "It would not be justified: results are private, usually show risk rather than certainty, and could be used to discriminate.",
    explain: "Weigh privacy and consent against what a result can actually predict.",
    misconception: "A genetic variant is not the same as having or developing a condition.",
    hintCue: "What does a result predict, and who should control it?" });

  // ------------------------------------------------------------ Area 4 therapy and engineering
  S("a4-aim", "4.1", "warmup", "recognise", "f172/a4#methods", "C:L R:M A:M S:L",
    "What is the general aim of gene therapy?",
    [["To alter gene activity in target cells to treat a disorder", ""],
     ["To replace every gene in the body", "Replacing every gene in every cell goes far beyond a treatment aimed at a particular disorder."],
     ["To change a person's blood group", "This is not the aim of gene therapy."],
     ["To prevent all infections", "Gene therapy does not prevent all infections; infection prevention depends on other measures."]],
    "Gene therapy aims to change gene activity in target cells, by adding a copy, changing expression or editing DNA.",
    "What does the therapy change, and where?");
  S("a4-somatic", "4.1", "core", "recognise", "f172/a4#worked", "C:M R:M A:H S:L",
    "Why does somatic gene therapy not usually change what a person passes to their children?",
    [["It treats body cells, not the cells that form gametes", ""],
     ["It changes every cell in the body", "Only cells exposed to the treatment are directly altered."],
     ["It always uses germline cells", "Germline refers to reproductive cells or early embryos; this option says the treatment always uses them."],
     ["Children never inherit genes", "Children inherit genetic information from their parents."]],
    "Somatic treatment affects treated body cells, so the alleles in gametes are not routinely altered.",
    "Which cells pass alleles to children?");
  X("a4-protein", "4.1", "core", "complete", "f172/a4#worked", "C:M R:M A:M S:M", {
    type: "order", stem: "Put the steps by which a gene therapy can improve a tissue in order.",
    items: ["A functional gene copy is delivered to target cells", "The treated cells express the gene", "The cells make more of the functional protein", "Tissue function may improve if enough cells respond"],
    model: "Delivery → expression → protein → tissue function",
    explain: "Improvement depends on delivery, expression and enough cells making enough protein.",
    misconception: "Delivering a gene does not by itself guarantee more protein.",
    hintCue: "Start with getting the gene into the cell." });
  S("a4-delivery", "4.1", "apply", "produce", "f172/a4#methods", "C:M R:M A:H S:M",
    "A therapy reaches only 5% of target cells. Why might symptoms barely improve?",
    [["Too few cells make enough of the protein to restore function", ""],
     ["The gene copy must be faulty", "A working gene is not guaranteed to relieve symptoms in every situation."],
     ["Therapies work only in 100% of cells", "Partial delivery can help if enough cells respond."],
     ["The patient's genotype has changed in every cell", "Only treated cells are changed."]],
    "Delivery and the proportion of target cells reached affect the outcome.",
    "How many cells received the gene?");
  S("a4-exvivo", "4.1", "apply", "produce", "f172/a4#delivery", "C:M R:H A:H S:M",
    "A clinic must check that cells have taken up a new gene before the patient receives them. Which approach allows this?",
    [["Ex vivo: cells are treated outside the body and checked first", ""],
     ["In vivo: the gene is delivered to cells inside the body", "In vivo means delivery into the patient's body; the check is requested before the patient receives the cells."],
     ["Germline editing of an embryo, so every cell in the person carries the change", "The patient is already born, and germline editing would not let the clinic check the patient's cells first."],
     ["Engineering bacteria to make the protein, which is then injected as a drug", "That makes a product in bacteria and does not change the patient's cells."]],
    "Treating cells outside the body lets the cells be checked before return. In vivo delivery treats cells inside the body.",
    "Where are the cells treated?");
  S("a4-engineering", "4.2.1", "core", "recognise", "f172/a4#engineering", "C:M R:H A:M S:L",
    "Bacteria are given the human insulin gene to make insulin. How does this differ from gene therapy?",
    [["It uses an engineered organism to make a product, not to treat a person's cells", ""],
     ["It changes the patient's own insulin genes", "The insulin gene described enters bacterial cells, not pancreatic cells."],
     ["It is the same as gene therapy, because a human gene is moved into cells in both", "Moving a human gene into cells does not make every procedure gene therapy."],
     ["It changes human gametes so that the change is passed to children", "Only bacteria are changed."]],
    "Genetic engineering can produce useful products in other organisms. Gene therapy changes gene activity in the patient's own cells.",
    "Whose cells are changed?");
  S("a4-editing", "4.2.2", "apply", "produce", "f172/a4#engineering", "C:H R:H A:H S:M",
    "Which is a limitation of genome editing in human cells?",
    [["Edits can occur at unintended sites in the genome", ""],
     ["It can only change bacterial DNA", "It is used in human cells too."],
     ["It changes every gene at once", "It targets chosen sequences."],
     ["It cannot change any DNA sequence", "It can change a chosen sequence."]],
    "Editing tools can act at unintended sites (off-target effects), so results must be checked.",
    "Is every edit exactly where it was intended?");
  X("a4-germline", "4.2.2", "stretch", "transfer", "f172/a4#delivery", "C:H R:M A:H S:H", {
    type: "written", stem: "Compare editing an embryo with somatic gene therapy for an inherited disorder. Evaluate one benefit and two concerns of editing the embryo.",
    markPoints: ["Embryo editing could change every cell, including gametes, so the change could be inherited and prevent the disorder in later generations.", "Unintended edits would also be inherited and could cause harm that is hard to predict.", "Future generations cannot consent, and there are concerns about non-medical uses."],
    model: "Embryo editing could prevent inheritance, but off-target changes would be passed on and future generations cannot consent.",
    explain: "The key difference is inheritance: germline changes pass to children, somatic ones do not.",
    misconception: "Somatic therapy does not routinely alter inheritance.",
    hintCue: "Which change can be passed to children, and why does that matter?" });

  // ------------------------------------------------------------ further Area 3 and 4
  S("a3-chromtest", "3.1.2", "core", "recognise", "f172/a3#kinds", "C:M R:H A:M S:L",
    "Which test would show an extra whole chromosome?",
    [["A karyotype of the person's chromosomes", ""],
     ["A test for one base substitution in a gene", "That looks at one site and would miss whole-chromosome changes in other places."],
     ["A blood glucose test", "This measures a substance in blood, not chromosomes."],
     ["A test of enzyme activity in the liver", "A biochemical test does not count chromosomes."]],
    "A karyotype shows the number and structure of chromosomes, so it detects an extra chromosome.",
    "Which test looks at whole chromosomes?");
  S("a3-predictive", "3.2.1", "apply", "produce", "f172/a3#kinds", "C:M R:H A:H S:M",
    "A healthy adult with a family history is tested for a variant linked to a late-onset condition. What type of test is this?",
    [["A predictive test", ""],
     ["A diagnostic test, because the person already has symptoms of the condition", "The person is healthy, so the test is not confirming a present condition."],
     ["An ancestry test", "Ancestry tests estimate origins, not health risk."],
     ["A newborn screening test", "The person is an adult."]],
    "A predictive test looks for a variant before symptoms appear. A diagnostic test confirms a suspected condition.",
    "Does the person have symptoms yet?");
  S("a4-invivo", "4.1", "core", "recognise", "f172/a4#delivery", "C:M R:H A:M S:L",
    "Which describes in vivo gene therapy?",
    [["The gene is delivered to cells while they are inside the body", ""],
     ["Cells are removed, treated in a laboratory and returned to the body", "That describes ex vivo therapy."],
     ["The gene is put into bacteria to make a protein", "That is genetic engineering of bacteria."],
     ["The gametes are edited before fertilisation", "That is germline, not in vivo somatic therapy."]],
    "In vivo means inside the body. Ex vivo treats cells outside and returns them.",
    "Where are the cells when they are treated?");
  X("a4-match", "4.2.1", "core", "complete", "f172/a4#methods", "C:M R:M A:M S:L", {
    type: "match", stem: "Match each approach to what it does.",
    pairs: [["Adding a functional gene copy", "Gives cells a working version to express"], ["Changing expression", "Alters how much of an existing gene is used"], ["Editing DNA", "Changes a chosen DNA sequence"], ["Genetic engineering of bacteria", "Makes a product such as insulin"]],
    model: "Add a copy, change expression, edit a sequence, or engineer an organism to make a product.",
    explain: "The first three are ways gene therapy changes gene activity. Engineering bacteria makes a product instead.",
    misconception: "Engineering bacteria does not change the patient's cells.",
    hintCue: "Which one changes cells outside the patient?" });
  S("a4-immune", "4.1", "apply", "produce", "f172/a4#delivery", "C:H R:H A:H S:M",
    "Some therapies use a modified virus to deliver a gene. Why can a second dose work less well?",
    [["The immune system may respond to the virus used for delivery", ""],
     ["The gene is lost from every cell after the first dose", "Loss of the gene does not explain why delivery is weaker."],
     ["Viruses cannot enter human cells, so the gene never reaches them", "Modified viruses are used because they can enter cells."],
     ["The patient's genotype changes in every cell after the first dose", "Only treated cells are changed."]],
    "An immune response to the delivery virus can reduce how well later doses reach cells.",
    "How does the body respond to a virus it has met before?");
  X("a4-benefit-risk", "4.1", "apply", "complete", "f172/a4#delivery", "C:M R:M A:H S:M", {
    type: "sort", stem: "Sort each point into a benefit or a limitation of gene therapy.", groups: ["Benefit", "Limitation"],
    rows: [["Can treat the cause rather than only symptoms", 0], ["Only some target cells may be reached", 1], ["An immune response to the delivery method", 1], ["A single treatment may last a long time", 0]],
    model: "Benefits: treats the cause, may last. Limitations: partial delivery, immune response.",
    explain: "Weigh the possible lasting effect against the practical limits of delivery.",
    misconception: "Gene therapy does not always reach every target cell.",
    hintCue: "Which points make the therapy less effective?" });

  // ---- NEA gap fixes (21 Dec): variants and evolution, comparisons with national statistics (1.3.1, 1.3.2)
  S("a1-variants-evolution", "1.3.1", "core", "produce", "f172/1.3.1.evolution#source", "C:M R:M A:M S:M",
    "Why do gene variants and recombination matter for evolution?",
    [["They produce genetic variation that natural selection can act on", ""],
     ["They make all offspring identical to their parents", "Identical offspring would not account for new combinations of inherited material."],
     ["They change an individual's genes to suit the environment", "Variants arise by chance, not because they are needed."],
     ["They stop harmful alleles from being passed on", "Harmful alleles can still be inherited; selection changes how common they are."]],
    "Variants and recombination create differences between individuals. If some differences affect survival or reproduction, allele frequencies can change over generations.", "What does natural selection need to work on?");
  X("population-percentage", "1.3.2", "core", "produce", "f172/1.3.2.nationaldata#compare", "C:L R:M A:L S:M", {
    type:"number",stem:"In a fictional sample of 60 volunteers, 15 have blood group B. Calculate the percentage of volunteers with group B.",
    correct:25,tolerance:0,answerUnit:"%",model:"25%",explain:"15 ÷ 60 × 100% = 25%. The denominator is everyone in the sample.",misconception:"15 is a count. The percentage also depends on the group total.",hintCue:"How many volunteers could have been counted?" });
  X("population-gap", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"number",stem:"In fictional data, 18 of 90 local participants and 120 of 800 survey participants have group O blood. By how many percentage points is the local proportion higher?",
    correct:5,tolerance:0,answerUnit:"percentage points",model:"5 percentage points",explain:"18 ÷ 90 = 20%. The survey proportion is 120 ÷ 800 = 15%. Subtracting gives 5 percentage points.",misconception:"The bigger survey can have a larger count but a smaller proportion.",hintCue:"Convert each count using its own denominator." });
  X("population-spread", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"Two groups both have a mean height of 168 cm. Heights range from 158 to 178 cm in A and 149 to 187 cm in B. Compare what the mean and range show.",
    markPoints:["The groups have the same average height.", "B has a wider range (38 cm compared with 20 cm), so its extremes are farther apart."],
    markNotes:[{accept:["equal means"],notEnough:["everyone has the same height"]},{accept:["B spans 18 cm more"],notEnough:["everyone in B is taller"]}],
    model:"The averages are the same. B spans 38 cm and A spans 20 cm, so the extreme heights are farther apart in B.",
    explain:"A mean summarises the centre. The range uses only the two extremes.",misconception:"Equal means do not imply equal variation.",hintCue:"Compare maximum minus minimum in each group." });
  X("population-sampling", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"An athletics club recruits 200 of its members for a height survey. Explain why recruiting another 200 from the same club may still give a poor estimate for all local teenagers.",
    markPoints:["Club members may differ systematically from teenagers who do not join.", "Increasing the number of club members still leaves non-members unrepresented."],
    markNotes:[{accept:["volunteers come from a selected group"],notEnough:["200 is small without addressing selection"]},{accept:["a broader sampling frame is needed"],notEnough:["double the sample"]}],
    model:"The club represents a selected group of teenagers. A larger club sample may give a more stable club average, but still leaves out teenagers who are not members.",
    explain:"Sample size and who gets included affect different aspects of a comparison.",misconception:"A large sample can still be unrepresentative.",hintCue:"Who has no chance to take part?" });
  X("population-method", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"A local group measured height in shoes. The comparison survey measured barefoot. Explain the likely effect on the comparison and describe how to make the measurements comparable.",
    markPoints:["Shoes can increase the local readings relative to barefoot readings.", "Measure the local group barefoot using the same height protocol as the survey."],
    markNotes:[{accept:["the local mean may be inflated"],notEnough:["there is human error"]},{accept:["repeat both groups under matched conditions"],notEnough:["subtract an assumed shoe height"]}],
    model:"Shoe soles add height, which could make the local mean appear higher. Measure the local group barefoot using the survey method before comparing the means.",
    explain:"A method difference can imitate a difference between populations.",misconception:"Measuring more people in shoes does not remove the method difference.",hintCue:"Which change affects the recorded value without changing the person's height?" });
  X("population-age-mix", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"Two school surveys find the same mean height within each age band. Older pupils are taller on average. School B includes a larger proportion of older pupils. Explain why B could have a higher overall mean.",
    markPoints:["Older pupils contribute higher measurements on average.", "Their greater share gives those measurements more weight in B's overall mean."],
    markNotes:[{accept:["the taller age band has higher values"],notEnough:["B has more pupils overall"]},{accept:["age composition changes the combined mean"],notEnough:["B pupils must be taller at each age"]}],
    model:"A larger fraction of B's measurements comes from the taller age band. This can raise B's overall mean even when the schools have identical means within each band.",
    explain:"Compare age-specific data before interpreting an overall difference.",misconception:"An overall difference need not appear within each age band.",hintCue:"Which pupils contribute a larger share of B's readings?" });
  X("population-cause", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"A survey reports different mean heights for two self-reported ethnic groups. Explain why this comparison alone cannot establish that inherited differences caused the gap.",
    markPoints:["The means describe the measured groups without separating genetic and environmental influences.", "A relevant difference such as age composition or childhood nutrition could contribute."],
    markNotes:[{accept:["ethnicity is not a measurement of the genes affecting height"],notEnough:["the groups have different labels"]},{accept:["different recruitment could change who was included"],notEnough:["it must be diet"]}],
    model:"The labels describe how people identified themselves. The comparison did not isolate inherited influences. For example, differences in childhood nutrition could also affect height.",
    explain:"A plausible alternative can limit a causal claim without itself being proven.",misconception:"A group average cannot identify the cause of an individual person's height.",hintCue:"What influences on growth did the comparison leave unmeasured?" });
  X("population-summary", "1.3.2", "core", "produce", "f172/1.3.2.nationaldata#compare", "C:M R:L A:M S:M", {
    type:"written",stem:"Describe how to summarise ABO blood groups for comparison between two samples of unequal size.",
    markPoints:["Count people in each blood group separately within each sample.", "Divide by the total for that sample and report proportions or percentages."],
    markNotes:[{accept:["tabulate frequencies by category"],notEnough:["calculate a mean blood group"]},{accept:["use relative frequencies for each sample"],notEnough:["compare raw counts alone"]}],
    model:"Count A, B, AB and O in each sample. Express each count as a percentage of its own sample total so that the two distributions can be compared.",
    explain:"The blood-group labels are categories without a numerical scale.",misconception:"Giving each category a number would not make an average biologically meaningful.",hintCue:"How can you account for different numbers of participants?" });
  X("population-individual", "1.3.2", "apply", "transfer", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M", {
    type:"written",stem:"A national survey reports a mean height of 166 cm for an age group. Explain whether a student of that age who is 171 cm tall must have an unusual height.",
    markPoints:["The student is above the group mean.", "The spread or distribution is needed to judge how common 171 cm is."],
    markNotes:[{accept:["5 cm above average"],notEnough:["above average therefore unusual"]},{accept:["a percentile or frequency distribution would help"],notEnough:["measure the same student again"]}],
    model:"The student is 5 cm above the mean. That difference could be common or rare. The mean alone gives no information about how many people have heights around 171 cm.",
    explain:"An average is not an upper limit.",misconception:"A value can differ from the mean and still be common.",hintCue:"Which information about variation is missing?" });
  X("evo-new-allele", "1.3.1", "core", "produce", "f172/1.3.1.evolution#source", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Which process can create a new allele by changing the DNA sequence?",
    accepted: ["mutation", "a mutation", "gene mutation", "a gene mutation"],
    model: "Mutation.",
    explain: "A change in the DNA sequence can produce a new version of a gene.",
    misconception: "Shuffling existing alleles can give a new combination without a new allele.",
    hintCue: "Think about the origin of a new DNA sequence."
  });
  X("evo-new-pair", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#source", "C:M R:M A:M S:M", {
    type: "written",
    stem: "The alleles A and b are both present in a parent, on different copies of a chromosome. A gamete carries A and b together on one chromosome. Explain how crossing over could account for this.",
    markPoints: ["Homologous chromosomes exchange corresponding sections during meiosis.", "The exchange can bring existing A and b together on one chromosome."],
    markNotes: [
      {accept: ["Non-sister chromatids of a homologous pair can exchange matching segments."], notEnough: ["Chromosomes swap. Specify which parts exchange."]},
      {accept: ["A segment carrying b can join the chromatid carrying A."], notEnough: ["A new allele is made. Both alleles already existed."]}
    ],
    model: "An exchange between the two gene positions can bring A and b together. Neither allele needs to have changed its DNA sequence.",
    explain: "Distinguish a new pairing of alleles from a new version of either gene.",
    misconception: "A new combination alone is not evidence of a mutation.",
    hintCue: "Which part of each chromosome changes places?"
  });
  X("evo-frequency", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A sample of 60 people contains 18 copies of allele R. Each person carries two copies of the gene. Calculate the percentage of gene copies that are R.",
    correct: 15,
    tolerance: 0.001,
    answerUnit: "%",
    model: "15%",
    explain: "There are 60 × 2 = 120 gene copies. The percentage is 18 ÷ 120 × 100% = 15%.",
    misconception: "Dividing by 60 counts people in the denominator, but the numerator counts gene copies.",
    hintCue: "How many copies of this gene are present altogether?"
  });
  X("evo-sample-count", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "One generation has 20 copies of an allele among 100 gene copies. The next has 30 among 200. Interpret the change in allele frequency.",
    markPoints: ["The proportion falls from 20% to 15%.", "The allele is less frequent even though its copy count increases."],
    markNotes: [
      {accept: ["20/100 is 20%, and 30/200 is 15%."], notEnough: ["There are ten more copies. Account for the number of gene copies sampled."]},
      {accept: ["Its share falls by five percentage points despite the larger count."], notEnough: ["The allele is more common because 30 exceeds 20."]}
    ],
    model: "The count increased but the total grew faster. The allele accounts for 20% of the first generation’s gene copies and 15% of the next.",
    explain: "Compare the same quantity in each generation.",
    misconception: "An increase in the number of copies alone does not establish an increase in frequency.",
    hintCue: "What fraction of all copies does the allele represent each time?"
  });
  X("evo-selection-link", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "In a bird population, beak depth is partly inherited. During repeated droughts, deeper-beaked birds leave more surviving chicks. Explain how this could change the population over generations.",
    markPoints: ["The surviving chicks can inherit alleles contributing to deeper beaks.", "Birds carrying those alleles contribute more offspring, so the alleles may become more frequent."],
    markNotes: [
      {accept: ["Offspring can inherit the variants that contribute to beak depth."], notEnough: ["Drought makes chicks develop the beaks they need."]},
      {accept: ["More descendants carry those variants into subsequent generations."], notEnough: ["The adults survive. Link survival to offspring inheriting the variants."]}
    ],
    model: "The difference in reproductive success matters because offspring can inherit the alleles. Across generations these alleles may make up a larger share of the population.",
    explain: "Connect differential reproduction to transmission.",
    misconception: "A drought does not give every bird the allele it needs.",
    hintCue: "Whose alleles are represented among the surviving chicks?"
  });
  X("evo-individual", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "After a summer outdoors, one person’s skin is darker. Explain why that observation alone is insufficient evidence of evolution.",
    markPoints: ["The observation describes an individual’s phenotype during their lifetime.", "Evolution requires evidence of a change in population allele frequencies across generations."],
    markNotes: [
      {accept: ["The colour changed in one person during a single summer."], notEnough: ["The skin looks different. Explain the scale of the observation."]},
      {accept: ["Compare inherited allele frequencies in a population across generations."], notEnough: ["Check whether the tan persists into winter. That still follows one individual."]}
    ],
    model: "Tanning is a change in an individual’s skin. It gives no information about the proportion of an allele passed between generations in the population.",
    explain: "Match the claim to the level of the evidence.",
    misconception: "A visible change need not be inherited.",
    hintCue: "What was measured and over what timescale?"
  });
  X("evo-survival", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Animals carrying allele T survive a cold winter more often. No offspring have been counted. Explain what further evidence would support the claim that selection favours T.",
    markPoints: ["Compare how many surviving offspring carriers and non-carriers contribute.", "Establish that the allele is transmitted so that higher reproductive success can increase its representation."],
    markNotes: [
      {accept: ["Compare surviving offspring per carrier with surviving offspring per non-carrier."], notEnough: ["Count adults after winter. Adult survival is already known."]},
      {accept: ["Check whether offspring inherit T, connecting reproductive success to transmission."], notEnough: ["Assume all offspring of a carrier receive T."]}
    ],
    model: "Compare reproductive success between the groups and check transmission to offspring. Extra winter survivors might leave no more offspring than the other animals.",
    explain: "Survival can matter through its effect on reproductive success.",
    misconception: "Survival counts alone do not establish which alleles reach the next generation.",
    hintCue: "Which generation is missing from the observations?"
  });
  X("evo-chance", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A rare allele becomes more common in a small population. Assess the claim that this proves it improves survival.",
    markPoints: ["The frequency trend is compatible with selection but does not identify its cause.", "Chance differences in transmission are possible; compare survival or reproductive success in carriers and non-carriers."],
    markNotes: [
      {accept: ["A rise in frequency shows a change, but alone gives no survival comparison."], notEnough: ["An increase proves better survival."]},
      {accept: ["Random inheritance can change frequencies, especially in a small group. Compare outcomes for carriers and non-carriers."], notEnough: ["Chance. Explain what might vary by chance."]}
    ],
    model: "An increase alone does not show that carriers survived better. Chance can change frequency. Comparing outcomes for carriers and non-carriers would help test the claim.",
    explain: "Separate an observed population change from an explanation for it.",
    misconception: "Rare alleles need not be harmful or beneficial.",
    hintCue: "What was measured besides frequency?"
  });
  X("evo-environment", "1.3.1", "apply", "transfer", "f172/1.3.1.evolution#frequency", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A heritable fur colour helps mice avoid predators on dark ground. The same colour stands out on pale ground. Explain why the allele need not increase in both places.",
    markPoints: ["Camouflage depends on the background, affecting the chance of surviving predation.", "Differences in survival can change which mice leave offspring, so the reproductive advantage may differ between habitats."],
    markNotes: [
      {accept: ["The same fur is harder to see on dark ground and easier to see on pale ground."], notEnough: ["It is a good allele. Specify the surroundings."]},
      {accept: ["If predators catch more visible mice before they breed, fewer of their alleles reach the next generation."], notEnough: ["Mice change fur colour when they move. The question concerns an inherited difference."]}
    ],
    model: "Dark fur may help mice survive and reproduce on dark ground. If it makes them easier to spot on pale ground, the same allele may confer no advantage there.",
    explain: "An allele’s effect on reproductive success can depend on the environment.",
    misconception: "An allele that is favourable in one habitat need not spread everywhere.",
    hintCue: "How would the background affect which mice reproduce?"
  });

  S("a1-national-limits", "1.3.2", "apply", "produce", "f172/1.3.2.nationaldata#compare", "C:M R:M A:M S:M",
    "A sixth-form class compares its mean height with a national average. Which is a limit of the comparison?",
    [["Age, sex and ethnicity of the class may differ from the national group", ""],
     ["National statistics are always wrong for small groups", "National data are useful, but they may not match the group being studied."],
     ["Height is never affected by environment", "Environment, such as diet, can affect height."],
     ["A larger national sample makes the class result invalid", "A large national sample is a strength; the issue is whether the groups are comparable."]],
    "Check which groups contributed to each mean and whether the measurements are comparable. The two means alone do not establish a cause.", "Is the class like the national group?");

  // ---- Genetics gaps (2.1.2, 2.2, 2.3.1), added 21 Dec
  X("cross-gametes", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#square", "C:M R:M A:M S:M", {
    type: "number", stem: "How many equally likely gamete types can an Aabb parent produce when the genes are on different autosomes?",
    correct: 2, tolerance: 0, answerUnit: "gamete types", model: "2 gamete types",
    explain: "The possible gametes are Ab and ab. Both carry b.", misconception: "Four types require two heterozygous gene pairs.", hintCue: "Which pair of alleles can vary?" });
  X("cross-double-het", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#square", "C:M R:M A:M S:M", {
    type: "number", stem: "Use the square. How many boxes contain offspring heterozygous at both genes?",
    figure: {src: "/human-biology/dihybrid-cross-plain.svg", width: 360, height: 300, alt: "A Punnett square for two parents who are both AaFf. The gametes AF, Af, aF and af are along the top and down the side. Row AF: AAFF, AAFf, AaFF, AaFf. Row Af: AAFf, AAff, AaFf, Aaff. Row aF: AaFF, AaFf, aaFF, aaFf. Row af: AaFf, Aaff, aaFf, aaff."},
    correct: 4, tolerance: 0, answerUnit: "boxes", model: "4 boxes",
    explain: "AaFf appears once in each row. Four of the 16 boxes contain that genotype.", misconception: "A capital letter at each gene is enough for both dominant traits, but it does not establish heterozygosity.", hintCue: "Look for two different alleles at each gene." });
  X("cross-phenotype", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#ratios", "C:M R:M A:M S:M", {
    type: "number", stem: "Both parents are AaFf. The genes assort independently with complete dominance at both. What percentage of offspring should show both recessive traits?",
    correct: 6.25, tolerance: 0, answerUnit: "%", model: "6.25 %",
    explain: "At each gene the chance of the recessive pair is one quarter. One quarter × one quarter = one sixteenth, or 6.25%.", misconception: "Adding the probabilities does not give the chance of both outcomes together.", hintCue: "Which genotype shows both recessive traits?" });
  X("cross-testcross", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#ratios", "C:M R:M A:M S:M", {
    type: "number", stem: "For the cross AaFf × aaff, the genes assort independently. Out of 80 offspring, how many would you expect to have genotype Aaff?",
    correct: 20, tolerance: 0, answerUnit: "offspring", model: "20 offspring",
    explain: "Only Af from the first parent combines with af to make Aaff. Its probability is one quarter, giving 80 ÷ 4 = 20.", misconception: "The 9:3:3:1 ratio is for a different cross.", hintCue: "Which gamete must the first parent supply?" });
  X("cross-contribution", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#test", "C:M R:M A:M S:M", {
    type: "number", stem: "A phenotype group contains 18 offspring. The expected count is 24. Calculate its contribution to chi-squared.",
    correct: 1.5, tolerance: 0, answerUnit: "", model: "1.5",
    explain: "The difference is −6. Square it to get 36 and divide by the expected count: 36 ÷ 24 = 1.5.", misconception: "Dividing by the observed count gives 2. Use the expected count.", hintCue: "Which count belongs in the denominator?" });
  X("cross-df", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#test", "C:M R:M A:M S:M", {
    type: "number", stem: "A test compares counts in four phenotype groups with a ratio specified in advance. How many degrees of freedom are there?",
    correct: 3, tolerance: 0, answerUnit: "", model: "3",
    explain: "Four groups minus one gives three degrees of freedom. Once three counts are fixed, the total fixes the fourth.", misconception: "Use the number of groups, not the total number of offspring.", hintCue: "How many group counts can vary before the total fixes the rest?" });
  X("cross-group", "2.1.2", "apply", "produce", "f172/2.1.2.chisquare#ratios", "C:M R:M A:M S:M", {
    type: "written", stem: "Explain why offspring with genotypes AAFf and AaFF can show the same two traits. Assume complete dominance at each gene.",
    markPoints: ["Both genotypes have at least one dominant allele at each gene.", "One dominant allele is sufficient for each dominant phenotype under complete dominance."],
    markNotes: [{accept: ["both have A and F"], notEnough: ["they have the same genes"]}, {accept: ["heterozygotes and dominant homozygotes show the same trait"], notEnough: ["the dominant allele is stronger"]}],
    model: "Each genotype contains both A and F. One copy of each is sufficient to show both dominant traits, even though the allele pairs differ.",
    explain: "Group by expressed trait when counting phenotypes.", misconception: "Sharing a phenotype does not require identical genotypes.", hintCue: "What does one copy of a dominant allele do here?" });
  X("cross-construct", "2.1.2", "apply", "transfer", "f172/2.1.2.chisquare#ratios", "C:M R:M A:M S:M", {
    type: "written", stem: "Cross AaFf with aaFF. The genes assort independently, with complete dominance at both. Draw a Punnett square on paper. Calculate the expected genotype and phenotype ratios, labelling the groups in each.",
    markPoints: ["The AaFf parent makes AF, Af, aF and af. The aaFF parent makes only aF.", "The four equally likely offspring genotypes are AaFF, AaFf, aaFF and aaFf, giving 1:1:1:1.", "All show the dominant F trait. Half show the dominant A trait and half the recessive a trait, giving 1:1."],
    markNotes: [{accept: ["square with the parents' gametes on either axis"], notEnough: ["four boxes without the gametes"]},
      {accept: ["the four named genotypes in any order with equal probabilities"], notEnough: ["four genotypes without their proportions"]},
      {accept: ["both dominant traits versus only the F dominant trait in equal proportions"], notEnough: ["1:1 without stating which traits"]}],
    model: "Pair aF with AF, Af, aF and af in turn. The boxes contain AaFF, AaFf, aaFF and aaFf in a 1:1:1:1 ratio. All four have F. Two also have A. The ratio of both dominant traits to just the dominant F trait is 1:1.",
    explain: "Different genotypes can fall in the same phenotype group.", misconception: "A 9:3:3:1 ratio cannot be assumed when the parents have different genotypes.", hintCue: "Start by listing each parent's possible gametes separately." });
  X("cross-evidence", "2.1.2", "apply", "transfer", "f172/2.1.2.chisquare#test", "C:M R:M A:M S:M", {
    type: "written", stem: "A cross gives a chi-squared value of 4.6. The critical value at the 5% level is 7.82. A student says the predicted ratio is proven. Evaluate this claim.",
    markPoints: ["The calculated value is below the critical value, so the difference is not significant at this level.", "The data are consistent with the ratio. Other explanations could also fit."],
    markNotes: [{accept: ["4.6 is below 7.82, so do not reject the expected ratio"], notEnough: ["the value is small"]}, {accept: ["chance variation could account for the difference"], notEnough: ["the predicted ratio must be correct"]}],
    model: "4.6 is below 7.82. The counts give insufficient evidence against the ratio at the 5% level. That allows the prediction to stand but does not establish it as the only possible explanation.",
    explain: "A statistical test measures disagreement with a prediction.", misconception: "Failure to reject a prediction does not establish certainty.", hintCue: "What does a value below the critical value allow you to conclude?" });
  X("cross-testcross-evidence", "2.1.2", "apply", "transfer", "f172/2.1.2.chisquare#test", "C:M R:M A:M S:M", {
    type: "written", stem: "AaFf × aaff produces 80 offspring. The four genotype counts are 32, 8, 8 and 32. Explain the counts expected under independent assortment. Interpret the resulting chi-squared value of 28.8 against the 5% critical value of 7.82.",
    markPoints: ["The AaFf parent produces four equally likely gametes under independent assortment. The aaff parent supplies only af.", "Each combination gives a different genotype, so 20 offspring are expected in each group.", "28.8 exceeds 7.82. The observed counts differ significantly from the predicted ratio at the 5% level."],
    markNotes: [{accept:["AF, Af, aF and af each have a one-quarter probability and all combine with af."],notEnough:["Both parents produce four gamete types."]},{accept:["One quarter of 80 is 20 per genotype."],notEnough:["45, 15, 15 and 5: this uses the phenotype ratio for a different cross."]},{accept:["Reject the 1:1:1:1 prediction at this level."],notEnough:["The result proves that the genes are linked."]}],
    model: "The AaFf parent can pass on AF, Af, aF or af with equal probability. Each combines with af from the other parent, giving four genotypes with 20 expected in each. Since 28.8 exceeds 7.82, the counts give evidence against this prediction. The test alone cannot establish the cause of the difference.",
    explain: "Use the parents’ genotypes to predict the counts before interpreting the test.", misconception: "A significant result shows a discrepancy with the prediction. It cannot identify its cause.", hintCue: "Which gametes could come from each parent?" });
  S("a2-chi-expected", "2.1.2", "core", "produce", "f172/2.1.2.chisquare#expected", "C:M R:M A:M S:M",
    "A 9:3:3:1 cross gives 480 offspring. How many are expected in the group with 1 part?",
    [["30 offspring", ""], ["90 offspring", "90 is the number for a group with 3 parts."], ["48 offspring", "Ten is not the sum of the parts in the stated ratio."], ["1 offspring", "1 is the number of parts."]],
    "480 \u00f7 16 = 30 for one part.", "How many parts are there altogether?");
  S("a2-chi-conclude", "2.1.2", "core", "produce", "f172/2.1.2.chisquare#test", "C:M R:M A:M S:M",
    "A chi-squared value is 3.1 and the critical value at p = 0.05 is 7.82. What is the conclusion?",
    [["No significant difference from the ratio", ""], ["The ratio has been proved wrong", "A statistical test does not prove a ratio wrong merely by being calculated."], ["The difference is highly significant", "3.1 is well below 7.82."], ["The counts were recorded wrongly", "The test says nothing about recording errors."]],
    "3.1 is below 7.82, so chance can explain the difference.", "Is the value above or below the critical value?");
  X("mut-loss", "2.2.1", "core", "produce", "f172/2.2.1.genemutations#types", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Compare the same DNA strand before and after one change. Before: AACTGGA. After: AATGGA. Name the mutation.",
    accepted: ["deletion", "a deletion", "base deletion"],
    model: "Deletion",
    explain: "The C after the first two bases is missing. The rest of the sequence remains in order.",
    misconception: "A substitution keeps the original length.",
    hintCue: "Align the ends and count the bases."
  });
  X("mut-swap", "2.2.1", "core", "produce", "f172/2.2.1.genemutations#types", "C:M R:M A:M S:M", {
    type: "short",
    stem: "A DNA segment changes from CCT AAG to CCT ATG. Name the mutation that replaces one base with another.",
    accepted: ["substitution", "a substitution", "base substitution"],
    model: "Substitution",
    explain: "The middle base of the second triplet changes from A to T. The total length stays the same.",
    misconception: "Repeating a section would increase the length.",
    hintCue: "Which letter differs?"
  });
  X("mut-orientation", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#types", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A diagram uses arrows for double-stranded DNA segments. Before: A→ B→ C→ D→. After: A→ C← B← D→. Classify the mutation and describe the evidence.",
    markPoints: ["This is an inversion.", "B and C remain between A and D, in the opposite order and orientation."],
    markNotes: [{"accept": ["C and B have switched direction together."], "notEnough": ["Two bases have been exchanged."]}, {"accept": ["The flanking segments remain in place. The central block is reversed."], "notEnough": ["The length stays the same."]}],
    model: "The B–C section has turned end for end. Both segments remain, so the change is an inversion.",
    explain: "This is an inversion. B and C remain between A and D, in the opposite order and orientation.",
    misconception: "No segment has been lost or added.",
    hintCue: "Check which segments are present as well as their arrows."
  });
  X("mut-protein", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two coding triplets specify the same amino acid. Explain what happens to the amino acid sequence if a substitution changes one of these triplets into the other.",
    markPoints: ["The DNA sequence changes.", "The amino acid at that position is unchanged, so this substitution leaves the amino acid sequence unchanged."],
    markNotes: [{"accept": ["One base has been replaced."], "notEnough": ["Nothing changes in DNA."]}, {"accept": ["Both triplets specify the same residue."], "notEnough": ["All substitutions have no effect."]}],
    model: "One base changes, but the new triplet specifies the original amino acid. The protein therefore has the same amino acid sequence.",
    explain: "The DNA sequence changes. The amino acid at that position is unchanged, so this substitution leaves the amino acid sequence unchanged.",
    misconception: "A change in DNA need not change a protein sequence.",
    hintCue: "Compare what the two triplets specify."
  });
  X("mut-stop", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A substitution changes an amino-acid triplet in the middle of a coding sequence into a stop signal. Explain how this can affect the protein.",
    markPoints: ["Translation ends earlier.", "The chain lacks the later amino acids, which can affect folding or function."],
    markNotes: [{"accept": ["The ribosome stops at the changed triplet."], "notEnough": ["A stop amino acid is added."]}, {"accept": ["The shortened protein may lack a functional region."], "notEnough": ["Every amino acid changes."]}],
    model: "The new stop signal ends translation early. The shorter chain may lack a region needed for its normal function.",
    explain: "Translation ends earlier. The chain lacks the later amino acids, which can affect folding or function.",
    misconception: "The mutation need not shift the reading frame.",
    hintCue: "What normally happens at a stop signal?"
  });
  X("mut-whole", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M", {
    type: "written",
    stem: "One complete triplet is deleted from the middle of a coding sequence. Explain what changes in the amino acid sequence and what happens to the reading frame.",
    markPoints: ["One amino acid is omitted.", "The remaining bases are still grouped from the same triplet boundaries."],
    markNotes: [{"accept": ["The amino acid specified by that triplet is missing."], "notEnough": ["A DNA base is an amino acid."]}, {"accept": ["The following triplet boundaries still align."], "notEnough": ["Everything after the deletion changes."]}],
    model: "Removing a whole triplet omits its amino acid. Downstream triplets keep their original grouping.",
    explain: "One amino acid is omitted. The remaining bases are still grouped from the same triplet boundaries.",
    misconception: "Deletion does not always cause a frameshift.",
    hintCue: "How many bases make one triplet?"
  });
  X("mut-repeat", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two bases are duplicated in the middle of a coding sequence. Explain why the effect can extend beyond the duplicated section.",
    markPoints: ["The two extra bases shift the downstream triplet boundaries.", "Later triplets can specify different amino acids or a stop signal."],
    markNotes: [{"accept": ["Adding two bases alters the grouping into threes."], "notEnough": ["Two whole triplets are added."]}, {"accept": ["The altered groups may specify a different sequence."], "notEnough": ["All later amino acids must change."]}],
    model: "Two extra bases do not form a whole triplet. Regrouping the downstream bases can change several amino acids.",
    explain: "The two extra bases shift the downstream triplet boundaries. Later triplets can specify different amino acids or a stop signal.",
    misconception: "The change need not add just two amino acids.",
    hintCue: "Compare the number of added bases with the size of a triplet."
  });
  X("mut-limits", "2.2.1", "apply", "transfer", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A substitution changes one amino acid. Assess the claim that the protein must lose all its function.",
    markPoints: ["The change could alter folding or a region needed for function.", "The changed amino acid might have little effect, so sequence evidence alone does not establish complete loss."],
    markNotes: [{"accept": ["The change could disrupt a binding site."], "notEnough": ["All substitutions stop translation."]}, {"accept": ["Activity could be retained and would need testing."], "notEnough": ["The protein must be inactive."]}],
    model: "A different amino acid can affect folding or a binding site, but some changes leave function largely intact. A measurement of activity would test the claim.",
    explain: "The change could alter folding or a region needed for function. The changed amino acid might have little effect, so sequence evidence alone does not establish complete loss.",
    misconception: "A changed amino acid does not establish total loss of function.",
    hintCue: "Does the sequence tell you the activity of the protein?"
  });
  S("a2-mutation-type", "2.2.1", "core", "produce", "f172/2.2.1.genemutations#types", "C:M R:M A:M S:M",
    "A DNA sequence AAT CGC becomes AAT CGC CGC. Which mutation is this?",
    [["Duplication", ""], ["Deletion", "Nothing has been lost."], ["Substitution", "No single base has been swapped."], ["Inversion", "No section is reversed."]],
    "The section CGC has been repeated.", "What has happened to CGC?");
  S("a2-mutation-frameshift", "2.2.1", "core", "produce", "f172/2.2.1.genemutations#effects", "C:M R:M A:M S:M",
    "Why can deleting one base change many amino acids?",
    [["Every later triplet is read differently", ""], ["Every later base is destroyed", "The later bases have not all been destroyed."], ["The cell stops reading the gene forever", "One deletion does not stop all reading."], ["The amino acids become DNA bases", "Amino acids are not turned into bases."]],
    "The triplets after the deletion shift along by one base.", "How are bases grouped?");
  S("a2-acquired-cell", "2.2.2", "core", "produce", "f172/2.2.2.acquired#kinds", "C:M R:M A:M S:M",
    "Which mutation could be passed to a child?",
    [["One in a sperm cell", ""], ["One in a skin cell", "Skin cells are body cells."], ["One in a lung cell", "Lung cells are body cells."], ["One in a muscle cell", "Muscle cells are body cells."]],
    "Only mutations in gametes, or the cells that make them, can be inherited.", "Which cells pass DNA to a child?");
  X("pedigree-recessive-test", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "Two unaffected parents have an affected daughter. Compare how autosomal recessive and X-linked recessive inheritance fit this family. Assume XX/XY inheritance, full expression and no new mutation.",
    markPoints: ["Autosomal recessive inheritance fits if each parent passes on a recessive allele.", "X-linked recessive inheritance does not fit because the unaffected father gives the daughter an X with the usual allele."],
    markNotes: [{accept:["Both unaffected parents can be carriers of an autosomal allele."],notEnough:["The mother is a carrier, without accounting for the father."]},{accept:["An affected daughter under this X-linked recessive model would need a condition allele from her father too."],notEnough:["Girls cannot have X-linked recessive conditions."]}],
    model: "Two carriers of an autosomal recessive allele could each pass it to their daughter. Under the X-linked recessive model, her unaffected father gives her a usual X. She cannot have two recessive copies in this family.",
    explain: "Test both models against the same parent–child relationship.", misconception: "The father’s phenotype matters to this inference. Being female alone does not exclude an X-linked recessive condition.", hintCue: "What allele could this father pass under each model?" });
  X("pedigree-generation", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#classes", "C:M R:M A:L S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "A child has three copies of chromosome 21. A student wants to calculate the chance for a sibling using a cross between two carriers of a recessive allele. Explain why this cross is unsuitable.",
    markPoints: ["The child has a change in chromosome number.", "The proposed cross follows two alleles at a single gene and does not model an extra chromosome."],
    markNotes: [{accept:["This is a chromosomal disorder."],notEnough:["It is genetic."]},{accept:["A one-gene carrier cross cannot give a recurrence probability for this chromosome finding."],notEnough:["It is always inherited from a carrier parent."]}],
    model: "Three copies of chromosome 21 is a chromosome-number change. A recessive carrier cross follows alleles of one gene. Its probabilities cannot be used to calculate the sibling’s chance from this finding.",
    explain: "Choose a model that represents the genetic change described.", misconception: "Genetic conditions do not all follow a single-gene inheritance ratio.", hintCue: "What is counted in the finding, and what is tracked in the cross?" });
  X("pedigree-dominant-mother", "2.3.1", "apply", "produce", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "An affected mother has one copy of an X-linked dominant allele. The father is unaffected. Compare the chance of inheriting the allele for a daughter and for a son.",
    markPoints: ["Each has a one-in-two chance of inheriting the allele.", "A child of either sex receives one of the mother’s two X chromosomes."],
    markNotes: [{accept:["The probability is 50% for each."],notEnough:["Half her children will definitely be affected."]},{accept:["Eggs can carry either the usual X or the X carrying the condition allele."],notEnough:["All daughters receive the condition allele from an affected parent."]}],
    model: "The chance is one half for a daughter and one half for a son. Both receive one maternal X, and only one of the mother’s two X chromosomes carries the condition allele.",
    explain: "The parent carrying the allele matters. A mother can pass an X chromosome to a child of either sex.", misconception: "The all-daughters pattern concerns transmission from an affected father.", hintCue: "Trace the maternal X for each child." });
  X("pedigree-carrier", "2.3.1", "core", "produce", "f172/2.3.1.pedigrees#xlinked", "C:L R:M A:L S:L", {
    catchup: "2.3.1.pedigrees", type: "short", stem: "An unaffected person has one usual allele and one recessive condition allele. Identify the genetic term for this person.",
    accepted: ["carrier", "a carrier", "unaffected carrier", "heterozygous carrier", "heterozygote", "a heterozygote", "unaffected heterozygote"], model: "Carrier",
    explain: "For a single-gene recessive condition, a carrier has the condition allele and a usual allele at that locus.", misconception: "An unaffected person can still pass on a recessive allele.", hintCue: "Give the genetic term for the person." });
  X("pedigree-sons", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:L S:M", {
    catchup: "2.3.1.pedigrees", type: "number", stem: "A mother carries an X-linked recessive allele. The father is unaffected. Their first two sons are unaffected. Under the simple XX/XY model, calculate the percentage chance that their next son inherits the condition allele.",
    correct: 50, tolerance: 0, answerUnit: "%", model: "50%",
    explain: "A son receives his X from his mother. One of her two X chromosomes carries the allele, so the chance for each son is 1 ÷ 2 × 100% = 50%.",
    misconception: "The question already specifies a son. There is no need to multiply by the chance of having a son.", hintCue: "Which of the mother’s two X chromosomes could this son inherit?" });
  X("pedigree-daughter", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "Assume this condition is X-linked recessive, with full expression and no new mutation. Use the pedigree to work out which two alleles the daughter inherited. Explain how each parent’s phenotype supports your answer.",
    figure: {src:"/human-biology/f172-family-a.svg",width:400,height:204,alt:"An unaffected father and an affected mother have an affected son and an unaffected daughter."},
    markPoints: ["The affected mother has the recessive allele on both X chromosomes and must pass one to her daughter.", "The unaffected father passes his usual X to his daughter, so she has one copy of each allele."],
    markNotes: [{accept:["Every egg from this mother carries the condition allele."],notEnough:["Her brother is affected."]},{accept:["The daughter is heterozygous because her paternal X carries the usual allele.", "A correctly labelled X-linked genotype showing the usual allele from her unaffected father."],notEnough:["An open symbol always means no condition allele."]}],
    model: "The affected mother passes an X carrying the recessive allele to every child. The daughter also receives the usual X from her unaffected father. She is therefore an unaffected carrier.",
    explain: "Trace one X from each parent to the daughter.", misconception: "An open symbol shows an unaffected phenotype. It does not reveal both alleles.", hintCue: "Which X chromosomes can the affected mother pass on?" });
  X("pedigree-father-son", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "A father and his son both have the same X-linked recessive condition. Explain why their shared phenotype does not mean the father passed the condition allele to his son. Assume no new mutation.",
    markPoints: ["Under the XX/XY model the son inherits his father’s Y chromosome.", "The son’s X chromosome carrying the condition allele comes from his mother."],
    markNotes: [{accept:["The father does not transmit his X to his son."],notEnough:["It skips generations."]},{accept:["His mother passed on an X chromosome carrying the allele, whether or not she is affected."],notEnough:["It must be on the Y chromosome."]}],
    model: "The son gets a Y chromosome from his father. His X chromosome, including the recessive allele, comes from his mother. Both males can therefore be affected without father-to-son transmission of that X.",
    explain: "Similar phenotypes do not establish a particular transmission route.", misconception: "A condition seen in two males need not be Y-linked.", hintCue: "Trace the son’s two sex chromosomes separately." });
  X("pedigree-small-family", "2.3.1", "apply", "transfer", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M", {
    catchup: "2.3.1.pedigrees", type: "written", stem: "An affected father and unaffected mother have one affected daughter and one unaffected son. Assess the claim that these observations prove X-linked dominant inheritance. Assume full expression and no new mutation.",
    markPoints: ["X-linked dominant inheritance fits because the father passes his X to the daughter and his Y to the son.", "Autosomal dominant inheritance could also fit: a heterozygous father could pass the condition allele to the daughter and the usual allele to the son."],
    markNotes: [{accept:["The affected daughter and unaffected son are both consistent with the paternal X being involved."],notEnough:["Only daughters can inherit a dominant allele."]},{accept:["Another valid inheritance model explained using these two children."],notEnough:["There are only two children, without explaining an alternative."]}],
    model: "The children fit an X-linked dominant model. They also fit an autosomal dominant model if a heterozygous father passed different alleles to the two children. These observations alone do not distinguish the models.",
    explain: "To assess a claim of proof, test whether an alternative can account for every observation.", misconception: "An autosomal allele can appear in only one sex in a small family by chance.", hintCue: "Could an autosomal allele have gone to just one of these children?" });
  S("a2-disorder-class", "2.3.1", "core", "produce", "f172/2.3.1.pedigrees#classes", "C:M R:M A:M S:M",
    "Which is a complex disorder, involving several genes and the environment?",
    [["Type 2 diabetes", ""], ["Cystic fibrosis", "Cystic fibrosis is caused by a single gene."], ["Down syndrome", "Down syndrome is chromosomal."], ["Huntington's disease", "Huntington's disease is caused by a single gene."]],
    "Type 2 diabetes is affected by many genes and by lifestyle.", "Which one depends partly on lifestyle?");
  S("a2-xlinked-dominant", "2.3.1", "core", "produce", "f172/2.3.1.pedigrees#xlinked", "C:M R:M A:M S:M",
    "A man with an X-linked dominant condition and an unaffected woman have children. Who is expected to be affected?",
    [["All daughters and no sons", ""], ["All sons and no daughters", "The claim puts the father's X-linked allele on the chromosome he passes to sons."], ["Every child of either sex", "A father does not pass the same sex chromosome to every child."], ["No children at all", "A child can inherit a sex-linked allele from a parent who carries it."]],
    "Daughters receive the father's X and sons receive his Y.", "Which chromosome does a son get from his father?");

  // ---- Specification coverage questions, added 22 Dec
  S("a2-mutagen", "2.2.2", "core", "produce", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M",
    "Which factor increases the rate of acquired mutations in skin cells?",
    [["Ultraviolet radiation from sunlight", ""], ["A diet that is low in fibre", "Fibre intake does not mutate skin cells."], ["Antibodies made after a vaccine", "Antibodies do not change DNA."], ["A low resting heart rate", "Heart rate does not change DNA."]],
    "Ultraviolet radiation damages DNA in skin cells, which raises the mutation rate.", "Which factor can damage DNA?");
  S("a2-mutation-phenotype", "2.2.2", "core", "produce", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M",
    "A mutation changes one amino acid in an enzyme. How could this change the phenotype?",
    [["The enzyme's shape and action change", ""], ["The gene is copied into every other cell type", "A mutation is not copied into unrelated cells."], ["The cell gains an extra chromosome", "One changed amino acid does not add a chromosome."], ["The amino acid becomes a DNA base", "Amino acids are not turned into bases."]],
    "A different amino acid can change the protein's shape and how it works, which can change a characteristic.", "What decides how well an enzyme works?");
  X("a3-expression-or-activity", "3.1.2", "apply", "transfer", "f172/a3#kinds", "C:M R:M A:M S:M", {
    type: "written", stem: "Two tissue samples contain similar amounts of mRNA for an enzyme. A student concludes that the enzyme works equally well in both. Assess this conclusion and describe a test that could check it.",
    markPoints: ["The expression result compares mRNA amounts. It does not establish equal enzyme activity.", "A biochemical test could compare the enzyme activity in equivalent amounts of each tissue under the same conditions."],
    markNotes: [{accept:["similar transcript levels do not show that the proteins function equally well"],notEnough:["the tissues are similar"]},{accept:["compare product formed in the same time by equivalent samples"],notEnough:["repeat the mRNA measurement"]}],
    model: "The expression test shows similar amounts of the enzyme’s mRNA. It does not measure what the enzyme does. A biochemical test could compare how much product equivalent samples form in the same time under the same conditions.",
    explain: "Select the measurement that answers the question about function.", misconception: "An expression result alone cannot establish enzyme activity.", hintCue: "Which result measures a transcript, and which would measure the enzyme’s action?" });
  X("acquired-mutagen-term", "2.2.2", "core", "produce", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M", {
    type: "short",
    stem: "What term describes an agent that increases the rate of mutation?",
    accepted: ["mutagen", "a mutagen", "mutagenic agent"],
    model: "Mutagen.",
    explain: "A mutagen increases the chance of a change in DNA. Examples include UV radiation and some chemicals in tobacco smoke.",
    misconception: "A mutation is the DNA change itself.",
    hintCue: "Give the term for the agent."
  });
  X("acquired-lineage", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#kinds", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Explain why a DNA change first found in one skin cell can later appear in a patch of skin but remain absent from the person’s eggs or sperm.",
    markPoints: ["The skin cell copies its DNA before division, passing the change to daughter cells.", "The patch can grow from that cell; skin cells do not produce gametes."],
    markNotes: [
      {accept: ["Copies of the altered sequence can enter daughter skin cells during mitosis."], notEnough: ["It spreads around the body. Describe transmission through cell division."]},
      {accept: ["A patch can descend from the changed cell, whereas eggs and sperm arise from a different cell lineage."], notEnough: ["Every cell now has the change. Trace which cells descend from the original one."]}
    ],
    model: "Descendants of the changed cell carry copies of its DNA. They form part of the skin. Eggs and sperm come from a different cell lineage.",
    explain: "Where a change first occurs determines which cells can inherit it.",
    misconception: "A larger patch does not mean the DNA change spreads to unrelated cells.",
    hintCue: "Which cells descend from the original skin cell?"
  });
  X("acquired-new-gamete", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#kinds", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A DNA change first appears in an egg and is present in the child formed from it. Explain how the child can carry the change even though neither parent shows the characteristic.",
    markPoints: ["The egg contributes the changed DNA at fertilisation.", "The child’s cells copy it as they divide; the parent need not show an effect from a change confined to an egg."],
    markNotes: [
      {accept: ["The altered allele enters the fertilised egg through the egg cell."], notEnough: ["The parent must show the characteristic."]},
      {accept: ["Subsequent divisions copy the sequence into the child’s cells; a change confined to an egg need not affect the parent’s body."], notEnough: ["The child acquired it after birth. The change was already in the egg."]}
    ],
    model: "The egg carried the change into the fertilised egg. It could therefore be copied throughout development even though it had no visible effect in the parent.",
    explain: "Distinguish when a change arose from how it reached the child.",
    misconception: "An affected parent is not required for a new change in a gamete.",
    hintCue: "Which cell provided the child’s first copy?"
  });
  X("acquired-copy-error", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M", {
    type: "written",
    stem: "No unusual exposure is recorded for a person with a newly acquired mutation. Explain one way the mutation could have arisen.",
    markPoints: ["An error can occur by chance when DNA is copied.", "If the error persists, a daughter cell can receive a changed DNA sequence."],
    markNotes: [
      {accept: ["A copying error may occur during DNA replication without an unusual exposure."], notEnough: ["It happened randomly. Give a biological event that could alter the sequence."]},
      {accept: ["An uncorrected change can be copied into a daughter cell."], notEnough: ["All copying errors become lasting mutations. Some are repaired."]}
    ],
    model: "DNA copying can occasionally introduce an error. An error that escapes correction can remain in the copied DNA.",
    explain: "A mutagen increases risk; an external exposure is not required for every mutation.",
    misconception: "Lack of a recorded exposure does not establish inheritance.",
    hintCue: "What must happen to DNA before a cell divides?"
  });
  X("acquired-exposure", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two people have similar exposure to UV light. Only one has a detected mutation in the skin sample tested. Explain why these observations can be consistent with UV increasing risk.",
    markPoints: ["UV can damage DNA and increase the chance of a lasting change.", "Damage can be repaired, or the sampled cells may differ; exposure does not guarantee the same mutation."],
    markNotes: [
      {accept: ["UV can damage DNA, increasing the probability of a lasting sequence change."], notEnough: ["Similar exposure must cause identical mutations."]},
      {accept: ["Repair can prevent a lasting change, and a sample represents only the cells tested."], notEnough: ["No mutation detected means UV cannot increase risk."]}
    ],
    model: "UV can damage DNA. Some damage is repaired, so similar exposure need not leave the same changes in the sampled cells.",
    explain: "A risk factor changes probability. One comparison cannot establish the cause of an individual mutation.",
    misconception: "One negative sample does not show that UV cannot damage DNA.",
    hintCue: "Is DNA damage always permanent?"
  });
  X("acquired-expression", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A protein carries glucose into cells. Each carrier works normally, but cells with a mutation take up less glucose under the same conditions. Explain how reduced expression of the carrier gene could account for this.",
    markPoints: ["Reduced expression can result in fewer carrier proteins.", "With fewer carriers, less glucose can enter in a given time even when each carrier works normally."],
    markNotes: [
      {accept: ["Less gene expression can mean fewer copies of the carrier protein are made."], notEnough: ["Each carrier moves glucose more slowly. Its function is stated to be normal."]},
      {accept: ["With fewer carriers available, the cells can transport less glucose in the same time."], notEnough: ["Less glucose enters. Link the lower uptake to carrier number."]}
    ],
    model: "The cells make fewer carriers. Fewer glucose molecules can be transported per minute even though each carrier still works.",
    explain: "Link the amount of protein to total activity and then to the observable characteristic.",
    misconception: "The evidence gives no reason to assume the carrier has a different shape.",
    hintCue: "How many carriers are available to transport glucose?"
  });
  X("acquired-no-effect", "2.2.2", "apply", "transfer", "f172/2.2.2.acquired#causes", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A DNA change is confirmed in a cell. The amount and activity of an enzyme are unchanged. Explain why the cell may still show the usual characteristic.",
    markPoints: ["A change in DNA need not alter the amount or function of the relevant protein.", "The enzyme can therefore support its usual reaction and the characteristic can remain unchanged."],
    markNotes: [
      {accept: ["The altered DNA may still produce the same amount of functional enzyme."], notEnough: ["No mutation happened. The DNA change was confirmed."]},
      {accept: ["Unchanged enzyme activity can sustain the same reaction and observable characteristic."], notEnough: ["There is no effect. Connect the protein to the characteristic."]}
    ],
    model: "A sequence change can leave enzyme function and expression unaffected. The cell can still make the usual amount of product.",
    explain: "Use the protein evidence when predicting an observable effect.",
    misconception: "An unchanged characteristic does not disprove a measured DNA change.",
    hintCue: "What does the evidence say about the enzyme?"
  });

  S("a3-biochemical-test", "3.1.2", "core", "produce", "f172/a3#kinds", "C:M R:M A:M S:M",
    "Which type of genetic test measures the activity of an enzyme made by a gene?",
    [["A biochemical test", ""], ["A chromosome test", "A chromosome test looks at chromosome number or structure."], ["An ancestry test", "An ancestry test estimates where ancestors came from."], ["A molecular test", "A molecular test looks at the DNA itself."]],
    "Biochemical tests measure the product of a gene, such as an enzyme's activity.", "Which test looks at the gene's product, not the DNA?");

  // ------------------------------------------------ Full sets for the short F172 lessons (30 Dec)
  // Each lesson's Revise needs at least ten questions on what that lesson teaches.
  const C = (id, section, level, at, stem, right, wrong, explain, hintCue) =>
    S(id, section, level, level === "apply" ? "produce" : "recognise", at,
      level === "warmup" ? "C:L R:L A:L S:L" : level === "core" ? "C:M R:M A:M S:L" : "C:M R:M A:M S:M",
      stem, [[right, ""]].concat(wrong), explain, hintCue);
  const G = "f172/a1#gene", MEI = "f172/a1#meiosis", VAR = "f172/a1#variation", MIT = "f172/a1#mitosis",
    DNA = "f172/a1#dna", TEL = "f172/a1#telomeres", EXP = "f172/a1#expression", MSG = "f172/a1#message-level";

  // Genes and alleles
  C("g-gene", "1.2", "warmup", G, "What is a gene?",
    "A region of DNA with a functional product",
    [["A version of a whole chromosome in a cell", "A chromosome carries many genes."], ["A protein in the cell membrane", "A protein can be a gene's product, but it is not the gene."], ["A pair of matching DNA bases", "A gene is a much longer stretch of DNA."]],
    "A gene is a region of DNA that has a functional product.", "What is it made of, and what does it do?");
  C("g-allele-gene", "1.2", "core", G, "A person has R on one chromosome and r on its partner. How many genes and how many alleles does this show?",
    "One gene and two alleles",
    [["Two genes and one allele", "R and r are versions of the same gene, not two genes."], ["Two genes and two alleles", "The letters are at the same position on the chromosome pair, not at two different gene positions."], ["One gene and one allele", "The two letters are different versions, not one identical version."]],
    "R and r are two versions of one gene.", "Are R and r in the same position?");
  C("g-position", "1.2", "core", G, "Where would you find the other allele of a gene carried on one chromosome?",
    "At the same position on the partner chromosome",
    [["At any position on any other chromosome", "An allele is not placed arbitrarily in the genome."], ["At the other end of the same chromosome", "Different positions on one chromosome are not the same locus."], ["In the mRNA that leaves the nucleus", "mRNA is a copy of a gene, not the second allele."]],
    "Homologous chromosomes carry the same genes in corresponding positions.", "Think about a homologous pair.");
  X("g-pairs", "1.2", "core", "complete", G, "C:M R:M A:M S:L", {
    type: "short", stem: "Name the two chromosomes of a pair that carry the same genes in the same positions.",
    accepted: ["homologous", "homologous chromosomes", "a homologous pair", "homologous pair"], model: "Homologous chromosomes",
    explain: "A homologous pair carries the same genes, although the alleles can differ.",
    misconception: "Sister chromatids are the two copies made by replication.", hintCue: "The word begins with h." });
  C("g-inherit", "1.2", "apply", G, "A child has two copies of chromosome 7, forming a pair. Where did they come from?",
    "One from each parent",
    [["Both from the mother", "Usually one chromosome of each pair comes from each parent."], ["Both from the father", "Usually one chromosome of each pair comes from each parent."], ["One copied from the other after birth", "The pair is formed at fertilisation."]],
    "Chromosomes in body cells are in pairs, one from each parent.", "What happens at fertilisation?");
  C("g-differ", "1.2", "apply", G, "Two people both have the gene for a protein, but their proteins differ slightly. What is the most direct explanation?",
    "They have different alleles of the gene",
    [["One of them has no chromosomes", "Both have chromosomes."], ["The gene is at a random place in each person", "A gene has a set position."], ["Only one of them has genes made of DNA", "Genes are DNA in both."]],
    "Alleles are different versions of the same gene, and can give slightly different products.", "Same gene, different what?");

  // Meiosis and variation
  C("m-replicate", "1.2", "warmup", MEI, "What has each chromosome become after DNA replication, before meiosis starts?",
    "Two joined sister chromatids",
    [["Two separate homologous chromosomes", "Replication copies a chromosome; it does not make its partner."], ["Half a chromosome", "Replication adds a copy."], ["A haploid nucleus", "A chromosome is not a nucleus."]],
    "DNA replication copies each chromosome into a pair of sister chromatids.", "Replication makes a copy.");
  C("m-first", "1.2", "core", MEI, "What separates in meiosis I?",
    "Homologous chromosomes",
    [["Sister chromatids", "Sister chromatids separate in meiosis II."], ["The two strands of each DNA molecule", "DNA strands separate during replication."], ["The bases in each gene", "Individual bases remain within DNA; they are not the units separated at this stage."]],
    "Meiosis I moves homologous chromosomes apart.", "Think about the first division.");
  C("m-second", "1.2", "core", MEI, "What separates in meiosis II?",
    "Sister chromatids",
    [["Homologous chromosomes", "They separated in meiosis I."], ["Pairs of parents", "Meiosis happens in one person's cells."], ["Alleles from mRNA", "mRNA is not involved in separating chromosomes."]],
    "Meiosis II separates the sister chromatids.", "What is still joined after meiosis I?");
  C("m-cross", "1.3.1", "core", VAR, "What is crossing over?",
    "Homologous chromosomes exchanging sections",
    [["Sister chromatids moving to opposite ends", "This describes chromatids moving apart during cell division."], ["Two gametes joining together", "That is fertilisation."], ["One chromosome being copied", "That is replication."]],
    "In meiosis I homologous chromosomes pair up and can exchange sections.", "It happens while the pair is together.");
  X("m-independent", "1.3.1", "core", "complete", VAR, "C:M R:M A:M S:M", {
    type: "short", stem: "Each homologous pair separates without depending on the other pairs. Name this process.",
    accepted: ["independent assortment"], model: "Independent assortment",
    explain: "Independent assortment gives gametes different mixtures of chromosomes.",
    misconception: "Crossing over exchanges sections between partners; this is about how whole pairs line up.", hintCue: "Two words. The first means not depending." });
  C("m-fertilise", "1.3.1", "apply", VAR, "Which adds further variation between siblings after meiosis has made the gametes?",
    "Random fertilisation",
    [["Mitosis of the fertilised egg", "Mitosis makes identical cells."], ["Replication of DNA in skin cells", "This does not change what a child inherits."], ["Transcription in the embryo", "Transcription does not change alleles."]],
    "Any one sperm can join any one egg.", "Which step joins two gametes?");
  C("m-gamete", "1.2", "apply", MEI, "A cell carries R and r, and the gene is not affected by crossing over. What can one gamete from it carry?",
    "R or r, but not both",
    [["Both R and r", "Homologous chromosomes separate, so a gamete gets one of them."], ["Neither R nor r", "Each gamete gets one chromosome of each pair."], ["Two copies of each", "Gametes get half the chromosomes."]],
    "Meiosis I separates the homologous chromosomes that carry R and r.", "How many of each pair does a gamete get?");
  X("m-number", "1.2", "apply", "produce", MEI, "C:M R:M A:L S:L", {
    type: "number", stem: "A human body cell has 46 chromosomes. How many are in a gamete made by meiosis?",
    correct: 23, tolerance: 0, answerUnit: "", model: "23",
    explain: "Meiosis halves the chromosome number, from 46 to 23.", misconception: "46 is the number in a body cell.", hintCue: "Meiosis halves the number." });

  // Mitosis compared with meiosis
  C("t-separate", "1.2", "warmup", MIT, "What separates during mitosis?",
    "Sister chromatids",
    [["Homologous chromosomes", "They do not pair up and separate in mitosis."], ["Alleles from their genes", "An allele is part of a chromosome."], ["The two parents' cells", "Mitosis happens to one cell."]],
    "In mitosis the sisters of each replicated chromosome separate.", "Think about the copies made by replication.");
  C("t-identical", "1.2", "core", MIT, "Which process gives genetically identical daughter cells?",
    "Mitosis",
    [["Meiosis", "Meiosis makes gametes with different combinations of alleles."], ["Fertilisation", "Fertilisation joins two gametes."], ["Crossing over", "Crossing over makes new combinations."]],
    "Mitosis keeps every allele, so the daughter cells match.", "Which one keeps all the alleles?");
  X("t-number", "1.2", "core", "complete", MIT, "C:M R:M A:L S:L", {
    type: "number", stem: "A cell with 46 chromosomes divides by mitosis. How many chromosomes are in each daughter nucleus?",
    correct: 46, tolerance: 0, answerUnit: "", model: "46",
    explain: "Mitosis keeps the full chromosome number.", misconception: "23 is the number after meiosis.", hintCue: "Mitosis does not halve the number." });
  C("t-pairing", "1.2", "core", MIT, "Which happens to homologous chromosomes in mitosis?",
    "They do not pair up and separate from each other",
    [["They exchange sections and then separate", "That describes meiosis I."], ["One of each pair is destroyed", "Both are kept."], ["They fuse to form one longer chromosome", "Fusion would join two chromosomes end to end, which is not part of normal mitosis."]],
    "Each daughter nucleus receives both chromosomes of the pair.", "Compare with meiosis I.");
  C("t-repair", "1.2", "apply", MIT, "A cut in the skin heals as new skin cells are made. Which division makes them?",
    "Mitosis",
    [["Meiosis I", "Meiosis makes gametes."], ["Meiosis II", "Meiosis makes gametes."], ["Fertilisation", "Fertilisation is not a cell division."]],
    "Tissues grow and repair by mitosis.", "Do the new cells need to match the old ones?");
  C("t-gametes", "1.2", "apply", MIT, "Which division is used to make sperm and egg cells?",
    "Meiosis",
    [["Mitosis only", "Mitosis would keep 46 chromosomes."], ["Replication", "Replication copies DNA; it is not a cell division."], ["Translation", "Translation makes polypeptides."]],
    "Meiosis halves the chromosome number to make gametes.", "Gametes need half the chromosomes.");
  C("t-compare", "1.2", "apply", MIT, "Which statement correctly compares the two divisions?",
    "Meiosis separates homologous chromosomes but mitosis does not",
    [["Mitosis separates homologous chromosomes but meiosis does not", "This is the wrong way round."], ["Only meiosis separates sister chromatids", "Both separate sister chromatids."], ["Both halve the chromosome number", "Only meiosis halves it."]],
    "The pair separates only in meiosis I.", "Which one puts R and r in different cells?");
  X("t-written", "1.2", "apply", "produce", MIT, "C:M R:M A:M S:M", {
    type: "written", stem: "A cell carries R on one chromosome and r on its partner. Explain why both daughter cells carry R and r after mitosis.",
    markPoints: ["The homologous chromosomes do not separate from each other.", "The sister chromatids of each chromosome separate, so each daughter gets a copy of both."],
    model: "The homologous chromosomes do not separate. The sister chromatids of each one separate, so each daughter nucleus receives a copy of the R chromosome and a copy of the r chromosome.",
    explain: "Name what separates and what each daughter receives.", misconception: "Saying the alleles split up describes meiosis, not mitosis.", hintCue: "Which things separate?" });
  X("t-order", "1.2", "core", "complete", MIT, "C:M R:M A:M S:L", {
    type: "order", stem: "Put these events of one cell division by mitosis in order.",
    items: ["DNA is replicated", "Each chromosome is made of two sister chromatids", "The sister chromatids separate", "Two daughter nuclei form with both chromosomes of each pair"],
    model: "Replication → sister chromatids → chromatids separate → two matching nuclei",
    explain: "Replication comes first, and the chromatids it makes are then separated.", misconception: "The chromatids cannot separate before they have been made.", hintCue: "Copy first, then share." });

  // DNA and making proteins
  C("d-pair", "1.1", "warmup", DNA, "Which base pairs with cytosine in DNA?",
    "Guanine",
    [["Adenine", "Adenine pairs with thymine."], ["Thymine", "Thymine pairs with adenine."], ["Uracil", "Uracil is in RNA."]],
    "Cytosine pairs with guanine.", "A goes with T.");
  C("d-uracil", "1.1", "core", DNA, "Which base does RNA use in place of thymine?",
    "Uracil",
    [["Guanine", "Guanine is in both DNA and RNA."], ["Cytosine", "Cytosine is in both."], ["Adenine", "Adenine is in both."]],
    "RNA uses uracil (U) where DNA has thymine.", "Its letter is U.");
  C("d-translate", "1.1", "core", DNA, "What happens during translation?",
    "A ribosome reads mRNA and joins amino acids",
    [["A gene is copied into mRNA in the nucleus", "That is transcription."], ["DNA is copied before a cell divides", "That is replication."], ["A ribosome reads DNA and joins bases", "Nuclear DNA remains in the nucleus; ribosomes do not join DNA bases to make proteins."]],
    "Translation makes a polypeptide using the mRNA.", "It happens at a ribosome.");
  X("d-triplet", "1.1", "apply", "produce", DNA, "C:M R:M A:L S:M", {
    type: "number", stem: "A translated stretch of mRNA contains 12 bases in complete codons. None is a stop codon. How many amino acids does this stretch specify?",
    correct: 4, tolerance: 0, answerUnit: "", model: "4",
    explain: "12 ÷ 3 = 4 complete codons. Each of these specifies one amino acid.", misconception: "One base does not code for one amino acid.", hintCue: "Divide into groups of three." });
  X("dna-copy-model", "1.1", "apply", "transfer", "f172/1.1#replication", "C:M R:M A:M S:M", {
    type: "written", stem: "A model marks the two strands of one DNA molecule with stars. New strands have no stars. Describe where the two stars should appear after one round of replication and explain why.",
    markPoints: ["Each resulting DNA molecule contains one starred strand.", "The original strands separate and each pairs with a newly made complementary strand."],
    markNotes: [{accept:["one original strand in each copy"],notEnough:["there will be two stars"]},{accept:["each original acts as a template for a new partner"],notEnough:["the stars are copied"]}],
    model: "There should be one star in each double-stranded molecule. Each original strand acts as a template for a new unstarred partner.",
    explain: "Follow the original physical strands as well as the information they carry.", misconception: "Keeping both stars together would put both original strands in one copy.", hintCue: "Which strand acts as a template for each new partner?" });
  X("dna-products", "1.1", "apply", "transfer", "f172/1.1#expression", "C:M R:M A:M S:M", {
    type: "written", stem: "A non-dividing cell makes new mRNA for one gene. Explain why finding the mRNA supports transcription and why it cannot establish that a new polypeptide has been made.",
    markPoints: ["A DNA strand of the gene served as the template for the RNA message.", "The mRNA must also be translated at a ribosome to make a polypeptide."],
    markNotes: [{accept:["the gene was copied into RNA"],notEnough:["all the DNA replicated"]},{accept:["the message alone does not show that amino acids were joined"],notEnough:["the ribosome copies DNA"]}],
    model: "The new message provides evidence that the gene was transcribed. It does not show whether a ribosome read the message and joined the amino acids.",
    explain: "Use the product observed to decide which process it supports.", misconception: "An mRNA molecule is evidence of an available message, not proof of protein production.", hintCue: "Which product would translation make?" });
  X("dna-stop-count", "1.1", "apply", "produce", "f172/1.1#expression", "C:M R:M A:M S:M", {
    type: "number", stem: "A ribosome reads 18 bases in complete codons. The last codon is the stop signal. How many amino acids do these codons add to the chain?",
    correct: 5, tolerance: 0, answerUnit: "amino acids", model: "5 amino acids",
    explain: "18 ÷ 3 gives six codons. Five specify amino acids and the sixth ends translation.", misconception: "Counting the stop signal as an amino acid gives six instead of five.", hintCue: "What does the final codon contribute?" });
  C("d-telomere", "1.1", "core", TEL, "What is a telomere?",
    "Repeated DNA with proteins at a chromosome end",
    [["A gene that codes for a digestive enzyme", "A digestive-enzyme gene codes for a protein; it does not describe a protective chromosome structure."], ["The point where two genes are copied", "Copying genes is a process; this option does not describe the protective structure asked for."], ["A ribosome attached to a chromosome", "Ribosomes are not part of chromosomes."]],
    "Telomeres protect the ends of chromosomes.", "Where on the chromosome is it?");
  C("d-shorten", "1.1", "apply", TEL, "What may a cell do if its telomeres become too short to protect the chromosome ends?",
    "Stop dividing",
    [["Divide much faster", "This option claims faster division, which is not a consequence of losing chromosome-end protection."], ["Grow a new chromosome", "Cells do not make new chromosomes this way."], ["Change A to pair with G", "Base pairing does not change."]],
    "Very short telomeres can stop a cell dividing.", "Think about what the ends protect.");

  C("d-template", "1.1", "apply", DNA, "Why can each strand of DNA act as a template when DNA is copied?",
    "Each base pairs with only one partner",
    [["Both strands have identical base sequences", "The strands are complementary, not identical."], ["Uracil replaces thymine in both strands", "Uracil is in RNA."], ["The ribosome copies one strand into the other", "Ribosomes make polypeptides."]],
    "Complementary pairing, A with T and C with G, means one strand sets the order of the other.", "Think about which bases pair.");

  X("d-telomere-evidence", "1.1", "apply", "transfer", TEL, "C:M R:M A:M S:M", {
    type: "written", stem: "A skin sample has shorter average telomeres than a blood sample from another adult. A student concludes that the skin donor is older. Explain why these measurements cannot establish that.",
    markPoints: ["Telomeres can shorten over successive divisions in many body cells.", "The samples are from different tissues with different division histories, so their averages cannot rank the donors by age."],
    markNotes: [{accept:["chromosome ends can lose repeats as cells divide"],notEnough:["DNA gets old"]},{accept:["the tissues may have divided different numbers of times"],notEnough:["the skin donor must be younger"]}],
    model: "Telomeres can shorten as cells divide. Skin and blood cells can have different division histories, even in people of the same age. The two averages cannot tell us which donor is older.",
    explain: "Separate the cells’ division histories from the ages of the donors.", misconception: "Telomere length does not act as an exact clock for a person’s age.", hintCue: "What else differs between the two samples?" });

  // Gene expression
  X("e-oxygen-response", "1.2", "apply", "transfer", MSG, "C:M R:M A:M S:M", {
    type: "written", stem: "A person moves to high altitude, where less oxygen is available. Explain how increasing expression of the erythropoietin gene in the kidneys can help the body adjust over time.",
    markPoints: ["The kidney cells can make more erythropoietin, a hormone that stimulates red blood cell production.", "More red blood cells increase the blood’s capacity to carry oxygen."],
    markNotes: [{accept:["more hormone signals the bone marrow to make red blood cells"],notEnough:["the kidneys make red blood cells"]},{accept:["more haemoglobin is available to transport oxygen"],notEnough:["the air contains more oxygen"]}],
    model: "Increased expression lets the kidney cells make more erythropoietin. This hormone stimulates the production of red blood cells. Over time, more red blood cells can carry more oxygen to the tissues.",
    explain: "Link the change in gene expression to the hormone, the responding cells and the benefit.", misconception: "The response changes the blood’s carrying capacity. It cannot change the oxygen available in the air.", hintCue: "What does the product of this gene stimulate?" });
  X("e-product-activity", "1.2", "apply", "transfer", EXP, "C:M R:M A:M S:M", {
    type: "written", stem: "Cooler skin produces more pigment in a rabbit. Its pigment enzyme works faster when cool. Explain why darker fur alone cannot show that the skin cells made more of the enzyme.",
    markPoints: ["At the cooler temperature the existing enzyme can produce more pigment.", "The colour measures the effect of the enzyme. It does not measure how much enzyme the cells made."],
    markNotes: [{accept:["existing enzyme can be more active"],notEnough:["temperature changed the gene"]},{accept:["measure the enzyme itself to investigate its amount"],notEnough:["the darker skin has more copies of the gene"]}],
    model: "The same amount of enzyme can make more pigment when it works faster. Darker fur shows the effect on pigment. It gives no separate measurement of the amount of enzyme made.",
    explain: "Distinguish how much protein is present from how active that protein is.", misconception: "A changed phenotype alone cannot identify which step changed.", hintCue: "Could the enzyme already present produce the colour change?" });
  X("e-relative-message", "1.2", "apply", "transfer", MSG, "C:M R:M A:M S:M", {
    type: "written", stem: "Two samples from one person contain equal numbers of cells. Sample A contains twice as much mRNA for an enzyme as sample B. Explain what this supports and why it cannot establish that every cell in A makes twice as much enzyme.",
    markPoints: ["The average amount of this message per cell is twice as high in A. Individual cells can differ.", "mRNA is measured. The amount of enzyme also depends on production of the protein, which the measurements do not show."],
    markNotes: [{accept:["the total divided by the same number of cells gives a higher mean"],notEnough:["every cell in A has twice as much mRNA"]},{accept:["protein levels were not measured"],notEnough:["each cell has twice as many genes"]}],
    model: "The higher total from the same number of cells means the average mRNA level is twice as high. A few cells could account for much of that message. Measuring mRNA alone does not show how much protein each cell makes.",
    explain: "Distinguish the group average, the individual cell and the product measured.", misconception: "A higher message level cannot establish a change in gene copy number.", hintCue: "Which molecule was measured, and were the cells measured individually?" });
  C("e-same", "1.2", "warmup", EXP, "What is true of the genes in most of the body cells of one person?",
    "The cells contain the same genes",
    [["Each cell type has its own set of genes", "Cell types switch on different genes."], ["Only nerve cells contain genes", "Body cells with a nucleus contain genes."], ["Cells keep only the genes they use", "Unused genes are kept."]],
    "Almost every body cell contains the same genes.", "Same genes, different use.");
  C("e-express", "1.2", "core", EXP, "What does gene expression mean?",
    "Using a gene's information to make its product",
    [["Copying every chromosome before division", "That is replication."], ["Passing a gene from parent to child", "That is inheritance."], ["Changing the order of bases in a gene", "That is a mutation."]],
    "Expression uses the information in a gene to make its product.", "What is the gene used for?");
  C("e-regulate", "1.2", "core", EXP, "What does gene regulation control?",
    "When and how much product is made",
    [["How many genes a cell was born with", "Regulation changes use, not the number of genes."], ["Which alleles a person inherits", "Alleles are inherited at fertilisation."], ["The pairing of the DNA bases", "Base pairing does not change."]],
    "Regulation controls when and how much product is made.", "Think of a dimmer switch.");
  C("e-rabbit", "1.3.1", "apply", EXP, "A Himalayan rabbit has darker fur on its cooler ears and nose. What does this show?",
    "Temperature can affect the phenotype",
    [["The ear cells have different alleles", "The cells of one rabbit carry the same alleles."], ["The cool cells have gained extra genes", "Cooling does not add genes."], ["Fur colour has no link to any gene", "A gene codes for the enzyme that makes pigment."]],
    "A temperature-sensitive enzyme works more effectively in cooler skin, so more pigment is made.", "What differs between the ears and the body?");
  X("e-fold", "1.2", "apply", "produce", MSG, "C:M R:H A:M S:M", {
    type: "number", stem: "Equal numbers of cells give 5 units of a gene's mRNA before a signal and 20 units after it. How many times more mRNA is there after the signal?",
    correct: 4, tolerance: 0, answerUnit: "", model: "4 times",
    explain: "20 ÷ 5 = 4.", misconception: "15 is the increase, not the number of times.", hintCue: "Divide the later value by the earlier one." });
  C("e-fair", "1.2", "core", MSG, "Why should equal numbers of cells be compared when measuring mRNA?",
    "So a difference is not just due to more cells",
    [["So that every cell has a different gene", "The same gene is being measured."], ["So that the cells stop making protein", "The count does not stop protein being made."], ["So that the mRNA turns into DNA", "mRNA is not turned into DNA here."]],
    "More cells would contain more mRNA anyway.", "What else could raise the total?");
  C("e-mrna", "1.2", "core", MSG, "A cell starts using a gene more. What would you expect more of?",
    "mRNA copied from that gene",
    [["Copies of that gene in its DNA", "Using a gene more does not add copies of it."], ["Chromosomes in its nucleus", "The number of chromosomes does not change."], ["Alleles of that gene", "Alleles are versions of a gene, and using one does not add more."]],
    "When a gene is used more, more mRNA is copied from it.", "What is made first when a gene is used?");
  C("e-signal", "1.2", "apply", MSG, "Oxygen supply falls and cells that make erythropoietin respond. What happens to the gene for this hormone?",
    "Its expression increases",
    [["It is removed from the cells", "Genes are not removed in response."], ["It changes into another gene", "The base sequence is not changed by the signal."], ["It is copied into red blood cells", "The hormone acts on red blood cell production."]],
    "A fall in oxygen supply can increase expression, raising red blood cell production.", "More hormone is needed.");

  // Genotype and Punnett squares
  C("p-phenotype", "2.1.1", "warmup", "f172/a2#genotype", "What is a phenotype?",
    "An observable characteristic",
    [["The alleles a person carries", "That is the genotype."], ["A pair of chromosomes", "Chromosomes carry the genes."], ["One gamete from a parent", "A gamete is a sex cell."]],
    "Phenotype is what can be observed.", "Think of what you could see or measure.");
  C("p-carrier", "2.1.1", "core", "f172/a2#genotype", "R is dominant. What does it mean to say a person with Rr is a carrier?",
    "They can pass on r but show the dominant phenotype",
    [["They show the recessive phenotype themselves", "One R gives the dominant phenotype."], ["They can only pass the R allele to a child", "A heterozygous person can pass different alleles to different offspring."], ["They have two copies of the recessive allele", "That is rr."]],
    "A carrier has one recessive allele and does not show it.", "Look at both letters.");
  X("p-dominant", "2.1.1", "apply", "produce", "f172/a2#square", "C:M R:M A:L S:M", {
    type: "number", stem: "Two parents are both Rr. What percentage of offspring are expected to show the dominant phenotype?",
    correct: 75, tolerance: 0, answerUnit: "%", model: "75%",
    explain: "The boxes give RR, Rr, Rr and rr. Three of the four have at least one R.", misconception: "25% is the chance of the recessive phenotype.", hintCue: "Count the boxes with at least one R." });

  // Codominance, sex linkage and pedigrees
  C("c-codom", "2.1.1", "warmup", "f172/a2#patterns", "What happens in a heterozygote when two alleles are codominant?",
    "Both alleles are expressed",
    [["Neither allele is expressed", "Codominance does not mean that all effects are absent."], ["Only one allele is expressed", "Complete dominance masks one allele's effect; it is not the meaning of codominance."], ["The alleles mix into a new gene", "The alleles stay separate."]],
    "Codominant alleles are both expressed.", "Think of blood group AB.");
  C("c-xfemale", "2.1.1", "core", "f172/a2#patterns", "A female has one copy of a recessive X-linked allele. What is she usually?",
    "An unaffected carrier",
    [["An affected male", "Females are XX."], ["Affected in the same way as with two copies", "Her other X carries a dominant allele."], ["Unable to pass the allele to a child", "She can pass it on."]],
    "Her other X chromosome usually has the dominant allele.", "She has two X chromosomes.");
  C("c-dominant-clue", "2.3.1", "core", "f172/a2#pedigree", "Which pattern do affected people in every generation, each with an affected parent, most suggest?",
    "Autosomal dominant",
    [["Autosomal recessive", "Recessive conditions can skip generations."], ["A change in chromosome number", "A pedigree pattern like this is a single-gene clue."], ["No genetic cause at all", "A clear family pattern suggests inheritance."]],
    "A dominant allele shows in everyone who inherits it in this simple model.", "Does it skip a generation?");
  C("c-skip", "2.3.1", "apply", "f172/a2#pedigree", "Two unaffected parents have an affected child. There is no new mutation. What must the parents be, for an autosomal recessive condition?",
    "Both carriers",
    [["Both affected", "The parents are unaffected."], ["One affected and one unaffected", "Neither parent is affected."], ["Both without the allele", "A child cannot inherit an allele from parents who both lack it when no new mutation occurs."]],
    "Each parent passes one recessive allele to the child.", "Where did the child's two alleles come from?");

  // Mutations and chromosome changes
  C("u-substitution", "2.2.1", "warmup", "f172/a2#mutation", "In a substitution mutation, what happens?",
    "One base is replaced by another",
    [["One base is removed", "That is a deletion."], ["One base is added", "That is an insertion."], ["A whole chromosome is added", "That changes chromosome number."]],
    "A substitution swaps one base for another.", "Substitute means swap.");
  C("u-inversion", "2.2.1", "core", "f172/a2#mutation", "A section of DNA is turned round, so its bases are in the reverse order. What is this called?",
    "An inversion",
    [["A duplication", "A duplication repeats a section."], ["A deletion", "A deletion removes bases."], ["A substitution", "A substitution swaps one base."]],
    "Inversion reverses a section.", "Invert means turn round.");
  C("u-karyotype", "2.3.2", "warmup", "f172/a2#chromosomes", "What is a karyotype?",
    "Chromosomes arranged by size and banding",
    [["The order of bases along a single gene", "That is a DNA sequence."], ["A family tree showing a condition", "That is a pedigree."], ["A table of possible offspring", "That is a Punnett square."]],
    "A karyotype arranges one cell's chromosomes so they can be counted and compared.", "It is a picture of chromosomes.");
  C("u-dividing", "2.3.2", "core", "f172/a2#chromosomes", "Why is a dividing cell used to make a karyotype?",
    "Its chromosomes can be seen separately",
    [["Its chromosomes have stopped existing", "Chromosomes remain present during cell division; they do not disappear."], ["It has no nucleus and no DNA", "It must contain DNA."], ["Its genes have all changed", "Division does not change the genes."]],
    "Chromosomes can be seen separately only in a dividing cell.", "When are chromosomes visible?");
  X("chromosome-groups", "2.3.2", "apply", "transfer", "f172/a2#chromosomes", "C:M R:M A:M S:M", {
    type: "written", stem: "The diagram shows the sex chromosomes from one cell. The cell also contains 44 autosomes. Interpret the diagram to give the karyotype and the condition associated with it.",
    figure: {src: "/human-biology/f172-sex-chromosome-groups.svg", width: 300, height: 168,
      alt: "In the group labelled X there are two separate chromosome symbols. In the group labelled Y there is one. The autosomes are omitted."},
    markPoints: ["Two X chromosomes and one Y give XXY. With 44 autosomes the karyotype is 47,XXY.", "This chromosome pattern is associated with Klinefelter syndrome."],
    markNotes: [{accept:["47 chromosomes including two X chromosomes and one Y"],notEnough:["47 with no sex chromosome pattern"]},{accept:["Klinefelter syndrome"],notEnough:["Down syndrome because there are 47 chromosomes"]}],
    model: "The X group has two chromosomes and the Y group has one. Adding these three to 44 gives 47,XXY, the karyotype associated with Klinefelter syndrome.",
    explain: "Identify which group has an extra chromosome. A total of 47 alone does not identify the condition.", misconception: "Trisomy 21 would require an extra chromosome in group 21.", hintCue: "Read each labelled group before adding the autosomes." });
  X("karyotype-report", "2.3.2", "apply", "transfer", "f172/a2#chromosomes", "C:M R:M A:M S:M", {
    type: "written", stem: "A report describes this cell as 47,XY with an extra whole chromosome 21. Assess the report using the chromosome 21 group (third from the left on the bottom row) and the sex chromosomes (far right).",
    figure: {src: "/assets/catchup-photos/human-male-chromosomes-in-pairs.webp", width: 960, height: 835,
      alt: "Banded chromosomes in four rows. Groups 1 to 22 each contain two chromosomes. At the bottom right, one long chromosome is labelled X and one short chromosome is labelled Y.",
      source: "https://wellcomecollection.org/works/zd7rdetc", credit: "Wessex Reg. Genetics Centre, Wellcome Collection",
      licence: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0", adaptation: "Cropped, printed title removed, resized and converted to WebP."},
    markPoints: ["The X and Y chromosomes support the XY part of the report.", "Group 21 contains two chromosomes. There is no third copy there; the 22 pairs of autosomes plus X and Y give 46,XY."],
    markNotes: [{accept:["one X and one Y are visible"],notEnough:["there are two sex chromosomes"]},{accept:["the pair at 21 contradicts the reported extra chromosome 21"],notEnough:["the chromosomes look fine"]}],
    model: "There is one X and one Y, as the report says. Group 21 contains two chromosomes. The extra whole chromosome claimed in the report would appear as a third copy. The 22 numbered pairs and the two sex chromosomes give 46,XY.",
    explain: "Check the copy number in the named group as well as the sex chromosomes.", misconception: "Correctly identifying XY cannot establish the number of chromosome 21 copies.", hintCue: "Which part of the report does each group allow you to check?" });
  X("chromosome-band-evidence", "2.3.2", "apply", "transfer", "f172/a2#chromosomes", "C:M R:M A:M S:M", {
    type: "written", stem: "The cell has 46 chromosomes. Compare the two band patterns and explain why the chromosome count alone would miss the change.",
    figure: {src: "/human-biology/f172-chromosome-band-comparison.svg", width: 340, height: 166,
      alt: "Both chromosome outlines have the same left end, constriction and first five dark bands. The reference extends farther to the right with two more dark bands."},
    markPoints: ["The shorter chromosome shares the first bands but lacks the end segment bearing the last two bands of the reference.", "Both chromosomes are present. A segment can be missing from one chromosome while the cell still has 46 chromosomes."],
    markNotes: [{accept:["the right-hand end with two bands is absent from the lower chromosome"],notEnough:["the chromosomes look different"]},{accept:["the count measures whole chromosomes, not the amount of DNA within each one"],notEnough:["46 proves all the genetic material is present"]}],
    model: "The bands match up to the right-hand end, where two reference bands are absent from the shorter chromosome. This is a change in structure. Both members of the pair are still counted.",
    explain: "The pair shows where a segment is absent. Finding out whether it moved to another chromosome would require more evidence.", misconception: "Counting whole chromosomes cannot reveal every change within them.", hintCue: "Compare the bands from left to right. What does the total of 46 count?" });
  X("u-trisomy", "2.3.2", "apply", "produce", "f172/a2#chromosomes", "C:M R:M A:M S:M", {
    type: "number", stem: "A gamete with two copies of chromosome 21 joins a gamete with one copy. How many copies of chromosome 21 does the fertilised egg have?",
    correct: 3, tolerance: 0, answerUnit: "", model: "3",
    explain: "2 + 1 = 3, which is trisomy 21.", misconception: "Two copies is the usual number.", hintCue: "Add the two gametes." });
  C("u-nondisjunction", "2.3.2", "apply", "f172/a2#chromosomes", "How can a gamete come to have two copies of chromosome 21?",
    "The chromosomes fail to separate in meiosis",
    [["One base in the chromosome is replaced", "That does not add a chromosome."], ["The chromosome is transcribed twice", "Transcription makes mRNA."], ["The gamete is made by translation", "Translation makes polypeptides."]],
    "A failure to separate during meiosis leaves an extra copy in one gamete.", "What should meiosis do?");
  C("u-translocation", "2.3.2", "apply", "f172/a2#chromosomes", "A cell has 46 chromosomes, but one copy of a chromosome is shorter than its partner. What does this suggest?",
    "A segment has been lost or moved",
    [["A whole chromosome has been gained", "The total is still 46."], ["One base has been substituted", "One base is too small to see."], ["The cell is a normal gamete", "A gamete has 23."]],
    "Band patterns and length show changes in structure even when the number is 46.", "Compare the pair.");

  // ------------------------------------------------ Genetic testing, split into three lessons (30 Dec)
  const GT = "f172/a3#tests", GK = "f172/a3#kinds", GTM = "f172/a3#timing", GC = "f172/a3#consent", GP = "f172/a3#privacy";
  C("t3-gt-variant", "3.1.2", "warmup", GT, "What is a genetic variant?",
    "A difference in the DNA sequence",
    [["A type of white blood cell", "A white blood cell is a cell; the term refers to genetic information."], ["A test carried out on a urine sample", "A variant is what a test may look for."], ["A medicine used to treat a disorder", "A medicine is a treatment, not genetic information."]],
    "A variant is a difference in the DNA sequence.", "Think about DNA.");
  C("t3-gt-wider", "3.1.2", "core", GT, "Which test checks more of the DNA?",
    "A test surveying a large region",
    [["A test for one selected variant only", "One variant is a single place."], ["A test for one change in one base", "One base is a very small part."], ["Both tests always check the same DNA", "Tests can cover different amounts of DNA."]],
    "A test that surveys a larger region checks more of the DNA.", "One test is targeted.");
  C("t3-gt-effect", "3.1.2", "core", GT, "A test finds a variant. What may still be unknown?",
    "What effect it will have on health",
    [["Whether the person has any DNA at all", "A variant was found in their DNA."], ["Which person the sample was taken from", "Samples are labelled."], ["Whether the test looked at DNA or not", "The test found a DNA variant."]],
    "A variant may be found before its effect is known.", "Finding it is not the same as understanding it.");
  C("t3-gt-outside", "3.1.2", "core", GT, "Why can a negative result for one variant not rule out others?",
    "Other variants were not tested",
    [["The test changes the person's DNA", "A test does not change DNA."], ["A negative result means the test failed", "A negative result is still a result."], ["Variants disappear after they are tested", "Testing does not remove variants."]],
    "The test reports only on what it looked for.", "What was looked for?");
  C("t3-gt-other", "3.1.2", "apply", GT, "A test for variant A is negative. What does it show about variant B, which was not tested?",
    "Nothing, as it was not tested",
    [["Variant B is also absent from the sample", "A result for variant A cannot establish that B is absent."], ["Variant B is certainly present instead", "A negative result for A does not show this."], ["Variant B has turned into variant A", "One variant does not turn into another in a test."]],
    "A result applies only to what was tested.", "Was B checked?");
  C("t3-gt-new", "3.1.2", "apply", GT, "A test finds a variant whose effect has not been studied. What is the safest conclusion?",
    "Its effect is not yet known",
    [["It is certain to cause a disorder", "Its effect has not been studied."], ["It is certain to be harmless", "Its effect has not been studied."], ["The person has no gene at that place", "A variant is a version of the sequence."]],
    "Without evidence, the effect of the variant is uncertain.", "What has not been done yet?");
  C("t3-gt-targeted", "3.1.2", "core", GT, "A test looks for selected variants. What does its result tell you about?",
    "Only the variants it looked for",
    [["Every gene in the person's body", "Only selected variants were checked."], ["Every variant in all of the genes", "Only selected variants were checked."], ["The DNA of all the person's relatives", "It tests one person's sample."]],
    "A targeted test reports on the selected variants.", "The word selected matters.");
  C("t3-gt-wide-finds", "3.1.2", "apply", GT, "One test looks only for variant A. Another surveys the whole gene. Why might only the second find a change?",
    "It can find variants besides A",
    [["The person's DNA changed overnight", "The difference is in what each test covers."], ["The first test always gives wrong results", "It can be correct about variant A."], ["A larger test adds variants to the DNA", "A test does not add variants."]],
    "A wider test can find changes that a targeted test does not look for.", "Compare what each test covers.");
  C("t3-gk-karyotype", "3.1.2", "warmup", GK, "What does a karyotype show?",
    "The number and structure of chromosomes",
    [["The order of every base in one of the genes", "A karyotype cannot show single bases."], ["The amount of one enzyme found in the blood", "That is a biochemical test."], ["The ancestors a person is likely to have had", "That is an ancestry test."]],
    "A karyotype shows whole chromosomes.", "Think about what can be seen with a microscope.");
  C("t3-gk-diagnostic", "3.2.1", "core", GK, "What is a diagnostic test for?",
    "To confirm or rule out a condition",
    [["To estimate where a person's ancestors lived", "That is an ancestry test."], ["To change a faulty gene in the body cells", "A test does not change genes."], ["To count the different cells in the blood", "That is a blood count."]],
    "A diagnostic test confirms or rules out a condition.", "Diagnosis means finding out.");
  C("t3-gk-ancestry", "3.2.1", "core", GK, "What does an ancestry test estimate?",
    "Where a person's ancestors came from",
    [["Whether a person has a condition at present", "A current diagnosis needs clinical evidence; an ancestry estimate does not provide it."], ["How many years a person is likely to live", "An ancestry estimate does not predict a person’s lifespan."], ["How many chromosomes a future child will have", "It does not look at a future child."]],
    "Ancestry tests estimate where ancestors came from.", "The word ancestry means family origins.");
  C("t3-gk-low", "3.2.2", "apply", GTM, "A screening result shows a low chance of a condition. What does this mean?",
    "It is unlikely but not ruled out",
    [["The condition is completely ruled out", "Screening does not give a definite answer."], ["The condition is confirmed to be present", "A low chance does not confirm it."], ["The test must be repeated every single week", "Screening does not require this."]],
    "Screening estimates a chance, so a low chance is not certainty.", "Screening gives a chance.");
  C("t3-gk-dna", "3.1.2", "core", GK, "Which type of test looks at the DNA itself?",
    "A molecular test",
    [["An enzyme activity test", "That measures a gene product."], ["A blood pressure test", "Blood pressure is a measure of force in arteries, not a DNA test."], ["A lung volume test", "Lung volume measures how much air the lungs hold, not DNA."]],
    "Molecular tests look at DNA.", "DNA is a molecule.");
  C("t3-gc-consent", "3.3.1", "warmup", GC, "What is informed consent?",
    "Agreeing to a test after understanding it",
    [["Being made to have a test by your own doctor", "Consent must be a free choice."], ["Having a test without being told anything about it", "The person must understand first."], ["A relative agreeing in place of a capable adult", "The adult decides for themselves."]],
    "Informed consent means understanding the test and then agreeing.", "Both words matter.");
  C("t3-gc-decides", "3.1.1", "core", GC, "Who decides whether an adult has a genetic test?",
    "The adult being tested",
    [["The genetic counsellor", "The counsellor informs and supports."], ["The person's employer", "An employer does not decide."], ["An insurance company", "An insurer does not decide."]],
    "The person decides what to do.", "Whose test is it?");
  C("t3-gc-private", "3.3.1", "core", GP, "What does confidentiality mean for a genetic result?",
    "It is shared only with consent",
    [["It is sent to all of the relatives", "Relatives are not told automatically."], ["It is published in a public database", "That would not be confidential."], ["It is given to the person's employer", "An employer is not automatically entitled to someone’s genetic result."]],
    "Confidential results are shared only with consent.", "Think about who may see it.");
  C("t3-gc-family", "3.1.1", "core", GC, "How might a counsellor assess the chance of inheriting a condition?",
    "Using family history and a family tree",
    [["Using the person's blood pressure and pulse rate", "Blood pressure and pulse describe current measurements, not family inheritance."], ["Using the person's height and mass on one day", "Height and mass alone do not show the pattern of inheritance."], ["Using a test of how much air the lungs can hold", "Lung volume measures breathing, not family inheritance."]],
    "Family history and family trees help to assess risk.", "Inheritance runs in families.");
  C("t3-gc-before", "3.1.1", "apply", GC, "Why might someone want counselling before a genetic test?",
    "To decide whether to have it",
    [["To change what the result will be", "Counselling cannot change a result."], ["To stop their relatives being tested", "Relatives make their own choices."], ["To choose which genes to inherit", "Genes are already inherited."]],
    "Counselling before a test helps the person decide.", "The test has not happened yet.");
  C("t3-gc-after", "3.1.1", "apply", GC, "Why might someone want counselling after a genetic test?",
    "To understand what the result means",
    [["To remove the variant from their cells", "Counselling does not change DNA."], ["To make the result of the test disappear", "The result stays the same."], ["To agree to the sample being taken", "The sample has already been taken."]],
    "Counselling after a test helps to explain the result.", "The result is now known.");
  C("t3-gc-database", "3.3.2", "core", GP, "Which is a concern about storing DNA information on a database?",
    "The privacy of the stored data",
    [["It causes new mutations in people", "Storing data does not change DNA."], ["It makes the people listed on it ill", "Storing data does not cause illness."], ["It removes genes from their cells", "Storing data does not remove genes."]],
    "Stored genetic data raise concerns about privacy.", "Who might see the data?");
  C("t3-gc-employer", "3.3.2", "apply", GP, "Why might people worry about employers seeing their genetic results?",
    "They could be treated unfairly",
    [["Their DNA could be changed by it", "Seeing a result does not change DNA."], ["They would then lose some of their genes", "Seeing a result does not remove genes."], ["Their relatives' alleles would change", "Alleles do not change because a result is seen."]],
    "This could lead to discrimination.", "Think about job decisions.");

  // ------------------------------------------------ Gene therapy, split into three lessons (31 Dec)
  C("t4-off", "4.1", "core", "f172/a4#ways", "Which defect could be treated by turning a gene off?",
    "A gene that makes a harmful protein",
    [["A gene that is missing from the cell", "A missing gene cannot be turned off."], ["A gene that makes too little protein", "This needs more expression, not less."], ["A gene that is already working normally", "A healthy gene is not turned off to treat a defect."]],
    "Turning a gene off stops its protein being made.", "Which protein would you want less of?");
  C("t4-replace", "4.1", "core", "f172/a4#ways", "A gene does not work, so a needed protein is missing. Which approach could help?",
    "Adding a working copy of the gene",
    [["Turning off the working copies of the gene", "The protein would still be missing."], ["Removing all of the DNA from the cell", "The cell needs its DNA."], ["Adding more copies of the faulty gene", "Faulty copies would not make the protein."]],
    "A working copy can be used to make the missing protein.", "What does the cell lack?");
  C("t4-immune", "4.1", "core", "f172/a4#ways", "Some gene therapies change cells of the immune system. What are the changed cells trained to do?",
    "Recognise diseased cells",
    [["Carry more oxygen", "Red blood cells carry oxygen."], ["Digest food molecules", "Digestive enzymes do this."], ["Produce new gametes", "Gametes are made in the ovaries and testes."]],
    "The changed immune cells recognise diseased cells, such as cancer cells.", "What does the immune system usually do?");
  C("t4-reach", "4.1", "apply", "f172/a4#worked", "A gene enters many target cells, but none of them uses it. What is the likely result?",
    "No new protein is made",
    [["Much more protein is made", "The gene must be used to make protein."], ["The gene leaves in the gametes", "The scenario gives no evidence that the gene entered cells that make gametes."], ["The cells turn into bacteria", "A new gene does not change a human cell into a bacterium."]],
    "A gene must be expressed before its protein is made.", "What does expression mean?");
  C("t4-target", "4.1", "core", "f172/a4#worked", "What are the target cells in gene therapy?",
    "The cells that the treatment aims to change",
    [["Every one of the cells in the patient's body", "Only some cells are treated."], ["The cells of the scientist who makes the gene", "The patient's cells are treated."], ["The virus particles that carry the new gene", "A virus is a vector, not a target cell."]],
    "The target cells are the ones the treatment aims to change.", "What is a target?");
  C("t4-vector", "4.1", "warmup", "f172/a4#vectors", "What does a vector do in gene therapy?",
    "Carries a gene into cells",
    [["Cuts DNA into two pieces", "An enzyme does this in CRISPR."], ["Kills all of the target cells", "The target cells are needed."], ["Tests a patient's blood group", "Blood grouping identifies blood group; it does not describe the use of a vector."]],
    "A vector carries a gene into cells.", "Think of something that carries.");
  C("t4-virus", "4.1", "core", "f172/a4#vectors", "Why are viruses useful as vectors?",
    "They naturally enter cells",
    [["They are larger than human cells", "Viruses are much smaller than cells."], ["They can never be recognised", "The immune system can recognise them."], ["They make their own oxygen", "Viruses have no metabolism of their own and do not make oxygen."]],
    "Viruses naturally enter cells and deliver genetic material.", "What does a virus do when it infects?");
  C("t4-safe", "4.1", "core", "f172/a4#vectors", "Why is a virus changed before it is used as a vector?",
    "So that it does not cause disease",
    [["So that it can no longer enter cells", "It must be able to enter cells."], ["So that it grows as large as a cell", "Viruses are much smaller than cells; increasing their size is not the purpose."], ["So that it no longer carries genes", "It must carry the gene."]],
    "The virus must carry the gene without making the patient ill.", "What do viruses often cause?");
  C("t4-insitu", "4.1", "core", "f172/a4#delivery", "What happens in in situ gene therapy?",
    "The gene is put into the affected tissue",
    [["Cells are removed and then treated in a dish", "That is ex vivo therapy."], ["The gene is given to bacteria in a laboratory", "That is genetic engineering."], ["The gene is put into a fertilised egg", "That would be a germline change."]],
    "In situ therapy puts the gene directly into the affected tissue.", "In situ means in its place.");
  C("t4-germ", "4.1", "core", "f172/a4#germline", "Which cells would be changed in germline editing?",
    "Eggs, sperm or embryos",
    [["Skin, liver or nerve cells", "These are body (somatic) cells."], ["Red blood cells and platelets", "Mature red blood cells transport oxygen and platelets help clotting; neither is a germline cell."], ["Muscle, bone and fat cells", "These are body (somatic) cells."]],
    "Germline cells can pass changes on to children.", "Which cells pass on genes?");
  C("t4-somatic", "4.1", "apply", "f172/a4#germline", "A patient's liver cells receive a new gene. What will her children inherit?",
    "None of the new gene copies",
    [["All of the new gene copies", "Liver cells do not make eggs."], ["Half of the new gene copies", "Liver cells do not make eggs."], ["One new copy in every cell", "The change is only in her liver cells."]],
    "Liver cells are somatic, so the change is not inherited.", "Do liver cells make gametes?");
  C("t4-ge", "4.2", "warmup", "f172/a4#engineering", "What is genetic engineering?",
    "Moving a gene into another organism",
    [["Looking at chromosomes with a microscope", "Microscopy can show chromosomes, but looking at them does not change an organism’s genes."], ["Breeding two animals without any new genes", "This does not move a chosen gene."], ["Measuring the amount of glucose in blood", "This is a blood test."]],
    "Genetic engineering can move a gene into another organism to make a product.", "What is moved?");
  C("t4-insulin", "4.2", "core", "f172/a4#engineering", "Why are bacteria given the human insulin gene?",
    "To make human insulin",
    [["To cure the bacteria", "The bacteria do not have diabetes."], ["To make human cells", "Bacteria do not become human cells."], ["To make antibiotics", "Some bacteria produce antibiotics, but that is not the purpose of adding this gene."]],
    "The bacteria use the gene to make human insulin, which is used as a medicine.", "What does the gene code for?");
  C("t4-compare", "4.2", "apply", "f172/a4#engineering", "Which statement describes gene therapy rather than making a product in bacteria?",
    "The patient's own cells are changed",
    [["The bacteria are grown in a large tank", "A large tank can be used to grow bacteria for production."], ["The product is collected and purified", "Collection and purification are steps in producing a product from bacteria."], ["The human gene is put into bacteria", "Bacteria can be engineered to make a product, such as insulin."]],
    "Gene therapy changes gene activity in the patient's own cells.", "Whose cells change?");
  C("t4-cut", "4.2", "core", "f172/a4#crispr", "In CRISPR, what does the enzyme do?",
    "Cuts DNA at a chosen place",
    [["Copies every gene in the cell", "The enzyme cuts DNA."], ["Carries glucose into the cell", "The enzyme acts on DNA."], ["Makes proteins from amino acids", "Ribosomes do this."]],
    "An enzyme cuts the DNA at the chosen sequence.", "A tool for editing must first do this.");
  C("t4-repair", "4.2", "core", "f172/a4#crispr", "After CRISPR cuts the DNA, what can change the gene?",
    "The cell repairing the cut",
    [["The cell losing its nucleus", "The nucleus contains the cell’s DNA; losing it does not explain how the cut is changed."], ["The guide leaving the body", "The guide directs the editing enzyme; leaving the body does not explain the change."], ["The virus making new cells", "Viruses do not make cells."]],
    "The cell repairs the cut, and this can change the gene.", "What happens to a break in DNA?");
  C("t4-offtarget", "4.2", "core", "f172/a4#crispr", "What is an off-target effect?",
    "A cut at the wrong place in the DNA",
    [["A cut at the chosen place in the DNA", "This is the intended cut."], ["A treatment that has no effect at all", "The word describes a change somewhere else."], ["A result that has not been written down", "An unrecorded result concerns documentation, not where the edit happens."]],
    "The enzyme can cut DNA at a place that was not chosen.", "Off-target means away from the target.");
  C("t4-consent", "4.2", "apply", "f172/a4#crispr", "Why does editing embryos raise ethical concerns?",
    "Future generations cannot consent",
    [["Embryos do not contain any DNA", "Embryos contain DNA."], ["Edited genes are never inherited", "Changes to an embryo can be inherited."], ["Scientists cannot see an embryo", "Embryos can be seen with a microscope."]],
    "The change could be inherited by people who could not agree to it.", "Who else is affected?");
  C("t4-order", "4.2", "apply", "f172/a4#crispr", "Which step comes first in CRISPR editing?",
    "The guide finds the sequence",
    [["The cell repairs the cut DNA", "This happens after the cut."], ["The enzyme cuts both strands", "The sequence must be found first."], ["The gene has been changed", "This is the result."]],
    "The guide finds the sequence, the enzyme cuts, then the cell repairs the DNA.", "What must happen before a cut?");
})();
