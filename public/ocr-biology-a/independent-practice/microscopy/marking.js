/* Microscopy: copied problem sets and mark scheme for the shared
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
  var fract = { href: '/ocr-biology-a/cells/microscopy/', label: 'Learn: microscopy' };
  var micro = { href: '/ocr-biology-a/cells/microscopy/', label: 'Learn: microscopes and magnification' };

  window.NARAJOS_IP = {
    id: 'ocr-biology-a/microscopy',
    title: 'Microscopy and cell measurement',
    time: 'about 15 to 20 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    learn: fract,
    back: { href: '/ocr-biology-a/cells/microscopy/', label: 'Return to microscopy' },
    next: { practice: { href: '/ocr-biology-a/cells/microscopy/', label: 'Microscopy lesson and Challenge' } },
    questions: [
      { n: 1, model: [
        '{image} mm = {imageUm} µm. Actual length = ⟦{imageUm}|{mag}⟧ = **{real} µm**',
        'Electrons have a **shorter wavelength** than light, so the **resolution** is higher.',
        'There is a **vacuum** inside an electron microscope, so the specimen **must be dead**.',
        '0.10 mm = 100 µm. Eyepiece units : µm = {eye} : 100 = 1 : {division}. One eyepiece unit = ⟦100|{eye}⟧ = {division} µm. Length of cell = {cell} × {division} = **{length} µm**',
        'Changing objective changes the scale of the image at the graticule, so **one eyepiece division represents a different actual length**. Recalibrate against the stage micrometer.'
      ], parts: [
        { id: '1a', marks: 2, learn: micro, points: [
          { short: '{image} mm = {imageUm} µm, or {image} divided by {mag}', small: 'Also tick this for a correct answer with no working.' },
          '{real} (µm)'
        ] },
        { id: '1b', marks: 2, learn: micro, points: [
          'Electrons have a shorter wavelength than light',
          { short: 'So the resolution is higher', small: 'Reject: “higher magnification” on its own.' }
        ] },
        { id: '1c', marks: 2, learn: micro, points: [
          'There is a vacuum inside the microscope',
          'So the specimen must be dead'
        ] },
        { id: '1d', marks: 2, learn: micro, points: [
          { short: 'One eyepiece unit = {division} µm', small: 'Also tick this for a correct answer with no working.' },
          '{length} (µm)'
        ] },
        { id: '1e', marks: 2, learn: micro, points: [
          'Changing the objective changes the magnification of the specimen image',
          'One eyepiece division represents a different actual length, so recalibrate against the stage micrometer'
        ] }
      ] }
    ]
  };
}());
