/* Heart dissection: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All pressures and measurements are invented for practice. */
(function () {
  'use strict';
  // Pressure in the left atrium, left ventricle and aorta at times 1 to 3 (kPa); wall thickness at three positions (mm).
  var SETS = {
    A: { t: [['0.9', '0.6', '10.6'], ['0.7', '8.0', '10.4'], ['0.8', '15.2', '14.7']], l: [9, 8, 10], r: [4, 5, 3] },
    B: { t: [['1.0', '0.7', '10.8'], ['0.8', '7.5', '10.6'], ['0.9', '15.6', '15.1']], l: [12, 11, 13], r: [5, 4, 6] },
    C: { t: [['0.8', '0.5', '10.4'], ['0.6', '8.4', '10.2'], ['0.7', '14.9', '14.5']], l: [14, 13, 15], r: [5, 6, 4] }
  };
  function mean(a) { return (a[0] + a[1] + a[2]) / 3; }
  function derive(set) {
    var s = SETS[set], v = {}, l = mean(s.l), r = mean(s.r);
    s.t.forEach(function (row, i) { v['at' + (i + 1)] = row[0]; v['ve' + (i + 1)] = row[1]; v['ao' + (i + 1)] = row[2]; });
    [0, 1, 2].forEach(function (i) { v['l' + (i + 1)] = String(s.l[i]); v['r' + (i + 1)] = String(s.r[i]); });
    v.lMean = String(l); v.rMean = String(r); v.ratio = String(l / r); v.wrongRatio = (r / l).toFixed(2);
    return v;
  }
  var dissect = { href: '/ocr-biology-a/module3/dissect/', label: 'Learn: dissection' };
  var heart = { href: '/ocr-biology-a/module3/heart/', label: 'Learn: the heart and the cardiac cycle' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/heart-dissection-practice',
    title: 'Heart dissection',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: dissect,
    back: { href: '/ocr-biology-a/module3/heart/', label: 'Return to the heart lesson' },
    next: { practice: { href: '/ocr-biology-a/module3/heart/', label: 'Return to the heart lesson' } },
    questions: [
      { n: 1, model: [
        'Use **single, continuous lines**, with **no shading**.',
        'Draw **only the outline of the tissues**, not the cells.',
        'Draw **all parts to the same scale**, and add **labels** and a **scale**.',
        'The photograph has **no scale**, so the actual size of the heart is not known.',
        '**Cut away from yourself**, and **disinfect the instruments and surfaces** afterwards.'
      ], parts: [
        { id: '1a', marks: 4, ask: 'The question asks for the rules, not for a drawing. Think about the lines, the size and what to add at the end.', any: 'any four', points: [
          'Use single, continuous lines (no sketching or overlapping lines)',
          'No shading',
          { short: 'Draw only the outline of the tissues', small: 'Accept: “do not draw cells”.' },
          'Draw all parts to the same scale (or relative size)',
          'Add labels (or a title)',
          'Add a scale (or magnification)'
        ] },
        { id: '1b', marks: 1, points: ['The photograph has no scale (or the actual size of the heart is not known)'] },
        { id: '1c', marks: 2, any: 'any two', points: [
          { short: 'Cut away from yourself', small: 'Ignore “take care”.' },
          'Carry the scalpel pointing down',
          'Disinfect the instruments and surfaces',
          'Wash your hands (or wear gloves)',
          'Put the heart in a bag or bin for safe disposal'
        ] }
      ] },
      { n: 2, model: [
        'The thick muscular wall **contracts with more force**.',
        'This **produces a higher pressure**.',
        'So blood is pumped **all around the body**.'
      ], parts: [
        { id: '2', marks: 3, ask: '“Importance” means what the thick wall allows the heart to do. Start with the muscle contracting, and finish with where the blood goes.', learn: heart, points: [
          'Contracts with more force',
          'Produces a higher pressure',
          { short: 'So blood is pumped all around the body', small: 'Reject: “to the lungs”.' }
        ] }
      ] },
      { n: 3, model: [
        'At time 1, pressure in the **atrium ({at1} kPa) is higher than in the ventricle ({ve1} kPa)**, so the atrioventricular valve is open.',
        'At time 2, pressure in the **ventricle ({ve2} kPa) is higher than in the atrium ({at2} kPa)**, so the atrioventricular valve is closed.',
        'Pressure in the **aorta ({ao2} kPa) is higher than in the ventricle ({ve2} kPa)**, so the semi-lunar valve is closed.',
        'The **ventricle contracts**, so its volume decreases and its pressure increases.',
        'The semi-lunar valve opens when pressure in the **ventricle becomes higher than in the aorta**.'
      ], parts: [
        { id: '3a', marks: 1, learn: heart, points: ['Pressure in the atrium ({at1} kPa) is higher than in the ventricle ({ve1} kPa)'] },
        { id: '3b', marks: 2, learn: heart, points: [
          { short: 'Pressure in the ventricle is higher than in the atrium, so the atrioventricular valve is closed', small: 'Reject: “tricuspid”, because this is the left side.' },
          'Pressure in the aorta is higher than in the ventricle, so the semi-lunar valve is closed'
        ] },
        { id: '3c', marks: 2, learn: heart, points: [
          'The ventricle contracts, so its volume decreases and its pressure increases',
          'Pressure in the ventricle becomes higher than in the aorta'
        ] }
      ] },
      { n: 4, model: [
        'The tendons **stop the valve turning inside out**.',
        'So blood **does not flow back into the atrium**.',
        '**Cardiac muscle contracts**, not the valves.',
        'Valves open and close because of **differences in pressure**.'
      ], parts: [
        { id: '4a', marks: 2, learn: heart, points: [
          'Stop the valve turning inside out',
          'So blood does not flow back into the atrium'
        ] },
        { id: '4b', marks: 2, learn: heart, points: [
          'Cardiac muscle contracts, __not__ the valves',
          'Valves open and close because of differences in pressure'
        ] }
      ] },
      { n: 5, model: [
        'Mean for the left ventricle = ⟦{l1} + {l2} + {l3}|3⟧ = {lMean} mm',
        'Mean for the right ventricle = ⟦{r1} + {r2} + {r3}|3⟧ = {rMean} mm',
        'Ratio = ⟦{lMean}|{rMean}⟧ to 1 = **{ratio}:1**',
        'The student measured **only one heart**. **Other mammals**, or pigs of different ages or sizes, may have a different ratio.',
        'Measure **several hearts** from pigs of the **same age**, at the **same positions** on each heart.',
        'Then calculate a **mean and standard deviation**.'
      ], parts: [
        { id: '5a', marks: 2, points: [
          { short: 'Means of {lMean} and {rMean} (mm)', small: 'Also tick this for a correct answer with no working.' },
          { short: '{ratio}:1', small: 'Reject: {wrongRatio}:1, from dividing the wrong way round.' }
        ] },
        { id: '5b', marks: 2, points: [
          'Only one heart was measured',
          'Other mammals (or pigs of different ages or sizes) may have a different ratio'
        ] },
        { id: '5c', marks: 3, ask: 'Each improvement must be about the hearts. Say how many to measure, what to keep the same, and what to do with the results.', any: 'any three', points: [
          'Measure several hearts',
          'Use pigs of the same age (or mass)',
          'Measure at the same positions on each heart',
          'Calculate a mean and standard deviation (or do a statistical test)'
        ] }
      ] }
    ]
  };
})();
