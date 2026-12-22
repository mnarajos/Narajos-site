(function () {
  'use strict';

  const observations = `<p>Students compared two starting glucose concentrations in baker’s yeast suspensions. They used independently prepared tubes with the same yeast and methylene blue concentrations, pH, temperature and final volume. They checked each tube every minute and recorded the first check at which blue was absent.</p>
  <div class="osm-table-wrap" role="region" tabindex="0" aria-label="Simulated yeast endpoints">
    <table>
      <caption>First recorded times without blue</caption>
      <thead><tr><th scope="col">Repeat</th><th scope="col">Lower glucose</th><th scope="col">Higher glucose</th></tr></thead>
      <tbody>
        <tr><th scope="row">1</th><td>4 min</td><td>3 min</td></tr>
        <tr><th scope="row">2</th><td>7 min</td><td>4 min</td></tr>
        <tr><th scope="row">3</th><td>Not reached by 10 min</td><td>5 min</td></tr>
      </tbody>
    </table>
  </div>
  <p>These data are simulated. Use ⟦1|recorded time⟧ as a comparative index of dye reduction.</p>`;

  const tasks = {
    'challenge-mean': {
      route: 'challenge', title: 'Calculate a mean rate index', intro: observations,
      prompt: 'Calculate the mean of the three rate indices at the higher glucose concentration. Give your answer to two significant figures.',
      kind: 'number', answer: 0.26, tolerance: 0.0005, unitLabel: 'min⁻¹',
      hints: ['Find the reciprocal of the recorded time for each tube before calculating the mean.'],
      correct: '⟦1|3⟧ + ⟦1|4⟧ + ⟦1|5⟧ = 0.333… + 0.25 + 0.20 = 0.783… min⁻¹. Mean = ⟦0.783…|3⟧ = 0.261… min⁻¹, or 0.26 min⁻¹ to two significant figures.',
      retry: 'Average the three individual indices. The reciprocal of the mean time is a different calculation.',
      model: 'The mean of 0.333…, 0.25 and 0.20 min⁻¹ is 0.261… min⁻¹. Round the mean to 0.26 min⁻¹.',
      next: 'challenge-bound'
    },
    'challenge-bound': {
      route: 'challenge', title: 'Use an observation limit', intro: observations,
      prompt: 'A student enters 0.10 min⁻¹ as the exact index for the unfinished lower-glucose tube. Explain how to use the observation instead. Compare its possible index with those from the higher-glucose tubes.',
      kind: 'written',
      hints: ['If the endpoint occurred later, what happens to the reciprocal when its time exceeds 10 minutes?'],
      criteria: 'Record that the endpoint was not reached by 10 minutes. If reached later, the time exceeds 10 minutes and the reciprocal is below 0.10 min⁻¹. This is an upper bound, below every recorded higher-glucose index (0.20 to 0.333… min⁻¹). An exact index cannot be assigned from these data.',
      model: 'Blue was still present at 10 minutes. If it clears later, dividing 1 by a time greater than 10 gives an index below 0.10 min⁻¹. The smallest higher-glucose index is ⟦1|5⟧ = 0.20 min⁻¹. The comparison therefore supports slower dye reduction in this lower-glucose tube, even though we cannot give it an exact index.',
      next: 'challenge-conclusion'
    },
    'challenge-conclusion': {
      route: 'challenge', title: 'Assess the glucose comparison', intro: observations,
      prompt: 'Evaluate the claim that increasing glucose made every tube respire faster. Use one comparison from the table and suggest one improvement that could strengthen the conclusion.',
      kind: 'written',
      hints: ['Do the recorded times overlap? Does the dye directly measure a volume of oxygen consumed or carbon dioxide released?'],
      criteria: 'The 4-minute lower-glucose result is earlier than the 5-minute higher-glucose result, so not every tube follows the claimed pattern. The overall observations support faster dye reduction in the higher-glucose group under these conditions. Reciprocal endpoint times are an indirect index and do not directly measure gas exchange. Suggest an improvement and explain its relevance, such as independent repeats for variation, shorter observation intervals for timing resolution, or a consistent optical threshold for judging the endpoint.',
      model: 'The groups show an overall difference in recorded endpoints, but one lower-glucose tube cleared at 4 minutes and one higher-glucose tube took 5 minutes. The index follows dye reduction and is not a direct measurement of oxygen uptake or carbon dioxide production. I would repeat the comparison with more independently prepared tubes and the same measurement rule to see how much the results vary within each group.',
      next: null
    }
  };

  window.RP9YeastEvidence = window.NarajosLearningPilot.create({
    practicalId: 'practical-9',
    pageHeadingId: 'rp9-page-heading',
    topicHref: '#topic-a5',
    showTopicLink: false,
    storagePrefix: 'narajos.alevel.rp9-yeast-evidence.v1.',
    tasks,
    previousTask: {'challenge-bound': 'challenge-mean', 'challenge-conclusion': 'challenge-bound'},
    routeInfo: {challenge: {title: 'Challenge', description: 'Evaluate evidence from a yeast investigation.', first: 'challenge-mean'}},
    singleReteach: true,
    targetedTeaching: (_route, id) => ({
      'challenge-mean': '<p>Under matched conditions, a shorter recorded endpoint time gives a larger comparative index. Calculate 1 ÷ time for each tube before averaging the indices.</p>',
      'challenge-bound': '<p>The final observation time is not an observed endpoint. If the endpoint is reached after that time, its reciprocal will be smaller than the reciprocal of the final observation time.</p>',
      'challenge-conclusion': '<p>Compare the observed groups before explaining the biology. A dye change measures an indicator response. Repeat measurements in independently prepared tubes and consider how often and how consistently the endpoint is judged.</p>'
    })[id],
    reteachTarget: () => 'challenge-mean'
  });
})();
