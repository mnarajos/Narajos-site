/* IAA and plant growth: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Mean change in length (mm) at 0, 0.02, 0.04, 0.06 and 0.08 µmol dm⁻³ IAA; mean angle of bend with 0, 2, 4 and 6 tips.
  var SETS = {
    A: { root: [2.0, 1.6, 1.2, 0.9, 0.6], shoot: [3.0, 3.5, 4.0, 3.6, 2.7], bend: [0, 6, 12, 18] },
    B: { root: [2.5, 1.8, 1.0, 0.8, 0.5], shoot: [3.2, 3.8, 4.4, 3.7, 2.8], bend: [0, 5, 10, 15] },
    C: { root: [2.4, 2.1, 1.8, 1.3, 0.9], shoot: [2.8, 3.3, 3.9, 3.1, 2.4], bend: [0, 4, 8, 12] }
  };
  function derive(set) {
    var s = SETS[set], v = {}, drop = s.root[0] - s.root[2];
    s.root.forEach(function (x, i) { v['root' + i] = x.toFixed(1); });
    s.shoot.forEach(function (x, i) { v['shoot' + i] = x.toFixed(1); });
    s.bend.forEach(function (x, i) { v['bend' + i] = String(x); });
    v.drop = drop.toFixed(1);
    v.pct = String(Math.round(drop / s.root[0] * 100)); v.wrongPct = String(Math.round(s.root[2] / s.root[0] * 100));
    return v;
  }
  var tropisms = { href: '/alevel/#catchup-a6-tropisms', label: 'Learn: tropisms and IAA' };

  window.NARAJOS_IP = {
    id: 'alevel/auxin-evidence',
    title: 'IAA and plant growth',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: tropisms,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    next: { practice: { href: '/alevel/#auxin-evidence?route=challenge', label: 'Challenge: IAA and growth' } },
    questions: [
      { n: 1, model: [
        '**Tips produce IAA**, so they would **affect the concentration of IAA** in the pieces.',
        'Percentage decrease = ⟦{root0} − {root2}|{root0}⟧ × 100% = **{pct}%**',
        'Up to 0.04 µmol dm⁻³, IAA **increases** the elongation of shoots, from {shoot0} to {shoot2} mm. Above this, elongation **decreases**.',
        'At 0.08 µmol dm⁻³, elongation ({shoot4} mm) is **lower than with no IAA**, so the conclusion is **not correct**.',
        'The 0 µmol dm⁻³ results are a **comparison**, to show the effect of IAA.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          { short: 'Tips produce IAA', small: 'Ignore “contain IAA”.' },
          'This would affect the concentration of IAA (or the change in length)'
        ] },
        { id: '1b', marks: 2, points: [
          { short: '{root0} − {root2} = {drop}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{pct} (%)', small: 'Reject: {wrongPct}, which is the percentage that remains.' }
        ] },
        { id: '1c', marks: 3, ask: '“Always” is the word to test. Look for results that fit the conclusion and results that do not.', points: [
          'Up to 0.04 µmol dm⁻³, elongation increases, from {shoot0} to {shoot2} mm',
          'Above 0.04 µmol dm⁻³, elongation decreases',
          'At 0.08 µmol dm⁻³, elongation ({shoot4} mm) is lower than with no IAA, so the conclusion is __not__ correct'
        ] },
        { id: '1d', marks: 1, points: ['To compare with the other results, to show the effect of IAA'] }
      ] },
      { n: 2, model: [
        'A standard deviation shows the **spread of values around the mean**.',
        'If the standard deviations of two means **overlap**, the difference between the means is **likely to be due to chance**.'
      ], parts: [
        { id: '2', marks: 2, points: [
          'Shows the spread of values around the mean',
          'If standard deviations overlap, the difference between means is likely to be due to chance'
        ] }
      ] },
      { n: 3, model: [
        'The **tip produces IAA**, and IAA **moves to the shaded side** of the shoot.',
        'IAA **stimulates cell elongation** in shoots.',
        'So cells on the **shaded side elongate more** than cells on the other side, and the shoot bends towards the light.',
        'In the root, IAA **moves to the lower side**, where it **inhibits cell elongation**.',
        'So cells on the **upper side elongate more**, and the root bends downwards.'
      ], parts: [
        { id: '3a', marks: 4, ask: 'Say where IAA comes from, where it goes and what it does there. Then link this to the bend.', points: [
          { short: 'The tip produces IAA', small: 'Ignore “contains IAA”.' },
          'IAA moves to the shaded side',
          'IAA stimulates cell __elongation__',
          'Cells on the shaded side elongate more than cells on the other side'
        ] },
        { id: '3b', marks: 3, ask: 'Roots respond to IAA in the opposite way to shoots. Say which side elongates more, and why.', points: [
          'IAA moves to the lower side',
          'IAA __inhibits__ cell elongation in roots',
          'Cells on the upper side elongate more than cells on the lower side'
        ] }
      ] },
      { n: 4, model: [
        'IAA from the tips **diffused into the agar**, then from the agar **into one side of the shoot**.',
        'There was **more elongation of cells on this side** than on the other side, so the shoot bent.',
        'Keep the **size of the agar block** and the **time the tips are on the agar** the same.',
        '**Light would cause IAA to move to the shaded side**, so the bend would not be caused only by the IAA from the agar.',
        'With 0 tips there was no bend, so **agar on its own does not cause a bend**.'
      ], parts: [
        { id: '4a', marks: 3, ask: 'Use the method in the question. Follow the IAA from the tip to the cells that elongate.', points: [
          'IAA from the tips diffused into the agar',
          'IAA diffused from the agar into one side of the shoot',
          'More elongation of cells on this side than on the other side'
        ] },
        { id: '4b', marks: 2, any: 'any two', points: [
          'Size (or type) of agar block',
          'Size of the tips (or shoots)',
          'Time the tips are on the agar',
          'Time the agar is on the shoot'
        ] },
        { id: '4c', marks: 2, points: [
          'Light would cause IAA to move to the shaded side',
          'So the bend would __not__ be caused only by the IAA from the agar'
        ] },
        { id: '4d', marks: 1, points: ['Agar on its own does not cause a bend'] }
      ] }
    ]
  };
})();
