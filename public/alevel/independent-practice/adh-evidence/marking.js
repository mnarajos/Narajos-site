/* ADH and water balance: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Water potential of the surrounding solution (kPa), channel proteins and rate of water movement for ducts A, B and C;
  // channel proteins in kidney Z after ADH. The fluid inside each duct is at −100 kPa.
  var SETS = {
    A: { out: [-700, -700, -400], ch: [4, 12, 12], rate: [0.4, 1.2, 0.6], z: 5 },
    B: { out: [-900, -900, -420], ch: [5, 15, 15], rate: [0.5, 1.5, 0.6], z: 6 },
    C: { out: [-1100, -1100, -850], ch: [4, 16, 16], rate: [0.4, 1.6, 1.2], z: 5 }
  };
  function minus(n) { return '−' + Math.abs(n); }
  function derive(set) {
    var s = SETS[set], r = s.rate, v = {};
    ['A', 'B', 'C'].forEach(function (k, i) {
      v['out' + k] = minus(s.out[i]); v['ch' + k] = String(s.ch[i]); v['rate' + k] = r[i].toFixed(1);
      v['gap' + k] = String(-100 - s.out[i]);
    });
    v.wrongGap = String(100 - s.out[1]);
    v.drop = (r[1] - r[2]).toFixed(1);
    v.pct = String(Math.round((r[1] - r[2]) / r[1] * 100)); v.wrongPct = String(Math.round((r[1] - r[2]) / r[2] * 100));
    v.chZ = String(s.z);
    return v;
  }
  var adh = { href: '/alevel/#catchup-a6-adh', label: 'Learn: ADH and water potential' };

  window.NARAJOS_IP = {
    id: 'alevel/adh-evidence',
    title: 'ADH and water balance',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: adh,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    next: { practice: { href: '/alevel/#challenge-a6-adh', label: 'Challenge: ADH' } },
    questions: [
      { n: 1, model: [
        'Receptors in the **hypothalamus detect** the more negative water potential of the blood.',
        'So the **posterior pituitary releases more ADH**.',
        'ADH causes **channel proteins (aquaporins) to be added to the cell-surface membrane** of collecting duct cells.',
        'This **increases permeability to water**, so **more water is reabsorbed by osmosis**.',
        'The water potential of the blood **returns towards normal**, so this is negative feedback.',
        'The receptor has a **specific tertiary structure** that is **complementary to ADH**.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          'Receptors in the hypothalamus detect the more negative water potential',
          { short: 'Posterior pituitary releases more ADH', small: 'Reject: “anterior pituitary”.' }
        ] },
        { id: '1b', marks: 3, ask: '“Explain how” needs each step in order, from ADH reaching the cell to water entering the blood. Each step causes the next one.', points: [
          'Channel proteins (aquaporins) are added to the cell-surface membrane',
          'Increases permeability to water',
          'More water is reabsorbed by __osmosis__'
        ] },
        { id: '1c', marks: 1, points: ['The water potential of the blood returns towards normal'] },
        { id: '1d', marks: 2, points: [
          'The receptor has a specific tertiary structure',
          { short: 'ADH and the receptor are complementary', small: 'Reject: “active site”, “substrate” and “antigen”.' }
        ] }
      ] },
      { n: 2, model: [
        '−100 − ({outB}) = **{gapB} kPa**',
        'B has **more channel proteins** than A, so its membranes are more permeable. **More water moves out by osmosis** per minute.',
        'C has a **smaller water potential gradient** than B ({gapC} kPa, compared with {gapB} kPa), so **osmosis is slower**.',
        'Percentage decrease = ⟦{rateB} − {rateC}|{rateB}⟧ × 100% = **{pct}%**'
      ], parts: [
        { id: '2a', marks: 1, points: [{ short: '{gapB} (kPa)', small: 'Reject: {wrongGap}, from adding the values.' }] },
        { id: '2b', marks: 2, points: [
          'B has more channel proteins, so its membranes are more permeable to water',
          'More water moves out by osmosis per minute'
        ] },
        { id: '2c', marks: 2, points: [
          'C has a smaller water potential gradient ({gapC} kPa, compared with {gapB} kPa)',
          'So osmosis is slower'
        ] },
        { id: '2d', marks: 2, points: [
          { short: '{rateB} − {rateC} = {drop}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{pct} (%)', small: 'Reject: {wrongPct}, from dividing by the smaller rate.' }
        ] }
      ] },
      { n: 3, model: [
        'Less water is reabsorbed, so these people may **urinate often**, produce **dilute urine** and feel **thirsty**.',
        'They **already produce ADH**.',
        'Their **receptors do not respond to ADH**, so more ADH would have no effect.'
      ], parts: [
        { id: '3a', marks: 2, any: 'any two', points: [
          'Thirst (or dehydration)',
          'Frequent urination (or a larger volume of urine)',
          'Dilute (or pale) urine'
        ] },
        { id: '3b', marks: 2, points: [
          'They already produce ADH',
          'Their receptors do not respond to ADH (or ADH does not bind)'
        ] }
      ] },
      { n: 4, model: [
        'There is a **smaller water potential gradient** between the collecting duct and the medulla in kidney Z.',
        'So **less water is reabsorbed by osmosis**, and the **volume of urine is larger**.',
        'Channel proteins **increased in Z, from {chA} to {chZ}**, so there was a small response to ADH.',
        'This was **much smaller than in the healthy kidney**, from {chA} to {chB}.',
        '**Only one kidney of each type** was measured, so the difference may be due to chance.'
      ], parts: [
        { id: '4a', marks: 3, ask: 'Start with the data in the table. Then say what happens to the gradient, then to osmosis, then to the urine.', points: [
          'Smaller water potential gradient between the collecting duct and the medulla',
          'Less water is reabsorbed by __osmosis__',
          'Larger volume of urine'
        ] },
        { id: '4b', marks: 3, ask: '“Evaluate” means judge the conclusion. Say what in the data goes against it, what fits it, and what limits the evidence.', points: [
          'Channel proteins increased in Z, from {chA} to {chZ}, so there was a small response',
          'This increase was much smaller than in the healthy kidney, from {chA} to {chB}',
          'Only one kidney of each type was measured'
        ] }
      ] }
    ]
  };
})();
