import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

export function checkALevelScientificPrecision() {
  const window = {};
  const source = new URL("../public/alevel/teaching-data.js", import.meta.url);
  runInNewContext(readFileSync(source, "utf8"), { window });
  const { practical, precision, countercurrent, causal, mechanisms } = window.ALevelTeachingFamilies;

  // An absorbance threshold represents the same product amount only with
  // comparable calibration and volumes. An endpoint amount is not an initial rate.
  const endpoint = practical.tasks[0];
  assert.match(endpoint.stimulus, /equal volume/i);
  assert.match(endpoint.stimulus, /same calibration curve/i);
  assert.match(endpoint.options[endpoint.answer], /when .* reaches the same absorbance/i);
  assert.match(practical.model.join(" "), /calibration for each solvent/i);
  assert.match(practical.model.join(" "), /equal solution volumes/i);
  assert.match(practical.model.join(" "), /initial gradient of pigment amount against time/i);

  // Product accumulation at one time point supports an endpoint comparison.
  // Without the stated controls it would not support the same causal claim.
  const inhibitor = causal.tasks[10];
  assert.match(inhibitor.stimulus, /vary only .* inhibitor concentration/i);
  assert.match(inhibitor.stimulus, /start without product.*product is stable/i);
  assert.match(inhibitor.options[inhibitor.answer], /less product.*formed by 30 s/i);
  assert.match(inhibitor.why, /one endpoint per reaction cannot show how its rate changed/i);

  // Keep the gradients clear in the model and in the premise of each question.
  assert.match(precision.model[0], /inside is negative relative to the outside/i);
  assert.match(precision.model[0], /sodium ion concentration is higher outside/i);
  assert.match(countercurrent.model.join(" "), /higher to lower oxygen partial pressure/i);
  assert.match(countercurrent.model.join(" "), /do not count oxygen bound to haemoglobin/i);
  const collectingDuct = mechanisms.tasks[3];
  assert.match(collectingDuct.stimulus, /tissue fluid has a lower water potential/i);
  assert.match(collectingDuct.stimulus, /difference is the same/i);
  assert.match(collectingDuct.options[collectingDuct.answer], /faster net osmosis out of the duct/i);

  const topicPage = new URL("../public/alevel/index.html", import.meta.url);
  const lines = readFileSync(topicPage, "utf8").split("\n");
  function topicQuestion(phrase) {
    const line = lines.find(text => text.trimStart().startsWith('{"t":') && text.includes(phrase));
    assert.ok(line, `Missing topic question containing ${phrase}`);
    return JSON.parse(line.trim().replace(/,$/, ""));
  }

  // Topic 2: preserve the premises and feedback of the corrected questions.
  const fraction = topicQuestion("pellet would be enriched in mitochondria");
  assert.match(fraction.why, /may contain other components/i);
  const antibiotic = topicQuestion("inhibit bacterial protein synthesis more");
  assert.match(antibiotic.why, /mitochondrial ribosomes/i);
  const antigen = topicQuestion("What is an antigen?");
  assert.match(antigen.opts[antigen.a], /recognised by the immune system/i);
  assert.match(antigen.why, /polysaccharides.*soluble/i);
  const elisa = topicQuestion("indirect ELISA for antibodies in a patient");
  assert.match(elisa.why, /antigen is fixed.*patient antibodies bind.*second antibody/i);
  const cyanide = topicQuestion("As ATP supply falls");
  assert.match(cyanide.why, /progressively weakens/i);
  assert.match(cyanide.why, /do not disappear instantly/i);
  const humoral = lines.find(line => line.includes('id:"humoral"'));
  assert.match(humoral, /one clone.*polyclonal response/i);

  // RP3 once reused one figure name for two independently scaled graphs.
  const concentration = topicQuestion("concentration of sucrose that has the same water potential as the potato tissue");
  const waterPotential = topicQuestion("Which plotted point shows a loss of 10%");
  assert.notEqual(concentration.fig, waterPotential.fig);
  assert.equal(concentration.unit, "mol dm⁻³");
  assert.equal(waterPotential.unit, "kPa");
  for (const question of [concentration, waterPotential]) {
    assert.equal(lines.filter(line => line.startsWith("FIGS." + question.fig + "=")).length, 1);
  }

  const logGrowth = topicQuestion("A graph of bacterial numbers uses a log scale");
  assert.match(logGrowth.q, /straight and rises/i);
  assert.match(logGrowth.opts[logGrowth.a], /increasing exponentially/i);
  const optimum = topicQuestion("the optimum temperature is exactly 40");
  assert.match(optimum.opts2[optimum.a2], /highest measured mean/i);
  assert.match(optimum.opts2[optimum.a2], /between tested temperatures/i);
  assert.match(optimum.why, /SD bars describe variation/i);
  const repeatability = topicQuestion("Which term describes this agreement");
  assert.match(repeatability.q, /same method and equipment/i);
  assert.equal(repeatability.opts[repeatability.a], "Repeatable");
  assert.match(repeatability.opts2[repeatability.a2], /same person/i);
  const abo = topicQuestion("Two people with blood group AB");
  assert.equal(abo.opts[abo.a], "1 A : 2 AB : 1 B");
  assert.match(abo.why, /both heterozygous combinations produce A and B antigens/i);
  const snapdragon = topicQuestion("In snapdragons");
  assert.equal(snapdragon.opts[snapdragon.a], "1 red : 2 pink : 1 white");
  assert.match(snapdragon.why, /incomplete dominance/i);
  const mouse = topicQuestion("201 were yellow and 99 were grey");
  assert.match(mouse.opts2[mouse.a2], /2 : 1.*lethal YY genotype predicts/);
  assert.match(mouse.why, /counts at birth alone cannot establish/i);
  // The ecological interpretation depends on the conditions in the stem.
  const competition = topicQuestion("same limiting food");
  assert.match(competition.opts[competition.a], /exclude the other from this habitat/);
  assert.match(competition.why, /overlap.*coexistence/i);
  const predator = topicQuestion("Which graph fits the predator counts?");
  assert.match(predator.q, /repeated prey peaks/i);
  assert.equal(predator.graphs[predator.a], "osc");
  const beetles = topicQuestion("edge of an open quadrat");
  assert.match(beetles.opts[beetles.a], /missed or counted twice/);
  assert.match(beetles.why, /slow-moving animals/i);
  const margins = topicQuestion("Farmers were paid to leave field margins uncut");
  assert.equal(margins.opts[margins.a], "Answer B");
  assert.match(margins.cards[1], /one percentage point.*variation among fields/i);
  const boiledEnzyme = topicQuestion("Why include the mixture with boiled enzyme");
  assert.match(boiledEnzyme.q, /otherwise identical/i);
  assert.match(boiledEnzyme.q, /boiled and cooled/i);
  assert.match(boiledEnzyme.opts[boiledEnzyme.a], /test whether active enzyme is needed/i);
  assert.match(boiledEnzyme.why, /supports a role for active enzyme/i);
  const heterozygotes = topicQuestion("What is the frequency of heterozygotes?");
  assert.match(heterozygotes.q, /Hardy–Weinberg equilibrium/i);
  assert.match(heterozygotes.q, /homozygous recessive/i);
  assert.equal(heterozygotes.opts[heterozygotes.a], "0.48");

  const rabbits = topicQuestion("Line 7 gives a resistant phenotype frequency");
  assert.match(rabbits.q, /model a two-allele population at Hardy–Weinberg equilibrium/);
  assert.equal(rabbits.a, Number(Math.sqrt(0.30).toFixed(2)));
  assert.match(rabbits.why, /Selection.*phenotype count alone cannot establish equilibrium/);
  const otherRabbits = topicQuestion("16 resistant rabbits in every 100");
  assert.equal(otherRabbits.alt, rabbits.alt);
  assert.match(otherRabbits.q, /Hardy–Weinberg equilibrium/);
  assert.equal(otherRabbits.a, Math.sqrt(0.16));

  // Bees in a real colony are not genetically identical; the question uses a
  // named teaching model and must not present simulated results as evidence.
  const beePassage = lines.find(line => line.includes('id:"pass8b"'));
  assert.ok(beePassage);
  assert.match(beePassage, /individual genomes can differ/i);
  assert.match(beePassage, /results are simulated/i);
  assert.match(beePassage, /certain gene promoters reduces transcription/i);
  assert.doesNotMatch(beePassage, /all female and have the same genome/i);
  const beeExpression = topicQuestion("queens and workers share many genes");
  assert.match(beeExpression.opts[beeExpression.a], /which genes are expressed/i);
  assert.match(beeExpression.why, /does not mean individual bees have identical genomes/i);
  const beeMethylation = topicQuestion("methylating the promoter of one of the selected genes");
  assert.match(beeMethylation.opts[beeMethylation.a], /transcription is reduced/i);
  assert.match(beeMethylation.why, /effects depend on context/i);
  const beeEvaluation = topicQuestion("royal jelly makes queens only");
  assert.match(beeEvaluation.opts[beeEvaluation.a], /simulated data do not establish/i);
  const beePercentage = topicQuestion("simulated repeat, 63 of 90");
  assert.equal(beePercentage.a, 100 * 63 / 90);
  assert.match(beePercentage.q, /simulated/i);

  // Fertiliser properties and losses depend on the material and conditions.
  const fertiliserSort = topicQuestion("these two example fertilisers");
  assert.match(fertiliserSort.cats[0], /manure containing organic matter/i);
  assert.match(fertiliserSort.cats[1], /labelled nitrate solution/i);
  assert.match(fertiliserSort.why, /manure can also contain readily available ions/i);
  const fertiliserLeaching = topicQuestion("compost with little soluble nitrate");
  assert.match(fertiliserLeaching.q, /same total amount of nitrogen/i);
  assert.match(fertiliserLeaching.q, /identical soil.*heavy rain/i);
  assert.match(fertiliserLeaching.opts[fertiliserLeaching.a], /already dissolved/i);
  assert.match(fertiliserLeaching.why, /manure or compost can also contain readily available ions and can leach/i);
  assert.equal(fertiliserLeaching.staticActions, true);

  // A one-word correction must not contain several independently wrong claims.
  const meiosisError = topicQuestion("A student wrote this about meiosis from a diploid starting cell");
  assert.equal(meiosisError.text, "Meiosis normally produces two haploid cells from one diploid cell.");
  assert.equal(meiosisError.asks[0][1], "two");
  assert.match(meiosisError.why, /four haploid cells from one diploid/i);
  const meiosisKey = lines.find(line => line.includes('id:"meiosis",title:"Meiosis"'));
  assert.match(meiosisKey, /generate <b>genetic variation<\/b>/i);
  assert.match(meiosisKey, /same chromosome number as the parent cell/i);
  const meiosisComparison = topicQuestion("Starting with a diploid cell, give two differences");
  assert.match(meiosisComparison.why, /individual gametes may share the same combination/i);
  console.log("A-level scientific precision: measurement, inference and gradient safeguards verified.");
}
