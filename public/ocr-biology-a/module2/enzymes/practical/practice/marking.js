/* Enzyme rates and inhibitors: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Times to the same endpoint at three starch concentrations, and one point on a tangent at time zero.
  var SETS = {
    A: { t1: 60, t2: 40, t3: 30, tx: 40, ty: 24 },
    B: { t1: 80, t2: 50, t3: 20, tx: 50, ty: 35 },
    C: { t1: 125, t2: 45, t3: 25, tx: 20, ty: 18 }
  };
  function derive(set) {
    var s = SETS[set];
    function rec(t) { return (1 / t).toPrecision(3); }
    return { t1: String(s.t1), t2: String(s.t2), t3: String(s.t3), r1: rec(s.t1), r2: rec(s.t2), r3: rec(s.t3),
      tx: String(s.tx), ty: String(s.ty), rate: (s.ty / s.tx).toFixed(2) };
  }
  var enzymes = { href: '/ocr-biology-a/module2/enzymes/', label: 'Learn: how enzymes work' };
  var factors = { href: '/ocr-biology-a/module2/enzyme-factors/', label: 'Learn: enzyme activity · In development' };
  var inhibitors = { href: '/ocr-biology-a/module2/enzyme-inhibitors/', label: 'Learn: enzyme inhibitors · In development' };
  var main = factors;

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/enzyme-rate-evidence',
    title: 'Enzyme rates and inhibitors',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/ocr-biology-a/module2/enzymes/', label: 'Return to the enzymes lesson' },
    questions: [
      { n: 1, model: [
        '⟦1|{t1}⟧ = **{r1} s⁻¹**, ⟦1|{t2}⟧ = **{r2} s⁻¹** and ⟦1|{t3}⟧ = **{r3} s⁻¹**',
        'The same colour gives a **consistent endpoint**: approximately the same concentration of starch remains. Different starting concentrations mean the amounts hydrolysed can differ.',
        'A buffer keeps the **pH constant**. A change in pH changes the **shape of the active site**, which changes the rate.'
      ], parts: [
        { id: '1a', marks: 2, learn: factors, points: ['{r1}, {r2} and {r3}', 'Unit: s⁻¹'] },
        { id: '1b', marks: 1, points: ['It gives a consistent endpoint: approximately the same concentration of starch remains'] },
        { id: '1c', marks: 2, learn: factors, points: [
          'To keep the pH constant',
          'A change in pH changes the shape of the active site, which changes the rate'
        ] }
      ] },
      { n: 2, model: [
        '⟦{ty}|{tx}⟧ = **{rate} cm³ s⁻¹**',
        'The substrate is used up, so its **concentration falls**. There are **fewer successful collisions** between substrate and active sites, so **fewer enzyme–substrate complexes** form each second.',
        'At the start, the **substrate has not yet been used up**.'
      ], parts: [
        { id: '2a', marks: 2, learn: factors, points: ['{ty} divided by {tx} = {rate}', 'Unit: cm³ s⁻¹'] },
        { id: '2b', marks: 3, learn: factors, ask: 'Say what happens to the substrate, then to collisions, then to enzyme–substrate complexes.', points: [
          'The substrate is used up, so its concentration falls',
          'There are fewer successful collisions between substrate and active sites',
          'So fewer enzyme–substrate complexes form each second'
        ] },
        { id: '2c', marks: 1, points: ['At the start, the substrate has not yet been used up'] }
      ] },
      { n: 3, model: [
        'One possible explanation is that the **substrate concentration is limiting**, so some active sites are **not occupied**.',
        'P is a **competitive inhibitor** with a **similar shape to the substrate**. It binds to the **active site**. At high substrate concentration, substrate is much more likely to bind than P.',
        'R is a **non-competitive inhibitor** that binds **away from the active site**. The **tertiary structure** changes, so the active site changes shape. The substrate is no longer complementary, so fewer enzyme–substrate complexes form.'
      ], parts: [
        { id: '3a', marks: 2, learn: inhibitors, points: ['The substrate concentration is limiting', 'So some active sites are not occupied'] },
        { id: '3b', marks: 3, learn: inhibitors, ask: 'The result is consistent with a type of inhibition. Suggest it, say where binding would occur in that model, then use the result.', points: [
          'P is a competitive inhibitor with a similar shape to the substrate',
          'It binds to the active site',
          'At high substrate concentration, substrate is much more likely to bind than P'
        ] },
        { id: '3c', marks: 3, learn: inhibitors, points: [
          'R is a non-competitive inhibitor that binds away from the active site',
          'The tertiary structure changes, so the shape of the active site changes',
          'The substrate is no longer complementary, so fewer enzyme–substrate complexes form'
        ] }
      ] }
    ]
  };
})();
