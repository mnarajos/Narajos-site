/* One Challenge for each of the last 15 F170 lessons that had a Revise set but no Challenge of their own (30 December 2026).
   Same design as lesson-challenges-1.js: new evidence, and facts that the lesson does not teach are given in the question.
   All data are our own examples. The marks are ours, not OCR's. Sentence starters and hints: scaffolds-f170-f171.js. */
(function(){
"use strict";
var kit=window.KeystoneRevisePointKit;
if(!kit)return;
var w=kit.w;
function table(caption,columns,rows,tariffNote){return {tariffNote:tariffNote||"one for each point.",unlisted:true,evidenceTable:{caption:caption,columns:columns,rows:rows}};}
var list=[
w("f170-dna-one-strand","1.1.5.dna","stretch","The table shows the bases in the DNA of three samples. One sample is a virus whose DNA has only one strand.\n\nUse base pairing to work out which sample is the virus. Explain your answer.",
 [["In double-stranded DNA, A pairs with T, and C pairs with G.",["complementary base pairing"],["bases make pairs (which pairs?)"]],
  ["So the percentage of A equals T, and C equals G. This is true for samples 1 and 2.",["30% and 30%, 20% and 20% in sample 1"],["samples 1 and 2 are normal"]],
  ["Sample 3 is the virus, because A does not equal T (24% and 33%), and C does not equal G (19% and 24%).",["the bases in sample 3 are not paired"],["sample 3 (without a reason)"]]],
 "Sample 3 is the virus. In DNA with two strands, A pairs with T and C pairs with G, so the percentages of A and T are equal, and so are C and G. This is true for samples 1 and 2. In sample 3, A is 24% but T is 33%, so the bases are not paired.",
 "Each base in one strand needs a partner in the other strand. This is why the numbers match.","A and C do not have to be equal, even in double-stranded DNA. Compare only the bases that pair.","Which base pairs with A? Compare these two percentages in each sample.",
 table("Bases in each sample (example data)",["Sample","A (%)","T (%)","C (%)","G (%)"],[["1","30","30","20","20"],["2","24","24","26","26"],["3","24","33","19","24"]])),
w("f170-two-lung-sections","2.1.3.sections","stretch","A doctor examines lung sections from two patients. Patient X and patient Y are both short of breath.\n\nUse the table to explain how the change in each patient reduces gas exchange. Then give one thing that the sections cannot show.",
 [["Patient X has fewer alveolar walls, so there is less surface area for gas exchange.",["14 walls, not 40, so a smaller surface area"],["X has 14 walls (without the effect)"]],
  ["Patient Y has thicker alveolar walls, so gases have further to diffuse.",["3.1 µm, not 0.6 µm, so a longer diffusion distance"],["Y has thick walls (without the effect)"]],
  ["In both patients, less oxygen enters the blood each minute.",["oxygen diffuses into the blood more slowly"],["they breathe badly"]],
  ["The sections cannot show how much air the patients breathe, or what the rest of the lung is like.",["they show structure, not how well the lungs work"],["they are not clear"]]],
 "Patient X has only 14 alveolar walls in the field, so the surface area for gas exchange is smaller. Patient Y has walls that are about five times thicker, so gases have further to diffuse. In both, less oxygen enters the blood each minute. The sections show a small area of tissue. They do not show how much air the patients breathe.",
 "Two different changes can cause the same symptom. Link each change to diffusion.","Patient Y has almost a normal number of walls. Do not say that surface area is the main problem.","Compare each patient with the healthy lung. Which number is different for X? Which is different for Y?",
 table("Measurements from one field of view (example data)",["Section","Number of alveolar walls","Mean thickness of a wall (µm)"],[["Healthy","40","0.6"],["Patient X","14","0.6"],["Patient Y","39","3.1"]])),
w("f170-same-stimulus","3.2.1.trace","stretch","The threshold of two neurones is −55 mV. The same stimulus raises the membrane potential of each neurone by 20 mV.\n\nUse calculations to predict whether each neurone starts an action potential. Name the state of neurone Q before the stimulus.",
 [["Neurone P: −70 + 20 = −50 mV.",["P reaches −50 mV"],["P goes up by 20"]],
  ["This is above the threshold of −55 mV, so P starts an action potential.",["P passes the threshold"],["P starts an action potential (without a reason)"]],
  ["Neurone Q: −80 + 20 = −60 mV. This does not reach the threshold, so Q does not start an action potential.",["Q stays below −55 mV"],["Q does not start one (without a reason)"]],
  ["Before the stimulus, Q is hyperpolarised, because it is more negative than its resting potential.",["Q is in hyperpolarisation"],["Q is at rest"]]],
 "P goes from −70 to −50 mV. This passes the threshold of −55 mV, so P starts an action potential. Q goes from −80 to −60 mV. This does not reach the threshold, so Q does not start one. Q was hyperpolarised: it was more negative than its resting potential.",
 "A hyperpolarised neurone needs a larger change to reach the same threshold. Here Q needs at least 25 mV.","−60 is lower than −55. With negative numbers, the value nearer to zero is higher.","Add 20 to each starting value. Is the answer above or below −55?",
 table("Before the stimulus",["Neurone","Resting potential (mV)","Membrane potential now (mV)"],[["P","−70","−70"],["Q","−70","−80"]])),
w("f170-runner-blood-tests","3.1.2.water","stretch","A woman runs for two hours in hot weather and drinks nothing. Her coach measures only her blood pressure and says, ‘You do not need water.’\n\nUse the table to explain why the coach is wrong. Predict how her urine will change.",
 [["Her plasma is more concentrated, and is now above the normal range (302).",["288 to 302, above 295"],["her plasma changed"]],
  ["So she has lost more water than solutes, in her sweat.",["she is short of water"],["she sweated (without the effect)"]],
  ["Blood pressure can stay almost the same because the heart rate and the width of blood vessels can change.",["pressure does not measure concentration"],["her blood pressure is normal (without an explanation)"]],
  ["More ADH is released, so she makes a small volume of concentrated urine.",["ADH makes the kidneys reabsorb more water, so there is less urine"],["her urine changes"]]],
 "Her plasma concentration rose from 288 to 302, which is above the normal range. She has lost more water than solutes in her sweat, so she does need water. Her blood pressure stayed almost the same because her heart rate and blood vessels can change to keep it steady. More ADH is released, so she makes a small volume of concentrated urine.",
 "Choose the measurement that answers the question. Plasma concentration shows water balance. Blood pressure does not.","A normal blood pressure does not prove that a person has enough water.","Which result is outside its normal range? What does ADH do to the kidneys?",
 table("Results (example data)",["Measurement","Before","After","Normal range"],[["Plasma concentration (mmol/kg)","288","302","275–295"],["Systolic blood pressure (mmHg)","118","115","90–120"]])),
w("f170-two-swimmers","3.1.2.temperature","stretch","Two people swim in cold water. Both have cold skin, and both shiver.\n\nUse the table to explain which swimmer has hypothermia. Then explain why shivering did not prevent it.",
 [["Swimmer A has hypothermia, because the core temperature falls below 35 °C (to 34.6 °C).",["A’s core is 34.6 °C at 40 minutes"],["A is colder (without a value)"]],
  ["Swimmer B does not, because the core temperature stays close to 37 °C, although the skin is just as cold.",["skin temperature does not show hypothermia"],["B is warm"]],
  ["Shivering produces heat, but swimmer A still lost heat faster than the body produced it.",["heat loss was greater than heat production"],["shivering does not work"]]],
 "Swimmer A has hypothermia, because the core temperature fell to 34.6 °C, which is below 35 °C. Swimmer B’s core stayed at about 37 °C, although the skin was just as cold. Shivering produces heat, but swimmer A lost heat to the water faster than the body produced it.",
 "Hypothermia is defined by core temperature. Skin temperature can fall in a person whose core is normal.","Shivering is a sign that the body is producing extra heat. It does not show that the core is warm.","Which column shows the deeper tissues? What is the limit for hypothermia?",
 table("Temperatures of two swimmers (example data)",["Time (min)","A core (°C)","A skin (°C)","B core (°C)","B skin (°C)"],[["0","36.9","31","36.8","31"],["20","35.8","20","36.8","20"],["40","34.6","15","36.7","14"]])),
w("f170-two-diabetes-patients","3.1.2.effects","stretch","Two patients with diabetes feel unwell. Below 4.0 mmol/L, blood glucose is too low.\n\nUse the table to decide which patient needs sugar now, and explain why. Then explain the other patient’s thirst.",
 [["Patient P needs sugar now, because a blood glucose of 2.6 mmol/L is too low.",["P’s glucose is below 4.0"],["patient P (without a reason)"]],
  ["The brain needs a constant supply of glucose for respiration, so P could become confused.",["low glucose stops the brain working normally"],["P feels unwell"]],
  ["Patient Q has so much glucose in the blood that the kidneys cannot reabsorb all of it.",["glucose stays in the urine"],["Q has high glucose (without the effect)"]],
  ["The glucose keeps water in the urine by osmosis, so Q loses a lot of water and becomes thirsty.",["less water is reabsorbed, so more urine is made"],["Q drinks a lot"]]],
 "Patient P needs sugar now. A blood glucose of 2.6 mmol/L is too low, and the brain needs glucose for respiration. Patient Q has a very high blood glucose. The kidneys cannot reabsorb all of it, so glucose stays in the urine and keeps water there by osmosis. Q loses a lot of water, and this causes the thirst.",
 "Both patients have diabetes, but they need opposite help. The measurement shows which.","Sugar would make patient Q’s blood glucose even higher.","Compare each glucose value with 4.0. Which patient loses the most water?",
 table("Observations (example data)",["Observation","Patient P","Patient Q"],[["Blood glucose (mmol/L)","2.6","24.0"],["Skin","Sweating","Dry"],["Urine","Normal volume","Very large volume"]])),
w("f170-oxygen-in-chambers","2.1.3.defects","stretch","A child has a heart defect. A doctor measures how much oxygen the blood carries in each part of the heart.\n\nUse the table to work out where the defect is. Explain how you know.",
 [["The blood in the child’s right ventricle carries more oxygen than the blood in the right atrium (84% and 72%).",["oxygen rises between the right atrium and the right ventricle"],["the child’s values are high"]],
  ["So blood from the left side, which carries more oxygen, is entering the right ventricle.",["oxygenated blood mixes with deoxygenated blood in the right ventricle"],["blood is mixing (where?)"]],
  ["There is an opening between the ventricles: a ventricular septal defect.",["VSD","a hole in the wall between the ventricles"],["a hole in the heart (where?)"]],
  ["The blood moves from left to right, because the pressure is higher in the left ventricle.",["the left ventricle has a higher pressure than the right"],["the left side is stronger (without pressure)"]]],
 "The defect is an opening between the ventricles (a ventricular septal defect). The child’s right atrium is normal (72%), but the right ventricle has blood that carries much more oxygen (84%). This blood comes from the left ventricle. It moves through the opening because the pressure in the left ventricle is higher.",
 "In a healthy heart, the oxygen in the blood does not change between the right atrium and the right ventricle.","The high value in the pulmonary artery is not a second defect. This blood has just left the right ventricle.","Follow the blood through the right side of the heart. Where does the oxygen first increase?",
 table("Oxygen in the blood, as a percentage of the maximum (example data)",["Part of the heart","Healthy child (%)","Child with the defect (%)"],[["Right atrium","72","72"],["Right ventricle","72","84"],["Pulmonary artery","72","84"],["Left ventricle","97","97"]])),
w("f170-operate-or-scan","2.1.3.arteries","stretch","Two men have an aneurysm in the aorta. An open operation to repair one has a 3% risk of death.\n\nMan A’s aneurysm is 4.2 cm wide. Man B’s is 5.8 cm wide. Use the table to explain why doctors operate only on man B.",
 [["A weak artery wall can rupture and cause severe bleeding, so both men are at risk.",["an aneurysm can burst"],["an aneurysm is dangerous (how?)"]],
  ["For man A, the operation is more dangerous than the aneurysm (3% compared with 0.03% each year).",["his risk of rupture is only 0.03%"],["his aneurysm is small (without the risk)"]],
  ["For man B, the aneurysm is more dangerous than the operation (9% each year compared with 3%).",["his risk of rupture is 9%"],["his aneurysm is large (without the risk)"]],
  ["Man A still needs regular scans, because his aneurysm may get wider.",["doctors must check whether it grows"],["man A is safe"]]],
 "Both aneurysms could rupture and cause severe bleeding. For man A, the risk of a rupture is 0.03% each year, which is far lower than the 3% risk of the operation. For man B, the risk is 9% each year, which is higher than the risk of the operation. Man A still needs regular scans, because his aneurysm may get wider.",
 "Doctors compare the risk of a treatment with the risk of not treating. These figures come from the NHS screening programme, NHS England and a US study.","‘Do not operate’ does not mean ‘do nothing’. Man A’s risk can change.","Find each man’s row. Is his risk higher or lower than 3%?",
 table("Risk of rupture (from UK and US studies)",["Width of the aneurysm (cm)","Risk of rupture each year (%)"],[["3.0–4.4","0.03"],["4.5–5.4","0.3"],["5.5–5.9","9"]])),
w("f170-ulcers-and-mucus","2.1.3.stomach","stretch","A painkiller reduces the mucus in the stomach. A second drug reduces stomach acid. The table shows how many patients had an ulcer after one year.\n\nUse the lining of the stomach to explain the three results.",
 [["More patients who take the painkiller have an ulcer (14%, compared with 2%).",["seven times as many"],["the painkiller causes ulcers (without values)"]],
  ["With less mucus, acid and enzymes can damage the lining of the stomach.",["the lining is less protected from acid"],["there is less mucus (without the effect)"]],
  ["With the second drug, the percentage is lower (4%), because there is less acid to damage the lining.",["less acid, so less damage"],["the second drug works"]],
  ["It is still higher than 2%, because the painkiller still reduces the mucus.",["the lining is still less protected"],["some patients still have ulcers"]]],
 "With the painkiller, 14% of patients had an ulcer, compared with 2%. There is less mucus, so acid can damage the lining. With both drugs, only 4% had an ulcer, because there is less acid. This is still higher than 2%, because the lining still has less mucus to protect it.",
 "An ulcer depends on a balance between damage (acid) and protection (mucus).","The second drug does not replace the mucus. It reduces what causes the damage.","What does mucus protect the lining from? What does the second drug change?",
 table("Patients with an ulcer after one year (example data)",["Treatment","Patients with an ulcer (%)"],[["No drugs","2"],["Painkiller only","14"],["Painkiller and the drug that reduces acid","4"]])),
w("f170-water-in-the-colon","2.1.3.bowel","stretch","The table shows how much water enters and leaves the colon in one day. One person has inflammatory bowel disease.\n\nCalculate the percentage of the water that each colon absorbs. Explain the difference and one effect on the patient.",
 [["Healthy person: 1400 out of 1500 cm³, which is 93%.",["(1500 − 100) ÷ 1500 × 100% = 93%"],["100 cm³ is lost"]],
  ["Patient: 600 out of 1500 cm³, which is 40%.",["(1500 − 900) ÷ 1500 × 100% = 40%"],["900 ÷ 1500 = 60% (this is the water lost)"]],
  ["The lining of the patient’s colon is inflamed and damaged, so it absorbs less water.",["inflammation reduces absorption"],["the colon is ill"]],
  ["The faeces are watery (diarrhoea), or the patient could lose too much water.",["the patient may become dehydrated"],["the patient feels unwell"]]],
 "The healthy colon absorbs 1400 of 1500 cm³, which is 93%. The patient’s colon absorbs only 600 of 1500 cm³, which is 40%. The lining is inflamed and damaged, so it absorbs less water. More water stays in the faeces, so the patient has diarrhoea and could become dehydrated.",
 "Water absorbed is the water that enters minus the water that leaves.","Do not use the water in the faeces as the answer. That is the water that was not absorbed.","First subtract: how much water does not leave in the faeces? Then divide by 1500.",
 table("Water in one day (example data)",["Person","Enters the colon (cm³)","Leaves in the faeces (cm³)"],[["Healthy person","1500","100"],["Patient","1500","900"]],"one for each calculation, one for the reason and one for the effect.")),
w("f170-kidneys-or-marrow","3.1.1.sources","stretch","Two patients have too few red blood cells. One has damaged kidneys. The other has damaged bone marrow.\n\nUse the table to decide which patient is which. Then explain which patient synthetic erythropoietin (EPO) could help.",
 [["Patient X has damaged kidneys, because the kidneys make EPO, and this patient’s EPO is very low.",["2 is below the normal range, and EPO comes from the kidneys"],["patient X (without a reason)"]],
  ["Patient Y’s kidneys work, because they release a lot of EPO.",["70 is far above the normal range"],["Y’s EPO is 70 (without what it means)"]],
  ["So patient Y has damaged bone marrow, which does not respond to the EPO.",["the bone marrow cannot make enough red blood cells"],["patient Y (without a reason)"]],
  ["Synthetic EPO could help patient X, because the bone marrow can still respond to it.",["X’s bone marrow would make more red blood cells"],["it helps both patients"]]],
 "Patient X has damaged kidneys. The kidneys make EPO, and X’s level is very low. Patient Y has a very high level, so the kidneys work, but the damaged bone marrow does not respond. Synthetic EPO could help patient X, because X’s bone marrow can still make red blood cells when it receives the signal.",
 "Ask two questions about any hormone: is it made, and does the target respond?","A high hormone level does not always mean a strong effect. The target must respond.","Which organ makes EPO? Which tissue responds to it?",
 table("Blood tests (example data)",["Test","Patient X","Patient Y","Normal range"],[["Red blood cells","Low","Low","–"],["EPO (units/L)","2","70","4–24"]])),
w("f170-three-pulse-counts","2.2.3.tools","stretch","A man sits still. A nurse counts his radial pulse for 15 seconds, three times.\n\nCalculate his pulse rate from each count. Explain what the results suggest, how she should measure his pulse, and why he needs another test.",
 [["The three rates are 56, 88 and 68 beats per minute.",["14 × 4, 22 × 4 and 17 × 4"],["only one rate is calculated"]],
  ["He is resting, so such different results suggest that his heart rhythm is irregular.",["the beats are not evenly spaced"],["the nurse made mistakes"]],
  ["She should count for a full minute.",["count for 60 seconds"],["count again"]],
  ["The pulse does not show the cause of the irregular rhythm. An ECG could help.",["an ECG shows the electrical activity of the heart"],["he needs another test (without a reason)"]]],
 "The counts give 56, 88 and 68 beats per minute. He was sitting still, so the different results suggest an irregular rhythm. The nurse should count for a full minute. The pulse gives only the rate and rhythm. It does not show the cause, so he needs another test, such as an ECG.",
 "A short count works well only when the rhythm is regular.","The mean of three short counts can hide an irregular rhythm.","There are four periods of 15 seconds in a minute. Are the three answers similar?",
 table("Beats counted in 15 seconds",["Count","Beats"],[["1","14"],["2","22"],["3","17"]])),
w("f170-hormone-and-response","3.3.1.variation","stretch","Two people were born with similar variations in sex traits. The table shows what happened before birth.\n\nExplain why each person’s reproductive structures did not develop in the typical male pattern.",
 [["Person P had little testosterone, so the signal that directs development was weak.",["too little hormone to direct the structures"],["P’s testosterone was low (without the effect)"]],
  ["Person Q had the typical male level, but the cells could not respond to it.",["the signal was there, but it had no effect"],["Q had enough testosterone (without the effect)"]],
  ["In both, testosterone had less effect, so the reproductive structures did not develop in the typical male pattern.",["the hormone did not direct development in the usual way"],["they are both different"]]],
 "Person P had little testosterone, so the signal was weak. Person Q had the typical male level, but the cells could not respond. In both, testosterone had less effect on development, so the structures did not develop in the typical male pattern.",
 "A hormone has an effect only if there is enough of it and the cells can respond.","A typical hormone level does not prove that the hormone has its typical effect.","A hormone needs two things to have an effect. Which one is missing in each person?",
 table("Before birth (example data)",["Person","Testosterone, compared with the typical male pattern","Can cells respond to it?"],[["P","Lower","Yes"],["Q","The same","No"]])),
w("f170-before-birth-hormones","3.3.2.pregnancy","stretch","A student looks at the table and says, ‘Progesterone does not fall at the end of this pregnancy, so birth cannot start.’\n\nUse the table to explain why the student is wrong.",
 [["Between week 30 and week 39, oestrogen doubles (45 to 90), but progesterone stays at 450.",["oestrogen rises and progesterone does not"],["the hormones change (without values)"]],
  ["So oestrogen rises compared with progesterone: progesterone is 10 times higher at week 30, but only 5 times higher at week 39.",["the balance between the hormones changes"],["there is more progesterone than oestrogen"]],
  ["This change makes the muscle of the uterus more able to contract.",["the uterus muscle can contract more easily"],["the uterus changes"]],
  ["Oxytocin then stimulates strong contractions, which push the baby out.",["oxytocin causes strong contractions"],["birth starts"]]],
 "The balance of the two hormones matters, not only the level of progesterone. Between weeks 30 and 39, progesterone stays at 450 but oestrogen doubles from 45 to 90. Progesterone is then only 5 times higher, not 10 times. The uterus muscle can contract more easily, and oxytocin then stimulates strong contractions.",
 "To compare two hormones, divide one level by the other.","One hormone can stay the same while its effect changes, because the other hormone changes.","How many times higher is progesterone than oestrogen at week 30? And at week 39?",
 table("Hormones in the blood (example data)",["Week of pregnancy","Oestrogen (nmol/L)","Progesterone (nmol/L)"],[["20","30","240"],["30","45","450"],["39","90","450"]])),
w("f170-growing-cell","1.1.2.units","stretch","A round cell grows until its radius is twice as long.\n\nUse the table to calculate the ratio of surface area to volume for each cell. Explain why the large cell gets oxygen less easily.",
 [["Small cell: 113 ÷ 113 = 1, so the ratio is 1 : 1.",["1 : 1"],["113 : 113 (not simplified)"]],
  ["Large cell: 452 ÷ 904 = 0.5, so the ratio is 0.5 : 1.",["0.5 : 1"],["2 (this divides volume by surface area)"]],
  ["The volume increases more (8 times) than the surface area (4 times).",["the volume grows faster than the surface"],["the cell is larger"]],
  ["Oxygen enters through the surface, so there is less surface to supply each part of the large cell.",["less surface for each µm³, and oxygen has further to diffuse"],["it needs more oxygen (without the surface)"]]],
 "The ratio is 1 : 1 for the small cell and 0.5 : 1 for the large cell. The surface area is 4 times larger, but the volume is 8 times larger. Oxygen enters through the surface, so the large cell has less surface to supply each part of its volume. Oxygen also has further to diffuse.",
 "When the radius doubles, the surface area increases 2 × 2 times and the volume 2 × 2 × 2 times.","The large cell has a larger surface area. It is the ratio that is smaller.","Divide the surface area by the volume. Which one increased more?",
 table("Sizes of the cell",["Cell","Radius (µm)","Surface area (µm²)","Volume (µm³)"],[["Small","3","113","113"],["Large","6","452","904"]],"one for each ratio, and one for each point in the explanation."))
];
/* Tables follow OCR's own F170 tables: units in the column headings, in brackets, with no units in the cells, and ranges written 70–99.
   Human Biology students get more support than A-level students (Dr Narajos, 30 December 2026). Every Challenge lists what to write about,
   one line for each mark, and gives any fact that its lesson does not teach directly. [what to write about, facts given] */
var support={
 "lp-f170-dna-one-strand": [
  [
   "which bases pair in DNA with two strands",
   "what this means for the percentages in samples 1 and 2",
   "which sample is the virus, and how the table shows it"
  ],
  []
 ],
 "lp-f170-two-lung-sections": [
  [
   "how the change in patient X affects gas exchange",
   "how the change in patient Y affects gas exchange",
   "what happens to the oxygen that enters the blood",
   "one thing that a section cannot show"
  ],
  [
   "Gas exchange is fastest with a large surface area and a thin wall."
  ]
 ],
 "lp-f170-same-stimulus": [
  [
   "the membrane potential that neurone P reaches",
   "whether P starts an action potential",
   "what happens in neurone Q",
   "the name for Q’s state before the stimulus"
  ],
  [
   "An action potential starts only if the membrane potential reaches the threshold."
  ]
 ],
 "lp-f170-runner-blood-tests": [
  [
   "how her plasma concentration changed",
   "what this shows about the water in her body",
   "why her blood pressure stayed almost the same",
   "what ADH does to her urine"
  ],
  []
 ],
 "lp-f170-two-swimmers": [
  [
   "which swimmer has hypothermia, with a temperature from the table",
   "why the other swimmer does not",
   "the heat that swimmer A produced and lost"
  ],
  [
   "Hypothermia is a core temperature below 35 °C."
  ]
 ],
 "lp-f170-two-diabetes-patients": [
  [
   "which patient needs sugar now, with a value from the table",
   "why the brain needs glucose",
   "why the other patient has glucose in the urine",
   "how this causes thirst"
  ],
  []
 ],
 "lp-f170-oxygen-in-chambers": [
  [
   "where the oxygen in the child’s blood first rises",
   "where this extra oxygen comes from",
   "the name of the defect",
   "why blood moves in this direction"
  ],
  [
   "Blood from the lungs carries the most oxygen. It enters the left side of the heart.",
   "In a healthy heart, blood on the right side carries less oxygen."
  ]
 ],
 "lp-f170-operate-or-scan": [
  [
   "why an aneurysm is dangerous",
   "man A: the risk from his aneurysm and the risk of the operation",
   "man B: the risk from his aneurysm and the risk of the operation",
   "what man A still needs"
  ],
  ["If an aneurysm ruptures, about 85 in 100 people die."]
 ],
 "lp-f170-ulcers-and-mucus": [
  [
   "the effect of the painkiller, with values from the table",
   "what mucus does for the lining",
   "why the second drug helps",
   "why 4% is still higher than 2%"
  ],
  []
 ],
 "lp-f170-water-in-the-colon": [
  [
   "the percentage that the healthy colon absorbs",
   "the percentage that the patient’s colon absorbs",
   "why the patient’s colon absorbs less",
   "one effect on the patient"
  ],
  [
   "Water absorbed = water that enters − water that leaves in the faeces."
  ]
 ],
 "lp-f170-kidneys-or-marrow": [
  [
   "which patient has damaged kidneys, and how the EPO level shows it",
   "what patient Y’s EPO level shows about the kidneys",
   "what is damaged in patient Y",
   "which patient synthetic EPO could help, and why"
  ],
  [
   "The kidneys make EPO. EPO makes the bone marrow produce red blood cells.",
   "EPO has an effect only if the bone marrow can respond to it."
  ]
 ],
 "lp-f170-three-pulse-counts": [
  [
   "the three pulse rates",
   "what the different results suggest",
   "how long the nurse should count",
   "why he needs another test"
  ],
  []
 ],
 "lp-f170-hormone-and-response": [
  [
   "what was different for person P",
   "what was different for person Q",
   "why the result was similar"
  ],
  [
   "Testosterone is a signal. It has an effect only if cells can respond to it."
  ]
 ],
 "lp-f170-before-birth-hormones": [
  [
   "how each hormone changes between week 30 and week 39",
   "how many times higher progesterone is than oestrogen in each week",
   "what this change does to the muscle of the uterus",
   "what oxytocin does"
  ],
  []
 ],
 "lp-f170-growing-cell": [
  [
   "the ratio for the small cell",
   "the ratio for the large cell",
   "which increases more: the surface area or the volume",
   "why this matters for oxygen"
  ],
  [
   "Ratio = surface area ÷ volume."
  ]
 ]
};
list.forEach(function(q){var e=support[q.id];q.tariff=Math.min(q.markPoints.length,4);if(!e)return;q.writeAbout=e[0];if(e[1].length)q.caseNotes=e[1];});
kit.add(list);
})();
