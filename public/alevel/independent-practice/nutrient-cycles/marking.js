/* Nutrient cycles: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Nitrate in aerated and waterlogged soil, in mg N per kg.
  var SETS = {
    A: { na: 25, nw: 8 },
    B: { na: 40, nw: 10 },
    C: { na: 30, nw: 12 }
  };
  function derive(set) {
    var s = SETS[set];
    return { na: String(s.na), nw: String(s.nw), pct: String(Math.round((s.na - s.nw) * 100 / s.na)) };
  }
  var nitrogen = { href: '/alevel/#catchup-a5-nitrogen', label: 'Learn: the nitrogen cycle' };
  var phosphorus = { href: '/alevel/#catchup-a5-phosphorus', label: 'Learn: the phosphorus cycle' };
  var fertil = { href: '/alevel/#catchup-a5-fertil', label: 'Learn: fertilisers and water' };
  var main = nitrogen;

  window.NARAJOS_IP = {
    id: 'alevel/nutrient-cycles',
    title: 'Nutrient cycles',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: main,
    back: { href: '/alevel/#topic-a5', label: 'Return to Topic 5: Energy transfers' },
    questions: [
      { n: 1, model: [
        'Saprobionts **secrete proteases**. Proteins are digested to **amino acids outside their cells**. The amino acids are absorbed and **ammonium ions** are released.',
        '**Nitrification**, carried out by **nitrifying bacteria**.',
        '⟦{na} − {nw}|{na}⟧ × 100% = **{pct}%**',
        'There is **less oxygen**, so there is less **nitrification**, which is aerobic. **Denitrifying bacteria** change nitrate into **nitrogen gas**.'
      ], parts: [
        { id: '1a', marks: 3, learn: nitrogen, ask: 'Say what they release, where digestion happens, then what is given out.', points: [
          'They secrete proteases',
          'Proteins are digested to amino acids outside their cells',
          'The amino acids are absorbed and ammonium ions are released'
        ] },
        { id: '1b', marks: 2, learn: nitrogen, points: ['Nitrification', 'Nitrifying bacteria'] },
        { id: '1c', marks: 2, points: ['({na} − {nw}) divided by {na}, times 100', '{pct}%'] },
        { id: '1d', marks: 3, learn: nitrogen, points: [
          'There is less oxygen',
          'So there is less nitrification, which is aerobic',
          'Denitrifying bacteria change nitrate into nitrogen gas'
        ] }
      ] },
      { n: 2, model: [
        'The fungal **hyphae** increase the **surface area**, so more **water and phosphate ions** are absorbed.',
        'Any two of **ATP, DNA, RNA, phospholipids** and **NADP**.'
      ], parts: [
        { id: '2a', marks: 2, learn: phosphorus, points: ['The fungal hyphae increase the surface area', 'So more water and phosphate ions are absorbed'] },
        { id: '2b', marks: 2, learn: phosphorus, points: ['One of ATP, DNA, RNA, phospholipids or NADP', 'A second, different one from that list'] }
      ] },
      { n: 3, model: [
        'Harvesting **removes** nitrogen and other elements in the crop, so they are **not returned** to the soil by decomposition.',
        '**Algae** grow quickly on the surface and **block light**, so plants below die. **Saprobionts decompose** the dead plants and use **oxygen** in **aerobic respiration**, so fish die from lack of oxygen.'
      ], parts: [
        { id: '3a', marks: 2, learn: fertil, points: ['Harvesting removes nitrogen and other elements in the crop', 'So they are not returned to the soil by decomposition'] },
        { id: '3b', marks: 4, any: 'any four', learn: fertil, ask: 'Go in order: algae, light, plants, decomposers, oxygen.', points: [
          'Algae grow quickly on the surface',
          'They block light, so plants below die',
          'Saprobionts decompose the dead plants',
          'Saprobionts use oxygen in aerobic respiration',
          'Fish die from lack of oxygen'
        ] }
      ] }
    ]
  };
})();
