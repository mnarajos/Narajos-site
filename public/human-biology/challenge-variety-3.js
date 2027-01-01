/* Varied-format questions, batch V3 (10 December 2026).
   Original questions mapped to OCR Human Biology specification v8 (October 2026).
   Target: F170 1.2, 2.2, 3.2 and F171 2.1, 2.2, 2.3, 3.2 and 4.2, concentrating on
   curriculum register rows marked "Unresolved" or "Review".
   Each item records the register row it samples ("register") and, for apply and
   stretch items, the CRAS dimension(s) raised compared with core practice ("cras").
   CRAS is used qualitatively to order demand, not as a measured difficulty.
   Load after challenge-variety-2.js and before challenge.js. */
(function(){
"use strict";
var bank=window.KeystoneHumanChallenges;
if(!bank||!Array.isArray(bank.questions))return;
var additions=[

/* F171 fungal disease: what a clinical record can establish. */
{
 id:"f171-vaginal-findings",unit:"f171",area:1,section:"1.3.2",catchup:"1.3.1.fungi",type:"written",level:"apply",
 register:"1.3.2-r06",tariff:3,listGroup:"sentences",listTitle:"Interpreting a clinic record",tariffNote:"Credit each classification with its reason and a justified limit.",
 stem:"A patient describes vaginal itching. A clinician sees a thick white discharge and records possible candidiasis. Explain which finding is a symptom, which is a sign and why the diagnosis is still uncertain.",
 markPoints:["Itching is a symptom because the patient experiences and reports it.","The discharge is a sign here because the clinician observes it.","These findings are consistent with candidiasis but can have other causes."],
 markNotes:[{accept:["The itching is felt by the patient."],notEnough:["Itching is severe. Severity does not make it a symptom."]},{accept:["The clinician can see the discharge during examination."],notEnough:["It is a sign because it is white. Say how it was recorded."]},{accept:["Other conditions could produce similar findings."],notEnough:["Two findings confirm thrush. Both could have another explanation."]}],
 model:"The patient feels the itching, so it is a symptom. The clinician observes the discharge, so it is a sign. Both fit candidiasis, but neither is specific to it.",
 explain:"Read who reported or observed each finding. The same discharge could instead appear in the history as a patient-reported symptom.",
 misconception:"A characteristic finding alone confirms its cause.",hintCue:"Who supplied each piece of evidence?"
},
{
 id:"f171-chest-record",unit:"f171",area:1,section:"1.3.2",catchup:"1.3.1.fungi",type:"written",level:"apply",
 register:"1.3.2-r07",tariff:3,listGroup:"sentences",listTitle:"Judging a conclusion about chest symptoms",tariffNote:"Credit the interpretation of each finding and the reason the conclusion is too strong.",
 stem:"A patient reports chest pain. A nurse measures a temperature of 38.4 °C. A student says these findings establish histoplasmosis. Explain what each finding shows and whether the conclusion follows.",
 markPoints:["Chest pain is a symptom reported by the patient.","The measured raised temperature is an observable sign.","Both can occur in histoplasmosis and in other illnesses, so they cannot establish the cause."],
 markNotes:[{accept:["The patient can describe the pain they feel."],notEnough:["Chest pain is always visible to the nurse. Visible distress does not measure the pain."]},{accept:["The thermometer provides objective evidence of fever."],notEnough:["The patient feels hot. The case gives an actual measurement."]},{accept:["Another chest infection could also cause pain and fever."],notEnough:["The student must be wrong about the illness. The evidence leaves the cause open."]}],
 model:"Chest pain is a symptom the patient experiences. The measured fever is a sign. Both are compatible with histoplasmosis, but other illnesses can also cause chest pain and fever, so the student's conclusion is too certain.",
 explain:"An objective measurement can confirm a fever without establishing which illness caused it.",
 misconception:"Measuring one finding objectively makes the diagnosis certain.",hintCue:"What does the thermometer actually establish?"
},
/* ---------- F170 1.2 Tissues ---------- */
{
 id:"var3-f170-levels-sort",unit:"f170",area:1,section:"1.2.1",type:"sort",level:"core",
 register:"1.2.1-r01",
 stem:"Sort each example by its level of organisation.",
 groups:["Cell","Tissue","Organ","Organ system"],
 rows:[["A red blood cell",0],["A neurone",0],["Squamous epithelium",1],["Cardiac muscle",1],["The kidney",2],["The stomach",2],["The respiratory system",3],["The digestive system",3]],
 model:"Cell: red blood cell, neurone. Tissue: squamous epithelium, cardiac muscle. Organ: kidney, stomach. Organ system: respiratory system, digestive system.",
 explain:"Cells of the same type form a tissue. Different tissues form an organ. Organs working together form an organ system.",
 misconception:"Blood is a tissue, not a cell, because it contains several cell types in plasma.",
 hintCue:"A tissue is a group of similar cells. An organ contains more than one tissue."
},
{
 id:"var3-f170-levels-order",unit:"f170",area:1,section:"1.2.1",type:"order",level:"core",
 register:"1.2.1-r01",
 stem:"Put these levels of organisation in order, from smallest to largest.",
 items:["Cell","Tissue","Organ","Organ system","Organism"],
 model:"Cell → tissue → organ → organ system → organism.",
 explain:"Each level is made from the one before it. An organism needs all its organ systems working together.",
 misconception:"An organ is larger than a tissue because it is made of several tissues.",
 hintCue:"Start with the smallest unit that can carry out life processes."
},
{
 id:"var3-f170-epithelium-match",unit:"f170",area:1,section:"1.2.2",type:"match",level:"core",
 register:"1.2.2-r01, r02, r03, r04",
 stem:"Match each tissue feature to its job.",
 pairs:[["Squamous epithelium","Thin, flat cells that let substances diffuse across quickly"],["Ciliated epithelium","Hair-like cilia that move mucus along"],["Cuboidal epithelium","Cube-shaped cells that help transport substances"],["Basement membrane","A thin layer that holds epithelial cells in place"]],
 model:"Squamous → thin and flat for diffusion; ciliated → cilia move mucus; cuboidal → transport substances; basement membrane → holds epithelial cells in place.",
 explain:"The shape and surface of each cell type fits what the tissue does.",
 misconception:"Cilia move mucus; they do not make it.",
 hintCue:"Which tissue is thin enough for quick diffusion?"
},
{
 id:"var3-f170-muscle-sort",unit:"f170",area:1,section:"1.2.2",type:"sort",level:"core",
 register:"1.2.2-r05, r06, r07",
 stem:"Sort each feature by the type of muscle.",
 groups:["Skeletal muscle","Smooth muscle","Cardiac muscle"],
 rows:[["Attached to bones by tendons",0],["Under conscious control",0],["Found in the walls of the gut and blood vessels",1],["Has no stripes (striations)",1],["Found only in the wall of the heart",2],["Contracts rhythmically without conscious control",2]],
 model:"Skeletal: attached to bones, conscious control. Smooth: gut and vessel walls, no stripes. Cardiac: heart wall only, contracts rhythmically without conscious control.",
 explain:"Each type of muscle fits a different job: moving the skeleton, moving materials through tubes and pumping blood.",
 misconception:"Smooth muscle is not under conscious control; skeletal muscle is.",
 hintCue:"Which muscle is found only in the heart?"
},
{
 id:"var3-f170-connective-match",unit:"f170",area:1,section:"1.2.2",type:"match",level:"core",
 register:"1.2.2-r08, r09, r11",
 stem:"Match each connective tissue to its job.",
 pairs:[["Bone","Hard tissue that supports the body and protects organs"],["Cartilage","Flexible tissue that cushions joints"],["Tendon","Tough tissue that joins muscle to bone"],["Blood","Liquid tissue that transports substances"]],
 model:"Bone → supports and protects; cartilage → cushions joints; tendon → joins muscle to bone; blood → transports substances.",
 explain:"Connective tissues support, join or transport. Blood is counted as a tissue because it contains different cells in a liquid.",
 misconception:"A tendon joins muscle to bone. A ligament joins bone to bone.",
 hintCue:"Which one is a liquid?"
},
{
 id:"var3-f170-tissue-feature-sort",unit:"f170",area:1,section:"1.2.2",type:"sort",level:"apply",
 register:"1.2.2-r12",cras:"Resources: identify a tissue from its features alone.",
 stem:"Sort each feature by the tissue it describes.",
 groups:["Squamous epithelium","Skeletal muscle","Nervous tissue"],
 rows:[["A single layer of very thin, flat cells",0],["Lines the alveoli of the lungs",0],["Long fibres with stripes that contract to move bones",1],["Cells need a lot of mitochondria for energy",1],["Cells with long extensions that carry electrical impulses",2],["Found in the brain, spinal cord and nerves",2]],
 model:"Squamous epithelium: thin flat cells, lining the alveoli. Skeletal muscle: striped contracting fibres, many mitochondria. Nervous tissue: long cell extensions, found in the brain, spinal cord and nerves.",
 explain:"Features such as shape, thickness and location help to identify a tissue in a diagram or image.",
 misconception:"Nervous tissue is made of cells with long extensions, not of fibres that contract.",
 hintCue:"Which feature links to moving bones and which to carrying impulses?"
},
{
 id:"var3-f170-neurone-structure",unit:"f170",area:1,section:"1.2.2",type:"written",level:"apply",
 register:"1.2.2-r10",cras:"Complexity: link structure to function in three parts.",
 stem:"Explain how the structure of a neurone suits its job of carrying impulses.",
 markPoints:["A long axon carries impulses over long distances.","Branched ends or dendrites receive signals from other cells.","A fatty myelin sheath insulates the axon so impulses travel faster."],
 model:"A neurone has a long axon to carry impulses over long distances, branched ends to receive signals from other cells, and a myelin sheath that insulates the axon so impulses travel faster.",
 explain:"A good answer names a feature, then says how it helps the job.",
 misconception:"Myelin does not carry the impulse; it insulates the axon.",
 hintCue:"Name each feature, then say how it helps."
},
{
 id:"var3-f170-ciliated-best",unit:"f170",area:1,section:"1.2.2",type:"best",level:"apply",
 register:"1.2.2-r03, r12",cras:"Abstractness: apply tissue features to a description of a section.",
 stem:"A tissue section from the trachea shows cells with tiny hair-like projections and cells that make mucus. Which tissue is it, and why?",
 options:["Ciliated epithelium","Squamous epithelium","Cuboidal epithelium","Smooth muscle"],
 correct:0,
 reasons:["The projections are cilia, which move mucus out of the airway","The cells are very flat, which allows fast diffusion of gases","The cells are cube-shaped, which suits transport of substances","The cells contract, which makes the airway wider or narrower"],
 reasonCorrect:0,
 model:"Ciliated epithelium, because the projections are cilia, which move mucus out of the airway.",
 explain:"Cilia and mucus together trap and remove microbes and dust from the airway.",
 misconception:"Cilia move; they are not the same as villi, which absorb.",
 hintCue:"What are tiny hair-like projections on a cell called?"
},
{
 id:"var3-f170-tissue-culture-evaluate",unit:"f170",area:1,section:"1.2.3",type:"written",level:"stretch",
 register:"1.2.3-r01, r04",cras:"Strategy: weigh a benefit against a limit without a structure being given.",
 stem:"Outline one benefit and one limitation of testing a new drug on cultured human cells instead of on a whole animal.",
 markPoints:["Benefit: it is faster or cheaper, uses human cells, or uses fewer animals.","Limitation: cultured cells lack a blood supply and other organs, so they cannot show effects on the whole body."],
 model:"Benefit: it is quicker and uses human cells without using animals. Limitation: cultured cells have no blood supply or other organs, so they cannot show effects on the whole body.",
 explain:"Models are simpler than the real body, which makes them easier to use and less able to predict whole-body effects.",
 misconception:"A good result in cultured cells does not prove a drug is safe in people.",
 hintCue:"What does a dish of cells have that a whole body has, and what does it lack?"
},
{
 id:"var3-f170-model-sort",unit:"f170",area:1,section:"1.2.3",type:"sort",level:"apply",
 register:"1.2.3-r03, r04, r05",cras:"Complexity: compare two models on several features.",
 stem:"Sort each statement: is it about an organoid or about an animal model?",
 groups:["Organoid","Animal model"],
 rows:[["Can be grown from stem cells taken from a patient",0],["Lacks other organs and a blood supply",0],["Can be used to test how a drug affects human cells",0],["Shows how a whole body responds, including the immune system",1],["Allows effects on several organs to be studied together",1],["Raises welfare concerns about the animals used",1]],
 model:"Organoid: grown from a patient's stem cells, lacks other organs, tests drugs on human cells. Animal model: shows whole-body response, several organs together, welfare concerns.",
 explain:"An organoid is simple and human, and an animal model is complex but not human, so each has limits.",
 misconception:"Neither model gives certain results for humans.",
 hintCue:"Which model is a whole living body?"
},

/* ---------- F170 2.2 Systems ---------- */
{
 id:"var3-f170-blood-lymph-sort",unit:"f170",area:2,section:"2.2.2",type:"sort",level:"apply",
 register:"2.2.2-r03",cras:"Complexity: three groups, with an overlap, between two similar systems.",
 stem:"Sort each feature: blood system, lymphatic system, or both?",
 groups:["Blood system","Lymphatic system","Both"],
 rows:[["Has a pump, the heart",0],["Carries oxygen on red blood cells",0],["Has lymph nodes",1],["Returns excess tissue fluid to the blood",1],["Carries immune cells",2],["Has vessels with valves",2]],
 model:"Blood only: the heart, oxygen on red blood cells. Lymphatic only: lymph nodes, returning excess tissue fluid. Both: carry immune cells, vessels with valves.",
 explain:"The lymphatic system returns fluid and supports immunity. It works with the blood system but is a separate system.",
 misconception:"Lymph does not carry oxygen on red blood cells.",
 hintCue:"Which feature belongs to only one system?"
},
{
 id:"var3-f170-skin-blood-flow",unit:"f170",area:2,section:"2.2.2",catchup:"3.1.2.temperature",type:"written",level:"apply",
 register:"2.2.2-r02",cras:"Apply the link between circulation and heat transfer in a recovery period.",
 stem:"Sam rests in a cool room after exercise. For a time, his skin gets warmer while his core temperature falls. Explain how a change in blood flow could account for both observations.",
 markPoints:["Arterioles supplying the skin widen.","More warm blood flows to the skin, warming it.","Heat transfers from the skin to the cooler surroundings."],
 model:"The arterioles supplying Sam’s skin widen. More warm blood reaches his skin from the core, so the skin warms. Heat passes from his skin to the cooler air, helping his core temperature fall.",
 explain:"Follow the heat from the core to the skin in the blood, then from the skin to the surroundings.",
 misconception:"The vessels stay in place. Widening the arterioles increases blood flow through the skin.",
 hintCue:"How could more heat from Sam’s core reach the skin?"
},
{
 id:"var3-f170-gut-order",unit:"f170",area:2,section:"2.2.2",type:"order",level:"core",
 register:"2.2.2-r06",
 stem:"Put these stages of digestion in order.",
 items:["Food is chewed and mixed with saliva in the mouth","Swallowed food passes down the oesophagus","The stomach mixes food with acid and enzymes","Digested food is absorbed in the small intestine","Water is absorbed and faeces form in the large intestine"],
 model:"Mouth → oesophagus → stomach → small intestine absorbs → large intestine absorbs water and forms faeces.",
 explain:"Each organ does a different job, so food is changed step by step as it moves through the gut.",
 misconception:"Most absorption of digested food happens in the small intestine, not the stomach.",
 hintCue:"Follow the food from the mouth to the end of the gut."
},
{
 id:"var3-f170-waste-match",unit:"f170",area:2,section:"2.2.2",type:"match",level:"core",
 register:"2.2.2-r07, r08",
 stem:"Match each waste product to the way it leaves the body.",
 pairs:[["Carbon dioxide","Breathed out from the lungs"],["Urea","Removed by the kidneys in urine"],["Excess water and salts","Lost in sweat and urine"]],
 model:"Carbon dioxide → breathed out; urea → urine; excess water and salts → sweat and urine.",
 explain:"Several organs are involved in excretion. The lungs remove carbon dioxide, and the kidneys remove urea.",
 misconception:"The lungs are an excretory organ because they remove carbon dioxide.",
 hintCue:"Which waste product is a gas?"
},
{
 id:"var3-f170-bp-term-match",unit:"f170",area:2,section:"2.2.3",type:"match",level:"core",
 register:"2.2.3-r01",
 stem:"Match each blood-pressure term to its meaning.",
 pairs:[["Systolic pressure","The highest pressure, when the ventricles contract"],["Diastolic pressure","The lowest pressure, when the heart relaxes between beats"],["mmHg","The unit used for blood pressure"],["Sphygmomanometer","The device used to measure blood pressure"]],
 model:"Systolic → highest pressure; diastolic → lowest pressure; mmHg → unit; sphygmomanometer → measuring device.",
 explain:"A reading such as 120/80 shows the systolic pressure first and the diastolic pressure second.",
 misconception:"The systolic pressure is the higher number, and it is written first.",
 hintCue:"Systolic comes from the Greek for contraction."
},
{
 id:"var3-f170-pulse-number",unit:"f170",area:2,section:"2.2.3",type:"number",level:"core",
 register:"2.2.3-r02",
 stem:"A student counts 18 beats of the radial pulse in 15 seconds. Calculate the heart rate in beats per minute.",
 correct:72,tolerance:0,answerUnit:"beats/min",
 numberFeedback:[[18,"This is the number of beats in 15 seconds. Multiply to find beats in 60 seconds."],[4.5,"You divided by 4. There are four 15-second periods in a minute, so multiply by 4."]],
 model:"72 beats/min",
 explain:"There are four 15-second periods in one minute, so 18 × 4 = 72 beats per minute.",
 misconception:"Count the beats, then scale to one minute.",
 hintCue:"How many 15-second periods are there in 60 seconds?"
},
{
 id:"var3-f170-ultrasound-evaluate",unit:"f170",area:2,section:"2.2.3",type:"written",level:"stretch",
 register:"2.2.3-r04",cras:"Strategy: weigh a use against a limit for a test.",
 stem:"Outline one use and one limitation of ultrasound as a medical test.",
 markPoints:["Use: it can show soft tissue, such as an unborn baby or the liver, without using ionising radiation.","Limitation: images are poor through bone or gas, or the quality depends on the skill of the operator."],
 model:"Use: it shows soft tissues such as an unborn baby without ionising radiation. Limitation: bone and gas block the image, so some organs cannot be seen well.",
 explain:"Sound waves reflect from boundaries between tissues. Bone and gas reflect most of the waves, so the images behind them are poor.",
 misconception:"Ultrasound uses sound waves, not X-rays.",
 hintCue:"What are the waves used, and what can they not pass through well?"
},
{
 id:"var3-f170-colonoscopy-sort",unit:"f170",area:2,section:"2.2.3",type:"sort",level:"core",
 register:"2.2.3-r05",
 stem:"Sort each statement about colonoscopy: is it a benefit or a limitation?",
 groups:["Benefit","Limitation"],
 rows:[["The doctor can see the lining of the colon directly",0],["A biopsy can be taken during the test",0],["Polyps can be removed at the same time",0],["The bowel must be emptied before the test",1],["It is invasive and can be uncomfortable",1],["There is a small risk of damage to the bowel wall",1]],
 model:"Benefits: direct view, biopsy possible, polyps can be removed. Limitations: bowel must be emptied, invasive and uncomfortable, small risk of damage.",
 explain:"Colonoscopy gives direct evidence but it is invasive, so it is used when the benefits outweigh the risks.",
 misconception:"A test that finds nothing is still useful because it can rule a disease out.",
 hintCue:"Which statements make the test more useful, and which make it harder or riskier?"
},
{
 id:"var3-f170-urinalysis-match",unit:"f170",area:2,section:"2.2.3",type:"match",level:"core",
 register:"2.2.3-r06",
 stem:"Match each urine test result to what it may suggest.",
 pairs:[["Glucose in urine","Blood glucose may be too high, as in diabetes"],["Protein in urine","The kidneys may be damaged"],["Blood in urine","There may be an infection or damage in the urinary tract"],["White blood cells or nitrite in urine","There may be a urinary tract infection"]],
 model:"Glucose → possible diabetes; protein → possible kidney damage; blood → possible infection or damage; white blood cells or nitrite → possible urinary tract infection.",
 explain:"A urine test result suggests a problem, but more tests are usually needed to find the cause.",
 misconception:"A positive urine test does not give a diagnosis by itself.",
 hintCue:"Which substance should be reabsorbed by healthy kidneys and not appear in urine?"
},
{
 id:"var3-f170-feno-limit",unit:"f170",area:2,section:"2.2.3",type:"written",level:"stretch",
 register:"2.2.3-r11",cras:"Strategy and Abstractness: judge what one measurement can and cannot show.",
 stem:"A patient's fractional exhaled nitric oxide (FeNO) is raised. Explain why this alone cannot diagnose asthma.",
 markPoints:["FeNO is a marker of inflammation in the airways.","Inflammation can have other causes, so it is not specific to asthma.","Diagnosis also uses symptoms and other tests such as peak flow or spirometry."],
 model:"FeNO shows inflammation in the airways, but inflammation can have other causes, so a raised result is not specific to asthma. Symptoms and other tests such as peak flow or spirometry are also needed.",
 explain:"A single test result gives one piece of evidence. Diagnosis combines several pieces of evidence.",
 misconception:"A raised result does not prove a particular disease.",
 hintCue:"Ask what else could raise the result, and what other evidence would help."
},

/* ---------- F170 3.2 Nervous system ---------- */
{
 id:"var3-f170-cns-pns-sort",unit:"f170",area:3,section:"3.2.1",type:"sort",level:"core",
 register:"3.2.1-r01",
 stem:"Sort each item: central nervous system or peripheral nervous system?",
 groups:["Central nervous system","Peripheral nervous system"],
 rows:[["The brain",0],["The spinal cord",0],["Processes information and coordinates responses",0],["Nerves carrying impulses from receptors to the CNS",1],["Nerves carrying impulses from the CNS to effectors",1],["Autonomic nerves that control heart rate",1]],
 model:"CNS: brain, spinal cord, processes information. PNS: nerves to the CNS, nerves from the CNS, autonomic nerves.",
 explain:"The central nervous system coordinates responses. The peripheral nervous system carries information to and from it.",
 misconception:"Autonomic nerves are part of the peripheral nervous system, even though they control involuntary actions.",
 hintCue:"Which parts are the brain and spinal cord, and which are the nerves outside them?"
},
{
 id:"var3-f170-action-potential-order",unit:"f170",area:3,section:"3.2.1",type:"order",level:"apply",
 register:"3.2.1-r03",cras:"Complexity: sequence voltage changes relative to the resting level.",
 stem:"Put these stages of an action potential in order.",
 items:["At rest, the inside of the neurone is negative compared with the outside","The inside becomes less negative, then briefly positive","The potential falls from its peak towards the resting level","The membrane briefly becomes more negative than at rest (hyperpolarisation)","The resting potential is restored"],
 model:"Resting potential → depolarisation → repolarisation → hyperpolarisation → resting potential restored.",
 explain:"Follow the change from the negative resting level to the positive peak, back towards rest, briefly below it and then back to rest.",
 misconception:"Depolarisation means the inside becomes less negative, not more.",
 hintCue:"The neurone must be at rest before anything changes."
},
{
 id:"var3-f170-brain-region-match",unit:"f170",area:3,section:"3.2.2",type:"match",level:"core",
 register:"3.2.2-r02, r03",
 stem:"Match each part of the brain to its function.",
 pairs:[["Cerebrum","Thinking, memory and conscious actions"],["Cerebellum","Balance and coordination of movement"],["Medulla","Controls heart rate and breathing"],["Hypothalamus","Controls body temperature and water balance"],["Pituitary gland","Releases hormones that control other glands"]],
 model:"Cerebrum → thinking and memory; cerebellum → balance and coordination; medulla → heart rate and breathing; hypothalamus → temperature and water balance; pituitary → releases hormones.",
 explain:"Different regions have different functions. The medulla controls actions that must continue without thought.",
 misconception:"The cerebellum is not the main thinking area. That is the cerebrum.",
 hintCue:"Which part controls breathing without you thinking about it?"
},
{
 id:"var3-f170-csf-written",unit:"f170",area:3,section:"3.2.2",catchup:"3.2.2.cord",type:"written",level:"apply",
 register:"3.2.2-r04, r05",cras:"Complexity: link a structure's role to a reason for testing.",
 stem:"Outline one function of cerebrospinal fluid and one reason a doctor might take a sample of it.",
 markPoints:["Function: it cushions the brain and spinal cord, or supplies nutrients and removes waste.","Reason: to test for infection such as meningitis, or for bleeding around the brain."],
 model:"Cerebrospinal fluid cushions the brain and spinal cord. A sample may be taken to test for infection such as meningitis.",
 explain:"The fluid surrounds the brain and spinal cord, so changes in it can show problems in the central nervous system.",
 misconception:"Cerebrospinal fluid is not blood. It is a clear fluid around the brain and spinal cord.",
 hintCue:"Think about what a liquid around the brain can protect, and what a change in it might show."
},

/* ---------- F171 2.1 Treatment ---------- */
{
 id:"var3-f171-antimicrobial-sort",unit:"f171",area:2,section:"2.1",type:"sort",level:"core",
 register:"2.1-r01",
 stem:"Sort each use by the type of medicine needed.",
 groups:["Antibiotic","Antifungal","Antiviral"],
 rows:[["Treats a bacterial urinary tract infection",0],["Treats bacterial pneumonia",0],["Treats a fungal skin infection such as athlete's foot",1],["Treats thrush caused by Candida",1],["Treats influenza by stopping virus replication",2],["Treats cold sores caused by a herpes virus",2]],
 model:"Antibiotic: urinary tract infection, bacterial pneumonia. Antifungal: athlete's foot, thrush. Antiviral: influenza, cold sores.",
 explain:"Each type of medicine acts on one group of pathogens. An antibiotic does not work on a virus or a fungus.",
 misconception:"Antibiotics do not treat viral infections such as colds and flu.",
 hintCue:"Match the type of pathogen to the type of medicine."
},
{
 id:"var3-f171-resistance-order",unit:"f171",area:2,section:"2.1",type:"order",level:"apply",
 register:"2.1-r02",cras:"Complexity: link mutation, selection and spread.",
 stem:"Put these stages of antibiotic resistance developing in order.",
 items:["A mutation makes a few bacteria resistant to an antibiotic","The antibiotic kills the non-resistant bacteria","The resistant bacteria survive and reproduce","Resistant bacteria become common in the population","The antibiotic no longer works well against the infection"],
 model:"Mutation → antibiotic kills non-resistant bacteria → resistant bacteria survive and reproduce → resistant bacteria become common → antibiotic no longer works.",
 explain:"Using antibiotics when they are not needed, or not finishing a course, gives resistant bacteria more chances to survive and spread.",
 misconception:"The bacteria become resistant, not the person.",
 hintCue:"The resistant bacteria must exist before the antibiotic is used."
},
{
 id:"var3-f171-chemo-written",unit:"f171",area:2,section:"2.1",type:"written",level:"apply",
 register:"2.1-r06",cras:"Complexity: link how a treatment works to its side effects.",
 stem:"A patient has hair loss and nausea during cytotoxic chemotherapy. Explain how treatment that damages dividing cells can cause these side effects.",
 markPoints:["Cytotoxic drugs can disrupt cell division or damage DNA.","This can kill cancer cells as they divide.","Healthy cells in hair follicles also divide rapidly. Damage to them can interrupt hair growth and cause hair loss.","Effects on the gut can trigger signals that cause nausea. Some drugs can also act on the brain to cause nausea."],
 model:"Cytotoxic drugs can damage dividing cancer cells. They can also damage dividing cells in hair follicles, interrupting hair growth. Effects on the gut can trigger signals to the brain that make the patient feel sick.",
 explain:"One sound explanation for nausea is enough. Its cause and severity depend on the drug and the patient.",
 misconception:"Side effects show that healthy tissues can be affected. They do not tell you how well the tumour is responding.",
 hintCue:"Which healthy cells have to divide to keep hair growing?"
},
{
 id:"var3-f171-intervention-match",unit:"f171",area:2,section:"2.1",type:"match",level:"core",
 register:"2.1-r09",
 stem:"Match each type of treatment to what it does.",
 pairs:[["Drug treatment","Uses a chemical to act on a body process or a pathogen"],["Gene therapy","Adds a working copy of a gene or changes a gene in the patient’s cells"],["Cell therapy","Gives a patient new or modified cells"],["Organ transplant","Provides a donor organ to take over the function of a failing organ"]],
 model:"A drug acts on a process or pathogen. Gene therapy changes a gene or supplies a working copy. Cell therapy supplies cells. An organ transplant supplies a donor organ.",
 explain:"Treatments work at different levels: molecules, genes, cells and organs.",
 misconception:"A bone marrow transplant is an example of cell therapy. The transplanted stem cells can make new blood cells.",
 hintCue:"What does the patient receive in each example?"
},
{
 id:"f171-monitoring-timescales",unit:"f171",area:4,section:"4.2.1",catchup:"4.2.1",type:"written",level:"apply",
 register:"4.2.1-r01",tariff:3,listGroup:"sentences",listTitle:"Monitoring blood pressure over different timescales",tariffNote:"One mark for the purpose in each patient and one for linking the timing to the decision.",
 stem:"After sudden blood loss, a ward team takes repeated blood pressure readings close together. For a patient with stable hypertension, a clinic reviews home readings across several weeks. Explain why the same measurement is used on different timescales.",
 markPoints:["After blood loss, successive readings can reveal a rapid fall in blood pressure or a response to treatment.","For stable hypertension, readings across days or weeks show whether raised pressure persists or management is reducing it.","The ward needs to recognise a change promptly; the clinic needs a pattern that an isolated reading cannot establish."],
 markNotes:[{accept:["The ward checks whether pressure is continuing to fall after the bleed."],notEnough:["Blood pressure tells the team exactly how much blood was lost. It does not measure blood volume directly."]},{accept:["A series of comparable home readings helps the clinic judge longer-term control."],notEnough:["People with high blood pressure always need less monitoring. The stated patient is stable."]},{accept:["Waiting weeks could miss rapid deterioration, while a single day need not represent the usual pressure."],notEnough:["One condition is acute and one is chronic. Explain why that changes the evidence needed."]}],
 model:"After blood loss, pressure can fall quickly. Closely spaced readings help the ward recognise deterioration or improvement in time to reassess the patient. In stable hypertension, home readings across weeks show whether high pressure persists and how well it is controlled.",
 explain:"Match the interval to how quickly the condition could change and what the team needs to decide. A person with a long-term condition may also have an acute episode.",
 misconception:"The name of a condition alone does not determine a fixed monitoring interval.",hintCue:"What could be missed if the ward waited weeks?"
},
{
 id:"f171-course-duration-outcome",unit:"f171",area:2,section:"2.1",catchup:"2.1",type:"written",level:"apply",
 register:"2.1-r11",tariff:3,listGroup:"sentences",listTitle:"Comparing treatment courses",tariffNote:"One mark each for interpreting the outcome, explaining the difference between the groups and limiting the conclusion.",
 evidenceTable:{caption:"Fictional clinic records one year after treatment",columns:["Planned course","Patients free of detectable disease"],rows:[["8 weeks","60%"],["12 weeks","75%"]]},
 stem:"The clinic usually offered the longer course to patients with earlier-stage disease. A patient says, “Twelve weeks will cure me.” Use the records to explain what the patient can reasonably conclude.",
 markPoints:["A higher proportion had no detectable disease at one year in the longer-course group (75% compared with 60%).","Disease stage could affect the outcome, so the difference cannot be attributed to course length alone.","The group result at one year cannot guarantee a lasting cure for this individual."],
 markNotes:[{accept:["The longer-course group was 15 percentage points higher at that follow-up."],notEnough:["Twelve weeks cured 75%. The outcome measured was disease detectable at one year."]},{accept:["Earlier disease may respond better regardless of course length."],notEnough:["The groups differed. Identify the difference that matters."]},{accept:["A patient could have disease recur after the recorded follow-up."],notEnough:["The patient has exactly a 75% chance of permanent cure."]}],
 model:"At one year, 75% of the longer-course group had no detectable disease, compared with 60% of the shorter-course group. Earlier disease may respond better, so course length alone cannot explain the difference. Neither percentage guarantees this patient a lasting cure.",
 explain:"Compare the same outcome at the same time, then check who received each treatment.",
 misconception:"A treatment course is a schedule. Completing it does not establish the outcome.",hintCue:"Who usually received each course?"
},
{
 id:"f171-treatment-goal-review",unit:"f171",area:2,section:"2.1",catchup:"2.1",type:"written",level:"apply",
 register:"2.2-r08",tariff:3,listGroup:"sentences",listTitle:"Judging whether a management goal was met",tariffNote:"One mark each for the intended benefit, the evidence of harm and the resulting judgement.",
 stem:"A tumour pressing on the stomach makes eating difficult. Chemotherapy aims to help the patient eat. The tumour shrinks, but nausea means the patient still manages only a few mouthfuls. Explain whether treatment has met its aim.",
 markPoints:["Shrinkage may reduce the pressure on the stomach.","Nausea is still limiting food intake despite the scan improvement.","The intended improvement in eating has yet to be demonstrated."],
 markNotes:[{accept:["The smaller tumour could relieve some of the compression."],notEnough:["Chemotherapy worked. State what changed."]},{accept:["The patient still cannot eat a meal because they feel sick."],notEnough:["There are side effects. Use the case evidence."]},{accept:["The scan shows a response, but the daily-life goal is still unmet."],notEnough:["The cancer must be cured because the tumour is smaller."]}],
 model:"The smaller tumour may put less pressure on the stomach. However, nausea still prevents the patient from eating enough. The scan shows a treatment response, but the intended improvement in eating has yet to occur.",
 explain:"Judge the result against the aim agreed with the patient. Here the relevant outcome is how well they can eat.",
 misconception:"A change in tumour size and a change in symptoms are different outcomes.",hintCue:"Which outcome did the patient want to improve?"
},
{
 id:"var3-f171-cure-rate",unit:"f171",area:2,section:"2.1",type:"number",level:"apply",
 register:"2.1-r11",cras:"Strategy: choose the method to turn counts into a percentage.",
 stem:"In a fictional trial, 45 of 60 patients were free of the disease after treatment. Calculate the percentage of patients who were free of the disease.",
 correct:75,tolerance:0,answerUnit:"%",
 numberFeedback:[[0.75,"This is the fraction. Multiply by 100 to give a percentage."],[25,"This is the percentage who still had the disease. The question asks for those free of it."]],
 model:"75%",
 explain:"Percentage = (⟦45|60⟧) × 100% = 75%.",
 misconception:"Divide the number who were free of disease by the total, then multiply by 100.",
 hintCue:"Divide the part by the whole, then multiply by 100."
},
{
 id:"var3-f171-koch-limit",unit:"f171",area:2,section:"2.1",type:"written",level:"apply",
 register:"2.1-r04",tariff:3,listGroup:"sentences",listTitle:"Interpreting a finding in healthy people",tariffNote:"One mark for each part of the interpretation.",
 stem:"A historical report describes the same bacterium in people with a disease and in healthy volunteers. Explain how the healthy volunteers’ results limit what can be concluded about the cause.",
 markPoints:["Healthy volunteers can carry the bacterium without showing the disease.","Its presence alone therefore cannot distinguish illness from healthy carriage.","It could still contribute to illness in some people; the report alone leaves that question open."],
 model:"Some healthy people carried the bacterium. Its presence in a patient therefore cannot by itself establish that it caused their illness. The finding also leaves open a role in people who do become ill.",
 explain:"Healthy carriage limits a strict reading of Koch’s postulates. This observation alone neither confirms nor rules out a causal role.",
 misconception:"Finding the bacterium in someone healthy does not show that it can never contribute to illness.",
 hintCue:"What differs between the two groups despite the shared finding?"
},

/* ---------- F171 2.2 Management ---------- */
{
 id:"var3-f171-outcome-match",unit:"f171",area:2,section:"2.2",type:"match",level:"core",
 register:"2.2-r01, r02",
 stem:"Match each term to its meaning.",
 pairs:[["Cure","The disease is gone and is not expected to return"],["Remission","Symptoms reduce or disappear for a time, but the disease may return"],["Management","Treatment that controls symptoms of a long-term condition"],["Palliative care","Care focused on relief of suffering and quality of life in serious illness"]],
 model:"Cure → disease gone; remission → symptoms reduce but may return; management → controls a long-term condition; palliative care → comfort and quality of life.",
 explain:"Palliative care addresses symptoms and wider support needs. It can accompany treatment intended to cure or control disease; it is not restricted to the end of life. These care aims can overlap.",
 misconception:"Remission does not mean cure.",
 hintCue:"Which term means the disease might come back?"
},
{
 id:"var3-f171-therapy-match",unit:"f171",area:2,section:"2.2",type:"match",level:"core",
 register:"2.2-r09",
 stem:"Match each therapy to what it helps with.",
 pairs:[["Occupational therapy","Daily tasks and independence, such as dressing and cooking"],["Physiotherapy","Exercises to improve movement and strength"],["Speech and language therapy","Speaking, swallowing and communication"]],
 model:"Occupational therapy → daily tasks; physiotherapy → movement and strength; speech and language therapy → speaking and swallowing.",
 explain:"These therapies help people live with long-term conditions, such as Parkinson's disease or multiple sclerosis.",
 misconception:"Occupational therapy is about daily activities, not only about jobs.",
 hintCue:"Which therapy is linked to talking and swallowing?"
},
{
 id:"var3-f171-dialysis-management",unit:"f171",area:2,section:"2.2",type:"written",level:"stretch",
 register:"2.2-r03",cras:"Abstractness: explain why a treatment is management, not a cure.",
 stem:"Dialysis is described as management of kidney failure, not a cure. Explain why.",
 markPoints:["Dialysis removes waste and extra water from the blood, doing part of the kidneys' work.","It does not repair the damaged kidneys.","While kidney function remains inadequate, dialysis must be repeated to prevent waste and excess water building up again."],
 model:"Dialysis removes waste and extra water from the blood, doing part of the kidneys' job, but it does not repair the kidneys. While kidney function remains inadequate, dialysis must be repeated to prevent waste and excess water building up again. Some people need it temporarily while their kidneys recover from an acute injury; dialysis itself does not repair the kidneys.",
 explain:"Management controls the effects of a condition. A transplant can replace the failed organ, but dialysis cannot.",
 misconception:"Dialysis does not cure kidney disease; it replaces some of the kidneys' work.",
 hintCue:"Does dialysis repair the kidneys, or does it replace some of what they do?"
},

/* ---------- F171 2.3 Prevention ---------- */
{
 id:"var3-f171-prevention-match",unit:"f171",area:2,section:"2.3",type:"match",level:"core",
 register:"2.3-r02, r03, r05, r06",
 stem:"Match each preventive measure to what it does.",
 pairs:[["Screening","Identifies people without symptoms who may need further tests"],["Vaccination","Prepares the immune system before an infection"],["Health education","Gives information to help people make healthy choices"],["Check-ups and well-child visits","Monitor health, growth and development"]],
 model:"Screening → identifies people who may need diagnostic tests; vaccination → prepares the immune system; health education → informs choices; check-ups → monitor health and development.",
 explain:"Prevention aims to stop disease starting, find it early or reduce its effects.",
 misconception:"A positive screen can prompt further tests. Those tests investigate whether the condition is present.",
 hintCue:"Which measure prepares the immune system? Which one identifies who may need another test?"
},
{
 id:"var3-f171-allergy-intolerance-sort",unit:"f171",area:2,section:"2.3",type:"sort",level:"apply",
 register:"2.3-r01",cras:"Complexity: separate two conditions that can look alike.",
 stem:"Sort each statement: food allergy or food intolerance?",
 groups:["Food allergy","Food intolerance"],
 rows:[["Involves the immune system",0],["Can cause anaphylaxis",0],["A skin prick test can support assessment of a suspected immediate reaction",0],["Does not involve the immune system",1],["Can result from too little lactase to digest lactose",1],["Undigested lactose can cause bloating",1]],
 model:"A food allergy involves the immune system and can cause anaphylaxis. A skin prick test can support assessment of an immediate allergy. Lactose intolerance can cause bloating when lactose is poorly digested.",
 explain:"Allergy and intolerance have different mechanisms, so they are tested in different ways.",
 misconception:"An intolerance can be unpleasant, but it does not cause anaphylaxis.",
 hintCue:"Which condition involves the immune system?"
},
{
 id:"var3-f171-screening-vaccination",unit:"f171",area:2,section:"2.3",type:"written",level:"apply",
 register:"2.3-r07",cras:"Strategy: compare two measures using one similarity and one difference.",
 stem:"Outline one similarity and one difference between screening and vaccination as preventive measures.",
 markPoints:["Both aim to reduce harm from disease.","Vaccination prepares the immune system to respond to an infection. Screening identifies people who may need diagnostic tests."],
 model:"Both aim to reduce harm from disease. Vaccination prepares the immune system and can reduce the risk of serious illness. Screening identifies people without symptoms who may need further tests.",
 explain:"Comparison needs both a point they share and a point where they differ.",
 misconception:"A positive screen needs follow-up. A vaccinated person can still become ill.",
 hintCue:"Think about when each is used, and what each one does."
},

/* ---------- F171 3.2 Immune dysfunction and vaccines ---------- */
{
 id:"var3-f171-dysfunction-sort",unit:"f171",area:3,section:"3.2.1",type:"sort",level:"core",
 register:"3.2.1-r01, r02, r04",
 stem:"Sort each statement by the type of immune system problem.",
 groups:["Immunodeficiency","Allergy","Autoimmune disease"],
 rows:[["The immune system is weak, so infections are more frequent",0],["HIV reduces the number of helper T cells",0],["The immune system overreacts to a harmless substance",1],["Histamine release causes sneezing and swelling",1],["The immune system attacks the body's own tissue",2],["Rheumatoid arthritis damages the joints",2]],
 model:"Immunodeficiency: weak immune system, HIV reduces helper T cells. Allergy: overreaction to a harmless substance, histamine release. Autoimmune: attacks own tissue, rheumatoid arthritis.",
 explain:"In immunodeficiency the response is too weak. In allergy it is too strong against a harmless substance. In autoimmune disease it is aimed at the body itself.",
 misconception:"An allergy is not an infection. The immune system reacts to a harmless substance.",
 hintCue:"Is the immune system too weak, too strong against something harmless, or attacking the body?"
},
{
 id:"var3-f171-dysfunction-evidence-best",unit:"f171",area:3,section:"3.2.1",catchup:"3.2.1",type:"best",level:"apply",
 stepLegends:["Choose the condition to investigate","Choose the reason"],
 register:"3.2.1-r07",cras:"Interpret a pattern in a clinical history and select the reason it supports further investigation.",
 stem:"A patient has repeatedly needed hospital treatment for unusually severe infections. A skin-prick test for grass pollen was negative. Which immune condition does the infection history give most reason to investigate, and why?",
 options:["Immunodeficiency","Allergy","Autoimmune disease","A healthy immune response"],
 correct:0,
 reasons:["The repeated severe infections suggest the body may have difficulty clearing pathogens.","The pollen test shows the patient has a weak response to pathogens.","Repeated illness suggests the immune system is attacking the patient’s own tissues.","Needing treatment shows that the immune response is working normally."],
 reasonCorrect:0,
 model:"Immunodeficiency. Repeated unusually severe infections can be a sign of reduced immune defence.",
 explain:"The pattern warrants investigation. It cannot establish a diagnosis on its own. The skin-prick test concerns one allergen and does not measure the ability to clear an infection.",
 misconception:"A negative test for grass pollen cannot exclude every allergy. An autoimmune condition involves a response against the body’s own tissues.",
 hintCue:"Which observation tells you about the response to infections?"
},
{
 id:"f171-immune-target-comparison",unit:"f171",area:3,section:"3.2.1",catchup:"3.2.1",type:"written",level:"apply",
 register:"3.2.1-r07",tariff:3,listGroup:"sentences",listTitle:"Comparing the evidence for two immune responses",tariffNote:"Credit each target linked to its case and the limitation of swelling alone.",
 stem:"Maya’s nose swells after exposure to grass pollen. Dan’s joints are swollen, and tests show an immune response against his joint tissue. Compare the likely immune responses. Explain why swelling alone cannot distinguish them.",
 markPoints:["Maya’s pattern suggests an allergy to a usually harmless external substance, grass pollen.","Dan’s immune response targets his own joint tissue, supporting autoimmunity.","Inflammation can cause swelling in either case, so swelling does not identify the target."],
 markNotes:[{accept:["Maya may react to pollen as an allergen"],notEnough:["Maya has swelling"]},{accept:["Dan’s own tissue is the target of the immune response"],notEnough:["Dan has an allergy to his joints"]},{accept:["the trigger or target helps distinguish the responses because both can cause inflammation"],notEnough:["one affects the nose and one affects a joint"]}],
 model:"Maya’s reaction after pollen exposure suggests an allergy to an external substance. Dan’s response targets his own joint tissue, which supports autoimmunity. Both responses can cause inflammation and swelling, so the swelling itself cannot tell us what the immune system targeted.",
 explain:"Link each interpretation to the evidence about the target. The same outward sign can have different causes.",
 misconception:"Swelling at different body sites does not by itself establish which immune response occurred.",
 hintCue:"What evidence in each record points to the target of the response?"
},
{
 id:"f171-airway-mediator", unit:"f171", area:3, section:"3.2.1", catchup:"3.2.1", type:"written", level:"apply",
 register:"3.2.1-r03", tariff:2, listGroup:"sentences", listTitle:"Explaining swelling in the airway", tariffNote:"Credit a named mediator and its linked effect on fluid movement.",
 stem:"During an allergic asthma attack, fluid collects in the airway lining. Identify one substance released by mast cells and explain how it can cause this swelling.",
 markPoints:["Mast cells release histamine.", "Nearby small blood vessels become more permeable, so more fluid enters the airway tissue."],
 markNotes:[{accept:["another named mast-cell mediator that can increase vascular permeability, such as a cysteinyl leukotriene"],notEnough:["chemicals"]},{accept:["fluid leaks from blood vessels into the lining, causing swelling"],notEnough:["airway muscles contract"]}],
 model:"Mast cells release histamine. It increases the permeability of small blood vessels, so fluid moves from the blood into the airway lining and the lining swells.",
 explain:"Link the substance you name to fluid movement into the tissue.", misconception:"Muscle contraction also narrows an airway, but it does not explain a build-up of tissue fluid.",
 hintCue:"Where could fluid in the lining have come from?"
},
{
 id:"var3-f171-asthma-immune-order",unit:"f171",area:3,section:"3.2.1",type:"order",level:"apply",
 register:"3.2.1-r03",cras:"Complexity: link an immune response to a change in the airway.",
 stem:"Put these stages of an allergic asthma attack in order.",
 items:["An allergen is breathed in","Mast cells release histamine and other chemicals","The airway lining swells and the muscles around it contract","The airways narrow","The person wheezes and finds it hard to breathe"],
 model:"Allergen breathed in → mast cells release histamine → airway lining swells and muscles contract → airways narrow → wheezing and difficulty breathing.",
 explain:"The immune response causes the airway changes, and the changes cause the symptoms.",
 misconception:"Asthma is not an infection. The trigger can be a harmless allergen.",
 hintCue:"A trigger starts the process and the symptoms come last."
},
{
 id:"var3-f171-vaccine-type-sort",unit:"f171",area:3,section:"3.2.2",type:"sort",level:"core",
 register:"3.2.2-r01, r03, r04, r05",
 stem:"Sort each vaccine by what it gives the body.",
 groups:["Whole pathogen","Part of the pathogen","Genetic instructions"],
 rows:[["An inactivated (killed) virus",0],["A live attenuated (weakened) virus",0],["A protein from the pathogen's surface (subunit)",1],["A toxoid, a harmless form of a toxin",1],["mRNA that tells cells to make an antigen",2],["A harmless virus carrying a gene for an antigen (viral vector)",2]],
 model:"Whole pathogen: inactivated, live attenuated. Part of the pathogen: subunit, toxoid. Genetic instructions: mRNA, viral vector.",
 explain:"All the vaccines lead to cells meeting an antigen, so the body can make memory cells.",
 misconception:"An mRNA vaccine does not change a person's DNA. It carries instructions for cells to make an antigen.",
 hintCue:"Does the vaccine contain the pathogen, a piece of it, or instructions for making a piece?"
},
{
 id:"var3-f171-booster-written",unit:"f171",area:3,section:"3.2.2",type:"written",level:"apply",
 register:"3.2.2-r06",cras:"Complexity: link a second dose to the memory response.",
 stem:"A person receives a booster after their first vaccine dose. Explain how a booster can improve protection.",
 markPoints:["After the first dose, some lymphocytes that recognise the antigen remain as memory cells.","When they encounter the antigen again, the matching memory cells respond more quickly.","More antibody-producing cells can form quickly, raising the level of specific antibodies and improving protection."],
 model:"The first dose leaves memory cells that recognise the antigen. On exposure again, matching memory B cells divide and can form antibody-producing cells. Specific antibody levels can rise more quickly, improving protection.",
 explain:"Link the first dose to what remains in the body, then explain what can change after a second exposure.",
 misconception:"A stronger response can reduce the risk of illness. It does not guarantee lifelong protection.",
 hintCue:"What remains after the first response, and how does it affect the next response?"
},

/* ---------- F171 4.2 Monitoring ---------- */
{
 id:"var3-f171-clinic-match",unit:"f171",area:4,section:"4.2.1",type:"match",level:"core",
 register:"4.2.1-r02, r03, r04",
 stem:"Match each check or clinic to its purpose.",
 pairs:[["Child development check","Compares growth and milestones with expected ranges"],["Occupational health check","Finds work-related health problems early"],["Diabetes clinic","Reviews blood glucose control and possible complications"],["Asthma clinic","Reviews symptoms, peak flow readings and medicines"]],
 model:"Child development check → growth and milestones; occupational health → work-related problems; diabetes clinic → glucose control; asthma clinic → symptoms, peak flow and medicines.",
 explain:"Regular monitoring picks up changes early and shows whether treatment is working.",
 misconception:"Monitoring a condition is not the same as treating it, but it guides treatment.",
 hintCue:"Which check is for children and which is linked to a workplace?"
},
{
 id:"var3-f171-screening-match",unit:"f171",area:4,section:"4.2.1",type:"match",level:"core",
 register:"4.2.1-r05",
 stem:"Match each screening programme to how it targets people.",
 pairs:[["Abdominal aortic aneurysm screening","Offered to older men, who are most at risk"],["Breast screening","Offered to women in the older age groups at higher risk, using mammograms"],["Cervical screening","Offered to eligible people with a cervix, using a sample to check for high-risk HPV"]],
 model:"AAA screening → older men; breast screening → older women, mammograms; cervical screening → eligible people with a cervix, check for high-risk HPV.",
 explain:"Programmes target the groups with the highest risk, so more cases are found for each person screened.",
 misconception:"A screening test does not diagnose a disease. A positive result needs follow-up tests.",
 hintCue:"Which programme uses a mammogram?"
},
{
 id:"var3-f171-monitor-tool-match",unit:"f171",area:4,section:"4.2.2",type:"match",level:"core",
 register:"4.2.2-r02, r04",
 stem:"Match each monitoring tool to what it is.",
 pairs:[["DAS28","A structured score of rheumatoid arthritis disease activity"],["UPDRS","A structured rating of Parkinson's disease symptoms"],["Reagent strip","A strip that changes colour to give a quick result, but a less exact value"]],
 model:"DAS28 → rheumatoid arthritis activity score; UPDRS → Parkinson's symptom rating; reagent strip → quick colour-change result.",
 explain:"A structured score gives repeated measurements a common format so changes over time can be compared.",
 misconception:"A colour-change strip is quick, but it is less exact than a laboratory measurement.",
 hintCue:"Which tool is for rheumatoid arthritis and which is for Parkinson's disease?"
},
{
 id:"var3-f171-electronic-monitor-sort",unit:"f171",area:4,section:"4.2.2",type:"sort",level:"apply",
 register:"4.2.2-r03",cras:"Strategy: judge strengths and limitations of one method.",
 stem:"Sort each statement about electronic monitoring: is it a strength or a limitation?",
 groups:["Strength","Limitation"],
 rows:[["Readings can be taken often, even at home",0],["Results can be stored and compared over time",0],["There is less chance of a mistake when reading a value",0],["The device must be calibrated and powered",1],["A reading can be wrong if the device is used incorrectly",1],["The device can be expensive to buy",1]],
 model:"Strengths: frequent readings, stored results, less reading error. Limitations: calibration and power, wrong use gives wrong readings, cost.",
 explain:"Every method has strengths and limitations. Good monitoring uses a method suited to the condition and the patient.",
 misconception:"An electronic reading is not always right. It depends on correct use.",
 hintCue:"Which statements make the device more useful, and which make it harder to use?"
},
{
 id:"var3-f171-trend-decision",unit:"f171",area:4,section:"4.2.2",type:"written",level:"apply",
 register:"4.2.2-r01, r05",cras:"Abstractness: use repeated readings to decide what happens next.",
 stem:"A patient's resting systolic blood pressure over three visits is 150, 138 and 129 mmHg. Explain how a doctor could use these readings to decide what to do next.",
 markPoints:["The readings are falling, so the treatment may be working.","The doctor can compare the latest reading with the target.","More readings under the same conditions should be taken to check the fall continues."],
 model:"The readings are falling, so the treatment may be working. The doctor can compare the latest reading with the target and take more readings under the same conditions to check the fall continues.",
 explain:"Repeated readings under the same conditions show a trend, which is more useful than a single reading.",
 misconception:"One reading does not show a trend. Repeated readings do.",
 hintCue:"What do the three numbers show about the direction of change?"
}

];
var seen={};bank.questions.forEach(function(q){seen[q.id]=true;});
additions.forEach(function(q){
 if(seen[q.id])return;
 if(q.samAligned===undefined)q.samAligned=false;
 bank.questions.push(q);
});
})();
