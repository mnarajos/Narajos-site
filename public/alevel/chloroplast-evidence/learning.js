(function () {
  'use strict';

  const observations = `<p>Students used the same chloroplast suspension for the bright and dim tubes. They added the same amount of DCPIP to each tube and held all tubes at the same temperature. The bright control contained buffer in place of the suspension. Each reading was taken against an appropriate dye-free blank.</p>
  <div class="osm-table-wrap" role="region" tabindex="0" aria-label="Simulated DCPIP absorbance readings">
    <table>
      <caption>Simulated absorbance readings</caption>
      <thead><tr><th scope="col">Time / min</th><th scope="col">Bright</th><th scope="col">Dim</th><th scope="col">Bright control</th></tr></thead>
      <tbody>
        <tr><th scope="row">0</th><td>0.80</td><td>0.80</td><td>0.80</td></tr>
        <tr><th scope="row">2</th><td>0.60</td><td>0.72</td><td>0.78</td></tr>
        <tr><th scope="row">6</th><td>0.48</td><td>0.58</td><td>0.75</td></tr>
      </tbody>
    </table>
  </div>`;

  const tasks = {
    'challenge-rate': {
      route: 'challenge', title: 'Calculate an early rate', intro: observations,
      prompt: 'Calculate the mean fall in absorbance per minute in the bright tube over the first two minutes.',
      kind: 'number', answer: 0.10, tolerance: 0.0005, unitLabel: 'min⁻¹',
      hints: ['Use the difference between the readings at 0 and 2 minutes. Divide this fall by the time interval.'],
      correct: '(0.80 − 0.60) ÷ 2 = 0.10 min⁻¹. This is a mean rate over the first two minutes.',
      retry: 'The fall in absorbance is 0.20. Divide by the elapsed time to obtain a rate.',
      model: 'The mean fall in absorbance was (0.80 − 0.60) ÷ 2 = 0.10 min⁻¹.',
      next: 'challenge-background'
    },
    'challenge-background': {
      route: 'challenge', title: 'Interpret the control', intro: observations,
      prompt: 'Compare the early rates in the bright tube and bright control. A student subtracts the control rate from the bright tube rate and calls the result the exact rate of chloroplast electron transfer. Evaluate this interpretation.',
      kind: 'written', hints: ['What assumption about the background effect would make subtraction appropriate? What does the colorimeter measure directly?'],
      criteria: 'The mean falls are 0.10 and 0.01 min⁻¹. Subtracting gives 0.09 min⁻¹ as an estimate of the extra fall if the background change is additive and comparable in the two tubes. Absorbance tracks the dye under the stated conditions. It does not directly measure the number of electrons transferred.',
      model: 'The bright tube showed a greater fall, 0.10 min⁻¹ compared with 0.01 min⁻¹ in the control. The control reveals a background fall even without extract. Subtraction gives 0.09 min⁻¹ if a comparable background contributes independently in the extract tube. This is a difference in absorbance rates. An exact electron-transfer rate would require further calibration and evidence about the dye reaction.',
      next: 'challenge-plateau'
    },
    'challenge-plateau': {
      route: 'challenge', title: 'Test an explanation for the slowdown', intro: observations,
      prompt: 'A student says the slower fall in the bright tube between two and six minutes proves that electron transfer has stopped. Use the readings to assess the claim. Suggest how to investigate whether the amount of oxidised dye left has limited the later rate.',
      kind: 'written', hints: ['Does absorbance still fall after two minutes? What could you vary at the start while keeping the light intensity and amount of extract constant?'],
      criteria: 'Show that absorbance still falls by 0.12 over four minutes (0.03 min⁻¹) and explain why a slower change does not establish zero electron transfer. Compare matched preparations with different starting amounts of oxidised dye, controlling light, extract, temperature and volume. Use appropriate blanks and a no-extract control at each dye level. Compare calibrated rates or changes over time, with repeats.',
      model: 'Absorbance fell from 0.60 to 0.48 after two minutes. This is still a measurable fall, although the mean rate is lower. Compare repeat runs with different initial concentrations of oxidised DCPIP, keeping the same light intensity, extract concentration, pH, temperature and total volume. Use dye-free blanks and matched no-extract controls. If the fall slowed later in tubes that started with more oxidised dye, this would support the idea that dye availability limited the later rate. This pattern could not by itself rule out other changes in the extract.',
      next: null
    }
  };

  window.RP8LightEvidence = window.NarajosLearningPilot.create({
    practicalId: 'practical-8',
    pageHeadingId: 'rp8-page-heading',
    topicHref: '#topic-a5',
    showTopicLink: false,
    storagePrefix: 'narajos.alevel.rp8-light-evidence.v1.',
    tasks,
    previousTask: {'challenge-background': 'challenge-rate', 'challenge-plateau': 'challenge-background'},
    routeInfo: {challenge: {title: 'Challenge', description: 'Interpret data from a DCPIP investigation.', first: 'challenge-rate'}},
    singleReteach: true,
    targetedTeaching: (_route, id) => ({
      'challenge-rate': '<p>The mean fall in absorbance is the decrease relative to the starting reading divided by the elapsed time. To estimate an initial rate from a curve, use a tangent at the start.</p>',
      'challenge-background': '<p>A dye-free blank sets the instrument reference. A control containing dye but no extract can reveal a change in the dye or the reading without the extract. Subtraction is justified only if an equivalent background contributes additively in the two tubes.</p>',
      'challenge-plateau': '<p>Compare changes over equal time or calculate a rate for each interval. A lower rate of change can have more than one cause. When testing a possible limiting factor, vary that factor while matching other conditions and repeat the comparisons.</p>'
    })[id],
    reteachTarget: () => 'challenge-rate'
  });
})();
