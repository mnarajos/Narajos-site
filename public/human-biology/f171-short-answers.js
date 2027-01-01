/* F171: exam-style short answers (24 December 2026).
   The three F171 papers read (sample, 2025 practice, June 2026) have 65 parts worth 1 to 4 marks: 45 of the 60 marks on each paper. "Explain" and "Identify"
   are the most common command words, and most parts are about a named person, a set of results or a method. The marks often come in pairs: a mistake and its
   effect, an action and its reason, a choice and the facts that support it. The bank had very few questions of this kind, so this file adds them.
   All contexts and numbers are our own: see docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md. Fields are described in f170-short-answers.js, which also holds the builders.
   listGroup: outline | describe | case | sentences | calculate. Hints and sentence starters: scaffolds-f170-f171.js. Load after f170-short-answers.js. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions) || !window.KeystoneShortAnswerKit) return;
var made = window.KeystoneShortAnswerKit("f171"), add = made.add, written = made.written, sentences = made.sentences, calculate = made.calculate, hb = "/human-biology/";

/* ---------- State, identify and outline ---------- */
written("select-controls", "5.2", "apply", 3, "case", "Choosing controls for a study",
 "One factory investigates vibrating tools and a hand disorder. Cases are workers with the disorder. Controls are workers without it who never used the tools. Explain how selecting these controls could distort the comparison. Describe a better way to select controls.",
 [["The rule excludes tool users from the control group.", ["workers without the disorder who used tools cannot be recruited"], ["the groups are different"]],
  ["Tool use can therefore appear more strongly linked to the disorder than it really is.", ["any past tool use among cases would stand out against no use among controls by design"], ["the results are biased (without explaining the effect)"]],
  ["Select factory workers without the disorder regardless of past tool use.", ["sample at random from workers at the same factory without the disorder, then check their tool-use histories"], ["select all controls from a factory that uses no vibrating tools"]]],
 "one for the exclusion, one for its effect and one for a suitable comparison group.",
 "The rule excludes tool users who stayed free of the disorder. That can exaggerate the apparent link between tool use and illness. Sample workers without the disorder from the same factory, whether or not they used the tools.",
 "Controls should represent the population that supplied the cases. Their earlier exposure is something to measure after selection.",
 "A control in a case-control study can have the exposure being investigated.",
 "Which workers have no chance of entering the control group under this rule?");
written("terms", "1.1", "core", 2, "outline", "Two medical terms", "State what is meant by a medical sign and by a medical syndrome.",
 [["Sign: something about a disease that another person can see or measure.", ["a finding from an examination or a test, such as a rash or a high temperature"], ["something that the patient feels"]],
  ["Syndrome: a group of signs and symptoms that occur together.", ["a set of signs and symptoms"], ["a disease", "several diseases"]]],
 "one for each term.", "A sign is something that another person can see or measure, such as a rash. A syndrome is a group of signs and symptoms that occur together.",
 "A symptom is different. It is something that the patient feels, such as pain.", "‘Sign’ and ‘symptom’ are easy to mix up. A doctor can measure a sign. Only the patient can feel a symptom.", "Who notices a sign: the patient or the doctor?");
written("hypertension-harm", "1.2.1.aorta", "apply", 2, "outline", "The effects of hypertension", "Hypertension usually has no symptoms, so a person may not have treatment for years. Outline two ways that it can harm the heart or the blood vessels.",
 [["The walls of the arteries become thicker and harder.", ["the artery walls are damaged", "atherosclerosis"], ["it damages the body"]],
  ["A weak part of an artery wall can widen and form an aneurysm.", ["an aneurysm may burst"], ["the artery gets bigger"]],
  ["The heart has to work harder, so it can become larger.", ["the heart muscle thickens", "the heart may fail"], ["the heart beats"]],
  ["Damage to a coronary artery can contribute to a blockage and heart attack. A blockage or bleed in the brain can cause a stroke.", ["heart attack", "stroke"], ["it is dangerous"]]],
 "any two of these effects.", "Artery walls can become thicker and less elastic. The left ventricle also has to pump against greater pressure, so its muscular wall may thicken.",
 "The question asks about the heart and the blood vessels, so kidney damage earns nothing here.", "Causes of hypertension, such as too much salt, do not answer this question. It asks for the effects.", "What does high pressure do to the walls of an artery? What does it do to the heart?");
written("toxoplasmosis-risk", "1.3.1.protozoa", "apply", 3, "outline", "Reducing the risk of toxoplasmosis", "Priya is pregnant. She has a cat, and she grows vegetables in her garden. Outline three ways for her to reduce her risk of toxoplasmosis.",
 [["Ask another person to empty the cat litter tray, or wear gloves to do it.", ["avoid contact with cat faeces"], ["avoid cats"]],
  ["Wear gloves in the garden, and wash her hands afterwards.", ["wash hands after touching soil"], ["be careful in the garden"]],
  ["Wash the vegetables before she eats them.", ["wash fruit and salad to remove soil"], ["eat healthy food"]],
  ["Cook meat thoroughly.", ["do not eat raw or undercooked meat", "wash knives and hands after touching raw meat"], ["do not eat meat"]]],
 "one for each way. You need three.", "Priya should ask another person to empty the cat litter tray. She should wear gloves in the garden and wash her hands afterwards. She should also wash the vegetables before she eats them, because the soil may contain the parasite.",
 "The parasite can be in cat faeces, in soil and in undercooked meat. Each answer must stop it from reaching her mouth.", "Contact with a healthy cat is not the main risk. The parasite is in the faeces.", "Where can the parasite be? Think about the cat, the soil and her food.");
add("pathogen-errors", "1.3.1.fungi", "multi", "core", 2, "outline", "Two errors in a list", "A student has written the type of organism that causes each disease. Which TWO lines are wrong?",
 { options: ["Malaria: a protozoan", "Tuberculosis (TB): a virus", "Vaginal thrush: a fungus", "HIV infection: a bacterium", "Lyme disease: a bacterium"], setOk: true, correct: [1, 3], model: "TB is caused by a bacterium, and HIV is a virus.",
   optionFeedback: ["Malaria is caused by a protozoan, so this line is correct.", "", "Vaginal thrush is caused by a fungus, so this line is correct.", "", "Lyme disease is caused by a bacterium, so this line is correct."],
   explain: "TB is caused by a bacterium. HIV is a virus: the V stands for virus. In the exam, if you tick more boxes than the question asks for, you score 0.",
   misconception: "TB spreads through the air, as many viruses do, but it is caused by a bacterium.", hintCue: "What does the V in HIV stand for? Which medicines treat TB?" });

/* ---------- Describe and explain ---------- */
written("crohns-medicine", "2.2.nocure", "apply", 3, "describe", "Crohn’s disease: a benefit and a risk", "A patient with Crohn’s disease starts to take an immunosuppressant. Explain how it can reduce her symptoms, and state one risk.",
 [["It reduces the activity of her immune system.", ["the immune system attacks the gut less"], ["it stops the immune system", "it kills immune cells"]],
  ["There is less inflammation in her gut, so she has less pain or diarrhoea.", ["remission is more likely"], ["less swelling (without saying where)", "it reduces pain"]],
  ["Risk: she is more likely to get infections.", ["her defence against pathogens is weaker"], ["side effects"]]],
 "two for how it works and one for a risk.", "The immunosuppressant reduces the activity of her immune system, so there is less inflammation in her gut and she has less pain. One risk is that she is more likely to get infections.",
 "Crohn’s disease is autoimmune. The medicine reduces the attack on the gut, but it also reduces the defence against pathogens.", "An immunosuppressant reduces the activity of the immune system. It does not stop it.", "What does the immune system do to the gut in this disease? What else does the immune system do?");
written("sickle-cure", "2.2.nocure", "apply", 3, "describe", "Why sickle cell anaemia is hard to cure", "Sickle cell anaemia is an inherited disease. Explain why blood transfusions cannot cure it, but gene therapy might.",
 [["The faulty DNA (allele) is in the cells of the patient.", ["it is in the bone marrow cells that make red blood cells"], ["it is genetic"]],
  ["A transfusion does not change this DNA, so the patient continues to make faulty red blood cells.", ["the new blood cells do not last"], ["it is only temporary"]],
  ["Gene therapy can add a working copy of the gene, or change the faulty gene, in the patient’s cells.", ["the cells can then make normal haemoglobin"], ["it fixes the disease"]]],
 "one for the cause, one for the transfusion and one for gene therapy.", "The faulty allele is in the DNA of the patient’s bone marrow cells. A transfusion adds healthy red blood cells, but it does not change the DNA, so the patient continues to make faulty cells. Gene therapy can add a working copy of the gene, so that the cells make normal haemoglobin.",
 "To cure an inherited disease, a treatment has to change the DNA or replace the cells that contain it.", "‘It is genetic’ is a start, but it does not explain why a transfusion fails.", "Where is the fault? Does each treatment change it?");
written("rickets-risk", "1.2.1.tissues", "apply", 3, "describe", "A child at risk of rickets", "Ola is four and lives in the north of Scotland. She plays indoors, and she does not like fish, eggs or milk. Explain why she has a higher risk of rickets.",
 [["Her skin gets little sunlight, so it makes little vitamin D.", ["she does not go outside enough to make vitamin D"], ["she does not go outside (without vitamin D)"]],
  ["Her diet is low in vitamin D or calcium.", ["fish and eggs contain vitamin D", "milk contains calcium"], ["she has a bad diet", "she needs D"]],
  ["Less calcium is absorbed, so her bones are weak (poorly mineralised).", ["her bones become soft"], ["her bones do not grow"]]],
 "one for sunlight, one for diet and one for the effect on bone.", "Ola gets little sunlight, so her skin makes little vitamin D. She also gets little vitamin D or calcium from her food. Without enough vitamin D, she absorbs less calcium, so her bones are soft and weak.",
 "Write ‘vitamin D’, not only ‘D’. Sunlight and diet are two separate reasons. Low vitamin D and low calcium in the diet count as one reason.", "Rickets is usually a deficiency disease. It is not usually inherited.", "Where does the body get vitamin D? There are two sources. What does it do?");
written("copd-plan", "2.2.therapies", "apply", 2, "describe", "Diet and exercise in COPD", "Marek has COPD and is losing weight. His care plan has high-energy meals and a walk every day. Explain how each part of the plan could help him.",
 [["Meals: breathing uses more energy in COPD, so he needs more energy from food.", ["they help him to keep his weight or his breathing muscles"], ["he needs to eat well"]],
  ["Walk: exercise makes his muscles stronger, so he becomes less breathless.", ["he can do more before he is out of breath"], ["exercise is healthy", "it cures his lungs"]]],
 "one for the meals and one for the walk.", "Marek uses more energy to breathe, so high-energy meals can stop his weight loss and keep his breathing muscles strong. The daily walk makes his muscles stronger, so he becomes less breathless.",
 "Neither part repairs the alveoli. The plan manages the disease.", "‘It is healthy’ is too vague. Say what it does for a person with COPD.", "Why does he use more energy than other people? What does exercise do to muscles?");
written("lymph-node", "2.1", "apply", 2, "describe", "Why a lymph node is tested", "A surgeon removes a melanoma from a patient’s arm. She also removes the nearest lymph node, and a pathologist examines it. Explain why.",
 [["Cancer cells can enter the lymphatic system and travel to the nearest lymph node.", ["the cancer can spread through the lymph"], ["it might be damaged"]],
  ["If there are cancer cells in the node, the cancer has started to spread and more treatment is needed.", ["the result helps doctors to choose the next treatment"], ["to be safe"]]],
 "one for how cancer spreads and one for what the result shows.", "Cancer cells can enter the lymphatic system and travel to the nearest lymph node. If the pathologist finds cancer cells in it, the cancer has started to spread, so the patient may need more treatment, such as chemotherapy.",
 "The lymph node is tested because of where cancer cells can go, not because the operation could damage it.", "The question is not about damage during the operation.", "Which system are lymph nodes part of? What could travel through it?");
written("large-tumour", "2.1", "apply", 2, "describe", "Chemotherapy before surgery", "A patient has a large tumour in the bowel. He has chemotherapy first, and surgery three months later. Explain why the treatments are in this order.",
 [["Chemotherapy kills dividing cancer cells, so the tumour gets smaller.", ["it shrinks the tumour"], ["it kills the cancer"]],
  ["A smaller tumour is easier to remove.", ["the surgeon can remove less healthy tissue"], ["surgery is better"]]],
 "one for the effect of chemotherapy and one for why this helps.", "Chemotherapy kills dividing cancer cells, so the tumour gets smaller. The surgeon can then remove it more easily, and can leave more of the healthy bowel.",
 "Doctors use the size of a tumour to help them to choose the order. A small tumour can often be removed straight away.", "Chemotherapy may not kill every cancer cell, so the patient still needs surgery.", "What does chemotherapy do to the size of a tumour?");

/* ---------- Use a case, a table or a method ---------- */
written("home-pressure", "4.1.goodpractice", "apply", 4, "case", "Mistakes in measuring blood pressure", "The notes show how Dev measures his blood pressure at home.\n\nIdentify two mistakes. For each one, explain how it affects the reading.",
 [["He measures his blood pressure straight after he runs upstairs. The reading is higher than his resting blood pressure.", ["he should sit and rest for five minutes first"], ["he is tired"]],
  ["He puts the cuff over a thick jumper. The cuff cannot press on the arm properly, so the reading may be too high or wrong.", ["the cuff should go on a bare arm"], ["he is wearing a jumper (without an effect)"]],
  ["He talks during the reading. Talking raises blood pressure, so the reading is too high.", ["he should sit quietly"], ["he is distracted"]]],
 "two for each mistake: one for the mistake and one for its effect. You need two mistakes.",
 "Dev measures his blood pressure straight after he runs upstairs. Exercise raises blood pressure, so the reading is higher than his resting value. He also talks during the reading. Talking can raise blood pressure, so the reading is too high.",
 "Writing down the date and time is good practice, so it is not a mistake.", "‘The reading is wrong’ is weak. Say if it is too high or too low, and why.", "What should he do before he starts? Where should the cuff go?",
 { needPoints: 2, caseNotes: ["He runs upstairs to find the monitor.", "He sits down, and puts the cuff over his thick jumper.", "He presses ‘start’ at once.", "He talks to his sister during the reading.", "He writes down the reading, the date and the time."] });
written("thermometer-method", "4.1.goodpractice", "apply", 3, "case", "Improving a method", "A web page explains how to use a digital thermometer.\n\nIdentify three changes that would improve this method.",
 [["Clean the thermometer with an antiseptic wipe, before and after use.", ["water does not kill microbes"], ["wash it"]],
  ["Do not have a hot drink just before the reading.", ["wait after a hot drink"], ["do not drink"]],
  ["Leave it in place until it beeps, or until the number stops changing.", ["five seconds is too short"], ["leave it longer (without saying when to stop)"]],
  ["Repeat the reading, and record the time or the unit as well.", ["take more than one reading", "write °C"], ["write more"]]],
 "one for each improvement. You need three.",
 "The person should clean the thermometer with an antiseptic wipe, because cold water does not kill microbes. They should not have a hot drink just before the reading. They should leave the thermometer in place until it beeps.",
 "Go through the method one step at a time. For each step, ask: could this make the reading wrong, or spread an infection?", "The question asks for improvements, so say what the person should do. Do not only say what is wrong.", "Check each step. Could it change the temperature of the mouth? Could it spread microbes?",
 { needPoints: 3, caseNotes: ["Step 1: Rinse the thermometer with cold water.", "Step 2: Have a hot drink, to help you relax.", "Step 3: Put the thermometer under your tongue.", "Step 4: Take it out after five seconds.", "Step 5: Write down the number."] });
written("urgent-asthma", "4.1.ranges", "apply", 3, "case", "Which patient needs help first?", "The table shows test results for two patients with asthma.\n\nChoose the patient who needs treatment more urgently. Explain two reasons for your choice.",
 [["Patient 1.", ["the first patient"], []],
  ["Peak flow: 210 is much lower than the normal range of 430 to 490.", ["210 is about half of patient 2’s 415"], ["patient 1’s peak flow is 210 (without a comparison)"]],
  ["Oxygen level: 91% is lower than the normal range of 95 to 100%.", ["lower than patient 2’s 96%"], ["the oxygen is 91% (without a comparison)"]],
  ["Breathing: 29 breaths per minute is higher than the normal range of 12 to 20.", ["higher than patient 2’s 19"], ["the patient breathes fast"]]],
 "one for the choice and one for each reason. You need two reasons.",
 "I would choose patient 1. The peak flow of 210 L/min is much lower than the normal range of 430 to 490. The oxygen level of 91% is also lower than the normal range of 95 to 100%.",
 "Compare each value with the normal range or with the other patient. Body temperature is normal in both patients, so it does not help you to choose.", "Copying ‘91%’ from the table earns nothing. Write ‘91% is lower than the normal range of 95 to 100%’.", "Which results are outside the normal range? Write ‘higher than’ or ‘lower than’.",
 { needPoints: 3, mustInclude: [0], evidenceTable: { caption: "Results for two patients (example data)", columns: ["Test", "Normal range", "Patient 1", "Patient 2"], rows: [["Peak flow (L/min)", "430 to 490", "210", "415"], ["Oxygen level (%)", "95 to 100", "91", "96"], ["Breaths per minute", "12 to 20", "29", "19"], ["Body temp. (°C)", "about 37", "37.1", "36.9"]] } });
written("glucose-choice", "4.2.2.choosing", "apply", 3, "case", "Choosing a glucose monitor", "Hana has type 1 diabetes. Her blood glucose level often falls while she sleeps.\n\nChoose the better option for Hana. Explain two reasons for your choice.",
 [["Option 2 (or option 1, with two reasons that support it).", ["the sensor"], []],
  ["It takes readings while she sleeps, so it can find a low glucose level at night.", ["finger-prick tests only show the times when she is awake"], ["it takes more readings"]],
  ["It warns her, so she can eat or drink something before the level gets dangerous.", ["the phone alarm wakes her"], ["it is modern"]],
  ["She does not have to remember to do a test, or to prick her finger.", ["it is less painful"], ["it is easier (without saying why)"]]],
 "one for the choice and one for each reason. You need two reasons.",
 "I would choose option 2. The sensor takes readings while Hana sleeps, so it can find a low glucose level at night. It also sends a warning to her phone, so she can eat or drink something before the level gets dangerous.",
 "An examiner can accept either option if the reasons support it. The best reasons use a fact from the question: her glucose falls at night.", "‘It is better’ or ‘it is easier’ is not a reason. Say what it does for Hana.", "What is Hana’s problem? Which option can help while she is asleep?",
 { needPoints: 3, mustInclude: [0], caseNotes: ["Option 1: she pricks her finger and tests her blood four times each day.", "Option 2: a sensor on her arm takes a reading every five minutes.", "The sensor sends a warning to her phone if the level is low."] });
written("pin-infection", "1.3.1.hospital", "apply", 4, "case", "An infection in hospital", "Ben has a broken leg, held in place by metal pins through his skin. After a week in hospital, the skin around one pin is red and there is pus.\n\nDescribe how to find the cause. Then outline two precautions.",
 [["Take a swab of the pus and test it for bacteria.", ["test for MRSA", "take a blood sample and test it for bacteria"], ["do a test"]],
  ["The result shows which bacteria are there, or which antibiotic will kill them.", ["so he gets the correct antibiotic"], ["to see what is wrong"]],
  ["Staff wash their hands before and after they touch the pins.", ["they wear sterile gloves"], ["staff are clean"]],
  ["Staff clean the skin around the pins regularly, with a sterile solution.", ["they change sterile dressings regularly"], ["clean the wound (without saying how often or with what)"]],
  ["Use sterile pins and instruments during the operation, or clean the skin with antiseptic first.", ["sterilise the equipment"], ["sterilise the environment"]]],
 "one for the test, one for the reason and one for each precaution. You need two precautions.",
 "Staff should take a swab of the pus and test it for bacteria. The result shows which antibiotic will kill the bacteria. To prevent this, staff should wash their hands before and after they touch the pins. They should also change the sterile dressings regularly.",
 "Give exact precautions. Name an object and an action, and say when it is done.", "‘Keep the ward clean’ is too vague to earn a mark.", "The first part needs a test and a reason. For the second part, think about hands, dressings and instruments.",
 { needPoints: 4, mustInclude: [0, 1] });
written("cream-trial", "5.2.trials", "apply", 4, "case", "Weaknesses of a trial", "The notes describe a trial of a new cream for painful joints.\n\nIdentify two weaknesses of this trial. Outline an improvement for each one.",
 [["There is no control group. Give half of the patients a placebo cream.", ["the patients may feel better because they expect to"], ["it is not fair"]],
  ["The sample is small. Use many more patients.", ["one unusual result has a large effect"], ["there are 24 patients"]],
  ["All of the patients are from one hospital. Use patients from several hospitals.", ["the sample may not represent all patients"], ["they are all the same"]],
  ["The trial is short. Continue it for several months.", ["later effects would be missed"], ["one week is a week"]],
  ["Patients score their own pain, and people describe pain differently. Measure something as well, such as grip strength.", ["use DAS28"], ["the patients may lie"]]],
 "two for each weakness: one for the weakness and one for the improvement. You need two weaknesses.",
 "There is no control group, so the patients may feel better because they expect to. The company should give half of the patients a placebo cream. The sample is also small, so one unusual result has a large effect. The company should use many more patients, from several hospitals.",
 "Consent is good practice, so it is not a weakness.", "‘Make it more reliable’ is not an improvement. Say what the company should change.", "Think about the groups, the number of patients, where they are from, and the time.",
 { needPoints: 2, caseNotes: ["24 patients from one hospital agree to take part.", "All of them use the new cream for one week.", "They give their pain a score from 0 to 10, before and after."] });
written("lyme-chart", "1.3.1.bacteria", "apply", 3, "case", "Three points from a bar chart", "The bar chart shows the number of cases of Lyme disease in one region in one year.\n\nIdentify three things that the bar chart shows.",
 [["Most cases are in July to September (141).", ["the peak is in July to September"], ["there are 141 cases (without saying when)"]],
  ["The fewest cases are in January to March (12).", ["cases are low in winter"], ["some months are low"]],
  ["There are about four times as many cases in July to September as in October to December.", ["141 compared with 33"], ["there are more cases"]],
  ["Cases rise from January to September and then fall.", ["cases rise and then fall during the year"], ["it changes"]],
  ["More than 80% of the cases are in April to September.", ["237 of 282 cases"], ["most cases are in summer (without figures)"]]],
 "one for each point. You need three.",
 "Most cases are in July to September, when there are 141. The fewest cases are in January to March, when there are 12. There are about four times as many cases in July to September as in October to December.",
 "‘Identify’ asks for what the chart shows. You do not have to explain why ticks are more active in warm months.", "Compare bars. One value from the chart, without a comparison, is not enough.", "Find the highest bar and the lowest bar. Then compare two other bars.",
 { needPoints: 3, figure: { src: hb + "f171-lyme-cases-bars.svg", width: 320, height: 330, alt: "A bar chart of the number of cases of Lyme disease in four parts of the year. January to March: 12. April to June: 96. July to September: 141. October to December: 33." } });

/* ---------- Complete the sentences and choose two ---------- */
sentences("gap-vaccine", "3.2.2", "A live attenuated vaccine", "Complete the sentences about a live attenuated vaccine. You do not need every word.",
 [["The vaccine contains a ____ form of the pathogen.", "weakened"], ["The pathogen’s ____ cause an immune response.", "antigens"], ["Some lymphocytes stay in the body as ____.", "memory cells"], ["If the same pathogen enters later, antibodies are made ____.", "faster"]],
 ["dead", "antibiotics", "slower"], "The weakened pathogen does not usually cause the disease, but its antigens still cause an immune response.",
 "‘Attenuated’ means weakened. An inactivated vaccine contains a dead form of the pathogen.", "What does ‘attenuated’ mean? Which cells remember a pathogen?");
sentences("gap-immune-problems", "3.2.1", "When the immune system goes wrong", "Complete the sentences about problems with the immune system. You do not need every word.",
 [["A reaction to a harmless substance, such as pollen, is an ____.", "allergy"], ["In an ____ disease, the immune system attacks the body’s own cells.", "autoimmune"], ["A person who is born with a weak immune system has ____ immunodeficiency.", "primary"], ["HIV can cause ____ immunodeficiency later in life.", "acquired"]],
 ["infection", "attenuated"], "‘Primary’ means that the person is born with it. ‘Acquired’ means that it starts later, for example because of an infection or malnutrition.",
 "An allergy is a strong reaction to something harmless. Immunodeficiency is a weak defence.", "Which word means ‘against the self’? Which word means ‘gained later’?");
written("survey-invitations", "5.1.1", "apply", 2, "case", "Choosing whom to invite",
 "A clinic wants the views of all its registered adult patients. It invites only people collecting prescriptions on Monday. Describe a better way to choose whom to invite and explain why it improves the sample.",
 [["Choose patients at random from the full list of registered adults.", ["draw random samples within age groups from the full adult register", "invite every registered adult"], ["choose more people on Monday"]],
  ["Adults who do not collect prescriptions on Monday can now be included.", ["people who rarely visit have a chance to take part"], ["it is fairer"]]],
 "Credit a suitable selection method and a reason linked to who could be reached.",
 "Draw names at random from the full adult register. This gives patients who do not collect prescriptions on Monday a chance of being invited.",
 "Choosing whom to invite is one step. Some invited patients may still decide not to reply.",
 "A larger sample from the same queue can still miss the same patients.", "Who belongs to the target group but cannot enter Monday’s queue?");
written("regional-records", "5.1.1", "apply", 2, "case", "Comparing two regional records",
 "A team has weekly pollen counts for each district and daily allergy consultations for each practice. Describe how to organise the records to compare consultations with pollen levels in the same place and period.",
 [["Group practices by their district.", ["assign each practice to its corresponding pollen district"], ["combine every practice in the region"]],
  ["Total the consultations for the same weeks as the pollen counts.", ["match consultation dates to the pollen reporting weeks"], ["put the data in a graph"]]],
 "Credit matching the geographical area and the time interval.",
 "Group practices by district. Within each district, total the consultations for each pollen reporting week, then pair that total with the district’s pollen count for that week.",
 "Each pair of values must describe the same area and dates. A pattern in those pairs can suggest a link to investigate.",
 "A region-wide consultation total does not show which district recorded the visits.", "What does one pollen record cover?");
calculate("repeat-visits", "5.1.1", "apply", "Counting people in clinical records",
 "An audit contains 64 visit records. Eight patients appear twice each. Everyone else appears once. Calculate the number of different patients represented.",
 56, "patients", ["Each returning patient contributes one extra visit record.", "64 − 8 = 56 patients."],
 [[48, "Subtracting both records removes the returning patient entirely. Keep one record per person."], [64, "64 counts visits. Some belong to the same person."]],
 "Count each patient once, however many visits they made.", "The number of records can exceed the number of people.", "How many extra records does each second visit add?");
add("medicine-collection", "5.1.1", "single", "core", 1, "case", "What a pharmacy record shows",
 "A clinic wants to know whether patients are using their preventer inhalers. Which question can it answer using pharmacy collection dates alone?", {
   options: ["On which days did a patient miss a dose?", "How long was the interval between refills?", "How many doses did a patient inhale correctly?", "How often did a patient have symptoms between refills?"], correct: 1,
   model: "The interval between refills can be calculated from the collection dates.",
   optionFeedback: ["A patient may miss doses even after collecting an inhaler.", "", "Collection dates give no observation of technique.", "Symptoms need a separate record."],
   explain: "Collection is recorded. To investigate use or its effects, ask about doses and symptoms or observe inhaler technique.",
   misconception: "Access to medicine does not show how it was taken.", hintCue: "Which event did the pharmacy record directly?"
 });
add("social-media", "5.1.1", "multi", "apply", 2, "sentences", "Health data from social media", "A health team wants to use social media posts to count how many people have flu. Which TWO statements are limitations of this method?",
 { options: ["People may write ‘flu’ when they have a cold.", "Older people may post less often than younger people.", "The team can collect many posts quickly.", "Posts can show where people are ill.", "A doctor has checked each post."], setOk: true, correct: [0, 1], model: "People may write ‘flu’ when they have a cold, and older people may post less often than younger people.",
   optionFeedback: ["", "", "This is a benefit. The question asks for limitations.", "This is a benefit. It can help the team to plan.", "This is not true. Nobody checks the posts."],
   explain: "The posts are not checked by a doctor, and the people who post do not represent the whole population. In the exam, if you tick more boxes than the question asks for, you score 0.",
   misconception: "A large amount of data can still be wrong, or can miss out some groups of people.", hintCue: "A limitation is a problem with the data. Which people are missing? Is the diagnosis correct?" });

written("prepare-waits", "5.1.2", "apply", 2, "case", "Preparing waiting-time records",
 "Two clinics record waiting times for every appointment. One uses minutes and the other hours. A team wants to compare urgent appointments only. Describe one extraction step and one transformation step.",
 [["Extract the records for urgent appointments from both clinics.", ["filter for urgent visits at each site"], ["collect more records"]],
  ["Convert the waiting times into a common unit.", ["multiply hours by 60 to give minutes", "divide minutes by 60 to give hours"], ["calculate the mean"]]],
 "Credit selection of the relevant records and a change that makes their values comparable.",
 "Select urgent appointment records at both clinics. Multiply the times in hours by 60 so that every waiting time is in minutes.",
 "Extraction chooses which data to use. Transformation changes how those data are represented.",
 "Converting units cannot correct the inclusion of routine appointments.", "Which records belong in the comparison? What would make their values comparable?");
calculate("attendance-upper-bound", "5.1.2", "apply", "Interpreting incomplete attendance records",
 "A service booked 50 appointments. It recorded 32 as attended and 12 as missed. The rest have no recorded outcome. Calculate the highest possible attendance percentage for all 50 appointments.",
 76, "%", ["50 − 32 − 12 = 6 unknown outcomes.", "At most 32 + 6 = 38 appointments were attended.", "38 ÷ 50 × 100 = 76%."],
 [[64, "64% counts confirmed attendance only. Some unknown outcomes could also be attendances."], [100, "Twelve appointments are known to have been missed."]],
 "The upper bound assumes every appointment with a missing outcome was attended. It is a limit on what the records allow.",
 "A blank establishes neither attendance nor absence.", "Which outcomes are certain, and which might add to the attendance count?");
written("use-demand-forecast", "5.1.2", "apply", 2, "case", "Using a forecast to plan care",
 "A clinic forecasts 48 appointments next Monday. It has 40 slots and can offer an extra session of ten slots. Explain how prescriptive analytics could use the forecast to guide a decision.",
 [["The clinic could open the extra session.", ["use some of the extra capacity to meet the expected shortfall"], ["predict 48 appointments"]],
  ["The forecast exceeds capacity by eight slots, which the extra session could cover.", ["50 slots would be enough if demand matches the forecast"], ["some people might attend"]]],
 "Credit a feasible decision linked to the forecast and capacity.",
 "Open the extra session. Demand is forecast to exceed capacity by eight appointments, and ten extra slots would cover that shortfall.",
 "The forecast estimates demand. Prescriptive analytics uses that estimate and the available options to recommend an action.",
 "Forecast demand is uncertain. Opening extra slots does not guarantee that they will all be used.", "How does the forecast compare with the slots already available?");

/* ---------- Calculate ---------- */
calculate("mean-sigfig", "4.1.calculations", "apply", "A mean to 2 significant figures", "A patient’s blood glucose readings are 5.8, 7.4, 6.6, 8.9 and 7.1 mmol/L.\n\nCalculate the mean. Round it to 2 significant figures.",
 7.2, "mmol/L", ["Mean = ⟦35.8|5⟧", "= 7.16, which is 7.2 mmol/L to 2 significant figures"],
 [[7.16, "The mean is correct. Now round it to 2 significant figures."], [7.1, "The next digit is 6, so round up."], [35.8, "This is the total. Divide it by the number of readings."], [7, "This has 1 significant figure. Keep two digits."]],
 "Add the five readings, and divide by 5. Then round only the final answer.", "Read the last part of the question again before you write the answer. It often says how to round.", "What is the total? How many readings are there?");
calculate("infection-fall", "4.1.calculations", "apply", "A percentage decrease in infections", "A hospital had 84 wound infections in one year. After a hand-washing campaign, it had 57 in the next year.\n\nCalculate the percentage decrease. Round it to 2 significant figures.",
 32, "%", ["Decrease = 84 − 57 = 27", "⟦27|84⟧ × 100% = 32.1%, which is 32% to 2 significant figures"],
 [[47, "This divides by 57. Divide by the starting value, 84."], [68, "This is the percentage that remains. Use the change."], [27, "This is the decrease in the number of infections. Change it into a percentage of 84."], [32.1, "The calculation is correct. Now round it to 2 significant figures."], [32.14, "The calculation is correct. Now round it to 2 significant figures."]],
 "Divide the change by the starting value.", "Do not divide by the final value. The starting value is the number before the campaign.", "How many fewer infections were there? Divide this by the first number.");
calculate("one-in-eighty", "4.1.calculations", "apply", "Using ‘1 in 80’", "In a screening programme, 1 in 80 men has an abdominal aortic aneurysm (example data). The programme screens 14,400 men.\n\nCalculate how many of these men are likely to have an aneurysm.",
 180, "men", ["⟦1|80⟧ × 14,400 = 180 men"],
 [[1152000, "This multiplies by 80. The answer cannot be more than 14,400."], [11520, "This is 80% of the men. ‘1 in 80’ means divide by 80."], [14320, "This subtracts 80. ‘1 in 80’ means divide by 80."]],
 "‘1 in 80’ is the fraction 1 divided by 80.", "‘1 in 80’ is not 80%.", "How many groups of 80 are there in 14,400?");
calculate("clear-zone-area", "2.1.plates", "apply", "The area of a clear zone", "The clear zone around an antibiotic disc has a diameter of 24 mm.\n\nArea = π × r²\n\nUse π = 3.14 to calculate the area. Give your answer to the nearest whole number.",
 452, "mm²", ["Radius = half of 24 mm = 12 mm", "Area = π × r² = 3.14 × 12 × 12 = 452 mm²"],
 [[1809, "This uses the diameter, 24. The equation needs the radius."], [1808.64, "This uses the diameter, 24. The equation needs the radius."], [37.68, "This uses 3.14 × 12. The equation has r², so use 12 × 12."], [38, "This uses 3.14 × 12. The equation has r², so use 12 × 12."], [75, "This multiplies the diameter by π. The equation has r²."], [75.36, "This multiplies the diameter by π. The equation has r²."]],
 "Halve the diameter first. Then multiply the radius by itself.", "The equation uses the radius, not the diameter.", "What is half of 24? Multiply it by itself.", { tolerance: 1 });
calculate("cell-ratio", "4.1.calculations", "apply", "A surface area to volume ratio", "A B cell is a sphere with a radius of 4 µm. Its volume is 268 µm³.\n\nSurface area = 4 × π × r²\n\nUse π = 3.14. Find the ratio of surface area to volume, and write the missing number: ___ : 1",
 0.75, "", ["4 × 3.14 × 4 × 4 = 201 µm²", "⟦201|268⟧ = 0.75, so the ratio is 0.75 : 1"],
 [[1.33, "This divides the volume by the surface area. Divide the surface area by the volume."], [201, "This is the surface area. Now divide it by the volume."], [0.19, "This leaves out r². Multiply by 4 × 4."], [3, "This is not a ratio of surface area to volume. Divide the surface area by the volume."]],
 "Calculate the surface area, and then divide it by the volume.", "The order matters. ‘Surface area to volume’ means surface area divided by volume.", "Calculate the surface area first. Which number do you divide by?", { tolerance: 0.01 });

/* Questions that were already in the bank, in the same style and with one point for each mark, join the list. */
var byId = {};
bank.questions.forEach(function (q) { byId[q.id] = q; });
var existing = {
 "f171-practitioner-roles": [2, "outline", "The roles of two doctors"],
 "health-ethics-data-v3": [2, "outline", "Protecting patients’ information"],
 "f171-wearable-records-v3": [2, "outline", "Wearable devices: a benefit and a limitation"],
 "health-copd-v3": [2, "describe", "How smoking leads to COPD"],
 "f171-malaria-anaemia": [2, "describe", "How malaria causes anaemia"],
 "f171-skin-barrier-v3": [2, "describe", "Why a cut can become infected"],
 "f171-remission-explain": [3, "describe", "Remission and cure"]
};
Object.keys(existing).forEach(function (id) {
 var q = byId[id], e = existing[id];
 if (!q || !q.markPoints || q.markPoints.length !== e[0]) return;
 q.tariff = e[0]; q.listGroup = e[1]; q.listTitle = e[2]; q.tariffNote = "one for each point.";
});

/* Marks for the older written questions, set in the same way as for F170. The marks are ours, not OCR's. They are marked unlisted, so the 1- to 4-mark page does not grow.
   [marks, how they are shared, points needed] is given where the question asks for fewer or more things than there are points. */
var olderShares = {
 "lp-f171-pkd-daily": [2, "any two of these effects."],
 "lp-f171-cf-daily": [2, "any two of these effects."],
 "lp-f171-hernia-advice": [2, "any two of these effects."],
 "lp-f171-parkinsons-daily": [2, "any two of these effects."],
 "lp-f171-room-changes": [2, "any two of these changes, each with its reason."],
 "lp-f171-ot-home": [2, "any two of these changes, each with its reason."],
 "lp-f171-school-trial": [2, "any two of these weaknesses."],
 "f171-prevention-aims": [3, "one for each aim (two), and one for the reason.", 2],
 "p-f171-local-systemic-challenge": [4, "any four of these points."]
};
[
 "health-screening",
 "health-therapy-eval",
 "f171-transplant-immunosuppression",
 "f171-vaccine-live",
 "visual-f171-cuff-odd",
 "visual-f171-antibody-change",
 "f171-hearing-study-design",
 "lp-f171-road-asthma",
 "lp-f171-herd-school",
 "lp-f171-mnd-impact",
 "lp-f171-crohns-impact",
 "lp-f171-dialysis-impact",
 "lp-f171-sickle-pain",
 "lp-f171-cancer-escape",
 "lp-f171-snake-bite",
 "lp-f171-low-but-steady",
 "lp-f171-pkd-daily",
 "lp-f171-exercise-and-medicine",
 "lp-f171-room-changes",
 "lp-f171-waiting-room",
 "lp-f171-two-risks",
 "lp-f171-cf-daily",
 "lp-f171-office-measures",
 "lp-f171-mask-farm",
 "lp-f171-diet-support",
 "lp-f171-frail-patient",
 "lp-f171-school-trial",
 "lp-f171-diet-claim",
 "lp-f171-exercise-claim",
 "lp-f171-two-antibodies",
 "lp-f171-drugs-and-cancer",
 "lp-f171-same-weight-now",
 "lp-f171-choose-plan",
 "lp-f171-aaa-screening",
 "lp-f171-hernia-advice",
 "lp-f171-hiatus-evening",
 "lp-f171-why-biopsy",
 "lp-f171-parkinsons-daily",
 "lp-f171-two-kidney-routes",
 "lp-f171-clinic-average",
 "lp-f171-ot-home",
 "lp-f171-early-cancer",
 "lp-f171-herd-baby",
 "health-antibiotic-control-v3",
 "health-bp-repeat-v3",
 "health-immunisation-v3",
 "health-screening-v2",
 "health-review-charts-v3",
 "f171-transplant-immunosuppression-v2",
 "f171-vaccine-mrna-v3",
 "f171-vaccine-live-v2",
 "f171-monitoring-repeats-v3",
 "f171-pkd-physiology-v3",
 "f171-malaria-anaemia-v2",
 "f171-chronic-asthma-monitor-v3",
 "f171-antigen-antibody-complex-v3",
 "p-health-sign-symptom-challenge",
 "p-f171-pkd-physiology-challenge",
 "p-health-copd-challenge",
 "p-f171-tb-transmission-challenge",
 "p-f171-malaria-anaemia-challenge",
 "p-health-antibiotic-control-challenge",
 "p-health-parkinsons-therapy-challenge",
 "p-f171-vaccination-prevention-challenge",
 "p-f171-antigen-antibody-complex-challenge",
 "p-f171-transplant-immunosuppression-challenge",
 "p-f171-vaccine-types-challenge",
 "p-health-bp-repeat-challenge",
 "p-f171-monitoring-repeats-challenge",
 "p-f171-wearable-records-challenge",
 "p-f171-analytics-process-challenge",
 "p-f171-research-designs-challenge",
 "p-health-ethics-data-challenge",
 "f171-cast-selection",
 "f171-cast-selection-v2",
 "f171-cast-selection-v3",
 "p-f171-cast-selection-challenge",
 "f171-local-systemic",
 "f171-local-systemic-v2",
 "f171-local-systemic-v3",
 "p-f171-local-systemic-challenge",
 "f171-treatment-prevention",
 "f171-treatment-prevention-v2",
 "f171-treatment-prevention-v3",
 "p-f171-treatment-prevention-challenge",
 "var-f171-who-apply",
 "var-f171-copd-impact",
 "var-f171-fungal-prevention",
 "var-f171-fasciolosis-evidence",
 "var-f171-hydatid-scan",
 "var-f171-employer-request",
 "var2-f171-second-infection",
 "var2-f171-bmi-limit",
 "var3-f171-chemo-written",
 "var3-f171-koch-limit",
 "var3-f171-dialysis-management",
 "var3-f171-screening-vaccination",
 "var3-f171-booster-written",
 "var3-f171-trend-decision",
 "f171-causes-multiple",
 "f171-polypharmacy-review-case",
 "f171-therapy-levels-explain",
 "f171-therapy-choice-case",
 "f171-prevention-aims",
 "f171-campaign-evaluate-case",
 "f171-booster-explain",
 "f171-vaccine-choice-case",
 "f171-diagnosis-team-case",
 "f171-ra-management-case"
].forEach(function (id) {
 var q = byId[id], e = olderShares[id];
 if (!q || q.tariff || q.marks) return;
 q.unlisted = true;
 q.tariff = e ? e[0] : q.markPoints ? Math.min(q.markPoints.length, 4) : 1;
 if (q.markPoints) q.tariffNote = e ? e[1] : "one for each point.";
 if (e && e[2]) q.needPoints = e[2];
});

/* Scenario flashcards moved into written questions (31 December 2026). */
written("baby-review", "2.3", "apply", 3, "case", "A routine baby review",
 "At a baby’s routine review, a parent asks about feeding and vaccinations. Outline three ways that the visit can help this family.",
 [["The health visitor can listen to the parent's concerns and give advice about feeding.", ["support with feeding"], ["the visit is helpful"]],
  ["The health visitor can give information about vaccinations so that the parent can make a decision.", ["answer questions about vaccines"], ["the baby is vaccinated (without information for the parent)"]],
  ["The health visitor can check the baby's growth and development and arrange more help if needed.", ["measure weight and length and refer if there is a concern"], ["a check-up (without saying what is checked)"]]],
 "one for each way of helping.",
 "The health visitor can listen to the parent's worries and give advice about feeding. They can explain what each vaccination protects against. They can also check the baby's growth and development, and refer the family if there is a concern.",
 "A review supports the parent as well as checking the baby.",
 "A routine review is not only a list of measurements.",
 "What did the parent come to ask about?");
written("meal-plan-cost", "2.3", "apply", 3, "case", "A meal plan that costs too much",
 "A man cannot afford a main food in his dietitian’s meal plan. Explain how counselling could help him to follow the plan.",
 [["The professional listens to find out what he can afford and what he likes to eat.", ["ask about his circumstances and preferences"], ["tell him to try harder"]],
  ["Together they choose a cheaper food that gives similar nutrients.", ["agree an affordable alternative that meets the same need"], ["remove the food without replacing it"]],
  ["They agree a realistic plan and review it later.", ["set a goal he can manage and arrange a follow-up"], ["give him a leaflet"]]],
 "one for finding the problem, one for the change and one for the follow-up.",
 "The dietitian listens to find out what he can afford and likes. They agree a cheaper food with similar nutrients. They set a realistic plan and meet again to see how it is going.",
 "Counselling is a two-way talk. It makes the advice fit the person's life.",
 "Advice that a person cannot follow does not help, however correct it is.",
 "What does the dietitian need to find out first?");
written("acid-medicine-hernia", "2.2", "apply", 3, "case", "Two measures for a hiatus hernia",
 "A man with a hiatus hernia has heartburn after large late meals. He is advised to eat smaller, earlier meals and to take an acid-reducing medicine. Explain how each helps, and state one limit.",
 [["A smaller, earlier meal means that the stomach is less full when he lies down, so less of its contents move into the oesophagus.", ["less reflux when he goes to bed"], ["food is healthier"]],
  ["The medicine reduces the acid in the stomach, so the contents that do move up irritate the oesophagus less.", ["less acidic contents cause less heartburn"], ["it stops the pain (without mentioning acid)"]],
  ["Neither measure moves the stomach back or repairs the hernia.", ["the hernia is still there"], ["it may not work (without saying why)"]]],
 "one for each measure and one for the limit.",
 "Eating a smaller meal earlier leaves less in the stomach at bedtime, so reflux is less likely. The medicine lowers the acid, so reflux irritates the oesophagus less. The hernia itself is not repaired.",
 "One measure changes how much moves up. The other changes what moves up.",
 "Feeling better does not show that the hernia has gone.",
 "Which measure changes the amount of reflux, and which changes the acid?");
written("noise-controls", "4.2.1", "apply", 3, "case", "Hearing loss in a factory",
 "Tests show worse hearing in several workers near loud machines. The factory arranges follow-up for each one. Explain why it should also check its noise controls.",
 [["Several workers in the same noisy area have changed, so the cause may be something that they share at work.", ["a pattern in a group suggests a shared exposure"], ["noise is bad"]],
  ["Checking the controls, such as machine covers and ear protection, can protect workers who are still exposed.", ["prevent more hearing loss in others"], ["treat the workers who have hearing loss"]],
  ["Follow-up of each worker is still needed, because the pattern does not prove the cause of each person's change.", ["each worker may have a different cause"], ["the tests may be wrong (with no reason)"]]],
 "one for the pattern, one for protection and one for the limit of the pattern.",
 "Several workers in the same noisy area have worse hearing, which suggests a shared cause. Checking covers and ear protection can stop more damage. Each worker still needs follow-up, because other things can also affect hearing.",
 "Screening a group can point to a problem in the workplace as well as in one person.",
 "A follow-up helps one worker. It does not make the workplace safer.",
 "What do these workers have in common?");
written("evening-glucose", "4.2.1", "apply", 3, "case", "High readings in the evening",
 "A woman with diabetes records high blood glucose estimates in the evening on several days. Explain how her diabetes clinic could use this pattern.",
 [["The clinic compares the readings with her meals, activity and medicine at those times.", ["look at what happened before the high readings"], ["look at the readings"]],
  ["The clinic can change her management plan if the information supports a change.", ["review the dose, the timing or the diet with her"], ["give more medicine (with no review)"]],
  ["The clinic arranges a follow-up to see whether the evening readings improve.", ["keep recording and check again"], ["the diabetes is cured"]]],
 "one for finding out why, one for acting and one for checking.",
 "The clinic compares the high readings with what she ate, how active she was and when she took her medicine. It reviews her plan with her. It then checks later readings to see whether the change helped.",
 "A repeated pattern is a reason to look for a cause. The timing alone does not show the cause.",
 "A high reading does not by itself show that the medicine has failed.",
 "What else was happening in the evening?");
written("sensor-gap-strip", "4.2.2", "stretch", 3, "case", "A gap in the glucose record",
 "A glucose sensor stopped recording overnight. A morning urine strip shows no glucose. A trainee says, ‘His blood glucose stayed steady.’ Explain why this conclusion is not justified.",
 [["The sensor made no record, so the blood glucose levels during that night are unknown.", ["there are no readings for the night"], ["the sensor is unreliable"]],
  ["The urine strip tests one sample, so it cannot show how blood glucose changed over time.", ["one test gives no pattern"], ["strips are inaccurate (with no reason)"]],
  ["Glucose usually appears in urine only when blood glucose is high, so a negative strip cannot rule out a low level.", ["a negative strip does not show a low blood glucose"], ["negative means normal"]]],
 "one for the gap, one for the single sample and one for what a negative result cannot show.",
 "The sensor recorded nothing that night, so the levels are unknown. The strip tests one sample and cannot show changes over time. A negative result also cannot show that his blood glucose did not fall too low.",
 "Missing data stays missing. A different test taken later cannot fill it in.",
 "No glucose in urine does not mean that blood glucose stayed normal.",
 "What can one sample, taken in the morning, tell you about the night?");
written("diary-and-das28", "4.2.2", "apply", 3, "case", "A diary and a disease score",
 "A clinic scores Ari’s rheumatoid arthritis with DAS28 at appointments. Ari records his morning stiffness daily. Explain what each method shows, and state one limit of the diary alone.",
 [["The diary shows how his stiffness changes from day to day between appointments.", ["it records symptoms at home"], ["it is useful"]],
  ["The DAS28 score measures disease activity at the appointment, using several findings.", ["it combines joint examination, a blood result and the patient's rating"], ["it is more accurate"]],
  ["The diary records one reported symptom, with no examination of the joints, so it cannot give the disease activity score.", ["stiffness alone does not show how active the disease is"], ["he might forget (without linking to what it cannot show)"]]],
 "one for each method and one for the limit.",
 "The diary shows daily changes in stiffness between visits. DAS28 measures disease activity at a visit using several findings. The diary alone records one symptom and cannot show swelling or blood results.",
 "The two methods answer different questions, so the clinic can use them together.",
 "A symptom diary is evidence, but it is not a disease activity score.",
 "Which method can be used every day, and which includes an examination?");
})();
