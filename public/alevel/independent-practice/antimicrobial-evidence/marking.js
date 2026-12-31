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
      { n: 1, model: [
        'There is a **clear zone** around the penicillin disc, where **no bacteria are growing**.',
        'There is **no clear zone** around the control disc.',
        'The control disc shows that the clear zone is **caused by the antibiotic**, __not__ by the water or the disc.'
      ], parts: [
        { id: '1a', marks: 2, points: [
          'Clear zone around the penicillin disc or no bacteria growing there',
          'No clear zone around the control disc or bacteria grow up to the disc'
        ] },
        { id: '1b', marks: 1, points: [
          { short: 'Shows the clear zone is caused by the antibiotic (__not__ the water or the disc)', small: 'Reject: “to make it a fair test”.' }
        ] }
      ] },
      { n: 2, model: [
        'Penicillin: radius = {rP} mm',
        'Area = 3.142 × {rP}² = **{areaP} mm²**',
        'Streptomycin: radius = {rS} mm',
        'Area = 3.142 × {rS}² = **{areaS} mm²**',
        'Times larger = ⟦{areaP}|{areaS}⟧ = {factor}'
      ], parts: [
        { id: '2a', marks: 2, points: [
          { short: '3.142 × {rP}² or {areaPraw}', small: 'Also tick this for a correct answer with no working.' },
          { short: '{areaP} (mm²)', small: 'Reject: {diamP}, from using the diameter as the radius.' }
        ] },
        { id: '2b', marks: 1, points: [
          { short: '{areaS} (mm²)', small: 'Or {diamS}, if you also used the diameter in Q2a.' }
        ] },
        { id: '2c', marks: 1, points: [
          { short: '{factor} (no unit)', small: 'Or your Q2a answer divided by your Q2b answer.' }
        ] }
      ] },
      { n: 3, model: [
        'There **is a clear zone** around the streptomycin disc, so streptomycin **inhibits the growth** of the bacteria.',
        'There is **no clear zone around the control disc**, so the clear zone is caused by streptomycin.',
        'Streptomycin may **diffuse more slowly** through the agar, so its clear zone is smaller.'
      ], parts: [
        { id: '3a', marks: 2, points: [
          'Clear zone around the streptomycin disc, so streptomycin inhibits growth (or kills the bacteria)',
          'No clear zone around the control disc, so streptomycin caused the clear zone'
        ] },
        { id: '3b', marks: 1, points: [
          { short: 'Streptomycin diffuses more slowly (or less far) through the agar', small: 'Reject: “the bacteria are resistant”.' }
        ] }
      ] },
      { n: 4, model: [
        'The edge was not sharp, so the students **judged the edge in different places**.',
        'Measure the diameter again **at 90°** to the first measurement and **calculate a mean**.',
        'Measuring one plate three times only shows **how much the measuring varies**.',
        'Measuring three separate plates shows **how much the effect of the antibiotic varies between plates**.'
      ], parts: [
        { id: '4a', marks: 1, points: [
          { short: 'Judged the edge of the clear zone in different places or measured across different parts of the zone', small: 'Reject: “human error”.' }
        ] },
        { id: '4b', marks: 1, points: [
          { short: 'Measure again at 90° (or in several directions) AND calculate a mean', small: 'Reject: “be more careful”.' }
        ] },
        { id: '4c', marks: 2, points: [
          'One plate, three times: shows how much the measuring varies',
          { short: 'Three plates: shows how much the effect varies between plates or whether the result is repeatable', small: 'Reject: “more accurate”.' }
        ] }
      ] },
      { n: 5, model: [
        'Penicillin mean = ⟦{sumP}|5⟧ = {meanP} mm',
        'Streptomycin mean = ⟦{sumS}|5⟧ = {meanS} mm',
        'Penicillin range: {meanP} ± {twoP}, so **{loP} to {hiP} mm**',
        'Streptomycin range: {meanS} ± {twoS}, so **{loS} to {hiS} mm**',
        '**The ranges overlap**, so the __difference__ between the means is likely to be **due to chance**.'
      ], parts: [
        { id: '5a', marks: 1, points: ['{meanP} AND {meanS} (mm)'] },
        { id: '5b', marks: 1, learn: { href: '/alevel/#catchup-a4-sampling', label: 'Learn: sampling and standard deviation' }, points: [
          { short: '{loP} to {hiP} AND {loS} to {hiS} (mm)', small: 'Or correct ranges from your own means.' }
        ] },
        { id: '5c', marks: 1, learn: { href: '/alevel/#catchup-a4-sampling', label: 'Learn: sampling and standard deviation' }, points: [
          { short: 'Ranges overlap AND the __difference__ between the means is likely to be due to chance (or not significant)', small: 'Reject: “the results are due to chance”.' }
        ], note: 'An overlap only suggests this. A statistical test is needed to find out whether the difference is significant.' }
      ] },
      { n: 6, model: [
        'Supports: the **mean** diameter is **larger for penicillin**, {meanP} mm compared with {meanS} mm.',
        'Does not support: on **plate 2**, the clear zone was **larger for streptomycin**, so penicillin does not always produce the larger zone.',
        'Does not support: the **standard deviations overlap**, so the **difference between the means** is likely to be **due to chance**.',
        'Does not support: only **one species** of bacterium was tested, so other species may give different results.'
      ], parts: [
        { id: '6', marks: 3, ask: 'The word to test is “always”. Find results that agree and results that do not, then say what the standard deviations show.', any: 'any three, from both sides', needs: { point: 0, otherwiseMax: 2 }, points: [
          'Supports: mean is larger for penicillin or larger on plates 1, 3 and 5',
          'Does not support: streptomycin larger on plate 2 or equal on plate 4',
          'Does not support: standard deviations overlap, so the difference is likely to be due to chance',
          { short: 'Does not support: only one species (or one concentration, or one type of agar) tested', small: 'Ignore “small sample size” or “no statistical test” on its own.' }
        ] }
      ] },
      { n: 7, model: [
        'Penicillin may **diffuse further** through the second type of agar.',
        'So the **type of agar** may have caused the larger clear zones, __not__ a change in the bacteria.'
      ], parts: [
        { id: '7', marks: 2, points: [
          'Penicillin may diffuse further (or faster) through the second agar, or the bacteria may grow more slowly on it',
          { short: 'So the agar (__not__ a change in the bacteria) may have caused the larger clear zones', small: 'Reject: “the bacteria became less resistant”.' }
        ] }
      ] },
      { n: 8, model: [
        'Control variables: for example, the **concentration of the penicillin solution** and the **temperature** the plates are kept at.',
        'Control: a disc soaked in **sterile water**, on **each type of agar**.'
      ], parts: [
        { id: '8a', marks: 2, any: 'any two', points: [
          'Species of bacterium', 'Volume of bacterial culture spread on the plate', 'Concentration of penicillin solution',
          'Diameter of the filter paper disc', 'Depth of the agar', 'Temperature the plates are kept at', 'Time the plates are kept for'
        ], note: 'Reject “type of agar”, which is the variable she changes, and “amount” of anything.' },
        { id: '8b', marks: 1, points: [
          { short: 'Disc soaked in sterile water (or with no penicillin) AND on each type of agar', small: 'Reject: “a plate with no disc”.' }
        ] }
      ] }
    ]
  };
})();
