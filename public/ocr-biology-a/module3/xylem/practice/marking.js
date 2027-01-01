/* Xylem and phloem: problem sets and mark scheme for the shared Independent
   Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  var PI = 3.142, RADIUS = 0.5, MINUTES = 5;
  // distance the bubble moved in 5 minutes, in still air and in moving air (mm)
  var SETS = { A: [30, 75], B: [24, 66], C: [36, 81] };
  function sf3(x) {
    var places = Math.max(0, 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10));
    return x.toFixed(places);
  }
  function derive(set) {
    var s = SETS[set], vStill = PI * RADIUS * RADIUS * s[0], vFan = PI * RADIUS * RADIUS * s[1];
    return {
      dStill: String(s[0]), dFan: String(s[1]),
      vStillRaw: String(Number(vStill.toFixed(4))), vStill: sf3(vStill), wrongDiam: sf3(PI * s[0]),
      vFanRaw: String(Number(vFan.toFixed(4))), vFan: sf3(vFan), rate: sf3(vFan / MINUTES)
    };
  }
  var xylem = { href: '/ocr-biology-a/module3/xylem/', label: 'Learn: xylem and the cohesion-tension theory' };
  var phloem = { href: '/ocr-biology-a/module3/phloem/', label: 'Learn: phloem and the mass flow hypothesis' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/module3/xylem/practice',
    title: 'Xylem and phloem',
    time: 'about 40 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: xylem,
    back: { href: '/ocr-biology-a/#module-3', label: 'Return to Module 3: Exchange and transport' },
    next: { practice: { href: '/ocr-biology-a/module3/ventilation/practice/', label: 'Independent Practice: ventilation and lung disease' } },
    questions: [
      { n: 1, model: [
        'Cutting the shoot under water **stops air entering the xylem**, so the column of water is not broken.',
        'Sealing the joint **stops air entering**, so the bubble only moves when the shoot takes up water.'
      ], parts: [
        { id: '1a', marks: 1, points: ['Stops air entering the xylem or keeps the column of water unbroken'] },
        { id: '1b', marks: 1, points: ['Stops air entering (or water leaking), so the bubble only moves when the shoot takes up water'] }
      ] },
      { n: 2, model: [
        'Volume = 3.142 × 0.50² × {dStill} = **{vStill} mm³**',
        'Volume = 3.142 × 0.50² × {dFan} = {vFan} mm³',
        'Rate = ⟦{vFan}|5⟧ = {rate} mm³ min⁻¹',
        'Moving air **removes water vapour** from around the stomata.',
        'This gives a **steeper water potential gradient**, so more water vapour diffuses out of the leaf.',
        'Some of the water taken up is **used in photosynthesis**, so it is not lost by transpiration.'
      ], parts: [
        { id: '2a', marks: 2, points: [
          { short: '3.142 × 0.50² × {dStill} or {vStillRaw}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{vStill} (mm³)', small: 'Reject: {wrongDiam}, from using the diameter as the radius.' }
        ] },
        { id: '2b', marks: 2, points: [
          { short: '3.142 × 0.50² × {dFan} or {vFan} or {vFanRaw}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{rate} (mm³ min⁻¹)', small: 'Reject: {vFan}, from not dividing by 5.' }
        ] },
        { id: '2c', marks: 2, points: [
          'Moving air removes water vapour from around the stomata (or the leaf)',
          { short: 'Steeper water potential gradient (or diffusion gradient), so more water vapour diffuses out (or more transpiration)', small: 'Reject: “the wind causes more evaporation” with no gradient.' }
        ] },
        { id: '2d', marks: 1, any: 'any one', points: [
          'Water is used in photosynthesis',
          'Water is used to keep cells turgid (or for support)',
          'Water is produced in respiration'
        ] }
      ] },
      { n: 3, model: [
        'Water **evaporates from the leaves**. This **lowers the water potential** of the leaf cells.',
        'Water moves from the xylem into leaf cells, creating **tension** that pulls the water column upwards.',
        'Water molecules **stick together by cohesion**, because of hydrogen bonds, so there is a **continuous column of water**.',
        'At midday, the rate of transpiration is highest, so there is **more tension in the xylem**.',
        'Water molecules **adhere to the walls of the xylem**, so the walls are **pulled inwards** and the trunk is narrower.'
      ], parts: [
        { id: '3a', marks: 4, ask: 'The name gives you two ideas. Explain what causes the tension, then how cohesion keeps the column of water together.', any: 'any four', points: [
          'Water evaporates from the leaves (or is lost by transpiration)',
          'This lowers the water potential of leaf (mesophyll) cells',
          { short: 'Water moves from the xylem into leaf cells, creating tension', small: 'Reject: “pushed up by the roots”.' },
          'Water molecules stick together by cohesion (or by hydrogen bonds)',
          'Continuous (or unbroken) column of water',
          'Adhesion of water molecules to the walls of the xylem'
        ] },
        { id: '3b', marks: 2, points: [
          'Rate of transpiration is highest at midday, so more tension in the xylem',
          'Water molecules adhere to the xylem walls, so the walls are pulled inwards'
        ] }
      ] },
      { n: 4, model: [
        'The **phloem was removed** with the bark, so sucrose **cannot move down past the ring**.',
        'Sucrose **builds up above the ring** and is **used in respiration below the ring**.',
        'The **xylem was not removed**, so water still moved up the stem to the leaves.'
      ], parts: [
        { id: '4a', marks: 2, learn: phloem, points: [
          'Phloem was removed, so sucrose cannot move down past the ring',
          'Sucrose builds up above the ring AND is used (in respiration) below the ring'
        ] },
        { id: '4b', marks: 1, learn: phloem, points: ['Xylem was not removed (or is not in the bark), so water still moved up the stem'] }
      ] },
      { n: 5, model: [
        'At the source, **sucrose is actively transported into the phloem**.',
        'This **lowers the water potential** in the phloem, so **water enters by osmosis** from the xylem.',
        'This **increases the hydrostatic pressure**.',
        'There is **mass flow down a pressure gradient** towards the sink.',
        'At the sink, **sucrose is removed** from the phloem.'
      ], parts: [
        { id: '5', marks: 4, ask: 'Work from the source to the sink. At each step, say what happens to the sucrose, the water or the pressure.', learn: phloem, any: 'any four', points: [
          { short: 'Sucrose is actively transported into the phloem (sieve tubes) at the source', small: 'Accept: co-transport with H⁺.' },
          'This lowers the water potential in the phloem, so water enters by osmosis (from the xylem)',
          'This increases the hydrostatic pressure',
          { short: 'Mass flow down a pressure gradient towards the sink', small: 'Reject: diffusion.' },
          'Sucrose is removed (or unloaded) at the sink'
        ] }
      ] },
      { n: 6, model: [
        'Supports: sucrose moved **from the source to sinks**, the roots and the shoot tip.',
        'Supports: cooling almost stopped movement, so **respiration is needed** for active transport.',
        'Does not support: sucrose and amino acids moved at **different speeds**. Mass flow would move them at the same speed.'
      ], parts: [
        { id: '6', marks: 3, ask: 'Find the results that the hypothesis predicts. Then look for a result it cannot explain, and for something that was not measured.', learn: phloem, any: 'any three, from both sides', needs: { point: [[0, 1], [2, 3]], otherwiseMax: 2 }, points: [
          'Supports: sucrose moved from the source (leaf) to sinks (roots and shoot tip)',
          'Supports: cooling almost stopped movement, so respiration (or ATP, or active transport) is needed',
          'Does not support: sucrose and amino acids moved at different speeds; mass flow would move them at the same speed',
          { short: 'Does not support: the results do not show a pressure gradient (or pressure was not measured)', small: 'Ignore “small sample size” on its own.' }
        ] }
      ] }
    ]
  };
})();
