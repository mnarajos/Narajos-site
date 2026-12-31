/* HIV and monoclonal antibodies: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Results with drug D, as percentages of the results without it.
  var SETS = {
    A: { rna: 96, dna: 22, virus: 18 },
    B: { rna: 94, dna: 28, virus: 21 },
    C: { rna: 97, dna: 19, virus: 16 }
  };
  function derive(set) {
    var s = SETS[set];
    return { rna: String(s.rna), dna: String(s.dna), virus: String(s.virus) };
  }
  var hiv = { href: '/alevel/#catchup-a2-hiv', label: 'Learn: HIV and monoclonal antibodies' };

  window.NARAJOS_IP = {
    id: 'alevel/hiv-evidence',
    title: 'HIV and monoclonal antibodies',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen and another colour pen for marking, for example purple.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: hiv,
    back: { href: '/alevel/#topic-a2', label: 'Return to Topic 2: Cells' },
    next: { practice: { href: '/alevel/#challenge-a2-hiv', label: 'Challenge: HIV' } },
    questions: [
      { n: 1, model: [
        '**Attachment proteins** bind to receptors on a **helper T cell** and the **RNA** enters. **Reverse transcriptase** makes DNA from the RNA. The cell makes **viral proteins**, and new viruses are **assembled and released**.',
        'HIV **destroys helper T cells**. Fewer **B cells** are stimulated, so **fewer antibodies** are made, and the person cannot fight off other pathogens.',
        'Viruses have **no murein cell wall** and **no ribosomes of their own**, so there is nothing for antibiotics to act on.'
      ], parts: [
        { id: '1a', marks: 4, any: 'any four', ask: 'Follow one virus in order, from arriving at the cell to new viruses leaving it.', points: [
          'Attachment proteins bind to receptors on the helper T cell',
          'RNA enters the cell',
          { short: 'Reverse transcriptase makes DNA from the RNA', small: 'Ignore: the DNA joining the cell’s DNA. It is correct, but AQA has not always credited it.' },
          'The cell makes viral proteins',
          'New viruses are assembled and released'
        ] },
        { id: '1b', marks: 3, ask: 'Link the cell HIV destroys to what that cell normally does, then to the result.', points: [
          'HIV destroys helper T cells, or reduces their number',
          'So fewer B cells are stimulated, and fewer antibodies are made',
          'So the person cannot fight off other pathogens'
        ] },
        { id: '1c', marks: 2, points: [
          'Viruses have no murein cell wall and no ribosomes of their own',
          'So antibiotics have no structure or process to act on'
        ] }
      ] },
      { n: 2, model: [
        'Viral RNA inside cells is **almost unchanged** ({rna}%), so D does not stop HIV entering. **Much less viral DNA** is made ({dna}%), so D may **inhibit reverse transcriptase**.',
        'With less viral DNA, **fewer viral proteins** and less viral RNA can be made.',
        'The test used **cells in culture**, not people. **Some viral DNA** and new viruses were still made.'
      ], parts: [
        { id: '2a', marks: 3, ask: 'Compare the first two rows. What still happens with the drug, and what mostly stops?', points: [
          'RNA inside cells is almost unchanged, so D does not stop HIV entering',
          'Much less viral DNA is made',
          'So D may inhibit reverse transcriptase'
        ] },
        { id: '2b', marks: 1, points: ['With less viral DNA, fewer viral proteins or less viral RNA can be made'] },
        { id: '2c', marks: 2, any: 'any two', points: [
          'The test used cells in culture, not people',
          'Some viral DNA and new viruses were still made',
          'Side effects have not been tested',
          'There is no measure of variation or statistical test'
        ] }
      ] },
      { n: 3, model: [
        'The antibody’s **binding site** has a specific **tertiary structure** that is **complementary** to this protein only, so an **antigen–antibody complex** forms only with this protein.',
        'Washing removes **unbound** second antibody. Otherwise its enzyme would change the colour with no HIV antibody present: a **false positive**.',
        'The baby has **antibodies from the mother**, across the placenta or in breast milk. The test detects **antibodies, not the virus**.'
      ], parts: [
        { id: '3a', marks: 3, points: [
          'The antibody has a binding site with a specific tertiary structure',
          { short: 'That is complementary to this protein only', small: 'Reject: “active site”.' },
          'So an antigen–antibody complex forms only with this protein'
        ] },
        { id: '3b', marks: 2, points: [
          'To remove second antibody (with its enzyme) that is not bound',
          'Or the colour would change with no HIV antibody present: a false positive'
        ] },
        { id: '3c', marks: 2, points: [
          'The baby has antibodies from the mother, across the placenta or in breast milk',
          'The test detects antibodies, not the virus'
        ] }
      ] }
    ]
  };
}());
