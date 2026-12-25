/* Ventilation and lung disease: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // tidal volume and breathing rate at rest; rate and breathing rate in exercise;
  // FEV1 and FVC for the healthy person, person P and person Q.
  var SETS = {
    A: { tv: 0.50, br: 14, pvrEx: 63.0, brEx: 30, h: [4.1, 5.0], p: [1.9, 4.8], q: [2.8, 3.4] },
    B: { tv: 0.45, br: 16, pvrEx: 57.6, brEx: 24, h: [4.3, 5.2], p: [2.1, 5.0], q: [2.9, 3.5] },
    C: { tv: 0.55, br: 12, pvrEx: 52.8, brEx: 24, h: [3.9, 4.7], p: [1.8, 4.6], q: [2.7, 3.2] }
  };
  function sf3(x) {
    var places = Math.max(0, 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10));
    return x.toFixed(places);
  }
  function derive(set) {
    var s = SETS[set], pvr = s.tv * s.br, dec = (s.h[0] - s.p[0]) / s.h[0] * 100;
    return {
      tv: s.tv.toFixed(2), br: String(s.br), pvr: pvr.toFixed(1), pvrWhole: String(Number(pvr.toFixed(1))),
      pvrEx: s.pvrEx.toFixed(1), brEx: String(s.brEx), tvEx: (s.pvrEx / s.brEx).toFixed(1),
      wrongMul: String(Math.round(s.pvrEx * s.brEx)), diff: (s.pvrEx - pvr).toFixed(1),
      inc: String(Math.round((s.pvrEx - pvr) / pvr * 100)), wrongInc: String(Math.round(s.pvrEx / pvr * 100)),
      wrongInc2: sf3((s.pvrEx - pvr) / s.pvrEx * 100),
      hF: s.h[0].toFixed(1), hV: s.h[1].toFixed(1), hP: sf3(s.h[0] / s.h[1] * 100),
      pF: s.p[0].toFixed(1), pV: s.p[1].toFixed(1), qF: s.q[0].toFixed(1), qV: s.q[1].toFixed(1),
      decDiff: (s.h[0] - s.p[0]).toFixed(1), dec: sf3(dec), decRound: String(Math.round(dec)), dec4: dec.toFixed(2),
      wrongDec: sf3(s.p[0] / s.h[0] * 100), pP: sf3(s.p[0] / s.p[1] * 100), qP: sf3(s.q[0] / s.q[1] * 100)
    };
  }
  var lungdata = { href: '/alevel/#catchup-a3-lungdata', label: 'Learn: pulmonary ventilation rate and lung disease data' };

  window.NARAJOS_IP = {
    id: 'alevel/lung-function',
    title: 'Ventilation and lung disease',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: lungdata,
    back: { href: '/alevel/#topic-a3', label: 'Return to Topic 3: Exchange and transport' },
    next: { practice: { href: '/alevel/independent-practice/haemoglobin-evidence/', label: 'Independent Practice: haemoglobin evidence' } },
    questions: [
      { n: 1, model: [
        'The **diaphragm muscles contract**, so the diaphragm **flattens**.',
        'The **external intercostal muscles contract**, so the ribcage is pulled **up and out**.',
        'The **volume of the thorax increases**, so the **pressure decreases** to below atmospheric pressure, and air moves in.',
        'In forced expiration, the **internal intercostal muscles contract**. This pulls the ribcage **down and in**, so the volume of the thorax decreases more and the pressure rises higher.'
      ], parts: [
        { id: '1a', marks: 3, ask: 'For each set of muscles, say what the muscles do and what moves. Then finish with volume and pressure.', learn: { href: '/alevel/#catchup-a3-ventilation', label: 'Learn: ventilation' }, points: [
          { short: 'Diaphragm (muscles) contract AND diaphragm flattens (or is pulled down)', small: 'Reject: “the diaphragm contracts” with nothing about what this does.' },
          { short: '__External__ intercostal muscles contract AND ribcage pulled up (and out)', small: 'Reject: “intercostal muscles” with no “external”.' },
          { short: 'Volume of thorax (or lungs) increases AND pressure decreases', small: 'Ignore the route the air takes.' }
        ] },
        { id: '1b', marks: 2, learn: { href: '/alevel/#catchup-a3-ventilation', label: 'Learn: ventilation' }, points: [
          '__Internal__ intercostal muscles contract or breathing out at rest is passive',
          'Ribcage pulled down (and in), so a greater decrease in volume or a greater increase in pressure'
        ] }
      ] },
      { n: 2, model: [
        'Rate at rest = {tv} × {br} = **{pvr} dm³ min⁻¹**',
        'Tidal volume = ⟦{pvrEx}|{brEx}⟧ = {tvEx} dm³',
        '⟦{pvrEx} − {pvr}|{pvr}⟧ × 100% = {inc}%'
      ], parts: [
        { id: '2a', marks: 1, points: [{ short: '{pvr} dm³ min⁻¹', small: 'If you left out dm³ min⁻¹, add this as a correction.' }] },
        { id: '2b', marks: 2, points: [
          { short: '{pvrEx} divided by {brEx}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{tvEx} (dm³)', small: 'Reject: {wrongMul}, from multiplying.' }
        ] },
        { id: '2c', marks: 2, points: [
          { short: '{pvrEx} − {pvr} = {diff}', small: 'Or {pvrEx} minus your own Q2a answer. Also tick this for a correct answer with no working.' },
          { short: '{inc} (%)', small: 'Or the correct percentage from your own Q2a answer. Reject: {wrongInc}, from not subtracting first.' }
        ] }
      ] },
      { n: 3, model: [
        '⟦{hF} − {pF}|{hF}⟧ × 100% = {dec}%',
        'P: ⟦{pF}|{pV}⟧ × 100% = {pP}%',
        'Q: ⟦{qF}|{qV}⟧ × 100% = {qP}%',
        '**Person Q has fibrosis.** The **FVC of person Q is much lower** than the FVC of the healthy person, so the lungs of person Q hold less air.',
        'Person Q breathes out a **similar percentage in the first second** to the healthy person, so the bronchioles of person Q are not narrowed.'
      ], parts: [
        { id: '3a', marks: 2, points: [
          { short: '{hF} − {pF} = {decDiff}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{dec} (%)', small: 'Reject: {decRound} or {dec4}, which are not to 3 significant figures, and {wrongDec}.' }
        ] },
        { id: '3b', marks: 1, points: ['P: {pP} AND Q: {qP} (%)'] },
        { id: '3c', marks: 3, ask: 'Choose the person first. Then use two different measurements, and say what each one tells you about the lungs.', points: [
          'Person Q has fibrosis or person P has asthma',
          'FVC of person Q is (much) lower than healthy, so the lungs hold less air',
          { short: 'Person Q breathes out a similar percentage in the first second to healthy, so the bronchioles are not narrowed', small: 'Or: person P breathes out a much lower percentage, so the bronchioles of person P are narrowed.' }
        ] }
      ] },
      { n: 4, model: [
        'The alveolar walls are thicker, so there is a **longer diffusion distance**.',
        'The lungs are less elastic, so **less air is breathed in and out** in each breath.',
        'So **oxygen diffuses into the blood more slowly**, and **less oxygen reaches the muscles** for aerobic respiration.'
      ], parts: [
        { id: '4', marks: 3, ask: 'The question gives two changes: thicker and less elastic. Explain the effect of each one, then link them to the muscles.', any: 'any three', points: [
          { short: 'Thicker alveolar walls, so a longer diffusion distance (or pathway)', small: 'Reject: “thicker cell walls”.' },
          'Less elastic, so less air breathed in and out in each breath or a lower tidal volume',
          { short: 'Oxygen diffuses into the blood more slowly or a lower rate of gas exchange', small: 'Reject: “less oxygen is breathed in” on its own.' },
          { short: 'Less oxygen to the muscles for aerobic respiration', small: 'Reject: “less energy is made”.' }
        ] }
      ] },
      { n: 5, model: [
        'Supports: **mean FEV₁ is lower in smokers**, and lowest in those who smoked the most.',
        'Does not support: this is a **correlation**, which **does not show that smoking is the cause**.',
        'Does not support: **FEV₁ was measured, not emphysema**. Other lung diseases, such as asthma, also lower FEV₁.'
      ], parts: [
        { id: '5', marks: 3, ask: '“Evaluate” needs both sides. Say what the table does show, then look at the word “causes” and at what was measured.', any: 'any three, from both sides', needs: { point: 0, otherwiseMax: 2 }, points: [
          'Supports: mean FEV₁ is lower in smokers or lowest in those who smoked the most',
          'Does not support: a correlation does not show that smoking is the cause',
          { short: 'Does not support: other factors could differ between the groups (e.g. air pollution or work)', small: 'Ignore “age”: all the adults were aged 50 to 60.' },
          'Does not support: FEV₁ was measured, not emphysema, or other lung diseases also lower FEV₁'
        ], note: 'Ignore “small sample size”: 3000 adults is a large sample.' }
      ] }
    ]
  };
})();
