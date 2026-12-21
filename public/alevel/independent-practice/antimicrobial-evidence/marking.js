/* Antimicrobial evidence: problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   Every problem set is built from one rule, so the mark scheme is always worked
   out from the numbers the learner sees; scripts/check-independent-practice.mjs
   checks each set. The plate values were chosen so that the ± 2 standard
   deviation ranges overlap and a t-test also finds no significant difference. */
(function () {
  'use strict';
  var PI = 3.142;
  var SHIFT = { A: 0, B: 2, C: -4 };              // mm added to every diameter in set A
  var PEN = [24, 19, 28, 22, 26], STR = [20, 24, 17, 22, 18]; // plates 1 to 5, set A
  var SD_P = 3.5, SD_S = 2.9;                      // sample standard deviations, the same in every set

  function sf3(x) {
    var places = Math.max(0, 2 - Math.floor(Math.log(Math.abs(x)) / Math.LN10));
    return places ? x.toFixed(places) : String(Number(x.toPrecision(3)));
  }
  function mean(a) { return a.reduce(function (t, v) { return t + v; }, 0) / a.length; }
  function derive(set) {
    var pen = PEN.map(function (v) { return v + SHIFT[set]; }), str = STR.map(function (v) { return v + SHIFT[set]; });
    var P = pen[0], S = str[0], aP = PI * P * P / 4, aS = PI * S * S / 4, mP = mean(pen), mS = mean(str);
    var v = {
      P: String(P), S: String(S), rP: String(P / 2), rS: String(S / 2),
      areaP: sf3(aP), areaS: sf3(aS),
      areaP1: aP.toFixed(1), areaPraw: String(Number(aP.toFixed(3))), areaS1: aS.toFixed(1),
      diamP: sf3(PI * P * P), diamS: sf3(PI * S * S),
      factor: sf3(aP / aS), ratioD: sf3(P / S), inverse: sf3(aS / aP),
      meanP: mP.toFixed(1), meanS: mS.toFixed(1), wholeP: String(Math.round(mP)), wholeS: String(Math.round(mS)),
      sumP: String(mP * 5), sumS: String(mS * 5), sdP: SD_P.toFixed(1), sdS: SD_S.toFixed(1),
      twoP: (2 * SD_P).toFixed(1), twoS: (2 * SD_S).toFixed(1),
      loP: (mP - 2 * SD_P).toFixed(1), hiP: (mP + 2 * SD_P).toFixed(1), loS: (mS - 2 * SD_S).toFixed(1), hiS: (mS + 2 * SD_S).toFixed(1),
      oneLoP: (mP - SD_P).toFixed(1), oneHiP: (mP + SD_P).toFixed(1), oneLoS: (mS - SD_S).toFixed(1), oneHiS: (mS + SD_S).toFixed(1)
    };
    pen.forEach(function (x, i) { v['P' + (i + 1)] = String(x); });
    str.forEach(function (x, i) { v['S' + (i + 1)] = String(x); });
    return v;
  }

  // Redraws the clear zones to scale (4 drawing units = 1 mm) for the chosen set.
  function draw(v, doc) {
    [['p', v.P, 'penicillin'], ['s', v.S, 'streptomycin']].forEach(function (z) {
      var zone = doc.getElementById('plate-' + z[0]);
      if (!zone) return;
      var r = Number(z[1]) * 2, x = Number(zone.getAttribute('cx')), y = Number(zone.getAttribute('cy'));
      zone.setAttribute('r', r);
      var line = doc.getElementById('plate-' + z[0] + '-line');
      line.setAttribute('x1', x - r); line.setAttribute('x2', x + r);
      doc.getElementById('plate-' + z[0] + '-name').setAttribute('y', y + r + 19);
      var mm = doc.getElementById('plate-' + z[0] + '-mm');
      mm.setAttribute('y', y + r + 38); mm.textContent = z[1] + ' mm';
    });
    var desc = doc.getElementById('plate-desc');
    if (desc) desc.textContent = 'The plate is covered by a lawn of bacteria. The penicillin disc is in the centre of a pale circle ' + v.P + ' mm across. The streptomycin disc is in the centre of a pale circle ' + v.S + ' mm across. The lawn reaches the edge of the control disc. A scale bar shows 10 mm.';
  }

  window.NARAJOS_IP = {
    id: 'alevel/antimicrobial-evidence',
    title: 'Antimicrobial evidence',
    time: 'about 35 to 50 minutes, in one sitting.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    problemSets: ['A', 'B', 'C'],
    derive: derive,
    draw: draw,
    learn: { href: '/alevel/#practical-6?route=learn', label: 'Learn: required practical 6, antimicrobial substances' },
    back: { href: '/alevel/#practical-6', label: 'Return to required practical 6' },
    next: {
      practice: { href: '/alevel/#practical-6?route=challenge', label: 'Challenge: required practical 6' },
      video: { href: 'https://www.youtube.com/watch?v=YI3tsmFsrOg', creator: 'Kurzgesagt', title: 'The deadliest being on planet Earth: the bacteriophage', site: 'YouTube' }
    },
    questions: [
      { n: 1, parts: [
        { id: '1a', marks: 2, points: [
          { text: 'There is a clear zone around the penicillin disc, where no bacteria are growing.',
            accept: ['“zone of inhibition”', '“clear area”', '“no bacteria visible”'],
            ignore: ['“the bacteria were killed”, because the question asks what you can see'] },
          { text: 'There is no clear zone around the control disc.',
            accept: ['“bacteria are growing right up to the disc”'] }
        ] },
        { id: '1b', marks: 1, points: [
          { text: 'It shows that a clear zone is caused by the antibiotic, and not by the water or the disc. Either the water or the disc is enough.',
            accept: ['“so that any clear zone is caused by the antibiotic”', '“to show that water has no effect on the growth of the bacteria”'],
            reject: ['“to make it a fair test”'],
            ignore: ['“to compare the results”, unless you say what the comparison shows'] }
        ] }
      ] },
      { n: 2, model: [
        'Penicillin: radius = {rP} mm',
        'Area = 3.142 × {rP}² = **{areaP} mm²**',
        'Streptomycin: radius = {rS} mm',
        'Area = 3.142 × {rS}² = **{areaS} mm²**',
        'Times larger = ⟦{areaP}|{areaS}⟧ = {factor}'
      ], parts: [
        { id: '2a', marks: 2, answer: { text: 'Is your answer {areaP} mm²?' },
          note: 'If you left out mm², add it in your marking colour.',
          points: [
            { ask: 'You can still get 1 mark. Did you:', text: 'Write 3.142 × {rP}² in your working?',
              accept: ['{areaP1} or {areaPraw}, which are not to 3 significant figures', '{diamP}, from using the diameter instead of the radius'] }
          ] },
        { id: '2b', marks: 1, answer: { text: 'Is your answer {areaS} mm²?' },
          points: [
            { ecf: true, ask: 'You can still get the mark. Did you:', text: 'Get {diamS} because you also used the diameter in Q2a? You have already lost a mark for that mistake.',
              reject: ['{areaS1}, which is not to 3 significant figures'] }
          ] },
        { id: '2c', marks: 1, answer: { text: 'Is your answer {factor}?' },
          note: 'This answer has no units, because it compares two areas.',
          points: [
            { ecf: true, ask: 'You can still get the mark. Did you:', text: 'Correctly divide your own answer to Q2a by your own answer to Q2b?',
              reject: ['{ratioD}, from dividing the diameters', '{inverse}, from dividing streptomycin by penicillin'] }
          ] }
      ] },
      { n: 3, parts: [
        { id: '3a', marks: 2, points: [
          { text: 'There is a clear zone around the streptomycin disc, so streptomycin inhibits the growth of the bacteria. You do not need the value of {S} mm for this mark.',
            accept: ['“streptomycin kills the bacteria”'] },
          { text: 'There is no clear zone around the control disc, so the clear zone is caused by streptomycin.',
            accept: ['“the control is 0 mm, so the water did not cause it”'] }
        ] },
        { id: '3b', marks: 1, points: [
          { text: 'Streptomycin diffuses more slowly through the agar.',
            accept: ['“it does not diffuse as far”', '“it is a larger molecule, so it diffuses more slowly”'],
            reject: ['“the bacteria are resistant to streptomycin”'],
            ignore: ['“less streptomycin was used”, because the concentrations were the same'] }
        ] }
      ] },
      { n: 4, parts: [
        { id: '4a', marks: 1, points: [
          { text: 'They judged the edge of the clear zone to be in different places.',
            accept: ['“they measured across different parts of the zone”', '“one did not measure through the centre”'],
            reject: ['“human error” on its own'] }
        ] },
        { id: '4b', marks: 1, points: [
          { text: 'Measure the diameter again at 90° to the first measurement and calculate a mean.',
            accept: ['“measure in several directions and calculate a mean”', '“agree where the edge is before measuring”'],
            reject: ['“be more careful”', '“use better equipment” without saying what'] }
        ] },
        { id: '4c', marks: 2, points: [
          { text: 'Measuring one plate three times only shows how much the measuring varies.',
            accept: ['“it only checks the measurement”'] },
          { text: 'Measuring three separate plates shows how much the effect of the antibiotic varies between plates.',
            accept: ['“it shows whether the result is repeatable”', '“it lets you identify anomalies between plates”'],
            reject: ['“it is more accurate”'] }
        ] }
      ] },
      { n: 5, model: [
        'Penicillin mean = ⟦{sumP}|5⟧ = {meanP} mm',
        'Streptomycin mean = ⟦{sumS}|5⟧ = {meanS} mm',
        'Penicillin range: {meanP} ± {twoP}, so **{loP} to {hiP} mm**',
        'Streptomycin range: {meanS} ± {twoS}, so **{loS} to {hiS} mm**',
        '**The ranges overlap**, so the **difference between the means** is likely to be **due to chance**.'
      ], parts: [
        { id: '5a', marks: 1, answer: { text: 'Are your answers {meanP} mm and {meanS} mm?', help: 'You need both for the mark.',
          reject: ['{wholeP} and {wholeS}, which are not to 3 significant figures'] } },
        { id: '5b', marks: 1, learn: { href: '/alevel/#catchup-a4-sampling', label: 'Learn: sampling and standard deviation' },
          answer: { text: 'Are your answers {loP} to {hiP} mm for penicillin and {loS} to {hiS} mm for streptomycin?', help: 'You need both for the mark.' },
          points: [
            { ecf: true, ask: 'You can still get the mark. Did you:', text: 'Correctly use your own means from Q5a, adding and subtracting 2 standard deviations?',
              reject: ['{oneLoP} to {oneHiP} and {oneLoS} to {oneHiS}, from using only 1 standard deviation'] }
          ] },
        { id: '5c', marks: 1, learn: { href: '/alevel/#catchup-a4-sampling', label: 'Learn: sampling and standard deviation' },
          note: 'An overlap only suggests this. A statistical test is needed to find out whether the difference is significant.',
          points: [
            { text: 'The ranges overlap, so the difference between the means is likely to be due to chance. You need both parts.',
              accept: ['“the standard deviations overlap, so there is likely to be no significant difference between the means”'],
              reject: ['“the results are due to chance” or “the results are not significant”, because it is the difference between the means that is due to chance or not significant'] }
          ] }
      ] },
      { n: 6, model: [
        'Supports: the **mean** diameter is **larger for penicillin**, {meanP} mm compared with {meanS} mm.',
        'Does not support: on **plate 2**, the clear zone was **larger for streptomycin**, so penicillin does not always produce the larger zone.',
        'Does not support: the **standard deviations overlap**, so the **difference between the means** is likely to be **due to chance**.',
        'Does not support: only **one species** of bacterium was tested, so other species may give different results.'
      ], parts: [
        { id: '6', marks: 3, needs: { point: 0, otherwiseMax: 2, text: 'To get all 3 marks, you need both sides of the argument.' }, points: [
          { text: 'Supports: the mean diameter is larger for penicillin.', accept: ['“penicillin was larger on plates 1, 3 and 5”'] },
          { text: 'Does not support: on plate 2, the clear zone for streptomycin was larger.', accept: ['“on plate 4 they were the same”'] },
          { text: 'Does not support: the standard deviations overlap, so the difference between the means is likely to be due to chance.' },
          { text: 'Does not support: she tested only one species of bacterium, so the results may be different for other species.',
            accept: ['“only one concentration was tested”', '“only one type of agar was used”'],
            ignore: ['“small sample size” or “no statistical test” on its own, because you need to say how it affects this conclusion'] }
        ] }
      ] },
      { n: 7, parts: [
        { id: '7', marks: 2, points: [
          { text: 'Penicillin may diffuse further through the second type of agar, or the bacteria may grow more slowly on it. Either is enough.',
            accept: ['“diffuses faster”'] },
          { text: 'So the type of agar may have caused the larger clear zones, and not a change in the bacteria.',
            reject: ['“the bacteria became less resistant”'] }
        ] }
      ] },
      { n: 8, parts: [
        { id: '8a', marks: 2, pick: { text: 'Did you say any two of these? You get 1 mark each, up to 2.',
          options: ['Species of bacterium', 'Volume of bacterial culture spread on the plate', 'Concentration of penicillin solution', 'Diameter of the filter paper disc', 'Depth of the agar', 'Temperature the plates are kept at', 'Time the plates are kept for'],
          reject: ['“type of agar”, because this is the variable she changes'],
          ignore: ['“amount” of anything, because you need to say volume or concentration'] } },
        { id: '8b', marks: 1, points: [
          { text: 'A disc soaked in sterile water, on each type of agar. You need both parts.',
            accept: ['“a disc without penicillin on both types of agar”'],
            reject: ['“a plate with no disc”'] }
        ] }
      ] }
    ]
  };
})();
