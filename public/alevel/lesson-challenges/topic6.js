/* Topic 6 lesson Challenges (17 December 2026). Each set uses only its own lesson,
   earlier lessons and GCSE knowledge. Data marked simulated are invented for practice. */
(function () {
  'use strict';
  const C = window.ALevelLessonChallenges;
  if (!C) return;
  const {marks, table} = C;
  const arcFig = C.figure('rf-fig', 'Diagram of a withdrawal reflex arc. A candle flame (stimulus) is near a fingertip, where a receptor sits at the end of a sensory neurone. The sensory neurone, with its cell body on a side branch, runs into the spinal cord and meets a short relay neurone at a synapse. The relay neurone meets a motor neurone at a second synapse. The motor neurone runs out of the spinal cord to a muscle, the effector.', '0 0 300 292',
    '<rect x="130" y="26" width="84" height="146" fill="#f3eef7"/><path d="M130 26V172M214 26V172" stroke="#a58bb8" stroke-width="1.5" stroke-dasharray="5 4"/>' +
    '<text x="172" y="18" font-size="14" fill="#000" text-anchor="middle">spinal cord</text>' +
    '<rect x="14" y="34" width="28" height="76" rx="14" fill="#fff" stroke="#555" stroke-width="1.5"/>' +
    '<path d="M28 114Q36 124 28 134Q20 124 28 114Z" fill="#f2a65a" stroke="#c0392b"/>' +
    '<rect x="21" y="138" width="14" height="34" fill="#fff" stroke="#555" stroke-width="1.5"/><path d="M28 134V138" stroke="#555" stroke-width="1.5"/>' +
    '<path d="M28 98V64H176V76" stroke="#3b6fb6" stroke-width="2.6" fill="none"/>' +
    '<path d="M84 64V76" stroke="#3b6fb6" stroke-width="2"/><circle cx="84" cy="81" r="6" fill="#dbe7f5" stroke="#3b6fb6" stroke-width="2"/><circle cx="84" cy="81" r="2" fill="#3b6fb6"/>' +
    '<circle cx="28" cy="98" r="4" fill="#3b6fb6"/><circle cx="176" cy="79" r="3.2" fill="#3b6fb6"/>' +
    '<circle cx="186" cy="92" r="6" fill="#ece3f5" stroke="#7d5ba6" stroke-width="2"/><path d="M186 98V134" stroke="#7d5ba6" stroke-width="2.6"/><circle cx="186" cy="136" r="3.2" fill="#7d5ba6"/>' +
    '<circle cx="186" cy="152" r="7" fill="#f6dcd6" stroke="#c0392b" stroke-width="2"/>' +
    '<path d="M179 152H132Q116 152 116 168V220" stroke="#c0392b" stroke-width="2.6" fill="none"/><circle cx="116" cy="222" r="3.2" fill="#c0392b"/>' +
    '<ellipse cx="96" cy="238" rx="60" ry="14" fill="#e7b5ad" stroke="#c96f63" stroke-width="2"/><path d="M52 234H142M50 240H144" stroke="#c96f63" stroke-width="1"/>' +
    '<path d="M31 98L47 102" stroke="#000" stroke-width="1.1"/><text x="50" y="106" font-size="14" fill="#000" text-anchor="start">receptor</text>' +
    '<path d="M33 126L47 128" stroke="#000" stroke-width="1.1"/><text x="50" y="132" font-size="14" fill="#000" text-anchor="start">stimulus</text>' +
    '<text x="80" y="34" font-size="14" fill="#000" text-anchor="middle">sensory</text><text x="80" y="50" font-size="14" fill="#000" text-anchor="middle">neurone</text><path d="M80 54V63" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M183 84L217 80" stroke="#000" stroke-width="1.1"/><text x="222" y="85" font-size="14" fill="#000" text-anchor="start">synapse</text>' +
    '<path d="M192 94L217 100" stroke="#000" stroke-width="1.1"/><text x="222" y="104" font-size="14" fill="#000" text-anchor="start">relay</text><text x="222" y="120" font-size="14" fill="#000" text-anchor="start">neurone</text>' +
    '<path d="M186 141L217 142" stroke="#000" stroke-width="1.1"/><text x="222" y="146" font-size="14" fill="#000" text-anchor="start">synapse</text>' +
    '<path d="M116 196L106 196" stroke="#000" stroke-width="1.1"/><text x="102" y="200" font-size="14" fill="#000" text-anchor="end">motor</text><text x="102" y="216" font-size="14" fill="#000" text-anchor="end">neurone</text>' +
    '<text x="96" y="284" font-size="14" fill="#000" text-anchor="middle">muscle (effector)</text>',
    'Simplified. Not to scale.', '20rem');
  const retinaFig = id => C.figure(id, 'Diagram comparing connections in the retina. On the left, four rods all connect to a single bipolar neurone, which sends one fibre to the optic nerve. On the right, each of three cones connects to its own bipolar neurone, so there are three fibres to the optic nerve.', '0 0 300 224',
    '<path d="M37 78L70 113" stroke="#7d5ba6" stroke-width="2"/><rect x="31" y="26" width="12" height="52" rx="6" fill="#9fc3e6" stroke="#4d6f8f"/>' +
    '<path d="M59 78L70 113" stroke="#7d5ba6" stroke-width="2"/><rect x="53" y="26" width="12" height="52" rx="6" fill="#9fc3e6" stroke="#4d6f8f"/>' +
    '<path d="M81 78L70 113" stroke="#7d5ba6" stroke-width="2"/><rect x="75" y="26" width="12" height="52" rx="6" fill="#9fc3e6" stroke="#4d6f8f"/>' +
    '<path d="M103 78L70 113" stroke="#7d5ba6" stroke-width="2"/><rect x="97" y="26" width="12" height="52" rx="6" fill="#9fc3e6" stroke="#4d6f8f"/>' +
    '<circle cx="70" cy="122" r="9" fill="#ece3f5" stroke="#7d5ba6" stroke-width="2"/><path d="M70 131V176" stroke="#7d5ba6" stroke-width="2.4"/>' +
    '<path d="M165 78L172 28L179 78Z" fill="#f2c590" stroke="#b07d3a"/><path d="M172 78V113" stroke="#7d5ba6" stroke-width="2"/><circle cx="172" cy="122" r="9" fill="#ece3f5" stroke="#7d5ba6" stroke-width="2"/><path d="M172 131V176" stroke="#7d5ba6" stroke-width="2.4"/>' +
    '<path d="M210 78L217 28L224 78Z" fill="#f2c590" stroke="#b07d3a"/><path d="M217 78V113" stroke="#7d5ba6" stroke-width="2"/><circle cx="217" cy="122" r="9" fill="#ece3f5" stroke="#7d5ba6" stroke-width="2"/><path d="M217 131V176" stroke="#7d5ba6" stroke-width="2.4"/>' +
    '<path d="M255 78L262 28L269 78Z" fill="#f2c590" stroke="#b07d3a"/><path d="M262 78V113" stroke="#7d5ba6" stroke-width="2"/><circle cx="262" cy="122" r="9" fill="#ece3f5" stroke="#7d5ba6" stroke-width="2"/><path d="M262 131V176" stroke="#7d5ba6" stroke-width="2.4"/>' +
    '<text x="70" y="16" font-size="14" fill="#000" text-anchor="middle">rods</text>' +
    '<text x="217" y="16" font-size="14" fill="#000" text-anchor="middle">cones</text>' +
    '<text x="84" y="118" font-size="14" fill="#000" text-anchor="start">bipolar</text>' +
    '<text x="84" y="134" font-size="14" fill="#000" text-anchor="start">neurone</text>' +
    '<text x="70" y="196" font-size="14" fill="#000" text-anchor="middle">one fibre to</text>' +
    '<text x="70" y="212" font-size="14" fill="#000" text-anchor="middle">the optic nerve</text>' +
    '<text x="217" y="196" font-size="14" fill="#000" text-anchor="middle">three fibres to</text>' +
    '<text x="217" y="212" font-size="14" fill="#000" text-anchor="middle">the optic nerve</text>',
    'Simplified: in the retina many more rods share one bipolar neurone.', '20rem');
  const loopFig = C.figure('lp-fig', 'Diagram of a loop of Henle passing from the cortex down into the medulla. Water leaves the descending limb. Sodium ions are moved out of the ascending limb into the medulla.', '0 0 300 250',
    '<rect x="0" y="0" width="300" height="74" fill="#f7f1e3"/><rect x="0" y="74" width="300" height="176" fill="#efe1c2"/>' +
    '<path d="M104 10V195Q104 222 129 222Q154 222 154 195V10" stroke="#b39c6e" stroke-width="10" fill="none"/>' +
    '<path d="M96 116H58" stroke="#3b6fb6" stroke-width="2" marker-end="url(#lp-arr-b)"/><path d="M96 166H58" stroke="#3b6fb6" stroke-width="2" marker-end="url(#lp-arr-b)"/>' +
    '<path d="M162 116H200" stroke="#c0392b" stroke-width="2" marker-end="url(#lp-arr-r)"/><path d="M162 166H200" stroke="#c0392b" stroke-width="2" marker-end="url(#lp-arr-r)"/>' +
    '<defs><marker id="lp-arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3b6fb6"/></marker><marker id="lp-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c0392b"/></marker></defs>' +
    '<text x="52" y="121" font-size="14" fill="#000" text-anchor="end">water</text>' +
    '<text x="52" y="171" font-size="14" fill="#000" text-anchor="end">water</text>' +
    '<text x="206" y="121" font-size="14" fill="#000" text-anchor="start">Na⁺</text>' +
    '<text x="206" y="171" font-size="14" fill="#000" text-anchor="start">Na⁺</text>' +
    '<text x="294" y="64" font-size="14" fill="#000" text-anchor="end">cortex</text>' +
    '<text x="294" y="242" font-size="14" fill="#000" text-anchor="end">medulla</text>' +
    '<path d="M100 32L90 32" stroke="#000" stroke-width="1.1"/><text x="86" y="22" font-size="14" fill="#000" text-anchor="end">descending</text><text x="86" y="38" font-size="14" fill="#000" text-anchor="end">limb</text>' +
    '<path d="M158 32L168 32" stroke="#000" stroke-width="1.1"/><text x="172" y="22" font-size="14" fill="#000" text-anchor="start">ascending</text><text x="172" y="38" font-size="14" fill="#000" text-anchor="start">limb</text>',
    'Simplified. Not to scale.', '20rem');

  /* Reflex arcs */
  C.add('a6', 'reflex', {
    teaching: '<p>A simple reflex is a rapid, automatic response that protects the body. A reflex arc has a sensory neurone, a relay neurone in the central nervous system (spinal cord for many reflexes; brain for the pupil and blink reflexes) and a motor neurone: stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response. Reflexes are fast because few synapses are involved; synaptic transmission is slower than conduction along an axon. No conscious decision is needed.</p>',
    tasks: [
      {id: 'rf-order', title: 'The reflex pathway', intro: '<p>A finger touches a hot pan and the arm pulls away.</p>', prompt: 'Which is the correct pathway?', kind: 'choice',
        choices: [['right', 'Receptor → sensory neurone → relay neurone → motor neurone → effector'], ['w1', 'Receptor → motor neurone → relay neurone → sensory neurone → effector'], ['w2', 'Effector → sensory neurone → relay neurone → receptor'], ['w3', 'Receptor → relay neurone → sensory neurone → effector']], answer: 'right',
        hints: ['Sensory neurones carry impulses from receptors.'], correct: 'Receptor → sensory → relay (in the spinal cord) → motor neurone → effector (muscle).', retry: 'Motor neurones carry impulses to effectors.', model: 'Receptor → sensory → relay → motor → effector.'},
      {id: 'rf-effector', title: 'Name the effector', intro: '<p>In the withdrawal reflex, the arm is pulled away from the pan.</p>', prompt: 'What is the effector?', kind: 'choice',
        choices: [['muscle', 'A muscle in the arm (biceps)'], ['skin', 'Temperature receptors in the skin'], ['spinal', 'The spinal cord'], ['brain', 'The brain']], answer: 'muscle',
        hints: ['The effector carries out the response.'], correct: 'A muscle contracts to pull the arm away.', retry: 'Receptors detect; effectors respond.', model: 'An arm muscle.'},
      {id: 'rf-time', title: 'Time across synapses', intro: '<p>In a reflex, an impulse travels 1.2 m along axons at 60 m s⁻¹ and crosses 2 synapses, each taking 0.5 ms.</p>', prompt: 'Calculate the total time in milliseconds.', kind: 'number', answer: 21, tolerance: 0.001, unitLabel: 'ms',
        hints: ['1.2 ÷ 60 s, then convert; add 2 × 0.5 ms.'], correct: '1.2 ÷ 60 = 0.020 s = 20 ms; plus 1 ms for synapses = 21 ms.', retry: 'Convert seconds to milliseconds before adding.', model: '21 ms.'},
      {id: 'rf-fast', title: 'Why so fast?', intro: `<p>The diagram shows the pathway of a withdrawal reflex.</p>${arcFig}<p>A reflex response takes about 30 ms; a decision to catch a ball takes about 200 ms.</p>`, prompt: 'Explain why a reflex is faster. (2 marks)', kind: 'written',
        hints: ['Count synapses; think about conscious thought.'],
        criteria: marks(['Few synapses / only three neurones, and synaptic transmission is slower than conduction along axons.', 'No conscious decision / the impulse does not go through the decision-making parts of the brain.']),
        model: 'A reflex arc has only three neurones and two synapses, and crossing synapses is slow compared with conduction along axons. No conscious decision is needed, whereas catching a ball involves many more synapses in the brain.'},
      {id: 'rf-blink', title: 'The blink reflex', intro: '<p>A puff of air on the eye causes blinking.</p>', prompt: 'Where is the relay neurone in this reflex?', kind: 'choice',
        choices: [['brain', 'In the brain'], ['spinal', 'In the spinal cord'], ['eye', 'In the eye'], ['eyelid', 'In the eyelid muscle']], answer: 'brain',
        hints: ['Some reflexes pass through the brain.'], correct: 'The blink and pupil reflexes have relay neurones in the brain, but are still automatic.', retry: 'Not all relay neurones are in the spinal cord.', model: 'In the brain.'},
      {id: 'rf-protect', title: 'Why have reflexes?', intro: '<p>A reflex happens without conscious thought.</p>', prompt: 'Explain why this is an advantage. (2 marks)', kind: 'written',
        hints: ['Think about speed and harm.'],
        criteria: marks(['The response is rapid / automatic.', 'It protects the body from damage (e.g. burning) before the brain has time to decide.']),
        model: 'Because no conscious decision is needed, the response is very fast and automatic. This protects the body, for example removing the hand from a hot pan before serious damage is done.'},
      {id: 'rf-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “All reflexes are controlled by the spinal cord, and the brain is never involved.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Use the examples from the lesson.'],
        criteria: marks(['For: many reflexes, such as withdrawal, have relay neurones in the spinal cord.', 'Against: the pupil and blink reflexes have relay neurones in the brain.', 'Reflexes are still automatic / involuntary even when the brain is involved; the brain may also be informed of spinal reflexes.'], 'Any three.'),
        model: 'Many reflexes, such as withdrawing a hand, do pass through the spinal cord. But the pupil and blink reflexes have relay neurones in the brain. These are still reflexes because they are automatic, so the statement is wrong.'}
    ]
  });

  /* Rods and cones */
  C.add('a6', 'eye', {
    teaching: '<p>Rods and cones are photoreceptors with different pigments and connections. Many rods connect to one neurone (retinal convergence): generator potentials summate, so threshold is reached in dim light (high sensitivity, low visual acuity, black-and-white vision). In a simplified foveal pathway, individual cones have separate connections, preserving detail (high visual acuity) but needing brighter light. Three types of cone respond to different wavelengths, giving colour vision; cones are concentrated at the fovea.</p>',
    tasks: [
      {id: 'ey-dim', title: 'Seeing in dim light', intro: '<p>At night, you can see shapes but not colours.</p>', prompt: 'Which photoreceptors are mainly responsible?', kind: 'choice',
        choices: [['rods', 'Rods'], ['cones', 'Cones'], ['both', 'Rods and cones equally'], ['none', 'Neither']], answer: 'rods',
        hints: ['Which give black-and-white vision with high sensitivity?'], correct: 'Rods are sensitive in dim light and give black-and-white vision.', retry: 'Cones give colour vision in bright light.', model: 'Rods.'},
      {id: 'ey-summation', title: 'Why rods are sensitive', intro: `<p>The diagram shows how rods and cones connect to bipolar neurones.</p>${retinaFig('ey-sum-fig')}<p>In one region, twelve rods connect to one bipolar neurone. Each rod produces a small generator potential in dim light.</p>`, prompt: 'Explain why this arrangement allows rods to detect dim light. (2 marks)', kind: 'written',
        hints: ['What happens when several small potentials combine?'],
        criteria: marks(['Generator potentials from several rods summate in the one neurone.', 'So the threshold is reached / an action potential is produced even when each rod receives little light.']),
        model: 'Several rods share one neurone, so their small generator potentials add together (summation). Together they reach the threshold, producing an action potential even in dim light.'},
      {id: 'ey-acuity', title: 'Visual acuity', intro: `<p>The diagram shows how rods and cones connect to bipolar neurones.</p>${retinaFig('ey-acu-fig')}<p>Two points of light fall on two neighbouring cones at the fovea.</p>`, prompt: 'Why can the two points be seen as separate?', kind: 'choice',
        choices: [['sep', 'Each cone sends a separate signal, so the brain receives two impulses'], ['sum', 'Their signals summate into one'], ['rods', 'Rods are needed to separate them'], ['colour', 'Only colour lets them be separated']], answer: 'sep',
        hints: ['Compare separate connections with convergence.'], correct: 'Separate connections keep the signals apart, giving high visual acuity.', retry: 'Summation would merge the signals.', model: 'Separate signals from each cone.'},
      {id: 'ey-density', title: 'Count the cones', intro: '<p>At the fovea there are about 150,000 cones per mm². The fovea has an area of about 1.2 mm².</p>', prompt: 'Estimate the number of cones in the fovea.', kind: 'number', answer: 180000, tolerance: 0, unitLabel: 'cones',
        hints: ['150,000 × 1.2.'], correct: '150,000 × 1.2 = 180,000 cones.', retry: 'Multiply density by area.', model: '180,000.'},
      {id: 'ey-colour', title: 'Colour vision', intro: '<p>A light stimulates red-sensitive and green-sensitive cones equally, and blue-sensitive cones very little.</p>', prompt: 'Why can we see a colour that is not red or green?', kind: 'choice',
        choices: [['three', 'The brain interprets the combination of responses from the three cone types'], ['rods', 'Rods detect yellow'], ['one', 'There is a separate cone for every colour'], ['none', 'We cannot see any other colours']], answer: 'three',
        hints: ['There are only three types of cone.'], correct: 'The brain interprets the relative stimulation of the three cone types as many colours, here yellow.', retry: 'There are only three cone types.', model: 'The brain combines the three responses.'},
      {id: 'ey-ratio', title: 'Convergence', intro: '<p>In one region of the retina, 120 million rods connect to 1 million neurones in the optic nerve.</p>', prompt: 'What is the mean number of rods per neurone?', kind: 'number', answer: 120, tolerance: 0, unitLabel: 'rods',
        hints: ['120 ÷ 1.'], correct: '120,000,000 ÷ 1,000,000 = 120 rods per neurone.', retry: 'Divide the rods by the neurones.', model: '120.'},
      {id: 'ey-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Cones are better than rods because they give colour and detail.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Better for what conditions?'],
        criteria: marks(['For: cones give colour vision and high visual acuity.', 'Against: cones need bright light; rods are much more sensitive in dim light because of convergence and summation.', 'Each suits different conditions, so neither is simply “better”.']),
        model: 'Cones do give colour vision and high acuity, but only in bright light. Rods, with many converging on one neurone, are far more sensitive in dim light. Each type suits different conditions, so neither is simply better.'}
    ]
  });

  /* Conducting tissue of the heart: walls soft red, conducting tissue soft blue, black labels. */
  const heartFig = (id) => C.figure(id, 'Simplified front view of the heart. The SAN is in the wall of the right atrium. A band of non-conducting tissue separates the atria from the ventricles. The AVN sits at the base of the septum between the atria, the bundle of His runs down the septum, and the Purkyne tissue spreads from the apex up the ventricle walls.', '0 0 300 200',
    '<g transform="translate(76 22) scale(0.667) translate(-110 -20)">' +
    '<path d="M110 40Q110 20 140 20H260Q290 20 290 40V120Q290 200 200 280Q110 200 110 120Z" fill="#f6dcd6" stroke="#c96f63" stroke-width="4"/>' +
    '<path d="M200 22V252" stroke="#c96f63" stroke-width="4"/>' +
    '<rect x="112" y="112" width="176" height="9" fill="#b8b8b8"/>' +
    '<ellipse cx="136" cy="42" rx="10" ry="7" fill="#5b8fd0"/><ellipse cx="194" cy="104" rx="9" ry="6.5" fill="#5b8fd0"/>' +
    '<path d="M194 108L199 124V255" stroke="#5b8fd0" stroke-width="5.5" fill="none"/>' +
    '<path d="M199 255Q160 240 146 196M199 255Q240 240 254 196" stroke="#5b8fd0" stroke-width="3.8" fill="none"/>' +
    '</g>' +
    '<path d="M88 37L72 37" stroke="#000" stroke-width="1.1"/><text x="68" y="42" font-size="14" fill="#000" text-anchor="end">SAN</text>' +
    '<path d="M80 70L72 70" stroke="#000" stroke-width="1.1"/><text x="68" y="66" font-size="14" fill="#000" text-anchor="end">right</text><text x="68" y="82" font-size="14" fill="#000" text-anchor="end">atrium</text>' +
    '<path d="M82 123L72 123" stroke="#000" stroke-width="1.1"/><text x="68" y="119" font-size="14" fill="#000" text-anchor="end">right</text><text x="68" y="135" font-size="14" fill="#000" text-anchor="end">ventricle</text>' +
    '<path d="M137 76L200 66" stroke="#000" stroke-width="1.1"/><text x="204" y="71" font-size="14" fill="#000" text-anchor="start">AVN</text>' +
    '<path d="M194 86L200 86" stroke="#000" stroke-width="1.1"/><text x="204" y="91" font-size="14" fill="#000" text-anchor="start">non-conducting</text><text x="204" y="107" font-size="14" fill="#000" text-anchor="start">tissue</text>' +
    '<path d="M137 130L200 130" stroke="#000" stroke-width="1.1"/><text x="204" y="135" font-size="14" fill="#000" text-anchor="start">bundle of His</text>' +
    '<path d="M171 147L200 160" stroke="#000" stroke-width="1.1"/><text x="204" y="165" font-size="14" fill="#000" text-anchor="start">Purkyne tissue</text>',
    'The right side of the heart is on the left of the diagram. Not to scale.', '20rem');

  /* Myogenic stimulation of the heart */
  C.add('a6', 'heartrate', {
    teaching: '<p>Cardiac muscle is myogenic: it contracts without nervous stimulation. The sinoatrial node (SAN) in the right atrium wall sends a wave of electrical activity across the atria, which contract. Non-conducting tissue stops it passing straight to the ventricles; the atrioventricular node (AVN) delays it so the atria finish contracting. The wave passes down the bundle of His and the Purkyne tissue, so the ventricles contract from the apex upwards.</p>',
    tasks: [
      {id: 'hr-san', title: 'The pacemaker', intro: '<p>A heart transplanted into a patient keeps beating, even though its nerves were cut.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['myo', 'Cardiac muscle is myogenic: the SAN starts each beat'], ['brain', 'The brain sends impulses through the blood'], ['valves', 'The valves make it beat'], ['avn', 'The AVN is controlled by the spinal cord']], answer: 'myo',
        hints: ['Does cardiac muscle need nerves to contract?'], correct: 'Cardiac muscle is myogenic; the SAN generates each wave of excitation.', retry: 'Nerves only change the rate.', model: 'It is myogenic.'},
      {id: 'hr-order', title: 'Order of excitation', intro: `${heartFig('hr-fig')}<p>A wave of electrical activity passes through the heart.</p>`, prompt: 'Which is the correct order?', kind: 'choice',
        choices: [['right', 'SAN → atria → AVN → bundle of His → Purkyne tissue'], ['w1', 'AVN → SAN → atria → Purkyne tissue'], ['w2', 'SAN → bundle of His → atria → AVN'], ['w3', 'Purkyne tissue → bundle of His → AVN → SAN']], answer: 'right',
        hints: ['It starts in the right atrium.'], correct: 'SAN, across the atria, delayed at the AVN, down the bundle of His and through the Purkyne tissue.', retry: 'The AVN comes after the atria.', model: 'SAN → atria → AVN → bundle of His → Purkyne tissue.'},
      {id: 'hr-delay', title: 'Why the delay?', intro: '<p>The AVN delays the wave by about 0.1 s.</p>', prompt: 'Explain why this delay is important. (2 marks)', kind: 'written',
        hints: ['What must happen before the ventricles contract?'],
        criteria: marks(['The atria finish contracting / emptying blood into the ventricles.', 'Before the ventricles contract, so the ventricles are full.']),
        model: 'The delay lets the atria finish contracting and emptying blood into the ventricles before the ventricles contract, so the ventricles are filled first.'},
      {id: 'hr-apex', title: 'From the apex', intro: `${heartFig('hr-fig-apex')}<p>The Purkyne tissue carries the wave to the apex of the ventricles first.</p>`, prompt: 'Why is it useful that the ventricles contract from the apex upwards?', kind: 'choice',
        choices: [['squeeze', 'Blood is squeezed upwards towards the arteries'], ['valves', 'It opens the AV valves'], ['atria', 'It pushes blood back into the atria'], ['none', 'It makes no difference']], answer: 'squeeze',
        hints: ['Where do the arteries leave the ventricles?'], correct: 'Contracting from the bottom up pushes blood up and out into the aorta and pulmonary artery.', retry: 'The arteries leave at the top.', model: 'It squeezes blood up into the arteries.'},
      {id: 'hr-ecg', title: 'Time from SAN to ventricles', intro: '<p>On an ECG trace, the wave starts at the SAN at 0.00 s, reaches the AVN at 0.08 s, and the ventricles begin contracting at 0.20 s.</p>', prompt: 'How long, in seconds, is the wave between the AVN and the start of ventricular contraction?', kind: 'number', answer: 0.12, tolerance: 0.001, unitLabel: 's',
        hints: ['0.20 − 0.08.'], correct: '0.20 − 0.08 = 0.12 s, including the AVN delay.', retry: 'Subtract the two times.', model: '0.12 s.'},
      {id: 'hr-block', title: 'Heart block', intro: '<p>In complete heart block, the wave from the atria cannot reach the ventricles. The ventricles then beat at their own slower rate.</p>', prompt: 'Explain why the ventricles still beat. (2 marks)', kind: 'written',
        hints: ['Use the word myogenic.'],
        criteria: marks(['Cardiac muscle is myogenic, so it can contract without the wave from the SAN.', 'The ventricles (or the Purkyne tissue) generate their own impulses at a slower rate.']),
        model: 'Cardiac muscle is myogenic, so ventricular tissue can generate its own excitation without the SAN. It does so at a slower rate, so the ventricles still beat, but slowly.'},
      {id: 'hr-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “The non-conducting tissue between the atria and ventricles is useless, because it stops the electrical signal.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What would happen without it?'],
        criteria: marks(['It does stop the wave passing directly from atria to ventricles.', 'This forces the wave through the AVN, which delays it, so the atria contract first.', 'Without it, atria and ventricles would contract together, so the ventricles would not fill properly / blood would not be pumped efficiently.']),
        model: 'The tissue does stop the wave passing straight to the ventricles, but that is its purpose. It forces the wave through the AVN, which delays it so the atria contract first and fill the ventricles. Without it, atria and ventricles would contract together and pumping would be inefficient.'}
    ]
  });

  /* Neurones and the resting potential */
  C.add('a6', 'resting', {
    teaching: '<p>A myelinated motor neurone has a cell body, dendrites and a long axon with a myelin sheath made by Schwann cells, with gaps called nodes of Ranvier. At rest, the inside of the axon is about −70 mV relative to the outside: the membrane is polarised. The sodium–potassium pump actively transports 3 Na⁺ out for every 2 K⁺ in. The membrane is more permeable to K⁺, so K⁺ diffuses back out; Na⁺ cannot easily diffuse back in.</p>',
    tasks: [
      {id: 'rs-value', title: 'Resting potential', intro: '<p>A microelectrode inside a resting axon measures the potential relative to the outside.</p>', prompt: 'What is a typical value?', kind: 'choice',
        choices: [['m70', '−70 mV'], ['p40', '+40 mV'], ['0', '0 mV'], ['m55', '−55 mV']], answer: 'm70',
        hints: ['The inside is negative at rest.'], correct: 'About −70 mV: the inside is negative compared with the outside.', retry: '+40 mV is the peak of an action potential.', model: '−70 mV.'},
      {id: 'rs-pump', title: 'The pump', intro: '<p>The sodium–potassium pump uses ATP.</p>', prompt: 'How many sodium ions are moved out for every two potassium ions moved in?', kind: 'number', answer: 3, tolerance: 0, unitLabel: 'Na⁺',
        hints: ['More positive charge leaves than enters.'], correct: '3 Na⁺ out for every 2 K⁺ in.', retry: 'Think about the 3:2 ratio.', model: '3.'},
      {id: 'rs-charge', title: 'Net charge per cycle', intro: '<p>Each cycle of the pump moves 3 Na⁺ out and 2 K⁺ in.</p>', prompt: 'After 100 cycles, how many more positive charges have left the cell than entered?', kind: 'number', answer: 100, tolerance: 0, unitLabel: 'charges',
        hints: ['Net one positive charge out per cycle.'], correct: '(3 − 2) × 100 = 100 more positive charges out.', retry: 'Find the net movement per cycle first.', model: '100.'},
      {id: 'rs-explain', title: 'Explain the resting potential', intro: '<p>The inside of a resting axon is negative.</p>', prompt: 'Explain how the resting potential is maintained. (3 marks)', kind: 'written',
        hints: ['Use the pump and the different permeabilities.'],
        criteria: marks(['The sodium–potassium pump actively transports 3 Na⁺ out for 2 K⁺ in.', 'The membrane is more permeable to K⁺ (K⁺ channels open), so K⁺ diffuses back out.', 'The membrane is less permeable to Na⁺, so Na⁺ cannot diffuse back in; more positive ions are outside.']),
        model: 'The sodium–potassium pump moves 3 Na⁺ out for every 2 K⁺ in. Many K⁺ channels are open, so K⁺ diffuses back out, but the membrane is much less permeable to Na⁺, so it cannot diffuse back in. More positive ions are outside, so the inside is negative.'},
      {id: 'rs-myelin', title: 'Myelin', intro: '<p>Myelin wraps around parts of the axon.</p>', prompt: 'Which cells make the myelin sheath?', kind: 'choice',
        choices: [['schwann', 'Schwann cells'], ['dendrite', 'Dendrites'], ['relay', 'Relay neurones'], ['nodes', 'Nodes of Ranvier']], answer: 'schwann',
        hints: ['Nodes are the gaps between them.'], correct: 'Schwann cells wrap around the axon, forming the myelin sheath, with nodes of Ranvier between them.', retry: 'Nodes are gaps, not cells.', model: 'Schwann cells.'},
      {id: 'rs-cyanide', title: 'No ATP', intro: '<p>Cyanide stops ATP production in a neurone.</p>', prompt: 'Predict and explain what happens to the resting potential over time. (2 marks)', kind: 'written',
        hints: ['What does the pump need?'],
        criteria: marks(['The sodium–potassium pump needs ATP / stops working.', 'Ion gradients are no longer maintained, so the potential gradually moves towards 0 mV / the resting potential is lost.']),
        model: 'Without ATP the sodium–potassium pump stops. The Na⁺ and K⁺ gradients gradually run down, so the resting potential slowly becomes less negative and is eventually lost.'},
      {id: 'rs-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “The resting potential is negative only because the pump moves more Na⁺ out than K⁺ in.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Is the pump the only factor?'],
        criteria: marks(['For: the pump does move more positive ions out (3 Na⁺ for 2 K⁺).', 'Against: the membrane is much more permeable to K⁺, so K⁺ diffuses out, which is the main reason the inside is negative.', 'The membrane is less permeable to Na⁺, so Na⁺ does not leak back in; “only” is too strong.']),
        model: 'The pump does move 3 Na⁺ out for every 2 K⁺ in. But the membrane is also much more permeable to K⁺, so K⁺ diffuses out through open channels while Na⁺ cannot easily diffuse back in. Both factors matter, so “only” is wrong.'}
    ]
  });

  /* Action potentials */
  const traceFig = id => C.graph(id, 'Graph of membrane potential against time during one action potential. The potential is −70 mV at 0 ms, rises to −55 mV at 0.5 ms, then rises steeply to +40 mV at 1.0 ms. It falls steeply to −75 mV at 2.0 ms and returns to −70 mV by 3.0 ms.', {
    x: {label: 'Time / ms', min: 0, max: 3, step: 0.5, fmt: v => v.toFixed(1)}, y: {label: 'Membrane potential / mV', min: -80, max: 50, step: 10},
    series: [{points: [[0, -70], [0.25, -67], [0.5, -55], [0.75, -5], [1.0, 40], [1.25, 5], [1.5, -45], [2.0, -75], [2.5, -72], [3.0, -70]], colour: '#3b6fb6', marks: false}]
  }, 'Simulated data.');
  C.add('a6', 'actionpot', {
    teaching: '<p>A stimulus opens some sodium channels; Na⁺ diffuses in and the membrane depolarises. If threshold (about −55 mV) is reached, voltage-gated sodium channels open and the inside reaches about +40 mV. Sodium channels close and voltage-gated potassium channels open; K⁺ diffuses out (repolarisation), briefly hyperpolarising the membrane. Action potentials are all-or-nothing: a stronger stimulus produces more frequent action potentials, not bigger ones.</p>',
    tasks: [
      {id: 'ap-threshold', title: 'Threshold', intro: `<p>The graph shows the membrane potential of an axon during one action potential.</p>${traceFig('ap-threshold-fig')}`, prompt: 'At which time does the membrane reach threshold?', kind: 'choice',
        choices: [['05', '0.5 ms'], ['10', '1.0 ms'], ['20', '2.0 ms'], ['00', '0.0 ms']], answer: '05',
        hints: ['Threshold is about −55 mV.'], correct: 'At 0.5 ms the potential is −55 mV, the threshold.', retry: 'Find −55 mV on the graph.', model: '0.5 ms.'},
      {id: 'ap-change', title: 'Size of the change', intro: `<p>The graph shows the membrane potential of an axon during one action potential.</p>${traceFig('ap-change-fig')}`, prompt: 'By how many millivolts does the potential change from threshold to the peak?', kind: 'number', answer: 95, tolerance: 0, unitLabel: 'mV',
        hints: ['From −55 to +40.'], correct: '40 − (−55) = 95 mV.', retry: 'Subtracting a negative number adds.', model: '95 mV.'},
      {id: 'ap-hyper', title: 'Hyperpolarisation', intro: `<p>The graph shows the membrane potential of an axon during one action potential.</p>${traceFig('ap-hyper-fig')}`, prompt: 'Why is the potential −75 mV at 2.0 ms?', kind: 'choice',
        choices: [['k', 'Potassium channels are slow to close, so too many K⁺ ions diffuse out'], ['na', 'Too many Na⁺ ions diffuse in'], ['pump', 'The sodium–potassium pump has stopped'], ['thresh', 'The threshold has been reached again']], answer: 'k',
        hints: ['Which ion is still leaving?'], correct: 'Continued K⁺ movement out briefly makes the inside more negative than resting: hyperpolarisation.', retry: 'Na⁺ entry makes the inside positive.', model: 'Extra K⁺ diffuses out.'},
      {id: 'ap-explain', title: 'Explain depolarisation', intro: `<p>The graph shows the membrane potential of an axon during one action potential.</p>${traceFig('ap-explain-fig')}`, prompt: 'Explain the change in potential between 0.5 ms and 1.0 ms. (2 marks)', kind: 'written',
        hints: ['What opens at threshold?'],
        criteria: marks(['At threshold, voltage-gated sodium channels open.', 'Na⁺ diffuses in rapidly, so the inside becomes positive (to +40 mV).']),
        model: 'At threshold, many voltage-gated sodium channels open. Na⁺ floods into the axon by diffusion, so the inside becomes positive, reaching +40 mV.'},
      {id: 'ap-frequency', title: 'A stronger stimulus', intro: '<p>A weak stimulus above threshold produces 10 action potentials per second. A stronger stimulus is applied.</p>', prompt: 'What changes?', kind: 'choice',
        choices: [['freq', 'More action potentials per second, each the same size'], ['size', 'Each action potential becomes larger'], ['both', 'Both size and frequency increase'], ['none', 'Nothing changes']], answer: 'freq',
        hints: ['Action potentials are all-or-nothing.'], correct: 'Action potentials are all-or-nothing, so a stronger stimulus increases their frequency, not their size.', retry: 'Every action potential reaches the same peak.', model: 'Higher frequency, same size.'},
      {id: 'ap-subthreshold', title: 'Below threshold', intro: '<p>A small stimulus depolarises the membrane from −70 to −60 mV, then the potential returns to −70 mV.</p>', prompt: 'Explain why no action potential is produced. (2 marks)', kind: 'written',
        hints: ['Compare −60 mV with the threshold.'],
        criteria: marks(['−60 mV is below the threshold (−55 mV).', 'So not enough voltage-gated sodium channels open / no all-or-nothing response.']),
        model: 'The membrane only reaches −60 mV, which is below the threshold of about −55 mV. Not enough voltage-gated sodium channels open, so no action potential is produced.'},
      {id: 'ap-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “A painful burn feels worse than a mild one because each action potential is bigger.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['What is the all-or-nothing principle?'],
        criteria: marks(['Action potentials are all-or-nothing, so all are the same size.', 'A stronger stimulus produces more frequent action potentials.', 'More receptors / neurones may also be stimulated; the brain interprets frequency as intensity, so the statement is wrong.'], 'Any three.'),
        model: 'The statement is wrong: action potentials are all-or-nothing, so they are all the same size. A worse burn produces more frequent action potentials, and may stimulate more receptors, which the brain interprets as stronger pain.'}
    ]
  });

  /* Speed of conduction and the refractory period */
  const speedData = table('Conduction speed in three axons', 'Speed / m s⁻¹ (approximate)', ['Axon', 'Diameter / µm', 'Myelinated?', 'Speed'], [['Squid giant axon', '500', 'No', '25'], ['Human motor neurone', '15', 'Yes', '90'], ['Human pain fibre', '1', 'No', '1']]);
  C.add('a6', 'speed', {
    teaching: '<p>Conduction is faster with myelination (saltatory conduction: action potentials are regenerated only at the nodes of Ranvier), a larger axon diameter and higher temperature (until proteins denature). After an action potential, voltage-gated sodium channels are inactivated: during the refractory period that patch cannot produce another action potential. This keeps impulses separate, makes them travel one way, and limits their maximum frequency.</p>',
    tasks: [
      {id: 'sp2-fast', title: 'Fastest axon', intro: speedData, prompt: 'Which axon conducts fastest?', kind: 'choice',
        choices: [['motor', 'The myelinated human motor neurone'], ['squid', 'The squid giant axon'], ['pain', 'The pain fibre'], ['same', 'They are the same']], answer: 'motor',
        hints: ['Read the speed column.'], correct: 'The myelinated motor neurone conducts at about 90 m s⁻¹.', retry: 'Look for the largest speed.', model: 'The human motor neurone.'},
      {id: 'sp2-myelin', title: 'Why myelin helps', intro: speedData, prompt: 'Explain why the motor neurone is faster than the squid axon even though it is much narrower. (2 marks)', kind: 'written',
        hints: ['Where are action potentials generated in a myelinated axon?'],
        criteria: marks(['The motor neurone is myelinated; action potentials occur only at the nodes of Ranvier.', 'The impulse jumps from node to node (saltatory conduction), which is faster than depolarising the whole membrane.']),
        model: 'The motor neurone is myelinated, so depolarisation only occurs at the nodes of Ranvier and the impulse jumps from node to node: saltatory conduction. This is faster than depolarising every part of the membrane, as in the unmyelinated squid axon.'},
      {id: 'sp2-time', title: 'Time to travel', intro: speedData, prompt: 'How long, in milliseconds, does an impulse take to travel 0.9 m along the human motor neurone?', kind: 'number', answer: 10, tolerance: 0.001, unitLabel: 'ms',
        hints: ['Time = distance ÷ speed.'], correct: '0.9 ÷ 90 = 0.01 s = 10 ms.', retry: 'Divide, then convert seconds to milliseconds.', model: '10 ms.'},
      {id: 'sp2-refractory', title: 'Maximum frequency', intro: '<p>The refractory period of an axon lasts 2 ms.</p>', prompt: 'What is the maximum number of action potentials per second?', kind: 'number', answer: 500, tolerance: 0, unitLabel: 'per second',
        hints: ['1 ÷ 0.002.'], correct: '1 s ÷ 0.002 s = 500 action potentials per second.', retry: 'Convert 2 ms to seconds.', model: '500.'},
      {id: 'sp2-oneway', title: 'One direction', intro: '<p>Local currents spread both ways from an action potential.</p>', prompt: 'Why does the impulse travel in only one direction along the axon?', kind: 'choice',
        choices: [['refr', 'The region behind is still in its refractory period, so it cannot produce another action potential'], ['myelin', 'Myelin blocks the backward current'], ['pump', 'The sodium–potassium pump pushes it forward'], ['k', 'Potassium ions push it forward']], answer: 'refr',
        hints: ['What state are the sodium channels behind the impulse in?'], correct: 'Sodium channels behind the impulse are inactivated (refractory), so a new action potential forms only ahead.', retry: 'Think about the refractory period.', model: 'The region behind is refractory.'},
      {id: 'sp2-temp', title: 'Temperature', intro: '<p>A frog’s nerves conduct faster at 25 °C than at 10 °C, but very high temperatures stop conduction.</p>', prompt: 'Explain both observations. (2 marks)', kind: 'written',
        hints: ['Think about diffusion and proteins.'],
        criteria: marks(['Higher temperature increases kinetic energy, so ions diffuse faster (and the pump works faster).', 'Very high temperatures denature the channel and pump proteins, so action potentials stop.']),
        model: 'At higher temperatures ions have more kinetic energy and diffuse faster, so conduction speeds up. At very high temperatures the channel and pump proteins denature, so action potentials can no longer be produced.'},
      {id: 'sp2-evaluate', title: 'Evaluate the claim', intro: speedData, prompt: 'A student concludes: “Diameter is the most important factor affecting conduction speed.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Compare the squid axon with the motor neurone.'],
        criteria: marks(['For: among unmyelinated axons, the wider squid axon (500 µm) is much faster than the pain fibre (1 µm).', 'Against: the narrower myelinated motor neurone (15 µm) is faster than the squid axon, so myelination has a larger effect.', 'Only three axons from different animals / approximate data / temperature not controlled.'], 'Any three.'),
        model: 'Diameter does matter: the wide squid axon is much faster than the thin pain fibre. But the motor neurone, only 15 µm wide, is faster than the 500 µm squid axon because it is myelinated, so myelination has the bigger effect here. With only three axons and temperatures not controlled, the conclusion is not supported.'}
    ]
  });

  /* Phosphocreatine and fibre types */
  const fibre = table('Two fibre types', 'Simulated measurements', ['Feature', 'Fibre X', 'Fibre Y'], [['Mitochondria per µm²', '0.8', '0.2'], ['Myoglobin / arbitrary units', '9', '2'], ['Time to fatigue / min', '60', '2']]);
  C.add('a6', 'fibres', {
    teaching: '<p>Phosphocreatine is stored in muscle fibres; its phosphate can be transferred to ADP to regenerate ATP rapidly, without directly needing oxygen. Slow twitch fibres contract slowly and resist fatigue: many mitochondria, abundant myoglobin and a rich capillary supply support aerobic respiration; posture muscles have many. Fast twitch fibres contract quickly, rely more on phosphocreatine and anaerobic ATP supply, and fatigue sooner.</p>',
    tasks: [
      {id: 'fb-which', title: 'Identify the fibre', intro: fibre, prompt: 'Which fibre is slow twitch?', kind: 'choice',
        choices: [['x', 'Fibre X'], ['y', 'Fibre Y'], ['both', 'Both'], ['neither', 'Neither']], answer: 'x',
        hints: ['Slow twitch fibres have many mitochondria and resist fatigue.'], correct: 'Fibre X has more mitochondria and myoglobin and takes 60 minutes to fatigue: slow twitch.', retry: 'Which fibre resists fatigue?', model: 'Fibre X.'},
      {id: 'fb-ratio', title: 'Compare mitochondria', intro: fibre, prompt: 'How many times more mitochondria per µm² does fibre X have than fibre Y?', kind: 'number', answer: 4, tolerance: 0.001, unitLabel: 'times',
        hints: ['0.8 ÷ 0.2.'], correct: '0.8 ÷ 0.2 = 4 times.', retry: 'Divide X by Y.', model: '4.'},
      {id: 'fb-pcr', title: 'Phosphocreatine', intro: '<p>In the first few seconds of a 100 m sprint, muscles rely on phosphocreatine.</p>', prompt: 'How does phosphocreatine help?', kind: 'choice',
        choices: [['adp', 'It transfers phosphate to ADP, regenerating ATP rapidly without oxygen'], ['o2', 'It carries oxygen to the muscle'], ['lact', 'It removes lactate'], ['glu', 'It is broken down to glucose']], answer: 'adp',
        hints: ['ATP is made from ADP and phosphate.'], correct: 'Phosphocreatine donates phosphate to ADP, regenerating ATP quickly; this does not directly need oxygen.', retry: 'Myoglobin stores oxygen, not phosphocreatine.', model: 'It regenerates ATP from ADP.'},
      {id: 'fb-posture', title: 'Posture muscles', intro: '<p>Muscles in the back that keep you upright have a high proportion of slow twitch fibres.</p>', prompt: 'Explain why. (2 marks)', kind: 'written',
        hints: ['How long must posture muscles work?'],
        criteria: marks(['Posture muscles contract for long periods / continuously.', 'Slow twitch fibres resist fatigue because aerobic respiration (many mitochondria, myoglobin, capillaries) supplies ATP steadily.']),
        model: 'Posture muscles must keep contracting for long periods. Slow twitch fibres resist fatigue because their many mitochondria, myoglobin and capillaries support aerobic respiration, giving a steady supply of ATP.'},
      {id: 'fb-pcr-time', title: 'How long does it last?', intro: '<p>A sprinter’s muscle contains phosphocreatine that can regenerate 80 mmol of ATP per kg. During a sprint, the muscle uses 8 mmol of ATP per kg each second.</p>', prompt: 'For how many seconds could phosphocreatine alone supply this ATP?', kind: 'number', answer: 10, tolerance: 0, unitLabel: 's',
        hints: ['80 ÷ 8.'], correct: '80 ÷ 8 = 10 seconds.', retry: 'Divide the store by the rate of use.', model: '10 s.'},
      {id: 'fb-myoglobin', title: 'Myoglobin', intro: fibre, prompt: 'Explain why fibre X has much more myoglobin than fibre Y. (2 marks)', kind: 'written',
        hints: ['What does myoglobin store?'],
        criteria: marks(['Myoglobin stores oxygen in the muscle.', 'Fibre X (slow twitch) relies on aerobic respiration, so needs a large oxygen supply.']),
        model: 'Myoglobin stores oxygen. Fibre X is a slow twitch fibre that relies on aerobic respiration, so it needs a large, steady supply of oxygen.'},
      {id: 'fb-evaluate', title: 'Evaluate the claim', intro: `${fibre}<p>Elite marathon runners have about 80% slow twitch fibres in their leg muscles; elite sprinters have about 25%.</p>`, prompt: 'A student says: “Training changes fast fibres into slow fibres, which is why marathon runners have more slow fibres.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Do the data show cause?'],
        criteria: marks(['The data show a correlation: marathon runners have a higher proportion of slow twitch fibres.', 'It does not show training caused it; people with more slow fibres may be more successful at / choose endurance events (inherited differences).', 'No data before and after training are given; muscles contain mixtures and some fast fibres have high aerobic capacity.'], 'Any three.'),
        model: 'Marathon runners do have more slow twitch fibres (80% compared with 25%), but this is a correlation. People born with more slow fibres may simply do better at endurance events. Without measurements before and after training, the data cannot show that training changes fibre type.'}
    ]
  });

  /* Principles of homeostasis */
  C.add('a6', 'homeo', {
    teaching: '<p>Homeostasis involves control systems that keep the internal environment within restricted limits. Core temperature and blood pH must be stable because they affect enzymes; blood glucose must be stable to supply respiration and keep a stable water potential. Negative feedback restores a system to its original level; separate mechanisms for changes in each direction give more control. Positive feedback amplifies a change, for example more sodium channels opening during an action potential.</p>',
    tasks: [
      {id: 'ho-neg', title: 'Negative feedback', intro: '<p>Body temperature rises during exercise; sweating increases and temperature falls back.</p>', prompt: 'What type of control is this?', kind: 'choice',
        choices: [['neg', 'Negative feedback'], ['pos', 'Positive feedback'], ['reflex', 'A simple reflex only'], ['none', 'No control']], answer: 'neg',
        hints: ['The change is reversed.'], correct: 'The response reverses the change, restoring the original level: negative feedback.', retry: 'Positive feedback makes the change bigger.', model: 'Negative feedback.'},
      {id: 'ho-pos', title: 'Positive feedback', intro: '<p>During an action potential, Na⁺ entering the axon causes more sodium channels to open.</p>', prompt: 'Why is this positive feedback?', kind: 'choice',
        choices: [['amp', 'The change (depolarisation) causes more of the same change'], ['restore', 'It restores the resting potential'], ['neg', 'It reduces the original change'], ['k', 'It opens potassium channels']], answer: 'amp',
        hints: ['Does the response increase or reduce the change?'], correct: 'Depolarisation opens more sodium channels, causing more depolarisation: the change is amplified.', retry: 'Positive feedback amplifies.', model: 'The change amplifies itself.'},
      {id: 'ho-enzyme', title: 'Why temperature matters', intro: `<p>An enzyme’s activity was measured at different temperatures (simulated).</p>${table('Enzyme activity and temperature', 'Relative activity / %', ['Temperature / °C', 'Activity'], [['33', '70'], ['37', '100'], ['41', '85'], ['45', '30']])}`, prompt: 'By how many percentage points does activity fall between 37 °C and 41 °C?', kind: 'number', answer: 15, tolerance: 0, unitLabel: 'percentage points',
        hints: ['100 − 85.'], correct: '100 − 85 = 15 percentage points.', retry: 'Subtract the 41 °C value from the 37 °C value.', model: '15.'},
      {id: 'ho-explain', title: 'Explain the fall', intro: `${table('Enzyme activity and temperature', 'Relative activity / %', ['Temperature / °C', 'Activity'], [['33', '70'], ['37', '100'], ['41', '85'], ['45', '30']])}`, prompt: 'Explain why it is important to keep core temperature close to 37 °C. (2 marks)', kind: 'written',
        hints: ['Use the table and what happens to enzymes.'],
        criteria: marks(['Enzyme activity is highest near 37 °C; below this, reactions are slower.', 'Above it, enzymes denature (active site changes shape), so activity falls sharply (30% at 45 °C).']),
        model: 'Enzymes work fastest near 37 °C. At lower temperatures reactions slow down, and at higher temperatures enzymes begin to denature, so activity falls sharply to 30% at 45 °C. Keeping temperature stable keeps metabolic reactions efficient.'},
      {id: 'ho-glucose', title: 'Why stable glucose?', intro: '<p>Blood glucose concentration is kept within narrow limits.</p>', prompt: 'Give two reasons why. (2 marks)', kind: 'written',
        hints: ['Respiration and water potential.'],
        criteria: marks(['Glucose is needed for respiration, so too little means cells cannot make enough ATP.', 'Glucose affects the water potential of the blood; too much would cause water to leave cells by osmosis.']),
        model: 'Cells need a steady supply of glucose for respiration. Glucose also affects the water potential of the blood: too high a concentration would draw water out of cells by osmosis.'},
      {id: 'ho-separate', title: 'Separate mechanisms', intro: '<p>The body has one mechanism to raise blood glucose and a different one to lower it.</p>', prompt: 'What is the advantage of separate mechanisms?', kind: 'choice',
        choices: [['control', 'A greater degree of control, in both directions'], ['cheap', 'It uses less energy'], ['pos', 'It allows positive feedback'], ['none', 'There is no advantage']], answer: 'control',
        hints: ['See the key points on negative feedback.'], correct: 'Having separate mechanisms for increases and decreases gives a greater degree of control.', retry: 'Think about control in each direction.', model: 'More control.'},
      {id: 'ho-evaluate', title: 'Evaluate the claim', intro: '<p>A student says: “Positive feedback is always harmful, because it moves the body away from normal.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Use the action potential example.'],
        criteria: marks(['For: positive feedback does amplify changes away from the starting level, which could be harmful if uncontrolled.', 'Against: in an action potential, positive feedback opens more sodium channels, producing a rapid, full depolarisation, which is useful.', 'It is followed by mechanisms that end it (sodium channels close / potassium channels open), so it is not always harmful.']),
        model: 'Positive feedback does amplify change, which could be harmful if it continued. But during an action potential it quickly opens more sodium channels, giving a rapid, full depolarisation, which is essential; it is then stopped as sodium channels close. So it is not always harmful.'}
    ]
  });

  /* Second messenger model */
  C.add('a6', 'secondmsg', {
    teaching: '<p>Adrenaline and glucagon cannot enter cells; they act by the second messenger model. The hormone binds to a specific receptor on a liver cell’s cell-surface membrane, activating adenylate cyclase. Adenylate cyclase converts ATP into cyclic AMP (cAMP), the second messenger. cAMP activates protein kinase, which activates a series of enzymes causing glycogenolysis.</p>',
    tasks: [
      {id: 'sm-order', title: 'Put the steps in order', intro: '<p>(P) cAMP activates protein kinase; (Q) glucagon binds to its receptor; (R) adenylate cyclase converts ATP to cAMP; (S) glycogen is hydrolysed to glucose.</p>', prompt: 'What is the correct order?', kind: 'choice',
        choices: [['right', 'Q, R, P, S'], ['w1', 'R, Q, P, S'], ['w2', 'Q, P, R, S'], ['w3', 'S, Q, R, P']], answer: 'right',
        hints: ['The hormone binds first.'], correct: 'Binding activates adenylate cyclase, which makes cAMP; cAMP activates protein kinase, leading to glycogenolysis.', retry: 'cAMP must be made before it can activate protein kinase.', model: 'Q, R, P, S.'},
      {id: 'sm-why', title: 'Why a second messenger?', intro: '<p>Glucagon is a protein hormone.</p>', prompt: 'Why can glucagon not act inside the cell directly?', kind: 'choice',
        choices: [['enter', 'It cannot cross the cell-surface membrane, so it binds to a receptor on the outside'], ['small', 'It is too small'], ['dna', 'It binds to DNA'], ['atp', 'It needs ATP to enter']], answer: 'enter',
        hints: ['Large, water-soluble molecules cannot cross the bilayer.'], correct: 'Glucagon cannot enter cells, so its signal is passed inside by cAMP.', retry: 'The key point says it cannot enter cells.', model: 'It cannot enter the cell.'},
      {id: 'sm-amplify', title: 'Amplification', intro: '<p>One glucagon molecule activates one adenylate cyclase, which makes 100 cAMP. Each cAMP activates protein kinases that, through further enzymes, release 1,000 glucose molecules.</p>', prompt: 'How many glucose molecules are released for each glucagon molecule?', kind: 'number', answer: 100000, tolerance: 0, unitLabel: 'glucose',
        hints: ['100 × 1,000.'], correct: '100 × 1,000 = 100,000 glucose molecules.', retry: 'Multiply the stages together.', model: '100,000.'},
      {id: 'sm-explain', title: 'Explain the advantage', intro: '<p>A very small amount of adrenaline causes a large rise in blood glucose.</p>', prompt: 'Explain how the second messenger model makes this possible. (2 marks)', kind: 'written',
        hints: ['Use your answer to the last question.'],
        criteria: marks(['Each step activates many molecules at the next step (one adenylate cyclase makes many cAMP; enzymes activate many enzymes).', 'So the signal is amplified, and a few hormone molecules cause many glucose molecules to be released.']),
        model: 'Each enzyme in the cascade can activate many molecules at the next step, for example one adenylate cyclase makes many cAMP. The signal is amplified, so a few adrenaline molecules release a large amount of glucose.'},
      {id: 'sm-drug', title: 'Blocking the enzyme', intro: '<p>A drug inhibits adenylate cyclase in liver cells.</p>', prompt: 'What is the effect when glucagon is released?', kind: 'choice',
        choices: [['less', 'Less cAMP is made, so less glycogen is broken down'], ['more', 'More glucose is released'], ['bind', 'Glucagon cannot bind to its receptor'], ['none', 'No effect']], answer: 'less',
        hints: ['Which molecule does adenylate cyclase make?'], correct: 'Without adenylate cyclase activity, cAMP is not made, so protein kinase is not activated and glycogenolysis falls.', retry: 'Binding still happens.', model: 'Less cAMP, less glycogenolysis.'},
      {id: 'sm-atp', title: 'Where cAMP comes from', intro: '<p>Cyclic AMP is a second messenger.</p>', prompt: 'Which molecule is it made from?', kind: 'choice',
        choices: [['atp', 'ATP'], ['glu', 'Glucose'], ['glyc', 'Glycogen'], ['dna', 'DNA']], answer: 'atp',
        hints: ['Adenylate cyclase converts it.'], correct: 'Adenylate cyclase converts ATP into cAMP.', retry: 'cAMP = cyclic adenosine monophosphate.', model: 'ATP.'},
      {id: 'sm-evaluate', title: 'Evaluate the claim', intro: '<p>Adrenaline and glucagon both act on liver cells through cAMP.</p>', prompt: 'A student says: “Because they use the same second messenger, adrenaline and glucagon must bind to the same receptor.” Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['Are hormone receptors specific?'],
        criteria: marks(['For: both activate adenylate cyclase and raise cAMP, so their effects inside the cell are similar.', 'Against: receptors are specific to their hormone (complementary shape), so adrenaline and glucagon bind to different receptors.', 'Different receptors can activate the same enzyme / pathway, so a shared second messenger does not mean a shared receptor.']),
        model: 'Both hormones raise cAMP, so their effects inside the cell are similar. But each binds to its own specific receptor with a complementary shape. Different receptors can activate adenylate cyclase, so sharing a second messenger does not mean sharing a receptor.'}
    ]
  });

  /* Diabetes */
  const type = table('Two patients', 'Simulated blood test results after fasting', ['Measure', 'Patient A', 'Patient B'], [['Glucose / mmol dm⁻³', '12', '11'], ['Insulin / arbitrary units', '0.5', '18'], ['Normal insulin range', '4–15', '4–15']]);
  C.add('a6', 'diabetes', {
    teaching: '<p>Type I diabetes: the body cannot produce insulin because the immune system destroys β cells; it is controlled by insulin injections matched to diet and exercise. Type II diabetes: tissues respond less effectively to insulin and the pancreas may not supply enough to compensate; it is linked to obesity and controlled by diet, exercise and sometimes drugs or insulin. Health advisers and the food industry take different positions on sugar taxes, food labelling and reformulation.</p>',
    tasks: [
      {id: 'db-type', title: 'Which type?', intro: type, prompt: 'Which patient is more likely to have type I diabetes?', kind: 'choice',
        choices: [['a', 'Patient A: very little insulin'], ['b', 'Patient B: high insulin'], ['both', 'Both'], ['neither', 'Neither']], answer: 'a',
        hints: ['In type I, β cells are destroyed.'], correct: 'Patient A has almost no insulin, consistent with destroyed β cells.', retry: 'Type I means little or no insulin is produced.', model: 'Patient A.'},
      {id: 'db-b', title: 'Patient B', intro: type, prompt: 'Explain why patient B has high blood glucose even though their insulin is above the normal range. (2 marks)', kind: 'written',
        hints: ['Type II.'],
        criteria: marks(['Patient B’s tissues respond less effectively to insulin (type II diabetes).', 'So less glucose is taken up by cells / converted to glycogen, and glucose stays high despite high insulin.']),
        model: 'Patient B probably has type II diabetes: their tissues respond less to insulin, so less glucose is taken up and stored even though there is plenty of insulin, and blood glucose stays high.'},
      {id: 'db-treat', title: 'Treatment', intro: '<p>A patient with type I diabetes is planning to run a long race.</p>', prompt: 'What should they consider about their insulin injection?', kind: 'choice',
        choices: [['less', 'Match the dose to food and exercise; exercise uses glucose, so they may need less insulin or more food'], ['more', 'Always inject extra insulin before exercise'], ['none', 'Stop all insulin for good'], ['same', 'Exercise has no effect']], answer: 'less',
        hints: ['Insulin and exercise both lower blood glucose.'], correct: 'Exercise uses glucose, so the insulin dose must be matched to food and activity to avoid blood glucose falling too low.', retry: 'Exercise lowers blood glucose too.', model: 'Match insulin to food and exercise.'},
      {id: 'db-rise', title: 'Rising incidence', intro: `${table('Adults with diabetes in one country', 'Diagnosed adults / millions (simulated)', ['Year', 'Diagnosed'], [['2006', '2.0'], ['2016', '3.2'], ['2026', '4.4']])}`, prompt: 'Calculate the percentage increase from 2006 to 2026.', kind: 'number', answer: 120, tolerance: 0.05, unitLabel: '%',
        hints: ['(4.4 − 2.0) ÷ 2.0 × 100.'], correct: '2.4 ÷ 2.0 × 100 = 120%.', retry: 'Divide the increase by the 2006 value.', model: '120%.'},
      {id: 'db-obesity', title: 'Lifestyle', intro: '<p>Most people with type II diabetes are overweight.</p>', prompt: 'Which treatment is usually tried first for type II diabetes?', kind: 'choice',
        choices: [['diet', 'Changes to diet and more exercise'], ['insulin', 'High doses of insulin immediately'], ['surgery', 'Removing the pancreas'], ['none', 'No treatment']], answer: 'diet',
        hints: ['See the key points.'], correct: 'Type II diabetes is first controlled by diet and exercise, with drugs or insulin added if needed.', retry: 'Insulin may be used later.', model: 'Diet and exercise.'},
      {id: 'db-label', title: 'Food labels', intro: '<p>A food company argues that clear labels are enough, and a sugar tax is unnecessary. A health adviser argues for a sugar tax.</p>', prompt: 'Give one argument for each position. (2 marks)', kind: 'written',
        hints: ['Think about choice and about effect on behaviour.'],
        criteria: marks(['For labelling only: people can make informed choices; a tax may unfairly affect people on low incomes / consumer freedom.', 'For a tax: higher prices reduce sugar consumption / encourage reformulation, so less obesity and type II diabetes.']),
        model: 'The food company could argue that clear labels let people make informed choices without a tax that hits low-income families hardest. The adviser could argue that a tax raises prices, reducing sugar consumption and encouraging companies to reformulate, lowering rates of obesity and type II diabetes.'},
      {id: 'db-evaluate', title: 'Evaluate the claim', intro: `${table('Diabetes in one country', 'Simulated data', ['Year', 'Diagnosed adults / millions', 'Adults classed as obese / %'], [['2006', '2.0', '24'], ['2016', '3.2', '27'], ['2026', '4.4', '30']])}`, prompt: 'A newspaper says: “Obesity has caused the rise in diabetes.” Evaluate this claim using the data. (3 marks)', kind: 'written',
        hints: ['Correlation, and what else might have changed?'],
        criteria: marks(['For: both diabetes and obesity increased, so there is a positive correlation; obesity is a known risk factor for type II diabetes.', 'A correlation alone does not prove cause; other factors (ageing population, more testing / diagnosis) may also explain the rise.', 'The data do not separate type I from type II; diagnosed cases may differ from actual cases.'], 'Any three.'),
        model: 'Both obesity and diabetes rose together, and obesity is a known risk factor for type II diabetes, so the claim is plausible. But the data show only a correlation: an ageing population or more testing could also explain the rise, and type I and type II are not separated. The data alone do not prove the claim.'}
    ]
  });

  /* Simplified nephron: tubule in sand colour, blood vessels in soft red, black labels. */
  const nephronFig = C.figure('nephron-fig', 'Simplified diagram of a nephron. A wide afferent arteriole enters the glomerulus inside the Bowman’s capsule and a narrower efferent arteriole leaves it. From the capsule, the proximal convoluted tubule leads to the loop of Henle, then the distal convoluted tubule, which joins the collecting duct.', '0 0 300 340',
    '<path d="M2 98C28 98 50 100 66 104" stroke="#e39a8f" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M70 118C50 122 28 124 2 124" stroke="#e39a8f" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M80 80A30 30 0 1 1 80 140" stroke="#d9b98c" stroke-width="7" fill="none"/>' +
    '<g transform="translate(84 110) scale(0.75) translate(-89.3 -72.7)"><path d="M68 70c6-16 26-18 30-6s-16 14-8 22 24 0 20-14-22-14-28-4 6 18 18 12" stroke="#c96f63" stroke-width="3.4" fill="none"/></g>' +
    '<path d="M103 129C112 118 118 150 130 134S148 116 158 134S166 146 168 128V300Q168 314 179 314Q190 314 190 300V150C196 132 206 158 218 140S236 118 248 130S264 138 284 128V334" stroke="#d9b98c" stroke-width="7" fill="none" stroke-linejoin="round"/>' +
    '<text x="4" y="56" font-size="14" fill="#000" text-anchor="start">afferent</text><text x="4" y="72" font-size="14" fill="#000" text-anchor="start">arteriole</text><path d="M30 76V93" stroke="#000" stroke-width="1.1"/>' +
    '<text x="4" y="158" font-size="14" fill="#000" text-anchor="start">efferent</text><text x="4" y="174" font-size="14" fill="#000" text-anchor="start">arteriole</text><path d="M30 127V143" stroke="#000" stroke-width="1.1"/>' +
    '<text x="84" y="34" font-size="14" fill="#000" text-anchor="middle">glomerulus</text><path d="M84 40V108" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M100 88L134 70" stroke="#000" stroke-width="1.1"/><text x="138" y="74" font-size="14" fill="#000" text-anchor="start">Bowman’s</text><text x="138" y="90" font-size="14" fill="#000" text-anchor="start">capsule</text>' +
    '<text x="296" y="22" font-size="14" fill="#000" text-anchor="end">distal convoluted</text><text x="296" y="38" font-size="14" fill="#000" text-anchor="end">tubule</text><path d="M270 42L256 124" stroke="#000" stroke-width="1.1"/>' +
    '<path d="M62 194L120 139" stroke="#000" stroke-width="1.1"/><text x="4" y="200" font-size="14" fill="#000" text-anchor="start">proximal</text><text x="4" y="216" font-size="14" fill="#000" text-anchor="start">convoluted</text><text x="4" y="232" font-size="14" fill="#000" text-anchor="start">tubule</text>' +
    '<path d="M165 262L150 262" stroke="#000" stroke-width="1.1"/><text x="146" y="267" font-size="14" fill="#000" text-anchor="end">loop of Henle</text>' +
    '<path d="M281 246L272 246" stroke="#000" stroke-width="1.1"/><text x="268" y="251" font-size="14" fill="#000" text-anchor="end">collecting</text><text x="268" y="267" font-size="14" fill="#000" text-anchor="end">duct</text>',
    'Arrows of flow are not shown. The diagram is not to scale.', '20rem');
  /* The nephron: ultrafiltration and selective reabsorption */
  const filtrate = table('Filtrate and urine', 'Concentration / g dm⁻³ (simulated)', ['Substance', 'Blood plasma', 'Filtrate in Bowman’s capsule', 'Urine'], [['Protein', '80', '0.05', '0'], ['Glucose', '1.0', '1.0', '0'], ['Urea', '0.3', '0.3', '20']]);
  C.add('a6', 'kidney', {
    teaching: '<p>The nephron has a glomerulus in a Bowman’s capsule, a proximal convoluted tubule, a loop of Henle, a distal convoluted tubule and a collecting duct. Ultrafiltration: the afferent arteriole is wider than the efferent arteriole, so hydrostatic pressure in the glomerulus is high; water, glucose, ions and urea are forced into the Bowman’s capsule, while blood cells and large proteins stay in the blood. In the proximal convoluted tubule, all glucose is reabsorbed (by co-transport with sodium ions), with many ions and much water. These cells have microvilli and many mitochondria.</p>',
    tasks: [
      {id: 'kd-protein', title: 'Protein in the filtrate', intro: filtrate, prompt: 'Why is there almost no protein in the filtrate?', kind: 'choice',
        choices: [['large', 'Proteins are too large to be filtered out of the glomerulus'], ['reab', 'All protein is reabsorbed in the proximal tubule'], ['used', 'Proteins are respired in the capsule'], ['urea', 'Proteins are turned into urea in the capsule']], answer: 'large',
        hints: ['Ultrafiltration depends on size.'], correct: 'Large proteins (and blood cells) stay in the blood during ultrafiltration.', retry: 'Look at the filtrate column, before any reabsorption.', model: 'They are too large to be filtered.'},
      {id: 'kd-pressure', title: 'High pressure', intro: `${nephronFig}<p>The afferent arteriole is wider than the efferent arteriole.</p>`, prompt: 'Explain why this is important for ultrafiltration. (2 marks)', kind: 'written',
        hints: ['More blood enters than can leave easily.'],
        criteria: marks(['Blood enters more easily than it leaves, so hydrostatic pressure in the glomerulus is high.', 'This forces water and small molecules (glucose, ions, urea) out into the Bowman’s capsule.']),
        model: 'Because the vessel taking blood in is wider than the one taking blood out, hydrostatic pressure in the glomerulus is high. This forces water and small solutes out into the Bowman’s capsule.'},
      {id: 'kd-urea', title: 'Urea concentration', intro: filtrate, prompt: 'How many times more concentrated is urea in urine than in the filtrate? Give your answer to the nearest whole number.', kind: 'number', answer: 67, tolerance: 0.5, unitLabel: 'times',
        hints: ['20 ÷ 0.3.'], correct: '20 ÷ 0.3 = 66.7, so about 67 times.', retry: 'Divide the urine value by the filtrate value.', model: 'About 67 times.'},
      {id: 'kd-glucose', title: 'Where did the glucose go?', intro: filtrate, prompt: 'Explain why glucose is in the filtrate but not in the urine. (3 marks)', kind: 'written',
        hints: ['Where is glucose reabsorbed, and how?'],
        criteria: marks(['Glucose is small, so it is filtered into the Bowman’s capsule.', 'In the proximal convoluted tubule, all glucose is reabsorbed.', 'By co-transport with sodium ions (using carrier proteins), so none is left in the urine.']),
        model: 'Glucose is small enough to be filtered into the Bowman’s capsule. In the proximal convoluted tubule, all of it is reabsorbed into the blood by co-transport with sodium ions, so none remains in the urine.'},
      {id: 'kd-cells', title: 'Adapted cells', intro: '<p>Cells lining the proximal convoluted tubule have microvilli and many mitochondria.</p>', prompt: 'Which statement explains these features?', kind: 'choice',
        choices: [['both', 'Microvilli give a large surface area; mitochondria supply ATP for active transport'], ['swap', 'Microvilli make ATP; mitochondria increase surface area'], ['filter', 'They help ultrafiltration'], ['protein', 'They make proteins']], answer: 'both',
        hints: ['Reabsorption needs area and energy.'], correct: 'Microvilli increase the surface area for reabsorption; mitochondria provide ATP for active transport (e.g. of sodium ions).', retry: 'Mitochondria provide ATP.', model: 'Large surface area and ATP for active transport.'},
      {id: 'kd-volume', title: 'Volume of filtrate', intro: '<p>The kidneys produce 125 cm³ of filtrate per minute. About 99% of the water is reabsorbed.</p>', prompt: 'Approximately what volume of urine, in cm³, is produced per minute?', kind: 'number', answer: 1.25, tolerance: 0.001, unitLabel: 'cm³',
        hints: ['1% of 125.'], correct: '1% of 125 = 1.25 cm³ per minute.', retry: 'Find 1% of 125.', model: '1.25 cm³.'},
      {id: 'kd-evaluate', title: 'Evaluate the test', intro: '<p>A urine dipstick shows glucose in a patient’s urine. A student says: “This proves the patient’s kidneys are damaged.”</p>', prompt: 'Evaluate this statement. (3 marks)', kind: 'written',
        hints: ['When might the proximal tubule fail to reabsorb all the glucose?'],
        criteria: marks(['Normally all glucose is reabsorbed, so glucose in urine is abnormal.', 'If blood glucose is very high, more glucose is filtered than the carrier proteins can reabsorb (carriers saturated), even with healthy kidneys.', 'So glucose in urine may indicate high blood glucose rather than kidney damage; further tests are needed.'], 'Any three.'),
        model: 'Glucose in urine is abnormal, because healthy kidneys reabsorb it all. But if blood glucose is very high, so much glucose is filtered that the co-transport carriers are saturated and some remains, even in healthy kidneys. Further tests are needed, so the statement is not proved.'}
    ]
  });

  /* Loop of Henle and collecting duct */
  const loops = table('Loop length and habitat', 'Simulated data for four mammals', ['Mammal', 'Habitat', 'Relative loop length', 'Max urine concentration / mOsm'], [['Beaver', 'Freshwater', '1.3', '500'], ['Human', 'Varied', '4.0', '1,400'], ['Camel', 'Desert', '7.0', '2,800'], ['Kangaroo rat', 'Desert', '8.5', '5,500']]);
  C.add('a6', 'loop', {
    teaching: '<p>The ascending limb of the loop of Henle actively transports sodium and chloride ions out into the medulla and is impermeable to water. This makes the water potential of the medulla more negative, increasingly so deeper in. Water leaves the descending limb by osmosis. As filtrate passes down the collecting duct through the medulla, water leaves by osmosis and is reabsorbed into the blood. Animals in dry habitats have longer loops, making the medulla’s water potential more negative, so more water is reabsorbed.</p>',
    tasks: [
      {id: 'lp-ascending', title: 'The ascending limb', intro: '<p>Cells of the ascending limb contain many mitochondria.</p>', prompt: 'Why?', kind: 'choice',
        choices: [['atp', 'They actively transport sodium ions out, which needs ATP'], ['water', 'They pump water out'], ['glu', 'They reabsorb glucose'], ['urea', 'They make urea']], answer: 'atp',
        hints: ['Active transport uses ATP.'], correct: 'The ascending limb actively transports Na⁺ and Cl⁻ out into the medulla, which needs ATP from respiration.', retry: 'Water moves by osmosis, not active transport.', model: 'Active transport of sodium ions.'},
      {id: 'lp-water', title: 'Descending limb', intro: '<p>The descending limb is permeable to water.</p>', prompt: 'Why does water leave the descending limb?', kind: 'choice',
        choices: [['osm', 'The medulla has a more negative water potential, so water moves out by osmosis'], ['pump', 'Water is actively pumped out'], ['pressure', 'High blood pressure pushes it out'], ['ions', 'Ions are pumped in']], answer: 'osm',
        hints: ['Water moves down a water potential gradient.'], correct: 'Ions pumped into the medulla make its water potential more negative, so water leaves the descending limb by osmosis.', retry: 'Water is never actively transported.', model: 'Osmosis into the more negative medulla.'},
      {id: 'lp-ratio', title: 'Compare the animals', intro: loops, prompt: 'How many times more concentrated can kangaroo rat urine be than beaver urine?', kind: 'number', answer: 11, tolerance: 0, unitLabel: 'times',
        hints: ['5,500 ÷ 500.'], correct: '5,500 ÷ 500 = 11 times.', retry: 'Divide the kangaroo rat value by the beaver value.', model: '11.'},
      {id: 'lp-explain', title: 'Long loops', intro: loops, prompt: 'Explain why a longer loop of Henle allows more concentrated urine. (3 marks)', kind: 'written',
        hints: ['More ions pumped out over a longer distance.'],
        criteria: marks(['A longer ascending limb transports more sodium (and chloride) ions into the medulla.', 'This makes the water potential of the medulla more negative.', 'So more water leaves the collecting duct by osmosis and is reabsorbed, producing more concentrated urine.']),
        model: 'A longer ascending limb transports more ions into the medulla, making its water potential more negative. As filtrate passes down the collecting duct, more water leaves by osmosis and is reabsorbed, so the urine is more concentrated.'},
      {id: 'lp-imperm', title: 'Impermeable to water', intro: '<p>The ascending limb is impermeable to water.</p>', prompt: 'Why is this important?', kind: 'choice',
        choices: [['gradient', 'Water cannot follow the ions out, so the medulla’s water potential stays more negative'], ['urine', 'It makes the urine more dilute only'], ['glu', 'It stops glucose leaving'], ['none', 'It has no importance']], answer: 'gradient',
        hints: ['If water followed the ions, what would happen to the gradient?'], correct: 'If water followed, the ions would be diluted and the gradient lost; impermeability keeps the medulla’s water potential more negative.', retry: 'Think about the gradient.', model: 'It maintains the gradient.'},
      {id: 'lp-diuretic', title: 'A diuretic drug', intro: `<p>The diagram shows movement of water and sodium ions out of a loop of Henle.</p>${loopFig}<p>Furosemide is a drug that blocks sodium transport out of the ascending limb.</p>`, prompt: 'Predict and explain the effect on urine. (2 marks)', kind: 'written',
        hints: ['What happens to the medulla?'],
        criteria: marks(['Fewer ions enter the medulla, so its water potential is less negative.', 'Less water is reabsorbed from the collecting duct by osmosis, so a larger volume of more dilute urine is produced.']),
        model: 'With sodium transport blocked, fewer ions enter the medulla, so its water potential is less negative. Less water leaves the collecting duct by osmosis, so more dilute urine is produced in larger volumes.'},
      {id: 'lp-evaluate', title: 'Evaluate the claim', intro: loops, prompt: 'A student concludes: “Loop length is the only factor that determines how concentrated an animal’s urine can be.” Evaluate this conclusion. (3 marks)', kind: 'written',
        hints: ['Does urine concentration rise in proportion to loop length?'],
        criteria: marks(['For: urine concentration increases with loop length across the four mammals (positive correlation).', 'Against: it is not proportional: the kangaroo rat’s loop is only about 1.2× the camel’s, but its urine is about 2× as concentrated, so other factors matter.', 'Only four species / simulated data; correlation does not show loop length is the only cause.'], 'Any three.'),
        model: 'Urine concentration does increase with loop length across the four mammals. But the kangaroo rat’s loop is only about 1.2 times the camel’s while its urine is about twice as concentrated, so other factors must matter too. With four species, the data show a correlation, not that loop length is the only factor.'}
    ]
  });
})();
