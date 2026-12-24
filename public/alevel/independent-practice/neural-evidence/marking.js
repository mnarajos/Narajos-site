/* Nerve impulses and synapses: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Resting potential −70 mV and threshold −55 mV in every set. Size of the change in potential
  // caused by one stimulus; two stimuli 2 ms apart double it, and three pass the threshold.
  var SETS = { A: 6, B: 5, C: 7 };
  function derive(set) {
    var d = SETS[set], mV = function (x) { return '−' + (70 - x); };
    return { one: mV(d), two: mV(2 * d), change: String(d) };
  }
  var resting = { href: '/alevel/#catchup-a6-resting', label: 'Learn: the resting potential' };
  var speed = { href: '/alevel/#catchup-a6-speed', label: 'Learn: speed of conduction' };
  var action = { href: '/alevel/#catchup-a6-actionpot', label: 'Learn: action potentials' };
  var synapse = { href: '/alevel/#catchup-a6-synapse', label: 'Learn: synaptic transmission' };
  var summation = { href: '/alevel/#catchup-a6-summation', label: 'Learn: summation' };

  window.NARAJOS_IP = {
    id: 'alevel/neural-evidence',
    title: 'Nerve impulses and synapses',
    time: 'about 35 to 45 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: synapse,
    back: { href: '/alevel/#topic-a6', label: 'Return to Topic 6: Responses and homeostasis' },
    next: { practice: { href: '/alevel/#challenge-a6-synapse', label: 'Challenge: synapses' } },
    questions: [
      { n: 1, model: [
        '**Sodium ions are actively transported out** and **potassium ions are actively transported in**.',
        'The membrane is **more permeable to potassium ions than to sodium ions**, so **more potassium ions diffuse out than sodium ions diffuse in**.',
        '**Myelin provides electrical insulation**.',
        'In a myelinated axon, **depolarisation happens only at the nodes of Ranvier** (saltatory conduction).',
        'In a non-myelinated axon, **depolarisation happens along the whole length**, which takes longer.'
      ], parts: [
        { id: '1a', marks: 3, learn: resting, ask: 'Name the ion each time. Two things matter: what the pump does, and how permeable the membrane is.', points: [
          'Sodium ions are actively transported out and potassium ions are actively transported in',
          'Membrane is more permeable to potassium ions than to sodium ions',
          'So more potassium ions diffuse out than sodium ions diffuse in'
        ] },
        { id: '1b', marks: 3, learn: speed, ask: 'This compares two axons, so say what happens in both. An answer about myelin alone is only part of it.', points: [
          { short: 'Myelin provides electrical insulation', small: 'Reject: “thermal insulation”.' },
          'In a myelinated axon, depolarisation happens only at the nodes of Ranvier (saltatory conduction)',
          'In a non-myelinated axon, depolarisation happens along the whole length'
        ] }
      ] },
      { n: 2, model: [
        '{one} − (−70) = **{change} mV**',
        'With 2 ms, the second stimulus arrives **before the potential returns to resting potential**. **More sodium ions enter in a short time**. This is **temporal summation**.',
        'The potential ({two} mV) **did not reach the threshold** (−55 mV).',
        'Action potentials are **all-or-nothing**. Once the threshold is reached, every action potential is **the same size**.'
      ], parts: [
        { id: '2a', marks: 1, learn: summation, points: [{ short: '{change} (mV)', small: 'Accept: +{change}. Reject: −{change}, because the potential becomes less negative.' }] },
        { id: '2b', marks: 3, learn: summation, ask: 'Only the time gap is different, so explain what a short gap allows. Name the type of summation.', points: [
          'With 2 ms, the second stimulus arrives before the potential returns to resting potential',
          'So more sodium ions enter in a short time',
          'Temporal summation'
        ] },
        { id: '2c', marks: 1, learn: summation, points: ['The potential ({two} mV) did not reach the threshold (−55 mV)'] },
        { id: '2d', marks: 2, learn: action, points: [
          'Action potentials are all-or-nothing',
          'Once the threshold is reached, every action potential is the same size'
        ] }
      ] },
      { n: 3, model: [
        '**Calcium ion channels open** and **calcium ions enter** the presynaptic neurone.',
        '**Vesicles fuse with the presynaptic membrane** and release **acetylcholine**, which **diffuses across the synaptic cleft**.',
        'Acetylcholine **binds to receptors on the postsynaptic membrane**. **Sodium ions enter** the postsynaptic neurone, which causes depolarisation.',
        'With the drug, **less acetylcholine is broken down**, so it **stays in the synaptic cleft and keeps binding to receptors**. **More sodium ions enter**, so more action potentials are produced.',
        'Chloride ions make the inside of the neurone **more negative** (hyperpolarised). **More sodium ions are needed**, so depolarisation is **less likely to reach threshold**.'
      ], parts: [
        { id: '3a', marks: 5, learn: synapse, ask: 'The question gives you the start and the end. Fill in every step between them, in order, and name each ion.', points: [
          'Calcium ion channels open and calcium ions enter the presynaptic neurone',
          { short: 'Vesicles fuse with the presynaptic membrane and release acetylcholine', small: 'Reject: “release vesicles”.' },
          'Acetylcholine diffuses across the synaptic cleft',
          { short: 'Acetylcholine binds to receptors on the postsynaptic membrane', small: 'Reject: “active site”.' },
          'Sodium ions enter the postsynaptic neurone'
        ] },
        { id: '3b', marks: 3, learn: synapse, ask: 'Start with what the enzyme normally does. Then say what changes when it is inhibited, as far as the action potentials.', points: [
          'Less acetylcholine is broken down',
          { short: 'So acetylcholine keeps binding to receptors for longer', small: 'Accept: “stays bound to receptors for longer”.' },
          'More sodium ions enter, so more action potentials are produced'
        ] },
        { id: '3c', marks: 3, learn: summation, ask: 'Chloride ions are negative, so begin with the potential. Then link this to threshold.', points: [
          'The inside of the neurone becomes more negative (hyperpolarised)',
          'More sodium ions are needed to reach threshold',
          'So depolarisation is less likely to reach threshold'
        ] }
      ] }
    ]
  };
})();
