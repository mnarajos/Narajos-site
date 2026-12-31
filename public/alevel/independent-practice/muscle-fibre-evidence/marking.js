/* Muscle contraction and fibre types: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Peak force of fibres P and Q at the start and after 60 s; density of mitochondria in P and Q;
  // ATP and phosphocreatine left after 5 s, as a percentage of the amount at the start.
  var SETS = {
    A: { p: [12, 9], q: [20, 8], mito: [1.8, 1.0], atp: 96, pcr: 38 },
    B: { p: [15, 12], q: [25, 9], mito: [2.1, 1.2], atp: 95, pcr: 35 },
    C: { p: [10, 7], q: [16, 4], mito: [1.6, 0.8], atp: 97, pcr: 42 }
  };
  function derive(set) {
    var s = SETS[set], v = {};
    ['p', 'q'].forEach(function (f, i) {
      v[f + '0'] = String(s[f][0]); v[f + '60'] = String(s[f][1]);
      v[f + 'Pct'] = String(Math.round((s[f][0] - s[f][1]) / s[f][0] * 100));
      v[f + 'Mito'] = s.mito[i].toFixed(1);
    });
    v.atp = String(s.atp); v.atpDrop = String(100 - s.atp);
    v.pcr = String(s.pcr); v.pcrDrop = String(100 - s.pcr);
    return v;
  }
  var fibres = { href: '/alevel/#catchup-a6-fibres', label: 'Learn: phosphocreatine and fibre types' };
  var sliding = { href: '/alevel/#catchup-a6-sliding', label: 'Learn: the sliding filament theory' };

  window.NARAJOS_IP = {
    id: 'alevel/muscle-fibre-evidence',
    title: 'Muscle contraction and fibre types',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: fibres,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    questions: [
      { n: 1, model: [
        'P: ⟦{p0} − {p60}|{p0}⟧ × 100% = **{pPct}%**',
        'Q: ⟦{q0} − {q60}|{q0}⟧ × 100% = **{qPct}%**',
        'P has a **smaller percentage decrease in force** and a **higher density of mitochondria**, so P is the slow fibre.',
        'Many mitochondria allow **more aerobic respiration**, which **produces more ATP**. **Less lactate** is produced, so the fibre can **contract for longer**.',
        '**Only one fibre of each type** was tested. The fibres may **differ in other ways**, for example in their number of capillaries.'
      ], parts: [
        { id: '1a', marks: 2, points: ['P: {pPct} (%)', 'Q: {qPct} (%)'] },
        { id: '1b', marks: 2, points: [
          'Smaller percentage decrease in force ({pPct}%, compared with {qPct}%)',
          'Higher density of mitochondria ({pMito}, compared with {qMito})'
        ] },
        { id: '1c', marks: 3, ask: '“Advantage” means how it helps the fibre do its job. Start with what mitochondria do, and finish with how long the fibre can contract.', points: [
          'More aerobic respiration',
          { short: 'Produces more ATP', small: 'Reject: “produces energy”.' },
          'Less lactate, so the fibre can contract for longer'
        ] },
        { id: '1d', marks: 2, points: [
          'Only one fibre of each type was tested',
          'The fibres may differ in other ways, for example in their number of capillaries'
        ] }
      ] },
      { n: 2, model: [
        'Calcium ions **diffuse into the myofibril from the sarcoplasmic reticulum**.',
        'They **cause tropomyosin to move**, which **exposes the binding sites on actin**.',
        '**Hydrolysis of ATP provides energy to move the myosin head**.',
        '**ATP attaches to the myosin head**, so the head **detaches from actin**.',
        'ATP also provides energy for the **active transport of calcium ions into the sarcoplasmic reticulum**.'
      ], parts: [
        { id: '2a', marks: 3, learn: sliding, ask: 'Follow the calcium ions only. Say where they come from, what they move, and what this uncovers.', points: [
          'Diffuse into the myofibril from the sarcoplasmic reticulum',
          'Cause tropomyosin to move',
          { short: 'This exposes the binding sites on actin', small: 'Reject: “active sites”.' }
        ] },
        { id: '2b', marks: 3, learn: sliding, ask: '“Three roles” means three separate jobs. Two ways of describing the same job earn one mark.', points: [
          'Hydrolysis of ATP provides energy to move the myosin head',
          'ATP attaches to the myosin head, so it detaches from actin',
          'Provides energy for the active transport of calcium ions into the sarcoplasmic reticulum'
        ] }
      ] },
      { n: 3, model: [
        '100 − {pcr} = **{pcrDrop}%**',
        'Phosphocreatine **provides phosphate**. The phosphate **combines with ADP to form ATP**.',
        'This is **fast and does not need oxygen**, so it suits intense exercise.',
        '**ATP was also being produced**. The table shows the **ATP that remains**, not the ATP that was used.',
        '**Glycogen is hydrolysed to glucose**. Glucose is used in **anaerobic respiration**, which **produces ATP quickly**.'
      ], parts: [
        { id: '3a', marks: 1, points: [{ short: '{pcrDrop} (%)', small: 'Reject: {pcr}, which is the percentage that remains.' }] },
        { id: '3b', marks: 3, ask: 'Link the two rows of the table. Say what phosphocreatine gives away, what receives it, and why this suits intense exercise.', points: [
          'Phosphocreatine provides phosphate',
          'Phosphate combines with ADP to form ATP',
          'This is fast and does not need oxygen'
        ] },
        { id: '3c', marks: 2, points: [
          'ATP was also being produced',
          'So the table shows the ATP that remains, not the ATP that was used'
        ] },
        { id: '3d', marks: 3, ask: 'Follow the glycogen. Say what it becomes, what process uses this, and how it suits short, intense exercise.', points: [
          'Glycogen is hydrolysed to glucose',
          'Glucose is used in anaerobic respiration (or glycolysis)',
          'Produces ATP quickly'
        ] }
      ] }
    ]
  };
})();
