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
      { n: 1, parts: [
        { id: '1a', marks: 3, learn: { href: '/alevel/#catchup-a3-ventilation', label: 'Learn: ventilation' }, points: [
          { text: 'The diaphragm muscles contract, so the diaphragm flattens. You need both parts.',
            accept: ['“the diaphragm is pulled down”'],
            reject: ['“the diaphragm contracts” with nothing about what this does'] },
          { text: 'The external intercostal muscles contract, so the ribcage is pulled up and out. You need both parts.',
            reject: ['“the intercostal muscles contract”, because you must say which ones'] },
          { text: 'The volume of the thorax increases, so the pressure decreases to below atmospheric pressure.',
            accept: ['“lungs” for thorax'],
            ignore: ['the route the air takes through the trachea and bronchi, because the question asks what causes the air to move'] }
        ] },
        { id: '1b', marks: 2, learn: { href: '/alevel/#catchup-a3-ventilation', label: 'Learn: ventilation' }, points: [
          { text: 'In forced expiration, the internal intercostal muscles contract.',
            accept: ['“breathing out at rest is passive, but forced expiration needs muscles to contract”'],
            reject: ['“the external intercostal muscles contract”'] },
          { text: 'This pulls the ribcage down and in, so the volume of the thorax decreases more and the pressure rises higher.',
            accept: ['“more air is pushed out”, if you also gave the change in volume or pressure'] }
        ] }
      ] },
      { n: 2, model: [
        'Rate at rest = {tv} × {br} = **{pvr} dm³ min⁻¹**',
        'Tidal volume = ⟦{pvrEx}|{brEx}⟧ = **{tvEx} dm³**',
        'Increase = ⟦{pvrEx} − {pvr}|{pvr}⟧ × 100% = **{inc}%**'
      ], parts: [
        { id: '2a', marks: 1, answer: { text: 'Is your answer {pvr} dm³ min⁻¹?', accept: ['{pvrWhole}'] },
          note: 'If you left out dm³ min⁻¹, add this as a correction.' },
        { id: '2b', marks: 2, answer: { text: 'Is your answer {tvEx} dm³?' }, points: [
          { ask: 'You can still get 1 mark. Did you:', text: 'Show {pvrEx} divided by {brEx} in your working?',
            reject: ['{wrongMul}, from multiplying instead of dividing'] }
        ] },
        { id: '2c', marks: 2, answer: { text: 'Is your answer {inc}%?' }, points: [
          { ask: 'You can still get 1 mark. Did you:', text: 'Show {pvrEx} − {pvr} = {diff} in your working?',
            reject: ['{wrongInc}%, from dividing {pvrEx} by {pvr} without subtracting first', '{wrongInc2}%, from dividing by {pvrEx}'] },
          { ecf: true, worth: 2, ask: 'You can still get both marks. Did you:', text: 'Use a different answer to Q2a in a correct method? Subtract your resting rate from {pvrEx}, divide by your resting rate, then multiply by 100.' }
        ] }
      ] },
      { n: 3, model: [
        'Decrease = ⟦{hF} − {pF}|{hF}⟧ × 100% = **{dec}%**',
        'P: ⟦{pF}|{pV}⟧ × 100% = {pP}%',
        'Q: ⟦{qF}|{qV}⟧ × 100% = {qP}%',
        '**Person Q has fibrosis.** Q’s **FVC is much lower** than the healthy person’s, so Q’s lungs hold less air. Q breathes out a **similar percentage in the first second** to the healthy person, so Q’s bronchioles are not narrowed.'
      ], parts: [
        { id: '3a', marks: 2, answer: { text: 'Is your answer {dec}%?' }, points: [
          { ask: 'You can still get 1 mark. Did you:', text: 'Show {hF} − {pF} = {decDiff} in your working?',
            accept: ['{decRound} or {dec4}, which are not to 3 significant figures'],
            reject: ['{wrongDec}%, which is the FEV₁ of person P as a percentage of the healthy value'] }
        ] },
        { id: '3b', marks: 1, answer: { text: 'Are your answers {pP}% for person P and {qP}% for person Q?', help: 'You need both for the mark.' } },
        { id: '3c', marks: 3, points: [
          { text: 'Person Q has fibrosis.', accept: ['“person P has asthma”'] },
          { text: 'The FVC of person Q is much lower than the FVC of the healthy person, so the lungs of person Q hold less air. You do not need the values for this mark.' },
          { text: 'Person Q breathes out a similar percentage in the first second to the healthy person, so the bronchioles of person Q are not narrowed.',
            accept: ['“person P breathes out a much lower percentage in the first second, so the bronchioles of person P are narrowed”', 'your own answers to Q3b, used correctly'] }
        ] }
      ] },
      { n: 4, model: [
        'The alveolar walls are thicker, so there is a **longer diffusion distance**.',
        'The lungs are less elastic, so **less air is breathed in and out** in each breath.',
        'So **oxygen diffuses into the blood more slowly**, and **less oxygen reaches the muscles** for aerobic respiration.'
      ], parts: [
        { id: '4', marks: 3, points: [
          { text: 'Thicker alveolar walls give a longer diffusion distance.',
            accept: ['“longer diffusion pathway”'], reject: ['“thicker cell walls”'] },
          { text: 'The lungs are less elastic, so less air is breathed in and out in each breath.',
            accept: ['“lower tidal volume”', '“the concentration gradient is not maintained as well”'] },
          { text: 'So oxygen diffuses into the blood more slowly.',
            accept: ['“lower rate of gas exchange”'], reject: ['“less oxygen is breathed in” on its own'] },
          { text: 'So less oxygen reaches the muscles for aerobic respiration.',
            reject: ['“less energy is made”, because you should say less ATP is produced or less energy is released'] }
        ] }
      ] },
      { n: 5, model: [
        'Supports: **mean FEV₁ is lower in smokers**, and lowest in those who smoked the most.',
        'Does not support: this is a **correlation**, which **does not show that smoking is the cause**.',
        'Does not support: **FEV₁ was measured, not emphysema**. Other lung diseases, such as asthma, also lower FEV₁.'
      ], parts: [
        { id: '5', marks: 3, needs: { point: 0, otherwiseMax: 2, text: 'To get all 3 marks, you need both sides of the argument.' }, points: [
          { text: 'Supports: mean FEV₁ is lower in smokers, and lowest in those who smoked the most.',
            accept: ['“the more cigarettes smoked, the lower the mean FEV₁”'] },
          { text: 'Does not support: this is a correlation, and a correlation does not show that smoking is the cause.' },
          { text: 'Does not support: other factors could differ between the groups, such as air pollution or the work people do.',
            ignore: ['“age”, because all the adults were aged 50 to 60'] },
          { text: 'Does not support: FEV₁ was measured, not emphysema. Other lung diseases, such as asthma, also lower FEV₁.' },
          { text: 'Does not support: the standard deviations overlap, so some smokers had a higher FEV₁ than some people who never smoked.',
            ignore: ['“small sample size”, because 3000 adults is a large sample'] }
        ] }
      ] }
    ]
  };
})();
