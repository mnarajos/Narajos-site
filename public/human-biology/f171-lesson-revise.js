/* Revise questions for the 15 F171 lessons that had fewer than four of their own (24 December 2026).
   A lesson with at least four opens its own set when a student presses Revise (topicPracticeScope in companion.js). Before, these lessons opened
   the set for a whole section or topic, or one single question. Each question can be answered from its lesson. Contexts and numbers are our own.
   Load after lesson-points-revise.js, which has the builders. Hints and sentence starters: scaffolds-f170-f171.js. */
(function(){
"use strict";
var kit=window.KeystoneRevisePointKit;
if(!kit)return;
var s=kit.s,n=kit.n,match=kit.match,order=kit.order,sort=kit.sort,w=kit.w;
kit.add([
/* ---------- 1.2.1 Motor neurone disease and Parkinson's disease ---------- */
sort("f171-mnd-parkinsons","1.2.1.movement","core","Sort each feature by the disease that it fits best.",["Motor neurone disease","Parkinson’s disease"],
 [["Motor neurones stop working",0],["Muscles waste away",0],["Fewer signals reach the muscles",0],["Cells that release dopamine are lost",1],["A hand shakes while it is at rest",1],["It is difficult to start a movement",1]],
 "Motor neurone disease: motor neurones stop working, fewer signals reach the muscles, muscles waste away. Parkinson’s disease: cells that release dopamine are lost, a hand shakes at rest, it is difficult to start a movement.",
 "In motor neurone disease, the neurones that go to the muscles stop working. In Parkinson’s disease, the problem is in part of the brain.","Both diseases affect movement, but different neurones are lost.","Which disease affects the neurones that go to the muscles? Which one affects dopamine in the brain?"),
order("f171-mnd-chain","1.2.1.movement","core","Put these changes in motor neurone disease in order.",["Motor neurones stop working","Fewer signals reach the muscles of the hand","The muscles contract less often","The muscles waste and become weak","It is hard to hold a cup"],
 "A muscle needs signals from motor neurones. If it is not used, it wastes.","The disease starts in the neurones, not in the muscles.","Which cells change first: the neurones or the muscles?"),
s("f171-mnd-breathing","1.2.1.movement","core","Why can motor neurone disease make breathing difficult?","Fewer signals reach the breathing muscles.",
 [["The walls of the alveoli break down.","This happens in COPD. The lungs are not damaged in motor neurone disease."],["Thick mucus blocks the airways.","This happens in cystic fibrosis."],["The blood contains less haemoglobin.","This happens in iron-deficiency anaemia."]],
 "Fewer signals reach the breathing muscles.","The diaphragm and the muscles between the ribs need signals from motor neurones. With fewer signals, they become weak.","The lungs can be healthy. The muscles that move the chest are weak.","What makes the chest move when a person breathes in?"),
s("f171-tremor-sign","1.2.1.movement","apply","A nurse sees that a man’s hand shakes while it rests on his lap. He tells her that he feels stiff in the morning. Which statement is correct?","The tremor is a sign and the stiffness is a symptom.",
 [["The tremor is a symptom and the stiffness is a sign.","This is the wrong way round. Which one did the nurse see?"],["The tremor and the stiffness are both signs.","The nurse did not see the stiffness. The man told her about it."],["The tremor and the stiffness are both symptoms.","The nurse saw the tremor herself."]],
 "The tremor is a sign and the stiffness is a symptom.","Another person can see or measure a sign. The patient feels a symptom and reports it.","The words do not tell you which is which. Ask who noticed the change.","What did the nurse see? What did the man tell her?"),
w("f171-mnd-impact","1.2.1.movement","apply","Ines has motor neurone disease. She can no longer dress or cook without help.\n\nOutline one effect on Ines, one effect on her family and one effect on society.",
 [["Ines: she is less independent, because her muscles are too weak to dress or cook.",["she may have to stop work, because she cannot use her hands","she may feel low because she needs help"],["she is weak"]],
  ["Family: her relatives may work fewer hours so that they can care for her.",["less money or more stress for the family, because they give care"],["it affects her family"]],
  ["Society: more money is needed for her care, such as home carers and equipment.",["the health service needs more staff for her care","her employer loses a skilled worker"],["it costs money (without saying what for)"]]],
 "Ines is less independent, because her muscles are too weak to dress or cook. Her relatives may work fewer hours so that they can care for her. Society pays more for her care, such as home carers and equipment.",
 "Give a different effect for each group, and give a reason for each one.","‘It affects her family’ repeats the question. Say what changes for them.","Think about daily tasks, then about who gives the care, and then about who pays for it."),

/* ---------- 1.2.1 Abdominal aortic aneurysm and hypertension ---------- */
s("f171-aaa-meaning","1.2.1.aorta","core","What is an abdominal aortic aneurysm?","A weak part of the aorta wall that has widened.",
 [["A clot of blood that has blocked the aorta.","A clot blocks a blood vessel. An aneurysm is a change in the wall."],["A part of the aorta that has become narrow.","An aneurysm makes the aorta wider, not narrower."],["A hole in the wall between the ventricles.","This is a ventricular septal defect. It is in the heart."]],
 "A weak part of the aorta wall that has widened.","Blood pressure pushes the weak part of the wall outwards.","An aneurysm is not a blockage. Blood can still flow through it.","Is the aorta wider or narrower at an aneurysm?"),
order("f171-aaa-rupture","1.2.1.aorta","apply","Put these events in order to show how an aneurysm can cause death.",["Blood pushes on a weak part of the aorta wall","The weak part becomes wider","The wall tears","Blood is lost quickly inside the abdomen","The brain and other organs get too little oxygen"],
 "The blood that is lost cannot carry oxygen to the organs.","The widening is often present for years without symptoms. The tear is the emergency.","What happens to the wall first? What does the loss of blood cause?"),
s("f171-bp-no-symptoms","1.2.1.aorta","apply","A man takes medicine for hypertension. He feels well, so he wants to stop. Which reply from his nurse is best?","High blood pressure can harm your arteries without symptoms.",
 [["You feel well, so your blood pressure must be normal.","Hypertension usually has no symptoms, so feeling well does not show this."],["The medicine has cured your hypertension, so you can stop.","The medicine lowers his blood pressure while he takes it. It is not a cure."],["Hypertension harms the arteries only when it causes pain.","The harm happens over years, usually without pain."]],
 "High blood pressure can harm your arteries without symptoms.","A person cannot feel hypertension. It must be measured.","No symptoms does not mean no harm.","Can a person feel high blood pressure?"),
sort("f171-aorta-or-pressure","1.2.1.aorta","core","What does each result tell a doctor about? Sort the results.",["The width of the aorta","The pressure of the blood"],
 [["An ultrasound scan of the abdomen",0],["A result of 4.2 cm",0],["An increase of 3 mm in six months",0],["A reading from a cuff on the arm",1],["A result of 148/92 mmHg",1]],
 "The width of the aorta: the ultrasound scan, 4.2 cm, the increase of 3 mm. The pressure of the blood: the reading from a cuff, 148/92 mmHg.",
 "A scan shows the size of the aorta. A cuff measures the pressure in an artery.","A high pressure does not prove that there is an aneurysm. A wide aorta does not prove that the pressure is high.","Look at the units. Which unit is used for length, and which one for pressure?"),

/* ---------- 1.2.1 Crohn's disease and hiatus hernia ---------- */
s("f171-crohns-where","1.2.1.digestive","core","Where does Crohn’s disease cause inflammation?","In the lining of the gut.",
 [["In the lining of the joints.","This happens in rheumatoid arthritis."],["In the filters of the kidneys.","This happens in nephritis."],["In the airways of the lungs.","This happens in asthma."]],
 "In the lining of the gut.","An abnormal immune response causes inflammation in parts of the digestive tract.","Many diseases cause inflammation. The place is different in each one.","Which organ system does Crohn’s disease affect?"),
sort("f171-crohns-hiatus","1.2.1.digestive","core","Sort each feature by the disease that it fits.",["Crohn’s disease","Hiatus hernia"],
 [["An abnormal immune response inflames the gut",0],["The patient has diarrhoea",0],["Fewer nutrients are absorbed",0],["Part of the stomach moves up through the diaphragm",1],["The patient has heartburn after meals",1],["The patient has a sour taste in the mouth",1]],
 "Crohn’s disease: inflammation affects the gut, diarrhoea, fewer nutrients are absorbed. Hiatus hernia: part of the stomach moves up, heartburn after meals, a sour taste.",
 "Crohn’s disease affects absorption in the intestine. A hiatus hernia lets acid move up into the oesophagus.","Both diseases can cause pain, but the pain is in different places and has different causes.","Which features are caused by acid from the stomach?"),
order("f171-crohns-tired","1.2.1.digestive","apply","During a Crohn’s flare, a patient has to use the toilet at night. Put the steps in order to explain one possible cause of daytime tiredness.",["Inflammation in the bowel flares up","Urgent diarrhoea develops","The patient wakes to use the toilet","Their sleep is interrupted repeatedly","They feel tired the next day"],
 "Repeated waking can reduce the amount of restful sleep.","Fatigue has several possible causes. In this case the timing of symptoms supports sleep disruption.","What happens between the bowel symptom and tiredness the following day?"),
w("f171-crohns-impact","1.2.1.digestive","apply","Kofi is 15 and has Crohn’s disease. When it gets worse, he has pain and often needs the toilet.\n\nState one effect on Kofi and one effect on his family.",
 [["Kofi: he may miss lessons, because he has pain or needs the toilet.",["he may stop playing sport or going out with friends, because he needs to be near a toilet","he may feel embarrassed at school, because he often leaves the classroom"],["he is in pain (from the question)"]],
  ["Family: a parent may take time off work to go to hospital with him.",["the family plan journeys around places with a toilet","the family change their meals, because some foods make it worse"],["they are worried"]]],
 "Kofi may miss lessons, because he has pain or needs the toilet. A parent may take time off work to go to hospital with him.",
 "Use the details in the question. Then add what they lead to.","Pain and diarrhoea are symptoms. The question asks for the effect on his life.","What would be difficult for Kofi on a school day? Who takes him to his appointments?"),

/* ---------- 1.2.1 Nephritis and polycystic kidney disease ---------- */
s("f171-nephritis-meaning","1.2.1.renal","core","What is nephritis?","Inflammation of the kidneys.",
 [["Cysts that grow in the kidneys.","This is polycystic kidney disease."],["Hard stones in the kidneys.","These are kidney stones."],["An infection of the bladder.","The bladder is not part of the kidney."]],
 "Inflammation of the kidneys.","‘Neph’ means kidney and ‘itis’ means inflammation.","The ending ‘itis’ means inflammation, not always infection.","Which other words end in ‘itis’? What do they have in common?"),
sort("f171-nephritis-pkd","1.2.1.renal","core","Sort each feature by the disease that it fits best.",["Nephritis","Polycystic kidney disease"],
 [["The filters of the kidney are inflamed",0],["Protein leaks into the urine",0],["Most patients inherited a faulty allele",1],["Sacs of fluid grow in the kidneys",1],["The kidneys become much larger",1]],
 "Nephritis: the filters are inflamed, protein leaks into the urine. Polycystic kidney disease: inherited faulty allele, sacs of fluid, larger kidneys.",
 "Nephritis is inflammation. In polycystic kidney disease, cysts damage the working tissue.","Both diseases can stop the kidneys from working well, but the first change is different.","A cyst is a sac of fluid. Which disease has this word in its name?"),
order("f171-pkd-chain","1.2.1.renal","core","Put these changes in polycystic kidney disease in order.",["A person inherits a faulty allele","Cysts form and grow in the kidneys","The cysts damage the working tissue","The kidneys remove less urea from the blood","The person needs dialysis"],
 "Dialysis does some of the work of the kidneys. It does not remove the cysts.","The allele is present from birth, but the kidneys can work well for many years.","What is present from birth? What does the damage stop the kidneys from doing?"),
s("f171-nephritis-swelling","1.2.1.renal","apply","A girl with nephritis has swollen ankles. Which explanation fits?","Her kidneys remove less salt and water, so fluid builds up.",
 [["Cysts in her kidneys leak fluid, and it moves down to her legs.","Cysts form in polycystic kidney disease, and they do not leak into the legs."],["Her joints are inflamed because her immune system attacks them.","This happens in rheumatoid arthritis."],["Her bones are soft, so her ankles become wider.","Soft bones are found in rickets."]],
 "Her kidneys remove less salt and water, so fluid builds up.","The inflamed filters let less water and salt leave the blood. The extra fluid moves into the tissues.","The swelling is fluid in the tissues. It is not inflammation of the ankles.","What do healthy kidneys remove from the blood besides urea?"),
w("f171-dialysis-impact","1.2.1.renal","apply","Leah has polycystic kidney disease. She now has dialysis in hospital three times a week. Each session lasts four hours.\n\nState one effect on Leah and one effect on her family.",
 [["Leah: she has less time for work or for friends, because the sessions take 12 hours a week.",["she cannot easily go on holiday, because she needs a dialysis machine","she may be tired after a session, so she does less"],["she goes to hospital (from the question)"]],
  ["Family: a relative may lose time at work, because he or she takes Leah to hospital.",["relatives do more of the jobs at home, because Leah is away or tired"],["it is hard for them"]]],
 "Leah has less time for work or for friends, because the sessions take 12 hours a week. A relative may lose time at work, because he or she takes Leah to hospital.",
 "Use the numbers in the question: three sessions of four hours are 12 hours a week.","Say what the time in hospital leads to. Do not only repeat that she goes there.","How many hours a week does Leah spend in hospital? What can she not do in that time?"),

/* ---------- 1.2.1 Cystic fibrosis, sickle cell anaemia and iron-deficiency anaemia ---------- */
match("f171-oxygen-match","1.2.1.oxygen","core","Match each disease to what goes wrong in the body.",[["Cystic fibrosis","Thick mucus blocks tubes in the lungs and pancreas"],["Sickle cell anaemia","Blood cells become rigid and block small vessels"],["Iron-deficiency anaemia","The body makes too little haemoglobin"],["COPD","The walls of the alveoli break down"]],
 "All four diseases can make a person breathless, but the problem is at a different stage.","Anaemia is a problem with the blood. It is not a problem with the lungs.","For each disease, ask: is the problem in the airways, the alveoli or the blood?"),
s("f171-cf-underweight","1.2.1.oxygen","apply","A boy with cystic fibrosis eats well but is underweight. Which explanation fits?","Mucus blocks the ducts of his pancreas, so he digests less food.",
 [["Mucus fills his stomach, so there is less space for food.","The question says that he eats well. The mucus blocks narrow tubes, such as the ducts of the pancreas."],["His immune system attacks his gut, so the lining is inflamed.","This happens in Crohn’s disease."],["His red blood cells are rigid, so they cannot carry food.","Rigid red blood cells are found in sickle cell anaemia. Food is carried in the plasma."]],
 "Mucus blocks the ducts of his pancreas, so he digests less food.","The pancreas makes digestive enzymes. If they cannot reach the small intestine, less food is digested and absorbed.","Cystic fibrosis affects the pancreas as well as the lungs.","Which organ sends enzymes into the small intestine?"),
order("f171-iron-chain","1.2.1.oxygen","core","Put these steps in order to explain why too little iron makes a person tired.",["The diet contains too little iron","The body makes less haemoglobin","The blood carries less oxygen","Aerobic respiration in the muscles slows down","The person feels tired"],
 "Iron is part of haemoglobin, and haemoglobin carries oxygen.","The lungs work normally. The problem is in the blood.","What does the body need iron for? What does that substance carry?"),
s("f171-anaemia-diet","1.2.1.oxygen","core","A patient has eaten very little iron for several months. Which condition could this contribute to?","Iron-deficiency anaemia",
 [["Sickle cell anaemia","This is inherited. A diet does not change the faulty allele."],["Cystic fibrosis","This is inherited. A special diet helps, but it does not correct the cause."],["Polycystic kidney disease","Most patients inherit a faulty allele. A diet does not change it."]],
 "Iron-deficiency anaemia","Too little dietary iron can limit haemoglobin production. Blood loss can also deplete iron stores, so finding iron-deficiency anaemia alone does not establish the cause.","Both types of anaemia make a person tired, but their causes are different.","Which substance does the body need to make haemoglobin?"),
w("f171-iron-walk","1.2.1.oxygen","apply","Nia has iron-deficiency anaemia. She feels comfortable sitting on the bus but tires climbing the hill home. Explain why the same blood condition affects her more during the climb.",
 [["Iron deficiency limits haemoglobin production, reducing the oxygen carried per unit volume of blood.",["Less haemoglobin is available to carry oxygen to the muscles."],["Her blood has no oxygen."]],
  ["Climbing increases the muscles’ energy demand. Limited oxygen delivery can restrict aerobic respiration, so the muscles tire more readily.",["At rest the lower oxygen demand may still be met; during exercise it may exceed the oxygen supply."],["The hill is tiring, without linking demand to oxygen delivery."]]],
 "With less haemoglobin, each volume of blood can carry less oxygen. Climbing increases the energy her muscles need. Oxygen delivery may then limit aerobic respiration, so she tires sooner than at rest.",
 "Link the change in blood to the greater demand during the climb.","The haemoglobin concentration need not change between sitting and climbing. The muscles’ demand changes.","What changes when Nia starts to climb? What stays the same about her blood?"),
w("f171-sickle-pain","1.2.1.oxygen","apply","Sam has sickle cell anaemia. Sometimes she has sudden, strong pain in her legs.\n\nExplain why.",
 [["Some of her red blood cells become rigid and sickle-shaped.",["her haemoglobin makes the red blood cells change shape"],["she has bad blood"]],
  ["They get stuck in small blood vessels and block them.",["blood flow in the legs is reduced"],["they block her heart"]],
  ["The tissue in her legs gets too little oxygen, and this causes pain.",["less oxygen reaches the muscles or bones of her legs"],["there is less oxygen in the air that she breathes"]]],
 "Some of her red blood cells become rigid and sickle-shaped. They get stuck in small blood vessels and block them. The tissue in her legs gets too little oxygen, and this causes pain.",
 "Link three steps: the shape of the cells, the blocked vessels and the lack of oxygen.","The pain is caused by blocked vessels. The tiredness is caused by having too few red blood cells.","What shape are the cells? What can this shape do in a narrow tube?"),

/* ---------- 1.2.1 Multiple sclerosis, rheumatoid arthritis, melanoma and rickets ---------- */
match("f171-tissues-match","1.2.1.tissues","core","Match each disease to the change in the tissue.",[["Multiple sclerosis","The myelin around axons is damaged"],["Rheumatoid arthritis","The lining of the joints is inflamed"],["Melanoma","Pigment cells in the skin divide without control"],["Rickets","Growing bones contain too little calcium"]],
 "Name the tissue first: nerve, joint, skin or bone. Then say what changes.","Two of these diseases are autoimmune: multiple sclerosis and rheumatoid arthritis.","Which tissue does each disease affect?"),
s("f171-ra-jar","1.2.1.tissues","apply","A woman has rheumatoid arthritis in her hands. Which effect on her daily life fits this disease?","Opening a jar is hard, because her finger joints are stiff and painful.",
 [["Climbing stairs is hard, because the walls of her alveoli have broken down.","This happens in COPD."],["Reading is hard, because the damaged myelin slows signals from her eyes.","This can happen in multiple sclerosis."],["Walking is hard, because her leg bones are soft and have become curved.","This happens in rickets."]],
 "Opening a jar is hard, because her finger joints are stiff and painful.","The lining of the joints is inflamed. This causes pain, stiffness and swelling.","A good answer links the task to the tissue that is damaged.","Which part of the hand is inflamed in this disease?"),
order("f171-melanoma-chain","1.2.1.tissues","core","Put these steps in the development of melanoma in order.",["The DNA of a pigment cell in the skin changes","The cell divides without control","A mole grows and changes shape or colour","Cancer cells enter a lymph vessel","New tumours grow in other organs"],
 "Melanoma is easier to treat before the cells spread, so a mole that changes needs a check.","A mole that changes is a sign that needs a check. It is not proof of cancer.","Which change happens inside one cell? Which change can be seen on the skin?"),

/* ---------- 1.2.1 Hiatus hernia ---------- */
order("f171-hiatus-chain","1.2.1.hiatus","core","Put these steps in order to show how a hiatus hernia can cause heartburn.",["Part of the stomach moves up through the diaphragm","The barrier at the top of the stomach becomes weaker","Acid moves up into the oesophagus","The acid irritates the lining of the oesophagus","The person feels a burning pain in the chest"],
 "The oesophagus does not have the thick mucus that protects the stomach.","The pain is called heartburn, but it does not come from the heart.","What normally keeps acid in the stomach?"),
s("f171-hiatus-silent","1.2.1.hiatus","apply","A scan shows that a man has a hiatus hernia. He has never had heartburn. Which statement is correct?","A hiatus hernia does not always cause symptoms.",
 [["The scan must be from another patient.","Some people with a hiatus hernia have no symptoms, so the scan can be correct."],["He must have Crohn’s disease and not a hernia.","The scan shows a hernia. Crohn’s disease affects the lining of the gut."],["Heartburn is a sign, so only a doctor can see it.","Heartburn is a symptom. The patient feels it and reports it."]],
 "A hiatus hernia does not always cause symptoms.","The scan shows where the stomach is. Only the patient can report heartburn.","A change in structure does not always cause a symptom.","Does every patient with this hernia have reflux?"),

/* ---------- 1.2.1 Hodgkin lymphoma ---------- */
s("f171-hodgkin-tissue","1.2.1.hodgkin","core","In which tissue does Hodgkin lymphoma begin?","Lymphatic tissue",
 [["Nervous tissue","Hodgkin lymphoma does not begin in neurones."],["Muscle tissue","Hodgkin lymphoma does not begin in muscles."],["Lung tissue","Enlarged nodes in the chest can press on the airways, but the cancer does not begin in the lung."]],
 "Lymphatic tissue","The cancer cells collect in lymph nodes, so the nodes become larger.","The name gives a clue: ‘lymphoma’ is a cancer of the lymphatic system.","Look at the first part of the word ‘lymphoma’."),
sort("f171-hodgkin-signs","1.2.1.hodgkin","core","A patient has Hodgkin lymphoma. Sort each finding: is it a sign or a symptom?",["Sign","Symptom"],
 [["A lump that the doctor can feel in the neck",0],["A temperature of 38.4 °C",0],["A loss of 6 kg, measured on scales",0],["Feeling tired all day",1],["Feeling breathless on the stairs",1]],
 "Signs: the lump, the temperature of 38.4 °C, the loss of 6 kg. Symptoms: feeling tired, feeling breathless.",
 "A sign can be seen, felt or measured by another person. A symptom is what the patient feels.","A finding with a number is a measurement, so it is a sign.","Which findings can the doctor check without asking the patient?"),
order("f171-hodgkin-diagnosis","1.2.1.hodgkin","apply","Put these steps in the diagnosis of Hodgkin lymphoma in order.",["A patient finds a painless lump in her neck","A doctor examines the lump","A sample of the lymph node is taken (a biopsy)","A pathologist looks at the cells with a microscope","The patient starts treatment"],
 "The cells in the sample show whether the lump is lymphoma.","A lump can have other causes, such as an infection. So the cells are checked before treatment starts.","What evidence do doctors need before they treat a cancer?"),

/* ---------- 1.3.1 COVID-19 and HIV ---------- */
sort("f171-virus-routes","1.3.1.viruses","core","Which virus can spread in each way? Sort the routes.",["SARS-CoV-2 (COVID-19)","HIV"],
 [["A cough in a crowded room",0],["Breathing the air in a room with closed windows",0],["Sex without a condom",1],["Sharing a needle",1],["From a mother to her baby during birth",1]],
 "SARS-CoV-2: a cough in a crowded room, breathing the air in a room with closed windows. HIV: sex without a condom, sharing a needle, from a mother to her baby during birth.",
 "SARS-CoV-2 spreads in droplets and in the air. HIV spreads in some body fluids, such as blood.","HIV does not spread in the air or in saliva.","Which virus is found in blood and other body fluids?"),
s("f171-hiv-aids","1.3.1.viruses","core","What is the difference between HIV and AIDS?","HIV is a virus. AIDS is a late stage of the infection.",
 [["HIV is a bacterium. AIDS is the virus that it carries.","HIV is a virus: the V stands for virus."],["HIV is an early symptom. AIDS is the virus that causes it.","HIV is not a symptom. Think about what the letter V stands for."],["HIV and AIDS are two names for the same illness.","A person can have HIV for many years and never have AIDS."]],
 "HIV is a virus. AIDS is a late stage of the infection.","Without treatment, HIV can damage the immune system so much that the person gets serious infections. This stage is AIDS.","A person with HIV does not always have AIDS. Treatment can prevent it.","Which one is the pathogen?"),
s("f171-undetectable","1.3.1.viruses","apply","A woman with HIV takes her medicine every day, and tests can no longer detect the virus in her blood. What does this mean for her partner?","She does not pass on HIV to him through sex.",
 [["He cannot catch HIV, because she is now cured.","The virus is still in some of her cells, so she must continue to take the medicine."],["He could still catch HIV if they share a cup.","HIV does not spread in saliva."],["He is now immune to HIV and needs no protection.","Her medicine does not change his immune system."]],
 "She does not pass on HIV to him through sex.","The medicine keeps the amount of virus very low. If she stops, it can rise again.","‘Undetectable’ does not mean ‘cured’.","What does the medicine do to the amount of virus in the blood?"),

/* ---------- 1.3.1 Thrush and histoplasmosis ---------- */
s("f171-barn-dust","1.3.1.fungi","apply","A man sweeps old bird droppings out of a barn. Two weeks later he has a cough and a fever. Tests show histoplasmosis. How did he get it?","He breathed in spores from the dust.",
 [["Yeast that lives on his skin moved into his lungs.","This describes Candida. Histoplasma comes from the environment."],["He caught it from another person who has it.","Histoplasmosis does not normally spread from person to person."],["A tick in the barn bit him and passed it on.","Ticks can carry the bacterium that causes Lyme disease."]],
 "He breathed in spores from the dust.","Histoplasma is a fungus. Its spores can be in soil or dust that contains bird or bat droppings.","The droppings do not cause the disease. The fungus in them does.","What did he put into the air when he swept?"),

/* ---------- 2.1 Dietary programmes ---------- */
match("f171-diet-reasons","2.1.diet","core","Match each condition to the reason for a dietary programme.",[["Iron-deficiency anaemia","To replace a missing nutrient"],["Type 2 diabetes","To keep blood glucose steady"],["COPD with weight loss","To give more energy for breathing"],["An operation in six weeks","To prepare the body for surgery"]],
 "A dietary programme always has a reason. The reason depends on the patient.","A dietary programme is not only for people who want to lose weight.","What does each patient need: a nutrient, steady glucose, more energy or preparation?"),
s("f171-diet-not-working","2.1.diet","apply","A dietitian gives a man with type 2 diabetes a meal plan. After three months, his blood glucose is still high. Which reason could explain this?","He could not afford the food in the plan.",
 [["Diet has no effect on blood glucose.","Carbohydrate in food is digested to glucose, so diet does have an effect."],["The plan has already cured his diabetes.","If this were true, his blood glucose would not be high."],["Type 2 diabetes can be treated only with insulin.","Many people with type 2 diabetes are first treated with diet and exercise."]],
 "He could not afford the food in the plan.","A plan works only if the patient can follow it. Cost, time and taste can make this difficult.","A plan that does not work is not always a bad plan. Find out if the patient could follow it.","Think about what the man must do every day to follow the plan."),
s("f171-diet-before-surgery","2.1.diet","core","An underweight patient has a high-energy meal plan for six weeks before an operation. What is the reason for the plan?","It prepares her body for the operation.",
 [["It means that she no longer needs the operation.","A meal plan supports other treatment. It does not replace the operation."],["It kills bacteria that could infect the wound.","Food does not kill the bacteria on the skin or in the operating theatre."],["It keeps her weight the same until the operation.","She is underweight, so the plan should help her to gain weight."]],
 "It prepares her body for the operation.","A patient who is well fed usually heals better after an operation.","A dietary programme can be part of a treatment plan, even when the disease is not caused by diet.","Which problem does this patient have before the operation?"),

/* ---------- 2.2 Exercise and cognitive therapy ---------- */
sort("f171-exercise-cognitive","2.2.therapies","core","Sort each benefit by the therapy that gives it.",["Exercise","Cognitive therapy"],
 [["Stronger muscles",0],["Better balance",0],["Joints that move more easily",0],["Fewer unhelpful thoughts",1],["Ways to cope with worry",1],["Strategies for memory",1]],
 "Exercise: stronger muscles, better balance, joints that move more easily. Cognitive therapy: fewer unhelpful thoughts, ways to cope with worry, strategies for memory.",
 "Exercise helps the body to move. Cognitive therapy helps a person to think and cope.","Both therapies manage a disease. Neither one removes it.","‘Cognitive’ means to do with thinking."),
s("f171-exercise-not-cure","2.2.therapies","apply","After three months of exercise classes, a woman with Parkinson’s disease walks more steadily. She thinks that she is cured. Which reply is best?","Exercise has improved her balance, but she still has the disease.",
 [["Exercise has replaced the neurones that she had lost.","Exercise does not replace the lost neurones."],["Her diagnosis was wrong, because this disease never improves.","The movement of a patient can improve with therapy. The diagnosis can still be correct."],["Exercise has no effect, so she walks better only by chance.","Exercise can improve balance and strength in Parkinson’s disease."]],
 "Exercise has improved her balance, but she still has the disease.","Exercise manages the effects of the disease. The cells that release dopamine are still lost.","A patient can feel better and still have the disease.","Which cells are lost in this disease? Can exercise replace them?"),

/* ---------- 3.2.1 Cancer and clinical immunology ---------- */
s("f171-immunodeficiency-cancer","3.2.1.cancer","core","Why does an immunodeficiency increase the risk of some cancers?","Fewer abnormal cells are found and destroyed.",
 [["Pathogens change into new cancer cells.","Cancer cells are the body’s own cells. They are not pathogens."],["The body makes too many antibodies.","In many immunodeficiencies, the body makes too few antibodies."],["The person’s cells cannot divide.","Cancer cells divide without control."]],
 "Fewer abnormal cells are found and destroyed.","A healthy immune system can destroy some abnormal cells before they form a tumour.","The immune system does not only fight pathogens.","What can the immune system do to an abnormal cell?"),
s("f171-white-cell-count","3.2.1.cancer","apply","A patient gets many infections. A laboratory counts each type of white blood cell in his blood. What can the result show?","Which part of his immune response is weak.",
 [["Which organ in his body has a tumour.","A cell count does not show where a tumour is. A scan can show this."],["How much oxygen his blood can carry.","Red blood cells carry oxygen. This test counts white blood cells."],["Which vaccine will cure his infections.","A vaccine prevents a disease. It does not cure an infection."]],
 "Which part of his immune response is weak.","For example, a low number of B cells means that he makes fewer antibodies.","White blood cells are not all the same. Each type has its own function.","What do the different types of white blood cell do?"),
w("f171-cancer-escape","3.2.1.cancer","apply","The immune system can destroy some abnormal cells.\n\nExplain why it may not destroy a cancer cell, and what can happen next.",
 [["The cancer cell comes from the body’s own cells, so it can look like a normal cell.",["its antigens are similar to those of a normal cell"],["it hides"]],
  ["The immune system does not recognise it as abnormal, so it does not destroy it.",["there is no strong immune response"],["the immune system is lazy or slow"]],
  ["The cell continues to divide and can form a tumour.",["more and more cancer cells are made"],["the person gets ill"]]],
 "The cancer cell comes from the body’s own cells, so it can look like a normal cell. The immune system does not recognise it as abnormal, so it does not destroy it. The cell continues to divide and can form a tumour.",
 "Write about recognition first, and then about what the cell does.","A cancer cell is not a pathogen that enters the body. It is one of the body’s own cells.","How does the immune system tell ‘self’ from ‘non-self’? Which one is a cancer cell?"),

/* ---------- 4.2.1 Growth charts ---------- */
n("f171-percentile-number","4.2.1.growth","apply","A boy’s weight is on the 85th percentile. In a group of 200 boys of the same age, how many are likely to weigh less than he does?",170,"boys",
 "On the 85th percentile, 85 in every 100 boys weigh less. In a group of 200 this is twice as many.",[[85,"This is the number in a group of 100 boys. How many boys are in this group?"],[30,"This is the number who weigh more than he does."],[15,"This is the number in every 100 who weigh more."]],
 "The 85th percentile is not a mark out of 100. It compares the boy with other boys.","How many in every 100 boys weigh less? How many groups of 100 are there?"),

/* ---------- 5.2 Research methods ---------- */
sort("f171-qual-quant","5.2.method","core","Sort each piece of evidence.",["Qualitative","Quantitative"],
 [["What a patient says about her pain",0],["Why people miss appointments, in their own words",0],["How a nurse describes a busy ward",0],["The number of missed appointments each week",1],["The grip strength of 40 patients",1],["The percentage of patients who are over 65",1]],
 "Qualitative: what a patient says about her pain, why people miss appointments in their own words, how a nurse describes a busy ward. Quantitative: the number of missed appointments, grip strength, the percentage over 65.",
 "Qualitative evidence describes experiences in words. Quantitative evidence is numbers.","Both kinds are useful. Numbers show how much, and words can show why.","Which pieces of evidence are numbers?"),
match("f171-research-types","5.2.method","core","Match each type of research to an example.",[["Clinical","Following the recovery of patients on one ward"],["Epidemiological","Comparing how common asthma is in two cities"],["Experimental","Changing one factor and comparing the results"],["Qualitative","Asking patients to describe their experience"]],
 "A study can be more than one type. For example, a trial of a new splint is clinical and experimental.","Epidemiology is about patterns of disease in populations, not only about epidemics.","Which example is about whole populations? In which example does the researcher change something?"),
w("f171-rehab-design","5.2.method","apply","A team records walking distances for patients attending their usual rehabilitation sessions. Later, the team assigns patients to two different exercise programmes and compares their walking distances.\n\nExplain why both studies are clinical but only the second is experimental.",
 [["Both investigate an outcome of patient care: how far patients can walk during rehabilitation.",["both study patients’ physical function in the context of treatment"],["both collect numbers"]],
  ["In the first study the team observes usual care without changing it.",["the team records what already happens"],["the first study uses patients"]],
  ["In the second the team deliberately varies the exercise programme and compares the outcome.",["the researchers choose which programme each group receives, then measure walking distance"],["there are two groups"]]],
 "Both studies examine walking ability in patients receiving rehabilitation. The first records outcomes during usual care. In the second, the team changes which exercise programme patients receive to see whether walking distance differs.",
 "The clinical label describes the care being studied. The experimental label also requires a deliberate change by the researchers.",
 "Measuring walking distance or comparing groups alone does not make a study experimental.",
 "Who decides which programme the patients receive in each study?"),
w("f171-survey-pattern","5.2.method","apply","In a district survey, 24 of 120 children and 30 of 300 adults have eczema.\n\nCompare how common eczema was in the two groups surveyed. Explain why this is an example of epidemiological research.",
 [["20% of the children surveyed and 10% of the adults surveyed had eczema.",["one in five children and one in ten adults"],["24 children and 30 adults without accounting for group size"]],
  ["Eczema was twice as common among the children surveyed.",["a larger proportion of children had eczema","the proportion was 10 percentage points higher among children"],["more adults had eczema without comparing proportions"]],
  ["The survey investigates the pattern of a condition across groups of people.",["it compares the frequency of eczema by age group"],["it is about disease without mentioning a population pattern"]]],
 "Among those surveyed, 24 ÷ 120 = 20% of children and 30 ÷ 300 = 10% of adults had eczema. The proportion was twice as high in children. Comparing disease frequency across population groups is epidemiological research.",
 "Use each group's own size as the denominator. The comparison describes the people surveyed.",
 "A group can contain more cases simply because it contains more people.",
 "Which total belongs with each case count?"),
s("f171-not-feasible","5.2.method","apply","One nurse has two months to find out if a new medicine prevents strokes over ten years. Why is this study not feasible?","There is too little time and too few staff.",
 [["It is not possible to count strokes.","Strokes can be counted from hospital records."],["The study would need a control group.","Many studies have a control group. That does not make a study impossible."],["Medicines cannot prevent strokes.","This is the question that the study asks. Some medicines do lower the risk."]],
 "There is too little time and too few staff.","A feasible study can be done with the time, the money and the staff that the team has.","A good question is not enough. The team must be able to collect the evidence.","Compare the time that she has with the time that the question needs.")
]);
})();
