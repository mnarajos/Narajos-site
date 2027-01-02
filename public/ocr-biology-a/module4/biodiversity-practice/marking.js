/* Species diversity: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Seedlings of five species from two sites (40 at each), and insect visits without and with a flower margin.
  var SETS = {
    A: { c: [24, 4, 4, 4, 4], d: [20, 10, 10, 0, 0], v0: 12, v1: 21 },
    B: { c: [28, 3, 3, 3, 3], d: [16, 14, 10, 0, 0], v0: 15, v1: 24 },
    C: { c: [30, 3, 3, 2, 2], d: [18, 12, 10, 0, 0], v0: 8, v1: 18 }
  };
  function derive(set) {
    var s = SETS[set], out = { v0: String(s.v0), v1: String(s.v1), pct: String((s.v1 - s.v0) * 100 / s.v0) };
    [['c', s.c], ['d', s.d]].forEach(function (site) {
      var total = 0, sum = 0;
      site[1].forEach(function (n, i) { out[site[0] + (i + 1)] = String(n); total += n; sum += n * n; });
      out[site[0] + 'Total'] = String(total);
      out[site[0] + 'Less'] = String(total);
      out[site[0] + 'Sum'] = String(sum);
      out[site[0] + 'Index'] = (1 - sum / (total * total)).toFixed(2);
    });
    return out;
  }
  var biodiv = { href: '/ocr-biology-a/module4/biodiversity/', label: 'Learn: biodiversity' };
  var main = biodiv;

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/module4/biodiversity-practice',
    title: 'Species diversity',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/ocr-biology-a/#module-4', label: 'Return to Module 4: Biodiversity and disease' },
    next: { practice: { href: '/ocr-biology-a/module4/biodiversity/#ocr-biodiversity-biodiversity?route=challenge', label: 'Challenge: biodiversity' } },
    questions: [
      { n: 1, model: [
        'Make a **grid** over the site and use a **random number generator** to choose coordinates.',
        'Site C has **5** species and site D has **3**.',
        'C: D = 1 − ⟦{cSum}|{cTotal}²⟧ = **{cIndex}**',
        'D: D = 1 − ⟦{dSum}|{dTotal}²⟧ = **{dIndex}**'
      ], parts: [
        { id: '1a', marks: 2, learn: biodiv, points: ['Make a grid over the site', 'Use a random number generator to choose coordinates'] },
        { id: '1b', marks: 1, learn: biodiv, points: ['C = 5 and D = 3'] },
        { id: '1c', marks: 2, learn: biodiv, points: ['1 minus the sum of squared proportions: 1 − ⟦{cSum}|{cTotal}²⟧', '{cIndex}'] },
        { id: '1d', marks: 2, learn: biodiv, points: ['1 minus the sum of squared proportions: 1 − ⟦{dSum}|{dTotal}²⟧', '{dIndex}'] }
      ] },
      { n: 2, model: [
        'Most seedlings at C belong to **species 1**. Seedlings at D are **more evenly spread** between species.',
        'An index takes into account **the number of species** and **the number of individuals in each species**.',
        'Their seeds may have been **dormant**, or **the samples may have missed them**.'
      ], parts: [
        { id: '2a', marks: 2, learn: biodiv, points: ['Most seedlings at C belong to species 1', 'Seedlings at D are more evenly spread between species'] },
        { id: '2b', marks: 2, learn: biodiv, points: ['It takes into account the number of species', 'And the number of individuals in each species'] },
        { id: '2c', marks: 2, points: ['Their seeds may be dormant', 'The samples may have missed them'] }
      ] },
      { n: 3, model: [
        '⟦{v1} − {v0}|{v0}⟧ × 100% = **{pct}%**',
        'The flowers provide **food** for insects. More insects visit, so **more pollen is transferred**. So more flowers are **fertilised** and form seeds.',
        '**Hedgerows and woodland are removed** and **herbicides** kill weeds. There are **fewer plant species**, so **fewer habitats and food sources** for other species.'
      ], parts: [
        { id: '3a', marks: 2, points: ['({v1} − {v0}) divided by {v0}, times 100', '{pct}%'] },
        { id: '3b', marks: 3, learn: biodiv, ask: 'Start with what the flowers give insects, then what insects do, then what that does for the crop.', points: [
          'The flowers provide food for insects',
          'More insects visit, so more pollen is transferred',
          'So more flowers are fertilised and form seeds'
        ] },
        { id: '3c', marks: 3, learn: biodiv, points: [
          'Hedgerows and woodland are removed, and herbicides kill weeds',
          'So there are fewer plant species',
          'So there are fewer habitats and food sources for other species'
        ] }
      ] }
    ]
  };
})();
