/* Antimicrobial evidence: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Wording approved by the teacher in the pilot content review, 12 December 2026.
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   checks each set. */
(function () {
  'use strict';
  var PI = 3.142, WELL = 8;
  var TOTAL_X = { A: 24, B: 26, C: 20 }; // total diameter of X's zone, mm

  function sf3(x) { return String(Number(x.toPrecision(3))); }
  function derive(set) {
    var x = TOTAL_X[set], y = x - 4, rx = x / 2, ry = y / 2, rw = WELL / 2;
    var ax = PI * (rx * rx - rw * rw), ay = PI * (ry * ry - rw * rw);
    return {
      X: String(x), Y: String(y), rX: String(rx), rY: String(ry),
      areaX: sf3(ax), areaY: sf3(ay),
      areaX1: ax.toFixed(1), areaXraw: String(Math.round(ax * 1000) / 1000), areaY1: ay.toFixed(1),
      factor: sf3(Number(sf3(ax)) / Number(sf3(ay))),
      inverse: (Number(sf3(ay)) / Number(sf3(ax))).toFixed(2),
      sqdiffX: String(Math.round(PI * (rx - rw) * (rx - rw))), nowellX: String(Math.round(PI * rx * rx)),
      sqdiffY: String(Math.round(PI * (ry - rw) * (ry - rw))), nowellY: String(Math.round(PI * ry * ry)),
      X1: String(x - 2), X2: String(x), X3: String(x + 2),
      Y1: String(y - 2), Y2: String(y), Y3: String(y + 2),
      meanX: String(x), meanY: String(y),
      lowX: String(x - 2), highX: String(x + 2), lowY: String(y - 2), highY: String(y + 2),
      meet: String(x - 2)
    };
  }

  var learnRP6 = { href: '/alevel/#practical-6?route=learn', label: 'Learn: required practical 6, antimicrobial substances' };

  window.NARAJOS_IP = {
    id: 'alevel/antimicrobial-evidence',
    title: 'Antimicrobial evidence',
    time: 'about 35 to 50 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    back: { href: '/alevel/#practical-6', label: 'Return to required practical 6' },
    next: {
      practice: { href: '/alevel/#practical-6?route=challenge', label: 'Challenge: required practical 6' },
      video: { href: 'https://www.youtube.com/watch?v=YI3tsmFsrOg', creator: 'Kurzgesagt', title: 'The deadliest being on planet Earth: the bacteriophage', site: 'YouTube' }
    },
    blocks: [
      {
        id: 'measure', section: 'measure', label: 'Questions 1 and 2',
        questions: [
          { n: 1, marks: 3, points: [
            { text: 'There is a clear zone beyond the edge of well X, where no growth is visible.',
              accept: ['“clear area”', '“zone of inhibition”', '“no bacteria visible”'],
              reject: ['“the bacteria are dead”, because this cannot be seen'], ignore: ['a description of colour'], learn: learnRP6 },
            { text: 'There is no clear zone beyond the solvent-only well.',
              accept: ['“growth right up to the edge of the well”'], learn: learnRP6 },
            { text: 'The control shows whether the solvent or the well alone causes a clear zone. Either the solvent or the well is enough.',
              accept: ['“to show the solvent has no effect”'],
              reject: ['“to make it a fair test” on its own', '“proves X kills bacteria”'], learn: learnRP6 }
          ] },
          { n: 2, marks: 4, ask: 'Did you:', points: [
            { text: 'Use radii: {rX} mm for the zone and 4 mm for the well.',
              accept: ['working with diameters using π × d² ÷ 4'], reject: ['using {X} mm or 8 mm as a radius'], learn: learnRP6 },
            { text: 'Get {areaX} mm² for X, to 3 significant figures, by subtracting the well’s area from the whole zone’s area.',
              reject: ['{areaX1} or {areaXraw}, which are not 3 significant figures', '{sqdiffX}, from squaring the difference in radii', '{nowellX}, from not subtracting the well'], learn: learnRP6 },
            { text: 'Get {areaY} mm² for Y, to 3 significant figures.',
              reject: ['{areaY1}', '{sqdiffY}', '{nowellY}'], learn: learnRP6 },
            { text: 'Get a factor of {factor}.',
              accept: ['{factor} given to 2 significant figures', 'your own X area divided by your own Y area, as error carried forward'],
              reject: ['{inverse}, which is Y divided by X'], ignore: ['units on the factor, but see the note below'], learn: learnRP6 }
          ], notes: [
            { after: 4, text: 'A factor compares two areas, so it has no units. Leave them off next time.' },
            { after: 4, text: 'If you gave either area without mm², note this in your marking colour.' }
          ] }
        ]
      },
      {
        id: 'compare', section: 'compare', label: 'Questions 3 to 5',
        questions: [
          { n: 3, marks: 3, points: [
            { text: 'Y’s zone is larger than its well, {Y} mm against 8 mm, so there is a clear zone around Y. You do not need the numbers for this mark.',
              accept: ['“Y has a zone of inhibition”'], learn: learnRP6 },
            { text: 'The solvent-only well has no clear zone, so Y’s zone is not caused by the solvent.', learn: learnRP6 },
            { text: 'So Y does inhibit growth, and the claim is wrong: a smaller zone does not mean no effect.',
              accept: ['“Y is less effective than X, but not ineffective”'], reject: ['“Y kills the bacteria” stated as certain'], learn: learnRP6 },
            { text: 'A smaller zone might not mean Y is less effective, because X and Y may diffuse through agar at different rates.',
              ignore: ['comments on statistics'], learn: learnRP6 }
          ] },
          { n: 4, marks: 4, points: [
            { text: 'A reason: the edge is hard to see, so the two students judged it in different places.',
              accept: ['they read the ruler from different angles', 'they used different rulers'], reject: ['“human error” on its own'], learn: learnRP6 },
            { text: 'A way to improve the measurement. Any one is enough.',
              accept: ['agree where the edge is before measuring', 'measure through the centre', 'measure two diameters at right angles and take the mean', 'use the same ruler', 'measure without opening the lid'],
              reject: ['“be more careful”', '“use more accurate equipment” without saying what'], learn: learnRP6 },
            { text: 'Re-reading the same plate only shows variation in how it is read.', learn: learnRP6 },
            { text: 'Independently prepared plates show variation between plates.',
              accept: ['“shows whether the result is repeatable”'], reject: ['“repeats remove all errors”'], learn: learnRP6 }
          ] },
          { n: 5, marks: 3, points: [
            { text: 'The type of agar can change how far X diffuses or how well the microorganism grows. Either is enough.',
              reject: ['“the bacteria became resistant”'], learn: learnRP6 },
            { text: 'So the larger zone may be caused by the agar, not by a change in the microorganism.', learn: learnRP6 },
            { text: 'One improvement that controls for the agar. Any one is enough.',
              accept: ['the same organism, concentration and volume on both agars', 'a solvent-only control on each agar', 'independently prepared plates for each agar'],
              reject: ['“repeat it” without saying what is repeated'], learn: learnRP6 }
          ] }
        ]
      },
      {
        id: 'evaluate', section: 'evaluate', label: 'Questions 6 to 8',
        questions: [
          { n: 6, marks: 2, ask: 'Did you:', points: [
            { text: 'Get means of {meanX} mm for X and {meanY} mm for Y. You need both.', accept: ['{meanX}.0 and {meanY}.0'], learn: learnRP6 },
            { text: 'Give the ranges as {lowX} to {highX} mm for X and {lowY} to {highY} mm for Y. You need both.',
              accept: ['4 mm for each, found as maximum minus minimum'], reject: ['a range without units'], learn: learnRP6 }
          ] },
          { n: 7, marks: 3, points: [
            { text: 'X has the larger mean zone: {meanX} mm against {meanY} mm.', learn: learnRP6 },
            { text: 'The results vary, and the ranges touch at {meet} mm, so one X plate was no larger than one Y plate.',
              accept: ['“the ranges overlap”'], learn: learnRP6 },
            { text: 'Three plates each is a small number, and no statistical test was done.',
              reject: ['“it isn’t reliable” on its own'], learn: learnRP6 },
            { text: 'The results only apply to these conditions: this organism, this concentration and this agar. So “always” is not justified.', learn: learnRP6 }
          ] },
          { n: 8, marks: 4, points: [
            { text: 'Use the same antimicrobial, concentration and volume on both agar types.', reject: ['“keep everything the same” on its own'], learn: learnRP6 },
            { text: 'Use the same microorganism, incubation temperature and incubation time.', learn: learnRP6 },
            { text: 'Include a solvent-only control on each agar type.', learn: learnRP6 },
            { text: 'Use several independently prepared plates for each agar type.', accept: ['at least three plates each'], reject: ['repeat readings of one plate'], learn: learnRP6 },
            { text: 'Measure the zones the same way, then compare means and spread.', accept: ['use a statistical test'], learn: learnRP6 },
            { text: 'This makes the agar the only variable that changes, so a difference can be linked to it.', learn: learnRP6 }
          ] }
        ]
      }
    ]
  };
})();
