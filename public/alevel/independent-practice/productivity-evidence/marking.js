/* Productivity and farming: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Energy values for a pond (kJ per m² per year), and mean mass gain (kg) in large and small pens.
  var SETS = {
    A: { gpp: 15000, npp: 9000, i: 3600, n: 900, r: 1600, big: 10, small: 11.5 },
    B: { gpp: 20000, npp: 12000, i: 4800, n: 1200, r: 2200, big: 8, small: 9.6 },
    C: { gpp: 18000, npp: 10000, i: 3000, n: 700, r: 1500, big: 12.5, small: 14 }
  };
  function derive(set) {
    var s = SETS[set];
    function sp(x) { return x >= 10000 ? String(x).replace(/(\d{3})$/, '\u202f$1') : String(x); }
    return { gpp: sp(s.gpp), npp: sp(s.npp), i: sp(s.i), n: sp(s.n), r: sp(s.r), rp: sp(s.gpp - s.npp), fu: sp(s.i - s.r - s.n),
      pct: String(Math.round(s.n * 100 / s.npp)), big: s.big.toFixed(1), small: s.small.toFixed(1), gain: String(Math.round((s.small - s.big) * 100 / s.big)) };
  }
  var productivity = { href: '/alevel/#catchup-a5-productivity', label: 'Learn: production and productivity' };
  var farming = { href: '/alevel/#catchup-a5-farming', label: 'Learn: farming' };
  var main = productivity;

  window.NARAJOS_IP = {
    id: 'alevel/productivity-evidence',
    title: 'Productivity and farming',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/alevel/#topic-a5', label: 'Return to Topic 5: Energy transfers' },
    questions: [
      { n: 1, model: [
        'The **chemical energy stored in plant biomass** after **respiratory losses**.',
        '{gpp} − {npp} = **{rp}**',
        '{i} − {r} − {n} = **{fu}**',
        '⟦{n}|{npp}⟧ × 100% = **{pct}%**',
        'Some parts of plants **cannot be reached or eaten**, such as roots, and some plants **die and are decomposed**.'
      ], parts: [
        { id: '1a', marks: 2, learn: productivity, points: ['The chemical energy stored in plant biomass', 'After respiratory losses'] },
        { id: '1b', marks: 1, learn: productivity, points: ['{rp}'] },
        { id: '1c', marks: 2, learn: productivity, points: ['{i} − {r} − {n}', '{fu}'] },
        { id: '1d', marks: 2, learn: productivity, points: ['{n} divided by {npp}, times 100', '{pct}%'] },
        { id: '1e', marks: 2, learn: productivity, points: ['Some parts of plants cannot be reached or eaten, such as roots', 'Some plants die and are decomposed'] }
      ] },
      { n: 2, model: [
        '⟦{small} − {big}|{big}⟧ × 100% = **{gain}%**',
        'They **move less**, so less energy is lost through **respiration** and more is used to make **new biomass**.',
        'Less respiration is needed to **keep body temperature constant**, so more energy is available for **growth**.'
      ], parts: [
        { id: '2a', marks: 2, points: ['({small} − {big}) divided by {big}, times 100', '{gain}%'] },
        { id: '2b', marks: 3, learn: farming, ask: 'Link movement to respiration, then to what is left for growth.', points: [
          'They move less',
          'So less energy is lost through respiration',
          'So more energy is used to make new biomass'
        ] },
        { id: '2c', marks: 2, learn: farming, points: ['Less respiration is needed to keep body temperature constant', 'So more energy is available for growth'] }
      ] },
      { n: 3, model: [
        'There is **less competition** for light, water and mineral ions, so the crop **photosynthesises more**.',
        'Less of the **leaf area** is eaten, so there is more photosynthesis, and **less energy is lost** from the crop to other food chains.'
      ], parts: [
        { id: '3a', marks: 2, learn: farming, points: ['There is less competition for light, water and mineral ions', 'So the crop photosynthesises more'] },
        { id: '3b', marks: 2, learn: farming, points: ['Less of the leaf area is eaten, so there is more photosynthesis', 'Less energy is lost from the crop to other food chains'] }
      ] }
    ]
  };
})();
