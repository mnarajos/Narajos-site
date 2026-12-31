/* Receptors and control of heart rate: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Threshold; generator potentials at low, medium and high pressure (mV above resting potential);
  // number of action potentials; heart rate before and after the decrease in blood pressure.
  var SETS = {
    A: { thr: 13, gen: [9, 14, 19], aps: [0, 3, 7], hr: [72, 90] },
    B: { thr: 12, gen: [8, 15, 21], aps: [0, 4, 9], hr: [60, 84] },
    C: { thr: 15, gen: [10, 17, 24], aps: [0, 2, 6], hr: [70, 91] }
  };
  function derive(set) {
    var s = SETS[set], v = { thr: String(s.thr) }, rise = s.hr[1] - s.hr[0];
    ['Low', 'Med', 'High'].forEach(function (k, i) { v['gen' + k] = String(s.gen[i]); v['ap' + k] = String(s.aps[i]); });
    v.hr0 = String(s.hr[0]); v.hr1 = String(s.hr[1]); v.rise = String(rise);
    v.pct = String(Math.round(rise / s.hr[0] * 100));
    v.wrongPct = String(Number((rise / s.hr[1] * 100).toFixed(1)));
    return v;
  }
  var pacinian = { href: '/alevel/#catchup-a6-pacinian', label: 'Learn: the Pacinian corpuscle' };
  var eye = { href: '/alevel/#catchup-a6-eye', label: 'Learn: rods and cones' };
  var heart = { href: '/alevel/#catchup-a6-hrcontrol', label: 'Learn: control of heart rate' };

  window.NARAJOS_IP = {
    id: 'alevel/receptor-evidence',
    title: 'Receptors and control of heart rate',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: pacinian,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    next: { practice: { href: '/alevel/#challenge-a6-pacinian', label: 'Challenge: the Pacinian corpuscle' } },
    questions: [
      { n: 1, model: [
        'Pressure **deforms the membrane**, so **stretch-mediated sodium ion channels open**.',
        '**Sodium ions diffuse in**. This **causes depolarisation**, which is the generator potential.',
        'With low pressure, the generator potential ({genLow} mV) **did not reach the threshold** ({thr} mV).',
        'High pressure **opens more sodium ion channels**, so **more sodium ions enter**.',
        'All action potentials are **the same size** (all-or-nothing). High pressure produces **more frequent action potentials** ({apHigh}, compared with {apMed}).'
      ], parts: [
        { id: '1a', marks: 3, ask: 'Begin with the pressure and end with the change in potential. The step between them is about ion channels.', points: [
          'Pressure deforms the membrane, so stretch-mediated sodium ion channels open',
          'Sodium ions diffuse in',
          'This causes depolarisation'
        ] },
        { id: '1b', marks: 1, points: ['The generator potential ({genLow} mV) did not reach the threshold ({thr} mV)'] },
        { id: '1c', marks: 2, points: ['More sodium ion channels open', 'So more sodium ions enter'] },
        { id: '1d', marks: 2, points: [
          'All action potentials are the same size (all-or-nothing)',
          'High pressure produces more frequent action potentials ({apHigh}, compared with {apMed})'
        ] }
      ] },
      { n: 2, model: [
        'Rods have a **high sensitivity to light**.',
        '**Several rods are connected to a single neurone**. This allows **spatial summation**, so **enough neurotransmitter is released to reach threshold**.',
        'Cones give **high visual acuity**.',
        '**Each cone is connected to a single neurone**, so cones send **separate sets of impulses to the brain**.'
      ], parts: [
        { id: '2a', marks: 3, learn: eye, ask: 'The question is about sensitivity. Explain how the connections of rods help a small amount of light to reach threshold.', points: [
          'Rods have a high sensitivity to light',
          'Several rods are connected to a single neurone',
          'Spatial summation, so enough neurotransmitter is released to reach threshold'
        ] },
        { id: '2b', marks: 3, learn: eye, ask: 'The question is about visual acuity. Compare the connections of cones with those of rods, then say what reaches the brain.', points: [
          'Cones give high visual acuity',
          'Each cone is connected to a single neurone',
          { short: 'So cones send separate sets of impulses to the brain', small: 'Reject: “signals” and “messages”.' }
        ] }
      ] },
      { n: 3, model: [
        '⟦{hr1} − {hr0}|{hr0}⟧ × 100% = **{pct}%**',
        '**Pressure receptors (baroreceptors)** in the walls of the aorta and carotid arteries **detect the decrease**.',
        '**Fewer impulses** are sent to the **medulla** (cardiac centre).',
        'The medulla sends **more impulses along sympathetic neurones** to the **SAN**, which increases heart rate.',
        'A change in pH is detected by **chemoreceptors**, and this also changes heart rate. With no change in pH, the increase was **due to the change in blood pressure**.'
      ], parts: [
        { id: '3a', marks: 2, learn: heart, points: [
          { short: '{hr1} − {hr0} = {rise}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{pct} (%)', small: 'Reject: {wrongPct}, from dividing by {hr1}.' }
        ] },
        { id: '3b', marks: 4, learn: heart, ask: 'Follow the pathway in order: receptor, brain, neurones, heart. Name each part, and say “impulses”.', points: [
          'Pressure receptors (baroreceptors) in the aorta or carotid arteries detect the decrease',
          { short: 'Fewer impulses are sent to the medulla (cardiac centre)', small: 'Reject: “signals”, “messages” and “an impulse”.' },
          'More impulses are sent along sympathetic neurones',
          'To the SAN, which increases heart rate'
        ] },
        { id: '3c', marks: 2, learn: heart, points: [
          'A change in pH is detected by chemoreceptors, and this also changes heart rate',
          'So the increase in heart rate was due to the change in blood pressure'
        ] }
      ] }
    ]
  };
})();
