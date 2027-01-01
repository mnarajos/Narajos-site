/* F171 evidence lessons: a5 (judging what a study supports) and a1 (health and medical terms) as one
   page that alternates teaching and questions. Only the opening check is GCSE level. New questions are
   drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // OCR F171 §5.2. Choose evidence and resources before selecting a study design.
  (function () {
    const key = "f171/5.2.method";
    const lesson = {
      title: "Choosing a feasible research method",
      goal: "Choose evidence that answers a healthcare question and explain what the team can realistically collect.",
      revision: 1,
      takeHome: [
        "Qualitative evidence describes experiences and meanings. Quantitative evidence measures amounts, frequencies or differences.",
        "Clinical research concerns patient care. Epidemiology studies patterns in populations. Experiments deliberately change a factor and compare outcomes.",
        "A feasible plan fits the funding, staff skills and time available, and collects evidence relevant to the scientific question."
      ],
      explain: [
        "A clinic asks why patients find a new wrist splint difficult to wear. In an interview, someone might describe a strap pressing on their thumb while they write. This is qualitative evidence. It reveals a problem the team might never have thought to put in a tick box.",
        "A different question asks how often people remove the splint early. If 12 of 40 people who returned a diary did so, the proportion among respondents is ⟦12|40⟧ = 30%. This is quantitative evidence. The number alone cannot tell the team why the splints came off."
      ]
    };
    window.KeystoneHumanLessons[key] = lesson;
    const k = kit.begin(key);
    const apply = window.KeystoneHumanTeaching.written(
      "A clinic has six weeks, one nurse and funding for ten short interviews. Why might patients with limited hand movement struggle to monitor blood pressure at home? Choose a research method, explain how to use the nurse’s time and state one conclusion it could support.",
      ["Choose a method that lets patients describe a specific difficulty.", "Explain a practical choice linked to staff, funding or the time available.", "Use the evidence to identify a reported barrier and qualify how widely the finding applies."],
      "The nurse could interview up to ten patients who have tried home monitoring, using the same opening question and asking for examples. Scheduling short calls leaves time to compare accounts within six weeks. Repeated descriptions of difficulty fastening the cuff could identify a barrier worth investigating. Ten interviews would not establish how common the barrier is across all patients. Other feasible methods can work if they capture patients’ experiences.",
      ["What could someone tell the nurse that a blood-pressure reading would never show?"]
    );
    k.finish([
      {type: "input", key: "evidence", heading: "What sort of evidence would answer the question?", paragraphs: lesson.explain},
      {type: "input", key: "approach", heading: "What makes an approach clinical, epidemiological or experimental?", paragraphs: [
        "A clinical study could examine pain and hand function in patients receiving care for a wrist injury. An epidemiological study could compare the frequency of wrist injuries across age groups in a town. Its focus is the distribution of a health problem and factors associated with it.",
        "An experimental study deliberately changes a factor. For example, researchers could allocate patients to two suitable splint designs and compare their grip strength after the same recovery period. This study is both clinical and experimental. Simply recording the splints people already use would be observational."
      ]},
      {type: "input", key: "worked", heading: "Which plan could this team carry out?", paragraphs: [
        "A team wants to know whether larger strap tabs make a splint easier to fasten. The scientific basis is a testable idea: a larger tab may be easier to grip. Timing the same fastening task with each design directly tests that idea. Counting all hand injuries in town would answer a different question.",
        "The budget pays for two prototype designs. One trained therapist can time short trials during existing visits. A year of home visits would need travel funding and more staff time. The short comparison is feasible, but it cannot show whether either design stays comfortable over months."
      ]},
      {type: "ask", id: "feasible-evidence", q: k.choice("feasible-evidence", "Interpret", "A service counts the missed appointments on each weekday. What additional evidence would best explain patients’ reasons for missing them?", 1, [
        ["Counts for the same weekdays in the previous month.", "More counts can show whether the pattern repeats. They do not reveal why a person missed a visit."],
        ["Patients’ accounts of what happened before their visit.", ""],
        ["The proportion of appointments missed on each weekday.", "A proportion allows for different numbers of available appointments. It still cannot explain patients’ experiences."]
      ], "Accounts can reveal barriers such as transport or work. Compare several accounts before deciding which explanations deserve further investigation.", ["What information is missing from the appointment record?"], "Revisit the splint diary and interview examples.")},
      {type: "ask", id: "choose-method", heading: "Try it yourself", q: apply}
    ]);
  })();

  // OCR F171 §5.2. The area overview develops trial interpretation and analytics.
  (function () {
    const key = "f171/5.2";
    const lesson = {
      title: "Choosing a healthcare study design",
      reviseQuestions: ["f171-research-designs", "f171-hearing-study-design", "p-f171-research-designs-foundation",
        "p-f171-research-designs-diagnostic", "lp-f171-which-experiment", "lp-f171-not-feasible"],
      goal: "Choose a study design for a health question and explain which conclusions its results support.",
      takeHome: [
        "A cohort study groups people by exposure and compares how often an outcome develops.",
        "A case-control study starts with people with and without an outcome and compares their earlier exposures.",
        "An association can suggest an explanation. Differences between groups may also account for the result."
      ],
      revision: 1,
      explain: [
        "In a case-control study, researchers select people who already have a condition (cases) and comparable people from the same population who do not (controls). Choose controls without using exposure as a selection rule. Controls can have been exposed too. Compare the earlier exposures of both groups. This is efficient for a rare condition because the cases have already been found. Records may be incomplete, or people may remember past exposures differently.",
        "In a cohort study, researchers identify a group and compare outcomes according to exposure. For example, they can recruit adults without the condition, record their exposure and see who develops the condition over the same follow-up period. With complete follow-up, the number of new cases divided by the number initially at risk gives a risk for each group. Long follow-up costs time and people may leave the study.",
        "In a randomised controlled trial, chance determines which intervention a participant is offered. Random allocation helps balance other influences between groups. An intervention must be ethically acceptable. Researchers could randomly offer two acceptable forms of support, but could not deliberately assign a harmful exposure."
      ]
    };
    window.KeystoneHumanLessons[key] = lesson;
    const k = kit.begin(key);
    const apply = window.KeystoneHumanTeaching.written(
      "A clinic finds 16 people with a rare sleep disorder. It wants to investigate whether night work was more common before diagnosis. Choose a feasible design, explain whom to compare and give one limitation relevant to this clinic.",
      ["Select a case-control study and use the 16 people with the disorder as cases.", "Choose controls from the same population who do not have the disorder and compare past night work over a comparable period.", "Explain a relevant limitation, such as incomplete shift records, recall differences or another exposure linked to night work."],
      "The clinic can start with the 16 cases and recruit comparable people without the disorder from the population that supplied those cases. Compare their night-work histories over the same earlier period. Starting with cases avoids waiting for rare new diagnoses. If cases remember disrupted shifts more readily than controls, the apparent difference may exaggerate the association. Other justified limitations are possible.",
      ["Which group has already been found? How could the quality of the historical evidence differ between groups?"]
    );
    k.finish([
      {type: "input", key: "designs", heading: "How did people enter the groups?", paragraphs: lesson.explain},
      {type: "input", key: "worked-risk", heading: "Worked comparison: risk during follow-up", paragraphs: [
        "A fictional cohort starts with 100 night workers and 200 day workers who all have normal blood pressure. Over the same two years, 12 night workers and 18 day workers develop high blood pressure. Everyone completes follow-up. The day group has more new cases, but it also started with twice as many people.",
        "Compare proportions: ⟦12|100⟧ = 12% and ⟦18|200⟧ = 9%. The observed two-year risk was three percentage points higher among night workers. If night workers were older on average, age might explain part of the difference. The study can examine an association without establishing that changing shifts caused the outcome."
      ]},
      {type: "ask", id: "sample-denominator", q: k.choice("sample-denominator", "Interpret", "Another team deliberately recruits 30 cases and 30 controls. Why would 30 divided by 60 give a misleading estimate of the population risk?", 1, [
        ["The observation period should be doubled.", "Changing the time period does not undo selection by outcome."],
        ["The team chose how many people with the condition to include.", ""],
        ["Sixty people are too few for division to be possible.", "You can calculate the sample proportion. The difficulty is interpreting it as population risk."]
      ], "Half this sample has the condition by design. Compare previous exposures between cases and controls. Estimating risk requires a denominator that represents people initially at risk.", ["What determined the number of cases in the sample?"], "Revisit how a case-control sample is selected.")},
      {type: "ask", id: "rare-outcome", heading: "Try it yourself", q: apply}
    ]);
  })();

  // ------------------------------------------------------------ a5 what a study supports about cause
  (function () {
    const k = kit.begin("f171/a5");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = lesson.guided;
    const harms = lesson.followup;
    const apply = lesson.apply;
    apply.reteach = "Compare the two rows first. Then name what else differed, say what that could explain, and say how you would separate the two factors.";

    const pre = mc("pre", "", "What is a confounding variable?", 2,
      "A difference linked to both the group and the outcome.",
      [["A variable that the investigator keeps the same.", "That is a controlled variable."],
       ["The outcome that is measured at the end.", "That is the dependent variable."],
       ["A variable that has no link to the outcome.", "A confounding variable is linked to the outcome."]],
      "A confounding variable is a difference linked to both the group someone is in and the outcome. It can help explain a difference even if the intervention has no effect.",
      ["Is it linked to the group and to the outcome?"], "Read the opening question and its answer.");

    const compare = [
      mc("difference", "Calculate", "Workshop volunteers gained 35 minutes of sleep and the comparison group 15 minutes. What is the observed difference between the groups?", 1,
        "20 minutes, which could have other explanations.",
        [["35 minutes, the effect of the workshop.", "The comparison group also gained, so 35 minutes is not the difference."],
         ["50 minutes, the two gains added together.", "A difference is found by subtracting the gains."],
         ["15 minutes, the effect of the workshop.", "That is the comparison group’s gain."]],
        "35 − 15 = 20 minutes is the observed difference. Improvement within one group alone cannot isolate an effect.",
        ["Subtract one group’s gain from the other."], "Go back to the comparison of the two groups."),
      mc("selfselect", "Interpret", guided.prompt, 2,
        guided.options[guided.answer][0],
        guided.options.filter((o, i) => i !== guided.answer),
        guided.explanation, guided.hints, "Go back to how the groups were formed."),
      mc("random", "Recall", "What does random allocation help to reduce?", 0,
        "Systematic differences between the groups.",
        [["The size of the sample that is needed in the study.", "Random allocation does not make a small sample sufficient."],
         ["Every source of uncertainty.", "Uncertainty remains after random allocation."],
         ["The need to measure an outcome.", "An outcome still has to be measured."]],
        "Random allocation helps reduce systematic differences. A modest sample or short follow-up still limits the conclusion.",
        ["What does chance allocation do to group differences?"], "Go back to how the groups were formed."),
      mc("limits", "Evaluate", "A study is randomised but small and lasts four weeks. Which statement is supported?", 3,
        "The design helps, but sample size and follow-up still limit it.",
        [["Randomisation removes every limitation of a small study.", "A modest sample or short follow-up still limits the conclusion."],
         ["The result is unusable because the study is small and short.", "A small study still gives some evidence."],
         ["Four weeks shows the long-term effect.", "A short follow-up does not show long-term effects."]],
        "Random allocation reduces systematic differences. A modest sample or short follow-up still limits the conclusion.",
        ["What does each design feature address?"], "Go back to how the groups were formed.")
    ];

    const sourceChoice = mc("data-source-choice", "Link", "A health team wants to explore whether pollution levels and asthma admissions change together across a region. Which sources are relevant?", 2,
      "Environmental measurements and appropriately obtained admission records.",
      [["Only one person's social-media post.", "A single post cannot describe regional pollution and admissions."],
       ["Only the admission records, without pollution data.", "The question compares two types of information."],
       ["Only a wearable step count from one person.", "A step count does not supply both regional measures."]],
      "Environmental monitoring and appropriately obtained health records can describe both patterns. An association alone does not establish that pollution caused an individual admission.",
      ["Which two quantities are being compared?"], "Review the sources and their limits.");

    const workflow = [
      mc("blank", "Interpret", "A record has a blank in the attendance column. How should it be treated?", 1,
        "As unknown, not zero.",
        [["As zero attendances.", "A blank is unknown, not zero."],
         ["As a confirmed attendance.", "A blank does not confirm anything."],
         ["As evidence that the record is wrong.", "A blank is unknown, and the record may be incomplete."]],
        "People must work out what each entry means before the analysis. A blank is unknown, not zero.",
        ["Is a blank the same as a recorded zero?"], "Go back to the six stages."),
      mc("next", "Recall", "Data have been collected. Which stage of the process of analytics comes next?", 3,
        "Interpretation.",
        [["Extraction.", "Extraction is the fourth stage. The data are interpreted and reported first."],
         ["Transformation.", "Transformation is the fifth stage. It comes after extraction."],
         ["Analysis.", "Analysis is the last stage."]],
        "The order is data collection, interpretation, reporting, extraction, transformation, analysis.",
        ["People must know what the raw data mean before they can use them."], "Go back to the six stages."),
      mc("stage", "Apply", "Staff calculate the proportion of people who came to their appointments. Which stage of the process is this?", 2,
        "Analysis.",
        [["Extraction.", "Extraction takes out the records that are needed."],
         ["Transformation.", "Transformation puts the records into the same format."],
         ["Reporting.", "Reporting sets out the data clearly, for example in a table."]],
        "Calculating a proportion helps to find a pattern in the data. This is analysis, the last of the six stages.",
        ["Which stage finds patterns?"], "Go back to the six stages."),
      mc("types", "Link", "A team looks for possible reasons why attendance fell. Which kind of analytics is this?", 0,
        "Diagnostic analytics, which investigates possible reasons.",
        [["Descriptive analytics, which summarises what happened.", "Descriptive analytics summarise, and do not investigate reasons."],
         ["Predictive analytics, which estimates what may happen.", "Predictive analytics looks forward."],
         ["Prescriptive analytics, which suggests actions.", "Prescriptive analytics suggests what to do."]],
        "Diagnostic analytics investigate possible reasons. Looking for an explanation does not by itself prove a cause.",
        ["Is it summary, reason, prediction or action?"], "Go back to the four kinds of analytics.")
    ];

    const recap = [
      mc("harms", "Evaluate", harms.prompt, 0,
        "The study gives limited evidence on rare long-term harms.",
        [["Random allocation rules out all further harms.", "Random allocation reduces systematic differences. It does not show what happens in a year."],
         ["Short-term benefit proves that it is safe for a year.", "A four-week result does not show safety over a year."],
         ["The study shows that rare harms never happen.", "A small short study cannot show that rare harms never happen."]],
        harms.explanation, harms.hints, "Go back to the worked example."),
      mc("sleepconf", "Evaluate", "Workshop volunteers may be more motivated. How does this affect the conclusion?", 2,
        "Motivation could affect attendance and sleep, giving another explanation.",
        [["It proves the workshop caused the gain.", "A confounding variable gives another explanation."],
         ["It shows that the means of the two groups were recorded wrongly.", "The means can still be observations."],
         ["It means the groups should not be compared.", "The groups can be compared but not interpreted as causal."]],
        "People chose whether to attend. Motivation could influence both that choice and changes in sleep routine.",
        ["What else might differ between the groups?"], "Go back to the worked example."),
      mc("strengthen", "Evaluate", "Which change would best strengthen the sleep study’s causal inference?", 3,
        "A randomised comparison under similar conditions.",
        [["Asking only the volunteers about their sleep.", "That keeps the self-selection problem."],
         ["Removing the comparison group.", "A comparison group is needed to compare."],
         ["Reporting the larger gain only.", "Reporting only one result hides the comparison."]],
        "A randomised comparison under similar conditions could strengthen a causal inference. A larger sample and longer follow-up address other limitations.",
        ["What addresses self-selection?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "compare", heading: "Compare the groups before judging cause", paragraphs: [lesson.explain[0]], dataTable: true, figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "set", id: "compare", heading: "Use the comparison", reteachInput: "compare", qs: compare },
      { type: "input", key: "health-data-sources", heading: "Where health data comes from", paragraphs: [
        "Health professionals gather clinical records, trial results and survey responses. National databases and disease registries can help services compare outcomes and plan care. A hospital survey of current inpatients misses people already discharged. To study everyone treated last month, draw names at random from that month’s patient list. Some people invited may still choose not to reply.",
        "People contribute data through wearables, apps, screening, food diaries and social media. A watch can send pulse estimates to an app. A reading of 102 beats per minute just after climbing stairs and a clinic reading of 76 at rest could both be accurate. To compare devices, take readings at the same time under the same conditions.",
        "A watch can show changes between appointments, but loose fit can affect a reading. If the watch was unworn overnight, that interval is unknown. A clinic reading describes the time it was taken.",
        "Screening can flag a need for further assessment. For a food diary, check which meals or days were recorded. A weekday-only diary may miss a different weekend eating pattern. Social-media posts reflect what people choose to share and can influence attitudes regardless of whether a claim is reliable.",
        "Paper records work without a device, but handwriting, storage and searching can be difficult. Authorised staff can search and share electronic records; access controls, outages and inconsistent entries affect their use. Identifiable information needs appropriate permission or another lawful basis.",
        "Climate and air-pollution records can be compared with health records to identify patterns for investigation. Match the areas and dates before comparing the records. A regional association alone cannot establish the cause of one person’s illness."
      ] },
      { type: "ask", id: "data-source-choice", q: sourceChoice },
      { type: "input", key: "workflow", heading: "The six stages of analytics", paragraphs: [lesson.explain[1]], table: true },
      { type: "set", id: "workflow", heading: "Use the six stages", reteachInput: "workflow", qs: workflow.slice(0, 3) },
      { type: "input", key: "analytics", heading: "Four kinds of analytics", paragraphs: [lesson.explain[2]] },
      { type: "set", id: "analytics", heading: "Name the kind of analytics", reteachInput: "analytics", qs: workflow.slice(3) },
      { type: "input", key: "worked", heading: "Worked example: an optional sleep workshop", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "paragraph", heading: lesson.writing.title, paragraphs: [lesson.writing.prompt].concat(lesson.writing.responses.map(r => r[0] + ": " + r[1]), lesson.writing.compare || []) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a1 health and medical terms
  (function () {
    const k = kit.begin("f171/a1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const guided = lesson.guided;
    const apply = lesson.apply;
    apply.reteach = lesson.apply.supportTeaching;

    const pre = mc("pre", "", "Which statement fits the World Health Organization’s description of health?", 1,
      "Physical, mental and social well-being, not only the absence of disease.",
      [["Having no disease and nothing else.", "The description is broader than the absence of disease."],
       ["Having good physical fitness, with no need to consider anything else.", "Mental and social well-being are included."],
       ["Having no symptoms reported to a clinician.", "Health is not defined by symptoms alone."]],
      "The World Health Organization describes health as a state of complete physical, mental and social well-being, not merely the absence of disease or infirmity.",
      ["Does the description stop at the absence of disease?"], "Read the opening question and its answer.");

    const aspects = [
      mc("social", "Apply", "A person has stopped attending a weekly group. Which aspect of health does this most directly concern?", 2,
        "Social health, which concerns relationships and participation.",
        [["Physical health, which concerns how the body functions.", "Missing a group concerns participation rather than body function."],
         ["Mental health, which concerns how a person thinks and feels.", "That would need what the person reports about their thoughts or feelings."],
         ["None, since health is only the absence of disease.", "Health is broader than the absence of disease."]],
        "Social health concerns relationships and participation. These aspects interact, but no single observation measures the whole of health.",
        ["Is the observation about the body, feelings or participation?"], "Go back to the three aspects of health."),
      mc("whole", "Evaluate", "One test result is normal. Which statement is supported?", 0,
        "It gives evidence on one aspect and does not measure the whole of health.",
        [["It shows that the person is healthy in every physical, mental and social way.", "No single observation measures the whole of health."],
         ["It shows that mental health is also normal.", "A physical result does not measure mental health."],
         ["It shows that the person has no condition.", "A normal result does not exclude a condition."]],
        "No single observation measures the whole of health. People can also live meaningful lives while managing a condition.",
        ["How many aspects does one result address?"], "Go back to the three aspects of health.")
    ];

    const terms = [
      mc("disease", "Recall", "Which term describes a condition associated with impaired structure or function?", 1,
        "Disease.",
        [["Sign.", "A sign is an observed or measured finding."],
         ["Symptom.", "A symptom is experienced and reported."],
         ["Syndrome.", "A syndrome is a group of signs and symptoms occurring together."]],
        "A disease is a condition associated with impaired structure or function. Disease and disorder are often used interchangeably.",
        ["Which term names the condition itself?"], "Go back to the paragraph on disease and disorder."),
      mc("sign", "Apply", guided.prompt, 1,
        guided.options[guided.answer][0],
        guided.options.filter((o, i) => i !== guided.answer).concat([["Neither is a sign because both are observed by the patient.", "A measured finding is a sign."]]).slice(0, 3),
        guided.explanation, guided.hints, guided.supportTeaching),
      mc("syndrome", "Interpret", "A clinician identifies a syndrome. What can be concluded?", 3,
        "Signs and symptoms occur together, without a single cause being established.",
        [["A single cause has been established.", "Identifying the pattern does not necessarily establish a single cause."],
         ["The person has a symptom and no signs.", "A syndrome is a group of signs and symptoms together."],
         ["The person has a single disease with a known and established cause.", "A pattern does not necessarily establish the cause."]],
        "A syndrome is a group of signs and symptoms that occur together. Identifying the pattern does not necessarily establish a single cause.",
        ["Does a pattern identify a cause?"], "Go back to the paragraph on signs, symptoms and syndromes.")
    ];

    const recap = [
      mc("swelling", "Apply", "A patient reports joint pain and a clinician observes swelling. Which statement is correct?", 0,
        "Pain is a symptom and the observed swelling is a sign.",
        [["Pain is a sign, and the swelling is a symptom.", "Pain is experienced and reported, so it is a symptom."],
         ["Both are symptoms because the patient is ill.", "The clinician observes swelling, so it is a sign."],
         ["Both are signs because both are recorded.", "A reported experience remains a symptom."]],
        "Pain is a symptom. The observed swelling is a sign.",
        ["Who reports it and who observes it?"], "Go back to the worked example."),
      mc("assume", "Evaluate", "Difficulty climbing stairs is reported. What should a clinician do about mental and social well-being?", 2,
        "Ask the person about these effects rather than assuming them.",
        [["Assume they are affected, because the body is already affected.", "Do not assume more than the person reports."],
         ["Ignore them because stairs are physical.", "The aspects of health can interact."],
         ["Record them as signs without asking.", "They are not signs unless observed or measured."]],
        "Ask the person about these effects rather than assuming them.",
        ["How would you find out?"], "Go back to the worked example."),
      mc("diagnosis", "Evaluate", "A change in one aspect of a person’s health is observed. What does it establish?", 1,
        "Not their overall health or a diagnosis; further evidence can add to it.",
        [["Their overall health and a diagnosis.", "A change in one aspect does not establish either."],
         ["That the cause is a disease.", "The cause has not been established."],
         ["That no further history or assessment is needed to add evidence.", "Further history and assessment can add evidence."]],
        "A change in one aspect does not establish a person’s overall health or a diagnosis. Further history and appropriate assessment can add evidence.",
        ["What else would you need?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "health", heading: "What health means", paragraphs: [lesson.explain[0], lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 0).concat(fig(lesson.explainDiagrams, 1)) },
      { type: "set", id: "aspects", heading: "Three aspects of health", reteachInput: "health", qs: aspects },
      { type: "input", key: "terms", heading: "Disease, disorder, signs, symptoms and syndromes", paragraphs: [lesson.explain[2], lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 2).concat(fig(lesson.explainDiagrams, 3)) },
      { type: "set", id: "terms", heading: "Use the terms precisely", reteachInput: "terms", qs: terms },
      { type: "input", key: "worked", heading: lesson.modelTitle || "Worked example: a patient’s record", paragraphs: lesson.model },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
