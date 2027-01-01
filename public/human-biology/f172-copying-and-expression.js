/* F172 section 1.1. Compare the products and cellular purposes of three processes. */
(function () {
  "use strict";
  const key = "f172/1.1";
  const lesson = {
    title: "How can a cell use the same DNA in different ways?",
    goal: "Distinguish copying DNA for daughter cells from using one gene to make a polypeptide.",
    practice: "1.1",
    revision: 1,
    takeHome: [
      "Before cell division, replication produces two DNA molecules, each with one original strand and one new strand.",
      "During transcription, one DNA strand of a gene provides the template for a complementary RNA sequence.",
      "During translation, a ribosome reads the mRNA sequence in groups of three bases to assemble a polypeptide."
    ],
    explain: [
      "Before a skin cell divides, it copies its nuclear DNA so that each daughter cell can receive a complete set of genetic instructions. An allele is a version of a gene. Copying preserves the base sequence of each allele so it can pass to a daughter cell.",
      "The two DNA strands separate. Each acts as a template for a new strand because A pairs with T and C pairs with G.",
      "Follow just one original strand. Where its bases read A, C, T, the new DNA bases paired opposite them are T, G, A. The other original strand also gains a complementary partner. Each resulting double-stranded molecule therefore contains one original strand."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "A cell has intact DNA and makes mRNA for an enzyme. Its ribosomes can no longer join amino acids. Explain which step has succeeded, which product it can no longer make and whether copying the DNA again would solve the problem.",
    ["The enzyme mRNA shows that transcription of the gene has occurred.", "Translation cannot produce a new enzyme polypeptide because the amino acids cannot be joined.", "Replication would supply DNA copies. The cell already has the gene and its message."],
    "The enzyme gene has been transcribed because its mRNA is present. The failure is during translation. Even with the message available, the cell cannot join amino acids into a new enzyme polypeptide. Replicating the gene would give another DNA copy while leaving that failure in place.",
    ["Follow the information from DNA to mRNA to the amino acid chain. Which product is already present?"]
  );
  kit.finish([
    {type: "input", key: "replication", heading: "How does each daughter cell receive the instructions?", paragraphs: lesson.explain},
    {type: "input", key: "ends", heading: "What protects the ends of a chromosome?", paragraphs: [
      "Telomeres are repeated DNA sequences with associated proteins at chromosome ends. They protect the ends and can shorten over successive divisions in many body cells. When they become too short, a cell may stop dividing."
    ]},
    {type: "input", key: "expression", heading: "How does a cell use one gene?", paragraphs: [
      "A liver cell can make more of a protein without preparing to divide. In its nucleus, one strand of the relevant gene acts as a template for messenger RNA (mRNA). RNA bases pair with the template as the message is made. Opposite DNA bases A, C, T, the RNA bases would be U, G, A. RNA uses uracil opposite adenine.",
      "The mRNA leaves the nucleus. A ribosome reads successive groups of three bases on the message. Each group is a codon. Most codons specify an amino acid. Their order sets the order of amino acids in the chain. A stop codon signals the end of translation without adding an amino acid. The resulting chain is a polypeptide. It can fold and may combine with other chains to form a functional protein."
    ]},
    {type: "ask", id: "product", q: kit.choice("product", "Distinguish", "A liver cell makes another mRNA molecule for albumin before making more albumin protein. Which event directly produced that message?", 2, [
      ["A ribosome joined amino acids in sequence.", "This produces a polypeptide. The ribosome needs the message first."],
      ["Both strands of the cell’s DNA gained new DNA partners.", "This copies the genetic instructions ahead of division."],
      ["RNA bases paired with one DNA template strand.", ""]
    ], "Transcription produces the mRNA that carries the albumin sequence to a ribosome.", ["Identify the product in the question."], "Revisit how the liver cell uses one gene.")},
    {type: "ask", id: "missing-product", heading: "Try it yourself", q: apply}
  ]);
})();
