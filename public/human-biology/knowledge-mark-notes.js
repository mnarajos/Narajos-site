/* Marking notes for the written questions in the coursework units F172 to F175 (same format as
   mark-notes.js): for each mark point, wordings that earn it and common vague wordings that do not.
   Written for students checking their own answers; not OCR mark-scheme wording. Entries run in the
   order of the question's markPoints; each entry is [accepted wordings, not enough on its own]. */
(function () {
  "use strict";
  const K = window.KeystoneHumanKnowledge;
  if (!K) return;
  const notes = {
    "f173-r-graticule-reference": [
      [["the stage micrometer has a known scale spacing"], ["the slide has lines"]],
      [["compare equal spans to find the length per eyepiece division"], ["to magnify it"]]],
    "f173-r-graticule-alignment": [
      [["compare the interval between the same two alignments on both scales"], ["line them up"]],
      [["divide the known distance by the eyepiece interval count"], ["divide the readings"]]],
    "f173-r-graticule-objective": [
      [["the old factor overestimates the width"], ["the cell changes size"]],
      [["each eyepiece interval now represents a shorter actual distance"], ["higher power (without relating it to the scale)"]]],
    "f173-r-graticule-bias": [
      [["all repeats inherit the same scale error"], ["the repeats agree"]],
      [["measure a known stage span at this objective", "check the scale units or the intervals used"], ["just take the mean again"]]],
    "f174-enzymes": [
      [["enzymes break large molecules such as starch or protein into small ones", "hydrolysis makes glucose or amino acids"], ["enzymes break food down"]],
      [["small soluble molecules can cross the gut lining into the blood"], ["they get absorbed"]]],
    "f175-implant": [
      [["the blastocyst attaches to and sinks into the uterus lining (endometrium)"], ["it sticks to the uterus"]],
      [["implantation lets the placenta form, so the embryo gets oxygen and nutrients from the mother"], ["it needs to grow"]]],
    "f172-r-a1-crossing": [
      [["crossing over swaps sections of homologous chromosomes", "new combinations of alleles on one chromosome"], ["chromosomes mix", "DNA swaps (without saying between homologous chromosomes)"]],
      [["independent assortment: each pair lines up either way round", "each gamete gets a different mix of maternal and paternal chromosomes"], ["chromosomes are random"]],
      [["any sperm can fuse with any egg"], ["fertilisation (without saying it is random)"]]],
    "f172-r-a2-polygenic": [
      [["many genes each add a small effect", "polygenic"], ["it is genetic"]],
      [["diet, activity or weight also affect whether it develops"], ["lifestyle (with no example)"]],
      [["relatives share some risk alleles but there are no clear single-gene ratios", "it raises risk rather than following dominant or recessive inheritance"], ["it runs in families"]]],
    "f172-r-a3-insurance": [
      [["results are private and need the person's consent to share", "confidentiality"], ["it is personal"]],
      [["most variants raise risk but do not mean the person will become ill", "a result cannot predict ability to work"], ["the test might be wrong"]],
      [["people could be refused jobs because of their genes (discrimination)"], ["it is unfair"]]],
    "f172-r-a4-germline": [
      [["editing an embryo changes gametes too, so children would not inherit the disorder"], ["it cures it"]],
      [["off-target or unintended edits would also be passed on"], ["it is risky"]],
      [["future generations cannot consent", "could be used for non-medical changes (designer babies)"], ["it is unethical (with no reason)"]]],
    "f173-r-a1-written": [
      [["bacteria multiply at room temperature, so the count rises"], ["the sample goes off"]],
      [["the high count could suggest an infection that is not there (false positive)"], ["the result is wrong"]],
      [["collect a new sample and test it quickly, or refrigerate it"], ["do it again"]]],
    "f173-r-a3-written": [
      [["an electric field (current) pulls DNA through the gel"], ["DNA moves through the gel"]],
      [["smaller fragments move further, so bands separate by size"], ["the DNA separates"]],
      [["a match shows the DNA could be the suspect's, not how or when it got there", "other evidence is needed"], ["DNA can be planted (with no link to what a match shows)"]]],
    "f174-r-a2-written": [
      [["extra energy is stored as fat, so the person gains body fat"], ["they get fat (with no link to energy)"]],
      [["obesity is linked to cells responding less to insulin (insulin resistance)"], ["obesity causes diabetes"]],
      [["glucose is not taken up well, so blood glucose stays high"], ["sugar goes up"]]],
    "f174-r-a3-written": [
      [["blood water potential rises", "blood becomes more dilute"], ["there is more water"]],
      [["less ADH is released by the pituitary"], ["ADH changes", "more ADH"]],
      [["kidneys (collecting ducts) reabsorb less water"], ["the kidneys work harder"]],
      [["more, paler, dilute urine"], ["you go to the toilet"]]],
    "f174-r-a4-written": [
      [["the diary may be incomplete or inaccurate"], ["they lied (with no link to the record)"]],
      [["iron may be poorly absorbed, for example with coeliac disease"], ["their body does not use it"]],
      [["iron may be lost, for example by bleeding or heavy periods"], []],
      [["sample timing or handling may affect the measured iron"], ["the test is wrong"]]],
    "f175-r-a2-written": [
      [["higher risk of pre-eclampsia or gestational diabetes with twins"], ["twins are riskier (with no example)"]],
      [["twins are more likely to be born early (premature)"], []],
      [["each baby's growth is checked on ultrasound scans"], ["more scans"]],
      [["problems can be found and treated early"], ["to keep an eye on her"]]],
    "f175-r-a3-written": [
      [["the cause can lie with the male, the female or both"], ["it could be either of them (with no reason to test both)"]],
      [["semen analysis checks sperm number, movement and shape"], ["check the sperm"]],
      [["hormone tests check ovulation; imaging checks the oviducts and uterus"], ["check the woman"]],
      [["knowing the cause decides which treatment to offer"], ["so they can be treated"]]],
    "f175-r-a4-written": [
      [["IUI needs an open oviduct for fertilisation, so it will not work"], ["IUI is not suitable (with no reason)"]],
      [["IVF fertilises the egg in a dish, so the oviducts are bypassed"], ["IVF is best"]],
      [["ICSI injects one sperm into each egg, overcoming the low sperm count"], ["ICSI helps the sperm"]],
      [["the embryo is placed in the uterus (embryo transfer)"], []]]
  };
  K.questions.forEach(q => {
    const n = notes[q.id];
    if (n && q.markPoints && n.length === q.markPoints.length) q.markNotes = n.map(e => ({ accept: e[0], notEnough: e[1] }));
  });
})();
