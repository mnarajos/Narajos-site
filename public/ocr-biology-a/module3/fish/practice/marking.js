/* Oxygen supply and exchange: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Percentage saturation of samples C and D at 10, 5 and 3 kPa; pO2 of water and blood along a lamella.
  var CAPACITY = 200, FLOW = 5;
  var SETS = {
    A: { c: [95, 68, 42], d: [98, 80, 57], w: [11, 8, 5], b: [8, 5, 2] },
    B: { c: [96, 70, 44], d: [98, 82, 60], w: [12, 9, 6], b: [8, 5, 2] },
    C: { c: [94, 66, 38], d: [97, 78, 55], w: [10, 7, 4], b: [8, 5, 2] }
  };
  function derive(set) {
    var s = SETS[set], c = s.c, d = s.d, v = {};
    var cVol = (c[0] - c[2]) * CAPACITY / 100, dVol = (d[0] - d[2]) * CAPACITY / 100, perMin = cVol * FLOW;
    [10, 5, 3].forEach(function (p, i) { v['c' + p] = String(c[i]); v['d' + p] = String(d[i]); });
    v.cFall = String(c[0] - c[2]); v.dFall = String(d[0] - d[2]);
    v.cFallLow = String(c[1] - c[2]); v.dFallLow = String(d[1] - d[2]);
    v.cVol = String(cVol); v.dVol = String(dVol); v.wrongVol = String(c[0] * CAPACITY / 100);
    v.perMin = String(perMin); v.flow = (perMin / dVol).toFixed(1); v.flow3 = (perMin / dVol).toFixed(2);
    [1, 2, 3].forEach(function (p, i) { v['w' + p] = String(s.w[i]); v['b' + p] = String(s.b[i]); });
    v.gap = String(s.w[0] - s.b[0]);
    return v;
  }
  var haemo = { href: '/ocr-biology-a/#module-3', label: 'Learn: haemoglobin' };
  var bohr = { href: '/ocr-biology-a/#module-3', label: 'Learn: the Bohr effect' };
  var fish = { href: '/ocr-biology-a/module3/fish/', label: 'Learn: fish gas exchange' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/haemoglobin-fish-practice',
    title: 'Oxygen supply and exchange',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: haemo,
    back: { href: '/ocr-biology-a/#module-3', label: 'Return to Module 3: Exchange and transport' },
    next: { practice: { href: '/ocr-biology-a/module3/fish/', label: 'Return to fish gas exchange' } },
    questions: [
      { n: 1, model: [
        'At 3 kPa, D is **{d3}% saturated** and C is **{c3}% saturated**, so D has the higher affinity for oxygen.',
        'Fall in saturation of C = {c10} − {c3} = {cFall}%',
        'Volume released by C = ⟦{cFall}|100⟧ × 200 = **{cVol} cm³**',
        'D has a **higher affinity for oxygen**, so it **unloads oxygen less readily** at 3 kPa. Its saturation falls by only {dFall}%, compared with {cFall}% for C.',
        'At 5 kPa, D **does load more** oxygen ({d5}%, compared with {c5}%). But D also **keeps more** at 3 kPa ({d3}%, compared with {c3}%).',
        'So the conclusion is **not correct**. Saturation falls by {cFallLow}% for C and {dFallLow}% for D, so C still releases more oxygen.'
      ], parts: [
        { id: '1a', marks: 1, points: ['At 3 kPa, D is {d3}% saturated and C is {c3}% saturated'] },
        { id: '1b', marks: 2, points: [
          { short: '{c10} − {c3} = {cFall} (%)', small: 'Also tick this for a correct answer with no working.' },
          { short: '{cVol} (cm³)', small: 'Reject: {wrongVol}, from not subtracting {c3}.' }
        ] },
        { id: '1c', marks: 2, points: [
          'D has a higher affinity for oxygen, so it unloads oxygen less readily (at 3 kPa)',
          'D has a smaller fall in saturation: {dFall}%, compared with {cFall}% for C'
        ] },
        { id: '1d', marks: 3, ask: 'The student only looked at loading. The oxygen released is the difference between the lungs and the tissue, so use both values.', points: [
          'D does load more oxygen at 5 kPa: {d5}%, compared with {c5}%',
          'D also keeps more oxygen at 3 kPa: {d3}%, compared with {c3}%',
          'Conclusion is not correct: saturation falls by {cFallLow}% for C and {dFallLow}% for D, so C still releases more'
        ] }
      ] },
      { n: 2, model: [
        'Oxygen released per minute = {cVol} × 5.0 = **{perMin} cm³ min⁻¹**',
        'Blood flow for D = ⟦{perMin}|{dVol}⟧ = {flow3}',
        '= **{flow} dm³ min⁻¹** to 2 significant figures'
      ], parts: [
        { id: '2a', marks: 1, points: [{ short: '{perMin} (cm³ min⁻¹)', small: 'Accept: your own Q1b answer multiplied by 5.0.' }] },
        { id: '2b', marks: 2, points: [
          { short: '{perMin} divided by {dVol}', small: 'Accept: your own Q2a answer divided by {dVol}. Also tick this for a correct answer with no working.' },
          { short: '{flow} (dm³ min⁻¹)', small: 'Reject: {flow3}, which is not to 2 significant figures.' }
        ] }
      ] },
      { n: 3, model: [
        'Carbon dioxide **decreases the pH** of the blood.',
        'This **decreases the affinity** of haemoglobin for oxygen, so **more oxygen is unloaded** to the muscle.',
        'The oxyhaemoglobin dissociation curve **shifts to the right**.'
      ], parts: [
        { id: '3a', marks: 2, learn: bohr, points: [
          { short: 'Decreases the pH of the blood (or increases acidity)', small: 'Reject: “active site”, because haemoglobin is not an enzyme.' },
          'Decreases the affinity of haemoglobin for oxygen, so more oxygen is unloaded'
        ] },
        { id: '3b', marks: 1, learn: bohr, points: ['Shifts to the __right__'] }
      ] },
      { n: 4, model: [
        '{w1} − {b1} = {gap} kPa, {w2} − {b2} = {gap} kPa and {w3} − {b3} = {gap} kPa, so the difference is **{gap} kPa at each position**.',
        'Oxygen moves by **diffusion**.',
        'It moves **down a partial pressure gradient**, from {w2} kPa in the water to {b2} kPa in the blood.',
        '**Water potential** shows which way **water** moves by osmosis. It does not show which way oxygen moves.',
        'Oxygen diffuses because the **pO₂ is higher in the water** than in the blood.'
      ], parts: [
        { id: '4a', marks: 1, learn: fish, points: ['{gap} (kPa) at each position'] },
        { id: '4b', marks: 2, learn: fish, points: [
          { short: 'By diffusion', small: 'Reject: osmosis and facilitated diffusion.' },
          { short: 'From higher pO₂ ({w2} kPa) to lower pO₂ ({b2} kPa) or __down__ a partial pressure (or concentration) gradient', small: 'Reject: “along” a gradient.' }
        ] },
        { id: '4c', marks: 2, learn: fish, points: [
          'Water potential is about the movement of water or osmosis is the movement of water, __not__ oxygen',
          'Oxygen moves because of the difference in pO₂ (or in oxygen concentration)'
        ] }
      ] },
      { n: 5, model: [
        'Water and blood **flow in opposite directions**.',
        'So the water **always has a higher pO₂ than the blood beside it**: {gap} kPa higher at each position.',
        'A **partial pressure gradient is maintained along the whole length** of the lamella.',
        'The conclusion is **not correct**. Where the water and blood first meet, the **pO₂ is higher in the water**, so oxygen diffuses into the blood.',
        'Part of the way along, the **pO₂ of the water and the blood become equal**.',
        'There is **no gradient along the rest of the lamella**, so **less oxygen** is taken up, not none.'
      ], parts: [
        { id: '5a', marks: 3, ask: '“Along the whole lamella” is the key phrase. Explain why there is still a gradient at the far end.', learn: fish, points: [
          'Water and blood flow in opposite directions',
          { short: 'Water always has a higher pO₂ (or oxygen concentration) than the blood beside it', small: 'Accept: {gap} kPa higher at each position.' },
          'Partial pressure (or diffusion or concentration) gradient maintained along the whole length (of the lamella)'
        ] },
        { id: '5b', marks: 3, ask: 'The words to test are “no oxygen”. Say what happens where the water and blood first meet, then further along.', learn: fish, points: [
          'Oxygen still diffuses in where the water and blood first meet or there is a gradient at the start',
          'pO₂ of water and blood become equal (or equilibrium is reached) part of the way along',
          'No gradient (or no diffusion) along the rest of the lamella, so less oxygen is taken up, __not__ none'
        ] }
      ] }
    ]
  };
})();
