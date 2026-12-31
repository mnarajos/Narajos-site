/* Cell fractionation and microscopes: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the values the learner sees; scripts/check-independent-practice.mjs
   recalculates each set. All results are invented for practice. */
(function () {
  'use strict';
  // Oxygen used by pellets 1 to 3; image length (mm) and magnification; eyepiece units that
  // match 0.10 mm on the stage micrometer, and the length of the cell in eyepiece units.
  var SETS = {
    A: { o2: [8, 62, 5], image: 45, mag: 15000, eye: 40, cell: 18 },
    B: { o2: [6, 54, 4], image: 52, mag: 20000, eye: 50, cell: 23 },
    C: { o2: [9, 70, 6], image: 64, mag: 16000, eye: 25, cell: 14 }
  };
  function group(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  function derive(set) {
    var s = SETS[set], v = {};
    s.o2.forEach(function (x, i) { v['o' + (i + 1)] = String(x); });
    v.image = String(s.image); v.mag = group(s.mag); v.imageUm = group(s.image * 1000);
    v.real = (s.image * 1000 / s.mag).toFixed(1);
    v.eye = String(s.eye); v.cell = String(s.cell);
    v.division = (100 / s.eye).toFixed(1); v.length = String(s.cell * 100 / s.eye);
    return v;
  }
  var fract = { href: '/alevel/#catchup-a2-fract', label: 'Learn: cell fractionation' };
  var micro = { href: '/alevel/#catchup-a2-micro', label: 'Learn: microscopes and magnification' };

  window.NARAJOS_IP = {
    id: 'alevel/fractionation-evidence',
    title: 'Cell fractionation and microscopes',
    time: 'about 30 to 40 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: fract,
    back: { href: '/alevel/#topic-a2', label: 'Return to Topic 2: Cells' },
    next: { practice: { href: '/alevel/#challenge-a2-fract', label: 'Challenge: cell fractionation' } },
    questions: [
      { n: 1, model: [
        'The cold **reduces enzyme activity**, so enzymes do not damage the organelles.',
        'The buffer keeps the **pH constant**, so proteins are not denatured.',
        'The same water potential means there is **no net movement of water by osmosis**, so **organelles** do not burst or shrink.',
        '**Homogenising** breaks open the cells and releases the organelles. **Filtering** removes whole cells and debris.'
      ], parts: [
        { id: '1a', marks: 1, points: ['To reduce enzyme activity, which would damage the organelles'] },
        { id: '1b', marks: 1, points: ['To keep the pH constant, so proteins or enzymes are not denatured'] },
        { id: '1c', marks: 2, points: [
          'So there is no net movement of water by osmosis',
          { short: 'So organelles do not burst or shrink', small: 'Reject: “cells” burst or shrink.' }
        ] },
        { id: '1d', marks: 2, points: [
          'Homogenising breaks open the cells and releases the organelles',
          'Filtering removes whole cells and debris'
        ] }
      ] },
      { n: 2, model: [
        'Centrifuge the filtrate at a **low speed**, so **nuclei** form a pellet. Centrifuge the **supernatant** at a **higher speed**. **Mitochondria** are in this second pellet.',
        'Pellet 2, because it used most oxygen. Mitochondria are the **site of aerobic respiration**, which uses oxygen.',
        '**Some mitochondria** sediment with pellet 1, or **some cells were not broken open**.'
      ], parts: [
        { id: '2a', marks: 3, ask: 'Say what you spin first, what you keep and what you spin next. Name where each organelle ends up: pellet or supernatant.', points: [
          'Centrifuge at a low speed, so nuclei form a pellet',
          'Centrifuge the supernatant at a higher speed',
          'Mitochondria are in this second pellet'
        ] },
        { id: '2b', marks: 2, points: [
          'Pellet 2, because it used most oxygen',
          'Mitochondria are the site of aerobic respiration, which uses oxygen'
        ] },
        { id: '2c', marks: 1, points: ['Some mitochondria are in pellet 1, or some cells were not broken open'] }
      ] },
      { n: 3, model: [
        '{image} mm = {imageUm} µm. Actual length = ⟦{imageUm}|{mag}⟧ = **{real} µm**',
        'Electrons have a **shorter wavelength** than light, so the **resolution** is higher.',
        'There is a **vacuum** inside an electron microscope, so the specimen **must be dead**.',
        '0.10 mm = 100 µm. Eyepiece units : µm = {eye} : 100 = 1 : {division}. One eyepiece unit = ⟦100|{eye}⟧ = {division} µm. Length of cell = {cell} × {division} = **{length} µm**'
      ], parts: [
        { id: '3a', marks: 2, learn: micro, points: [
          { short: '{image} mm = {imageUm} µm, or {image} divided by {mag}', small: 'Also tick this for a correct answer with no working.' },
          '{real} (µm)'
        ] },
        { id: '3b', marks: 2, learn: micro, points: [
          'Electrons have a shorter wavelength than light',
          { short: 'So the resolution is higher', small: 'Reject: “higher magnification” on its own.' }
        ] },
        { id: '3c', marks: 2, learn: micro, points: [
          'There is a vacuum inside the microscope',
          'So the specimen must be dead'
        ] },
        { id: '3d', marks: 2, learn: micro, points: [
          { short: 'One eyepiece unit = {division} µm', small: 'Also tick this for a correct answer with no working.' },
          '{length} (µm)'
        ] }
      ] }
    ]
  };
}());
