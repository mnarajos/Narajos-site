/* AQA 7401/7402 §3.1.7: compare thermal properties in model systems. */
(function () {
  'use strict';
  const padResults = `<p>Two identical warm pads start at 34.0 °C. The same mass of water is spread on each pad. Air temperature and air speed are the same. The surrounding air differs in humidity. The readings after ten minutes are simulated.</p>
<div class="osm-table-wrap" tabindex="0" role="region" aria-label="Cooling measurements">
  <table>
    <caption>Results after ten minutes</caption>
    <thead><tr><th scope="col">Air</th><th scope="col">Water lost / g</th><th scope="col" aria-label="Final temperature in degrees Celsius">Temp. / °C</th></tr></thead>
    <tbody><tr><th scope="row">Drier</th><td>2.2</td><td>31.5</td></tr><tr><th scope="row">Humid</th><td>0.6</td><td>33.3</td></tr></tbody>
  </table>
</div>`;
  const tasks = {
    'water-heating': {
      teaching:"<ul><li>A substance can absorb energy while warming or while changing state.</li><li>Distinguish a temperature change from a change of state before choosing which thermal property is relevant.</li></ul>",
      route:'challenge', title:'Buffer a temperature change', kind:'choice',
      intro:'<p>Equal masses of water and another liquid start at the same temperature. Each absorbs the same amount of energy. Neither evaporates. The water warms by 2 °C and the other liquid by 5 °C.</p>',
      prompt:'Which property accounts for the smaller rise in the water temperature?',
      choices:[['capacity','Higher specific heat capacity'],['vaporisation','Higher specific latent heat of vaporisation'],['cohesion','Stronger cohesion']], answer:'capacity',
      hints:['The liquids stay liquid. Which property relates energy supplied to a temperature change?'],
      correct:'For the same mass and energy input, a higher specific heat capacity gives a smaller temperature rise.',
      retry:'Neither liquid changes state. Compare the temperature rises for the same energy input.',
      model:'The same energy is spread across the same mass. The smaller temperature rise indicates a higher specific heat capacity.',
      next:'water-compare',
    },
    'water-compare': {
      teaching:"<ul><li>For each object, subtract the final temperature from its starting temperature to find the fall.</li><li>For example, objects cooling from 30 °C to 24 °C and 28 °C fall by 6 °C and 2 °C, a difference of 4 °C.</li></ul>",
      route:'challenge', title:'Compare cooling by evaporation', kind:'number',
      intro:padResults,
      prompt:'How many more degrees did the pad in drier air cool?',
      answer:1.8, tolerance:0.01, unitLabel:'°C',
      hints:['Calculate each temperature fall from 34.0 °C, then compare them.'],
      correct:'The falls were 2.5 °C and 0.7 °C. The pad in drier air cooled by 1.8 °C more.',
      retry:'Subtract each final temperature from 34.0 °C, then subtract the smaller fall from the larger one.',
      model:'(34.0 − 31.5) − (34.0 − 33.3) = 1.8 °C.',
      next:'water-claim',
    },
    'water-claim': {
      teaching:"<ul><li>Distinguish the amount of material changing state from the energy transferred per unit mass.</li><li>A comparison without a proposed cause can help estimate the contribution of other processes.</li></ul>",
      route:'challenge', title:'Test an explanation for cooling', kind:'written',
      intro:padResults,
      prompt:'A student says the pad in humid air cooled less because water had a smaller latent heat of vaporisation there. Evaluate the claim and suggest a comparison that would help isolate the effect of evaporation.',
      hints:['Compare how much water left each pad. What could you measure without wetting either pad?'],
      criteria:'Use the water-loss and temperature data. Explain how evaporation transfers energy from the pad and distinguish the mass evaporating from the energy transferred per gram. Propose a dry-pad comparison with the same conditions.',
      model:'The drier air produced greater water loss (2.2 g compared with 0.6 g) and greater cooling (2.5 °C compared with 0.7 °C). Evaporation requires energy, some of which is transferred from the pad. More water evaporated in drier air. The results do not establish a different latent heat per gram. Compare equivalent dry pads at both humidities with the same starting temperature, airflow and air temperature. Their temperature changes would help estimate cooling through other routes. Repeat the wet and dry comparisons to see how consistent the differences are.',
      next:null,
    },
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId:'challenge-a1-water',
    pageHeadingId:'water-thermal-heading',
    topicHref:'/ocr-biology-a/module2/water/',
    showTopicLink:false,
    storagePrefix:'narajos.ocr-a.biology.water.thermal.v1.',
    tasks,
    previousTask:{'water-compare':'water-heating','water-claim':'water-compare'},
    routeInfo:{challenge:{title:'Challenge',description:'Use measurements to explain temperature changes.',first:'water-heating'}},
    singleReteach:true,
    targetedTeaching:()=>'<p>Specific heat capacity is the energy needed to warm 1 kg by 1 °C. Specific latent heat of vaporisation is the energy needed to evaporate 1 kg without changing its temperature. Sweating cools when water evaporates, because energy is transferred from the skin.</p>',
    reteachTarget:()=> 'water-heating',
  });
  window.OcrWaterThermalEvidence = pilot;
})();
