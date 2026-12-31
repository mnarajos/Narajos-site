/* Varied-format questions, batch V2 (9 December 2026).
   Original questions mapped to OCR Human Biology specification v8 (October 2026).
   Target: F170 2.1 to 3.3 and F171 3.1 and 4.1, concentrating on curriculum register
   rows marked "Unresolved" or "Review" that had mostly single-answer choice practice.
   Each item records the register row it samples ("register") and, for apply and
   stretch items, the CRAS dimension(s) raised compared with core practice ("cras").
   CRAS is used qualitatively to order demand, not as a measured difficulty.
   Load after challenge-variety.js and before challenge.js. */
(function(){
"use strict";
var bank=window.KeystoneHumanChallenges;
if(!bank||!Array.isArray(bank.questions))return;
var additions=[

/* ---------- F170 2.1.2 Organs and their specialisations ---------- */
{
 id:"var2-f170-airway-order",unit:"f170",area:2,section:"2.1.2",type:"order",level:"core",
 register:"2.1.2-r12",
 stem:"Put the parts of the airway in the order that air passes through them when we breathe in.",
 items:["Nose or mouth","Trachea","Bronchus","Bronchiole","Alveolus"],
 model:"Nose or mouth → trachea → bronchus → bronchiole → alveolus.",
 explain:"The airway divides into smaller and smaller tubes. Gas exchange happens only at the end, in the alveoli.",
 misconception:"Bronchioles are smaller than bronchi, so they come later in the pathway.",
 hintCue:"The tubes get narrower as air goes deeper into the lungs."
},
{
 id:"var2-f170-gut-region-sort",unit:"f170",area:2,section:"2.1.2",type:"sort",level:"core",
 register:"2.1.2-r14, r15, r16",
 stem:"Sort each feature by where it is found in the digestive system.",
 groups:["Stomach","Small intestine","Large intestine"],
 rows:[["Gastric pits release acid and enzymes",0],["Sphincters at the top and bottom hold food in",0],["Most digested food is absorbed into the blood",1],["Villi increase the surface area for absorption",1],["Water is absorbed from the remaining material",2],["Faeces are formed",2]],
 model:"Stomach: gastric pits, sphincters. Small intestine: absorption of digested food, villi. Large intestine: water absorption, faeces formed.",
 explain:"Each part of the digestive system has a different job. The stomach mixes food with secretions, the small intestine absorbs nutrients and the large intestine absorbs water.",
 misconception:"The large intestine absorbs water, but most digested food has already been absorbed in the small intestine.",
 hintCue:"Which part is shaped for absorbing nutrients, and which part ends with faeces?"
},
{
 id:"var2-f170-gut-order",unit:"f170",area:2,section:"2.2.2",type:"order",level:"core",
 register:"2.2.2-r06",
 stem:"Put the parts of the gastrointestinal system in the order that food passes through them.",
 items:["Buccal cavity (mouth)","Oesophagus","Stomach","Small intestine","Large intestine"],
 model:"Buccal cavity → oesophagus → stomach → small intestine → large intestine.",
 explain:"Food is chewed in the buccal cavity, passes down the oesophagus to the stomach, then through the small intestine, where most digested food is absorbed, and the large intestine.",
 misconception:"The large intestine comes before the small intestine because it is larger.",
 hintCue:"Follow the food from the mouth to where waste leaves the body."
},
{
 id:"var2-f170-urine-order",unit:"f170",area:2,section:"2.1.2",type:"order",level:"apply",
 register:"2.1.2-r18, r19",cras:"Complexity: link several stages of urine formation in one chain.",
 stem:"Put these stages of urine formation in order.",
 items:["Blood enters the kidney through the renal artery","Small molecules are filtered out of the blood into the kidney tubule","Useful substances such as glucose are reabsorbed into the blood","Urine collects in the renal pelvis","Urine leaves the kidney through the ureter"],
 model:"Renal artery → filtration → reabsorption → urine collects in renal pelvis → leaves through ureter.",
 explain:"Filtration removes small molecules from the blood without choosing. Reabsorption then takes back what the body needs, so the urine contains the waste and extra water.",
 misconception:"Glucose is filtered out with the waste but is normally all reabsorbed, so it is not found in the urine of a healthy person.",
 hintCue:"The blood is filtered first. The body takes back what it needs before the urine leaves."
},
{
 id:"var2-f170-pancreas-sort",unit:"f170",area:2,section:"2.1.2",type:"sort",level:"core",
 register:"2.1.2-r20",
 stem:"The pancreas has two roles. Sort each feature.",
 groups:["Endocrine (hormones)","Exocrine (digestive juices)"],
 rows:[["Insulin is released into the blood",0],["Glucagon is released into the blood",0],["Cells release their product directly into the bloodstream",0],["Amylase and lipase are released",1],["Fluid flows along a duct to the small intestine",1],["Protease is released to digest proteins",1]],
 model:"Endocrine: insulin, glucagon, release into the blood. Exocrine: amylase and lipase, flow along a duct, protease.",
 explain:"Endocrine glands release hormones into the blood. Exocrine glands release their products through a duct to a surface or space such as the small intestine.",
 misconception:"The pancreas does both jobs, so it is both an endocrine and an exocrine gland.",
 hintCue:"Does the product go into the blood or along a duct?"
},
{
 id:"var2-f170-vessel-sort",unit:"f170",area:2,section:"2.1.2",type:"sort",level:"core",
 register:"2.1.2-r06",
 stem:"Sort each feature by the type of blood vessel.",
 groups:["Artery","Vein","Capillary"],
 rows:[["Thick, elastic, muscular wall",0],["Carries blood away from the heart at high pressure",0],["Valves stop blood flowing backwards",1],["Wide lumen and thin wall",1],["Wall is only one cell thick",2],["Substances pass quickly between the blood and the tissues",2]],
 model:"Artery: thick elastic wall, high pressure. Vein: valves, wide lumen. Capillary: one cell thick, exchange of substances.",
 explain:"The structure of each vessel fits its job: arteries withstand pressure, veins return blood at low pressure, capillaries allow exchange.",
 misconception:"Arteries do not have valves. Veins need them because blood pressure is low.",
 hintCue:"Link each feature to pressure, backflow or exchange."
},
{
 id:"var2-f170-liver-match",unit:"f170",area:2,section:"2.1.2",type:"match",level:"core",
 register:"2.1.2-r10, r11",
 stem:"Match each part of the liver's blood system to its job.",
 pairs:[["Hepatic artery","Brings oxygenated blood from the heart"],["Hepatic portal vein","Brings blood from the gut carrying absorbed nutrients"],["Sinusoid","A channel where blood flows past liver cells"],["Bile canaliculus","A tiny tube that carries bile away from liver cells"]],
 model:"Hepatic artery → oxygenated blood; hepatic portal vein → nutrient-rich blood from the gut; sinusoid → channel past liver cells; bile canaliculus → carries bile away.",
 explain:"The liver gets two blood supplies. The portal vein brings what has just been absorbed so liver cells can process it before it reaches the rest of the body.",
 misconception:"The hepatic portal vein carries blood from the gut to the liver, not away from the liver.",
 hintCue:"Which vessel comes from the heart and which comes from the gut?"
},

/* ---------- F170 2.1.3 When organs fail ---------- */
{
 id:"var2-f170-lung-disease-match",unit:"f170",area:2,section:"2.1.3",type:"match",level:"core",
 register:"2.1.3-r03, r05",
 stem:"Match each lung condition to the change in the lung tissue.",
 pairs:[["Asthma","Airway lining inflames and the muscle around it contracts"],["Emphysema","The walls of the alveoli break down"],["Lung cancer","Lung cells divide in an uncontrolled way to form a tumour"],["Chronic bronchitis","The airway lining is inflamed and produces too much mucus"]],
 model:"Asthma → inflamed, narrowed airways; emphysema → alveolar walls break down; lung cancer → uncontrolled cell division; chronic bronchitis → inflamed airway lining and too much mucus.",
 explain:"Knowing which tissue changes explains the signs and symptoms of each condition.",
 misconception:"COPD is not a single disease. It includes emphysema and chronic bronchitis.",
 hintCue:"Which condition affects the alveoli and which affect the airway tubes?"
},
{
 id:"var2-f170-emphysema-explain",unit:"f170",area:2,section:"2.1.3",type:"written",level:"apply",
 register:"2.1.3-r01, r03",cras:"Complexity: link tissue change to function and then to symptom.",
 stem:"Explain why a person with emphysema becomes short of breath.",
 markPoints:["The walls of the alveoli break down.","This reduces the surface area for gas exchange.","Less oxygen diffuses into the blood and less carbon dioxide leaves it.","So the person breathes faster or feels breathless to try to get enough oxygen."],
 model:"The walls of the alveoli break down, so there is less surface area for gas exchange. Less oxygen diffuses into the blood, so the person feels short of breath.",
 explain:"A good answer links the damaged tissue to the changed function and then to the symptom.",
 misconception:"The airways are not blocked in emphysema; the exchange surface is damaged.",
 hintCue:"Start with what happens to the alveoli, then think about gas exchange."
},
{
 id:"var2-f170-kidney-failure",unit:"f170",area:2,section:"2.1.3",type:"written",level:"apply",
 register:"2.1.3-r08",cras:"Complexity: predict two linked effects.",
 stem:"The kidneys stop working properly. Describe two effects on the body.",
 markPoints:["Waste products such as urea are not removed from the blood and build up.","Water and ions are not balanced, so the body may hold too much fluid.","Excess fluid or poor control of salts can raise blood pressure."],
 model:"Urea builds up in the blood because it is not removed, and the body holds too much water and ions, which can cause swelling and raise blood pressure.",
 explain:"The kidneys filter waste from the blood and control water and ion levels, so failure affects both.",
 misconception:"Kidney failure does not mean that no urine is ever made; the kidneys are no longer doing their jobs well enough.",
 hintCue:"Think about what the kidneys remove and what they control."
},

/* ---------- F170 2.1.4 Transplants and artificial organs ---------- */
{
 id:"var2-f170-replacement-sort",unit:"f170",area:2,section:"2.1.4",type:"sort",level:"core",
 register:"2.1.4-r01, r02",
 stem:"Sort each example by the type of replacement.",
 groups:["Donor organ (transplant)","Artificial device or machine"],
 rows:[["A kidney given by a living relative",0],["A donated liver",0],["A heart from a donor who has died",0],["A dialysis machine",1],["A mechanical heart pump",1],["A ventilator that helps a person breathe",1]],
 model:"Transplant: living-donor kidney, donated liver, donor heart. Artificial: dialysis machine, mechanical heart pump, ventilator.",
 explain:"Transplants use living tissue from a donor, so the immune system may reject it. Artificial devices do the work of an organ, but they have other limits.",
 misconception:"A person can live with one healthy kidney, so a living relative can donate one.",
 hintCue:"Is it a real organ from another person, or a machine or device?"
},
{
 id:"var2-f170-artificial-heart",unit:"f170",area:2,section:"2.1.4",type:"written",level:"stretch",
 register:"2.1.4-r04",cras:"Strategy: weigh a benefit against a limitation without a structure being given.",
 stem:"Outline one benefit and one limitation of a mechanical heart pump compared with a donor heart.",
 markPoints:["Benefit: it does not depend on a donor becoming available, or there is no immune rejection.","Limitation: there is a risk of blood clots or infection, or it needs a power supply and has a limited lifespan."],
 model:"Benefit: no need to wait for a donor, and no immune rejection. Limitation: a risk of blood clots and infection, and it needs a power supply.",
 explain:"Comparing benefits and limitations means using the same comparison for both: the pump against the donor heart.",
 misconception:"An artificial device does not have an immune system rejection problem in the same way as a donor organ, but it has other risks.",
 hintCue:"Think about waiting for a donor, the immune system, clots and power."
},

/* ---------- F170 3.1.1 Hormones and homeostasis ---------- */
{
 id:"var2-f170-hormone-match-a",unit:"f170",area:3,section:"3.1.1",type:"match",level:"core",
 register:"3.1.1-r02, r03, r07",
 stem:"Match each hormone to its source and effect.",
 pairs:[["Insulin","Made by the pancreas; lowers blood glucose"],["Adrenaline","Made by the adrenal glands; prepares the body for action"],["Thyroxine","Made by the thyroid gland; controls metabolic rate"]],
 model:"Insulin → pancreas, lowers blood glucose; adrenaline → adrenal glands, prepares for action; thyroxine → thyroid, controls metabolic rate.",
 explain:"Each hormone is made by an endocrine gland and travels in the blood to its target cells.",
 misconception:"Adrenal glands sit above the kidneys; they are not part of the kidneys.",
 hintCue:"Which hormone is linked to the fight-or-flight response?"
},
{
 id:"var2-f170-hormone-match-b",unit:"f170",area:3,section:"3.1.1",type:"match",level:"core",
 register:"3.1.1-r05, r06, r08",
 stem:"Match each hormone to its effect.",
 pairs:[["Erythropoietin (EPO)","Made by the kidneys; stimulates red blood cell production"],["ADH","Released by the pituitary gland; makes the kidneys reabsorb more water"],["Calcitonin","Made by the thyroid gland; lowers blood calcium"]],
 model:"EPO → stimulates red blood cell production; ADH → more water reabsorbed in the kidneys; calcitonin → lowers blood calcium.",
 explain:"ADH is made in the hypothalamus and released from the pituitary gland. EPO is made in the kidneys, in response to low oxygen.",
 misconception:"EPO is not made in the bone marrow; it acts on the bone marrow.",
 hintCue:"Which hormone is linked to the kidneys' control of water?"
},
{
 id:"var2-f170-endocrine-neuronal-sort",unit:"f170",area:3,section:"3.1.1",type:"sort",level:"core",
 register:"3.1.1-r01",
 stem:"Sort each statement: is it about hormonal (endocrine) control or nervous (neuronal) control?",
 groups:["Hormonal (endocrine)","Nervous (neuronal)"],
 rows:[["Messages travel in the blood",0],["The effect often lasts longer",0],["The response is usually slower",0],["Messages travel as electrical impulses along neurones",1],["The response is usually very fast",1],["The effect is often short-lived",1]],
 model:"Hormonal: travel in the blood, longer effect, slower. Nervous: electrical impulses, very fast, short-lived.",
 explain:"Both systems help the body respond. Hormones suit longer-lasting changes. Impulses suit quick responses.",
 misconception:"Hormones are not slower because they are weaker; they are slower because they travel in the blood.",
 hintCue:"Which system uses the blood to carry messages?"
},
{
 id:"var2-f170-heat-feedback-order",unit:"f170",area:3,section:"3.1.1",type:"order",level:"apply",
 register:"3.1.1-r11, r12",cras:"Complexity: link each part of a feedback loop in the right order.",
 stem:"Put these steps of negative feedback in order after body temperature rises above the set range.",
 items:["Body temperature rises above the set range","Temperature receptors detect the change","The hypothalamus processes the information","Effectors such as sweat glands respond","Body temperature falls back to the set range"],
 model:"Temperature rises → receptors detect → hypothalamus processes → effectors respond → temperature returns to the set range.",
 explain:"A negative feedback loop reverses a change so the body returns to its set range.",
 misconception:"The hypothalamus does not make sweat; it signals to the effectors that do.",
 hintCue:"A change must be detected before it can be processed."
},
{
 id:"var2-f170-control-part-sort",unit:"f170",area:3,section:"3.1.1",type:"sort",level:"apply",
 register:"3.1.1-r11",cras:"Abstractness: apply receptor, coordination and effector to unfamiliar examples.",
 stem:"Sort each part of a control system into its role.",
 groups:["Receptor","Coordination centre","Effector"],
 rows:[["Temperature sensors in the skin",0],["Cells that detect how concentrated the blood is",0],["The hypothalamus processing information",1],["Sweat glands",2],["Muscles that shiver",2],["Kidney tubules reabsorbing water",2]],
 model:"Receptors: temperature sensors, cells detecting blood concentration. Coordination centre: hypothalamus. Effectors: sweat glands, shivering muscles, kidney tubules.",
 explain:"Receptors detect a change, a coordination centre decides what to do, and effectors carry out the response.",
 misconception:"An effector is the part that responds, not the part that detects.",
 hintCue:"Which parts detect, which decide, and which do something?"
},
{
 id:"var2-f170-adh-best",unit:"f170",area:3,section:"3.1.1",type:"best",level:"apply",
 register:"3.1.1-r08, r13",cras:"Abstractness: apply ADH to an everyday situation.",
 stem:"After a long run without drinking, what happens to the amount of ADH released, and why?",
 options:["More ADH is released","Less ADH is released","ADH release falls to almost nothing","ADH release stays the same"],
 correct:0,
 reasons:["The blood is more concentrated, so the kidneys reabsorb more water","The body has gained extra water and needs to lose it in the urine","ADH acts on the sweat glands to make them produce more sweat","ADH is released only when the blood glucose level becomes too high"],
 reasonCorrect:0,
 model:"More ADH is released, because the blood is more concentrated and the kidneys need to reabsorb more water.",
 explain:"Sweating and not drinking make the blood more concentrated. More ADH makes the kidneys reabsorb more water, so less urine is made and it is more concentrated.",
 misconception:"ADH does not act on sweat glands. It acts on the kidneys.",
 hintCue:"Is the blood more or less concentrated after sweating without drinking?"
},

/* ---------- F170 3.1.2 Monitoring homeostasis ---------- */
{
 id:"var2-f170-temperature-extreme-sort",unit:"f170",area:3,section:"3.1.2",type:"sort",level:"core",
 register:"3.1.2-r01",
 stem:"Sort each statement: hypothermia or hyperthermia?",
 groups:["Hypothermia","Hyperthermia"],
 rows:[["Core temperature falls well below the normal range",0],["Shivering, slow movements and confusion",0],["Can follow a long time in cold water",0],["Core temperature rises well above the normal range",1],["Heat exhaustion and heat stroke are examples",1],["Can follow hard exercise in hot, humid weather",1]],
 model:"Hypothermia: core temperature falls, shivering and confusion, cold water. Hyperthermia: core temperature rises, heat exhaustion and heat stroke, exercise in hot weather.",
 explain:"Hypo- means below and hyper- means above. In both, the body's temperature control can no longer keep core temperature in range.",
 misconception:"Hypothermia is not just feeling cold. It means the core temperature is dangerously low.",
 hintCue:"Hypo means below normal and hyper means above normal."
},
{
 id:"var2-f170-diabetes-sort",unit:"f170",area:3,section:"3.1.2",type:"sort",level:"core",
 register:"3.1.2-r03, r05",
 stem:"Sort each statement: type 1 diabetes or type 2 diabetes?",
 groups:["Type 1 diabetes","Type 2 diabetes"],
 rows:[["The immune system destroys beta cells",0],["Insulin injections are always needed",0],["Often starts in childhood or young adulthood",0],["Body cells respond less well to insulin",1],["Risk increases with obesity and inactivity",1],["May first be managed with diet and exercise",1]],
 model:"Type 1: beta cells destroyed, insulin always needed, often starts young. Type 2: cells respond less to insulin, obesity and inactivity raise the risk, diet and exercise may help first.",
 explain:"In type 1 the body cannot make insulin. In type 2 the body makes insulin but cells respond less well.",
 misconception:"Type 2 can still need insulin later, but it is not always needed from the start.",
 hintCue:"Which type involves the immune system destroying the cells that make insulin?"
},
{
 id:"var2-f170-glucose-extreme-sort",unit:"f170",area:3,section:"3.1.2",type:"sort",level:"core",
 register:"3.1.2-r04",
 stem:"Sort each statement: low blood glucose or high blood glucose?",
 groups:["Low blood glucose","High blood glucose"],
 rows:[["Shaky, sweaty and confused",0],["Treated with a sugary drink or glucose",0],["Can follow too much insulin or a missed meal",0],["Very thirsty and passing a lot of urine",1],["Can follow a missed insulin dose or a very sugary meal",1],["Over a long time, can damage blood vessels",1]],
 model:"Low: shaky and confused, sugary drink, too much insulin or missed meal. High: thirst and lots of urine, missed insulin or sugary meal, long-term vessel damage.",
 explain:"Low blood glucose needs fast treatment with sugar. Long-term high blood glucose raises the risk of complications.",
 misconception:"Taking insulin lowers blood glucose, so too much insulin can make it too low.",
 hintCue:"Which statements make sense after too much insulin, and which after too little?"
},
{
 id:"var2-f170-type1-written",unit:"f170",area:3,section:"3.1.2",type:"written",level:"apply",
 register:"3.1.2-r03",cras:"Complexity: predict an outcome by linking cause, effect and consequence.",
 stem:"A person's beta cells stop making insulin. Describe what happens to their blood glucose after a meal and explain why.",
 markPoints:["Blood glucose rises higher than normal and stays high.","Without insulin, cells (such as liver and muscle) do not take up glucose from the blood.","Glucose is not converted to glycogen for storage."],
 model:"Blood glucose rises and stays high because, without insulin, liver and muscle cells do not take up glucose and it is not stored as glycogen.",
 explain:"Insulin signals cells to take up glucose and store it. Without it, glucose stays in the blood.",
 misconception:"The glucose has not disappeared; it just remains in the blood instead of entering cells.",
 hintCue:"What does insulin tell the body's cells to do with glucose?"
},
{
 id:"var2-f170-thyroxine-written",unit:"f170",area:3,section:"3.1.1",type:"written",level:"apply",
 register:"3.1.1-r03",cras:"Abstractness: predict effects of a hormone being too low.",
 stem:"A person's thyroid gland makes too little thyroxine. Predict two effects on their body.",
 markPoints:["Metabolic rate is lower than normal.","They may feel tired or cold, or gain weight."],
 model:"Their metabolic rate is lower, so they may feel tired and cold and may gain weight.",
 explain:"Thyroxine controls metabolic rate. With less of it, the body releases less energy from food, which affects temperature, energy levels and weight.",
 misconception:"Low thyroxine slows metabolism; it does not speed it up.",
 hintCue:"What does thyroxine control in the body?"
},

/* ---------- F170 3.3 Reproduction ---------- */
{
 id:"var2-f170-female-structure-match",unit:"f170",area:3,section:"3.3.1",type:"match",level:"core",
 register:"3.3.1-r01",
 stem:"Match each part of the female reproductive system to its role.",
 pairs:[["Ovary","Makes eggs and hormones"],["Oviduct","Carries the egg and is where fertilisation usually happens"],["Uterus","Where an embryo implants and develops"],["Cervix","A ring of muscle at the base of the uterus"]],
 model:"Ovary → makes eggs and hormones; oviduct → carries the egg, fertilisation; uterus → embryo implants and develops; cervix → ring of muscle at the base of the uterus.",
 explain:"Each part has a clear job in releasing an egg, fertilisation and pregnancy.",
 misconception:"Fertilisation usually happens in the oviduct, not in the uterus.",
 hintCue:"Where is the egg made, and where does an embryo grow?"
},
{
 id:"var2-f170-egg-order",unit:"f170",area:3,section:"3.3.1",type:"order",level:"core",
 register:"3.3.1-r01",
 stem:"Put these stages in order, from the release of an egg to implantation.",
 items:["An egg is released from the ovary","The egg is swept into the oviduct","Fertilisation can happen in the oviduct","The embryo moves to the uterus","The embryo implants in the lining of the uterus"],
 model:"Egg released → swept into oviduct → fertilisation → embryo moves to uterus → implants in the uterus lining.",
 explain:"The egg is fertilised before it reaches the uterus. The embryo then implants in the uterus lining.",
 misconception:"Implantation happens after fertilisation, not before.",
 hintCue:"Fertilisation needs a sperm to meet an egg in the oviduct."
},
{
 id:"var2-f170-sperm-order",unit:"f170",area:3,section:"3.3.1",type:"order",level:"core",
 register:"3.3.1-r02",
 stem:"Put these stages in order to show the path of sperm out of the body.",
 items:["Sperm are made in the testes","Sperm mature and are stored in the epididymis","Sperm travel along the sperm duct","Sperm mix with fluid from glands to form semen","Semen leaves through the urethra"],
 model:"Testes → epididymis → sperm duct → mixing with gland fluid → urethra.",
 explain:"Sperm are made in the testes, mature and are stored, then travel and mix with fluid before leaving through the urethra.",
 misconception:"The testes make sperm; the glands add fluid but do not make sperm.",
 hintCue:"Sperm are made first, and leave the body last."
},
{
 id:"var2-f170-cycle-hormone-match",unit:"f170",area:3,section:"3.3.2",type:"match",level:"core",
 register:"3.3.2-r01, r02",
 stem:"Match each hormone to its role in the menstrual cycle.",
 pairs:[["FSH","Stimulates a follicle in the ovary to develop"],["LH","A surge triggers ovulation"],["Oestrogen","Causes the uterus lining to repair and thicken"],["Progesterone","Maintains the thickened uterus lining"]],
 model:"FSH → follicle develops; LH → triggers ovulation; oestrogen → uterus lining repairs and thickens; progesterone → maintains the lining.",
 explain:"The hormones act in a sequence. FSH and LH act on the ovary, and oestrogen and progesterone prepare the uterus.",
 misconception:"FSH and LH are not made in the ovary; they are made in the pituitary gland.",
 hintCue:"FSH helps a follicle grow; LH is the one with the surge before ovulation."
},
{
 id:"var2-f170-periodic-continuous",unit:"f170",area:3,section:"3.3.2",type:"written",level:"stretch",
 register:"3.3.2-r04",cras:"Complexity and Abstractness: link hormone patterns to different outcomes in males and females.",
 stem:"A woman usually releases one egg about once a month, but a man makes sperm all the time. Explain this difference.",
 markPoints:["In females, hormone levels rise and fall in a regular cycle.","A surge of LH causes ovulation, so an egg is released only at one point in the cycle.","In males, hormone levels such as testosterone stay fairly steady.","So sperm production is continuous."],
 model:"In females, hormone levels rise and fall in a cycle, and an LH surge triggers ovulation at one point. In males, hormone levels stay fairly steady, so sperm are made continuously.",
 explain:"The difference comes from the pattern of hormone levels, not from the type of hormone alone.",
 misconception:"Males also make hormones such as testosterone, but without the monthly rise and fall seen in females.",
 hintCue:"Compare how hormone levels change over time in each sex."
},

/* ---------- F171 3.1 The immune system ---------- */
{
 id:"var2-f171-barrier-sort",unit:"f171",area:3,section:"3.1",type:"sort",level:"core",
 register:"3.1-r01",
 stem:"Sort each part of the body's first line of defence.",
 groups:["Physical barrier","Chemical barrier"],
 rows:[["Skin covering the body",0],["Mucus that traps microbes in the airway",0],["Cilia that sweep mucus out of the airway",0],["Acid in the stomach",1],["Lysozyme, an enzyme in tears and saliva",1],["Chemicals in sweat that slow microbes",1]],
 model:"Physical: skin, mucus, cilia. Chemical: stomach acid, lysozyme, chemicals in sweat.",
 explain:"The first line of defence stops pathogens getting in. Some barriers block them physically and others harm them chemically.",
 misconception:"Mucus does not kill microbes by itself; it traps them so they can be removed.",
 hintCue:"Does the barrier block or trap, or does it use a chemical to harm microbes?"
},
{
 id:"var2-f171-immune-cell-match",unit:"f171",area:3,section:"3.1",type:"match",level:"core",
 register:"3.1-r02, r03, r04",
 stem:"Match each cell to its role in the immune response.",
 pairs:[["Neutrophil","Engulfs and destroys pathogens"],["Macrophage","Engulfs pathogens and displays their antigens"],["Mast cell","Releases histamine, causing inflammation"],["Plasma cell","Secretes antibodies"]],
 model:"Neutrophil → engulfs and destroys pathogens; macrophage → engulfs and displays antigens; mast cell → releases histamine; plasma cell → secretes antibodies.",
 explain:"Different cells carry out different jobs. Phagocytes engulf pathogens, and plasma cells make antibodies.",
 misconception:"Plasma cells are not part of blood plasma. They are B cells that make antibodies.",
 hintCue:"Which cell makes antibodies, and which releases histamine?"
},
{
 id:"var2-f171-t-cell-match",unit:"f171",area:3,section:"3.1",type:"match",level:"core",
 register:"3.1-r05, r08",
 stem:"Match each cell to its role.",
 pairs:[["Helper T cell","Releases signals that activate other immune cells"],["Cytotoxic T cell","Destroys body cells that are infected"],["Memory cell","Stays in the body and responds quickly if the same pathogen returns"]],
 model:"Helper T cell → activates other immune cells; cytotoxic T cell → destroys infected cells; memory cell → responds quickly to the same pathogen.",
 explain:"T cells have different jobs. Memory cells explain why a second infection is dealt with faster.",
 misconception:"Helper T cells do not destroy pathogens themselves; they signal to other cells.",
 hintCue:"Which cell is about long-term memory of a pathogen?"
},
{
 id:"var2-f171-response-order",unit:"f171",area:3,section:"3.1",type:"order",level:"apply",
 register:"3.1-r02, r04, r05, r07",cras:"Complexity: link several cell types in one response.",
 stem:"Put these stages of an immune response in order.",
 items:["A macrophage engulfs a pathogen and displays its antigens","A helper T cell recognises the antigens and activates a B cell","The B cell divides to form plasma cells and memory cells","Plasma cells secrete antibodies","Antibodies bind to the pathogen's antigens"],
 model:"Macrophage engulfs → helper T cell activates a B cell → B cell forms plasma cells and memory cells → plasma cells secrete antibodies → antibodies bind to antigens.",
 explain:"Each step passes information to the next. The antibodies are made only after the B cell is activated.",
 misconception:"Antibodies are made by plasma cells, not by macrophages.",
 hintCue:"The pathogen must be engulfed and displayed before B cells can be activated."
},
{
 id:"var2-f171-primary-secondary-sort",unit:"f171",area:3,section:"3.1",type:"sort",level:"apply",
 register:"3.1-r08",cras:"Abstractness: apply memory cells to compare two exposures.",
 stem:"Sort each statement: first infection or later infection with the same pathogen?",
 groups:["First infection (primary response)","Later infection (secondary response)"],
 rows:[["Few B cells recognise the pathogen, so the response starts slowly",0],["Antibody level rises slowly and reaches a lower peak",0],["Symptoms are more likely to develop",0],["Memory cells are already present",1],["Antibody level rises quickly to a higher peak",1],["The pathogen is often destroyed before symptoms appear",1]],
 model:"First: slow start, lower antibody peak, symptoms more likely. Later: memory cells present, quick higher peak, often no symptoms.",
 explain:"Memory cells allow a faster and stronger response the second time. This is why vaccination works.",
 misconception:"Memory cells do not stop the pathogen entering; they make the response faster.",
 hintCue:"Which exposure has memory cells already waiting?"
},
{
 id:"var2-f171-second-infection",unit:"f171",area:3,section:"3.1",type:"written",level:"stretch",
 register:"3.1-r08",cras:"Complexity and Strategy: build an explanation without a structure being supplied.",
 stem:"Explain why a second infection with the same pathogen is often milder than the first.",
 markPoints:["Memory cells from the first infection remain in the body.","They recognise the antigens and respond more quickly.","More plasma cells form quickly, so more antibodies are made sooner.","The pathogen is destroyed before it causes symptoms."],
 model:"Memory cells from the first infection recognise the antigens and respond quickly. More plasma cells form sooner, so more antibodies are made faster and the pathogen is destroyed before it causes symptoms.",
 explain:"The key idea is speed: a faster response keeps pathogen numbers low.",
 misconception:"The antibodies from the first infection do not last for life. Memory cells allow new ones to be made quickly.",
 hintCue:"Which cells are present the second time that were not there the first time?"
},

/* ---------- F171 4.1 Examination and initial investigation ---------- */
{
 id:"var2-f171-exam-method-match",unit:"f171",area:4,section:"4.1",type:"match",level:"core",
 register:"4.1-r02",
 stem:"Match each physical examination method to an example.",
 pairs:[["Inspection","Looking at the skin colour and the shape of the chest"],["Palpation","Feeling for a swollen lymph node"],["Percussion","Tapping the chest and listening to the sound"],["Auscultation","Listening to the heart with a stethoscope"]],
 model:"Inspection → looking; palpation → feeling; percussion → tapping and listening; auscultation → listening with a stethoscope.",
 explain:"The four methods use sight, touch and hearing to collect signs without any equipment beyond simple tools.",
 misconception:"Percussion means tapping, not listening with a stethoscope.",
 hintCue:"Which method uses touch, and which uses a stethoscope?"
},
{
 id:"var2-f171-professional-match",unit:"f171",area:4,section:"4.1",type:"match",level:"core",
 register:"4.1-r12",
 stem:"Match each healthcare professional to their role.",
 pairs:[["Radiographer","Takes X-ray and scan images"],["Phlebotomist","Takes blood samples"],["Dietitian","Gives advice on food and nutrition for health"],["Physiotherapist","Helps a person recover movement and strength"]],
 model:"Radiographer → images; phlebotomist → blood samples; dietitian → nutrition advice; physiotherapist → recovery of movement.",
 explain:"Different professionals work together in healthcare, each using different skills.",
 misconception:"A radiographer takes the images; a radiologist is the doctor who interprets them.",
 hintCue:"Which professional works with equipment that creates images?"
},
{
 id:"var2-f171-initial-sample-sort",unit:"f171",area:4,section:"4.1",type:"sort",level:"core",
 register:"4.1-r04, r07, r08, r10",
 stem:"Sort each investigation: a quick measurement in the clinic, or a sample or scan that needs further analysis?",
 groups:["Quick measurement in the clinic","Sample or scan that needs further analysis"],
 rows:[["Blood pressure reading",0],["Oxygen saturation with a finger probe",0],["Peak expiratory flow reading",0],["Biopsy examined under a microscope",1],["Mammogram",1],["Blood sample tested in a laboratory",1]],
 model:"Quick: blood pressure, oxygen saturation, peak flow. Further analysis: biopsy, mammogram, laboratory blood test.",
 explain:"Quick measurements give an immediate result. Samples and scans give more detailed information but take longer to analyse.",
 misconception:"A quick measurement can suggest a problem, but it does not always identify the cause.",
 hintCue:"Does the result come straight away at the bedside, or does it need a laboratory or a specialist to look at it?"
},
{
 id:"var2-f171-bmi-number",unit:"f171",area:4,section:"4.1",type:"number",level:"apply",
 register:"4.1-r05",cras:"Strategy: choose the method from the unit and remember to square the height.",
 stem:"A patient has a mass of 72 kg and a height of 1.50 m. Calculate the body mass index (BMI).",
 correct:32,tolerance:0,answerUnit:"kg/m²",
 numberFeedback:[[48,"You divided by the height without squaring it. BMI = mass ÷ height²."],[108,"You multiplied mass by height. BMI = mass ÷ height²."]],
 model:"32 kg/m²",
 explain:"BMI = mass ÷ height². Height² = 1.50 × 1.50 = 2.25. BMI = ⟦72|2.25⟧ = 32 kg/m².",
 misconception:"Height must be squared before dividing.",
 hintCue:"BMI = mass ÷ height². Work out height² first."
},
{
 id:"var2-f171-bmi-limit",unit:"f171",area:4,section:"4.1",type:"written",level:"stretch",
 register:"4.1-r05",cras:"Abstractness: apply a limitation of a measurement to an unfamiliar person.",
 stem:"A rugby player has a BMI in the overweight range but a low amount of body fat. Explain why BMI may be misleading for this person.",
 markPoints:["BMI uses only mass and height.","It does not tell us whether the mass is muscle or fat.","Muscle is dense and heavy, so a muscular person can have a high BMI without having too much body fat."],
 model:"BMI uses only mass and height and cannot show whether the mass is fat or muscle. Muscle is heavy, so a muscular player can have a high BMI without too much body fat.",
 explain:"BMI is a quick screening measure. Other measures, such as body composition, give extra information.",
 misconception:"A high BMI does not always mean too much body fat.",
 hintCue:"What two measurements does BMI use, and what does it ignore?"
}

];
var seen={};bank.questions.forEach(function(q){seen[q.id]=true;});
additions.forEach(function(q){
 if(seen[q.id])return;
 if(q.samAligned===undefined)q.samAligned=false;
 bank.questions.push(q);
});
})();
