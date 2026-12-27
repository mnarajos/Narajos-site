/* DNA to protein: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Protein amount and activity for the original and mutant proteins, in arbitrary units.
  var SETS = {
    A: { oa: 45, ov: 30, ma: 20, mv: 9 },
    B: { oa: 50, ov: 40, ma: 30, mv: 15 },
    C: { oa: 60, ov: 42, ma: 25, mv: 8 }
  };
  function derive(set) {
    var s = SETS[set];
    return { oa: String(s.oa), ov: String(s.ov), ma: String(s.ma), mv: String(s.mv), or: (s.ov / s.oa).toFixed(2), mr: (s.mv / s.ma).toFixed(2) };
  }
  var code = { href: '/ocr-biology-a/module2/gene-code/', label: 'Learn: the genetic code' };
  var transcription = { href: '/ocr-biology-a/module2/gene-transcription/', label: 'Learn: transcription' };
  var translation = { href: '/ocr-biology-a/module2/gene-translation/', label: 'Learn: translation' };
  var mutation = { href: '/ocr-biology-a/module2/gene-code/', label: 'Genetic code · In development' };
  var main = transcription;

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/gene-expression-evidence',
    title: 'DNA to protein',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/ocr-biology-a/', label: 'Return to OCR Biology A' },
    next: { practice: { href: '/ocr-biology-a/module2/gene-expression/code/#?route=challenge', label: 'Challenge: gene expression' } },
    questions: [
      { n: 1, model: [
        '**AUG GAA GGC CUU AGG UAA**',
        '**Met, Glu, Gly, Leu, Arg**',
        '**Hydrogen bonds** between the DNA bases break and only **one strand** acts as a template. Free **RNA nucleotides** pair with complementary bases. **RNA polymerase** joins adjacent nucleotides.',
        'A tRNA carries a **specific amino acid** to the ribosome. Its **anticodon** pairs with a complementary **codon** on mRNA, so amino acids are lined up in order and joined by **peptide bonds**.'
      ], parts: [
        { id: '1a', marks: 1, learn: transcription, points: ['AUG GAA GGC CUU AGG UAA'] },
        { id: '1b', marks: 1, learn: code, points: ['Met, Glu, Gly, Leu, Arg'] },
        { id: '1c', marks: 3, any: 'any three', learn: transcription, ask: 'Start with the DNA strands, then what joins to them, then which enzyme joins these together.', points: [
          'Hydrogen bonds between the DNA bases break',
          'Only one strand acts as a template',
          'Free RNA nucleotides pair with complementary bases',
          'RNA polymerase joins adjacent nucleotides'
        ] },
        { id: '1d', marks: 3, learn: translation, points: [
          'It carries a specific amino acid to the ribosome',
          'Its anticodon pairs with a complementary codon on mRNA',
          'So amino acids are lined up in order and joined by peptide bonds'
        ] }
      ] },
      { n: 2, model: [
        'GAA and GAG **both code for Glu**, because the genetic code is **degenerate**.',
        'The codon CUU becomes **UAA**, a **stop codon**, so the polypeptide is **shorter**.',
        'Met replaces Arg, so the **primary structure** changes. **Hydrogen or ionic bonds** may form in different places, so the **tertiary structure** may change and the protein may no longer be **complementary** to its target.'
      ], parts: [
        { id: '2a', marks: 2, learn: code, points: ['GAA and GAG both code for Glu', 'The genetic code is degenerate'] },
        { id: '2b', marks: 2, learn: mutation, points: ['The codon CUU becomes UAA, a stop codon', 'So the polypeptide is shorter'] },
        { id: '2c', marks: 3, learn: mutation, ask: 'Follow the change from the amino acid, to the bonds, to the shape.', points: [
          'Met replaces Arg, so the primary structure changes',
          'Hydrogen or ionic bonds may form in different places',
          'The tertiary structure may change, so the protein may no longer be complementary to its target'
        ] }
      ] },
      { n: 3, model: [
        'Original: ⟦{ov}|{oa}⟧ = **{or}**. Mutant: ⟦{mv}|{ma}⟧ = **{mr}**.',
        'There is **only one sample** of each, and the **structure** of the protein was **not measured**.'
      ], parts: [
        { id: '3a', marks: 2, points: ['Original {or}', 'Mutant {mr}'] },
        { id: '3b', marks: 2, points: ['There is only one sample of each', 'The structure of the protein was not measured'] }
      ] }
    ]
  };
})();
