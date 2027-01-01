/* F170 and F171: Revise and Challenge questions for the short lessons added on 22 December 2026.
   Each lesson's "Revise this lesson" uses questions whose catchup is the lesson id (core and apply levels);
   its Challenge uses the stretch level. This file (1) ties existing section questions to the lesson that now
   teaches them, and (2) adds exam-style written questions with marking notes. Drafts for teacher review. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank) return;

// (1) Existing questions that had no lesson of their own, tied to the lesson that teaches them.
var LINKS = {
 "rx-stem-differentiate":"1.1.1", "rx-stem-adult-limits":"1.1.1", "rx-stem-rbc":"1.1.1",
 "cell-stem-benefits":"1.1.1", "cell-stem-benefits-v2":"1.1.1", "cell-stem-benefits-v3":"1.1.1",
 "rx-gen-monohybrid":"1.1.5.inheritance", "rx-gen-dihybrid":"1.1.5.inheritance",
 "rx-org-blood-tissue":"1.2.2.nervousblood", "var3-f170-tissue-feature-sort":"1.2.2.nervousblood",
 "rx-hs-artery":"2.1.2.vessels", "var2-f170-vessel-sort":"2.1.2.vessels",
 "var2-f170-liver-match":"2.1.2.liver", "phys-hepatic-blood":"2.1.2.liver", "phys-hepatic-blood-v2":"2.1.2.liver", "phys-hepatic-blood-v3":"2.1.2.liver",
 "var2-f170-gut-region-sort":"2.1.2.gut", "var2-f170-gut-order":"2.1.2.gut", "var3-f170-gut-order":"2.1.2.gut",
 "xp-f170-kidney-sites":"2.1.2.kidney", "var2-f170-urine-order":"2.1.2.kidney", "var2-f170-kidney-failure":"2.1.2.kidney", "var3-f170-waste-match":"2.1.2.kidney",
 "var2-f170-airway-order":"2.1.2.airways",
 "cell-bone-repair":"2.1.2.bonemuscle", "rx-os-bone":"2.1.2.bonemuscle",
 "phys-treatment-artificial-heart":"2.1.4.artificial", "var2-f170-replacement-sort":"2.1.4.artificial", "rx-tr-dialysis-limit":"2.1.4.artificial", "rx-tr-dialysis":"2.1.4.artificial", "var2-f170-artificial-heart":"2.1.4.artificial",
 "var3-f170-blood-lymph-sort":"2.2.2.transport", "rx-os-nervous":"2.2.2.transport",
 "var3-f170-bp-term-match":"2.2.3.heartchecks", "phys-ecg-explanation":"2.2.3.heartchecks",
 "var3-f170-ultrasound-evaluate":"2.2.3.othertests", "var3-f170-urinalysis-match":"2.2.3.othertests", "var3-f170-feno-limit":"2.2.3.othertests",
 "var2-f170-endocrine-neuronal-sort":"3.2.1.divisions", "var3-f170-cns-pns-sort":"3.2.1.divisions", "var2-f170-control-part-sort":"3.2.1.divisions",
 "rx-bc-shapes":"4.1.4.cultures", "rx-asep-record":"4.1.4.cultures",
 "var2-f170-periodic-continuous":"3.3.2.timing",
 "var-f171-covid-best":"1.2.2.causes", "f171-polypharmacy-meaning":"1.2.2.causes", "f171-polypharmacy-limit":"1.2.2.causes", "f171-polypharmacy-benefit":"1.2.2.causes", "xp-f171-polypharmacy":"1.2.2.causes", "var-f171-hypertension-risk-multi":"1.2.2.causes",
 "var3-f171-intervention-match":"2.1.transplants",
 "var3-f171-prevention-match":"2.3.promotion", "var3-f171-screening-vaccination":"2.3.promotion",
 "var3-f171-vaccine-type-sort":"3.2.2.classes", "var3-f171-booster-written":"3.2.2.classes",
 "var2-f171-professional-match":"4.1.practitioners"
};
bank.questions.forEach(function (q) { if (!q.catchup && LINKS[q.id]) q.catchup = LINKS[q.id]; });

// (2) New questions.
var add = [];
function place(id, n) { var h = 7; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h % n; }
// Choice: correct text, then three [wrong, explanation] pairs. The correct position varies with the id.
function C(id, unit, area, section, catchup, level, stem, correct, wrongs, model, explain, misconception, hint) {
 var options = wrongs.map(function (w) { return w[0]; }), feedback = wrongs.map(function (w) { return w[1]; }), pos = place(id, wrongs.length + 1);
 options.splice(pos, 0, correct); feedback.splice(pos, 0, "");
 add.push({ id: id, unit: unit, area: area, section: section, catchup: catchup, type: "single", level: level, stem: stem, options: options, correct: pos,
  model: model, explain: explain, optionFeedback: feedback, misconception: misconception, correctionHint: hint, hintCue: hint });
}
// Written: points are [marking point, [answers to accept], [answers that are not enough]].
function W(id, unit, area, section, catchup, level, stem, points, model, explain, misconception, hint) {
 add.push({ id: id, unit: unit, area: area, section: section, catchup: catchup, type: "written", level: level, stem: stem,
  markPoints: points.map(function (p) { return p[0]; }), model: model, explain: explain, misconception: misconception, hintCue: hint,
  markNotes: points.map(function (p) { return { accept: p[1], notEnough: p[2] }; }) });
}

/* ---------- Three register rows that had only candidate questions ---------- */
C("f170-skeletal-muscle-organisation", "f170", 1, "1.2.2", "1.1.1.muscle", "core",
 "Which description fits skeletal muscle tissue?",
 "Long striped fibres with many nuclei",
 [["Short branched cells joined end to end", "Branched cells joined end to end describe cardiac muscle."], ["Spindle-shaped cells with no stripes", "Unstriped spindle-shaped cells describe smooth muscle."], ["Flat cells in a single thin layer", "A single layer of flat cells describes squamous epithelium."]],
 "Skeletal muscle is made of long, striped (striated) fibres, each with many nuclei.", "Skeletal muscle fibres are long and striped, and each has many nuclei. They are attached to bones by tendons and are under conscious control.",
 "Cardiac muscle is striped too, but its cells are short and branched.", "Which muscle type has long fibres with many nuclei?");
C("f170-cardiac-muscle-organisation", "f170", 1, "1.2.2", "1.1.1.muscle", "apply",
 "Cardiac muscle cells are branched and joined end to end. How does this help the heart?",
 "The signal to contract spreads quickly",
 [["Each cell can contract at its own time", "The cells need to contract together."], ["The cells can stop for a rest in turns", "Heart cells do not take turns."], ["We can decide when the heart contracts", "Heart muscle is not under conscious control."]],
 "The signal to contract spreads quickly", "Branched, joined cells form a network. The signal to contract passes through the joins, so the chamber wall contracts as one.",
 "Cardiac muscle cells do not each need their own nerve to make them contract.", "What must the cells of a heart chamber do at the same time?");
C("f171-personal-health-data", "f171", 5, "5.3", "5.3", "core",
 "Which item of personal data also reveals something about the person’s health?",
 "A record of a person's diagnosis",
 [["A person's name and home address", "Name and address identify a person but say nothing about their health."], ["A person's email address", "An email address is personal data, not health data."], ["A person's date of birth", "Date of birth is personal data, not health data."]],
 "A diagnosis is information about a person's health, so it is health data.", "Personal data identify a person. Health data are personal data about a person's physical or mental health, and they need extra protection.",
 "All health data about a person are personal data, but not all personal data are health data.", "Which item tells you about the person's health?");

W("f171-coded-test-results", "f171", 5, "5.3", "5.3", "apply",
 "A clinic stores blood test results under patient numbers. It keeps a separate list linking each number to a name. Explain why these results still count as personal health data.",
 [["The clinic can link the result to a particular person using the number and list.", ["The person is identifiable even though their name is in another file."], ["The number is unique (without explaining how it links to a person)."]],
  ["The result gives information about that person’s health.", ["The result records a measurement of the patient’s physical condition."], ["The information is private (without saying what it reveals)."]]],
 "The clinic can use its list to find whose result it is. The result gives information about that person’s health, so it is personal health data.",
 "Consider both what the clinic can link to a person and what the linked information reveals.",
 "Replacing a name with a number does not make a record anonymous if the clinic can still link it to the patient.",
 "What can the clinic find out by using the two records together?");

/* ---------- F170 1.1.5 inheritance ---------- */
W("f170-inherit-carrier-cross", "f170", 1, "1.1.5", "1.1.5.inheritance", "apply",
 "Cystic fibrosis is caused by a recessive allele, f. A man with genotype Ff and a woman with genotype ff have a child. Use a Punnett square to calculate the chance that the child has cystic fibrosis.",
 [["Gametes: the man makes F and f; the woman makes only f.", ["father's gametes F and f, mother's gametes f and f", "a correct Punnett square"], ["Ff × ff written out with no gametes"]],
  ["Offspring: half Ff and half ff.", ["2 Ff and 2 ff", "Ff, Ff, ff, ff"], ["some have it and some do not"]],
  ["The chance is 1 in 2 (50%), because ff children have cystic fibrosis.", ["1 in 2", "50%", "0.5"], ["1 in 4", "half are carriers (with no chance given)"]]],
 "The man's gametes are F and f. The woman's are all f. The offspring are Ff, Ff, ff and ff, so the chance of cystic fibrosis (ff) is 1 in 2.",
 "A recessive condition shows only in ff. Work out each parent's gametes first, then combine them.",
 "The 1 in 4 chance applies only when both parents are carriers (Ff × Ff).", "What gametes can each parent make?");
W("f170-inherit-mrt-evaluate", "f170", 1, "1.1.5", "1.1.5.inheritance", "stretch",
 "A woman has faulty mitochondrial DNA (mtDNA).\n\nIn mitochondrial replacement therapy, the parents' nuclear DNA is placed in a donor egg with healthy mitochondria.\n\nExplain why her children would otherwise inherit the fault, and outline one advantage and one concern of the therapy.",
 [["All her children would inherit the fault, because an embryo's mitochondria come from the egg.", ["mitochondria are inherited from the mother", "mtDNA is passed on in the egg, not the sperm"], ["it is genetic", "it runs in the family"]],
  ["Advantage: the child has healthy mitochondria but is still genetically related to both parents through nuclear DNA.", ["the child does not get the mitochondrial disease", "nuclear DNA still comes from both parents"], ["it is better for the baby"]],
  ["Concern: the child has DNA from three people, or long-term effects are not fully known, or the change is passed on by daughters.", ["three biological parents", "long-term safety is uncertain", "the donor's mtDNA is passed to later generations"], ["it is unnatural (with no reason)"]]],
 "The mitochondria of an embryo come from the egg, so every child would inherit her faulty mtDNA. With the therapy the child has healthy donor mitochondria and still has the parents' nuclear DNA. A concern is that the child carries DNA from three people and the long-term effects are not fully known.",
 "Start with where an embryo's mitochondria come from. Then weigh what the child gains against what is uncertain.",
 "The donor supplies only mitochondrial DNA, a very small part of the child's DNA.", "Which gamete supplies the mitochondria?");

/* ---------- F170 1.2.2 nervous tissue and blood ---------- */
W("f170-neurone-roles-explain", "f170", 1, "1.2.2", "1.2.2.nervousblood", "apply",
 "Describe the different functions of a sensory neurone, a relay neurone and a motor neurone.",
 [["A sensory neurone carries impulses from a receptor to the central nervous system.", ["from receptor to CNS", "from a sense organ to the spinal cord or brain"], ["it senses things"]],
  ["A relay neurone links neurones within the central nervous system.", ["connects sensory and motor neurones in the CNS"], ["it passes messages on (with no place given)"]],
  ["A motor neurone carries impulses from the central nervous system to an effector.", ["from CNS to a muscle or gland"], ["it moves muscles (with no direction of impulse)"]]],
 "A sensory neurone carries impulses from a receptor to the central nervous system. A relay neurone links neurones inside the central nervous system. A motor neurone carries impulses from the central nervous system to an effector, a muscle or a gland.",
 "Give the start and the end of each neurone's pathway.", "Impulses, not messages or signals in general, are what neurones carry.", "Where does each neurone carry impulses from and to?");
W("f170-plasma-transport-case", "f170", 1, "1.2.2", "1.2.2.nervousblood", "stretch",
 "Blood is spun in a centrifuge. A pale yellow liquid collects above the cells.\n\nThe liquid contains glucose, urea, sodium ions and antibodies, but no haemoglobin.\n\nIdentify the liquid, and explain what the results show about its function and where haemoglobin is found.",
 [["The liquid is plasma.", ["plasma"], ["serum", "water"]],
  ["Plasma transports dissolved molecules and ions, such as glucose, urea and sodium ions (and proteins such as antibodies).", ["it carries dissolved substances around the body", "transports nutrients, wastes and ions"], ["it carries things"]],
  ["Haemoglobin is inside red blood cells, which settled below the plasma.", ["haemoglobin is in the red cells, not dissolved in plasma"], ["haemoglobin is in the blood"]]],
 "The liquid is plasma. The dissolved glucose, urea, ions and antibodies show that plasma transports molecules and ions. There is no haemoglobin because it is held inside the red blood cells, which settled at the bottom of the tube.",
 "Use each test result as evidence: what is dissolved shows what plasma carries, and what is missing shows what the cells hold.",
 "Oxygen is carried mainly by haemoglobin in red cells, not dissolved in plasma.", "Which part of blood is a liquid, and where is haemoglobin?");

/* ---------- F170 2.1.2 blood vessels ---------- */
W("f170-vein-structure-explain", "f170", 2, "2.1.2", "2.1.2.vessels", "apply",
 "Explain how two features of a vein suit its function.",
 [["Veins carry blood back to the heart at low pressure.", ["return blood to the heart", "blood is at low pressure"], ["veins carry blood"]],
  ["Valves stop the blood flowing backwards.", ["valves prevent backflow"], ["valves help (with no effect)"]],
  ["A wide lumen (or thin wall) lets blood flow easily at low pressure.", ["wide lumen gives less resistance", "thin wall is enough because pressure is low"], ["veins are big"]]],
 "Veins carry blood back to the heart at low pressure. Valves stop the blood flowing backwards, and the wide lumen lets blood flow easily even though the pressure is low.",
 "Link each feature to the low pressure of blood in veins.", "Veins do not pump blood. Nearby muscles squeeze them and the valves keep the flow one way.", "What is the pressure like in a vein?");
W("f170-capillary-damage-case", "f170", 2, "2.1.2", "2.1.2.vessels", "stretch",
 "In one disease, the walls of capillaries in the legs become thicker.\n\nThe blood flow through the capillaries stays the same.\n\nExplain the effect on the leg muscle cells.",
 [["The diffusion distance between blood and cells increases.", ["substances have further to diffuse", "longer diffusion pathway"], ["the wall is thicker (repeating the question)"]],
  ["Oxygen and glucose reach the muscle cells more slowly (and carbon dioxide leaves more slowly).", ["less oxygen diffuses to the cells each second", "slower exchange of oxygen, glucose or carbon dioxide"], ["exchange is worse"]],
  ["Less aerobic respiration, so less energy is released and the muscles tire or hurt.", ["less respiration so the muscle tires quickly", "less energy for contraction"], ["the muscles stop working"]]],
 "A thicker wall increases the diffusion distance, so oxygen and glucose reach the muscle cells more slowly. The cells release less energy by aerobic respiration, so the muscles tire quickly.",
 "Capillary walls are one cell thick to keep the diffusion distance short. Work from structure, to exchange, to the cells.",
 "Blood flow is unchanged here, so the problem is exchange, not delivery.", "What does a thicker wall do to the diffusion distance?");

/* ---------- F170 2.1.2 liver ---------- */
W("f170-liver-double-supply", "f170", 2, "2.1.2", "2.1.2.liver", "apply",
 "The liver has a double blood supply. State the names of the two vessels that bring blood to the liver, and state what each carries.",
 [["The hepatic artery carries oxygenated blood (from the aorta).", ["hepatic artery brings oxygen", "oxygenated blood from the heart"], ["an artery brings blood"]],
  ["The hepatic portal vein carries blood from the gut, rich in absorbed products of digestion.", ["hepatic portal vein brings glucose and amino acids from the gut", "blood from the small intestine with absorbed nutrients"], ["a vein brings food", "the hepatic vein"]]],
 "The hepatic artery brings oxygenated blood from the aorta. The hepatic portal vein brings blood from the gut that is rich in absorbed products of digestion, such as glucose and amino acids.",
 "One supply brings oxygen and the other brings what the gut has absorbed.", "The hepatic vein carries blood away from the liver; it is not a supply.", "Which vessel comes from the gut?");
W("f170-liver-canaliculi-block", "f170", 2, "2.1.2", "2.1.2.liver", "stretch",
 "Hepatocytes release bile into canaliculi, which drain into the bile ducts. Bile helps to digest fats.\n\nIn one patient a gallstone blocks the main bile duct.\n\nExplain two effects on the patient.",
 [["Bile cannot reach the small intestine.", ["no bile enters the gut", "bile is blocked from leaving the liver"], ["bile stops being made"]],
  ["Fats are digested less well (so fat passes out in the faeces).", ["less fat digestion", "fat is not broken down or absorbed as well"], ["digestion stops"]],
  ["Bile builds up in the liver and passes into the blood (which can turn the skin yellow).", ["bile backs up into the liver or blood", "jaundice"], ["the liver fills up"]]],
 "Bile can no longer reach the small intestine, so fats are digested less well. Bile also builds up behind the blockage in the liver and passes into the blood, which can make the skin look yellow.",
 "Follow the bile: where can it no longer go, and where does it collect?", "A blocked duct does not stop the blood supply to the liver.", "Where does bile normally go?");

/* ---------- F170 2.1.2 gut ---------- */
W("f170-stomach-features-explain", "f170", 2, "2.1.2", "2.1.2.gut", "apply",
 "Describe the function of the sphincters and of the gastric pits in the stomach.",
 [["The top sphincter stops stomach contents moving back into the oesophagus.", ["prevents acid reflux", "keeps food and acid in the stomach"], ["it closes the stomach"]],
  ["The bottom sphincter controls the release of food into the small intestine.", ["lets food through a little at a time"], ["it opens for food (with no destination)"]],
  ["Gastric pits open into glands whose secretions contribute to digestion and protection.", ["acid and enzyme secretions enter the stomach through the pits", "mucus protects the lining"], ["they digest food"]]],
 "The top sphincter stops the acid contents moving back into the oesophagus and the bottom sphincter lets food into the small intestine a little at a time. Glands opening into the pits supply acid and the precursor of pepsin. Pepsin digests protein in acidic conditions. Mucus protects the lining.",
 "A sphincter is a ring of muscle that opens and closes a tube.", "Most absorption does not happen in the stomach.", "What does each ring of muscle control?");
W("f170-ileum-removed-case", "f170", 2, "2.1.2", "2.1.2.gut", "stretch",
 "A surgeon removes a large part of a patient's ileum because of disease. The stomach, duodenum and colon are not changed.\n\nExplain why the patient may lose body mass and have watery faeces.",
 [["Less surface area (fewer villi) for absorbing digested food.", ["smaller surface area for absorption", "fewer villi"], ["less intestine"]],
  ["Less glucose, amino acids and other products are absorbed into the blood, so the body has less for energy and growth.", ["fewer nutrients absorbed so less energy", "less absorption leads to loss of mass"], ["they eat less"]],
  ["More material and water reach the colon than it can reabsorb.", ["the colon cannot reabsorb all the extra water", "unabsorbed food holds water in the faeces"], ["the colon stops working"]]],
 "With less ileum there are fewer villi, so the surface area for absorption is smaller. Less digested food is absorbed, so the patient loses mass. More unabsorbed material and water reach the colon than it can deal with, so the faeces are watery.",
 "Digestion still happens in the duodenum. What the patient has lost is absorbing surface.", "The colon is unchanged, so the watery faeces come from the extra load reaching it.", "What is the ileum's main job?");

/* ---------- F170 2.1.2 kidney ---------- */
W("f170-kidney-glucose-urine", "f170", 2, "2.1.2", "2.1.2.kidney", "apply",
 "Explain why glucose is found in the filtered liquid in a nephron but not in the urine of a healthy person.",
 [["Glucose is a small molecule, so it is forced out of the blood during ultrafiltration.", ["small enough to be filtered", "passes through the filter with water and ions"], ["glucose is in the blood"]],
  ["All of the glucose is reabsorbed into the blood as the liquid passes along the nephron.", ["all reabsorbed", "taken back into the blood"], ["it is used up", "it is filtered out again"]]],
 "Glucose is small, so it is forced out of the blood with water and ions during ultrafiltration. As the liquid flows along the nephron, all of the glucose is reabsorbed into the blood, so none is left in the urine.",
 "Two processes are needed in the answer: filtration and reabsorption.", "Reabsorption moves useful substances back into the blood; it does not destroy them.", "What happens to useful small molecules after filtration?");
W("f170-kidney-protein-evidence", "f170", 2, "2.1.2", "2.1.2.kidney", "stretch",
 "A patient's urine contains protein. Their blood urea concentration is higher than normal and their ankles are swollen.\n\nUse your knowledge of the kidney to explain each of these three findings.",
 [["Protein in urine: the filter is damaged, so large protein molecules pass out of the blood.", ["damage lets proteins through the filter", "proteins are normally too large to be filtered"], ["protein is being made by the kidney"]],
  ["High blood urea: less blood is filtered, so urea is removed more slowly.", ["less filtration so urea builds up", "kidneys remove less urea"], ["too much urea is made"]],
  ["Swelling: the kidneys remove less water and ions, so fluid collects in the tissues.", ["water balance is not controlled so fluid builds up", "excess fluid stays in the body"], ["they drink too much"]]],
 "A damaged filter lets large protein molecules through, so protein appears in the urine. Less blood is filtered, so urea is removed more slowly and builds up in the blood. The kidneys also remove less water and ions, so fluid collects in the tissues and the ankles swell.",
 "Treat each finding separately and link it to filtration or to water balance.", "The liver makes urea; the kidneys only remove it.", "Which process lets small molecules out and keeps proteins in?");

/* ---------- F170 2.1.2 airways ---------- */
C("f170-expiration-volume", "f170", 2, "2.1.2", "2.1.2.airways", "apply",
 "As quiet expiration begins, how do lung volume and air pressure in the alveoli change?",
 "Volume decreases and pressure increases",
 [["Volume increases and pressure decreases", "That happens during inspiration."], ["Volume and pressure both increase", "Volume and pressure change in opposite directions."], ["Volume and pressure both decrease", "A smaller volume gives a higher pressure."]],
 "As the breathing muscles relax, the lungs recoil. Air pressure in the alveoli rises above atmospheric pressure.", "The decrease in lung volume raises alveolar air pressure, causing air to flow out.",
 "Air moves from higher pressure to lower pressure.", "What happens to the pressure of a gas when its volume gets smaller?");
W("f170-inspiration-sequence", "f170", 2, "2.1.2", "2.1.2.airways", "apply",
 "Describe how air is moved into the lungs during inspiration.",
 [["The diaphragm contracts and flattens, and the intercostal muscles contract, moving the rib cage up and out.", ["diaphragm contracts", "ribs move up and out"], ["the lungs expand by themselves"]],
  ["The volume of the chest increases, so the pressure inside decreases.", ["volume up, pressure down"], ["the chest gets bigger (with no pressure)"]],
  ["Air moves in because the pressure outside is higher than the pressure in the lungs.", ["air moves down the pressure gradient", "from higher to lower pressure"], ["air is sucked in"]]],
 "The diaphragm contracts and flattens, and the intercostal muscles contract and move the rib cage up and out. The volume of the chest increases, so the pressure inside falls below the pressure outside, and air moves in.",
 "Give the muscles, then volume, then pressure, then air movement.", "The diaphragm and external intercostal muscles expand the chest. The lungs expand with it.", "Which muscles contract, and what happens to the volume?");
W("f170-diaphragm-paralysis-case", "f170", 2, "2.1.2", "2.1.2.airways", "stretch",
 "An injury stops impulses reaching one half of the diaphragm, so that half cannot contract. The intercostal muscles still work.\n\nExplain the effect on breathing in, and explain why the person becomes breathless during exercise but not at rest.",
 [["The chest volume increases less during inspiration, so the pressure falls less.", ["smaller increase in volume", "smaller pressure difference"], ["they cannot breathe"]],
  ["Less air enters with each breath.", ["smaller breaths", "lower tidal volume"], ["breathing is harder (with no reason)"]],
  ["At rest this is enough, but in exercise the muscles need more oxygen than the smaller breaths can supply.", ["oxygen demand rises in exercise and cannot be met", "cannot increase ventilation enough"], ["exercise is tiring"]]],
 "With half the diaphragm not contracting, the chest volume increases less, so the pressure falls less and less air enters with each breath. At rest this is still enough, but in exercise the muscles need more oxygen than the smaller breaths can supply, so the person is breathless.",
 "Work from the muscle, to volume and pressure, to the air moved, then compare the demand at rest and in exercise.", "The intercostal muscles still move the ribs, so some air still enters.", "What does the diaphragm do to the volume of the chest?");

/* ---------- F170 2.1.2 muscle and bone ---------- */
W("f170-bone-repair-supply", "f170", 2, "2.1.2", "2.1.2.bonemuscle", "apply",
 "Explain why a broken bone heals more slowly if its blood supply is poor.",
 [["Blood brings calcium, which is needed to harden the new bone.", ["calcium for the bone matrix", "calcium to make new bone"], ["blood brings nutrients"]],
  ["Blood brings glucose (and oxygen) for respiration, which releases the energy the repairing cells need.", ["glucose for energy", "oxygen and glucose for respiration"], ["blood gives energy"]],
  ["With a poor supply the cells build new bone more slowly.", ["less calcium and energy so slower repair"], ["it cannot heal"]]],
 "Blood brings calcium to harden the new bone, and glucose and oxygen so that the repairing cells can release energy by respiration. With a poor blood supply the cells receive less of these, so new bone is built more slowly.",
 "Name what the blood brings and what each is used for.", "Blood does not carry bone to the break; it carries the materials and energy source.", "What do the repairing cells need from the blood?");
W("f170-bed-rest-muscle-bone", "f170", 2, "2.1.3", "2.1.2.bonemuscle", "stretch",
 "An older person stays in bed for six weeks after an operation. Afterwards they find it hard to stand, and a DEXA scan shows that their bone density has fallen.\n\nExplain both findings and explain why the risk of a fracture has increased.",
 [["The unused muscles have deteriorated: their fibres are smaller, so they make less force.", ["muscle wasting from lack of use", "smaller muscle fibres so less force"], ["they are weak"]],
  ["Bone that is not loaded loses mineral (calcium), so its density falls.", ["bone loses calcium when it is not used", "less mineral in the bone"], ["the bones get thin"]],
  ["Weaker bones break more easily, and weaker muscles and poorer balance make a fall more likely.", ["less dense bone breaks more easily", "more likely to fall"], ["they are old"]]],
 "Six weeks without use have made the muscle fibres smaller, so the muscles make less force and standing is hard. Bone that carries no load loses mineral, so its density falls. Less dense bone breaks more easily, and weak muscles make a fall more likely, so the risk of a fracture is higher.",
 "Muscle and bone both respond to use. Explain each finding, then combine them.", "A DEXA scan measures bone density; it does not measure muscle.", "What happens to muscle and to bone when they are not used?");

/* ---------- F170 2.1.4 artificial organs ---------- */
W("f170-artificial-vs-transplant", "f170", 2, "2.1.4", "2.1.4.artificial", "apply",
 "Outline one advantage and one disadvantage of an artificial organ or device compared with a transplant.",
 [["Advantage: no wait for a donor, or no rejection so no immunosuppressant drugs.", ["no donor needed", "not rejected by the immune system"], ["it is easier"]],
  ["Disadvantage: it does only part of the organ's job, needs power or hospital visits, can wear out, or can cause clots or infection.", ["dialysis does not make hormones", "needs a power supply", "risk of blood clots"], ["it is not natural"]]],
 "An artificial device is available without waiting for a donor and is not rejected, so immunosuppressant drugs are not needed. However, it usually does only part of the organ's job and may need a power supply or regular hospital visits.",
 "Compare the two on rejection and on how much of the organ's work is done.", "An artificial device is not rejected in the way donor tissue is, but it can still cause clots or infection.", "What is the main problem with a donor organ?");
W("f170-dialysis-or-transplant-case", "f170", 2, "2.1.4", "2.1.4.artificial", "stretch",
 "A 30-year-old with kidney failure has dialysis three times a week. A relative offers to donate a kidney.\n\nA person can live with one healthy kidney. A transplanted kidney can be rejected.\n\nExplain whether a transplant would be better for this patient than dialysis.",
 [["For: a transplant restores full kidney function (including hormone production) with no dialysis sessions, so quality of life improves.", ["no more dialysis sessions", "does all the jobs of a kidney"], ["it is better"]],
  ["For: a living relative is likely to be a closer match, and there is no wait for a donor.", ["closer tissue match from a relative", "no waiting list"], ["the relative wants to"]],
  ["Against: the kidney may be rejected, so immunosuppressant drugs are needed, which raise the risk of infection; surgery carries risk for both people.", ["risk of rejection", "immunosuppressants increase infection risk", "risk to the donor"], ["it might not work"]],
  ["A judgement that follows from the points made.", ["on balance a transplant is better because...", "a reasoned conclusion either way"], ["a bare yes or no"]]],
 "A transplant would restore full kidney function, including hormone production, and end the three sessions a week, and a relative is likely to be a closer match. However, the kidney could be rejected, the drugs that reduce rejection raise the risk of infection, and surgery carries a risk for both people. On balance a transplant is likely to be better for a young patient, because the gain in health and daily life lasts for years.",
 "Give points on both sides, then say which option is better and why.", "Dialysis filters the blood but does not replace every job of the kidney.", "What does each option do, and what does each risk?");

/* ---------- F170 2.2.2 blood and lymph ---------- */
W("f170-circulation-transports", "f170", 2, "2.2.2", "2.2.2.transport", "apply",
 "State three things transported by the blood circulatory system and describe one other function it has.",
 [["Any three of: blood cells, oxygen, carbon dioxide, glucose or other nutrients, hormones, antibodies, urea.", ["oxygen, glucose and hormones", "three correct examples"], ["blood", "fewer than three"]],
  ["It helps to control body temperature (more blood flows near the skin to lose heat).", ["thermoregulation", "moves heat around the body"], ["it keeps you alive"]]],
 "The blood transports oxygen, glucose and hormones (also carbon dioxide, antibodies and blood cells). It also helps to control body temperature, because more blood can flow near the skin surface to lose heat.",
 "List what is carried, then add temperature control.", "Hormones travel in the blood, not along nerves.", "What do cells need delivered and taken away?");
W("f170-lymph-node-removal-case", "f170", 2, "2.2.2", "2.2.2.transport", "stretch",
 "During cancer surgery, the lymph nodes and lymph vessels are removed from a patient's armpit.\n\nAfterwards the arm on that side swells.\n\nExplain why the arm swells, and why the blood circulation of the arm still works.",
 [["Fluid still leaks out of the blood capillaries into the tissues of the arm.", ["tissue fluid still forms", "fluid leaves the capillaries"], ["the arm fills with blood"]],
  ["The lymph vessels that would return this fluid to the blood have been removed, so it collects in the arm.", ["lymph cannot drain", "fluid is not returned to the blood"], ["lymph is blocked (with no consequence)"]],
  ["Blood is still pumped round by the heart through arteries and veins, which are a separate system.", ["the blood system is separate from the lymphatic system", "the heart still pumps blood through the arm"], ["blood is not affected"]]],
 "Fluid still leaks out of the blood capillaries into the tissues. With the lymph vessels removed, this fluid cannot be returned to the blood, so it collects and the arm swells. The blood still circulates because arteries and veins are a separate system and the heart still pumps blood through them.",
 "The lymphatic system returns leaked fluid to the blood. Ask what happens when that return route is lost.", "Lymph does not circulate; it flows one way from the tissues back to the blood.", "Where does the fluid in lymph come from?");

/* ---------- F170 2.2.3 blood pressure and ECG ---------- */
W("f170-bp-reading-explain", "f170", 2, "2.2.3", "2.2.3.heartchecks", "apply",
 "A blood pressure reading is 150/95 mmHg. State what the two numbers show, and explain why the reading should be repeated.",
 [["150 is the systolic pressure, when the ventricles contract.", ["systolic, during contraction"], ["the top number"]],
  ["95 is the diastolic pressure, when the heart relaxes between beats.", ["diastolic, between beats"], ["the bottom number"]],
  ["One reading can be raised by stress, exercise or caffeine, so repeats at rest show whether it stays high.", ["a single reading may not be typical", "repeat to check it is consistently high"], ["to be sure"]]],
 "150 is the systolic pressure, when the ventricles contract, and 95 is the diastolic pressure, when the heart relaxes. A single reading can be raised by stress, exercise or caffeine, so it is repeated at rest to see whether the pressure stays high.",
 "Name each number, say when it is measured, then give a reason for repeating.", "A high single reading is not a diagnosis of hypertension.", "What is the heart doing at each number?");
W("f170-ecg-limits-case", "f170", 2, "2.2.3", "2.2.3.heartchecks", "stretch",
 "A patient sometimes feels their heart racing. A ten-minute clinic ECG is normal.\n\nThe doctor asks them to wear an ECG recorder for 48 hours.\n\nExplain why the clinic ECG may have missed the problem, and state one thing an ECG cannot show.",
 [["The racing comes and goes, so it may not have happened during the ten minutes.", ["the problem is intermittent", "a short recording can miss it"], ["the machine was wrong"]],
  ["A 48-hour recording is more likely to capture an episode during normal activity.", ["longer recording increases the chance of recording it"], ["it is a better machine"]],
  ["An ECG shows electrical activity only: it does not show blood flow or the structure of the valves.", ["does not show how well the heart pumps", "does not show valve structure"], ["it does not show everything"]]],
 "The racing happens only sometimes, so it may not have occurred during a ten-minute recording. Wearing a recorder for 48 hours makes it much more likely that an episode is captured. An ECG shows the heart's electrical activity only, so it cannot show blood flow or the structure of the valves.",
 "A test can only show what happens while it is recording.", "A normal ECG does not prove that the heart is healthy.", "When does the patient's problem happen?");

/* ---------- F170 2.2.3 ultrasound, urinalysis, spirometry, FeNO ---------- */
W("f170-ultrasound-benefit-limit", "f170", 2, "2.2.3", "2.2.3.othertests", "apply",
 "Outline one benefit and one limitation of ultrasound as a tool for diagnosis.",
 [["Benefit: no ionising radiation, so it is safe to repeat (for example in pregnancy), or it shows organs moving in real time.", ["safe for a fetus", "no radiation", "real-time images"], ["it is safe (with no reason)"]],
  ["Limitation: less detail than some scans, or sound does not pass well through bone or gas.", ["cannot see through bone", "lungs are hard to image", "less detailed image"], ["it is not always right"]]],
 "Ultrasound uses no ionising radiation, so it is safe to repeat, for example during pregnancy. However, sound does not pass well through bone or gas, so the lungs and the adult brain are hard to see.",
 "Think about safety, then about what the sound cannot pass through.", "Ultrasound is sound, not a form of X-ray.", "Why is it used for scanning a fetus?");
W("f170-tests-choose-case", "f170", 2, "2.2.3", "2.2.3.othertests", "stretch",
 "A teenager is breathless and wheezy at night. A doctor suspects asthma.\n\nThe doctor can use spirometry and a FeNO test.\n\nExplain what each test could show, and why the doctor uses both and not just one.",
 [["Spirometry: narrowed airways lower the volume of air that can be forced out in one second.", ["less air breathed out quickly", "reduced flow shows narrowed airways"], ["it tests the lungs"]],
  ["FeNO: a high level of nitric oxide in the breath suggests inflammation in the airways.", ["high FeNO suggests inflamed airways"], ["it tests the breath"]],
  ["Each has limits (spirometry depends on effort and may be normal between attacks; FeNO is changed by smoking or inhalers), so two kinds of evidence make the diagnosis more secure.", ["one test alone can be normal or misleading", "the results support each other"], ["two tests are better"]]],
 "Spirometry can show narrowed airways, because less air can be forced out in one second. A high FeNO reading suggests that the airways are inflamed. Each test has limits: spirometry depends on effort and can be normal between attacks, and FeNO is changed by smoking and inhalers, so using both gives more secure evidence.",
 "Say what each measures, then why neither is enough alone.", "FeNO measures a gas in the breath; it does not measure the volume of air.", "What does each test actually measure?");

/* ---------- F170 3.2.1 nervous divisions ---------- */
W("f170-nervous-hormonal-compare", "f170", 3, "3.2.1", "3.2.1.divisions", "apply",
 "Outline three differences between nervous control and hormonal control.",
 [["Type of signal: electrical impulse; chemical (hormone).", ["electrical versus chemical"], ["different signals"]],
  ["Route: along neurones; in the blood.", ["neurones versus blood"], ["different routes"]],
  ["Speed or duration: nervous is fast and short-lived; hormonal is slower and longer-lasting.", ["fast versus slow", "short versus long-lasting"], ["one is quicker (not saying which)"]]],
 "Nervous control uses electrical impulses that travel along neurones, and it is fast and short-lived. Hormonal control uses chemicals carried in the blood, and it is slower and longer-lasting.",
 "Compare the signal, the route and the timing, and say which is which.", "Hormones reach the whole body but affect only their target cells.", "How does each signal travel?");
W("f170-autonomic-exercise-case", "f170", 3, "3.2.1", "3.2.1.divisions", "stretch",
 "When a person starts to run, their heart rate rises within a few seconds. Adrenaline in the blood then keeps it high for several minutes.\n\nExplain the fast rise and the longer-lasting effect, using your knowledge of the autonomic nervous system and of hormones.",
 [["The fast rise: centres in the brain (the medulla) send impulses along autonomic nerves to the heart.", ["nerve impulses from the medulla to the heart", "autonomic nervous system speeds the heart"], ["the brain tells the heart"]],
  ["Impulses are electrical and travel quickly along neurones, so the effect starts within seconds.", ["nerve impulses are fast"], ["it is quick"]],
  ["Adrenaline is a hormone carried in the blood, so it arrives more slowly and its effect lasts longer.", ["hormones travel in blood so are slower", "hormonal effects last longer"], ["adrenaline is stronger"]]],
 "Centres in the brain send impulses along autonomic nerves to the heart. Impulses are electrical and travel quickly, so the heart rate rises within seconds, without conscious thought. Adrenaline is a hormone carried in the blood, so it arrives more slowly, and its effect lasts for minutes.",
 "Two signals act on the heart. Explain the speed of each from how it travels.", "The autonomic nervous system works without conscious control.", "Which signal travels along neurones and which in the blood?");

/* ---------- F170 3.3.2 timing ---------- */
C("f170-lh-surge-timing", "f170", 3, "3.3.2", "3.3.2.timing", "apply",
 "Why is one egg usually released in each menstrual cycle, and not one every day?",
 "The LH surge happens about once a cycle",
 [["The ovary makes one new egg cell each month", "Egg cells are present from birth. The ovary does not make new ones."], ["FSH is made only once in a lifetime", "FSH is released in every cycle."], ["Only one of the two ovaries works", "Both ovaries work. This does not explain the timing."]],
 "Ovulation needs a surge of LH, and the hormone pattern produces this about once in each cycle.", "Oestrogen from a growing follicle triggers the LH surge. Afterwards progesterone and oestrogen hold FSH and LH down until the next cycle.",
 "Ovulation is set by the hormone cycle, not by a shortage of eggs.", "Which hormone surge causes ovulation?");
W("f170-periodic-continuous-explain", "f170", 3, "3.3.2", "3.3.2.timing", "apply",
 "Explain why ovulation is periodic but sperm production is continuous.",
 [["Ovulation is caused by a surge of LH, which happens about once in each cycle.", ["LH surge triggers ovulation once a cycle"], ["hormones cause it"]],
  ["After ovulation, progesterone and oestrogen hold FSH and LH down, so no other egg matures until the next cycle.", ["hormone levels rise and fall in a cycle", "feedback from progesterone and oestrogen"], ["the body waits"]],
  ["In males, FSH, LH and testosterone stay at fairly steady levels, so sperm are made all the time.", ["steady hormone levels in males", "no monthly cycle in males"], ["men are different"]]],
 "Ovulation needs a surge of LH, which happens about once in each cycle, and afterwards progesterone and oestrogen hold FSH and LH down until the next cycle. In males, FSH, LH and testosterone stay fairly steady, so sperm are made all the time.",
 "Compare how the hormone levels change over a month in females and in males.", "FSH and LH act in both sexes; it is their pattern that differs.", "Do the hormone levels cycle or stay steady?");
W("f170-pill-hormone-case", "f170", 3, "3.3.2", "3.3.2.timing", "stretch",
 "One type of contraceptive pill keeps oestrogen and progesterone in the blood at a steady, fairly high level all month.\n\nOestrogen and progesterone hold down the release of FSH and LH.\n\nExplain how this pill prevents ovulation.",
 [["FSH stays low, so no follicle grows and matures.", ["low FSH so follicles do not develop"], ["FSH is affected"]],
  ["There is no surge of LH.", ["LH surge does not happen", "LH stays low"], ["LH changes"]],
  ["Without the LH surge, no egg is released, so fertilisation cannot happen.", ["no ovulation without the LH surge"], ["it stops pregnancy (repeating the question)"]]],
 "Steady, high oestrogen and progesterone hold down FSH and LH. With low FSH no follicle matures, and there is no surge of LH. Without the LH surge no egg is released.",
 "Use the information given: these hormones hold FSH and LH down. Then say what FSH and LH normally do.", "The pill does not remove eggs from the ovary; it stops one being released.", "What normally triggers ovulation?");

/* ---------- F170 4.1.4 cultures ---------- */
W("f170-agar-broth-compare", "f170", 4, "4.1.4", "4.1.4.cultures", "apply",
 "Describe one feature of bacterial growth on an agar plate and one feature of growth in a nutrient broth.",
 [["Agar: separate colonies form, each grown from one cell (or a small group), so they can be counted.", ["visible colonies", "each colony comes from one cell"], ["bacteria grow on it"]],
  ["Broth: growth makes the liquid cloudy, which shows growth but not how many kinds of bacteria.", ["the broth goes cloudy or turbid"], ["bacteria grow in it"]]],
 "On an agar plate, each cell grows into a separate colony that can be seen and counted. In a nutrient broth, growth makes the liquid cloudy, which shows that growth has happened but not how many kinds of bacteria are present.",
 "One is a solid surface and the other is a liquid.", "A cloudy broth includes dead cells as well as living ones.", "What do you see on a solid, and what in a liquid?");
W("f170-contaminated-plate-case", "f170", 4, "4.1.4", "4.1.4.cultures", "stretch",
 "A student streaks one type of bacterium on an agar plate. After incubation there are many similar cream colonies and two large, fluffy, different colonies.\n\nExplain what has happened, how it could have been prevented, and why the health and safety record is useful here.",
 [["The plate has been contaminated by other microbes (for example fungal spores from the air).", ["contamination", "microbes from the air or the student got in"], ["the bacteria changed"]],
  ["Prevention: aseptic technique, such as flaming the loop, opening the lid as little as possible and working near a flame.", ["flame the loop", "keep the lid mostly closed", "work near a flame"], ["be more careful"]],
  ["The record lists the hazards, risks and control measures used, so it helps to trace which step failed (and shows the work was planned safely).", ["helps to find what went wrong", "shows which control measures were used"], ["it is required"]]],
 "The two different colonies show that the plate was contaminated, for example by fungal spores from the air. Aseptic technique, such as flaming the loop and opening the lid as little as possible, reduces this. The health and safety record lists the control measures used, so it helps to trace which step failed.",
 "Different-looking colonies suggest a different microbe. Ask how it could have got in.", "Sealed plates must not be opened to check what the colonies are.", "Where could a different microbe have come from?");

/* ---------- F171 1.2.2 causes ---------- */
W("f171-causes-multiple", "f171", 1, "1.2.2", "1.2.2.causes", "apply",
 "Using hypertension as an example, explain what is meant by saying that a disorder has more than one cause.",
 [["Several factors each raise the risk, for example obesity, a diet high in salt, too little exercise and inherited traits.", ["two or more named factors", "obesity and lack of exercise"], ["lifestyle"]],
  ["The factors act together, so no single one fully explains why a person develops the disorder.", ["a combination of factors", "risk factors add together"], ["it has many causes (repeating the question)"]]],
 "Hypertension is more likely with obesity, a diet high in salt, too little exercise and inherited traits. These factors act together, so no single one explains why a particular person develops it.",
 "Name at least two factors, then say how they relate.", "A risk factor raises the chance of a disorder; it does not make it certain.", "Which factors raise the risk of high blood pressure?");
W("f171-polypharmacy-review-case", "f171", 1, "1.2.2", "1.2.2.causes", "stretch",
 "An 82-year-old takes nine medicines for heart disease, diabetes, arthritis and poor sleep. She has started to feel dizzy and has fallen twice.\n\nExplain how polypharmacy could be linked to her falls, and explain whether she should stop taking some of her medicines.",
 [["Several medicines can interact, or their side effects can add together, causing an adverse drug reaction such as dizziness.", ["drug interactions", "side effects add up"], ["too many tablets"]],
  ["For keeping them: each medicine treats a condition, and stopping could make that condition worse.", ["her conditions still need treatment", "benefit of each medicine"], ["she needs them"]],
  ["For reducing them: a medication review can stop or change medicines that are no longer needed or cause harm, which lowers the risk of falls.", ["a review by a doctor or pharmacist", "stop medicines where harm outweighs benefit"], ["stop them all"]],
  ["A judgement: changes should be made through a review, not by stopping medicines herself.", ["reasoned conclusion", "decide medicine by medicine"], ["a bare yes or no"]]],
 "Nine medicines can interact, or their side effects can add together, and dizziness that leads to falls is a possible adverse drug reaction. Each medicine treats a real condition, so stopping one could make that condition worse. A medication review can find medicines that are no longer needed or that cause more harm than benefit. She should not stop them herself, but a review is likely to reduce the number safely.",
 "Weigh the benefit of each medicine against the harm of taking many.", "Polypharmacy is not always wrong; several conditions may each need treatment.", "What can happen when many medicines are taken together?");

/* ---------- F171 2.1 transplants ---------- */
C("f171-cell-therapy-example", "f171", 2, "2.1", "2.1.transplants", "core",
 "Which is an example of cell therapy?",
 "A bone marrow transplant",
 [["A kidney transplant", "This replaces a whole organ, not only cells."], ["An immunosuppressant drug", "This is a drug. It makes the immune system less active."], ["A course of antibiotics", "This is a drug that kills bacteria."]],
 "A bone marrow transplant", "Cell therapy replaces faulty cells with healthy ones. Bone marrow contains stem cells that make blood cells.",
 "Organ, cell and gene therapies act at different levels.", "Which option gives the patient new cells?");
W("f171-therapy-levels-explain", "f171", 2, "2.1", "2.1.transplants", "apply",
 "Describe the difference between an organ transplant, cell therapy and gene therapy.",
 [["Organ transplant: a donor organ takes over the function of a failing organ.", ["replaces a whole organ"], ["a new organ"]],
  ["Cell therapy: healthy cells are given to replace faulty cells (for example bone marrow stem cells).", ["replaces faulty cells", "bone marrow transplant"], ["new cells"]],
  ["Gene therapy: a working copy of a gene is delivered into the patient's cells.", ["supplies a working copy", "changes a faulty gene in the patient’s cells"], ["fixes the DNA", "names a carrier without explaining the change"]]],
 "In an organ transplant, a donor organ takes over the function of a failing organ. Cell therapy gives healthy cells to replace faulty ones, as in a bone marrow transplant. Gene therapy delivers a working copy of a gene into the patient's own cells.",
 "The three work at different levels: organ, cell and gene.", "Adding a working copy can help cells make a protein even if the original faulty copy is still present.", "What is replaced or added in each?");
W("f171-therapy-choice-case", "f171", 2, "2.1", "2.1.transplants", "stretch",
 "A single faulty gene stops a child's white blood cells working, so infections are frequent.\n\nTwo treatments are possible: a bone marrow transplant from a matched donor, or gene therapy on the child's own bone marrow cells.\n\nCompare the two treatments for this child.",
 [["Bone marrow transplant: donor stem cells make working white blood cells.", ["new stem cells make healthy white cells"], ["new cells help"]],
  ["Its limits: a matched donor is needed, and the donor cells may be rejected (or attack the child), so immunosuppressant drugs are needed.", ["needs a matched donor", "risk of rejection"], ["it is risky"]],
  ["Gene therapy: a working copy of the gene is added to the child's own cells, so no donor is needed and the cells are not rejected.", ["uses the child's own cells so no rejection", "no donor needed"], ["it fixes the gene"]],
  ["Its limits: it is new and expensive, is available for few conditions and its effect may not last (or long-term effects are uncertain).", ["new treatment with uncertain long-term effects", "expensive and not widely available"], ["it might not work"]]],
 "A bone marrow transplant gives donor stem cells that make working white blood cells, but it needs a matched donor and the cells can be rejected. Gene therapy adds a working copy of the gene to the child's own cells, so no donor is needed and there is no rejection, but it is new, expensive and its long-term effects are less certain.",
 "For each treatment, say how it works for this child and give a limit.", "Both treatments act on bone marrow cells; the difference is whose cells they are.", "Whose cells are used in each treatment?");

/* ---------- F171 2.3 preventive strategies ---------- */
W("f171-prevention-aims", "f171", 2, "2.3", "2.3.promotion", "apply",
 "State two aims of preventive care, and explain why finding a chronic disease early improves the outcome.",
 [["Any two of: promote wellbeing; prevent disease; prevent disability; prevent early death.", ["prevent disease and disability", "two correct aims"], ["keep people healthy (one vague aim)"]],
  ["Treatment can begin before much damage has been done.", ["earlier treatment", "less damage before treatment starts"], ["it is found sooner (repeating the question)"]]],
 "Preventive care aims to promote wellbeing and to prevent disease, disability and early death. Finding a chronic disease early means that treatment can begin before much damage has been done.",
 "List the aims, then link early detection to earlier treatment.", "Screening finds disease early; it does not prevent it from starting.", "What can start sooner when disease is found early?");
W("f171-campaign-evaluate-case", "f171", 2, "2.3", "2.3.promotion", "stretch",
 "A council runs a six-month health education campaign about smoking, with posters and school talks.\n\nBefore the campaign 18% of adults in the town smoked. Afterwards the figure is 17%.\n\nExplain whether the campaign worked, and outline one way to make it more effective.",
 [["For: the percentage who smoke fell, and the campaign reached many people at low cost.", ["smoking fell from 18% to 17%", "it reached a large number of people"], ["it worked"]],
  ["Against: the fall is small and could have other causes, such as a tax rise or a national trend, so the campaign may not be the reason.", ["small change", "other factors could explain it", "no comparison town"], ["it did not work"]],
  ["Education only works if people act on it; knowing the risk does not always change behaviour.", ["people must act on the message", "knowledge does not always change behaviour"], ["people ignore it"]],
  ["Improvement: add practical support, such as stop-smoking clinics or counselling, or compare with a similar town.", ["combine with counselling or stop-smoking services", "target the groups who smoke most"], ["do more posters"]]],
 "The percentage of adults who smoke fell from 18% to 17%, and the campaign reached many people cheaply. However, the fall is small and could have other causes, such as a national trend, and education only works if people act on it. Adding practical support, such as stop-smoking clinics and counselling, would be likely to make it more effective.",
 "Use the numbers as evidence, then question what else could explain them.", "A change after a campaign is not proof that the campaign caused it.", "How big is the change, and what else could have caused it?");

/* ---------- F171 3.2.2 vaccine classes ---------- */
W("f171-booster-explain", "f171", 3, "3.2.2", "3.2.2.classes", "apply",
 "Describe the difference between priming and boosting in vaccination.",
 [["Priming: the first dose causes an immune response in which memory cells are made.", ["first dose produces memory cells"], ["the first injection"]],
  ["Boosting: a later dose activates the memory cells.", ["later dose activates memory cells"], ["a second injection"]],
  ["So more antibodies are made, more quickly, and immunity lasts longer.", ["faster and larger antibody response", "longer-lasting protection"], ["it works better"]]],
 "The first dose primes the immune system: memory cells are made. A booster is a later dose that activates these memory cells, so more antibodies are made more quickly and immunity lasts longer.",
 "Link each dose to memory cells.", "A booster does not supply antibodies; it makes the body produce its own.", "Which cells remain after the first dose?");
W("f171-vaccine-choice-case", "f171", 3, "3.2.2", "3.2.2.classes", "stretch",
 "A patient is having chemotherapy, which weakens the immune system. Two vaccines against the same disease are available: a live attenuated vaccine and a subunit vaccine.\n\nExplain which vaccine is more suitable, and state one disadvantage of your choice.",
 [["The subunit vaccine is more suitable.", ["subunit"], ["the safer one (not named)"]],
  ["A live attenuated vaccine contains a weakened pathogen that can still reproduce, and a weak immune system may not control it, so it could cause the disease.", ["live vaccine could cause disease in someone with a weak immune system"], ["live vaccines are dangerous"]],
  ["A subunit vaccine contains only chosen antigens, so it cannot cause the disease.", ["only antigens, no whole pathogen"], ["it is weaker"]],
  ["Disadvantage: the response is weaker, so booster doses are needed (and it may work less well in this patient).", ["weaker immune response", "needs boosters"], ["it costs more"]]],
 "The subunit vaccine is more suitable. A live attenuated vaccine contains a weakened pathogen that can still reproduce, and a weakened immune system may not control it. A subunit vaccine contains only chosen antigens, so it cannot cause the disease. Its disadvantage is a weaker response, so booster doses are needed.",
 "Start from what each vaccine contains, then think about a weak immune system.", "A live attenuated vaccine is safe for most people; the concern is a weak immune system.", "Which vaccine contains something that can still reproduce?");

/* ---------- F171 4.1 practitioners ---------- */
W("f171-practitioner-roles", "f171", 4, "4.1", "4.1.practitioners", "apply",
 "Describe the role of a pathologist and of a radiologist in diagnosis.",
 [["A pathologist studies samples, such as blood or a biopsy, in the laboratory to find the cause of disease.", ["examines tissue or blood samples", "looks at biopsies under a microscope"], ["works in a lab"]],
  ["A radiologist interprets images, such as X-rays, mammograms and scans.", ["reads X-rays and scans"], ["takes X-rays"]]],
 "A pathologist studies samples such as blood or a biopsy in the laboratory to find the cause of disease. A radiologist interprets images such as X-rays, mammograms and scans.",
 "One works with samples and the other with images.", "A radiologist is a doctor who interprets images; a radiographer usually takes them.", "Who works with samples, and who with images?");
W("f171-diagnosis-team-case", "f171", 4, "4.1", "4.1.practitioners", "stretch",
 "A patient's mole has changed shape and colour. Her GP refers her to a dermatologist, who removes the mole and sends it to a pathologist.\n\nOutline the role of each of the three practitioners, and how the GP's interpersonal skills could affect the diagnosis.",
 [["GP: takes the history, examines the mole and refers the patient to a specialist.", ["first contact and referral", "takes the history and examines"], ["sees the patient"]],
  ["Dermatologist: a doctor who specialises in the skin; examines the mole and takes the sample (biopsy).", ["skin specialist who takes the biopsy"], ["looks at it"]],
  ["Pathologist: examines the sample under a microscope to see whether cancer cells are present.", ["studies the biopsy for cancer cells"], ["tests it"]],
  ["Interpersonal skills: listening and plain language help the patient to give a full history (such as how long the mole has been changing), so the right referral is made quickly.", ["patient gives a fuller history", "trust leads to earlier and more accurate referral"], ["being nice helps"]]],
 "The GP takes the history, examines the mole and refers the patient. The dermatologist, a skin specialist, examines the mole and removes it as a sample. The pathologist examines the sample under a microscope to see whether cancer cells are present. A GP who listens and uses plain words helps the patient to give a full history, so the referral is made quickly.",
 "Take the practitioners in the order the patient meets them.", "The practitioner who removes a sample is not usually the one who examines it under the microscope.", "Who refers, who samples and who examines the sample?");

/* ---------- F171 2.2 MS and rheumatoid arthritis ---------- */
W("f171-remission-explain", "f171", 2, "2.2", "2.2.autoimmune", "apply",
 "Describe the difference between remission and cure, using multiple sclerosis as an example.",
 [["Remission: symptoms ease or disappear for a time, but the disease is still present and symptoms can return.", ["symptoms go but may come back", "the disease is still there"], ["feeling better"]],
  ["Cure: the cause is removed and the disease does not return.", ["the disease is gone for good"], ["getting better"]],
  ["MS cannot be cured at present, but it can go into remission.", ["MS has remissions and relapses", "no cure for MS"], ["MS is serious"]]],
 "In remission the symptoms ease or disappear for a time, but the disease is still present and the symptoms can return. A cure removes the cause, so the disease does not come back. Multiple sclerosis cannot be cured at present, but it can go into remission.",
 "Ask whether the cause has been removed.", "Remission is not a cure, even if it lasts a long time.", "Can the symptoms come back?");
W("f171-ra-management-case", "f171", 2, "2.2", "2.2.autoimmune", "stretch",
 "A patient with rheumatoid arthritis starts a medicine that lowers immune activity, and has physiotherapy.\n\nAfter six months her DAS28 score, a measure of disease activity, has fallen from 5.6 to 3.0. She has had two chest infections.\n\nExplain these results and whether treatment helped.",
 [["The medicine reduces the immune attack on the joints, so there is less inflammation, and the DAS28 score falls.", ["less immune attack so lower disease activity", "the fall in DAS28 shows it is working"], ["the medicine works"]],
  ["Physiotherapy keeps the joints moving and the muscles strong, which improves function.", ["physiotherapy maintains movement"], ["exercise is good"]],
  ["Lower immune activity also weakens the defence against pathogens, which explains the chest infections.", ["immunosuppression increases the risk of infection"], ["she was unlucky"]],
  ["A judgement: the benefit (lower disease activity, less joint damage) is weighed against the infection risk, with monitoring.", ["benefits outweigh risks if infections are monitored", "a reasoned conclusion"], ["a bare good or bad"]]],
 "The medicine lowers the immune attack on her joints, so there is less inflammation and her DAS28 score has fallen. Physiotherapy keeps her joints moving. Because her immune system is less active, she is less protected against pathogens, which explains the chest infections. The treatment is working, but the risk of infection means that she needs to be monitored.",
 "Use both results: the score and the infections come from the same action of the medicine.", "The medicine manages the disease; it does not cure it.", "What does lowering immune activity do to the joints, and to defence against infection?");

/* ---------- Extra Revise choices for the lessons with the smallest sets ---------- */
C("f171-ra-physio-role", "f171", 2, "2.2", "2.2.autoimmune", "core",
 "What does physiotherapy do for a person with rheumatoid arthritis?",
 "Keeps joints moving and muscles strong",
 [["Cures the disease by removing its cause", "Physiotherapy manages the disease; it does not remove the cause."], ["Kills the bacteria inside the joints", "Rheumatoid arthritis is not caused by bacteria."], ["Lowers the activity of the immune system", "Medication, not physiotherapy, lowers immune activity."]],
 "Physiotherapy keeps the joints moving and the muscles strong, which helps the person to stay active.", "Physiotherapy is a supportive therapy. It improves movement and quality of life but does not change the cause.",
 "Supportive therapies manage a disease; they do not cure it.", "Is physiotherapy a cure or a way of managing?");
C("f171-check-up-purpose", "f171", 2, "2.3", "2.3.promotion", "core",
 "What is the main reason for routine health checks in babies and children?",
 "To follow growth and development",
 [["To treat an illness that the child has", "This happens at a GP appointment or in a hospital."], ["To confirm a disease with a biopsy", "Routine checks do not use a biopsy."], ["To replace the child’s vaccinations", "Children need both."]],
 "To follow growth and development", "The checks can find a problem early. Then the child can get help sooner.",
 "A check-up looks for problems early; it is not a treatment.", "What changes as a child gets older?");
C("f170-urinalysis-protein", "f170", 2, "2.2.3", "2.2.3.othertests", "core",
 "Urinalysis shows protein in a urine sample. Which organ may be damaged?",
 "The kidney",
 [["The lung", "Lung function is tested with spirometry or a FeNO test."], ["The stomach", "Stomach disease does not put protein into urine."], ["The heart", "The heart is checked with blood pressure or an ECG."]],
 "Protein in urine can point to kidney damage, because proteins are normally too large to be filtered.", "A healthy kidney keeps large protein molecules in the blood. Protein in urine suggests that the filter is damaged.",
 "A urine strip is a screen, so the result needs confirming.", "Which organ filters the blood to make urine?");
C("f170-fsh-male-role", "f170", 3, "3.3.2", "3.3.2.timing", "core",
 "Which statement describes LH in a healthy adult male?",
 "It stays at a fairly steady level",
 [["It surges once in every month", "A monthly surge of LH is the pattern in females."], ["It is not made in males at all", "LH is made in both sexes."], ["It stops being made after puberty", "LH is released from puberty onwards."]],
 "In males LH stays at a fairly steady level, so testosterone and sperm are made all the time.", "Testosterone feeds back on the pituitary gland so that FSH and LH stay fairly steady, with no monthly surge.",
 "FSH and LH act in both sexes; it is their pattern that differs.", "Does the male pattern cycle each month?");

var ids = new Set(bank.questions.map(function (q) { return q.id; }));
add.forEach(function (q) { if (!ids.has(q.id)) { bank.questions.push(q); ids.add(q.id); } });
})();
