/* F171: eight exam-style long questions (24 December 2026).
   So far every F171 paper has ended with one 6-mark Analyse question and one 9-mark Discuss question, both marked by levels.
   The bank already had long questions on management, monitoring and data; these cover topics it did not:
   causes of disease (1.2.2), a hospital infection (1.3.1), a curative transplant (2.1), motor neurone disease (2.2),
   vaccination with a graph (3.2.2), test results against normal ranges (4.1), a screening programme (4.2.1) and a cohort study (5.2).
   Every person, place and number is invented. No OCR question, scenario, data or mark-scheme wording is used:
   see docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md.
   CRAS: facts that are not in the specification are supplied in the case notes (Resources: supported). The demand comes from
   joining several facts to biology (Complexity) and from planning the answer (Strategy).
   caseNotes: short facts shown as a list before the task. writeAbout: what a 9-mark answer has to cover.
   comparison: a middle-level answer set beside the model answer. Hints and sentence starters: scaffolds-f170-f171.js. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions)) return;
var ids = new Set(bank.questions.map(function (q) { return q.id; }));
/* points: [marking point, [answers to accept], [not enough on its own]].
   compare: {order, partial, notes:[[label, explanation, words quoted from the model answer]], comparison}. */
function L(id, section, catchup, marks, title, stem, more, points, model, explain, misconception, hint, compare) {
 if (ids.has(id)) return;
 ids.add(id);
 bank.questions.push(Object.assign({
  id: id, unit: "f171", area: +section.charAt(0), section: section, catchup: catchup, type: "written", level: "stretch", marks: marks,
  caseTitle: title, stem: stem, markPoints: points.map(function (p) { return p[0]; }),
  markNotes: points.map(function (p) { return { accept: p[1], notEnough: p[2] }; }),
  model: model, explain: explain, misconception: misconception, hintCue: hint, comparison: compare
 }, more));
}

/* ---------- 6 marks: Analyse ---------- */
L("case-copd-hypertension-causes", "1.2.2", "1.2.2.causes", 6, "Marek’s lungs and blood pressure",
 "Marek is 61. He has COPD and hypertension.\n\nAnalyse how the factors in Marek’s life may have led to both disorders.",
 { caseNotes: ["He has smoked 20 cigarettes a day since he was 18.", "He cut stone for 30 years, often in thick dust and without a mask.", "His BMI is 34 kg/m². A BMI of 30 or more is in the obese range.",
   "He eats salty ready meals most days. Salt makes the body keep more water.", "He does little exercise, because he gets breathless."] },
 [["Smoking for many years irritates and inflames his airways, so they become narrower.", ["smoke causes inflammation of the airways", "less air can move through narrowed airways"], ["smoking is bad for the lungs", "smoking causes COPD (without saying how)"]],
  ["Smoke damages the cilia and the walls of the alveoli, so mucus builds up and there is less surface area for gas exchange.", ["mucus is not moved out of the airways", "fewer alveolar walls, so less oxygen enters the blood"], ["the alveoli are damaged (without a result)"]],
  ["Breathing in stone dust at work for 30 years also damages his lungs, which adds to the effect of smoking.", ["his occupation is a second cause of the COPD", "dust also inflames the airways"], ["he worked with dust"]],
  ["With a BMI of 34, his heart must pump blood to more body tissue, which raises the pressure in his arteries.", ["obesity makes the heart work harder, so blood pressure rises"], ["he is overweight", "his BMI is 34 (copied from the question)"]],
  ["Salt makes his body keep more water, so his blood volume and blood pressure increase.", ["more water in the blood means more pressure on the artery walls"], ["salt is unhealthy"]],
  ["The two disorders are linked: COPD makes him breathless, so he exercises less and is more likely to gain weight.", ["less exercise because of COPD can make the hypertension worse"], ["he does not exercise"]],
  ["Several factors acted together over many years, so no single factor can be called the only cause.", ["both disorders have more than one cause"], ["there are lots of causes"]]],
 "Two factors are likely to have led to Marek’s COPD. Smoking 20 cigarettes a day for over 40 years irritates and inflames his airways, so they become narrower. Smoke also damages the cilia, so mucus builds up, and it damages the walls of the alveoli, so there is less surface area for gas exchange. Breathing in stone dust at work for 30 years would add to this damage.\n\nDifferent factors may have led to his hypertension. His BMI of 34 is in the obese range, so his heart has to pump blood to more body tissue, which raises the pressure in his arteries. Salty meals make his body keep more water, so his blood volume and blood pressure increase.\n\nThe two disorders are also linked. COPD makes him breathless, so he exercises less. This makes weight gain more likely, which can raise his blood pressure further. Several factors acted together over many years, so no single factor can be called the only cause.",
 "Take each fact about Marek and say how it could lead to the disorder. Then look for links between the facts.",
 "Naming a factor is not the same as explaining it. ‘He smokes, so he has COPD’ leaves out what smoke does to the lungs.",
 "Sort the facts first: which could lead to COPD, and which could lead to hypertension?",
 { order: ["model", "partial"],
   partial: "Marek smokes 20 cigarettes a day, which is bad for his lungs and causes COPD. He also worked in thick dust, which is bad for his lungs. He is obese because his BMI is 34, and this causes high blood pressure. He eats salty food and does not exercise. He should stop smoking and lose weight.",
   notes: [["Says how", "Gives what smoke does to the airways and the alveoli, not just that smoking is bad.", "it damages the walls of the alveoli, so there is less surface area for gas exchange"],
    ["Uses the facts", "Takes a fact from the question and says what it does in the body.", "Salty meals make his body keep more water, so his blood volume and blood pressure increase"],
    ["Links the disorders", "Shows how one disorder can make the other more likely.", "COPD makes him breathless, so he exercises less"]],
   comparison: "Both responses use the same facts. A says how each one leads to the disorder. B mostly repeats the facts, and its last sentence gives advice, which the question did not ask for." });

L("case-hpv-vaccine-age", "3.2.2", "3.2.2.classes", 6, "Does age at HPV vaccination matter?",
 "The graph shows how many women had abnormal cells at their first cervical screening. The groups were offered the HPV vaccine at different ages (example data).\n\nAnalyse what the graph shows, using your knowledge of how vaccines work.",
 { caseNotes: ["HPV is a virus passed on by sexual contact.", "It can cause abnormal cells in the cervix. Some of these could become cancer.", "The vaccine contains a protein from the virus. It cannot remove a virus that is already in the body."],
   figure: { src: "/human-biology/f171-hpv-age-bars.svg", width: 320, height: 330, alt: "Bar chart. The vertical axis is women with abnormal cells per 1,000 women screened, from 0 to 60. The bars, by age when offered the vaccine, are: not offered, 57; 16 to 18 years, 36; 14 to 15 years, 17; 12 to 13 years, 4." } },
 [["Every group offered the vaccine has fewer women with abnormal cells than the group not offered it, for example 4 compared with 57 per 1,000.", ["the number is lower with the vaccine, with two figures from the graph"], ["the vaccine works", "the number goes down (without a figure)"]],
  ["The younger the group was when offered the vaccine, the fewer women have abnormal cells: 36, then 17, then 4 per 1,000.", ["the vaccine has most effect at 12 to 13"], ["age matters"]],
  ["The protein from the virus is an antigen, so it activates T cells and B cells, and memory cells are made.", ["the vaccine primes the immune system", "memory cells stay in the body"], ["the vaccine gives them immunity"]],
  ["If HPV enters the body later, memory cells respond quickly and more antibodies are made, so the virus is destroyed before it can change cells.", ["a faster and larger immune response to the real virus"], ["the vaccine kills the virus"]],
  ["At 12 to 13 very few people have met the virus, so they are protected before they are infected.", ["the vaccine is given before contact with the virus"], ["they are young"]],
  ["Some people offered it at 16 to 18 already had the virus, and the vaccine cannot remove it, so the effect is smaller.", ["it is too late for people who are already infected"], ["older people respond less"]],
  ["When many people are vaccinated the virus spreads less, so some unvaccinated people are protected too (herd immunity).", ["fewer people can pass the virus on"], ["herd immunity (without saying what it means)"]],
  ["The number is not zero in any group, so screening is still needed.", ["the vaccine does not protect everyone", "the graph does not show how many in each group had the vaccine"], ["the graph might be wrong"]]],
 "Every group that was offered the vaccine has fewer women with abnormal cells. The number falls from 57 per 1,000 in the group not offered the vaccine to 4 per 1,000 in the group offered it at 12 to 13. The younger the group, the bigger the effect.\n\nThe protein in the vaccine is an antigen. It activates T cells and B cells, and memory cells are made. If HPV enters the body later, the memory cells respond quickly and more antibodies are made, so the virus is destroyed before it can change cells in the cervix.\n\nThis explains why age matters. At 12 to 13 very few people have met the virus, so they are protected before they are infected. By 16 to 18 some people already have the virus, and the vaccine cannot remove it, so 36 per 1,000 still have abnormal cells. The number is not zero in any group, so women still need cervical screening.",
 "Use the graph and the biology together: give a figure, then explain it with memory cells and antibodies.",
 "A vaccine does not cure an infection the person already has. It prepares the immune system for the next time it meets the antigen.",
 "Describe the pattern with figures first. Then ask why the age at vaccination would change the result.",
 { order: ["partial", "model"],
   partial: "The graph shows that the vaccine works. When the vaccine was not offered, 57 women per 1,000 had abnormal cells. At 16 to 18 it was 36, at 14 to 15 it was 17 and at 12 to 13 it was 4. The lowest bar is 12 to 13, so this is the best age to have the vaccine. Vaccines give you immunity.",
   notes: [["Explains with biology", "Says what the vaccine does in the body, using antigen, memory cells and antibodies.", "the memory cells respond quickly and more antibodies are made"],
    ["Explains the pattern", "Uses the biology to say why the younger groups do better.", "At 12 to 13 very few people have met the virus, so they are protected before they are infected"],
    ["Says what it means", "Notices that some women still have abnormal cells and says what follows from that.", "The number is not zero in any group, so women still need cervical screening"]],
   comparison: "A reads every bar correctly but explains none of them. B uses fewer figures and joins each one to how the vaccine works. An answer that uses only the graph cannot reach the top level." });

L("case-mnd-therapies", "2.2", "2.2", 6, "Supporting Grace with MND",
 "Grace is 57 and has motor neurone disease (MND). MND cannot be cured at present.\n\nAnalyse how different management therapies could help Grace.",
 { caseNotes: ["Her grip is weak, so dressing and cooking are difficult.", "She often trips when she walks.", "Her speech is slurred, and she coughs when she eats and drinks.", "Her partner has left his job to care for her.", "She feels low and worries about the future."] },
 [["Her motor neurones are losing their function, so fewer signals reach her muscles and the muscles get weaker.", ["muscles waste because they receive fewer signals"], ["her muscles are weak (copied from the question)"]],
  ["Physiotherapy uses exercise and walking aids to keep her joints moving and help her balance, so she is less likely to fall.", ["physiotherapy keeps her mobile for longer"], ["physiotherapy helps her", "physiotherapy cures the weakness"]],
  ["Occupational therapy adapts daily tasks, for example with easy-grip cutlery, so she can dress and cook more independently.", ["changes to the home or equipment that keep her independent"], ["occupational therapy helps with jobs"]],
  ["Speech therapy helps her to communicate and to swallow safely, so she is less likely to choke.", ["advice on food and drink that is easier to swallow", "other ways to communicate, such as a tablet"], ["speech therapy helps her speak (without a reason)"]],
  ["Medication can relieve some symptoms or slow the disease, but it does not cure it.", ["medicine can ease muscle cramps or stiffness"], ["she can take medicine"]],
  ["Palliative care and emotional support improve quality of life for Grace, and support her partner too.", ["cognitive therapy or counselling for low mood", "help that gives her partner a rest"], ["it makes her happier"]],
  ["The therapies manage the disease and do not stop the loss of motor neurones, so they must change as her needs change.", ["the aim is quality of life, not a cure"], ["there is no cure (copied from the question)"]]],
 "In MND the motor neurones lose their function, so fewer signals reach Grace’s muscles and the muscles get weaker. This explains her weak grip, her trips and her slurred speech, so each problem needs a different therapy.\n\nOccupational therapy can adapt daily tasks. Easy-grip cutlery and clothes without buttons would let her eat and dress more independently, and this also takes some pressure off her partner. Physiotherapy uses exercise and walking aids to keep her joints moving and help her balance, so she is less likely to fall. Speech therapy is important because she coughs when she eats and drinks. Advice on safe swallowing makes choking less likely, and she can learn other ways to communicate.\n\nPalliative care can relieve symptoms and give emotional support to Grace and her partner, which improves their quality of life. None of these therapies stops the loss of motor neurones, so the plan must change as her needs change.",
 "Match each therapy to one of Grace’s problems, then say what would be better for her as a result.",
 "Management therapies do not cure MND. They relieve symptoms and help a person to stay independent for longer.",
 "Match each problem in the notes to a therapy. Then ask what Grace could do more easily or more safely.",
 { order: ["partial", "model"],
   partial: "Grace could have physiotherapy to help her walk. She could have occupational therapy to help with dressing and cooking, and speech therapy to help with her speech. She could also take medication. These therapies would help her because MND cannot be cured. Her partner could help her as well.",
   notes: [["Starts with the biology", "Explains why Grace has these problems before choosing therapies.", "fewer signals reach Grace’s muscles and the muscles get weaker"],
    ["Says what each therapy does", "Gives what the therapy involves and what gets better for Grace.", "Advice on safe swallowing makes choking less likely"],
    ["Knows the limit", "Says what the therapies cannot do, and what follows from that.", "None of these therapies stops the loss of motor neurones, so the plan must change as her needs change"]],
   comparison: "A matches the right therapies to the right problems, which is a good start. B says what each therapy involves and what it would change for Grace. ‘It would help her’ needs a ‘because’." });

L("case-gut-results", "4.1", "4.1.ranges", 6, "What do Ravi’s results suggest?",
 "Ravi is 24. For three months he has had stomach pain, diarrhoea and tiredness. The table shows his test results.\n\nAnalyse what the results suggest and what should happen next.",
 { caseNotes: ["Ravi has lost weight without trying to.", "C-reactive protein rises when there is inflammation in the body."],
   evidenceTable: { caption: "Ravi’s results (example data)", columns: ["Test", "Normal range", "Ravi"], rows: [["Body mass index (kg/m²)", "18.5 to 24.9", "17.6"], ["Haemoglobin (g/L)", "130 to 170", "112"], ["C-reactive protein (mg/L)", "below 5", "46"], ["Temperature (°C)", "36.1 to 37.2", "36.9"], ["Blood pressure (mmHg)", "90/60 to 120/80", "114/72"]] } },
 [["His BMI of 17.6 is lower than the normal range of 18.5 to 24.9, so he is underweight.", ["0.9 below the lowest normal value"], ["his BMI is 17.6", "his BMI is low (without the normal range)"]],
  ["His haemoglobin of 112 g/L is lower than the normal range of 130 to 170, so his blood carries less oxygen, which can cause tiredness.", ["low haemoglobin suggests anaemia, which explains his tiredness"], ["his haemoglobin is low (without a result of this)"]],
  ["His C-reactive protein of 46 mg/L is much higher than the normal value of below 5, so there is inflammation in his body.", ["about nine times the highest normal value"], ["his C-reactive protein is not normal"]],
  ["His temperature and blood pressure are within the normal ranges, so there is no sign of a fever or hypertension.", ["these two results do not explain his symptoms"], ["these are fine"]],
  ["Together with pain and diarrhoea, the results fit Crohn’s disease, in which parts of the digestive system are inflamed.", ["Crohn’s disease is possible, with evidence from the table"], ["he has Crohn’s disease (stated as certain)"]],
  ["An inflamed intestine absorbs fewer nutrients, such as iron, which could explain his low BMI and his low haemoglobin.", ["less food and iron are absorbed"], ["he is not eating enough"]],
  ["The results do not show where the inflammation is, so he needs further tests, such as a biopsy of the intestine.", ["other disorders could give the same results, so more evidence is needed"], ["he should see a doctor", "do the same tests again (without a reason)"]]],
 "Three of Ravi’s results are outside the normal range. His BMI of 17.6 is lower than the normal range of 18.5 to 24.9, so he is underweight. His haemoglobin of 112 g/L is lower than the normal range of 130 to 170, so his blood carries less oxygen. This could explain his tiredness. His C-reactive protein of 46 mg/L is much higher than the normal value of below 5, which shows inflammation in his body. His temperature and blood pressure are within the normal ranges, so there is no sign of a fever or hypertension.\n\nTogether with his pain and diarrhoea, these results fit Crohn’s disease. In Crohn’s disease parts of the digestive system are inflamed. An inflamed intestine absorbs fewer nutrients, including iron, and iron is needed to make haemoglobin. This would link his low BMI and his low haemoglobin to one cause.\n\nHowever, the results do not show where the inflammation is, and other disorders could give similar results. Ravi needs further tests, such as a biopsy of the intestine, before a diagnosis is made.",
 "Compare each result with its normal range, say what that means in the body, then join the results together.",
 "Test results can fit a disease without proving it. A diagnosis needs evidence from more than one test.",
 "Which results are outside the normal range? What could each one do to the body?",
 { order: ["model", "partial"],
   partial: "Ravi’s BMI is 17.6, which is low. His haemoglobin is 112, which is low. His C-reactive protein is 46, which is high. His temperature is 36.9 and his blood pressure is 114/72, which are normal. He has Crohn’s disease because he has stomach pain and diarrhoea. He should have treatment.",
   notes: [["Compares with the range", "Gives the result and the normal range, so the reader can see that it is low.", "lower than the normal range of 130 to 170, so his blood carries less oxygen"],
    ["Joins the results", "Uses one idea to explain two results.", "An inflamed intestine absorbs fewer nutrients, including iron, and iron is needed to make haemoglobin"],
    ["Is careful about the diagnosis", "Says what the results cannot show and what should happen next.", "other disorders could give similar results"]],
   comparison: "B lists every result, but it does not give the normal ranges or say what the results mean in the body. It also states the diagnosis as certain. A joins the results together and says what is still needed." });

/* ---------- 9 marks: Discuss ---------- */
L("case-pollution-cohort-plan", "5.2", "5.2", 9, "Does traffic pollution cause asthma?",
 "Researchers want to find out whether traffic pollution increases the risk of asthma in children. The notes show their plan.\n\nDiscuss whether the researchers should use this plan.",
 { caseNotes: ["Follow 2,000 children from birth until they are 10.", "Half live within 50 metres of a busy road. Half live in quiet villages.", "Ask parents to fill in a health survey once a year.", "Compare the percentage of children with asthma in each group."],
   writeAbout: ["the strengths of the plan", "the weaknesses of the plan", "whether you would recommend the plan, and your reasons"] },
 [["Strength: this is a cohort study, so the researchers know where each child lives before any asthma develops.", ["the exposure is recorded before the outcome"], ["it is a cohort study (without saying why this helps)"]],
  ["Strength: 2,000 children is a large sample, so chance differences have less effect on the results.", ["a large sample makes the results more reliable"], ["there are lots of children"]],
  ["Strength: children in quiet villages are a comparison group, so the researchers can see whether asthma is more common near busy roads.", ["percentages can be compared fairly between the groups"], ["there are two groups"]],
  ["Strength: no child is made to breathe polluted air. A randomised control trial that did this would not be ethical.", ["it is more ethical than an experiment"], ["it is ethical (without a reason)"]],
  ["Weakness: the study takes 10 years, so it is expensive, needs staff for a long time, and gives results slowly.", ["finance and staffing make it hard to carry out"], ["it takes a long time (without a result)"]],
  ["Weakness: some families will move house or stop filling in the survey, so data will be missing.", ["children who drop out may be different from those who stay"], ["people might not do it"]],
  ["Weakness: the groups may differ in other ways, such as parents who smoke, so a difference may not be caused by pollution.", ["other factors (confounders) such as smoking or damp homes"], ["there are other factors (without an example)"]],
  ["Weakness: distance from a road is not a measurement of pollution, and parents may not report asthma accurately.", ["surveys depend on memory", "pollution was not measured"], ["the survey might be wrong"]],
  ["A recommendation with reasons, such as: use the plan, but measure the pollution, record smoking at home and use medical records.", ["any clear recommendation that follows from the strengths and weaknesses"], ["I would recommend it because it is good"]]],
 "The plan has important strengths. It is a cohort study, so the researchers know where each child lives before any asthma develops. The sample of 2,000 children is large, so chance differences have less effect, and the children in quiet villages are a comparison group. The plan is also ethical. A randomised control trial would have to make some children breathe polluted air, which could harm them.\n\nThe plan also has weaknesses. Following children for 10 years is expensive, and staff are needed for all of that time. Some families will move house or stop filling in the survey, so data will be missing. The groups may differ in other ways too. For example, if more parents near the busy road smoke, asthma could be more common there because of the smoke at home. Distance from a road is not a measurement of pollution, and parents may not report asthma accurately.\n\nI would recommend the plan, but with changes. The main reason is that it is an ethical way to record pollution before asthma develops. The researchers should measure the pollution near each home, record whether the parents smoke, and use medical records to confirm asthma. Even then, the results would show a link between pollution and asthma and would not prove the cause.",
 "Each strength or weakness needs a ‘so’: say what it would do to the results.",
 "A cohort study can show a link. It cannot prove a cause, because the groups may differ in other ways.",
 "Think about the type of study, the sample, the time, and how asthma and pollution are measured.",
 { order: ["partial", "model"],
   partial: "The plan is good because it has 2,000 children, which is a lot. It compares children near a busy road with children in villages. A weakness is that it takes 10 years, which is a long time. Another weakness is that parents might not fill in the survey. Overall I think it is a good plan and they should use it.",
   notes: [["Says why it matters", "Gives the type of study and what that lets the researchers know.", "the researchers know where each child lives before any asthma develops"],
    ["Uses an example", "Names one other factor and says how it could change the results.", "asthma could be more common there because of the smoke at home"],
    ["Recommends with reasons", "Makes a decision, gives the main reason, and says what to change.", "The main reason is that it is an ethical way to record pollution before asthma develops"]],
   comparison: "A has points on both sides, but most of them stop too early: ‘it takes 10 years, which is a long time’ does not say why that is a problem. B says what each point would do to the study, and its recommendation follows from those points." });

L("case-mrsa-ward-plan", "1.3.1", "1.3.1.bacteria", 9, "Testing every patient for MRSA",
 "A hospital ward cares for patients who have had surgery. The manager wants to test every patient for MRSA when they arrive. The notes give more information.\n\nDiscuss the manager’s plan.",
 { caseNotes: ["MRSA can live harmlessly on the skin or in the nose. The person feels well.", "A swab result takes about a day.", "Patients with MRSA would move to a single room and use an antibacterial body wash.", "The ward has 24 beds and four single rooms.", "Last year, 14 patients had an MRSA infection in their wound."],
   writeAbout: ["the benefits of the plan", "the limitations of the plan", "whether you would recommend the plan, and your reasons"] },
 [["Benefit: people who carry MRSA can feel well, so testing finds patients who would otherwise be missed.", ["carriers have no symptoms"], ["it finds MRSA"]],
  ["Benefit: MRSA spreads by touch, so a single room and body wash make it less likely to reach other patients.", ["isolation reduces direct and indirect contact"], ["it stops MRSA spreading (without saying how)"]],
  ["Benefit: a surgical wound is broken skin, which is a portal of entry, so these patients are at high risk of infection.", ["MRSA can enter the body through the wound"], ["the patients are ill"]],
  ["Benefit: MRSA is resistant to many antibiotics, so an infection is difficult to treat and prevention is better.", ["fewer antibiotics will work"], ["MRSA is dangerous"]],
  ["Limitation: a result takes about a day, so MRSA could spread before the patient is moved.", ["other patients could be exposed while waiting"], ["it takes a day (copied from the question)"]],
  ["Limitation: there are only four single rooms, so the plan fails if more than four patients carry MRSA.", ["not enough rooms for a ward of 24"], ["there are only four rooms (copied from the question)"]],
  ["Limitation: a patient alone in a room may feel lonely or worried.", ["isolation can affect mental wellbeing"], ["patients might not like it"]],
  ["Limitation: staff and visitors can carry MRSA too, so hand washing, clean equipment and covered wounds are still needed.", ["testing patients does not stop every route"], ["people should wash their hands"]],
  ["A recommendation with reasons, such as: use the plan, test before the patient arrives, and keep up hand washing.", ["any clear recommendation that follows from the benefits and limitations"], ["I agree with the manager"]]],
 "The plan has clear benefits. People can carry MRSA on their skin and feel well, so without a test nobody would know which patients could pass it on. MRSA spreads by touch, so moving a carrier to a single room makes it less likely to reach other patients. This matters on a surgical ward because a wound is broken skin, which is a portal of entry. MRSA is also resistant to many antibiotics, so an infection is difficult to treat. Preventing some of last year’s 14 infections would save patients from pain and longer stays.\n\nThere are limitations. A result takes about a day, and MRSA could spread to other patients in that time. There are only four single rooms for 24 beds, so the plan would fail if more than four patients carried MRSA. A patient alone in a room may feel lonely or worried. Testing patients also misses staff and visitors, who can carry MRSA on their hands.\n\nI would recommend the plan, because these patients have wounds and MRSA is hard to treat once it is inside the body. I would change one thing: patients whose surgery is planned should be tested a few days before they arrive, so that the result is ready. Staff must still wash their hands and clean equipment, because testing alone cannot stop every route.",
 "For each fact in the notes, ask what it would lead to on this ward.",
 "Carrying MRSA is not the same as having an MRSA infection. It causes infection when it gets inside the body.",
 "Think about how MRSA spreads, how it gets into the body, and what could go wrong with the plan.",
 { order: ["model", "partial"],
   partial: "Testing every patient is good because it finds MRSA. MRSA is a dangerous bacterium and 14 patients had it last year. Patients with MRSA would move to a single room so they do not pass it on. A limitation is that the result takes about a day. Another limitation is that there are only four single rooms. I agree with the manager because it would keep patients safe.",
   notes: [["Explains with biology", "Uses the route and the portal of entry to say why this ward is at risk.", "a wound is broken skin, which is a portal of entry"],
    ["Takes the fact further", "Says what the delay would lead to and does not only repeat it.", "MRSA could spread to other patients in that time"],
    ["Improves the plan", "Uses a limitation to change the plan, so the recommendation follows from the discussion.", "tested a few days before they arrive, so that the result is ready"]],
   comparison: "B copies ‘about a day’ and ‘four single rooms’ from the notes and stops. A says what each fact would lead to. Copying the notes gains little: say why the fact matters." });

L("case-sickle-transplant", "2.1", "2.1.transplants", 9, "Should Ife have a transplant?",
 "Ife is 12 and has severe sickle cell anaemia. Her doctors have offered a stem cell transplant. The notes give more information.\n\nDiscuss whether Ife should have the transplant.",
 { caseNotes: ["She has been in hospital four times this year with severe pain.", "Her treatment now is a daily medicine, painkillers and regular blood tests.", "Her brother is a matched donor. He does not have sickle cell anaemia.",
    "Before the transplant, chemotherapy destroys her own bone marrow. This can affect fertility.", "She would spend about six weeks in hospital, then take immunosuppressants for months."],
   writeAbout: ["the benefits of the transplant", "the risks and limitations of the transplant", "whether you would recommend the transplant, and your reasons"] },
 [["Benefit: stem cells in the donated bone marrow make healthy red blood cells, so the transplant could cure the disease.", ["it replaces the cells that make sickle-shaped red blood cells"], ["it could cure her (without saying how)"]],
  ["Benefit: her treatment now only manages the symptoms and does not remove the cause.", ["she would need treatment for life without a cure"], ["her treatment is not working"]],
  ["Benefit: sickle-shaped cells block small blood vessels, so healthy cells would mean fewer painful episodes and less time in hospital.", ["she would miss less school"], ["she would feel better"]],
  ["Benefit: her brother is a matched donor, so her immune system is less likely to reject the cells.", ["his antigens are similar to hers"], ["her brother can help"]],
  ["Risk: chemotherapy destroys her bone marrow, so she has few white blood cells and could get a serious infection.", ["she cannot fight infection until the new cells grow"], ["chemotherapy has side effects"]],
  ["Risk: immunosuppressants reduce the activity of her immune system, which also raises her risk of infection.", ["she would need to avoid people who are ill"], ["she has to take medicine"]],
  ["Risk: the transplant can fail, or the donated cells can attack her body, and this can be life-threatening.", ["there is no guarantee that it works"], ["it is risky"]],
  ["Limitation: six weeks in hospital and possible loss of fertility would affect her education, her family and her future.", ["effects on school, family life or having children"], ["it takes six weeks (copied from the question)"]],
  ["A recommendation with reasons, such as: have the transplant, because her disease is severe and she has a matched donor.", ["any clear recommendation that uses Ife’s own facts"], ["it depends"]]],
 "The transplant could cure Ife. Sickle cell anaemia affects the red blood cells, which are made by stem cells in the bone marrow. Stem cells from her brother would make healthy red blood cells, which would not block small blood vessels. She would have fewer painful episodes and miss less school. Her treatment now only manages the symptoms, and four stays in hospital this year show that it is not controlling the disease well. Her brother is a matched donor, so her immune system is less likely to reject his cells.\n\nThere are serious risks. Chemotherapy destroys her bone marrow, so for some weeks she would have few white blood cells and an infection could be life-threatening. Immunosuppressants would keep her risk of infection high for months. The transplant can also fail, or the donated cells can attack her body. The chemotherapy may affect her fertility, which is a hard decision to make at 12.\n\nI would recommend the transplant. The most important reasons are that her disease is severe and that she has a matched donor, so the chance of a cure is better than for most patients. If her symptoms were mild, the risks would be greater than the benefits. Ife and her parents should make the decision after the doctors have explained the risks, including the effect on fertility.",
 "Weigh a possible cure against serious risks, using the facts about Ife and not transplants in general.",
 "A transplant is not always the best choice, even when it can cure. It depends on how severe the disease is and on the risks.",
 "Compare what each treatment does: does it manage the symptoms, or remove the cause? Then list what could go wrong.",
 { order: ["partial", "model"],
   partial: "A benefit is that the transplant could cure Ife and she would not be in pain. Her brother is a match, which is good. A risk is that she would need chemotherapy, which has side effects, and she would be in hospital for six weeks. The transplant might also be rejected. I think she should have it because it could cure her.",
   notes: [["Explains the cure", "Says which cells are replaced and what the new cells would do.", "Stem cells from her brother would make healthy red blood cells, which would not block small blood vessels"],
    ["Explains the risk", "Says why chemotherapy is dangerous for Ife.", "for some weeks she would have few white blood cells and an infection could be life-threatening"],
    ["Weighs both sides", "Says which facts matter most, and when the answer would be different.", "If her symptoms were mild, the risks would be greater than the benefits"]],
   comparison: "Both responses recommend the transplant. A repeats a benefit as its only reason. B uses two facts about Ife to show why the benefits are greater than the risks for her." });

L("case-aaa-screening-decision", "4.2.1", "4.2.1", 9, "Should Alan go for his scan?",
 "Alan is 65. He has been invited for an ultrasound scan to check for an abdominal aortic aneurysm (AAA). The table shows what happens after the scan.\n\nDiscuss whether Alan should have the scan.",
 { caseNotes: ["Alan smoked for 30 years. Smoking raises the risk of an AAA.", "His father died when an AAA burst.", "He feels well, so he thinks the scan is pointless.", "The scan is painless and takes about 10 minutes."],
   evidenceTable: { caption: "What happens after the scan", columns: ["Width of the aorta", "Next step"], rows: [["Less than 3.0 cm", "No more scans"], ["3.0 to 4.4 cm", "A scan every year"], ["4.5 to 5.4 cm", "A scan every three months"], ["5.5 cm or more", "See a surgeon about an operation"]] },
   writeAbout: ["the benefits of the scan", "the limitations of the scan", "what you would recommend to Alan, and your reasons"] },
 [["Benefit: an AAA usually has no symptoms, so feeling well does not show that Alan does not have one.", ["the scan can find an AAA before symptoms"], ["it finds an AAA"]],
  ["Benefit: a burst AAA causes rapid internal bleeding and can kill, so finding a large one early means it can be repaired first.", ["an operation before it bursts has a better outcome"], ["it could save his life (without saying how)"]],
  ["Benefit: Alan has a higher risk, because he is an older man, he smoked, and his father had an AAA.", ["he is in the group most likely to benefit from screening"], ["he smoked (copied from the question)"]],
  ["Benefit: the scan is quick and painless, so it is unlikely to harm him.", ["little time or discomfort compared with the possible benefit"], ["it is easy"]],
  ["Benefit: repeat scans show whether a small AAA is getting wider, so it is treated at the right time.", ["monitoring shows a change over time"], ["he can have more scans"]],
  ["Limitation: a small AAA is monitored and not repaired straight away, so he could worry about it for years.", ["anxiety after a positive result"], ["he might be worried (without a reason)"]],
  ["Limitation: an operation on a large AAA has its own risks, such as bleeding or infection.", ["surgery can cause harm"], ["operations are dangerous"]],
  ["Limitation: the scan finds an AAA but does not prevent one, so he still needs to lower his risk.", ["he should still avoid smoking and keep his blood pressure in the normal range"], ["the scan does not cure it"]],
  ["A recommendation with reasons, such as: have the scan, because Alan has a high risk and an AAA often has no symptoms.", ["any clear recommendation that uses Alan’s own facts"], ["he should go because it is good for him"]]],
 "There are strong reasons for Alan to have the scan. He thinks it is pointless because he feels well, but an AAA usually has no symptoms. If an AAA bursts, it causes rapid internal bleeding, which is how his father died. The scan could find a large AAA early, so that a surgeon can repair it before it bursts. Alan also has a higher risk than many people, because he is an older man, he smoked for 30 years, and his father had an AAA. The scan is quick and painless, so it is unlikely to harm him.\n\nThere are limitations. If his aorta is 3.0 to 4.4 cm wide, he would have a scan every year but no operation, so he might worry about it for a long time. If it is 5.5 cm or more, he might have an operation, which has risks such as bleeding and infection. The scan also does not prevent an AAA. Alan would still need to lower his risk, for example by not smoking and by keeping his blood pressure in the normal range.\n\nI would recommend that Alan has the scan. The most important reason is that he has a high risk of a disorder that he would not feel until it was very dangerous. Yearly scans may worry him, but they would also show whether the AAA was getting wider, so that he could be treated in time. It is his choice, so he should be told about the limitations first.",
 "Use the facts about Alan and the table together, and answer his point that he feels well.",
 "Feeling well does not mean that there is no disease. Screening is for people who have no symptoms.",
 "Is Alan right that feeling well makes the scan pointless? Then use the table to see what a result could lead to.",
 { order: ["model", "partial"],
   partial: "Alan should have the scan because he smoked for 30 years and his father had an AAA. The scan is painless and only takes 10 minutes. If his aorta is 5.5 cm he will see a surgeon. If it is less than 3.0 cm he will not have any more scans. A limitation is that he might be worried. I would recommend it because it could save his life.",
   notes: [["Answers Alan", "Uses biology to show why feeling well is not a good reason to miss the scan.", "an AAA usually has no symptoms"],
    ["Uses the table", "Takes one row and says what it would mean for Alan.", "he would have a scan every year but no operation, so he might worry about it for a long time"],
    ["Weighs both sides", "Sets a limitation against a benefit before deciding.", "Yearly scans may worry him, but they would also show whether the AAA was getting wider"]],
   comparison: "B uses the right facts but copies most of them, including two rows of the table. A says what the facts mean for Alan, and it weighs his worry against his risk before it recommends the scan." });

/* Two long questions that were already in the bank had no title, so they could not be listed with the others. */
var titles = { "health-care-records": "Paper or electronic health records?", "health-parkinsons-therapy": "Treatments for early Parkinson’s" };
bank.questions.forEach(function (q) { if (titles[q.id] && !q.caseTitle) q.caseTitle = titles[q.id]; });
})();
