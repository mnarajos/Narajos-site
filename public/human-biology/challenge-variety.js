/* Varied-format questions, batch V1 (9 December 2026).
   Original questions mapped to OCR Human Biology specification v8 (October 2026).
   Target: sections that relied most on single-answer choice or had few questions
   (F171 1.1, 1.2, 1.3, 5.3; F170 1.1, 4.2), and register rows marked "remains open".
   Each item records the register row it samples ("register") and, for apply and
   stretch items, the CRAS dimension(s) raised compared with core practice ("cras").
   CRAS is used qualitatively to order demand, not as a measured difficulty.
   Load after progressions.js and before challenge.js. */
(function(){
"use strict";
var bank=window.KeystoneHumanChallenges;
if(!bank||!Array.isArray(bank.questions))return;
var additions=[

/* ---------- F171 1.1 Health, disease and medical terms ---------- */
{
 id:"var-f171-sign-symptom-sort",unit:"f171",area:1,section:"1.1",type:"sort",level:"core",
 register:"1.1-r04",
 stem:"Sort each finding. A sign can be seen or measured by someone else. A symptom is felt and reported by the patient.",
 groups:["Sign","Symptom"],
 rows:[["A measured temperature of 38.9 °C",0],["Feeling tired all the time",1],["A red rash on the arm",0],["A headache",1],["A blood pressure reading of 160/100 mmHg",0],["Feeling sick (nausea)",1]],
 model:"Signs: temperature reading, rash, blood pressure reading. Symptoms: tiredness, headache, nausea.",
 explain:"Signs are observed or measured by another person. Symptoms are experienced by the patient, so we only know about them because the patient reports them.",
 misconception:"A symptom is not less real than a sign. It is simply reported by the patient rather than observed by someone else.",
 hintCue:"Ask: could a nurse see or measure this without the patient telling them?"
},
{
 id:"var-f171-health-aspects-sort",unit:"f171",area:1,section:"1.1",type:"sort",level:"core",
 register:"1.1-r02",
 stem:"Which aspect of health does each statement describe most directly?",
 groups:["Physical","Mental","Social"],
 rows:[["Gets out of breath climbing stairs",0],["Feels anxious most days",1],["Has stopped meeting friends",2],["Has a broken wrist",0],["Has lost interest in hobbies and feels low",1],["Can no longer take part in team activities at college",2]],
 model:"Physical: breathlessness, broken wrist. Mental: anxiety, low mood. Social: not meeting friends, not taking part in team activities.",
 explain:"Physical health is about how the body works. Mental health is about thoughts and feelings. Social health concerns relationships and participation. A broken wrist can affect all three aspects: the injury is physical, missing team practice affects participation, and the person may feel frustrated.",
 misconception:"Missing a group activity tells us about participation. Ask how the person feels before drawing a conclusion about their mood.",
 hintCue:"Is the statement about the body, about feelings, or about other people and activities?"
},
{
 id:"var-f171-medical-terms-match",unit:"f171",area:1,section:"1.1",type:"match",level:"core",
 register:"1.1-r03",
 stem:"Match each medical term to its meaning.",
 pairs:[["Sign","Something another person can observe or measure"],["Symptom","Something the patient feels and reports"],["Syndrome","A group of signs and symptoms that occur together"],["Condition","A broad term for a state of health"]],
 model:"Sign → observed or measured; symptom → felt and reported; syndrome → group of signs and symptoms that occur together; condition → broad term for a state of health.",
 explain:"These terms describe different things. A syndrome names a pattern of features. Disease and disorder can be used to mean the same thing.",
 misconception:"Naming a syndrome does not mean its cause has been found.",
 hintCue:"Which term describes a pattern of several features rather than one finding?"
},
{
 id:"var-f171-syndrome-best",unit:"f171",area:1,section:"1.1",type:"best",level:"apply",
 register:"1.1-r03",cras:"Abstractness: reason about what a medical term does and does not tell us.",
 stem:"A doctor's note says a patient has a syndrome. Which conclusion is justified, and why?",
 options:["A recognised pattern of signs and symptoms is present","The cause of the illness has now been identified by tests","The illness is infectious and could spread to others","The illness is inherited from one or both parents"],
 correct:0,
 reasons:["A syndrome names features that occur together; its cause may be unknown","A syndrome is named only after the gene that causes it has been found","A syndrome is a group of symptoms that is always caused by one pathogen","A syndrome is diagnosed only after a laboratory test confirms its cause"],
 reasonCorrect:0,
 model:"A recognised pattern of signs and symptoms is present; a syndrome is named from features that occur together, and its cause may be unknown.",
 explain:"The word syndrome describes a pattern. Some syndromes have known causes and some do not, so the word alone does not tell us the cause.",
 misconception:"A syndrome is not automatically genetic or infectious.",
 hintCue:"What does the word syndrome describe: the cause, or the pattern of features?"
},
{
 id:"var-f171-who-apply",unit:"f171",area:1,section:"1.1",type:"written",level:"apply",
 register:"1.1-r01, 1.1-r02",cras:"Abstractness: apply the WHO definition to an unfamiliar person.",
 stem:"Sam has type 1 diabetes that is well controlled. Sam works full time and plays in a band. Use the WHO definition to explain how healthy Sam is.",
 markPoints:["The WHO definition includes physical, mental and social wellbeing, not just the absence of disease.","Work and the band show participation in social activities; they do not establish Sam's social or mental wellbeing.","Sam has a physical condition that needs ongoing management.","So Sam can have good health in some aspects while living with a condition."],
 model:"WHO health includes physical, mental and social wellbeing, not only the absence of disease. Sam participates in work and a band, but these activities alone do not establish good social or mental wellbeing. We would need information about Sam's experience and feelings. Diabetes requires ongoing management. Sam may have good wellbeing while living with a condition, but the information does not establish wellbeing across all three aspects.",
 explain:"The WHO definition describes an ideal across three aspects. A person with a long-term condition can still have good wellbeing in other aspects.",
 misconception:"Having a condition does not mean a person is simply 'unhealthy' in every way.",
 hintCue:"Look at each of the three aspects of health in turn."
},

/* ---------- F171 1.2 Non-communicable disease ---------- */
{
 id:"var-f171-cause-type-sort",unit:"f171",area:1,section:"1.2.1",type:"sort",level:"core",
 register:"1.2.1-r11, r12, r15, r16, r17, r18",
 stem:"Sort each disease by its main cause.",
 groups:["Inherited","Autoimmune","Lack of a nutrient"],
 rows:[["Cystic fibrosis",0],["Sickle cell anaemia",0],["Rheumatoid arthritis",1],["Multiple sclerosis",1],["Rickets",2],["Iron-deficiency anaemia",2]],
 model:"Inherited: cystic fibrosis, sickle cell anaemia. Autoimmune: rheumatoid arthritis, multiple sclerosis. Lack of a nutrient: rickets, iron-deficiency anaemia.",
 explain:"Inherited diseases come from alleles passed on by parents. In autoimmune disease the immune system attacks the body's own tissue. Rickets is linked to a lack of vitamin D or calcium; iron-deficiency anaemia to a lack of iron.",
 misconception:"Sickle cell anaemia and iron-deficiency anaemia have different causes, even though both are called anaemia.",
 hintCue:"Is the cause passed on by parents, the immune system attacking the body, or something missing from the diet?"
},
{
 id:"var-f171-disease-mechanism-match",unit:"f171",area:1,section:"1.2.1",type:"match",level:"core",
 register:"1.2.1-r01 to r11",
 stem:"Match each disease to what goes wrong in the body.",
 pairs:[["Multiple sclerosis","Myelin around neurones in the brain and spinal cord is damaged"],["Parkinson's disease","Neurones that release dopamine are lost"],["Asthma","Airways become inflamed and narrow"],["Aortic aneurysm","A weakened artery wall bulges outwards"],["Crohn's disease","Parts of the digestive tract wall become inflamed"]],
 model:"MS → myelin damaged; Parkinson's → dopamine neurones lost; asthma → airways inflamed and narrow; aortic aneurysm → weak artery wall bulges; Crohn's → digestive tract wall inflamed.",
 explain:"Knowing the tissue affected helps explain the signs and symptoms: nerve diseases affect movement or sensation, airway diseases affect breathing.",
 misconception:"MS and Parkinson's both affect the nervous system, but by different mechanisms.",
 hintCue:"Start with the two diseases that affect the airways or blood vessels, then sort the nervous system ones."
},
{
 id:"var-f171-asthma-order",unit:"f171",area:1,section:"1.2.1",type:"order",level:"apply",
 register:"1.2.1-r05",cras:"Complexity: link several steps into one causal chain.",
 stem:"Put the events of an asthma attack in order.",
 items:["A trigger such as pollen or polluted air is breathed in","The airway lining becomes inflamed and smooth muscle around the bronchioles contracts","The airways narrow","Less air reaches the alveoli","The person wheezes and feels short of breath"],
 model:"Trigger breathed in → inflammation and muscle contraction → airways narrow → less air reaches alveoli → wheeze and breathlessness.",
 explain:"Each step causes the next. The narrowing of the airways explains both the wheeze and the shortness of breath.",
 misconception:"In asthma the alveoli are not destroyed; the problem is narrowing of the airways.",
 hintCue:"Start with what enters the airways and finish with what the person notices."
},
{
 id:"var-f171-hypertension-risk-multi",unit:"f171",area:1,section:"1.2.2",type:"multi",level:"core",
 register:"1.2.2-r01, r03, r08",
 stem:"Select THREE factors that increase the risk of hypertension.",
 options:["Obesity","A high-salt diet","Physical inactivity","Low iron intake","Breathing in pollen"],
 correct:[0,1,2],
 model:"Obesity; a high-salt diet; physical inactivity.",
 explain:"Hypertension is multifactorial: several lifestyle factors add to the risk. Low iron intake is linked to anaemia, and pollen is an asthma trigger.",
 misconception:"A risk factor increases the chance of disease; it does not guarantee it.",
 hintCue:"Which choices affect body mass, blood volume or how hard the heart and arteries work?"
},
{
 id:"var-f171-copd-impact",unit:"f171",area:1,section:"1.2.1",type:"written",level:"stretch",
 register:"1.2.1-r06, 1.2.1-r20",cras:"Complexity and Resources: link the disease to three levels of effect without a list being given.",
 stem:"Outline one effect of COPD on the person, one effect on their family and one effect on wider society.",
 markPoints:["Person: breathlessness limits activity, work or independence.","Family: relatives may become carers or lose income.","Society: costs to the NHS, such as treatment and hospital admissions, or lost working days."],
 model:"The person becomes breathless, so daily activities and work become difficult. Family members may need to care for them and may lose income. Society pays for NHS treatment and hospital admissions and loses working days.",
 explain:"Effects spread outwards from the individual. A strong answer links each effect back to the breathlessness caused by damaged airways and alveoli.",
 misconception:"Effects on society are not just 'people feel sad'; they include costs and services.",
 hintCue:"Start with what COPD does to breathing, then think who else is affected."
},

/* ---------- F171 1.3.1 Causes and transmission ---------- */
{
 id:"var-f171-pathogen-group-sort",unit:"f171",area:1,section:"1.3.1",type:"sort",level:"core",
 register:"1.3.1-r01 to r04",
 stem:"Sort each disease by the type of organism that causes it.",
 groups:["Virus","Bacterium","Fungus","Protozoan"],
 rows:[["HIV/AIDS",0],["COVID-19",0],["Lyme disease",1],["MRSA infection",1],["Histoplasmosis",2],["Candidiasis (thrush)",2],["Malaria",3],["Toxoplasmosis",3]],
 model:"Virus: HIV/AIDS, COVID-19. Bacterium: Lyme disease, MRSA. Fungus: histoplasmosis, candidiasis. Protozoan: malaria, toxoplasmosis.",
 explain:"Knowing the type of organism matters because treatments differ: antibiotics act on bacteria, not on viruses, fungi or protozoa.",
 misconception:"Malaria is spread by mosquitoes, but the mosquito is the vector, not the cause. The cause is a protozoan.",
 hintCue:"Two diseases in each group. Start with the ones you are most sure of."
},
{
 id:"var-f171-parasite-group-sort",unit:"f171",area:1,section:"1.3.1",type:"sort",level:"core",
 register:"1.3.1-r05",
 stem:"Sort each parasite into its group.",
 groups:["Fluke","Tapeworm","Ectoparasite"],
 rows:[["A flat, leaf-shaped worm that lives in the bile ducts of the liver",0],["The worm that causes fasciolosis after eating contaminated watercress",0],["A worm whose larvae form fluid-filled cysts in hydatid disease",1],["Echinococcus, spread in dog faeces",1],["A head louse",2],["A tick feeding on the skin",2]],
 model:"Fluke: liver fluke, cause of fasciolosis. Tapeworm: hydatid larvae, Echinococcus. Ectoparasite: head louse, tick.",
 explain:"Flukes and tapeworms are worms that live inside the body. Ectoparasites live on the outside of the body.",
 misconception:"A tick is an ectoparasite, but it can also act as a vector for a bacterium, as in Lyme disease.",
 hintCue:"Ecto- means outside. Which parasites live on the body rather than in it?"
},
{
 id:"var-f171-route-sort",unit:"f171",area:1,section:"1.3.1",type:"sort",level:"apply",
 register:"1.3.1-r07",cras:"Complexity: three routes to tell apart, with the same pathogen in two groups.",
 stem:"Sort each example by how the infection is passed on.",
 groups:["Vector","Blood","Mother to baby"],
 rows:[["Malaria passed on by a mosquito bite",0],["Lyme disease passed on by a tick bite",0],["HIV passed on by sharing needles",1],["Infection after a transfusion of unscreened donated blood",1],["HIV passed from mother to baby during birth",2],["Toxoplasma crossing the placenta during pregnancy",2]],
 model:"Vector: mosquito, tick. Blood: shared needles, unscreened transfusion. Mother to baby: HIV at birth, Toxoplasma across the placenta.",
 explain:"A vector is another organism that carries the pathogen. Blood routes move infected blood directly into another person. The two mother-to-baby examples differ in timing. One occurs during pregnancy and the other during birth. Perinatal refers to the period around birth.",
 misconception:"The same pathogen can have more than one route: HIV appears in two groups.",
 hintCue:"Is another animal involved? Is blood moved between people? Is it passed from mother to baby?"
},
{
 id:"var-f171-portal-match",unit:"f171",area:1,section:"1.3.1",type:"match",level:"core",
 register:"1.3.1-r08",
 stem:"Match each example to the portal of entry the pathogen uses.",
 pairs:[["Breathing in Histoplasma spores from dust","Respiratory tract"],["Eating undercooked meat containing Toxoplasma","Gastrointestinal tract"],["MRSA entering a surgical wound","Broken skin"],["HIV passed on during unprotected sex","Lining of the genital tract"]],
 model:"Spores → respiratory tract; undercooked meat → gastrointestinal tract; wound → broken skin; unprotected sex → genital tract lining.",
 explain:"The portal of entry is where the pathogen gets into the body. The route is how it travels there. They are linked but are not the same thing.",
 misconception:"Intact skin is a good barrier, so many skin infections need a break in the skin.",
 hintCue:"Follow the pathogen: through the nose and mouth, the gut, the skin or a body lining?"
},
{
 id:"var-f171-hydatid-order",unit:"f171",area:1,section:"1.3.1",type:"order",level:"apply",
 register:"1.3.1-r05, 1.2.2-r10",cras:"Complexity: link the tapeworm's route to where cysts form.",
 stem:"Put these stages of hydatid disease in order.",
 items:["Tapeworm eggs leave an infected dog in its faeces","The eggs contaminate soil, fur or hands","A person swallows the eggs","Larvae hatch in the gut and travel in the blood","Larvae form fluid-filled cysts in the liver or lungs"],
 model:"Eggs in dog faeces → contaminate soil, fur or hands → swallowed → larvae travel in blood → cysts form in liver or lungs.",
 explain:"People are infected by swallowing eggs, not by eating the dog's tapeworm. This is why handwashing after handling dogs matters on farms.",
 misconception:"The cysts are larvae, not adult tapeworms. Adult worms live in the dog's gut.",
 hintCue:"Start where the eggs come from and finish where the person is harmed."
},
{
 id:"var-f171-fungal-prevention",unit:"f171",area:1,section:"1.3.1",type:"written",level:"stretch",
 register:"1.3.1-r03, 1.3.1-r06, 1.3.1-r09",cras:"Abstractness and Strategy: compare two sources of fungal infection and choose a fitting prevention for each.",
 stem:"Candidiasis usually comes from Candida that already lives on the body. Histoplasmosis comes from spores in the environment. Explain why preventing them needs different actions.",
 markPoints:["Candidiasis happens when Candida already present overgrows, for example after antibiotics reduce competing bacteria.","So prevention reduces the conditions that allow overgrowth.","Histoplasma spores are breathed in from soil or bird or bat droppings.","So prevention reduces exposure, for example wearing a mask or damping down dust."],
 model:"Candida already lives on the body, so candidiasis is prevented by avoiding conditions that let it overgrow, such as unnecessary antibiotics. Histoplasma spores are breathed in from contaminated soil or droppings, so histoplasmosis is prevented by reducing exposure, for example with masks or by damping down dust.",
 explain:"Prevention works best when it targets the source and route of a particular infection.",
 misconception:"Avoiding contact with ill people would not prevent either infection well, because neither usually spreads from person to person.",
 hintCue:"For each fungus, ask: where does it come from, and how does it get in?"
},

/* ---------- F171 1.3.2 Signs, symptoms and evidence ---------- */
{
 id:"var-f171-lyme-evidence-sort",unit:"f171",area:1,section:"1.3.2",type:"sort",level:"core",
 register:"1.3.2-r03",
 stem:"A patient may have Lyme disease. Sort each piece of information.",
 groups:["Sign","Symptom","Possible exposure"],
 rows:[["A spreading circular red rash",0],["A measured temperature of 38.2 °C",0],["Aching joints",1],["Feeling very tired",1],["Walked through long grass in an area with ticks",2]],
 model:"Signs: the rash, the measured temperature. Symptoms: aching joints, tiredness. Possible exposure: walking through long grass where ticks live.",
 explain:"Exposure history tells us how infection could have happened. It is useful evidence, but it is neither a sign nor a symptom.",
 misconception:"Tiredness and aching joints are common in many illnesses, so on their own they do not point to Lyme disease.",
 hintCue:"Which item describes what the patient did, rather than what is happening in their body?"
},
{
 id:"var-f171-micro-macro-sort",unit:"f171",area:1,section:"1.3.2",type:"sort",level:"apply",
 register:"1.3.2-r12",cras:"Resources: decide what equipment each finding needs without being told.",
 stem:"Sort each finding by how it is seen.",
 groups:["By eye or on a scan (macroscopic)","With a microscope (microscopic)"],
 rows:[["Plasmodium inside red blood cells on a blood film",1],["A bull's-eye rash on the skin",0],["A liver cyst on an ultrasound scan",0],["Candida cells in a swab sample",1],["White patches inside the mouth",0],["Fluke eggs in a faeces sample",1]],
 model:"Macroscopic: rash, liver cyst on a scan, white patches in the mouth. Microscopic: Plasmodium in blood, Candida cells in a swab, fluke eggs in faeces.",
 explain:"Microscopic describes the scale of the observation. A report can describe what was visible without establishing the cause of the person’s symptoms.",
 misconception:"A scan shows large structures inside the body; it does not need a microscope, so a cyst on a scan is macroscopic.",
 hintCue:"Is the finding big enough to see without magnification?"
},
{
 id:"var-f171-covid-best",unit:"f171",area:1,section:"1.3.2",type:"best",level:"apply",
 register:"1.3.2-r01",cras:"Strategy: judge what the evidence can and cannot show.",
 stem:"A student has a measured fever and a cough. Can we conclude they have COVID-19? Choose the answer and the reason.",
 options:["No, the findings do not identify the cause","Yes, the cough confirms a respiratory virus","Yes, a measured fever confirms SARS-CoV-2","No, because COVID-19 usually does not cause a fever"],
 correct:0,
 reasons:["Fever and cough occur in other infections too, so a test must detect the virus","A cough can be heard by others, so it shows which virus is present","A measured fever is more accurate than a symptom, so it identifies the cause","COVID-19 causes loss of taste and smell instead of a fever or a cough"],
 reasonCorrect:0,
 model:"No, the findings do not identify the cause: fever and cough occur in other infections too, so a test must detect the virus.",
 explain:"Fever and cough are common to many respiratory infections. A test that detects the virus, or part of it, is needed for a confident diagnosis.",
 misconception:"Measuring a sign accurately does not make it specific to one disease.",
 hintCue:"Could another infection cause exactly the same findings?"
},
{
 id:"var-f171-fasciolosis-evidence",unit:"f171",area:1,section:"1.3.2",type:"written",level:"apply",
 register:"1.3.2-r10",cras:"Resources: select the sign from mixed information and judge its limits.",
 stem:"A patient ate wild watercress. They have pain under the right ribs and nausea. A doctor feels an enlarged, tender liver. Identify the finding that is a sign, and explain why it cannot confirm fasciolosis on its own.",
 markPoints:["The enlarged liver is the sign, because the doctor found it by examination (pain and nausea are symptoms).","An enlarged liver has other possible causes, so it is not specific to fasciolosis.","Eating watercress shows possible exposure but does not prove infection.","Diagnosis needs appropriate investigations, such as examination of faeces for eggs or blood tests interpreted with the history and examination."],
 model:"The enlarged liver is a sign because the doctor found it by examination; pain and nausea are symptoms. Many conditions enlarge the liver, and eating watercress only shows possible exposure. Further investigations may include examination of faeces for eggs or blood tests, interpreted alongside the history and examination. Blood tests can provide indirect evidence of infection.",
 explain:"Signs and exposure history guide further investigation. Finding characteristic eggs is direct evidence; appropriate blood tests can provide indirect evidence. A diagnosis does not always require finding the organism itself.",
 misconception:"Pain is not a sign just because the doctor writes it down; it is still reported by the patient.",
 hintCue:"Which finding did the doctor detect, rather than the patient describe?"
},
{
 id:"var-f171-hydatid-scan",unit:"f171",area:1,section:"1.3.2",type:"written",level:"apply",
 register:"1.3.2-r11",tariff:4,listGroup:"sentences",listTitle:"Interpreting a liver scan",tariffNote:"One mark for each relevant point.",
 stem:"A sheep farmer feels well. An ultrasound scan shows a fluid-filled liver cyst. Explain why hydatid disease is possible and why neither the scan nor the person’s occupation confirms it.",
 markPoints:["A liver cyst is an observable sign compatible with hydatid disease.","The job title alone does not establish this person’s exposure history.","A cyst may be present for years without symptoms.","Other conditions can also cause liver cysts."],
 model:"A liver cyst can occur in hydatid disease, and the person may feel well while it grows. Other causes can produce a similar scan finding. Knowing the patient works on a farm does not tell us their individual exposure history.",
 explain:"Interpret the scan, the absence of symptoms and the occupational history separately before combining them.",
 misconception:"A job title is background information. It cannot establish the cause of a lesion.",
 hintCue:"What did the scan actually show?"
},
{
 id:"f171-toxo-evidence",unit:"f171",area:1,section:"1.3.2",catchup:"1.3.1.protozoa",type:"written",level:"apply",
 register:"1.3.2-r09",tariff:3,listGroup:"sentences",listTitle:"Separating signs from reported symptoms",tariffNote:"One mark for each classification and one for qualifying the conclusion.",
 stem:"A clinician notes enlarged lymph nodes. The patient describes tiredness. Explain how the clinician should classify these findings and why they are insufficient to confirm toxoplasmosis.",
 markPoints:["Enlarged lymph nodes are a sign observed on examination.","Tiredness is a symptom experienced and reported by the patient.","Both findings can occur in other conditions, so they do not establish the cause."],
 markNotes:[{accept:["The clinician can detect the enlarged nodes on examination."],notEnough:["Both findings are signs because they appear in the notes."]},{accept:["Only the patient can report how tired they feel."],notEnough:["The clinician wrote it down, so it is a sign."]},{accept:["Another illness could produce the same pair of findings."],notEnough:["It cannot be toxoplasmosis. The evidence leaves that possibility open."]}],
 model:"The enlarged nodes are a sign the clinician observed. Tiredness is a symptom the patient reported. Both can occur in toxoplasmosis and in other illnesses, so this combination cannot confirm the diagnosis.",
 explain:"Classifying a finding explains how the evidence was obtained. Diagnosis also depends on how well it distinguishes between possible causes.",
 misconception:"A finding that fits a condition may fit several others.",
 hintCue:"Who could observe each finding?"
},

/* ---------- F171 5.3 Confidentiality and data sharing ---------- */
{
 id:"var-f171-data-type-sort",unit:"f171",area:5,section:"5.3",type:"sort",level:"core",
 register:"5.3-r03",
 stem:"Each detail comes from a named patient’s record. Sort the details by what they reveal.",
 groups:["Personal detail only","Personal detail about health"],
 rows:[["Home address",0],["Date of birth",0],["Email address",0],["Blood test result",1],["List of current medicines",1],["Diagnosis of asthma",1]],
 model:"The address, date of birth and email are personal details. The test result, medicines and diagnosis also give information about the patient’s health.",
 explain:"All of these are personal data when linked to a named person. Health data is a special category of personal data, so it needs extra protection.",
 misconception:"Health data is not separate from personal data; it is a more sensitive type of it.",
 hintCue:"What can you learn about the patient’s health from this detail alone?"
},
{
 id:"var-f171-sharing-rules-match",unit:"f171",area:5,section:"5.3",type:"match",level:"core",
 register:"5.3-r01, 5.3-r02",
 stem:"Match each safeguard to what it does.",
 pairs:[["Data sharing agreement","Sets out what data two organisations share, why, and how it is protected"],["Professional standards","Rules that staff such as doctors and nurses must follow when handling patient information"],["Confidentiality clause in a contract","Makes keeping patient information private a condition of the job"],["Patient consent","The patient agrees to their information being shared for a stated purpose"]],
 model:"Agreement → what is shared between organisations and how; standards → rules for professionals; contract clause → confidentiality as a job condition; consent → patient agrees to sharing.",
 explain:"Several safeguards work together: the law, contracts, professional standards and agreements between organisations.",
 misconception:"Consent is not permanent permission for any use; it is for a stated purpose.",
 hintCue:"Which safeguard is between two organisations, and which is between an employer and a member of staff?"
},
{
 id:"var-f171-disclosure-multi",unit:"f171",area:5,section:"5.3",type:"multi",level:"apply",
 register:"5.3-r04",cras:"Strategy: judge when the usual rule may be overridden.",
 stem:"Select TWO situations where sharing patient information without consent may be justified.",
 options:["A doctor must report a notifiable disease (one that the law says must be reported) such as TB to public health","Sharing is needed to protect someone from serious harm","A concerned neighbour asks the surgery how the patient is getting on","A journalist asks the hospital for details about a well-known patient"],
 correct:[0,1],
 model:"Reporting a notifiable disease; protecting someone from serious harm.",
 explain:"Confidentiality can be set aside when the law requires it, as with notifiable diseases, or when sharing is needed to prevent serious harm. Curiosity or interest is never enough.",
 misconception:"Being well known does not remove a patient's right to confidentiality.",
 hintCue:"Look for a legal duty or a risk of serious harm."
},
{
 id:"var-f171-employer-request",unit:"f171",area:5,section:"5.3",type:"written",level:"apply",
 register:"5.3-r01, 5.3-r04",cras:"Abstractness: apply confidentiality rules to an everyday request.",
 stem:"A patient's employer phones the GP surgery to ask why the patient has been off work. Explain how the receptionist should respond, and why.",
 markPoints:["The receptionist should not give any health information to the employer.","Staff have a duty of confidentiality, and data protection law protects health data.","No authority to disclose is apparent from this call. The patient could choose to give the employer a fit note.","The employer's request is not a legal requirement and does not involve a risk of serious harm."],
 model:"The receptionist should keep the diagnosis private and avoid confirming whether the person attends the surgery. Staff owe patients a duty of confidentiality. The call gives no authority to disclose and describes no risk of serious harm. The patient could choose to give the employer a fit note.",
 explain:"An employer can ask about absence without being entitled to a diagnosis. A legal requirement to disclose particular information would change what staff should do.",
 misconception:"Being the patient's employer does not give a right to see health information.",
 hintCue:"What authority does this employer’s phone call establish?"
},

/* ---------- F170 1.1 Cells ---------- */
{
 id:"var-f170-organelle-match",unit:"f170",area:1,section:"1.1.3",type:"match",level:"core",
 stem:"Match each organelle to its function.",
 pairs:[["Ribosome","Site of protein synthesis"],["Mitochondrion","Site of aerobic respiration, releasing energy as ATP"],["Golgi apparatus","Modifies and packages proteins"],["Lysosome","Contains digestive enzymes that break down worn-out organelles"],["Nucleus","Contains DNA that controls the cell's activities"]],
 model:"Ribosome → protein synthesis; mitochondrion → aerobic respiration; Golgi → modifies and packages proteins; lysosome → digestive enzymes; nucleus → contains DNA.",
 explain:"Organelles work together: proteins made on ribosomes are packaged by the Golgi, using ATP from mitochondria.",
 misconception:"Mitochondria release energy; they do not make energy.",
 hintCue:"Start with the organelle that holds the genetic material."
},
{
 id:"var-f170-transport-sort",unit:"f170",area:1,section:"1.1.4",type:"sort",level:"core",
 stem:"Sort each process: does it need energy from ATP?",
 groups:["Passive (no ATP needed)","Active (ATP needed)"],
 rows:[["Diffusion of oxygen into a red blood cell",0],["Osmosis of water into a cell",0],["Facilitated diffusion through a channel protein",0],["Moving ions into a cell against their concentration gradient",1],["Exocytosis of insulin from a pancreatic cell",1],["The sodium–potassium pump",1]],
 model:"Passive: diffusion, osmosis, facilitated diffusion. Active: moving ions against a gradient, exocytosis, sodium–potassium pump.",
 explain:"Passive processes move substances down a concentration gradient. Moving against a gradient, or moving vesicles, needs ATP.",
 misconception:"Facilitated diffusion uses proteins but is still passive.",
 hintCue:"Is the substance moving down its gradient on its own, or being moved?"
},
{
 id:"var-f170-mitosis-order",unit:"f170",area:1,section:"1.1.5",type:"order",level:"core",
 stem:"Put the stages of mitosis and cell division in order.",
 items:["Prophase: chromosomes condense and become visible","Metaphase: chromosomes line up at the equator","Anaphase: sister chromatids are pulled to opposite poles","Telophase: nuclear envelopes form around each set of chromosomes","Cytokinesis: the cytoplasm divides to form two cells"],
 model:"Prophase → metaphase → anaphase → telophase → cytokinesis.",
 explain:"The chromosomes are copied before mitosis, in interphase. Mitosis then separates the copies so each new cell gets a complete set.",
 misconception:"DNA is not copied during prophase; it was copied earlier, in S phase of interphase.",
 hintCue:"The chromosomes must line up before they can be pulled apart."
},
{
 id:"var-f170-mitosis-meiosis-sort",unit:"f170",area:1,section:"1.1.5",type:"sort",level:"apply",
 cras:"Complexity: tell apart two processes that share several features.",
 stem:"Sort each statement: mitosis or meiosis?",
 groups:["Mitosis","Meiosis"],
 rows:[["Produces two genetically identical cells",0],["Used for growth and repair",0],["Produces diploid body cells",0],["Produces gametes",1],["Produces cells with half the number of chromosomes",1],["Involves crossing over",1]],
 model:"Mitosis: identical cells, growth and repair, diploid body cells. Meiosis: gametes, half the chromosome number, crossing over.",
 explain:"Mitosis keeps cells the same for growth and repair. Meiosis makes varied haploid gametes, partly through crossing over.",
 misconception:"Meiosis produces four cells, not two, and they are genetically different.",
 hintCue:"Which process makes sperm and eggs?"
},
{
 id:"var-f170-actual-size",unit:"f170",area:1,section:"1.1.2",type:"number",level:"apply",
 cras:"Strategy: rearrange the magnification equation and convert units.",
 stem:"A mitochondrion is 15 mm long in an image. The magnification is ×10 000. Calculate its actual length in µm.",
 correct:1.5,tolerance:0,answerUnit:"µm",
 numberFeedback:[[0.0015,"That is the length in mm. Multiply by 1000 to convert mm to µm."],[150000,"You multiplied. Actual size = ⟦image size|magnification⟧."]],
 model:"1.5 µm",
 explain:"Convert the image size: 15 mm = 15 000 µm. Actual size = ⟦image size|magnification⟧ = ⟦15 000|10 000⟧ = 1.5 µm.",
 misconception:"Divide by the magnification to find the actual size; multiplying makes it bigger.",
 hintCue:"Actual size = ⟦image size|magnification⟧. Change mm into µm first."
},
{
 id:"var-f170-scale-bar",unit:"f170",area:1,section:"1.1.2",type:"number",level:"apply",
 cras:"Resources and Strategy: choose the scale bar as the measurement and decide the method.",
 stem:"On a micrograph, a scale bar labelled 5 µm is 20 mm long. Calculate the magnification of the micrograph.",
 correct:4000,tolerance:0,answerUnit:"×",
 numberFeedback:[[4,"Convert 20 mm to µm before dividing."],[0.00025,"You divided the wrong way round. Magnification = ⟦image size|actual size⟧."]],
 model:"×4000",
 explain:"The scale bar's image size is 20 mm = 20 000 µm and its actual size is 5 µm. Magnification = ⟦20 000|5⟧ = 4000.",
 misconception:"A scale bar works just like any object: measure it on the image and compare with its labelled real size.",
 hintCue:"Treat the scale bar as the object. Its real size is written on it."
},
{
 id:"var-f170-red-cell-water-best",unit:"f170",area:1,section:"1.1.4",type:"best",level:"stretch",
 cras:"Complexity: link osmosis to the lack of a cell wall to explain bursting.",
 stem:"Red blood cells placed in pure water swell and burst. Which explanation is correct, and why?",
 options:["Water moves into the cells by osmosis","Solutes diffuse out of the cells, making them swell","Water is pumped into the cells by active transport","Water moves in, because the cells have fewer solutes than the water"],
 correct:0,
 reasons:["The cytoplasm is more concentrated than pure water, and no cell wall stops swelling","Water always moves from a lower to a higher water concentration across a membrane","Cells use energy from ATP to take in water whenever they are surrounded by it","Phospholipids dissolve in pure water, so the membrane breaks apart and lets water in"],
 reasonCorrect:0,
 model:"Water moves in by osmosis because the cytoplasm is more concentrated than pure water, and no cell wall stops swelling.",
 explain:"Water moves by osmosis from a dilute solution to a more concentrated one through a partially permeable membrane. Animal cells have no cell wall, so they can burst.",
 misconception:"Osmosis is passive. It does not need ATP.",
 hintCue:"Compare the solute concentration inside the cell with pure water."
},
{
 id:"var-f170-atp-secretion",unit:"f170",area:1,section:"1.1.3",type:"written",level:"stretch",
 cras:"Complexity and Strategy: predict a new outcome by linking ATP supply to several organelles.",
 stem:"A drug stops mitochondria from releasing ATP. Explain the effect on insulin secretion by a pancreatic cell.",
 markPoints:["Less ATP is available in the cell.","Protein synthesis, vesicle transport and exocytosis all need ATP.","So less insulin is made and secreted."],
 model:"Less ATP is released, so there is less energy for making insulin on ribosomes, moving it through the ER and Golgi in vesicles and releasing it by exocytosis. Less insulin is secreted.",
 explain:"Secretion depends on organelles working together, and several steps need ATP from aerobic respiration in mitochondria.",
 misconception:"Mitochondria do not make insulin; the effect is indirect, through the ATP supply.",
 hintCue:"Follow insulin from where it is made to where it leaves the cell. Which steps need energy?"
},

/* ---------- F170 4.2 Microbiota ---------- */
{
 id:"var-f170-microbiota-benefit-sort",unit:"f170",area:4,section:"4.2",type:"sort",level:"core",
 stem:"Sort each example by how gut microbes can help us.",
 groups:["Making vitamins","Competing with pathogens","Releasing inhibitory substances","Affecting the immune system"],
 rows:[["Gut bacteria make vitamin K",0],["Gut bacteria make some B vitamins",0],["Resident bacteria use up nutrients that a pathogen needs",1],["Resident microbes occupy attachment sites on the gut lining",1],["Some resident bacteria release acids or chemicals that slow pathogen growth",2],["Microbes stimulate immune cells in the gut lining",3]],
 model:"Vitamins: vitamin K, some B vitamins. Competition: using up nutrients, occupying attachment sites. Inhibitory substances: acids or chemicals that slow pathogens. Immune: stimulating immune cells.",
 explain:"Competing for nutrients and space is different from releasing substances that inhibit pathogens, even though both limit pathogen growth.",
 misconception:"A healthy microbiota lowers the risk of some infections; it does not guarantee protection.",
 hintCue:"Does the microbe take something away from the pathogen, or add something that harms it?"
},
{
 id:"var-f170-microbiota-terms-match",unit:"f170",area:4,section:"4.2",type:"match",level:"core",
 stem:"Match each term to its meaning.",
 pairs:[["Probiotic food","Contains live microbes intended to add to the gut community"],["Faecal microbiota transplant","Screened donor microbes placed in a patient's bowel"],["Microbiota","The community of microbes living in or on the body"],["Antibiotic","A medicine that kills or slows bacteria, including helpful ones"]],
 model:"Probiotic food → live microbes added; faecal microbiota transplant → screened donor microbes in the bowel; microbiota → community of microbes; antibiotic → kills or slows bacteria.",
 explain:"Probiotics and transplants aim to support the microbiota; antibiotics can disturb it.",
 misconception:"A probiotic does not permanently replace the gut community; many microbes in it pass through.",
 hintCue:"Which term is the whole community, and which two are ways of adding microbes?"
},
{
 id:"var-f170-cdiff-best",unit:"f170",area:4,section:"4.2",type:"best",level:"apply",
 cras:"Abstractness: apply competition to a clinical example.",
 stem:"After a course of antibiotics, a patient develops diarrhoea caused by C. difficile. Which explanation is best, and why?",
 options:["Antibiotics cut helpful gut bacteria, so C. difficile could grow","Antibiotics changed some helpful gut bacteria into C. difficile","C. difficile is a virus, so the antibiotics could not affect it","The antibiotics provided extra nutrients that C. difficile uses"],
 correct:0,
 reasons:["Fewer resident bacteria means less competition for nutrients and space","Bacteria change into a different species when exposed to medicines","Viruses are the only type of microbe that can cause diarrhoea","Antibiotic molecules act as food for some of the bacteria in the gut"],
 reasonCorrect:0,
 model:"Antibiotics cut helpful gut bacteria, so C. difficile could grow, because there was less competition for nutrients and space.",
 explain:"The resident microbiota normally limits C. difficile. When antibiotics reduce it, C. difficile can multiply and release toxins. Faecal microbiota transplants are used for some patients whose infection keeps coming back.",
 misconception:"C. difficile is a bacterium; it was already present or picked up, not created by the antibiotic.",
 hintCue:"What normally keeps C. difficile in check?"
},
{
 id:"var-f170-microbiota-mechanism",unit:"f170",area:4,section:"4.2",type:"written",level:"stretch",
 cras:"Complexity and Strategy: two plausible explanations for one result, then choose evidence to separate them.",
 stem:"In a lab dish, Salmonella grows less when a resident gut bacterium is also present. Outline two possible explanations. Then describe one extra test to help decide between them.",
 markPoints:["The resident bacterium uses up nutrients that Salmonella needs (competition).","The resident bacterium releases a substance that inhibits Salmonella.","Test: remove resident bacteria from their growth liquid, replenish nutrients and compare Salmonella growth with a fresh-medium control, using matched pH, temperature and starting Salmonella numbers.","Reduced growth in the treated liquid supports a retained inhibitory substance; normal growth is consistent with nutrient competition but does not rule out an inhibitor lost during preparation."],
 model:"Either the resident bacterium uses up the nutrients Salmonella needs, or it releases a substance that inhibits Salmonella. Remove the resident bacteria from their growth liquid and replenish nutrients. Compare Salmonella growth in this liquid with growth in fresh medium, matching pH, temperature and starting Salmonella numbers. Reduced growth supports a retained inhibitory substance. Normal growth is consistent with nutrient competition but does not rule out an inhibitor removed or inactivated during preparation.",
 explain:"The comparison tests for an inhibitory effect remaining after nutrient replacement. Matched conditions reduce alternative explanations; preparation can remove or alter an inhibitor, so neither outcome establishes a unique cause.",
 misconception:"A lab dish result does not prove the same effect happens in the human gut.",
 hintCue:"One explanation takes something away from Salmonella. The other adds something."
}

];
var seen={};bank.questions.forEach(function(q){seen[q.id]=true;});
additions.forEach(function(q){
 if(seen[q.id])return;
 if(q.samAligned===undefined)q.samAligned=false;
 bank.questions.push(q);
});
})();
