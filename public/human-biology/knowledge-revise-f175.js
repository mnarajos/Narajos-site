/* F175 Human reproduction Revise questions, written to claude/question-audit-checklist.md.
   Each question records:
   - source: the Learn input it tests ("f172/a2#square"), or "learn-gap: <spec ref>" where the
     Learn page does not yet teach the idea. Gap questions are kept; the Learn page is what needs
     extending (see docs/human-biology-curriculum/f172-learn-gaps.md).
   - cras: demand on Complexity, Resources, Abstractness and Strategy, each L, M or H.
   - support: recognise, complete, produce or transfer, so each area fades support in that order.
   Wrong options carry their own feedback. All are Level 3 drafts for teacher review; ids are stable. */
(function () {
  "use strict";
  const K = window.KeystoneHumanKnowledge;
  if (!K) return;
  const base = (id, section, level, support, source, cras) => ({
    id: "f175-r-" + id, unit: "f175", area: Number(section[0]), section, level, support, source, cras,
    ...(source.startsWith("f175/3.4.fertilityplan#") ? {catchup: "3.4.fertilityplan"} : {}),
    ...(id === "a2-pe" ? {catchup: "2.4"} : {}),
    ...(id === "a4-clomiphene" ? {catchup: "4.1.treatments"} : {}),
    ...(source.startsWith("f175/3.2.images#") ? {catchup: "3.2.images"} : {}),
    ...(source.startsWith("f175/3.3.preconception#") ? {catchup: "3.3.preconception"} : {}),
    ...(source.startsWith("f175/1.4#") ? {catchup: "1.4"} : {}),
    ...(source.startsWith("f175/2.5.regulators#") ? {catchup: "2.5.regulators"} : {}),
    ...(["a1-blastocyst", "a1-fetus-week"].includes(id) ? {catchup: "1.3.development"} : {}),
    samAligned: false, knowledgeOnly: true
  });
  // Longer wording for one wrong option, so the correct answer is not given away by its length.
  const LONGER = {
      "a1-acrosome": "Energy from respiration so the tail can beat faster",
      "a1-embryo": "An embryo, because the developing human has not yet been born",
      "a2-dating": "To diagnose every chromosomal condition the foetus might have",
      "a3-pcos": "Pre-eclampsia, which raises blood pressure in pregnancy",
      "a3-endo": "A blockage of the vas deferens after an infection in the male",
      "a3-semen": "A progesterone blood test taken a week before a period",
      "a3-lifestyle": "They decide whether IVF treatment is legal for that couple",
      "a3-blocked": "Anovulation, because the infection stopped the ovaries working",
      "a3-several": "A normal semen analysis proves that the female partner has a problem",
      "a3-age": "Age decides the sperm count of the male partner",
      "a4-eligible": "Their treatment is certain to succeed because they qualified",
      "a4-hfea": "It carries out IVF treatment in NHS and private hospitals",
      "a4-consent": "Consent makes the stored embryos more likely to implant later"
  };
  // Single choice: options are [text, feedback]; the correct option has empty feedback.
  const S = (id, section, level, support, source, cras, stem, options, explain, hintCue, catchup) => {
    if (LONGER[id]) options = options.map((o, i) => i === 1 ? [LONGER[id], o[1]] : o);
    let shift = 0;
    for (const ch of id) shift = (shift + ch.charCodeAt(0)) % options.length;
    const list = options.map((_, i) => options[(i + shift) % options.length]);
    const correct = list.findIndex(o => !o[1]);
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), {
      ...(catchup ? {catchup} : {}),
      type: "single", stem, options: list.map(o => o[0]), optionFeedback: list.map(o => o[1] || null),
      correct, model: list[correct][0], explain, misconception: list.find(o => o[1])[1], hintCue
    }));
  };
  const X = (id, section, level, support, source, cras, rest) =>
    K.questions.push(Object.assign(base(id, section, level, support, source, cras), rest));




  // ------------------------------------------------------------ Area 1 conception and pregnancy
  X("a1-cycle-order", "1.1", "core", "complete", "f175/a1#cycle", "C:M R:M A:M S:M", {
    type: "order", stem: "Put these events in one menstrual cycle in order.",
    items: ["FSH stimulates a follicle to grow", "Oestrogen thickens the uterine lining", "An LH surge triggers ovulation", "The corpus luteum releases progesterone"],
    model: "FSH → oestrogen → LH surge → progesterone",
    explain: "The follicle grows and releases oestrogen before the LH surge; the corpus luteum forms after ovulation.",
    misconception: "Progesterone comes after ovulation, from the corpus luteum.",
    hintCue: "Which structure forms only after ovulation?" });
  S("a1-acrosome", "1.2", "core", "recognise", "f175/a1#fusion", "C:M R:M A:M S:L",
    "What does the acrosome of a sperm release?",
    [["Enzymes that digest a path through the oocyte's outer layer", ""],
     ["Energy for the tail to move", "Mitochondria in the middle section of the sperm supply energy."],
     ["Progesterone to prepare the uterus", "Progesterone comes from the corpus luteum."],
     ["A second set of chromosomes", "The nucleus carries the chromosomes."]],
    "The acrosome holds enzymes that help the sperm get through the zona pellucida.", "Which part is at the tip of the head?");
  S("a1-embryo", "1.3", "apply", "produce", "f175/a1#fusion", "C:M R:M A:M S:M",
    "Ten weeks after fertilisation, is the developing human called an embryo or a foetus, and why?",
    [["A foetus, because the main organs have begun to form and continue to mature", ""],
     ["An embryo, because it has not yet been born", "The name changes during pregnancy; not being born does not mean it stays an embryo."],
     ["A blastocyst, because it is still a hollow ball of cells", "The blastocyst stage is in the first week."],
     ["A zygote, because it came from one fertilised cell", "Zygote describes the single fertilised cell only."]],
    "After eight completed weeks from fertilisation the term foetus is used. Organs continue to grow and mature.", "When do the main organs form?");

  // ------------------------------------------------------------ Area 2 antenatal care
  S("a2-dating", "2.3", "warmup", "recognise", "f175/a2#screening", "C:L R:M A:L S:L",
    "What is the main purpose of the first ultrasound scan at around 12 weeks?",
    [["To date the pregnancy from the size of the foetus", ""],
     ["To diagnose every chromosomal condition", "Scans can contribute to screening; they do not diagnose every condition."],
     ["To find the blood group of the foetus", "Blood groups are not found by ultrasound."],
     ["To measure the mother's blood glucose", "Glucose is measured with a blood test."]],
    "The size of the foetus on the scan is used to estimate how far the pregnancy has progressed.", "What can a scan measure?");
  X("a2-sort-tests", "2.3", "core", "complete", "f175/a2#screening", "C:M R:M A:M S:M", {
    type: "sort", stem: "Sort each test into screening or diagnosis.", groups: ["Screening", "Diagnostic"],
    rows: [["Nuchal translucency measurement", 0], ["Amniocentesis", 1], ["Blood test combined with a scan", 0], ["Chorionic villus sampling", 1]],
    model: "Screening: nuchal translucency and the combined blood test. Diagnostic: amniocentesis and CVS.",
    explain: "Screening estimates the chance of a condition. A laboratory can test a sample from CVS or amniocentesis for the specific condition in question.",
    misconception: "A screening result is not a diagnosis.",
    hintCue: "Which tests take cells from the pregnancy?" });
  X("a2-screen-followup", "2.3", "apply", "produce", "f175/a2#screening", "C:M R:M A:M S:M", {
    type: "written", stem: "A blood test and a nuchal translucency scan together give a higher-chance result for Down syndrome. Explain what this result tells the patient and what testing a chorionic villus sample could add.",
    markPoints: ["The combined result estimates a higher chance of Down syndrome. It cannot confirm the condition.", "The laboratory can examine chromosomes in the placental sample for an extra copy of chromosome 21."],
    markNotes: [{accept:["the condition is more likely but remains uncertain"],notEnough:["the scan proves the baby has Down syndrome"]},{accept:["testing placental cells can provide diagnostic evidence for Down syndrome"],notEnough:["another test gives more information"]}],
    model: "The screening result raises the estimated chance of Down syndrome. If the patient chooses sampling, the laboratory can examine chromosomes from placental cells for an extra copy of chromosome 21.",
    explain: "Link the chance estimate to the screen and the chromosome evidence to the sample.", misconception: "A higher-chance result alone cannot establish a diagnosis.", hintCue: "What can the laboratory examine directly in the sample?" });
  S("a2-risk", "2.3", "apply", "produce", "f175/a2#screening", "C:M R:M A:H S:M",
    "Why are diagnostic tests such as amniocentesis offered rather than given to everyone?",
    [["They carry a small risk of miscarriage", ""],
     ["They are less accurate than screening", "Diagnostic tests give a more definite answer than screening."],
     ["They can only be done after birth", "They are done during pregnancy."],
     ["They measure the mother's blood pressure", "They sample cells or fluid from the pregnancy."]],
    "Because there is a small risk, parents choose after considering a screening result and their own views.", "What is the downside of sampling the pregnancy?");
  S("a2-cvs", "2.3", "core", "recognise", "f175/a2#screening", "C:M R:M A:M S:L",
    "Where do the cells come from in chorionic villus sampling?",
    [["The placenta", ""],
     ["The amniotic fluid", "Amniocentesis samples amniotic fluid."],
     ["The mother's blood", "A maternal blood sample is taken from the mother, not directly from tissue in the pregnancy."],
     ["The umbilical cord after birth", "CVS is done during pregnancy."]],
    "CVS takes cells from the chorionic villi of the placenta, which share the foetus's genes.", "Chorionic villi are part of which organ?");
  S("a2-ectopic", "2.4", "core", "recognise", "f175/a2#complications", "C:M R:M A:M S:L",
    "Where does an ectopic pregnancy most often implant?",
    [["In an oviduct", ""],
     ["In the endometrium of the uterus", "Implantation in the uterus lining is normal."],
     ["In the ovary's follicle", "Implantation in an ovarian follicle can occur but is uncommon."],
     ["In the placenta", "The placenta forms after implantation."]],
    "Ectopic means outside the usual place. Most implant in an oviduct, which cannot support the pregnancy.", "Where does the blastocyst travel?");
  S("a2-gdm", "2.4", "apply", "produce", "f175/a2#complications", "C:H R:M A:H S:M",
    "Why can blood glucose rise during pregnancy in gestational diabetes?",
    [["Placental hormones reduce the response to insulin", ""],
     ["The foetus releases glucose into the mother's blood", "The foetus takes glucose from the mother."],
     ["The pancreas stops making all insulin", "Insulin production varies in diabetes; gestational diabetes does not mean the pancreas has stopped making all insulin."],
     ["The kidneys stop filtering glucose", "The kidneys continue to filter blood glucose; the option does not account for gestational diabetes."]],
    "Hormones from the placenta make cells respond less to insulin, so glucose can stay high.", "Which organ makes hormones in pregnancy?");
  S("a2-preterm", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:H A:M S:M",
    "Why may a baby born at 30 weeks need help with breathing?",
    [["The lungs are not yet fully mature", ""],
     ["The baby has no red blood cells", "Premature babies have red blood cells."],
     ["The placenta keeps working after birth", "The placenta is delivered after birth."],
     ["Babies born early cannot have a heartbeat", "Premature babies have a heartbeat."]],
    "Lungs mature late in pregnancy, so babies born early often need breathing support.", "Which organ matures late?");
  X("a2-location", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:M A:M S:M", {
    type: "written", stem: "Two early ultrasound reports describe an empty uterus. Report A also shows an embryo in an oviduct. Report B shows no embryo anywhere. Explain which report establishes a tubal pregnancy.",
    markPoints: ["A locates the embryo in an oviduct, outside the uterine cavity.", "B does not establish a location. An early pregnancy may be too small to see."],
    markNotes: [{accept:["A shows implantation in the tube"],notEnough:["A is abnormal"]},{accept:["the location in B is unknown"],notEnough:["B proves there is no pregnancy"]}],
    model: "Report A shows where the embryo has implanted. It is in the oviduct. In B the pregnancy has not been located, so an empty uterus alone cannot establish tubal implantation.",
    explain: "Use the positive finding that locates the embryo.", misconception: "An empty uterus can have more than one explanation.", hintCue: "Which report gives direct evidence of location?" });
  // NICE NG3 recommendation 1.2.8, 75 g two-hour oral glucose tolerance test.
  X("a2-glucose-results", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:M A:M S:M", {
    type: "written", stem: "A pregnancy glucose tolerance test uses thresholds of 5.6 mmol/L fasting and 7.8 mmol/L two hours after a glucose drink. Meeting either threshold identifies gestational diabetes. The results are 5.2 and 8.4 mmol/L respectively. Explain what they show.",
    markPoints: ["The fasting value of 5.2 is below 5.6 mmol/L.", "The two-hour value of 8.4 exceeds 7.8 mmol/L, so the results meet the stated criterion for gestational diabetes."],
    markNotes: [{accept:["fasting glucose is below its threshold"],notEnough:["both results are raised"]},{accept:["the two-hour result alone meets the criterion"],notEnough:["glucose rose after the drink"]}],
    model: "The fasting result is below its threshold. At two hours, 8.4 mmol/L exceeds the threshold of 7.8 mmol/L. This meets the test criterion for gestational diabetes even though the fasting result was lower.",
    explain: "Compare each measurement with its own threshold.", misconception: "A rise after the drink alone does not establish gestational diabetes.", hintCue: "Which measurement crosses the threshold for its sampling time?" });
  X("a2-twin-growth", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:M A:M S:M", {
    type: "written", stem: "At 28 weeks, twins have estimated weights of 1.1 and 1.0 kg. At 32 weeks, the estimates are 1.8 and 1.1 kg in the same order. Explain why the team tracks each baby separately.",
    markPoints: ["The first estimate rose by 0.7 kg and the second by only 0.1 kg.", "A combined gain hides this difference. Individual measurements can flag a baby whose growth needs further assessment."],
    markNotes: [{accept:["the first baby gained much more than the second"],notEnough:["the twins gained weight"]},{accept:["a rising total can hide slower growth in one twin"],notEnough:["the smaller baby definitely has a disorder"]}],
    model: "The first estimate rose by 0.7 kg, while the second rose by 0.1 kg. Their total increased, but that hides how little the second estimate changed. Tracking each baby lets the team investigate the difference.",
    explain: "Compare each baby with its own earlier estimate.", misconception: "These estimates flag a difference. They do not show its cause.", hintCue: "How much did each estimate change between scans?" });
  X("a2-preterm-warmth", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:M A:M S:M", {
    type: "written", stem: "A baby is born at 32 weeks with little fat under the skin. Explain why the team monitors the baby’s temperature even when breathing is stable.",
    markPoints: ["The baby was born prematurely and has less insulation under the skin.", "Heat can be lost more readily, so monitoring can detect a falling temperature."],
    markNotes: [{accept:["less fat reduces insulation"],notEnough:["the baby is small"]},{accept:["temperature checks show whether the baby stays warm"],notEnough:["the lungs are immature"]}],
    model: "The baby was born before 37 completed weeks. The thin fat layer provides little insulation, so the baby can lose heat readily. Temperature checks can pick up cooling even if the baby is breathing well.",
    explain: "Connect the finding about fat to the reason for monitoring.", misconception: "Stable breathing gives no measurement of body temperature.", hintCue: "How does fat under the skin affect heat loss?" });
  // Independent interpretation of evidence for pre-eclampsia, OCR F175 §2.4.
  X("pe-renal", "2.4", "core", "produce", "f175/2.4#pressure", "C:L R:M A:L S:L", {
    catchup: "2.4", type: "short", stem: "Which maternal organs normally keep most large proteins out of the urine?",
    accepted: ["kidneys","the kidneys","kidney","renal glomeruli","glomeruli","glomerular filters"], model: "Kidneys", explain: "The filters in the kidneys normally retain most large proteins in the blood.",
    misconception: "The bladder stores urine after it has been formed.", hintCue: "Think about where blood is filtered." });
  X("pe-growth-test", "2.4", "core", "produce", "f175/2.4#placenta", "C:L R:M A:L S:L", {
    catchup: "2.4", type: "short", stem: "Which imaging test can the antenatal team repeat to compare a baby’s growth over several visits?",
    accepted: ["ultrasound","ultrasound scan","ultrasound scans","ultrasonography","growth ultrasound","fetal ultrasound","foetal ultrasound","growth scan"], model: "Ultrasound scan", explain: "Ultrasound provides measurements that can be compared over time.",
    misconception: "A urine dipstick tests the patient’s urine and cannot measure the baby.", hintCue: "Which test provides measurements of the baby?" });
  X("pe-filter", "2.4", "apply", "produce", "f175/2.4#pressure", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "A pregnant patient develops protein in her urine. Explain how a change in kidney filtration could produce this finding.",
    markPoints: ["Healthy filters usually retain most large proteins in the blood.", "If the filters allow more protein through, more protein can enter the urine."],
    markNotes: [{accept: ["large proteins normally stay in blood"], notEnough: ["the kidneys make protein"]}, {accept: ["more protein crosses the filter into urine"], notEnough: ["urine becomes concentrated"]}],
    model: "Affected kidney filters may let proteins through that would usually stay in the blood. This can increase the amount detectable in urine.", explain: "If the filters allow more protein through, more protein can enter the urine.",
    misconception: "Detecting protein alone does not establish its cause.", hintCue: "Where should most large proteins remain?" });
  X("pe-negative", "2.4", "apply", "produce", "f175/2.4#pressure", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "At 31 weeks, a patient has newly raised blood pressure on repeated measurements. Her urine test detects no protein. Explain why the team would still check for pre-eclampsia.",
    markPoints: ["A negative result removes one possible sign of kidney involvement.", "Other maternal organ or placental findings can occur with new hypertension even without detectable protein in urine."],
    markNotes: [{accept: ["no protein was detected in this sample"], notEnough: ["the kidneys must be healthy"]}, {accept: ["other organ or placental signs may still be present"], notEnough: ["high blood pressure proves pre-eclampsia"]}],
    model: "Urine protein is one clue. New hypertension can occur with other signs of organ or placental dysfunction, so this result alone cannot exclude pre-eclampsia.", explain: "Other maternal organ or placental findings can occur with new hypertension even without detectable protein in urine.",
    misconception: "Blood pressure alone also cannot establish the diagnosis.", hintCue: "What does this urine test measure, and what does it leave unexamined?" });
  X("pe-placental-supply", "2.4", "apply", "produce", "f175/2.4#placenta", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "Explain why placental dysfunction in pre-eclampsia can slow a baby’s growth.",
    markPoints: ["The placenta supplies oxygen and nutrients to the baby.", "Reduced transfer can limit the resources available for growth."],
    markNotes: [{accept: ["oxygen and nutrients normally cross the placenta"], notEnough: ["the placenta helps the baby"]}, {accept: ["less transfer can limit tissue growth"], notEnough: ["all small babies have pre-eclampsia"]}],
    model: "If placental function is impaired, less oxygen or fewer nutrients may reach the baby. This can limit growth.", explain: "Reduced transfer can limit the resources available for growth.",
    misconception: "Slow growth can also have other causes.", hintCue: "What does the growing baby receive through the placenta?" });
  X("pe-trend", "2.4", "apply", "produce", "f175/2.4#placenta", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "One scan shows a baby is smaller than average. Explain what a series of measurements can reveal about growth.",
    markPoints: ["One measurement shows size at one point in time.", "Measurements across visits can show whether growth has slowed relative to the expected pattern."],
    markNotes: [{accept: ["current size only"], notEnough: ["it is small"]}, {accept: ["change in growth over time"], notEnough: ["a second scan proves the cause"]}],
    model: "A single measurement cannot distinguish a baby growing steadily at a smaller size from one whose growth is slowing. Serial measurements help distinguish the two.", explain: "Measurements across visits can show whether growth has slowed relative to the expected pattern.",
    misconception: "A growth pattern alone does not identify its cause.", hintCue: "Separate size at one visit from change over time." });
  X("pe-investigations", "2.4", "apply", "produce", "f175/2.4#placenta", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "A patient asks whether a reassuring growth scan means her newly raised blood pressure no longer needs checking. Explain what each test tells the team.",
    markPoints: ["The scan gives evidence about the baby’s size or growth.", "Blood pressure measures a maternal finding that the scan does not assess."],
    markNotes: [{accept: ["scan measures fetal growth"], notEnough: ["all is well"]}, {accept: ["the scan cannot assess maternal hypertension"], notEnough: ["normal growth means normal blood pressure"]}],
    model: "A reassuring scan gives information about the baby. It does not measure the patient’s arterial pressure or explain why it has risen.", explain: "Blood pressure measures a maternal finding that the scan does not assess.",
    misconception: "Different investigations can give reassuring and concerning findings at the same visit.", hintCue: "Whose condition does each measurement assess?" });
  X("pe-timing", "2.4", "apply", "produce", "f175/2.4#pressure", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "A record shows high blood pressure before pregnancy and again at 28 weeks. Explain why these readings alone cannot establish new-onset pre-eclampsia.",
    markPoints: ["High blood pressure was present before pregnancy, so the later reading does not show new hypertension.", "The readings provide no evidence about new maternal organ or placental dysfunction."],
    markNotes: [{accept: ["the high pressure predates pregnancy"], notEnough: ["28 weeks is too early"]}, {accept: ["check for new organ or placental findings"], notEnough: ["pre-eclampsia is impossible"]}],
    model: "The record establishes pre-existing hypertension. The team would need other evidence to assess a new pregnancy complication, such as new kidney or placental findings.", explain: "The readings provide no evidence about new maternal organ or placental dysfunction.",
    misconception: "Pre-existing hypertension does not rule out developing pre-eclampsia later.", hintCue: "Which change is new in this record?" });
  X("pe-visits", "2.4", "apply", "produce", "f175/2.4#support", "C:M R:M A:M S:M", {
    catchup: "2.4", type: "written", stem: "A patient feels well, but new blood pressure and urine findings lead to extra visits. She worries about missing shifts. Explain one purpose of monitoring and one way the team could address her concern.",
    markPoints: ["Monitoring can identify changes in maternal health or fetal growth even without symptoms.", "Coordinating checks when clinically appropriate could reduce time away from work."],
    markNotes: [{accept: ["track changes in pressure, kidney function or growth"], notEnough: ["just in case"]}, {accept: ["plan appointment times around work where possible"], notEnough: ["tell her not to worry"]}],
    model: "Repeat observations can reveal a change before the patient feels unwell. Discussing her shifts and coordinating visits where possible could reduce disruption while keeping the necessary checks.", explain: "Coordinating checks when clinically appropriate could reduce time away from work.",
    misconception: "A generic instruction to attend does not address the practical concern.", hintCue: "Link the proposed support to the difficulty she describes." });

  S("a2-pe", "2.4", "apply", "produce", "f175/a2#complications", "C:M R:M A:M S:M",
    "At 32 weeks a woman has raised blood pressure and protein in her urine. Which condition do these signs suggest?",
    [["Pre-eclampsia", ""],
     ["Gestational diabetes", "Glucose testing investigates gestational diabetes; raised blood pressure and urine protein do not by themselves establish it."],
     ["Ectopic pregnancy", "That is an early implantation problem."],
     ["Multiple pregnancy", "That is found on a scan."]],
    "Raised blood pressure with protein in the urine after 20 weeks suggests pre-eclampsia.", "Which signs are checked at every visit?");
  X("a2-written", "2.4", "stretch", "transfer", "f175/a2#complications", "C:H R:M A:H S:H", {
    type: "written", stem: "A woman expecting twins is offered more antenatal appointments than usual. Explain why.",
    markPoints: ["Twin pregnancies carry a higher risk of complications such as pre-eclampsia.", "Twins are more likely to be born prematurely.", "Growth of each baby needs checking on scans.", "Extra monitoring allows problems to be found early."],
    model: "Twins carry higher risks of pre-eclampsia and premature birth, and each baby's growth must be checked, so extra appointments help find problems early.",
    explain: "More risk means closer monitoring.",
    misconception: "Do not credit 'twins always need a caesarean' — that is not the reason for monitoring.",
    hintCue: "What risks are higher with two babies?" });

  // ------------------------------------------------------------ Area 3 infertility
  S("a3-pcos", "3.2", "warmup", "recognise", "f175/a3#causes", "C:L R:M A:M S:L",
    "Which condition is a common cause of irregular or absent ovulation?",
    [["Polycystic ovary syndrome (PCOS)", ""],
     ["Pre-eclampsia", "Pre-eclampsia occurs during pregnancy."],
     ["A vasectomy", "A vasectomy affects sperm transport in males."],
     ["Ectopic pregnancy", "That is implantation outside the uterus."]],
    "PCOS often causes anovulation, so cycles are irregular or ovulation does not happen.", "Which condition affects the ovaries?");
  X("a3-match", "3.2", "core", "complete", "f175/a3#causes", "C:M R:M A:M S:L", {
    type: "match", stem: "Match each cause to the step it affects.",
    pairs: [["Low sperm count", "Sperm production"], ["Blocked oviducts", "Gametes meeting"], ["Anovulation", "Release of an oocyte"], ["Fibroids", "Implantation in the uterus"]],
    model: "Low sperm count: production; blocked oviducts: meeting; anovulation: release; fibroids: implantation.",
    explain: "Each cause interrupts a different step on the way to pregnancy.",
    misconception: "Blocked oviducts do not stop ovulation; they stop the gametes meeting.",
    hintCue: "Where does each problem occur?" });
  X("ovarian-tissue", "3.2", "apply", "produce", "f175/a3#causes", "C:M R:M A:M S:M", {
    type: "written", stem: "In one patient, an autoimmune condition has damaged ovarian follicles. Both oviducts are open. Explain how the follicle damage could still reduce the chance of fertilisation.",
    markPoints: ["Damaged follicles may fail to mature and release an oocyte.", "Even if sperm can travel along the oviduct, fertilisation cannot occur in a cycle when no oocyte is released."],
    markNotes: [
      {accept: ["ovulation may occur less often"], notEnough: ["the patient has an autoimmune condition"]},
      {accept: ["open tubes allow transport but do not ensure an egg is available"], notEnough: ["the damage blocks the oviduct"]}
    ],
    model: "Damaged follicles may release oocytes less often. In a cycle without ovulation, sperm can enter an open oviduct but have no oocyte to fertilise.",
    explain: "Trace the events in order. An open oviduct provides a route for the gametes to meet after ovulation.",
    misconception: "The effect depends on which tissue is damaged. An autoimmune diagnosis alone does not establish infertility.",
    hintCue: "What must a follicle do before the oviduct can carry an oocyte?"
  });
  S("a3-endo", "3.2", "core", "recognise", "f175/a3#causes", "C:M R:H A:M S:L",
    "What is endometriosis?",
    [["Tissue like the uterine lining growing outside the uterus", ""],
     ["A blockage of the vas deferens", "That affects sperm transport in males."],
     ["A lack of the hormone FSH", "FSH is a hormone; a hormone deficiency is not what the term endometriosis describes."],
     ["Implantation in an oviduct", "That is an ectopic pregnancy."]],
    "Endometrium-like tissue outside the uterus can cause pain and scarring that reduce fertility.", "Endo-metrium refers to which lining?");
  X("a3-semen-reference", "3.2", "apply", "transfer", "f175/a3#semen-report", "C:M R:M A:M S:M", {
    type: "written", stem: "A sample has 52 million sperm (lower reference 39 million), 36% moving forwards (30%) and 2% typically shaped (4%). Explain why describing the whole sample as within reference limits is misleading.",
    markPoints: ["Total count and progressive motility both exceed their lower reference values.", "Only 2% have typical shape, below the 4% reference. The other two results do not measure shape."],
    markNotes: [{accept:["52 exceeds 39 million and 36% exceeds 30%."],notEnough:["There are enough sperm. Also check movement."]},{accept:["The proportion with typical morphology is below the reference."],notEnough:["Only 2% are malformed. The figure is for typical shape."]}],
    model: "Count and forward movement are above their lower references. Typical shape is below its reference, at 2% compared with 4%. A high count cannot establish that morphology is within range.",
    explain: "Compare like with like. Each value describes a different feature of the same sample.", misconception: "The percentage with typical shape is the percentage with abnormal shape.", hintCue: "Which result uses the 4% reference?" });
  X("a3-medicine-count", "3.2", "apply", "transfer", "f175/a3#semen-report", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A man has a low sperm count after chemotherapy. Explain how the treatment could have contributed and why this result alone cannot establish the cause.",
    markPoints: ["Some chemotherapy medicines can damage dividing cells that develop into sperm, reducing sperm production.", "The count could already have been low before treatment. A single later count cannot establish a treatment effect."],
    markNotes: [
      {accept: ["Damage to sperm-forming cells means fewer sperm mature."], notEnough: ["The medicine affects fertility. Identify the step it could disrupt."]},
      {accept: ["Another cause of low sperm production could give the same result."], notEnough: ["Treatment came first. Timing alone does not establish causation."]}
    ],
    model: "Some chemotherapy medicines can damage sperm-forming cells in the testes. Fewer sperm may mature. Without a count from before treatment, the clinic cannot tell whether this man’s count fell during treatment.",
    explain: "A biological mechanism makes an explanation plausible. The result still needs to distinguish it from other possible causes.",
    misconception: "Any low count after chemotherapy proves that the treatment caused it.",
    hintCue: "What do you know about his sperm production before treatment?"
  });
  X("a3-pregnancy-history", "3.2", "apply", "transfer", "f175/a3.investigations#investigations", "C:M R:M A:L S:M", {
    type: "written", catchup: "a3.investigations",
    stem: "A patient has had a child and later a miscarriage. They now have difficulty conceiving. Explain what the earlier pregnancies tell the clinic and why they cannot establish the cause of the current difficulty.",
    markPoints: ["Conception occurred on both occasions, including the pregnancy that ended in miscarriage.", "Fertility can change over time. Earlier pregnancies do not show whether ovulation, sperm production or gamete transport is affected now."],
    markNotes: [
      {accept: ["A miscarriage means a pregnancy began and was subsequently lost."], notEnough: ["Only the birth shows conception. Consider what a miscarriage is."]},
      {accept: ["The history alone cannot identify a current cause in either partner."], notEnough: ["The miscarriage caused infertility. The order of events alone cannot establish that."]}
    ],
    model: "Both pregnancies show that conception occurred at the time. The miscarriage records a later loss. Neither outcome tells the clinic whether sperm and oocyte can meet now or what might have changed.",
    explain: "Separate becoming pregnant from maintaining a pregnancy, and past fertility from current fertility.",
    misconception: "A previous birth rules out later difficulty conceiving.", hintCue: "What had already happened before the miscarriage?"
  });
  X("a3-progesterone-dates", "3.2", "apply", "transfer", "f175/a3#progesterone-timing", "C:M R:M A:M S:M", {
    type: "written", stem: "Two patients have low progesterone on cycle day 23. Their next periods begin on days 30 and 40 respectively. Compare how useful these samples are for assessing whether ovulation occurred.",
    markPoints: ["The first sample was taken seven days before the next period, close to the usual time for assessing the progesterone rise after ovulation.", "The second was taken 17 days before the next period. It may have missed the rise, so a low value is less informative."],
    markNotes: [{accept:["The first result is more informative because of its timing."],notEnough:["Both were taken on day 23. Relate that day to the next period."]},{accept:["Ovulation may still have occurred later in the second cycle."],notEnough:["Neither patient ovulated. A single low reading cannot establish that."]}],
    model: "The first sample was taken seven days before the next period, when raised progesterone would usually be expected after ovulation. The second was taken 17 days before the next period and could precede that rise. Its low value tells us less about whether ovulation occurred.",
    explain: "Count back from the next period in each record. A single low result is stronger or weaker evidence depending on when the sample was taken.", misconception: "The same cycle day always samples the same phase.", hintCue: "How far was each sample from the start of the next period?" });
  X("a3-gonadal-function", "3.2", "core", "produce", "f175/a3#male-hormones", "C:L R:M A:L S:L", {
    type: "short", catchup: "a3.investigations",
    stem: "Which medical term describes reduced function of the ovaries or testes resulting in too little sex hormone production?",
    accepted: ["hypogonadism", "gonadal insufficiency", "gonadal hypofunction"],
    model: "Hypogonadism",
    explain: "Hypogonadism can involve too little testosterone production by the testes or too little oestrogen production by the ovaries.",
    misconception: "A low sperm count describes a semen finding. It does not establish a hormone disorder.",
    hintCue: "Recall the condition named in the hormone-profile example."
  });
  X("a3-lh-response", "3.2", "apply", "transfer", "f175/a3#male-hormones", "C:M R:M A:M S:M", {
    type: "written", stem: "Two men have low testosterone. Arun also has low LH, while Ben has high LH. Explain why reduced stimulation of the testes fits one profile better than the other.",
    markPoints: ["Arun has low LH, so the testes receive less stimulation to produce testosterone.", "Ben has high LH but low testosterone despite this stimulation, suggesting a reduced testicular response."],
    markNotes: [{accept:["Too little LH could explain low testosterone in Arun."],notEnough:["Hormone levels are abnormal. Identify the direction of change."]},{accept:["High stimulation with low output is consistent with impaired testosterone production."],notEnough:["This proves that the testes are permanently damaged. The cause is still uncertain."]}],
    model: "Arun’s low LH could leave the testes under-stimulated. Ben has a strong LH signal, yet testosterone is low. A reduced testicular response fits Ben better. Neither profile identifies the exact cause.",
    explain: "Persistently low testosterone can be a feature of hypogonadism. Comparing LH with testosterone helps distinguish too little stimulation from a poor response to stimulation.", misconception: "Low testosterone always means low LH.", hintCue: "Which hormone is the signal and which is the expected response?" });
  S("a3-semen", "3.3", "core", "recognise", "f175/a3#causes", "C:M R:M A:M S:L",
    "Which investigation checks male fertility?",
    [["Semen analysis of sperm number, movement and shape", ""],
     ["A progesterone blood test", "Progesterone is used to check ovulation."],
     ["An ultrasound of the uterus", "That looks at the female reproductive tract."],
     ["A nuchal translucency scan", "That is antenatal screening."]],
    "Semen analysis measures how many sperm there are, how well they move and their shape.", "What is examined from the male?");
  S("a3-lifestyle", "3.3", "apply", "produce", "f175/a3#causes", "C:M R:M A:H S:M",
    "Why does a fertility clinic ask about smoking, alcohol and weight before testing?",
    [["These factors can reduce fertility and can be changed", ""],
     ["They decide whether IVF is legal", "Legal rules are set by regulators, not by lifestyle."],
     ["They show whether the oviducts are blocked", "Blocked oviducts need imaging."],
     ["They replace the need for any investigation", "History guides investigations; it does not replace them."]],
    "Lifestyle factors affect fertility and can be improved, so they are part of the history.", "Which factors can a person change?");
  S("a3-blocked", "3.2", "apply", "produce", "f175/a3#blocked", "C:M R:M A:M S:M",
    "A patient ovulates and has a history of pelvic inflammatory disease. Which possible effect of that disease could make conception less likely?",
    [["Scarred, blocked oviducts", ""],
     ["Anovulation", "She ovulates, so anovulation is ruled out."],
     ["Low sperm count", "Her infection history gives no information about her partner’s sperm count. A semen analysis can assess it."],
     ["Pre-eclampsia", "That occurs in pregnancy."]],
    "Scarring can block an oviduct and prevent sperm reaching an oocyte on that side. A history of infection alone does not establish a blockage.", "What can infection damage?");
  S("a3-several", "3.3", "apply", "produce", "f175/a3#causes", "C:H R:M A:H S:M",
    "A couple's semen analysis is normal. Why does the clinic still investigate further?",
    [["Infertility can arise at other steps, such as ovulation or the oviducts", ""],
     ["A normal semen analysis proves the female has a problem", "A normal result makes one cause less likely; it does not show which cause is present."],
     ["Semen analysis is never reliable", "Semen analysis measures characteristics of sperm; it is a useful investigation."],
     ["The couple must start IVF straight away", "Investigation comes before choosing treatment."]],
    "Each test checks one step. Other steps still need checking.", "How many steps are there?");
  S("a3-age", "3.1", "apply", "produce", "f175/a3#causes", "C:M R:H A:M S:M",
    "Why is a woman's age asked about early in a fertility history?",
    [["Fertility declines with age as the number and quality of oocytes fall", ""],
     ["Age decides the sperm count", "Sperm count is measured in the male."],
     ["Older women do not ovulate at all", "Some older women continue to ovulate; age alone does not mean ovulation has stopped."],
     ["Age has no effect on fertility", "Age is one of the strongest factors."]],
    "Oocyte numbers and quality decline with age, which affects the chance and urgency of treatment.", "What happens to oocytes over time?");
  X("a3-written", "3.3", "stretch", "transfer", "f175/a3#causes", "C:H R:M A:H S:H", {
    type: "written", stem: "A couple has tried to conceive for two years. Explain why a fertility clinic investigates both partners.",
    markPoints: ["Infertility can be caused by the male, the female or both.", "Semen analysis checks sperm number, movement and shape.", "Hormone tests and imaging check ovulation, the oviducts and the uterus.", "Finding the cause guides the choice of treatment."],
    model: "Causes can lie with either or both partners, so semen analysis, hormone tests and imaging check each step and guide treatment.",
    explain: "Each partner contributes steps that can fail.",
    misconception: "Do not credit 'infertility is always the woman's'.",
    hintCue: "Which steps depend on each partner?" });

  // ------------------------------------------------------------ Area 4 assisted reproduction
  X("a4-uterus-stage", "4.1", "apply", "transfer", "f175/a4#compare", "C:M R:M A:M S:M", {
    type: "written", stem: "IUI and IVF can both involve placing material in the uterus. Compare what is placed there and where fertilisation can occur in each treatment.",
    markPoints: ["In IUI, sperm are placed in the uterus. They must reach an oocyte in an oviduct for fertilisation to occur.", "In IVF, fertilisation takes place outside the body. A resulting embryo can then be transferred to the uterus."],
    markNotes: [{accept:["sperm travel from the uterus to meet an egg in a fallopian tube"],notEnough:["IUI fertilises the egg in the uterus"]},{accept:["an embryo formed in the laboratory may be placed in the womb"],notEnough:["the egg is transferred so that it can be fertilised in the uterus"]}],
    model: "IUI places sperm in the uterus before fertilisation. A sperm still needs to meet an oocyte in an oviduct. In IVF, an oocyte is fertilised in the laboratory. An embryo can then be placed in the uterus, where it may implant.",
    explain: "For each treatment, connect what enters the uterus to the stage at which it enters.", misconception: "Fertilisation and implantation take place at different stages.", hintCue: "Has an embryo formed at the point of transfer?" });
  S("a4-icsi", "4.1", "core", "recognise", "f175/a4#compare", "C:M R:M A:M S:L",
    "When is ICSI most likely to be chosen?",
    [["When sperm are few or move poorly", ""],
     ["When the oviducts are open and sperm are normal", "Simpler treatment, such as IUI, may be tried then."],
     ["When the woman does not want an embryo transfer", "ICSI still needs embryo transfer."],
     ["When ovulation is normal and no help is needed", "Then no treatment may be needed."]],
    "ICSI injects one sperm into each oocyte, so it helps when sperm cannot reach or enter the oocyte.", "What does injecting one sperm solve?");
  X("a4-sort", "4.1", "core", "complete", "f175/a4#compare", "C:M R:M A:M S:M", {
    type: "sort", stem: "Sort each feature to IUI or IVF.", groups: ["IUI", "IVF"],
    rows: [["Fertilisation happens in an oviduct", 0], ["Oocytes are collected from the ovaries", 1], ["Sperm are placed in the uterus", 0], ["An embryo is transferred to the uterus", 1]],
    model: "IUI: sperm placed in uterus, fertilisation in oviduct. IVF: oocytes collected, embryo transferred.",
    explain: "The key difference is where the gametes meet.",
    misconception: "IUI does not involve an embryo transfer.",
    hintCue: "Where do the gametes meet in each method?" });
  S("a4-stages", "4.1", "apply", "produce", "f175/a4#transfer", "C:M R:M A:H S:M",
    "An embryo forms in a dish and is transferred to the uterus. Which step must still happen for a pregnancy to begin?",
    [["Implantation", ""],
     ["Fertilisation", "Embryos formed, so fertilisation succeeded."],
     ["Ovulation", "Oocytes were collected, so ovulation was not needed."],
     ["Egg collection", "Oocytes were collected to make the embryos."]],
    "Transfer places the embryo in the uterus. For implantation, it must attach to the uterine lining.", "Which step comes after transfer?");
  // OCR F175 §4.2: interpret the outcome, group and denominator in a report.
  X("outcome-transfer", "4.2", "apply", "produce", "f175/4.2#worked", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "number", stem: "In a fictional service, 80 cycles started. Of these, 60 reached one transfer each and 15 resulted in a live birth. What percentage of cycles reaching transfer resulted in a live birth?",
    correct: 25, tolerance: 0, answerUnit: "%", model: "25%",
    explain: "15 ÷ 60 × 100% = 25%. The question concerns only cycles that reached transfer.", misconception: "Using 80 includes cycles that did not reach transfer.", hintCue: "Which group is the percentage describing?" });
  X("outcome-embryos", "4.2", "apply", "produce", "f175/4.2#hfea-rates", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "number", stem: "In one reporting period, 24 procedures each transferred one embryo and eight each transferred two. Eight births were recorded. What was the number of births per 100 embryos transferred?",
    correct: 20, tolerance: 0, answerUnit: "births per 100 embryos", model: "20 births per 100 embryos",
    explain: "24 + (8 × 2) = 40 embryos. Eight births per 40 embryos is 20 per 100.", misconception: "There were 32 procedures, but that is not the embryo count.", hintCue: "Count the embryos in both groups." });
  X("outcome-weighted", "4.2", "apply", "produce", "f175/4.2#hfea-rates", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "number", stem: "Two groups report live births after 6 of 20 and 12 of 80 started cycles. Follow-up is complete. What percentage of all started cycles resulted in a live birth?",
    correct: 18, tolerance: 0, answerUnit: "%", model: "18%",
    explain: "Add the live-birth cycles (6 + 12) and the starts (20 + 80). The combined rate is 18 ÷ 100 × 100% = 18%.", misconception: "Averaging the two percentages directly gives the unequal groups equal weight.", hintCue: "Combine the counts before finding the percentage." });
  X("outcome-endpoints", "4.2", "apply", "produce", "f175/4.2#measure", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "written", stem: "A leaflet compares pregnancies per cycle at one clinic with live births per cycle at another. Explain why the comparison cannot establish which had the higher live-birth rate.",
    markPoints: ["Pregnancy and live birth are different outcomes. Some pregnancies do not result in a live birth.", "Both clinics need to report live-birth outcomes for comparable groups of cycles and follow-up."],
    markNotes: [{accept: ["a pregnancy need not lead to a live birth"], notEnough: ["both use percentages"]}, {accept: ["use the same outcome and group"], notEnough: ["compare the larger percentage"]}],
    model: "The pregnancy count includes outcomes that may never become live births. Compare live births per started cycle over comparable follow-up in both services.", explain: "Both clinics need to report live-birth outcomes for comparable groups of cycles and follow-up.",
    misconception: "A common denominator cannot correct different numerators.", hintCue: "What event was counted at each clinic?" });
  X("outcome-starts", "4.2", "apply", "produce", "f175/4.2#worked", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "written", stem: "Two clinics each report 20 live-birth cycles from 100 starts. One has fewer transfers and reports the higher rate per transfer. Interpret the figures for someone about to start a cycle.",
    markPoints: ["Both observed rates per start are 20%.", "With the same births, fewer transfers give a higher per-transfer rate. Cycles stopping before transfer are excluded."],
    markNotes: [{accept: ["equal observed rates among starts"], notEnough: ["they had the same transfers"]}, {accept: ["smaller transfer denominator raises the rate"], notEnough: ["the clinic guarantees better results"]}],
    model: "Both groups recorded 20 live-birth cycles per 100 starts. The higher per-transfer figure describes a selected group and does not establish an advantage for someone starting a cycle.", explain: "With the same births, fewer transfers give a higher per-transfer rate. Cycles stopping before transfer are excluded.",
    misconception: "A person's outcome cannot be read directly from either group percentage.", hintCue: "Which cycles still count from the point of starting treatment?" });
  X("outcome-small", "4.2", "apply", "produce", "f175/4.2#hfea-rates", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "written", stem: "Services X and Y report 3 live-birth cycles in 10 starts and 30 in 100 starts. Explain why one additional live-birth outcome among the existing starts would change X’s percentage more.",
    markPoints: ["The denominator at X is smaller.", "One more live-birth cycle changes X from 30% to 40%, but Y from 30% to 31%."],
    markNotes: [{accept: ["X has fewer starts"], notEnough: ["X is better"]}, {accept: ["one in ten changes the rate more than one in a hundred"], notEnough: ["both rise by one percentage point"]}],
    model: "One cycle accounts for 10 percentage points at X and one point at Y. A percentage based on fewer cycles is more sensitive to a single outcome.", explain: "One more live-birth cycle changes X from 30% to 40%, but Y from 30% to 31%.",
    misconception: "Equal observed percentages do not imply equal precision.", hintCue: "What fraction of each group is one cycle?" });
  X("outcome-age", "4.2", "apply", "produce", "f175/4.2#hfea-rates", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "written", stem: "Two clinics report live births per egg collection in the same year. Their patients have different age distributions. Explain why comparing results within similar age groups would be more informative.",
    markPoints: ["Age can affect the chance of a live birth.", "Comparing similar age groups reduces the influence of patient mix on the difference between clinic rates."],
    markNotes: [{accept: ["age affects the outcome"], notEnough: ["the clinics are different"]}, {accept: ["reduce differences due to the mix of ages"], notEnough: ["matching age makes the groups identical"]}],
    model: "Part of the overall difference could reflect the ages of the people treated. Comparing similar age groups makes that explanation less influential, although other differences can remain.", explain: "Comparing similar age groups reduces the influence of patient mix on the difference between clinic rates.",
    misconception: "Matching age does not establish that the clinic caused a difference.", hintCue: "Besides the service, what differs between the groups?" });
  X("outcome-eligibility", "4.2", "apply", "produce", "f175/4.2#worked", "C:M R:M A:M S:M", {
    catchup: "4.2", type: "written", stem: "A fictional service considers an applicant eligible when both a referral and a completed assessment are recorded. A patient has both. Explain whether eligibility establishes the patient’s individual chance of a live birth.",
    markPoints: ["The patient meets the stated criteria to be considered.", "The decision concerns access and gives no individual probability of a live birth."],
    markNotes: [{accept: ["eligible under the stated rule"], notEnough: ["everyone is eligible"]}, {accept: ["access does not predict an individual outcome"], notEnough: ["eligibility guarantees success"]}],
    model: "Both records satisfy this service’s stated access rule. The eligibility decision gives no numerical estimate of how the patient will respond to treatment.", explain: "The decision concerns access and gives no individual probability of a live birth.",
    misconception: "These criteria apply only to the fictional service in this question.", hintCue: "What outcome does the rule determine?" });

  X("a4-rate", "4.2", "apply", "produce", "f175/a4#compare", "C:M R:M A:M S:M", {
    type: "number", stem: "A clinic starts 200 cycles. 160 reach embryo transfer and 48 lead to a birth. What is the birth rate per cycle started, as a percentage?",
    correct: 24, tolerance: 0, answerUnit: "%", model: "24%",
    explain: "⟦48|200⟧ × 100% = 24%. Per transfer it would be ⟦48|160⟧ = 30%.",
    misconception: "Dividing by 160 gives the rate per transfer, not per cycle started.",
    hintCue: "Use the number of cycles started as the denominator." });
  S("a4-eligible", "4.2", "apply", "produce", "f175/a4#compare", "C:H R:M A:H S:M",
    "A couple meets the eligibility rules for funded IVF. What does this tell them?",
    [["They can be offered treatment, but it does not predict success", ""],
     ["Their treatment is certain to succeed", "Fertility treatment outcomes vary between individuals and cycles."],
     ["They do not need consent forms", "Consent is still required."],
     ["They need no investigations", "Investigations still guide treatment."]],
    "Eligibility decides who is offered treatment. The chance of success depends on other factors such as age.", "Is access the same as success?");
  S("a4-hfea", "4.3", "core", "recognise", "f175/a4#compare", "C:M R:H A:M S:L",
    "What is the role of the HFEA in the UK?",
    [["It licenses and regulates fertility clinics", ""],
     ["It carries out IVF in hospitals", "IVF treatment is carried out in clinics by healthcare professionals."],
     ["It decides each couple's diagnosis", "Diagnosis is a clinical decision, not a role of the regulator."],
     ["It manufactures fertility drugs", "Drug companies make medicines."]],
    "The HFEA licenses clinics, sets rules and publishes information, including success rates.", "Regulator or provider?");
  S("a4-consent", "4.3", "apply", "produce", "f175/a4#compare", "C:H R:M A:H S:M",
    "Why must both partners give written consent before embryos are stored?",
    [["Each person has a say in how embryos from their gametes are used", ""],
     ["Consent makes the embryos more likely to implant", "Consent does not affect implantation."],
     ["Storage is illegal in all cases", "Storage is allowed with consent and a licence."],
     ["Only the clinic decides what happens to embryos", "Written consent records people's choices; a clinic cannot assume it has sole authority."]],
    "Consent protects each person's right to decide how their gametes and embryos are used.", "Whose gametes formed the embryos?");
  X("a4-written", "4.1", "stretch", "transfer", "f175/a4#compare", "C:H R:M A:H S:H", {
    type: "written", stem: "A woman has blocked oviducts and her partner has a low sperm count. Explain which treatment is most suitable.",
    markPoints: ["IUI is not suitable because fertilisation would still need an open oviduct.", "IVF bypasses the oviducts because fertilisation happens in a dish.", "ICSI injects one sperm into each oocyte, which helps with a low sperm count.", "An embryo is then transferred to the uterus."],
    model: "IVF with ICSI: it bypasses the blocked oviducts and overcomes the low sperm count, and an embryo is then transferred.",
    explain: "Match each problem to the step the treatment bypasses.",
    misconception: "Do not credit IUI — it needs an open oviduct.",
    hintCue: "Which treatment avoids the oviduct, and which helps with few sperm?" });

  // ------------------------------------------------------------ further Areas 2 to 4
  S("a2-booking", "2.1", "core", "recognise", "f175/2.1#booking", "C:M R:M A:M S:L",
    "Why does a midwife ask about previous pregnancies at the first antenatal appointment?",
    [["Past history can show what needs closer monitoring", ""],
     ["To decide the baby's blood group", "Blood group is found by a blood test, not history."],
     ["To diagnose the baby's sex", "Sex is not found from the mother's history."],
     ["To replace the need for any scans", "History guides care; it does not replace scans."]],
    "The history identifies topics that may need follow-up, such as earlier complications.", "What can earlier pregnancies tell the team?");
  X("booking-blood-count", "2.1", "core", "produce", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "short",
      "stem": "Which routine booking blood test measures haemoglobin concentration?",
      "accepted": [
          "full blood count",
          "a full blood count",
          "FBC",
          "complete blood count",
          "CBC"
      ],
      "model": "Full blood count.",
      "explain": "A low haemoglobin concentration prompts assessment for anaemia.",
      "misconception": "Blood grouping identifies red-cell antigens. It does not measure haemoglobin.",
      "hintCue": "Name the laboratory test rather than the condition it helps detect."
  });
  X("booking-rhesus", "2.1", "core", "produce", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "short",
      "stem": "Alongside the ABO group, which blood group status is routinely recorded at booking?",
      "accepted": [
          "rhesus D",
          "rhesus D status",
          "RhD",
          "Rh D",
          "rhesus",
          "rhesus status",
          "Rh status",
          "Rh factor",
          "rhesus factor"
      ],
      "model": "Rhesus D status.",
      "explain": "Knowing whether the patient is RhD negative helps the team plan follow-up for possible incompatibility.",
      "misconception": "The result describes the patient’s blood group. It does not establish the foetus’s blood group.",
      "hintCue": "Think of the positive or negative part of a blood group record."
  });
  X("booking-bmi", "2.1", "core", "produce", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "short",
      "stem": "Which index can the midwife calculate from the patient’s height and weight at booking?",
      "accepted": [
          "body mass index",
          "BMI"
      ],
      "model": "Body mass index (BMI).",
      "explain": "Booking BMI contributes to assessment of the patient’s care needs.",
      "misconception": "These are the patient’s measurements. They cannot measure foetal growth.",
      "hintCue": "Give the index, not its units."
  });
  X("booking-pressure", "2.1", "apply", "transfer", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "written",
      "stem": "A patient has one blood pressure reading at booking. A student writes that the patient’s blood pressure is rising. Explain what further evidence would support that statement.",
      "markPoints": [
          "Comparable readings taken at different times are needed.",
          "A later reading or series showing an increase relative to the booking reading would support a rise."
      ],
      "model": "Repeat the measurement under comparable conditions. A higher later reading compared with the booking value would show an increase between those visits.",
      "explain": "A single reading gives a starting value. A change needs at least two time points.",
      "misconception": "Being above a reference value is different from rising over time.",
      "hintCue": "What comparison does the word rising require?"
  });
  X("booking-urine", "2.1", "apply", "transfer", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "written",
      "stem": "A urine test at booking detects protein. Explain why the team follows up this result before drawing a conclusion.",
      "markPoints": [
          "Protein in urine is a finding with more than one possible explanation.",
          "Repeat testing or assessment alongside other findings such as blood pressure helps the team interpret it."
      ],
      "model": "The result flags a finding that needs checking. The team can repeat the test and consider blood pressure and other findings before deciding what it means.",
      "explain": "A screening result guides further assessment.",
      "misconception": "A single positive urine result cannot identify a specific disorder on its own.",
      "hintCue": "Distinguish the observation from its possible causes."
  });
  X("booking-family", "2.1", "apply", "transfer", "f175/2.1#personal-needs", "C:M R:M A:M S:M", {
      "type": "written",
      "stem": "The baby’s biological father has a family history of an inherited disorder. Explain why it is recorded even though the pregnant patient has no affected relatives.",
      "markPoints": [
          "A child inherits alleles from both biological parents.",
          "This history can guide discussion or further assessment of risk. It cannot establish whether the foetus is affected."
      ],
      "model": "The father can pass on an allele, so his family history contributes to the risk assessment. The family history alone cannot determine which alleles this foetus inherited.",
      "explain": "A family history provides a reason to investigate.",
      "misconception": "An unaffected maternal family does not exclude inheritance from the father.",
      "hintCue": "Think about the source of the child’s alleles."
  });
  X("booking-privacy", "2.1", "apply", "transfer", "f175/2.1#personal-needs", "C:M R:M A:M S:M", {
    type: "written", stem: "A patient comes to booking with their partner. Explain why the midwife offers time alone with the patient and how that conversation could inform the care plan.",
    markPoints: ["Privacy can help the patient raise a sensitive concern, such as feeling unsafe at home.", "The team can discuss support or safeguarding appropriate to the concern. Other reasoned examples are valid."],
    model: "A patient may feel unable to talk about safety at home while their partner is present. In private they can raise a concern, and the midwife can explain the support and safeguarding options.",
    explain: "Connect the reason for privacy to a practical consequence for this patient’s care.",
    misconception: "Offering privacy is appropriate even when nobody has disclosed a problem.",
    hintCue: "Think about what could affect the patient’s willingness to speak openly." });
  X("booking-infection", "2.1", "core", "produce", "f175/2.1#booking-tests", "C:M R:M A:M S:M", {
      "type": "short",
      "stem": "The routine antenatal infection screen includes HIV and syphilis. Which hepatitis virus is also included?",
      "accepted": [
          "hepatitis B",
          "hepatitis B virus",
          "HBV",
          "B",
          "hep B"
      ],
      "model": "Hepatitis B virus.",
      "explain": "Identifying infection allows appropriate follow-up and care to reduce transmission to the baby.",
      "misconception": "Different hepatitis viruses are distinct infections. The routine antenatal screen includes hepatitis B.",
      "hintCue": "Give the type of hepatitis."
  });
  S("a3-weight", "3.2", "apply", "produce", "f175/a3#causes", "C:M R:M A:M S:M",
    "An athlete with very low body fat has stopped having periods. Which explanation fits?",
    [["Low body weight can stop ovulation", ""],
     ["Her oviducts have become blocked by exercise", "Exercise does not block the oviducts."],
     ["Her uterus has stopped making progesterone", "Progesterone is a hormone produced by ovarian tissue; this option misidentifies the organ."],
     ["She has an ectopic pregnancy", "An ectopic pregnancy cannot be inferred from the information given."]],
    "Very low body weight can disrupt hormone signals, so ovulation and periods stop.", "Which step needs enough body fat?");
  S("a4-embryologist", "4.1", "core", "recognise", "f175/a4#methods", "C:M R:M A:M S:L",
    "In an IVF clinic, who usually carries out fertilisation in the laboratory?",
    [["An embryologist", ""],
     ["A midwife", "Midwives care for women in pregnancy and birth."],
     ["A pharmacist", "Pharmacists supply medicines."],
     ["A radiographer", "Radiographers carry out imaging."]],
    "Embryologists handle gametes and embryos in the laboratory, including ICSI.", "Who works with embryos in the lab?");
  S("a4-bypass", "4.1", "apply", "produce", "f175/a4#transfer", "C:M R:M A:M S:M",
    "Why does an embryo still need to implant after IVF transfer?",
    [["Transfer places it in the uterus, but attaching to the lining is a separate step", ""],
     ["Transfer places the embryo directly into the placenta", "The placenta forms only after implantation."],
     ["The embryo is fertilised again inside the uterus", "Fertilisation happened in the dish."],
     ["Transfer makes implantation certain", "Implantation is uncertain."]],
    "Transfer places the embryo in the uterus; implantation into the lining may or may not follow.", "Is transfer the same as implantation?");

  // ---- Development, care plans and regulators (1.3, 2.2, 2.5, 3.4), added 21 Dec
  X("development-cleavage", "1.3", "core", "produce", "f175/1.3.development#early", "C:L R:M A:L S:L", {
    catchup: "1.3.development", type: "short", stem: "What is the collective name for the early cell divisions of a zygote?",
    accepted: ["cleavage", "cleavage divisions", "embryonic cleavage"], model: "Cleavage",
    explain: "Cleavage consists of repeated mitotic divisions. Cell number increases and individual cells get smaller.",
    misconception: "Mitosis is the type of division. The question asks for the name of this early series of divisions.", hintCue: "Recall the term used before the blastocyst forms." });
  X("development-cell-size", "1.3", "apply", "transfer", "f175/1.3.development#early", "C:M R:M A:L S:M", {
    catchup: "1.3.development", type: "written", stem: "During observation of an early embryo, the cell count rises from four to eight. Its overall size barely changes. Explain how cleavage accounts for both observations.",
    markPoints: ["Repeated mitotic divisions increase the number of cells.", "The existing material is divided among smaller cells, so cell number can rise with little change in overall size."],
    markNotes: [{accept:["Each round of mitosis produces daughter cells."],notEnough:["It grows."]},{accept:["Each daughter cell takes a smaller share of the original cytoplasm."],notEnough:["The microscope changed the size."]}],
    model: "During cleavage, the early cells divide by mitosis. The existing cytoplasm is shared among more, smaller cells, so the whole embryo can stay about the same size.",
    explain: "Cell number and overall size measure different changes.", misconception: "Doubling the number of cells need not double the size of the embryo.", hintCue: "What happens to the cytoplasm when an early cell divides?" });
  X("development-lining", "1.3", "core", "produce", "f175/1.3.development#early", "C:L R:M A:L S:L", {
    catchup: "1.3.development", type: "short", stem: "Which tissue of the uterus receives the implanting blastocyst?",
    accepted: ["endometrium", "the endometrium", "uterine lining", "the uterine lining", "lining of the uterus", "womb lining", "lining of the womb", "endometrial lining", "uterus lining", "uterine endometrium", "endometrial tissue"], model: "The endometrium (uterine lining)",
    explain: "Implantation begins when the blastocyst attaches to the lining of the uterus.",
    misconception: "The oviduct is the usual site of fertilisation.", hintCue: "Think of the layer inside the uterus." });
  X("development-dating", "1.3", "apply", "produce", "f175/1.3.development#later", "C:M R:M A:L S:M", {
    catchup: "1.3.development", type: "number", stem: "A pregnancy is dated at 15 completed weeks from the last menstrual period. Fertilisation took place two weeks after that period began. Calculate the number of completed weeks since fertilisation.",
    correct: 13, tolerance: 0, answerUnit: "weeks", model: "13 weeks",
    explain: "Fertilisation is the later starting point. The time since fertilisation is 15 − 2 = 13 weeks.",
    misconception: "Adding two weeks would give a longer interval from the later starting point.", hintCue: "Which starting point gives the shorter interval?" });
  X("development-exchange", "1.3", "apply", "transfer", "f175/1.3.development#later", "C:M R:M A:L S:M", {
    catchup: "1.3.development", type: "written", stem: "Fetal blood leaving the placenta contains more oxygen and less carbon dioxide than when it arrived. Explain both changes.",
    markPoints: ["Oxygen moves from maternal blood across the placenta into fetal blood.", "Carbon dioxide moves from fetal blood across the placenta into maternal blood."],
    markNotes: [{accept: ["Oxygen diffuses from the maternal side to the fetal side."], notEnough: ["The fetus needs oxygen."]}, {accept: ["Carbon dioxide diffuses out of fetal blood towards the maternal blood."], notEnough: ["The two blood supplies mix."]}],
    model: "The two blood supplies normally stay separate. Oxygen crosses from maternal to fetal blood. Carbon dioxide crosses in the opposite direction, so fetal blood leaves with less of it.",
    explain: "Trace each substance from its source to its destination.", misconception: "Substances can cross the placenta while the blood in each circulation stays separate.", hintCue: "For each gas, think about which blood gains it." });
  X("development-movement", "1.3", "apply", "transfer", "f175/1.3.development#later", "C:M R:M A:M S:M", {
    catchup: "1.3.development", type: "written", stem: "A scan showed fetal movement before the pregnant person first felt it at 19 weeks. Explain why the two observations agree.",
    markPoints: ["The fetus can move before the pregnant person can feel the movement.", "The scan detected movement directly; the later date records when it was first felt."],
    markNotes: [{accept:["Fetal movement begins earlier than the first movements a person notices."],notEnough:["The dates are different."]},{accept:["The two observations detect movement in different ways."],notEnough:["The scan must have been wrong."]}],
    model: "The scan could show a movement too small for the pregnant person to feel. The later date records first awareness of movement, so it does not date the first movement itself.",
    explain: "Distinguish the event from when someone can detect it.", misconception: "First feeling a movement does not mean movement began that day.", hintCue: "What did each observer detect?" });
  X("development-maturity", "1.3", "apply", "transfer", "f175/1.3.development#later", "C:M R:M A:L S:M", {
    catchup: "1.3.development", type: "written", stem: "A student says that because lungs begin forming in the embryo, a baby born at 32 weeks should have fully mature lungs. Explain the flaw in this reasoning.",
    markPoints: ["An organ can be present while it is still developing.", "Lung maturation continues in the fetal period, so a preterm baby may need breathing support."],
    markNotes: [{accept:["Starting to form does not mean that an organ is fully functional."],notEnough:["The lungs exist."]},{accept:["At 32 weeks the lungs may be less mature than at term."],notEnough:["All babies born early cannot breathe."]}],
    model: "The lungs begin to form during embryonic development. They continue to mature during the fetal period, so at 32 weeks a baby may need help with breathing.",
    explain: "Link the stage of organ formation to the later change in function.", misconception: "Birth before 37 completed weeks is preterm; breathing needs vary.", hintCue: "How does organ maturation differ from organ formation?" });
  X("development-methods", "1.3", "apply", "transfer", "f175/1.3.development#early", "C:M R:H A:L S:M", {
    catchup: "1.3.development", type: "written", stem: "Compare what happens just before and just after a zygote forms in conventional IVF and ICSI.",
    markPoints: ["In conventional IVF, sperm and eggs are brought together; in ICSI a sperm is injected into an egg.", "If a zygote forms, early mitotic divisions can follow in both methods."],
    markNotes: [{accept:["A sperm enters the egg in conventional IVF, while ICSI uses injection."],notEnough:["Both take place in a laboratory, without distinguishing the methods."]},{accept:["In both methods the zygote can undergo cleavage."],notEnough:["Every fertilised egg will implant."]}],
    model: "With conventional IVF, sperm are placed with the eggs. With ICSI, a sperm is injected into an egg. After successful fertilisation, the resulting zygote can undergo cleavage in either method.",
    explain: "Give one difference in how sperm enters the egg and one shared developmental step.", misconception: "Injection does not replace cleavage or guarantee further development.", hintCue: "Which step differs before there is a zygote?" });
  X("development-location", "1.3", "apply", "transfer", "f175/1.3.development#early", "C:M R:M A:L S:M", {
    catchup: "1.3.development", type: "written", stem: "After IUI, sperm have been placed in the uterus. Explain why this does not show that fertilisation or implantation has occurred.",
    markPoints: ["A sperm must still reach and fertilise an egg, usually in an oviduct.", "The early embryo must develop to the blastocyst stage and attach to the uterine lining."],
    markNotes: [{accept:["IUI places sperm, rather than a fertilised egg, in the uterus."],notEnough:["Treatment was given."]},{accept:["Implantation requires a blastocyst to attach to the endometrium."],notEnough:["Sperm are in the uterus."]}],
    model: "IUI delivers sperm. A sperm must still meet and fertilise an egg in an oviduct. The early embryo then needs to develop into a blastocyst and implant in the uterine lining.",
    explain: "Trace what happens between the procedure and implantation.", misconception: "The site where sperm is placed is not evidence of where fertilisation occurred.", hintCue: "What has the procedure actually placed in the uterus?" });
  S("a1-blastocyst", "1.3", "core", "produce", "f175/1.3.development#early", "C:M R:M A:M S:M",
    "Which sequence takes a fertilised egg to the start of implantation?",
    [["Zygote, cleavage, blastocyst, attachment to the uterine lining", ""], ["Blastocyst, zygote, cleavage, attachment", "The blastocyst is already made of many cells."], ["Zygote, attachment, cleavage, blastocyst", "Cleavage starts before implantation."], ["Cleavage, zygote, blastocyst, attachment", "Cleavage begins after a zygote has formed."]],
    "The zygote divides to form an early embryo. At the blastocyst stage it can begin to implant.", "Which stage is a single fertilised cell?");
  S("a1-fetus-week", "1.3", "core", "produce", "f175/1.3.development#later", "C:M R:M A:M S:M",
    "From about which time after fertilisation is the developing baby called a fetus?",
    [["From week 9", ""], ["From day 1", "At day 1 there is a zygote."], ["From week 2", "At week 2 implantation is finishing."], ["From week 30", "The fetal stage starts long before this."]],
    "The embryo stage lasts to the end of week 8.", "When does the embryo stage end?");
  const careLesson = "2.2.careplan";
  function careResponse(id, step, stem, point, secondPoint, model, misconception, hintCue) {
    X("care-" + id, "2.2", "apply", "produce", "f175/" + careLesson + "#" + step, "C:M R:M A:M S:M", {
      catchup: careLesson, type: "written", stem, markPoints: [point, secondPoint],
      markNotes: [{accept: [point], notEnough: [misconception]}, {accept: [secondPoint], notEnough: []}],
      model, explain: model, misconception, hintCue
    });
  }
  careResponse("history", "parts", "A booking record mentions diabetes in an earlier pregnancy. Explain why the midwife keeps this information even when the patient feels well.",
    "Previous gestational diabetes raises the risk of it recurring.", "History helps the team decide which checks to discuss even before symptoms appear.",
    "Earlier gestational diabetes raises the chance of it happening again. The team can discuss appropriate testing during this pregnancy.", "The history proves diabetes has returned.", "How can a previous condition inform the next check?");
  careResponse("scan", "people", "One scan estimates fetal size. Explain what a later scan could add to a discussion about growth.",
    "One measurement estimates size at one point in time.", "The team can assess growth between the scans.",
    "The first estimate describes size at one time. A later measurement allows the team to assess change over the interval.", "A single scan measures growth rate.", "How many time points are needed for a change?");
  careResponse("language", "people", "A leaflet says ‘monitor fetal growth’. Describe how a midwife could explain this phrase and check that the explanation was clear.",
    "Use everyday language to explain that the team is checking how the baby grows.", "Ask the patient to explain what they understand the scan will show.",
    "The midwife could say, ‘We will check how your baby is growing.’ Asking the patient to describe the purpose in their own words can reveal anything that needs explaining again.", "Hand over the leaflet again.", "How could the midwife find out what the patient understood?");
  careResponse("access", "people", "An extra visit could detect a change earlier. The patient says the visit means losing a shift at work. Discuss the benefit and the personal cost in this example.",
    "Earlier detection can allow earlier follow-up.", "Losing a shift could reduce the patient’s income.",
    "An earlier check may reveal a change that needs follow-up. Missing a shift could reduce income. Discussing appointment times could help the patient weigh the options.", "More appointments are always better.", "What might change for the patient outside the clinic?");
  careResponse("choice", "people", "A patient is worried about an offered test. Explain how the team can support a decision before asking for consent.",
    "The discussion covers the purpose, possible benefits and risks.", "Invite questions and give the patient the opportunity to decide.",
    "Explain what the test could show and any relevant risks or discomfort. Give the patient time for questions and a choice about proceeding.", "Booking a test means the patient has agreed.", "What information does the patient need to choose?");
  careResponse("classes", "parts", "Describe one way an antenatal class and a clinical investigation could help a patient in different ways.",
    "A class provides preparation or support, such as learning what to expect during birth.", "An investigation provides information about health, such as a scan showing fetal size.",
    "A class can prepare someone for birth and give them a chance to ask questions. An investigation such as an ultrasound scan provides information about the pregnancy.", "A class diagnoses complications.", "What is the purpose of each activity?");
  careResponse("referral", "people", "A midwife refers a patient to an obstetrician after repeated high blood pressure readings. Explain what the referral adds to routine care.",
    "The high readings raise concern and need specialist assessment.", "An obstetrician can consider further tests or management alongside routine care.",
    "Repeated high readings need assessment. The obstetrician can review the findings and discuss further investigations alongside routine midwifery care.", "Referral alone confirms pre-eclampsia.", "What is the difference between assessing a risk and confirming a diagnosis?");
  X("care-effects", "2.2", "core", "complete", "f175/2.2.careplan#people", "C:M R:M A:L S:L", {
    catchup: careLesson, type: "sort", stem: "Classify the main effect described in each example.", groups: ["Physical", "Psychological", "Practical"],
    rows: [["Soreness after a blood sample",0],["Worry while waiting for results",1],["Rearranging childcare for a visit",2],["Reassurance after discussing a result",1]],
    model: "Soreness is physical. Worry and reassurance concern feelings. Childcare arrangements are practical.",
    explain: "Classify the particular effect described. A single investigation can have several different effects.", misconception: "Every effect of a blood test is physical.", hintCue: "Does the example describe the body, a feeling or a practical arrangement?" });
  X("care-roles", "2.2", "core", "complete", "f175/2.2.careplan#people", "C:M R:M A:L S:L", {
    catchup: careLesson, type: "sort", stem: "Match each activity to the professional carrying out that role.", groups: ["Midwife","Sonographer","Obstetrician"],
    rows: [["Leading routine antenatal checks in a low-risk pregnancy",0],["Recording the history at a routine booking visit",0],["Obtaining ultrasound images at the scan appointment",1],["Providing specialist medical assessment of a pregnancy complication",2]],
    model: "The midwife leads routine midwifery care. A sonographer obtains scan images. An obstetrician provides specialist medical assessment.",
    explain: "The team combines routine support, imaging and specialist medical care.", misconception: "Every antenatal appointment requires an obstetrician.", hintCue: "Which activity involves imaging?" });
  S("a2-obstetrician", "2.2", "core", "produce", "f175/2.2.careplan#people", "C:M R:M A:M S:M",
    "Which professional is a doctor specialising in higher-risk pregnancy?",
    [["Obstetrician", ""], ["Sonographer", "A sonographer carries out scans."], ["Health visitor", "A health visitor supports young families."], ["Embryologist", "An embryologist works in a fertility laboratory."]],
    "Obstetricians specialise in pregnancy and birth.", "Think of the doctor for complications.", careLesson);
  X("antenatal-guidance-body", "2.5", "core", "produce", "f175/2.5.regulators#nice", "C:M R:M A:M S:M", {
    type: "short",
    stem: "Which organisation publishes the national evidence-based antenatal care guideline used by maternity teams in England? Give its name or initials.",
    accepted: ["NICE", "the National Institute for Health and Care Excellence", "National Institute for Health and Care Excellence"],
    model: "National Institute for Health and Care Excellence (NICE)",
    explain: "NICE reviews the evidence and publishes recommendations for care.",
    misconception: "An integrated care board plans services for a local population.",
    hintCue: "The question asks who publishes the guideline."
  });
  X("antenatal-evidence", "2.5", "apply", "transfer", "f175/2.5.regulators#nice", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A maternity team proposes a new routine check because one patient benefited. Explain why a guideline panel would consider a wider range of evidence.",
    markPoints: ["One experience cannot show how often the check helps across eligible patients.", "Wider evidence helps weigh benefits against harms or burdens."],
    markNotes: [{"accept": ["That person may differ from other patients."], "notEnough": ["The patient’s experience has no value."]}, {"accept": ["Comparisons can show whether offering the check improves outcomes overall."], "notEnough": ["More people always means the check works."]}],
    model: "One person’s benefit does not establish the usual effect. Evidence from other patients and comparisons helps the panel judge benefits and possible harms.",
    explain: "Connect the evidence available to the decision about routine care.",
    misconception: "An individual success is insufficient to recommend a check for everyone.",
    hintCue: "What would the panel need to know about other patients?"
  });
  X("antenatal-access", "2.5", "apply", "transfer", "f175/2.5.regulators#icb", "C:M R:M A:M S:M", {
    type: "written",
    stem: "In one area of England, travel time prevents people attending antenatal appointments. Explain one action the integrated care board (ICB) could take with maternity providers and how it could improve access.",
    markPoints: ["Arrange provision closer to the population affected or another relevant service change.", "A more manageable journey could reduce missed appointments."],
    markNotes: [{"accept": ["Commission outreach appointments in the area."], "notEnough": ["Write a new national clinical guideline."]}, {"accept": ["Shorter journeys could make appointments easier to attend."], "notEnough": ["It would improve everything."]}],
    model: "The ICB could work with providers to arrange a local clinic. A shorter journey could help more people attend the appointments offered.",
    explain: "Give a commissioning action and link it to the stated barrier.",
    misconception: "A national recommendation alone does not supply a local appointment.",
    hintCue: "What is preventing attendance here?"
  });
  X("antenatal-choice", "2.5", "apply", "transfer", "f175/2.5.regulators#nice", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A recommended antenatal check is offered. After discussing its benefits and limits, a patient with capacity declines. Assess the claim that the guideline requires the team to carry it out.",
    markPoints: ["The recommendation guides the offer and discussion of care.", "The patient can decline after an informed discussion."],
    markNotes: [{"accept": ["The team should explain the relevant benefits and limitations."], "notEnough": ["Guidance has no role."]}, {"accept": ["A recommendation does not provide consent for the procedure."], "notEnough": ["The ICB can consent for the patient."]}],
    model: "The recommendation supports offering the check. The patient’s informed choice still matters, so the offer does not authorise the team to proceed without consent.",
    explain: "Distinguish offering a service from obtaining consent.",
    misconception: "A recommendation is not an individual decision.",
    hintCue: "Who makes the decision about accepting the check?"
  });
  X("antenatal-roles", "2.5", "core", "produce", "f175/2.5.regulators#nice", "C:M R:M A:M S:L", {
    type: "written",
    stem: "Describe one role of NICE and one role of an integrated care board (ICB) in antenatal care.",
    markPoints: ["NICE publishes guidance, based on evidence, about the care to offer.", "An ICB plans and pays for local NHS maternity services."],
    markNotes: [{"accept": ["NICE makes national recommendations for antenatal care."], "notEnough": ["NICE carries out the checks."]}, {"accept": ["The ICB decides how local maternity services are provided, or monitors their quality."], "notEnough": ["The ICB writes the national guideline."]}],
    model: "NICE publishes evidence-based guidance about antenatal care. An integrated care board plans and pays for maternity services in its local area.",
    explain: "NICE gives national guidance. An integrated care board arranges local services.",
    misconception: "NICE and integrated care boards do different jobs: guidance and local planning.",
    hintCue: "Which one is national, and which one is local?"
  });
  X("antenatal-offer-rate", "2.5", "apply", "transfer", "f175/2.5.regulators#icb", "C:M R:M A:M S:M", {
    type: "number",
    stem: "A service reviews 80 eligible patients. A check was offered to 68, and 60 accepted. Calculate the percentage of eligible patients recorded as having been offered the check.",
    correct: 85,
    tolerance: 0,
    answerUnit: "%",
    model: "85%",
    explain: "68 ÷ 80 × 100% = 85%. Count all recorded offers, including those that were not accepted.",
    misconception: "60 ÷ 80 measures acceptance among eligible patients, which answers a different question.",
    hintCue: "Which count includes everyone who received an offer?"
  });
  X("antenatal-measure", "2.5", "apply", "transfer", "f175/2.5.regulators#icb", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A clinic reports that 70 patients attended before an extra clinic opened and 84 attended afterwards. Assess whether these counts establish that a higher proportion of eligible patients attended.",
    markPoints: ["The number eligible in each period is needed.", "Compare attendance divided by the eligible total for each period."],
    markNotes: [{"accept": ["The eligible population may also have increased."], "notEnough": ["84 is larger than 70."]}, {"accept": ["Compare percentages using a consistent definition of eligibility."], "notEnough": ["Calculate the increase in visits alone."]}],
    model: "Attendance increased in number. To judge the proportion, compare the number attending with the eligible population in each period.",
    explain: "Define the comparison before judging whether access improved.",
    misconception: "A larger count need not mean a larger proportion.",
    hintCue: "What group could have changed in size?"
  });
  X("antenatal-quality", "2.5", "apply", "transfer", "f175/2.5.regulators#nice", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A maternity service finds several eligible records with no documented offer of a recommended check. Explain how it could use this finding to improve care.",
    markPoints: ["Investigate whether offers were missed or documentation was incomplete.", "Address the cause and review later records to see whether offers are reliably made and recorded."],
    markNotes: [{"accept": ["Review the records and discuss the process with staff."], "notEnough": ["Assume all patients refused."]}, {"accept": ["Change the process and repeat the audit against the same criterion."], "notEnough": ["The audit alone fixes the problem."]}],
    model: "Check whether offers were missed or simply not recorded. Address the cause, then review later records to see whether practice has improved.",
    explain: "Use the recommendation as a comparison and follow up the change.",
    misconception: "An empty field does not establish a patient’s choice.",
    hintCue: "What does the missing entry actually show?"
  });
  X("antenatal-delivery", "2.5", "apply", "transfer", "f175/2.5.regulators#icb", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A local service commissions more antenatal appointments. A patient assumes this determines which check they personally need. Explain who plans the service and how the individual decision is made.",
    markPoints: ["The ICB plans or commissions local capacity with providers.", "The clinical team and patient discuss the relevant guidance, individual circumstances and preferences."],
    markNotes: [{"accept": ["The board arranges services for the local population."], "notEnough": ["NICE books individual appointments."]}, {"accept": ["An individual decision uses clinical judgement and informed choice."], "notEnough": ["Having a funded appointment establishes consent."]}],
    model: "The integrated care board (ICB) helps arrange capacity for the local population. The patient and care team consider guidance and individual circumstances when deciding about a particular check.",
    explain: "Decisions about local capacity and individual care answer different questions.",
    misconception: "Funding a service does not decide what every patient needs.",
    hintCue: "Who knows the individual patient’s circumstances?"
  });
  S("a2-icb", "2.5", "core", "produce", "f175/2.5.regulators#icb", "C:M R:M A:M S:M",
    "What does an integrated care board (ICB) do for maternity care?",
    [["Plans and funds local services", ""], ["Writes national research guidance", "NICE writes national guidance."], ["Carries out each woman's scans", "Sonographers carry out scans."], ["Delivers babies on the ward", "Midwives and obstetricians deliver babies."]],
    "ICBs arrange NHS services for their area.", "Is its role local or national?");
  X("roles-gp", "3.4", "core", "produce", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "short",
    stem: "In UK primary care, which type of doctor usually takes the first fertility history and can refer a patient to a specialist?",
    accepted: ["GP", "a GP", "general practitioner", "family doctor", "general practice doctor"],
    model: "A general practitioner (GP).",
    explain: "The GP reviews the history and can arrange an initial assessment or referral.",
    misconception: "An embryologist works in the laboratory.",
    hintCue: "Give the primary-care role."
  });
  X("roles-referral", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A GP refers a patient after taking a fertility history. Explain what the referral allows the specialist to do and why the referral alone cannot establish a cause.",
    markPoints: ["The specialist can review the findings and arrange relevant investigations.", "Referral indicates a need for assessment; it supplies no test result identifying a cause."],
    markNotes: [{"accept": ["interpret earlier findings or investigate further"], "notEnough": ["saying only that another appointment is booked"]}, {"accept": ["history may suggest a possibility without confirming it"], "notEnough": ["assuming that referral proves blocked oviducts"]}],
    model: "A specialist can decide which investigations would answer the outstanding questions. A referral records the need for that assessment; by itself it does not show which cause, if any, is present.",
    explain: "Separate the purpose of referral from evidence for a diagnosis.",
    misconception: "Referral does not itself mean that treatment is required.",
    hintCue: "Which new evidence has the referral supplied?"
  });
  X("roles-sample", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An embryologist reports the number of sperm moving in a sample. Compare the embryologist’s contribution with the fertility specialist’s use of the result.",
    markPoints: ["The laboratory determines and reports the sample finding.", "The specialist interprets it alongside the history and other findings when discussing options."],
    markNotes: [{"accept": ["examines the sample or records motility"], "notEnough": ["only naming the laboratory"]}, {"accept": ["considers what the result means in context"], "notEnough": ["claiming the number alone selects a treatment"]}],
    model: "The embryologist provides evidence about sperm movement in that sample. The specialist considers how it fits the other evidence and discusses its implications with the patient.",
    explain: "Distinguish measuring a property from making a clinical interpretation.",
    misconception: "A sample measurement cannot establish every possible reason for difficulty conceiving.",
    hintCue: "Who produces the observation, and who uses it in context?"
  });
  X("roles-test-limit", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "An investigation shows that both oviducts are open. Assess the claim that this result also proves ovulation occurred in that cycle.",
    markPoints: ["The result is evidence about the passage through the oviducts.", "Whether an oocyte was released is a different question requiring evidence of ovulation."],
    markNotes: [{"accept": ["addresses tubal patency"], "notEnough": ["saying only that the result is normal"]}, {"accept": ["a timed hormone measurement could provide separate evidence"], "notEnough": ["assuming an open tube proves the ovary released an egg"]}],
    model: "An open oviduct provides a possible route for an oocyte. It does not show that an ovary released one. Evidence about ovulation must come from an investigation of ovarian activity.",
    explain: "Match the measurement to the biological question it can answer.",
    misconception: "Showing a route is available does not show an event occurred.",
    hintCue: "What structure did the investigation examine?"
  });
  X("roles-support", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient understands the test result but feels unable to discuss their anxiety with their partner. Explain how a counsellor could help while preserving the patient’s choice.",
    markPoints: ["The counsellor can listen and help the patient explore feelings or ways of communicating.", "The patient retains the decision about what to share and whether to proceed."],
    markNotes: [{"accept": ["provides a confidential space to discuss concerns"], "notEnough": ["promising a successful pregnancy"]}, {"accept": ["supports the patient to reach their own decision"], "notEnough": ["choosing the treatment for the patient"]}],
    model: "The counsellor can explore what worries the patient and help them think about how to talk about it. Decisions about sharing information and proceeding remain with the patient.",
    explain: "Link emotional support to the concern in the question.",
    misconception: "The counsellor need not order a new investigation to address anxiety.",
    hintCue: "Who decides what the patient shares?"
  });
  X("roles-consent", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#parts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient can repeat the name of an investigation but thinks it guarantees a pregnancy. Explain what the professional needs to clarify before seeking consent.",
    markPoints: ["The investigation can provide information about fertility but cannot guarantee a pregnancy.", "The patient needs to understand this distinction to make a voluntary decision."],
    markNotes: [{"accept": ["a test can inform care without guaranteeing an outcome"], "notEnough": ["repeating the test name more slowly"]}, {"accept": ["invite the patient to explain their understanding or ask questions"], "notEnough": ["assuming agreement because the name was recalled"]}],
    model: "Explain what the test can reveal and that it cannot guarantee pregnancy. Invite the patient to describe what they expect, answer questions and allow them to decide.",
    explain: "Understanding the purpose matters more than repeating a technical term.",
    misconception: "A signed form alone does not correct a misunderstanding.",
    hintCue: "Which expectation is inaccurate?"
  });
  X("roles-burden", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient would need time away from work for another fertility investigation. Discuss one potential benefit and one limitation of undergoing the investigation.",
    markPoints: ["The result may narrow possible causes or inform a later decision.", "Time away from work is a practical burden. Another valid limitation is that the result may leave the cause uncertain."],
    markNotes: [{"accept": ["could help determine whether another test is useful"], "notEnough": ["promising a diagnosis or cure"]}, {"accept": ["time away from work or an associated loss of income", "the result may not identify the cause"], "notEnough": ["stating it costs money without explaining whose cost"]}],
    model: "The result may help narrow the cause and avoid an unhelpful next step. The visit takes time away from work, and useful information is possible rather than guaranteed.",
    explain: "Tie the possible benefit to information and the burden to this patient.",
    misconception: "An investigation is not a treatment outcome.",
    hintCue: "What might be learned, and what does attending require?"
  });
  X("roles-effects", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient reports discomfort after egg collection and worries while awaiting a result. Classify the two effects and explain why laboratory results alone cannot describe both.",
    markPoints: ["Discomfort is physical; worry is psychological.", "A laboratory measurement does not capture the patient’s experience; ask the patient about symptoms and feelings."],
    markNotes: [{"accept": ["bodily discomfort and emotional distress"], "notEnough": ["describing both as physical side effects"]}, {"accept": ["listen to the patient’s account as well as reviewing results"], "notEnough": ["assuming a favourable laboratory result rules out distress"]}],
    model: "Discomfort is a physical effect and worry is a psychological effect. Laboratory findings concern the sample. The patient’s account adds information about how treatment affected them.",
    explain: "Classify what the patient reports before deciding what evidence is needed.",
    misconception: "A normal laboratory result cannot establish that the patient felt well.",
    hintCue: "Who can report the experience directly?"
  });

  X("roles-history", "3.4", "apply", "transfer", "f175/3.4.fertilityplan#parts", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A patient’s cycles range from 28 to 40 days. A blood test on day 21 shows low progesterone. Explain why this result alone cannot show that ovulation failed.",
    markPoints: ["Ovulation can occur later in a longer cycle, so day 21 may be too early to detect the usual rise in progesterone.", "A low value before that rise is compatible with ovulation later in the cycle."],
    markNotes: [{accept:["ovulation may occur earlier or later than predicted"],notEnough:["the patient has irregular cycles without explaining the effect on timing"]},{accept:["the patient might still ovulate after the sample was taken", "this result cannot distinguish late ovulation from anovulation"],notEnough:["assuming the result proves infertility"]}],
    model: "Progesterone normally rises after ovulation. In a longer cycle, ovulation can occur later, so the day 21 sample may precede that rise. The low value is consistent with either late ovulation or no ovulation.",
    explain: "Use the history to ask whether the test actually sampled the intended stage.",
    misconception: "A fixed calendar date does not guarantee a fixed biological stage.",
    hintCue: "What determines when the hormone result is informative?"
  });
  S("a3-counsellor", "3.4", "core", "produce", "f175/3.4.fertilityplan#people", "C:M R:M A:M S:M",
    "A couple feel very anxious during fertility treatment. Which role in the plan addresses this most directly?",
    [["A counsellor", ""], ["An embryologist", "An embryologist works with embryos."], ["A sonographer", "A sonographer produces scans."], ["A phlebotomist", "A phlebotomist takes blood samples."]],
    "Counsellors give emotional support.", "Who supports feelings?");

  // ---- Specification coverage questions, added 22 Dec
  X("contr-barriers", "1.4", "apply", "transfer", "f175/1.4#barriers", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compare how an external condom and a diaphragm reduce the chance of fertilisation. Explain one difference in protection against sexually transmitted infections.",
    markPoints: ["Both make it harder for sperm to reach the oocyte.", "A condom covers the penis and limits contact with semen; a diaphragm covers the cervix and does not offer comparable STI protection."],
    markNotes: [{"accept": ["a physical barrier to sperm"], "notEnough": ["saying only that both prevent pregnancy"]}, {"accept": ["condoms reduce transmission risk; covering the cervix does not prevent similar contact"], "notEnough": ["claiming condoms prevent every infection"]}],
    model: "Both obstruct the route taken by sperm. A condom can also reduce exposure to infectious fluids. A diaphragm with spermicide covers the cervix but does not offer comparable protection against infection.",
    explain: "Match each barrier to its position and the outcome in the question.",
    misconception: "Preventing fertilisation does not automatically prevent infection.",
    hintCue: "Where is each barrier placed?"
  });
  X("contr-devices", "1.4", "apply", "transfer", "f175/1.4#hormones", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Two reversible devices sit inside the uterus. Compare the way a copper IUD and a hormonal IUS reduce the chance of fertilisation.",
    markPoints: ["Copper reduces sperm movement or function.", "Progestogen from the IUS thickens cervical mucus, making it harder for sperm to pass."],
    markNotes: [{"accept": ["copper interferes with sperm reaching or fertilising the oocyte"], "notEnough": ["describing the location alone"]}, {"accept": ["sperm passage is reduced by thicker mucus"], "notEnough": ["claiming both devices release copper"]}],
    model: "Copper affects sperm function. The hormonal IUS releases progestogen, which makes cervical mucus harder for sperm to pass through.",
    explain: "The same location can support different mechanisms.",
    misconception: "An intrauterine device does not act as a cap across the cervix.",
    hintCue: "What substance does each device release?"
  });
  X("contr-injection", "1.4", "apply", "transfer", "f175/1.4#timing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "After someone stops having contraceptive injections, ovulation can take months to resume. Explain how the injection can cause this delay.",
    markPoints: ["The injection releases progestogen over time, so its effect can continue after the last dose.", "Progestogen suppresses ovulation. Ovulation can resume as hormone levels fall."],
    markNotes: [
      {accept: ["the hormone from the last dose remains active for a time"], notEnough: ["the injection lasts a long time without identifying what continues to act"]},
      {accept: ["an oocyte may be released again once the hormonal suppression wears off"], notEnough: ["saying that the injection permanently stops egg production"]}
    ],
    model: "The last injection continues to release progestogen. While its level is high enough, it suppresses ovulation. As the level falls, the ovary can release an oocyte again.",
    explain: "Link the duration of hormone release to the timing of ovulation. The time taken can vary.",
    misconception: "A delay in ovulation does not establish permanent infertility.",
    hintCue: "What substance from the last injection is still acting?"
  });
  X("contr-emergency", "1.4", "apply", "transfer", "f175/1.4#timing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compare the main action of an emergency contraceptive pill with the action of a copper IUD used for emergency contraception.",
    markPoints: ["An emergency pill delays or prevents ovulation.", "Copper interferes with sperm function and reduces the chance of fertilisation."],
    markNotes: [{"accept": ["delays release of an oocyte"], "notEnough": ["stating only that the pill contains a drug"]}, {"accept": ["affects sperm before fertilisation"], "notEnough": ["claiming the copper IUD releases progestogen"]}],
    model: "The emergency pill can delay release of the oocyte. Copper affects the ability of sperm to fertilise an oocyte.",
    explain: "Name the reproductive event affected by each method.",
    misconception: "Emergency contraception does not end an established pregnancy.",
    hintCue: "Which method affects the timing of ovulation?"
  });
  X("contr-calendar", "1.4", "apply", "transfer", "f175/1.4#timing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A calendar prediction assumes ovulation occurs on the same cycle day each month. Explain why this may underestimate the chance of pregnancy when cycles vary.",
    markPoints: ["The day of ovulation can vary.", "Intercourse on a day classified as outside the fertile window may actually occur within it."],
    markNotes: [{"accept": ["the predicted date can be too early or too late"], "notEnough": ["saying only that the calendar is inaccurate"]}, {"accept": ["fertilisation may occur during an unrecognised fertile period"], "notEnough": ["assuming irregular cycles prevent ovulation"]}],
    model: "A change in ovulation timing shifts the fertile window. A day predicted to be outside it can still allow sperm and oocyte to meet.",
    explain: "Link the timing error to the biological consequence.",
    misconception: "Irregular timing does not imply infertility.",
    hintCue: "What happens if the prediction misses the actual fertile window?"
  });
  X("contr-ducts", "1.4", "apply", "transfer", "f175/1.4#timing", "C:M R:M A:M S:M", {
    type: "written",
    stem: "Compare the route blocked by vasectomy with the route blocked by tubal sterilisation. Explain how both reduce the chance of fertilisation.",
    markPoints: ["Vasectomy blocks the sperm ducts, keeping sperm from entering the semen after clearance.", "Tubal sterilisation blocks the oviducts, preventing the sperm and oocyte from meeting."],
    markNotes: [{"accept": ["vas deferens or ducts carrying sperm from the testes"], "notEnough": ["claiming that semen production stops"]}, {"accept": ["fallopian tubes are blocked or divided"], "notEnough": ["saying the ovaries are removed"]}],
    model: "Vasectomy interrupts sperm transport in the sperm ducts. Tubal sterilisation interrupts the route through the oviducts. Both limit the opportunity for sperm and oocyte to meet.",
    explain: "Identify the different ducts and the shared effect.",
    misconception: "Neither procedure requires stopping hormone production.",
    hintCue: "Trace each gamete’s route."
  });
  X("contr-rates", "1.4", "apply", "transfer", "f175/1.4#rates", "C:M R:M A:M S:M", {
    type: "number",
    stem: "In a fictional one-year study, 9 of 150 users of method A and 12 of 300 users of method B became pregnant. Calculate how many more pregnancies per 100 users occurred with A than with B.",
    correct: 2,
    tolerance: 0.001,
    answerUnit: "per 100 users",
    model: "2 more per 100 users over one year.",
    explain: "A: 9 ÷ 150 × 100 = 6 per 100. B: 12 ÷ 300 × 100 = 4 per 100. Subtracting gives 2 more per 100 with A.",
    misconception: "Subtracting the two pregnancy counts overlooks the different numbers of users.",
    hintCue: "Find the number per 100 in each group before subtracting."
  });
  X("contr-use", "1.4", "apply", "transfer", "f175/1.4#rates", "C:M R:M A:M S:M", {
    type: "written",
    stem: "A study reports more pregnancies with typical use of a daily pill than with perfect use. Explain why this can happen even if the pill formulation is identical.",
    markPoints: ["Typical use includes missed or late doses, whereas perfect use follows the instructions consistently.", "Missing doses can reduce the hormonal effect needed to prevent pregnancy."],
    markNotes: [{"accept": ["consistent and correct use versus some incorrect use"], "notEnough": ["assuming typical users receive a weaker pill"]}, {"accept": ["ovulation may be less reliably suppressed with missed combined pills"], "notEnough": ["only restating that the percentages differ"]}],
    model: "Typical users may miss doses. With a combined pill, lower hormone levels can make suppression of ovulation less reliable. The formulation can be identical in both groups.",
    explain: "A difference between groups can reflect how the method is used.",
    misconception: "A group rate cannot determine what happened to any particular user.",
    hintCue: "Which aspect of use differs between the two groups?"
  });

  S("a1-barrier-method", "1.4", "core", "produce", "f175/1.4#barriers", "C:M R:M A:M S:M",
    "How does a condom prevent pregnancy?",
    [["It stops sperm reaching the egg", ""], ["It stops the ovary releasing eggs", "Hormonal methods can stop ovulation."], ["It kills sperm with hormones", "A condom is a barrier and contains no hormones."], ["It cuts and seals the oviducts", "That describes tubal sterilisation."]],
    "A barrier method keeps sperm and egg apart.", "What does a barrier do?");
  S("a1-pill-method", "1.4", "core", "produce", "f175/1.4#effectiveness", "C:M R:M A:M S:M",
    "How does the combined contraceptive pill mainly prevent pregnancy?",
    [["Its hormones stop ovulation", ""], ["It forms a barrier at the cervix", "A diaphragm or cap forms a barrier."], ["It cuts the sperm ducts", "That describes a vasectomy."], ["It kills sperm on contact", "A spermicide kills sperm."]],
    "The hormones in the pill stop an egg being released.", "What do the hormones in the pill prevent?");
  S("a1-sterilisation", "1.4", "core", "produce", "f175/1.4#timing", "C:M R:M A:M S:M",
    "Which method is a surgical form of contraception for men?",
    [["Vasectomy", ""], ["Tubal sterilisation", "Tubal sterilisation is carried out on women."], ["The contraceptive implant", "An implant releases hormones."], ["Fertility awareness", "That is a natural method."]],
    "In a vasectomy the sperm ducts are cut or sealed.", "Which operation is carried out on men?");
  S("a1-pill-interaction", "1.4", "core", "produce", "f175/1.4#interaction", "C:M R:M A:M S:M",
    "Why can some other medicines make the contraceptive pill less effective?",
    [["They lower the level of its hormones", ""], ["They make condoms split more easily", "The pill does not involve condoms."], ["They increase the number of eggs", "These interactions change how some medicines work; there is no evidence here that they increase egg number."], ["They block the oviducts", "Medicines do not block the oviducts."]],
    "Some medicines speed up the breakdown of the pill's hormones or reduce their absorption.", "What does the pill depend on?");
  X("precon-timing", "3.3", "apply", "transfer", "f175/3.3.preconception#care", "C:M R:M A:M S:M", {
    type:"written",stem:"Explain why folic acid is advised before a pregnancy is confirmed when its protective effect concerns the developing embryo.",
    markPoints:["The neural tube develops very early, potentially before pregnancy is recognised.", "Having enough folate at that time reduces the risk of neural tube defects."],
    markNotes:[{accept:["early development of the brain and spinal cord"],notEnough:["babies grow"]},{accept:["reduces the chance of spina bifida"],notEnough:["guarantees a healthy pregnancy"]}],
    model:"The neural tube forms early, so waiting for pregnancy confirmation could miss part of this period. Adequate folate at that stage lowers the risk of defects such as spina bifida.",
    explain:"Link the timing of the advice to the timing of development.",misconception:"Folic acid reduces risk without guaranteeing prevention.",hintCue:"Which structure forms early?" });
  X("precon-progesterone", "3.3", "core", "produce", "f175/3.3.preconception#tests", "C:L R:L A:L S:L", {
    type:"short",stem:"Which hormone can be measured in a blood sample timed after expected ovulation to look for evidence that ovulation occurred?",
    accepted:["progesterone","serum progesterone"],model:"Progesterone",
    explain:"Progesterone usually rises after ovulation. Interpretation depends on when in the cycle the sample was taken.",misconception:"A dye X-ray assesses passage through the oviducts.",hintCue:"Which hormone is released by the corpus luteum?" });
  X("precon-dye-evidence", "3.3", "apply", "transfer", "f175/3.3.preconception#tests", "C:M R:M A:M S:M", {
    type:"written",stem:"Dye appears white on this X-ray. Compare its path on the two sides of the uterus and explain what the difference suggests about the oviducts.",
    figure:pelvicScan("radiopaedia-one-blocked-oviduct-hysterosalpingogram",760,571,"Above a ridged rod, a bright central shape narrows at the bottom. A thin wavy white line extends to the viewer’s right and widens farther out. No corresponding line is visible on the viewer’s left.",35635,"Kewal Arunkumar Mistry","Cropped and converted to WebP"),
    markPoints:["Dye extends from the central uterus along one side; there is no corresponding track on the other.", "The visible passage supports an open tube on that side. The other tube may be blocked."],
    markNotes:[{accept:["a wavy white track on the viewer’s right only"],notEnough:["there is white in the uterus"]},{accept:["one tube fills while obstruction is possible on the other side"],notEnough:["the X-ray proves pregnancy is impossible"]}],
    model:"A white dye track extends from the uterus on the viewer’s right. No matching track is visible on the other side. Dye passage supports an open oviduct on the first side; the other may be blocked.",
    explain:"Compare the paths leaving the uterus. You do not need to name the patient's anatomical left or right.",misconception:"Dye inside the uterus alone does not establish that either oviduct is open.",hintCue:"Look beyond the two upper corners of the central white shape." });
  X("precon-choose-test", "3.3", "apply", "transfer", "f175/3.3.preconception#tests", "C:M R:M A:M S:M", {
    type:"written",stem:"A semen sample contains many sperm, but few move forwards. Explain why the count alone gives an incomplete account of the sample's potential for fertilisation.",
    markPoints:["The count measures how many sperm are present.", "Forward movement helps sperm reach the egg, so motility gives additional information."],
    markNotes:[{accept:["abundance does not measure motility"],notEnough:["there are many sperm"]},{accept:["few may move effectively towards the egg"],notEnough:["fertilisation is impossible"]}],
    model:"The count measures abundance. It does not show whether sperm can move effectively towards the egg. Low forward motility can therefore matter even when many sperm are present.",
    explain:"Semen analysis reports several characteristics because they answer different questions.",misconception:"A single result cannot predict the outcome for a couple with certainty.",hintCue:"What must sperm do before they can meet the egg?" });
  X("precon-compare-outcomes", "3.3", "apply", "transfer", "f175/3.3.preconception#care", "C:M R:M A:M S:M", {
    type:"written",stem:"Participants report less stress after acupuncture. A clinic claims the treatment improves fertility. Explain which part of that claim the reported result leaves untested.",
    markPoints:["The measured outcome was stress, not pregnancy or another fertility outcome.", "Evidence comparing fertility outcomes with an appropriate comparison group would be needed."],
    markNotes:[{accept:["improved wellbeing does not measure conception"],notEnough:["participants liked it"]},{accept:["compare pregnancy outcomes in comparable groups"],notEnough:["collect more stress ratings only"]}],
    model:"The reports describe how participants felt. They do not show whether pregnancy was more likely. That would require a fertility outcome and a suitable comparison group.",
    explain:"The outcome measured must match the claimed benefit.",misconception:"A possible wellbeing benefit cannot establish a fertility benefit.",hintCue:"What did the participants actually report?" });
  X("precon-bmi", "3.3", "apply", "transfer", "f175/3.3.preconception#care", "C:M R:M A:M S:M", {
    type:"written",stem:"Two people have the same BMI. Explain whether that measurement establishes that both ovulated during their most recent cycle.",
    markPoints:["BMI describes mass relative to height.", "It does not measure ovarian activity; cycle-specific evidence is needed."],
    markNotes:[{accept:["body size is a possible risk factor rather than a test for ovulation"],notEnough:["their BMI is the same"]},{accept:["a suitably timed progesterone result would be relevant"],notEnough:["measure their height again"]}],
    model:"BMI uses mass and height. It can be relevant to preconception health but cannot show whether ovulation occurred in a particular cycle. A suitably timed hormone test would address that question.",
    explain:"Distinguish a general health measure from evidence of an event.",misconception:"People with the same BMI need not have identical reproductive function.",hintCue:"What biological event are you trying to detect?" });
  X("precon-direct-view", "3.3", "apply", "transfer", "f175/3.3.preconception#tests", "C:M R:M A:M S:M", {
    type:"written",stem:"A hormone result supports recent ovulation, but pelvic symptoms still need investigation. Explain what a laparoscopy could add and one reason to weigh its use carefully.",
    markPoints:["It provides a direct view of pelvic organs, for example to look for endometriosis.", "It involves surgery and anaesthesia, so the expected information must justify the risks."],
    markNotes:[{accept:["can look for tissue changes outside the uterus"],notEnough:["it gives more information without saying which"]},{accept:["it is more invasive than blood sampling"],notEnough:["it is always the final test"]}],
    model:"The hormone result gives evidence about ovulation. Laparoscopy can reveal visible abnormalities such as endometriosis on pelvic surfaces. It involves surgery and anaesthesia, so the team considers the likely benefit for the individual.",
    explain:"Different tests answer different clinical questions.",misconception:"Evidence of ovulation cannot rule out all pelvic disease.",hintCue:"What can a camera show that a hormone concentration cannot?" });
  S("a3-folic-acid", "3.3", "core", "produce", "f175/3.3.preconception#care", "C:M R:M A:M S:M",
    "Which is part of preconception care?",
    [["Taking folic acid before conception", ""], ["Measuring the nuchal translucency", "That is a screening scan during pregnancy."], ["Transferring an embryo to the uterus", "That is part of IVF."], ["Amniocentesis at about 16 weeks", "That is a diagnostic test in pregnancy."]],
    "Preconception care happens before pregnancy begins.", "Which happens before pregnancy?");
  S("a3-laparoscopy", "3.3", "core", "produce", "f175/3.3.preconception#tests", "C:M R:M A:M S:M",
    "Which fertility test looks directly inside the abdomen with a camera?",
    [["Laparoscopy", ""], ["Semen analysis", "Semen analysis examines sperm."], ["A hormone profile", "A hormone profile is a set of blood tests."], ["Hysterosalpingography", "That uses a dye and X-rays."]],
    "In laparoscopy a thin camera is passed through a small cut.", "Which test is an operation?");
  S("a3-complementary", "3.3", "core", "produce", "f175/3.3.preconception#care", "C:M R:M A:M S:M",
    "Which statement about acupuncture and fertility is most accurate?",
    [["Evidence that it helps fertility is limited", ""], ["It is proven to unblock oviducts", "There is no such evidence."], ["It replaces all medical fertility treatment", "Medical investigations and treatments may still be needed."], ["It is regulated by the HFEA", "The HFEA regulates fertility clinics."]],
    "Complementary therapies may reduce stress, but evidence for improved fertility is limited.", "How strong is the evidence?");
  function pelvicScan(file, width, height, alt, caseId, contributor, adaptation) {
    return {src: "/assets/micrographs/" + file + ".webp", width, height, alt,
      credit: "Case courtesy of " + contributor, source: "https://radiopaedia.org/cases/" + caseId,
      site: "https://radiopaedia.org/", siteName: "Radiopaedia", licenceName: "CC BY-NC-SA 3.0",
      licence: "https://creativecommons.org/licenses/by-nc-sa/3.0/", adaptation};
  }
  X("scan-ovarian-evidence", "3.2", "apply", "transfer", "f175/3.2.images#findings", "C:M R:M A:M S:M", {
    type: "written", stem: "This ovarian scan shows a lump. Describe one visible feature that argues against a simple fluid-filled cyst. Explain why this finding needs further investigation.",
    figure: pelvicScan("radiopaedia-ovarian-tumour-ultrasound", 760, 516, "A dark rounded area contains an uneven grey projection marked by small white crosses.", 78844, "Alexandra Stanislavsky", "Cropped and converted to WebP"),
    markPoints: ["Uneven grey tissue projects into the dark fluid-filled region.", "A solid component needs assessment. Its appearance alone cannot establish whether it is malignant."],
    markNotes: [{accept:["mixed solid and fluid regions"],notEnough:["a lump"]},{accept:["a tumour is possible but the scan cannot establish its type"],notEnough:["this proves cancer"]}],
    model: "Grey tissue projects into the dark fluid-filled space. A simple cyst would contain clear fluid throughout. The solid component needs assessment because the scan alone cannot establish its nature.",
    explain: "Use the pattern inside the lump as evidence.", misconception: "A solid area can occur in both benign and malignant growths.", hintCue: "Compare the echoes inside the lump." });
  X("scan-uterine-mass", "3.2", "apply", "transfer", "f175/3.2.images#findings", "C:M R:M A:M S:M", {
    type: "written", stem: "The scan is centred on a rounded mass attached to the uterus. Explain how its internal appearance supports a solid fibroid over a simple cyst.",
    figure: pelvicScan("radiopaedia-fibroid-ultrasound", 688, 816, "Two crosses mark the edges of a rounded area containing streaks of different shades of grey.", 12850, "Maulik S Patel", "Cropped to one view and converted to WebP"),
    markPoints: ["Grey echoes are visible within the mass.", "Solid tissue reflects ultrasound internally, whereas clear fluid in a simple cyst usually looks dark throughout."],
    markNotes: [{accept:["streaks or texture within the lump"],notEnough:["round outline"]},{accept:["the echoes fit tissue rather than clear fluid"],notEnough:["all fibroids look identical"]}],
    model: "The mass has streaks of grey within it. These internal echoes fit solid tissue, as in a fibroid. Clear fluid in a simple cyst would return few internal echoes.",
    explain: "Both solid and fluid-filled masses can be round.", misconception: "Outline alone does not show what a lump contains.", hintCue: "Look between the two crosses." });
  X("scan-lining", "3.2", "apply", "transfer", "f175/3.2.images#scarring", "C:M R:M A:M S:M", {
    type: "written", stem: "In this section across the uterus, describe the appearance of the pale lining. Explain which step in reproduction could be affected if scarring caused this change.",
    figure: pelvicScan("radiopaedia-scarred-uterus-across-ultrasound", 760, 513, "Within grey tissue, two paler areas lie side by side with a darker band between them.", 14540, "Maulik S Patel", "Cropped and converted to WebP"),
    markPoints: ["The pale lining appears divided by a darker band.", "Scarring can reduce the area of healthy lining available for an embryo to implant."],
    markNotes: [{accept:["two separate pale regions"],notEnough:["the uterus is abnormal"]},{accept:["implantation could be less likely"],notEnough:["the ovary cannot release an egg"]}],
    model: "The pale lining appears in two parts separated by a darker band. If scarring affects the lining, there may be less healthy surface for an embryo to implant.",
    explain: "Implantation takes place in the uterine lining.", misconception: "The image shows the uterus, so it gives no direct evidence about ovulation.", hintCue: "Where would an embryo normally attach?" });
  X("scope-surface", "3.2", "apply", "transfer", "f175/3.2.images#laparoscopy", "C:M R:M A:M S:M", {
    type: "written", stem: "Describe where the uterus lies in this image. Explain why a smooth outer surface cannot establish that its lining is healthy.",
    figure: {src:"/assets/micrographs/hb-laparoscopy-uterus-oviducts-ovaries.webp",width:760,height:735,alt:"A rounded pink dome lies between two narrow curved structures, with paler oval structures below.",credit:"Hic et nunc",source:"https://commons.wikimedia.org/wiki/File:Female_reproductive_system.jpg",licence:"https://creativecommons.org/licenses/by-sa/3.0/",licenceName:"CC BY-SA 3.0",adaptation:"Resized and converted to WebP"},
    markPoints: ["The uterus is the large central dome between the two oviducts.", "The camera shows the outer surface. The lining inside the uterine cavity is outside this view."],
    markNotes: [{accept:["the central rounded organ above the two ovaries"],notEnough:["a pink organ"]},{accept:["the endometrium is hidden by the wall"],notEnough:["the picture is unclear"]}],
    model: "The central organ is the uterus. The camera shows its outer surface, so scarring of the lining inside the cavity could go unseen.",
    explain: "Consider which surface faces the camera.", misconception: "A normal exterior does not establish a normal interior.", hintCue: "Where is the camera relative to the uterine cavity?" });
  X("scope-spill-limit", "3.2", "apply", "transfer", "f175/3.2.images#laparoscopy", "C:M R:M A:M S:M", {
    type: "written", stem: "During laparoscopy, dye introduced into the uterus emerges from both oviducts. Explain what this shows and why it cannot establish that fertilisation will occur.",
    markPoints: ["Dye travelled through both oviducts, supporting an open passage on each side.", "The test does not show whether an egg is released or whether viable sperm reach and fertilise it."],
    markNotes: [{accept:["both tubes were open to dye during the test"],notEnough:["the whole reproductive system works"]},{accept:["patency does not test egg or sperm function"],notEnough:["pregnancy is uncertain without a reason"]}],
    model: "The dye passed through both oviducts. This supports an open passage on each side, but the test does not show whether ovulation occurs or whether sperm can fertilise the egg.",
    explain: "An open route is one requirement for natural fertilisation.", misconception: "A dye test examines passage through the tubes, not gamete function.", hintCue: "Which processes involving eggs and sperm did the test observe?" });
  S("a3-polycystic-image", "3.2", "core", "recognise", "f175/3.2.images#findings", "C:M R:M A:M S:L",
    "An ultrasound image of an ovary shows many small black circles around its edge. What does this suggest?",
    [["A polycystic ovary", ""], ["A fibroid", "A fibroid is one large, solid, grey lump joined to the uterus."], ["A blocked oviduct", "A blocked oviduct is found by testing whether dye can pass through it."], ["A cyst caused by endometriosis", "That is usually one smooth, round shape filled with even grey."]],
    "The small dark spaces are fluid-filled follicles. This single scan shows their appearance at one point in time.", "Are there many shapes or just one?");
  S("a3-pcos-limit", "3.2", "core", "produce", "f175/3.2.images#findings", "C:M R:M A:M S:M",
    "Why is an ultrasound image not enough on its own to diagnose PCOS?",
    [["The scan needs to be interpreted alongside other clinical findings", ""], ["Ultrasound cannot show the inside of an ovary", "Ultrasound does show follicles inside an ovary."], ["PCOS affects the oviducts and not the ovaries", "The ovaries are relevant to PCOS."], ["Follicles look white, so they are easy to miss", "Follicles contain clear fluid, so they look black."]],
    "Some people have ovaries that look polycystic but do not have the syndrome.", "What else is part of the syndrome?");
  S("a3-laparoscopy-dye", "3.2", "core", "produce", "f175/3.2.images#laparoscopy", "C:M R:M A:M S:M",
    "During a laparoscopy, how can a doctor tell that an oviduct is open?",
    [["Dye put into the uterus comes out of its far end", ""], ["Progesterone in the blood rises before a period", "A rise in progesterone suggests that ovulation has happened."], ["The ovary on that side has many small follicles", "Follicles are in the ovary and do not show if the oviduct is open."], ["The uterus on that side looks smooth and pink", "The outside of the uterus does not show if the oviduct is open."]],
    "Dye can only come out if the oviduct is open all the way along.", "What has to pass along the oviduct?");
  S("a3-tumour-or-cyst", "3.2", "core", "recognise", "f175/3.2.images#findings", "C:M R:M A:M S:M",
    "Which finding on an ultrasound image suggests an ovarian tumour and not a simple cyst?",
    [["A solid grey part as well as black fluid", ""], ["Black fluid with a thin, smooth wall", "Clear fluid inside a thin, smooth wall suggests a simple cyst."], ["Many small black circles around the edge", "Many small follicles suggest a polycystic ovary."], ["A pale lining inside an even muscle wall", "This describes a normal uterus."]],
    "A simple cyst contains only clear fluid. A solid part means that more tests are needed.", "What does solid tissue look like on ultrasound?");
  S("a3-scarring-image", "3.2", "core", "recognise", "f175/3.2.images#scarring", "C:M R:M A:M S:M",
    "On an ultrasound image, a thin, dark band splits the pale lining of the uterus into two parts. What does this suggest?",
    [["Scarring in the uterus", ""], ["A fibroid in the uterus", "Fibroids are solid growths in or around the uterus; appearance and size can vary."], ["A polycystic ovary", "A polycystic ovary has many small black circles around its edge."], ["A blocked oviduct", "A blocked oviduct is found by testing whether dye can pass through it."]],
    "In a normal uterus, the pale lining is one area. Scar tissue can split it.", "What can form in the lining after an infection or an operation?");
  // F175 4.1: link the treatment to the affected part of reproduction.
  const treatmentLesson = "f175/4.1.treatments";
  function treatmentResponse(id, step, stem, points, model, misconception, hintCue) {
    X("treatment-" + id, step === "rules" ? "4.3" : "4.1", "apply", "produce",
      treatmentLesson + "#" + step, "C:M R:M A:M S:M", {
        type: "written", catchup: "4.1.treatments", stem,
        markPoints: points.map(point => point[0]),
        markNotes: points.map(point => ({accept: [point[1]], notEnough: [point[2]]})),
        model, explain: model, misconception, hintCue
      });
  }
  treatmentResponse("follicle", "options", "A patient with absent ovulation receives FSH. A scan later shows a growing follicle. Explain how this change could help the patient conceive and what the scan leaves uncertain.",
    [["FSH stimulates follicle growth, so an egg may mature and later be released.", "The follicle can develop towards ovulation.", "The follicle becomes a baby."],
     ["An egg must be released and meet a sperm for fertilisation. Growth alone does not show that either event occurred.", "The scan shows development, but cannot confirm release or fertilisation.", "A growing follicle proves pregnancy."]],
    "FSH stimulates the follicle to grow. If it matures and releases an egg, a sperm may fertilise that egg. The scan shows growth alone.",
    "Follicle growth, ovulation and fertilisation are separate events.", "Which event is visible on the scan?");
  treatmentResponse("tubes", "options", "Both oviducts are blocked. Eggs are released normally. Explain how repairing an oviduct could help where stimulating ovulation alone would not.",
    [["Repair could restore a route for the gametes to meet.", "Sperm could reach the egg through an open tube.", "Surgery helps."],
     ["More eggs would still face the same blockage.", "Egg release is already occurring.", "Hormones are ineffective in everyone."]],
    "Opening a tube could allow sperm to reach an egg. Stimulating egg release alone would leave the blockage in place.",
    "Repair offers a possible route to fertilisation, without guaranteeing pregnancy.", "Where is the barrier in this case?");
  treatmentResponse("donation", "options", "A person produces no sperm. Their partner ovulates regularly. Explain why donor sperm could address the finding and donor eggs alone could not.",
    [["Donor sperm supply the missing male gamete.", "A donated sperm could fertilise an egg.", "Donation helps fertility."],
     ["An egg is already available but still needs a sperm for fertilisation.", "Donated eggs would still lack a sperm.", "Eggs are unnecessary."]],
    "The partner already releases eggs. A donor can supply sperm for fertilisation. Providing another egg alone would leave the missing gamete unchanged.",
    "Gamete donation supplies a gamete. It does not restart sperm production.", "Which gamete is missing?");
  treatmentResponse("twins", "options", "After ovarian stimulation, two eggs are released. Explain how this could result in non-identical twins.",
    [["Each egg can be fertilised by a different sperm.", "Two separate fertilisations occur.", "Two eggs exist."],
     ["Both resulting embryos must implant and develop.", "Both fertilised eggs develop in the uterus.", "Twins are certain."]],
    "A different sperm may fertilise each egg. If both embryos implant and develop, the twins arise from two separate fertilisations.",
    "Releasing two eggs does not mean both will result in a birth.", "What must happen after egg release?");
  treatmentResponse("consent", "rules", "Two people agreed to store embryos. A clinic now proposes a different use outside their agreement. Explain why the clinic must check what each person has authorised.",
    [["Consent specifies permitted uses.", "Permission to store does not cover every use.", "They signed a form."],
     ["The new use requires valid consent from the people whose gametes formed the embryos.", "The clinic must confirm both have agreed to that use.", "The clinic chooses."]],
    "Storage was authorised for a particular purpose. The clinic needs valid consent covering the proposed use from both gamete providers before proceeding.",
    "A clinic licence does not replace individual consent.", "What did the original agreement cover?");
  treatmentResponse("funding", "rules", "In England, two licensed clinics describe different local NHS funding arrangements. Explain why having the same regulator does not guarantee the same funded offer.",
    [["The HFEA licenses and inspects clinics.", "The regulator oversees clinic standards.", "They follow rules."],
     ["Local NHS commissioners make funding decisions.", "Integrated care boards decide what is funded locally.", "The HFEA pays for cycles."]],
    "HFEA licensing concerns safe, lawful treatment. Local NHS commissioning decisions affect what treatment is funded.",
    "Licensing, clinical guidance and commissioning have different purposes.", "Who oversees standards, and who funds treatment?");
  treatmentResponse("guidance", "rules", "A patient in England reads a NICE guideline about IVF and assumes the NHS will pay for their treatment. Explain what the guideline tells the patient and what still needs checking.",
    [["NICE gives evidence-based recommendations about clinical care.", "NICE advises when IVF may be appropriate.", "NICE licenses the clinic."],
     ["The local NHS funding policy and the patient’s eligibility must be checked.", "Check the integrated care board’s criteria against the patient’s circumstances.", "NICE has already approved payment for this patient."]],
    "NICE gives recommendations about when IVF may be appropriate. To find out whether the NHS will fund this patient’s treatment, the clinic needs to check the local funding criteria and whether the patient meets them.",
    "A national clinical guideline alone cannot establish an individual funding decision.", "Who gives clinical guidance, and whose funding criteria apply locally?");
  X("treatment-roles", "4.3", "core", "complete", treatmentLesson + "#rules", "C:M R:M A:L S:L", {
    catchup: "4.1.treatments", type: "sort", stem: "Sort these responsibilities in England.",
    groups: ["HFEA", "NICE", "Local NHS commissioners"],
    rows: [["Inspect a licensed fertility clinic", 0], ["Publish national clinical guidance", 1], ["Decide local NHS funding provision", 2], ["Publish licensed clinics’ outcome data", 0]],
    model: "The HFEA inspects clinics and publishes outcomes. NICE issues guidance. Local NHS commissioners make funding decisions.",
    explain: "A recommendation can inform a decision without being the decision itself.", misconception: "NICE does not issue fertility clinic licences.", hintCue: "Which tasks involve regulating clinics?" });
  X("treatment-targets", "4.1", "core", "complete", treatmentLesson + "#options", "C:M R:M A:L S:L", {
    catchup: "4.1.treatments", type: "sort", stem: "Group the examples by how they address infertility.",
    groups: ["Stimulate ovarian activity", "Change a physical structure", "Supply a gamete"],
    rows: [["FSH treatment", 0], ["Repair an oviduct", 1], ["Use an egg from a donor", 2], ["Remove a fibroid that distorts the uterine cavity", 1]],
    model: "FSH stimulates the ovaries. Tubal repair and fibroid removal change structures. A donor egg supplies a gamete.",
    explain: "Identify what the treatment changes in the body or supplies from outside it.", misconception: "A donated egg does not cause the recipient’s ovaries to release eggs.", hintCue: "Which examples require an operation?" });
  treatmentResponse("fibroid", "options", "A fibroid distorts the uterine cavity. Eggs are released and fertilisation can occur. Explain which later stage may be affected and how removing this fibroid could help.",
    [["The embryo may have difficulty implanting.", "Attachment to the uterine lining may be affected.", "The egg cannot leave the ovary."],
     ["Removal may reduce the distortion of the cavity.", "Surgery may improve conditions for attachment.", "Surgery guarantees success."]],
    "An embryo may form but have difficulty implanting. Removing a fibroid that distorts the cavity could improve conditions for implantation.",
    "The location matters. Fibroids do not all affect fertility in the same way.", "Where does the embryo attach?");
  treatmentResponse("outcomes", "rules", "A clinic reports that one in four people in a group similar to Maya had a live birth after one cycle. Interpret the figure for Maya, including what remains uncertain.",
    [["It describes an observed proportion in a comparable group.", "A quarter of that group had a live birth.", "The clinic works."],
     ["It does not predict Maya’s individual outcome with certainty.", "It cannot promise a birth after four cycles.", "Exactly one of Maya’s first four cycles will work."]],
    "One quarter of that group had a live birth. The figure gives Maya context for a discussion, but it cannot tell her whether her own cycle will result in a birth.",
    "A group proportion is not a schedule of individual outcomes.", "Whose outcomes were actually observed?");
  S("a4-clomiphene", "4.1", "core", "produce", "f175/4.1.treatments#options", "C:M R:M A:M S:M",
    "What is clomiphene used for in fertility treatment?",
    [["To start ovulation", ""], ["To unblock the oviducts", "Surgery, not clomiphene, treats blocked oviducts."], ["To increase sperm movement", "Low sperm motility is a male-factor problem; this question concerns the medicine's use in ovarian fertility treatment."], ["To prevent implantation", "That would prevent pregnancy."]],
    "Clomiphene is a medicine that brings about ovulation.", "What is missing when a woman is not ovulating?");

  // ------------------------------------------------ Full sets for the three conception lessons (30 Dec)
  // Each lesson's Revise needs at least ten questions on what that lesson teaches.
  const C = (id, section, level, at, stem, right, wrong, explain, hintCue) =>
    S(id, section, level, level === "apply" ? "produce" : "recognise", at,
      level === "warmup" ? "C:L R:L A:L S:L" : level === "core" ? "C:M R:M A:L S:L" : "C:M R:M A:M S:M",
      stem, [[right, ""]].concat(wrong), explain, hintCue);
  const RO = "f175/a1#routes", ME = "f175/a1#meeting", HO = "f175/a1#hormones", CY = "f175/a1#cycle", FU = "f175/a1#fusion";

  // Routes and meeting
  C("g-sperm-path", "1.2", "warmup", RO, "Which tube carries sperm away from the epididymis?",
    "Vas deferens",
    [["Oviduct", "The oviduct is in the female reproductive system."], ["Ureter", "A ureter carries urine from a kidney."], ["Fallopian tube", "This is another name for the oviduct."]],
    "Sperm travel from the epididymis along the vas deferens.", "Think about the male route.");
  C("g-exit", "1.2", "core", RO, "Through which tube does semen leave the body?",
    "Urethra",
    [["Vas deferens", "The vas deferens carries sperm away from the epididymis; it is not the final exit from the body."], ["Oviduct", "The oviduct is in the female."], ["Ureter", "A ureter carries urine to the bladder."]],
    "Semen leaves through the urethra.", "It is the last part of the route.");
  C("g-secretions", "1.2", "core", RO, "What adds secretions to form semen?",
    "Accessory glands",
    [["The oviducts", "Oviducts are part of the female system."], ["The fimbriae", "Fimbriae help receive the oocyte."], ["The endometrium", "The endometrium lines the uterus."]],
    "Secretions from accessory glands contribute to semen.", "These glands are not where sperm are made.");
  C("g-cilia", "1.2", "apply", RO, "In a model, the cilia of an oviduct stop working. What is most directly affected?",
    "Movement of the oocyte along the oviduct",
    [["The release of LH into the blood", "LH is released from the pituitary."], ["The growth of a follicle in the ovary", "FSH supports follicle growth."], ["The movement of sperm from the testis", "The oviduct is in the female system."]],
    "Cilia and muscular contractions move the oocyte along the oviduct.", "Where are these cilia?");
  C("g-ampulla", "1.2", "core", ME, "In which part of an oviduct can the oocyte and sperm meet?",
    "Ampulla",
    [["Cervix", "The cervix is the neck of the uterus."], ["Endometrium", "This is the lining of the uterus."], ["Epididymis", "This is in the male."]],
    "Both routes can reach the ampulla of an oviduct.", "It is the wide part of the oviduct.");
  C("g-sides", "1.2", "apply", ME, "An oocyte is in the left oviduct and all the sperm are in the right oviduct. Why can fertilisation not happen then?",
    "The two gametes cannot meet",
    [["The oocyte has no chromosomes", "The oocyte carries chromosomes."], ["Sperm cannot enter any oviduct", "They are in the right oviduct."], ["The uterus lining has been shed", "The location of the gametes is the important information here; the option does not address where they are."]],
    "Gametes in different oviducts cannot fuse.", "What has to happen before they can fuse?");
  X("g-written", "1.2", "apply", "produce", ME, "C:M R:M A:M S:M", {
    type: "written", stem: "Both oviducts of a woman are blocked. Explain why fertilisation cannot happen naturally.",
    markPoints: ["Sperm cannot travel along the oviduct to the oocyte.", "The sperm and oocyte cannot meet, so they cannot fuse."],
    model: "Sperm cannot pass the blockage to reach the oocyte, so the two gametes cannot meet and fuse.",
    explain: "Link the blockage to the gametes not meeting.", misconception: "A blocked oviduct does not have to stop ovulation.", hintCue: "What has to get to what?" });

  // Hormones and the cycle
  C("h-fsh", "1.1", "warmup", HO, "What does FSH support?",
    "Growth of a follicle",
    [["Shedding of the uterine lining", "The lining is shed when progesterone falls."], ["Fusion of two gametes", "Fusion happens in the oviduct."], ["Implantation of a blastocyst", "Implantation is in the uterus lining."]],
    "FSH helps a follicle to grow.", "F stands for follicle.");
  C("h-lh", "1.1", "core", HO, "What does a surge of LH trigger?",
    "Ovulation",
    [["Menstruation", "Menstruation follows a fall in progesterone."], ["Fertilisation", "Fertilisation needs a sperm and an oocyte."], ["Implantation", "Implantation comes after fertilisation."]],
    "The LH surge triggers the release of an oocyte.", "Something is released.");
  C("h-corpus", "1.1", "core", HO, "What does the follicle form after it has released the oocyte?",
    "Corpus luteum",
    [["Blastocyst", "A blastocyst forms from a zygote."], ["Endometrium", "This is the uterine lining."], ["Zygote", "A zygote is a fertilised egg."]],
    "The follicle stays in the ovary and forms the corpus luteum.", "It stays in the ovary.");
  C("h-oestrogen", "1.1", "core", CY, "Which hormone from the growing follicle helps rebuild the uterine lining?",
    "Oestrogen",
    [["LH", "LH triggers ovulation."], ["FSH", "FSH supports follicle growth."], ["Progesterone from the testes", "Progesterone is a steroid hormone; this option does not identify a hormone from the growing follicle."]],
    "Oestrogen helps rebuild the lining after menstruation.", "The follicle releases it before ovulation.");
  C("h-day-one", "1.1", "warmup", CY, "What is day 1 of the menstrual cycle?",
    "The first day of bleeding",
    [["The day of ovulation", "Ovulation comes later and its day varies."], ["The day of implantation", "Implantation only follows fertilisation."], ["The last day of bleeding", "The last day of bleeding is a different point from its beginning."]],
    "Day 1 is the first day of menstrual bleeding.", "Counting starts with menstruation.");
  C("h-window", "1.1", "apply", CY, "Why can the fertile window start several days before ovulation?",
    "Sperm can survive for several days",
    [["The oocyte can survive for several weeks", "A released oocyte lasts about a day."], ["Ovulation happens on several days", "One surge of LH triggers ovulation."], ["The oocyte is fertilised in the ovary", "Fertilisation is usually in an oviduct."]],
    "Sperm can stay able to fertilise for up to about five days.", "Which gamete can wait?");
  C("h-no-ovulation", "1.1", "apply", CY, "In one cycle there is no ovulation. What follows for fertilisation in that cycle?",
    "There is no released oocyte to fertilise",
    [["Sperm can fertilise the follicle wall", "A follicle wall is not itself a gamete, so it cannot be fertilised."], ["The oocyte is fertilised a month late", "Fertilisation requires a sperm and a suitable egg cell; a month delay is not described here."], ["It happens in the uterus instead", "A change of location alone cannot provide a gamete that is not available."]],
    "No ovulation means no released oocyte.", "What does ovulation release?");

  // Fertilisation and early development
  C("z-zona", "1.2", "core", FU, "What is the outer layer of an oocyte that sperm must get through?",
    "Zona pellucida",
    [["Endometrium", "This lines the uterus."], ["Corpus luteum", "This forms from the follicle."], ["Amnion", "This surrounds a developing baby."]],
    "Enzymes from the acrosome digest a path through the zona pellucida.", "Its second word begins with p.");
  C("z-cortical", "1.2", "core", FU, "What does the cortical reaction help to do?",
    "Stop more sperm entering",
    [["Release a second oocyte", "It acts on the oocyte already there."], ["Move the zygote to the testis", "The zygote travels to the uterus."], ["Halve the chromosome number", "Meiosis halves the number."]],
    "It changes the outer coat of the oocyte and helps block other sperm.", "Only one sperm should get in.");
  X("z-forty-six", "1.2", "apply", "produce", FU, "C:M R:M A:L S:L", {
    type: "number", stem: "Each gamete normally carries 23 chromosomes. How many does the zygote have?",
    correct: 46, tolerance: 0, answerUnit: "", model: "46",
    explain: "23 + 23 = 46.", misconception: "23 is the number in one gamete.", hintCue: "Add the two gametes." });
  C("z-cleavage", "1.2", "core", FU, "By which type of cell division does the zygote divide as it travels down the oviduct?",
    "Mitosis",
    [["Meiosis", "Meiosis makes gametes."], ["Fertilisation", "Fertilisation is the joining of gametes."], ["Implantation", "Implantation is attachment to the uterus."]],
    "Cleavage is division by mitosis.", "The cells should all have 46 chromosomes.");
  C("z-blastocyst", "1.3", "core", FU, "What is a blastocyst?",
    "A hollow ball of cells",
    [["A single fertilised cell", "That is the zygote."], ["A fully formed foetus", "A foetus comes much later."], ["The lining of the uterus", "That is the endometrium."]],
    "The dividing zygote becomes a hollow ball of cells.", "Think about its shape.");
  C("z-implant", "1.3", "core", FU, "Where does a blastocyst usually implant?",
    "In the endometrium",
    [["In the wall of the ovary", "The embryo travels away from the ovary."], ["In the vas deferens", "This is part of the male system."], ["In the fimbriae", "These help receive the oocyte."]],
    "It implants in the lining of the uterus.", "The lining of which organ?");
  X("z-coat", "1.2", "apply", "transfer", FU, "C:M R:M A:L S:M", {
    type: "written", stem: "A sperm reaches the outer coat of an oocyte but its acrosome releases no enzymes. Explain how this could prevent a zygote from forming.",
    markPoints: ["Without the enzyme action, the sperm may fail to pass through the outer coat.", "If the sperm cannot reach and fuse with the oocyte membrane, their genetic material cannot combine."],
    markNotes: [{accept: ["The enzymes help the sperm cross the zona pellucida."], notEnough: ["It cannot swim to the egg."]},
      {accept: ["The two gametes cannot fuse, so fertilisation cannot occur."], notEnough: ["The embryo cannot implant."]}],
    model: "Acrosomal enzymes help the sperm pass through the outer coat. If it cannot cross, it cannot fuse with the oocyte membrane. A zygote cannot form from these gametes.",
    explain: "Follow the sperm from the outer coat to the membrane where fusion would occur.", misconception: "The cortical reaction happens after fusion. It helps block additional sperm.", hintCue: "What lies between the sperm and the oocyte membrane?" });
  X("z-written", "1.2", "apply", "produce", FU, "C:M R:M A:M S:M", {
    type: "written", stem: "Explain how a zygote gets the usual number of 46 chromosomes and why further sperm do not add more.",
    markPoints: ["Each gamete contributes 23 chromosomes, giving 46.", "The cortical reaction changes the outer coat and helps block other sperm."],
    model: "The sperm and the oocyte each give 23 chromosomes, making 46. After fusion the cortical reaction changes the oocyte’s outer coat, which helps to stop other sperm entering.",
    explain: "Give the numbers, then name the reaction.", misconception: "A gamete does not carry 46.", hintCue: "Two parts: a sum and a reaction." });

  // ------------------------------------------------ Fertility, split into two lessons (30 Dec)
  const ST = "f175/a3#steps", BL = "f175/a3#blocked", CA = "f175/a3#causes";
  C("t3-s-ovulation", "3.2", "warmup", ST, "What is ovulation?",
    "Release of an oocyte from an ovary",
    [["Joining of a sperm with an oocyte", "That is fertilisation."], ["Attachment of an embryo to the uterus", "That is implantation."], ["Movement of sperm along the vas deferens", "The vas deferens carries sperm; this is part of the male reproductive route."]],
    "Ovulation is the release of an oocyte.", "It happens at the ovary.");
  C("t3-s-none", "3.2", "core", ST, "What is anovulation?",
    "No oocyte is released",
    [["No sperm are being made", "Sperm are made in the testes; the term concerns the ovary."], ["No embryo is able to implant", "Implantation happens after fertilisation; this term describes a different stage."], ["No lining forms in the uterus", "The uterine lining changes during the cycle; this term refers to a different process."]],
    "Anovulation means ovulation does not happen.", "Look for the word ovulation.");
  C("t3-s-count", "3.2", "core", ST, "How can a very low sperm count reduce fertility?",
    "Fewer sperm can reach the oocyte",
    [["The oocyte cannot be released from the ovary", "Sperm count does not control ovulation."], ["The oviducts cannot move the oocyte along", "Sperm count does not control how the oviduct moves an oocyte."], ["The uterus is unable to form a thick lining", "Sperm count does not affect the lining."]],
    "With fewer sperm, fewer are likely to reach the oocyte.", "Think about the journey.");
  C("t3-s-implant", "3.2", "core", ST, "What is implantation?",
    "The embryo attaching to the uterus lining",
    [["The release of an oocyte from a follicle in the ovary", "That is ovulation."], ["The joining of one sperm with one oocyte in the oviduct", "That is fertilisation."], ["The movement of sperm from the testes to the urethra", "The vas deferens carries sperm; this is part of the male reproductive route."]],
    "In implantation the embryo attaches to the lining of the uterus.", "It happens in the uterus.");
  C("t3-s-where", "3.2", "core", ST, "Where does fertilisation usually take place?",
    "In an oviduct",
    [["In an ovary", "The oocyte is released from the ovary first."], ["In the uterus", "The embryo reaches the uterus later."], ["In the vagina", "Sperm travel on from here."]],
    "Fertilisation usually takes place in an oviduct.", "Between the ovary and the uterus.");
  C("t3-s-first", "3.2", "core", ST, "What must happen before a sperm can fertilise an oocyte?",
    "The oocyte must be released",
    [["An embryo must first implant", "Implantation comes after fertilisation."], ["The uterus must shed its lining", "This is menstruation."], ["The oocyte must reach the vagina", "They usually meet in an oviduct."]],
    "Without ovulation there is no oocyte to fertilise.", "What comes first?");
  C("t3-s-one", "3.2", "apply", BL, "One oviduct is blocked and the other is open. What may still be possible?",
    "Conception using the open oviduct",
    [["Conception using only the blocked oviduct", "The block stops the gametes meeting."], ["No ovulation can happen from either ovary", "A blocked oviduct does not stop ovulation."], ["No sperm can be made by the partner", "The block does not affect sperm production."]],
    "The sperm and oocyte may still meet in the open oviduct.", "Look at the open side.");
  C("t3-s-lining", "3.2", "apply", ST, "Why can a problem with the lining of the uterus reduce fertility?",
    "An embryo may not be able to implant",
    [["Sperm can no longer be made in the testes", "The lining does not control sperm production."], ["The follicles in the ovary can no longer grow", "The lining does not grow follicles."], ["The vas deferens becomes blocked by the lining", "The vas deferens is in the male."]],
    "Implantation takes place in the lining of the uterus.", "What happens at the lining?");
  C("t3-s-motile", "3.2", "apply", ST, "Sperm cannot swim well. Which step is most affected?",
    "Sperm reaching the oocyte",
    [["Release of the oocyte from the ovary", "Sperm movement does not control ovulation."], ["Growth of a follicle inside the ovary", "Sperm movement does not affect follicles."], ["Attachment of an embryo in the uterus", "Implantation happens after fertilisation; poor sperm movement affects an earlier step."]],
    "Sperm need to move to reach the oocyte.", "Why do sperm have a tail?");
  C("t3-s-meet", "3.2", "apply", BL, "Which step needs an open route through an oviduct?",
    "A sperm meeting the oocyte",
    [["The ovary maturing a new follicle", "This happens inside the ovary."], ["The testes producing new sperm", "This happens in the testes."], ["The pituitary releasing its hormones", "Hormones travel in the blood."]],
    "Gametes meet in an oviduct.", "Which step happens there?");
  C("t3-c-test", "3.2", "core", CA, "Which test helps to show whether ovulation has happened?",
    "A blood progesterone test",
    [["A test of the blood sugar level", "Blood sugar testing measures glucose, not whether ovulation has occurred."], ["A test of the volume of the lungs", "Lung volume measures breathing, not whether ovulation has occurred."], ["A test of how well the eyes see", "An eye test measures vision, not whether ovulation has occurred."]],
    "Progesterone rises after ovulation.", "Which hormone rises afterwards?");
  C("t3-c-image", "3.2", "core", CA, "Why are images of the oviducts and uterus used in fertility tests?",
    "To look for blockages or other changes",
    [["To count the sperm that are made each day", "Sperm are counted in a semen sample."], ["To measure the level of hormone in the blood", "Hormones are measured by blood tests."], ["To find which alleles the person has inherited", "That needs a genetic test."]],
    "Imaging shows structure.", "What can a picture show?");
  C("t3-c-medicine", "3.2", "apply", CA, "Why does a medicine that stimulates ovulation not solve blocked oviducts?",
    "It does not remove the blockage",
    [["It stops the ovary releasing any oocytes", "The medicine stimulates ovulation instead of stopping it."], ["It lowers the number of sperm that are made", "The medicine acts on the ovaries; it does not lower a partner’s sperm production."], ["It causes the lining of the uterus to be lost", "The medicine stimulates ovulation; loss of the uterine lining does not explain the blockage."]],
    "The sperm and oocyte still cannot meet.", "What is the problem in the oviduct?");

  // ------------------------------------------------ Assisted reproduction, split into two lessons (31 Dec)
  C("t4-vitro", "4.1", "warmup", "f175/a4#methods", "Where does fertilisation happen in IVF?",
    "Outside the body",
    [["In an oviduct", "This is the usual place, but not in IVF."], ["In the ovary", "The oocytes are collected from the ovaries."], ["In the uterus", "The embryo is placed here later."]],
    "In vitro fertilisation happens outside the body.", "In vitro means in glass.");
  C("t4-inject", "4.1", "core", "f175/a4#methods", "What is injected into the oocyte in ICSI?",
    "One sperm",
    [["One embryo", "The embryo forms after fertilisation."], ["Many sperm", "ICSI uses a single sperm."], ["A hormone", "Hormones can stimulate follicles, but they are not injected into the oocyte."]],
    "In ICSI one sperm is injected into an oocyte.", "The S in ICSI stands for this.");
  C("t4-form", "4.1", "core", "f175/a4#methods", "How are IVF and ICSI related?",
    "ICSI is a form of IVF",
    [["ICSI happens in an oviduct", "ICSI happens outside the body."], ["IVF does not need sperm", "Both need sperm."], ["ICSI does not need an oocyte", "Both need an oocyte."]],
    "ICSI is a fertilisation method used in an IVF cycle.", "Where does each take place?");
  C("t4-transfer", "4.1", "core", "f175/a4#transfer", "What is embryo transfer?",
    "Placing an embryo in the uterus",
    [["Injecting a sperm into an oocyte", "That is ICSI."], ["Collecting oocytes from an ovary", "This happens before fertilisation."], ["Mixing sperm and oocytes in a dish", "That is fertilisation in IVF."]],
    "Transfer places an embryo in the uterus.", "Where must the embryo go?");
  C("t4-after", "4.1", "core", "f175/a4#transfer", "What must happen after transfer for a pregnancy to begin?",
    "The embryo must implant",
    [["The ovary must release sperm", "Ovaries release oocytes."], ["The oocyte must be fertilised", "This has already happened."], ["The oviduct must be blocked", "An oviduct blockage does not explain how a transferred embryo establishes a pregnancy."]],
    "The embryo must implant in the lining of the uterus.", "What does the embryo attach to?");
  C("t4-sequence", "4.1", "apply", "f175/a4#transfer", "Which order is correct for an IVF cycle?",
    "Collection, fertilisation, transfer",
    [["Transfer, collection, fertilisation", "Oocytes are collected first."], ["Fertilisation, transfer, collection", "Oocytes are collected first."], ["Transfer, fertilisation, collection", "Transfer comes last."]],
    "Oocytes are collected and fertilised, then an embryo is transferred.", "What is needed before fertilisation?");
  C("t4-lining", "4.1", "apply", "f175/a4#transfer", "An embryo is transferred, but the lining of the uterus is very thin. Which step may fail?",
    "Implantation",
    [["Fertilisation", "This has already happened."], ["Ovulation", "The oocytes were already collected."], ["Injection", "This takes place before transfer."]],
    "The embryo implants in the lining of the uterus.", "What happens at the lining?");
  C("t4-iui", "4.1", "warmup", "f175/a4#compare", "What is placed in the uterus in IUI?",
    "Prepared sperm",
    [["An embryo", "This is done after IVF."], ["An oocyte", "The oocyte is released from the ovary."], ["A blastocyst", "This is an early embryo."]],
    "In IUI prepared sperm are placed in the uterus.", "The first I and the U tell you where.");
  C("t4-open", "4.1", "core", "f175/a4#compare", "What must be open for IUI to work?",
    "At least one oviduct",
    [["Both of the ureters", "Ureters carry urine."], ["The bile duct", "This is part of the digestive system."], ["The urethra only", "The oocyte does not travel through the urethra."]],
    "Fertilisation after IUI happens in an oviduct.", "Where do the sperm and oocyte meet?");
  C("t4-dish", "4.1", "core", "f175/a4#compare", "Which two methods use fertilisation outside the body?",
    "IVF and ICSI",
    [["IUI and IVF", "In IUI, fertilisation happens in an oviduct."], ["IUI and ICSI", "In IUI, fertilisation happens in an oviduct."], ["IUI only", "In IUI, fertilisation happens in an oviduct."]],
    "In IVF and ICSI, fertilisation happens outside the body.", "Which one happens inside?");
  C("t4-hormones", "4.1", "core", "f175/a4#compare", "Why are hormones given before oocytes are collected for IVF?",
    "To help follicles to mature",
    [["To stop the sperm from moving", "Sperm must reach the oocyte."], ["To close both of the oviducts", "The hormones are used to stimulate the ovaries, not close the oviducts."], ["To remove the uterus lining", "The lining is needed for implantation."]],
    "Hormones stimulate the ovaries so that oocytes can be collected.", "Where does an oocyte grow?");
})();
