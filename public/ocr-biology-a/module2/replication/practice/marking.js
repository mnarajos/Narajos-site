/* DNA replication: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Generations of copying in heavy nitrogen, and the percentage of adenine in a DNA sample.
  var SETS = {
    A: { gens: 'three', inter: 25, a: 28 },
    B: { gens: 'four', inter: 12.5, a: 32 },
    C: { gens: 'five', inter: 6.25, a: 19 }
  };
  function derive(set) {
    var s = SETS[set];
    return { gens: s.gens, inter: String(s.inter), heavy: String(100 - s.inter), a: String(s.a), g: String(50 - s.a) };
  }
  var copying = { href: '/ocr-biology-a/module2/replication/', label: 'Learn: DNA replication' };
  var main = copying;

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/replication-evidence',
    title: 'DNA replication',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/ocr-biology-a/module2/replication/', label: 'Return to DNA replication' },
    questions: [
      { n: 1, model: [
        'DNA helicase **unwinds** the DNA and **separates the two strands** by breaking the **hydrogen bonds** between complementary bases.',
        'Both strands act as **templates**. Free nucleotides pair with **complementary bases**, A with T and C with G. **DNA polymerase** joins the nucleotides of the new strand by **phosphodiester bonds**.',
        'Each new molecule has **one original strand and one new strand**.'
      ], parts: [
        { id: '1a', marks: 2, learn: copying, points: [
          'It unwinds the DNA and separates the two strands',
          { short: 'By breaking the hydrogen bonds between complementary bases', small: 'Say “breaks hydrogen bonds”; hydrolysis breaks covalent bonds using water.' }
        ] },
        { id: '1b', marks: 3, learn: copying, ask: 'Start with what the old strands do, then what joins to them, then which enzyme finishes the job.', points: [
          'Both strands act as templates',
          'Free nucleotides pair with complementary bases, A with T and C with G',
          { short: 'DNA polymerase joins the nucleotides of the new strand by phosphodiester bonds', small: 'Phosphodiester bonds join nucleotides within a strand.' }
        ] },
        { id: '1c', marks: 1, learn: copying, points: ['Each new molecule has one original strand and one new strand'] }
      ] },
      { n: 2, model: [
        'Conservative replication would give **one light band and one heavy band**. There was only **one band, of intermediate density**.',
        'Intermediate **{inter}%** and heavy **{heavy}%**',
        'The **two original light strands** remain, each in one molecule. All the other molecules are made of **two heavy strands**.'
      ], parts: [
        { id: '2a', marks: 2, learn: copying, points: ['Conservative replication would give one light band and one heavy band', 'But there was only one band, of intermediate density'] },
        { id: '2b', marks: 2, learn: copying, points: ['Intermediate {inter}%', 'Heavy {heavy}%'] },
        { id: '2c', marks: 2, learn: copying, points: ['The two original light strands remain, each in one molecule', 'All the other molecules are made of two heavy strands'] }
      ] },
      { n: 3, model: [
        'The two DNA templates are **antiparallel**. DNA polymerase adds nucleotides to the free **3′ end** of each growing strand, so both strands are synthesised in the **5′ to 3′ direction**.',
        'A pairs with T, so T is also {a}%. C and G make up the rest, so guanine is **{g}%**.',
        'Without working DNA polymerase, cells cannot replicate DNA for later cell cycles, reducing tumour-cell division and slowing growth.'
      ], parts: [
        { id: '3a', marks: 3, learn: copying, ask: 'Say how the templates are arranged, then where DNA polymerase adds a nucleotide.', points: [
          'The two DNA strands are antiparallel',
          'DNA polymerase adds nucleotides to the free 3′ end of a growing strand',
          'So it can only add nucleotides in the 5′ to 3′ direction'
        ] },
        { id: '3b', marks: 1, points: ['{g}%'] },
        { id: '3c', marks: 2, learn: copying, points: ['The cells cannot replicate DNA for later cell cycles', 'So further tumour-cell division and growth are reduced'] }
      ] }
    ]
  };
})();
