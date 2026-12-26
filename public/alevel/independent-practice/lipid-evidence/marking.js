/* Lipid digestion and absorption: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Initial rate with large and small droplets; label inside the cells and released with substance Z (control = 100).
  var SETS = {
    A: { rate: [6, 15], z: [160, 25] },
    B: { rate: [8, 18], z: [150, 30] },
    C: { rate: [5, 14], z: [170, 35] }
  };
  function derive(set) {
    var s = SETS[set], r = s.rate;
    return {
      large: String(r[0]), small: String(r[1]), diff: String(r[1] - r[0]),
      inc: String(Math.round((r[1] - r[0]) / r[0] * 100)), wrongInc: String(Math.round(r[1] / r[0] * 100)),
      zIn: String(s.z[0]), zOut: String(s.z[1]), dec: String(100 - s.z[1])
    };
  }
  var digestion = { href: '/alevel/#catchup-a3-digestion', label: 'Learn: digestion' };
  var absorption = { href: '/alevel/#catchup-a3-absorption', label: 'Learn: absorption' };

  window.NARAJOS_IP = {
    id: 'alevel/lipid-evidence',
    title: 'Lipid digestion and absorption',
    time: 'about 40 to 50 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: digestion,
    back: { href: '/alevel/#topic-a3', label: 'Return to Topic 3: Exchange and transport' },
    next: { practice: { href: '/alevel/#challenge-a3-absorption', label: 'Challenge: lipid evidence' } },
    questions: [
      { n: 1, model: [
        'Emulsification forms **small droplets**, which **increase the surface area** of the lipid.',
        'So there is **faster hydrolysis by lipase**.',
        'Lipase hydrolyses a triglyceride to a **monoglyceride and fatty acids**.',
        'Bile salts only **emulsify** lipids: they split large droplets into smaller droplets.',
        'Bile salts **do not hydrolyse ester bonds**. The enzyme lipase does this.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          { short: 'Small droplets increase the surface area', small: 'Ignore “volume ratio”.' },
          { short: 'Faster hydrolysis by lipase', small: 'Ignore “faster digestion” and “faster breakdown”.' }
        ] },
        { id: '1b', marks: 1, points: ['Monoglyceride AND fatty acids'] },
        { id: '1c', marks: 2, points: [
          'Bile salts emulsify lipids (or split large droplets into smaller droplets)',
          'Bile salts do not hydrolyse ester bonds (or lipase hydrolyses the ester bonds)'
        ] }
      ] },
      { n: 2, model: [
        '⟦{small} − {large}|{large}⟧ × 100% = {inc}%',
        'A higher concentration of lipase would form **more enzyme–substrate complexes** and increase the rate.',
        'With the same concentration in both, any difference in rate is **due to the size of the droplets**.',
        'Hydrolysis of triglycerides produces **fatty acids**, which **decrease the pH**.',
        'The buffer keeps the pH constant. A change in pH would **change the rate**, because it affects the shape of the active site of lipase.'
      ], parts: [
        { id: '2a', marks: 2, points: [
          { short: '{small} − {large} = {diff}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{inc} (%)', small: 'Reject: {wrongInc}, from not subtracting first.' }
        ] },
        { id: '2b', marks: 2, points: [
          'Concentration of lipase affects the rate (or the number of enzyme–substrate complexes)',
          'So any difference in rate is due to the size of the droplets'
        ] },
        { id: '2c', marks: 2, points: [
          'To keep the pH constant, even though fatty acids are produced',
          'A change in pH would change the shape of the active site, and so the rate'
        ] }
      ] },
      { n: 3, model: [
        'Micelles **carry fatty acids and monoglycerides to the cell-surface membrane** of the epithelial cells.',
        'The **fatty acids and monoglycerides diffuse into the cell**. The micelles do not.',
        'Inside the cell, **triglycerides are re-formed** in the endoplasmic reticulum.',
        'In the Golgi apparatus, triglycerides **combine with proteins to form chylomicrons**.',
        'Chylomicrons leave the cell by **exocytosis** and enter a **lacteal**.'
      ], parts: [
        { id: '3a', marks: 2, learn: absorption, points: [
          { short: 'Carry fatty acids and monoglycerides to the cell(-surface membrane) or make them more soluble', small: 'Accept: “to the epithelium”. Ignore “carry lipids”.' },
          { short: 'Fatty acids and monoglycerides diffuse into the cell', small: 'Ignore “micelles diffuse into the cell”.' }
        ] },
        { id: '3b', marks: 3, ask: 'Follow the molecules in order: what they become, what they are packaged into, how they leave, and where they go.', any: 'any three', learn: absorption, points: [
          'Triglycerides are re-formed (in the endoplasmic reticulum)',
          'Triglycerides combine with proteins to form chylomicrons (in the Golgi apparatus)',
          'Chylomicrons leave the cell by exocytosis',
          'Chylomicrons enter a lacteal (or the lymph)'
        ] }
      ] },
      { n: 4, model: [
        '⟦100 − {zOut}|100⟧ × 100% = {dec}%',
        'With Z, there is **more label in triglycerides inside the cells** ({zIn}, compared with 100). So fatty acids and monoglycerides still enter the cells.',
        '**Less label is released in chylomicrons** ({zOut}, compared with 100).',
        'So Z may affect the **formation of chylomicrons** or **exocytosis**.',
        'The tissue was given **fatty acids and monoglycerides, not triglycerides**, so **no hydrolysis by lipase was needed**.'
      ], parts: [
        { id: '4a', marks: 1, learn: absorption, points: [{ short: '{dec} (%)', small: 'Reject: {zOut}, which is the percentage still released.' }] },
        { id: '4b', marks: 3, ask: 'The conclusion is given, so you do not need to argue against it. Use one result for what still enters, and one for what does not leave.', learn: absorption, points: [
          'With Z, more label in triglycerides inside the cells, so fatty acids and monoglycerides still enter',
          'With Z, less label is released in chylomicrons',
          'So Z may affect the formation of chylomicrons (or exocytosis)'
        ] },
        { id: '4c', marks: 2, points: [
          'The tissue was given fatty acids and monoglycerides, __not__ triglycerides',
          'So no hydrolysis by lipase was needed'
        ] }
      ] },
      { n: 5, model: [
        'All six readings are from the **same piece of tissue**, so they are not six repeats.',
        'The two pieces of tissue came from **different donors** and were tested on **different days**.',
        'So the **donor or the day could have caused the difference**, not Z.',
        'Use tissue from **several donors**.',
        'Test tissue from **each donor with and without Z**.',
        'Test both on the **same day, under the same conditions**.'
      ], parts: [
        { id: '5a', marks: 1, learn: absorption, points: ['All six readings are from the same piece of tissue (or the same donor)'] },
        { id: '5b', marks: 2, learn: absorption, points: [
          'The donor (or the day) was also different',
          'So the donor (or the day) could have caused the difference'
        ] },
        { id: '5c', marks: 3, ask: 'Each improvement must fit this investigation. Say what to repeat, what to keep the same, and what to do with the results.', any: 'any three', learn: absorption, points: [
          'Use tissue from several donors',
          'Test tissue from each donor with and without Z',
          'Test on the same day, under the same conditions',
          'Calculate a mean and standard deviation (or do a statistical test)'
        ] }
      ] }
    ]
  };
})();
