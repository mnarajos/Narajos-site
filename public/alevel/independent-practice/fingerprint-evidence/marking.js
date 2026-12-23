/* Genetic fingerprinting: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Fragments of known length and how far each moved.
  var MARKER = [[100, 45], [200, 31], [300, 23], [400, 17]];
  // Low, middle and high fragment lengths at loci P, Q and R; distance moved by the plant's fragment;
  // whether Fen 2 has only the middle length at P; which allele Q2b asks about (0 low, 1 middle).
  var SETS = {
    A: { p: [100, 120, 140], q: [200, 220, 240], r: [300, 320, 340], moved: 27, fen2: [0, 1], ask: 1 },
    B: { p: [150, 170, 190], q: [240, 260, 280], r: [330, 350, 370], moved: 38, fen2: [0, 1], ask: 0 },
    C: { p: [120, 150, 180], q: [210, 240, 270], r: [310, 340, 370], moved: 20, fen2: [1], ask: 1 }
  };
  function derive(set) {
    var s = SETS[set], v = {};
    // Which of the three lengths each plant has at each locus; one length means two alleles of that length.
    var plants = {
      f1: [[0, 1], [0, 1], [0]], f2: [s.fen2, [0], [0, 1]], f3: [[1], [0, 1], [0, 1]],
      w1: [[0, 2], [0, 2], [0, 2]], w2: [[1, 2], [1, 2], [1, 2]], w3: [[0, 1], [0, 1], [0, 1]]
    };
    Object.keys(plants).forEach(function (k) {
      ['p', 'q', 'r'].forEach(function (locus, i) { v[k + locus] = plants[k][i].map(function (x) { return s[locus][x]; }).join(', '); });
    });
    var copies = 0, withIt = 0;
    ['f1', 'f2', 'f3'].forEach(function (k) {
      var g = plants[k][0], two = g.length === 1 ? [g[0], g[0]] : g, n = two.filter(function (x) { return x === s.ask; }).length;
      copies += n; withIt += n ? 1 : 0;
    });
    v.ask = String(s.p[s.ask]); v.copies = String(copies); v.freq = (copies / 6).toFixed(2); v.wrongFreq = (withIt / 3).toFixed(withIt === 3 ? 1 : 2);
    v.moved = String(s.moved);
    MARKER.forEach(function (m, i) { v['len' + i] = String(m[0]); v['dist' + i] = String(m[1]); });
    var j = MARKER.findIndex(function (m) { return m[1] < s.moved; });
    v.dist1x = String(MARKER[j - 1][1]); v.dist2x = String(MARKER[j][1]);
    v.below = String(MARKER[j - 1][0]); v.above = String(MARKER[j][0]);
    // The seedling: middle and high at P and Q, low and high at R.
    v.pHigh = String(s.p[2]); v.qHigh = String(s.q[2]); v.rHigh = String(s.r[2]);
    v.pEgg = String(s.p[1]); v.qEgg = String(s.q[1]); v.rEgg = String(s.r[0]);
    return v;
  }
  var learn = { href: '/alevel/#theory-a8-fingerprint?route=learn', label: 'Learn: genetic fingerprinting' };

  window.NARAJOS_IP = {
    id: 'alevel/fingerprint-evidence',
    title: 'Genetic fingerprinting',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: learn,
    back: { href: '/alevel/#topic-a8', label: 'Return to Topic 8: The control of gene expression' },
    next: { practice: { href: '/alevel/#theory-a8-fingerprint?route=challenge', label: 'Challenge: genetic fingerprinting' } },
    questions: [
      { n: 1, model: [
        'The **number of repeats varies** between individuals, so the lengths of the fragments vary.',
        'The **probability of two individuals having the same VNTRs is very low**.',
        'DNA is **negatively charged**, so the fragments move towards the positive electrode.',
        'The fragments separate by **length**: shorter fragments move further.',
        'The other fragments have **known lengths**. The scientist can **compare the position** of the plant’s fragment with them.',
        '{moved} mm is between {dist1x} mm and {dist2x} mm, so the fragment is **between {below} and {above} base pairs** long.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          'Number of repeats varies between individuals (so the lengths of the fragments vary)',
          'Probability of two individuals having the same VNTRs is very low'
        ] },
        { id: '1b', marks: 2, points: [
          { short: 'DNA is negatively charged (so the fragments move towards the positive electrode)', small: 'Reject: “DNA is positively charged”.' },
          { short: 'Fragments separate by length (or mass or number of base pairs): shorter fragments move further', small: 'Ignore “size”.' }
        ] },
        { id: '1c', marks: 2, points: [
          'The fragments have known lengths',
          'The position of the plant’s fragment can be compared with them'
        ] },
        { id: '1d', marks: 1, points: ['Between {below} and {above} (base pairs)'] }
      ] },
      { n: 2, model: [
        'Both alleles are the **same length** ({f3p} base pairs).',
        'So both fragments **move the same distance and form one band**.',
        'Three plants have 6 alleles at locus P. {copies} of them are {ask} base pairs long.',
        'Frequency = ⟦{copies}|6⟧ = **{freq}**',
        'Wood has **three different lengths at each locus** and Fen has **two**.',
        'The nursery compared **only three plants from each site** and **only three loci**, so the samples may not represent all the plants.'
      ], parts: [
        { id: '2a', marks: 2, points: [
          'Both alleles are the same length (or the plant is homozygous)',
          'So both fragments move the same distance and form one band'
        ] },
        { id: '2b', marks: 2, points: [
          { short: '{copies} out of 6 alleles', small: 'Also tick this for a correct answer with no working.' },
          { short: '{freq}', small: 'Reject: {wrongFreq}, from counting plants and not alleles.' }
        ] },
        { id: '2c', marks: 1, points: ['Wood has three different lengths at each locus, and Fen has two'] },
        { id: '2d', marks: 2, points: [
          'Only three plants from each site, so they may not represent the whole population',
          'Only three loci were compared'
        ] }
      ] },
      { n: 3, model: [
        'The lengths from the pollen are **P {pHigh}, Q {qHigh} and R {rHigh}** base pairs.',
        '**Fen 1 does not have these lengths**, so they must have come from the pollen.',
        'Wood 2 has {pHigh}, {qHigh} and {rHigh}. But **Wood 1 also has them**, so either plant could have produced the pollen.',
        'The nursery could compare VNTRs at **more loci**.',
        'To avoid breeding close relatives, choose plants with the **most different fingerprints**.'
      ], parts: [
        { id: '3a', marks: 1, points: ['P {pHigh} AND Q {qHigh} AND R {rHigh} (base pairs)'] },
        { id: '3b', marks: 1, points: ['Lengths that Fen 1 does not have must have come from the pollen'] },
        { id: '3c', marks: 2, points: [
          'Wood 2 has {pHigh}, {qHigh} and {rHigh}',
          'Wood 1 also has {pHigh}, {qHigh} and {rHigh}, so either plant could have produced the pollen'
        ] },
        { id: '3d', marks: 1, points: ['Compare VNTRs at more loci'] },
        { id: '3e', marks: 1, points: ['Choose plants with the most different fingerprints (or the fewest lengths in common)'] }
      ] },
      { n: 4, model: [
        'The control had no plant DNA added, so a band shows that it was **contaminated with DNA**.',
        'So **some bands in the other samples may not be from the plants**.',
        'The scientist should **repeat with fresh samples or solutions**, until the control has no bands.'
      ], parts: [
        { id: '4a', marks: 2, points: [
          'The control was contaminated with DNA',
          'So some bands in the other samples may not be from the plants'
        ] },
        { id: '4b', marks: 1, points: ['Repeat with fresh samples (or solutions), until the control has no bands'] }
      ] }
    ]
  };
})();
