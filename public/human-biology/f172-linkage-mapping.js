/* OCR F172 §1.3.1. The family records in this lesson are fictional. */
(function () {
  "use strict";
  const key = "f172/1.3.1";
  const lesson = {
    title: "How can inheritance help map a human gene?",
    goal: "Use inherited combinations to infer which marker is more closely linked to a gene, and explain the limit of the inference.",
    practice: false, revision: 1,
    explain: [
      "A marker is an identifiable DNA sequence at a known position. Its variants can act as signposts when a family passes chromosomes from one generation to the next.",
      "Suppose one copy of a chromosome carries gene allele A with marker variant M, and the other copy carries a with m. Before meiosis, each chromosome is copied. The two homologous chromosomes then pair.",
      "In one crossover, a chromatid from each homologue exchanges a corresponding section with the other. If the exchange falls between the gene and marker, the two participating chromatids carry A with m and a with M. The other two keep A with M and a with m. A gamete receives one of these combinations."
    ],
    takeHome: [
      "Markers help researchers track which stretches of chromosome are inherited together.",
      "Nearby positions on the same chromosome usually have fewer crossovers between them than more widely separated positions.",
      "Family inheritance data can point to a region. A linked marker need not be the variant that causes a trait."
    ],
    table: {caption: "Fictional family records for the same tracked gene", head: ["Marker","Inheritances that could be traced","Changed combinations"], rows: [["P","80","4"],["Q","80","16"]]}
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "In another set of family records, marker R changed combination with the tracked gene in 3 of 30 traceable inheritances. Marker S did so in 5 of 100. Which marker gives the better lead for locating the gene? Explain why this evidence cannot establish that the marker causes the trait.",
    ["Compare proportions because the numbers of traceable inheritances differ.", "Link the smaller proportion to less frequent separation of marker and gene.", "Distinguish co-inheritance from a biological effect of the marker."],
    "R changed combination in ⟦3|30⟧ = 10% of traceable inheritances and S in ⟦5|100⟧ = 5%. S is the better lead in these records. The lower observed proportion suggests closer linkage. S could be inherited alongside the relevant gene without affecting its function. Larger samples could change the estimates.",
    ["Out of 100 comparable inheritances, how often would each marker change combination at the observed rate?"]
  );
  kit.finish([
    {type: "input", key: "markers", heading: "What can a family pass on together?", paragraphs: lesson.explain},
    {type: "input", key: "comparison", heading: "How does a changed combination locate a region?", table: true, paragraphs: [
      "Researchers compare inheritances in which they can tell which combination a parent passed on. Here each marker was traceable 80 times. P changed combination with the gene in ⟦4|80⟧ = 5% of those inheritances. For Q the figure is ⟦16|80⟧ = 20%.",
      "P stayed with the gene more often. For nearby positions on a chromosome, a smaller proportion of changed combinations suggests the positions are closer. Researchers can use the known position of P to narrow the region worth examining. The percentages do not give an exact distance in DNA bases. A small family sample might contain no changed combinations even at distinct positions if exchanges between them are rare."
    ]},
    {type: "ask", id: "new-combination", q: kit.choice("new-combination","Explain","In the example, a parent has A with M and a with m. Why could a gamete carry A with m?",1,[
      ["A new copy of the chromosome kept the original pair together.","Copying A with M preserves that combination."],
      ["Crossing over exchanged a section between the two positions.",""],
      ["The marker caused the gene allele to change from a into A.","Recombination rearranges existing variants. It does not require a mutation."]
    ],"An exchange between the positions can place A beside m on a chromatid that enters a gamete.",["Where must the exchanged section start or end to separate the two positions?"],"Return to the two parental combinations.")},
    {type: "ask", id: "unequal-records", heading: "Try it yourself", q: apply}
  ]);
})();
