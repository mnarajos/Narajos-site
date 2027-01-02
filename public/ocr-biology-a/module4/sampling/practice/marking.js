/* Sampling plants with quadrats and transects: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Mean percentage cover and mean force at 0, 2, 4 and 6 m from the path; plants counted in 20 quadrats
  // of 0.25 m² and the area of the field in m²; increase in cover at four sites, with a barrier and open.
  var SETS = {
    A: { cover: [12, 27, 48, 57], force: [90, 71, 45, 31], count: 64, field: 1200, barrier: [17, 12, 8, 11], open: [4, 1, 5, 2] },
    B: { cover: [10, 22, 35, 41], force: [95, 72, 50, 34], count: 45, field: 1600, barrier: [15, 11, 16, 14], open: [3, 5, 2, 6] },
    C: { cover: [15, 34, 48, 63], force: [84, 66, 41, 27], count: 72, field: 1500, barrier: [13, 9, 12, 6], open: [1, 3, 2, 2] }
  };
  function derive(set) {
    var s = SETS[set], v = {};
    var mean = function (a) { return String(a.reduce(function (t, x) { return t + x; }, 0) / a.length); };
    // A space between thousands from 10 000, as in exam papers.
    var spaced = function (x) { x = String(x); return x.length > 4 ? x.slice(0, -3) + '\u00a0' + x.slice(-3) : x; };
    [0, 1, 2, 3].forEach(function (i) {
      v['c' + i] = String(s.cover[i]); v['f' + i] = String(s.force[i]);
      v['w' + i] = String(s.barrier[i]); v['o' + i] = String(s.open[i]);
    });
    v.inc = String(Math.round((s.cover[2] - s.cover[0]) / s.cover[0] * 100));
    v.wrongInc = String(Number(((s.cover[2] - s.cover[0]) / s.cover[2] * 100).toFixed(1)));
    v.count = String(s.count); v.field = String(s.field);
    v.perM = String(s.count / 5);
    v.total = spaced(Math.round(s.count / 5 * s.field)); v.wrongTotal = spaced(Math.round(s.count / 20 * s.field));
    v.meanW = mean(s.barrier); v.meanO = mean(s.open);
    return v;
  }
  var fieldwork = { href: '/ocr-biology-a/module4/sampling/', label: 'Learn: quadrats and transects' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/module4/sampling/practice',
    title: 'Sampling plants with quadrats and transects',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: fieldwork,
    back: { href: '/ocr-biology-a/#module-4', label: 'Return to Topic 7: Inheritance & ecosystems' },
    next: { practice: { href: '/ocr-biology-a/module4/sampling/#ocr-biodiversity-sampling?route=challenge', label: 'Challenge: quadrats and transects' } },
    questions: [
      { n: 1, model: [
        'A transect shows **how the cover of grass changes with distance from the path**.',
        'Place a **tape measure at a right angle to the path**. Place a **quadrat at regular intervals** along the tape and **estimate the percentage cover** of grass in each one.',
        '**Repeat with more transects** and calculate a **mean at each distance**.',
        'It is **difficult to count individual grass plants**.',
        '⟦{c2} − {c0}|{c0}⟧ × 100% = **{inc}%**',
        '**A correlation does not show that compacted soil is the cause**. **Another factor** could be the cause, for example damage to leaves when people walk on them.'
      ], parts: [
        { id: '1a', marks: 1, points: ['To show how the cover of grass changes with distance from the path'] },
        { id: '1b', marks: 4, ask: '“Describe how” needs a method that another student could follow. Say where the quadrats go, what is recorded, and how the mean is found.', points: [
          'Place a tape measure at a right angle to the path',
          'Place a quadrat at regular intervals along the tape',
          'Estimate the percentage cover of grass in each quadrat',
          'Repeat with more transects and calculate a mean at each distance'
        ] },
        { id: '1c', marks: 1, points: ['It is difficult to count individual grass plants'] },
        { id: '1d', marks: 1, points: [{ short: '{inc} (%)', small: 'Reject: {wrongInc}, from dividing by {c2}.' }] },
        { id: '1e', marks: 2, points: [
          'A correlation does not show that compacted soil is the cause',
          'Another factor could be the cause, for example damage to leaves when people walk on them'
        ] }
      ] },
      { n: 2, model: [
        'Use **tape measures to make a grid**. Use a **random number generator to choose coordinates**.',
        '**Count the plants in each quadrat**. Use **at least 10 quadrats** and **calculate a mean**.',
        'Estimate = **mean per m² × area of the field in m²**.',
        'Area sampled = 20 × 0.25 = 5 m². Mean = ⟦{count}|5⟧ = **{perM} plants per m²**. Estimate = {perM} × {field} = **{total} plants**.'
      ], parts: [
        { id: '2a', marks: 5, ask: '“Estimate the number” means your method must end with a number for the whole field. Say how you avoid bias, how many quadrats you use, and what you do with the mean.', points: [
          'Use tape measures to make a grid',
          { short: 'Use a random number generator to choose coordinates', small: 'Reject: throwing the quadrat.' },
          'Count the plants in each quadrat',
          'Use at least 10 quadrats and calculate a mean',
          { short: 'Mean per m² × area of the field in m²', small: 'Reject: “scale up” on its own.' }
        ] },
        { id: '2b', marks: 2, points: [
          { short: '{count} plants in 5 m², so {perM} plants per m²', small: 'Also tick this for a correct answer with no working.' },
          { short: '{total} (plants)', small: 'Reject: {wrongTotal}, from using the mean per quadrat, not per m².' }
        ] }
      ] },
      { n: 3, model: [
        'With a barrier: ⟦{w0} + {w1} + {w2} + {w3}|4⟧ = **{meanW}%**. Open: ⟦{o0} + {o1} + {o2} + {o3}|4⟧ = **{meanO}%**.',
        'The open plots show that the change was **due to the barrier**.',
        '**Less oxygen in the soil**, so **less aerobic respiration in root cells**. This gives **less ATP for active transport**, so **fewer mineral ions are absorbed**, such as nitrate ions.',
        'The barriers could also have **kept out animals that eat grass**.',
        '**Student’s t-test**, because the scientists are **comparing two means**.'
      ], parts: [
        { id: '3a', marks: 2, points: ['Plots with a barrier: {meanW} (%)', 'Open plots: {meanO} (%)'] },
        { id: '3b', marks: 1, points: [{ short: 'To show that the change was due to the barrier', small: 'Ignore: “as a control” on its own.' }] },
        { id: '3c', marks: 3, ask: 'Compacted soil has fewer air spaces. Say what the roots get less of, what process this affects, and why growth needs it.', points: [
          'Less oxygen in the soil, so less aerobic respiration in root cells',
          'Less ATP for active transport',
          'So fewer mineral ions absorbed, such as nitrate ions'
        ] },
        { id: '3d', marks: 1, points: ['Kept out animals that eat grass'] },
        { id: '3e', marks: 2, points: ['Student’s t-test', 'Because they are comparing two means'] }
      ] }
    ]
  };
})();
