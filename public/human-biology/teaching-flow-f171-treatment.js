/* F171 treatment, management and prevention lessons (2.1 and its a2 copy, 2.2 and 2.3) as one page
   that alternates teaching and questions. Only the opening check is GCSE level. New questions are
   drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);
  // The worked scientific paragraph from a lesson's `writing` scaffold, as teaching text.
  const paragraph = lesson => [lesson.writing.prompt].concat(lesson.writing.responses.map(r => r[0] + ": " + r[1]), lesson.writing.compare || []);

  // ------------------------------------------------------------ 2.1 and a2: choosing a treatment
  ["f171/2.1", "f171/a2"].forEach(function (key) {
    const k = kit.begin(key);
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Name the aim first. Then say what surgery reaches and what a systemic medicine reaches, and finish with a limit on your judgement.";
    const followup = lesson.followup;

    const pre = mc("pre", "", "What is the purpose of a cast on a broken arm?", 1,
      "To limit movement so the bone can repair.",
      [["To make the bone grow much faster.", "A cast limits movement. It does not speed up growth."],
       ["To remove the broken fragments.", "A cast does not remove the fragments."],
       ["To hold the fragments from inside the bone.", "That describes surgical fixation, not a cast."]],
      "A cast limits movement externally, helping fragments stay in an acceptable position while bone repairs.",
      ["Think about where a cast sits."], "Read the opening question and its answer.");

    const goal = mc("goal", "Recall", "Before comparing treatments, what should you identify first?", 2,
      "The problem and the goal of treatment.",
      [["The most invasive option available.", "Invasiveness does not decide the choice."],
       ["The option with the fewest risks.", "Risks matter but must be weighed against benefit."],
       ["The option that the patient has used before.", "Past use does not decide the choice."]],
      "Identify the problem and the goal before comparing treatments.",
      ["What does a treatment need to achieve?"], "Read the first paragraph and the diagram.");

    const koch = mc("koch-carrier", "Interpret", "A bacterium associated with illness is also found in some healthy people. What does this mean for the first of Koch's postulates?", 1,
      "Healthy carriage challenges the postulate; the bacterium could still contribute to disease.",
      [["The bacterium cannot be associated with disease.", "Some people can carry a pathogen without symptoms."],
       ["Its presence alone proves the cause of illness in every person.", "Presence alone does not establish causation in each case."],
       ["Healthy carriers must immediately develop the same illness.", "Carriage can occur without symptoms."]],
      "The first postulate expects absence from healthy hosts. Asymptomatic carriage is a limitation, not proof that the organism cannot cause disease; assess other evidence.",
      ["Can a person carry a pathogen without symptoms?"], "Review the postulates and their limitations.");

    const resistance = mc("resistance-selection", "Apply", "A population includes a few bacteria with resistance before an antibiotic is used. Susceptible bacteria are killed, while resistant bacteria survive and multiply. What has happened?", 2,
      "The antibiotic has selected bacteria already able to resist it.",
      [["The person's body has become resistant to the antibiotic.", "Resistance here is a property of the bacteria."],
       ["The antibiotic made every bacterium acquire the same resistance gene.", "The resistant bacteria were already present."],
       ["The resistant bacteria were all killed by the antibiotic.", "The case says they survived and multiplied."]],
      "The antibiotic killed susceptible bacteria, leaving resistant bacteria more likely to reproduce. The proportion of resistant bacteria can increase.",
      ["Which bacteria were already present and which survived?"], "Review the explanation of resistance.");

    const set1 = [
      mc("supportive", "Apply", "A treatment manages effects or helps recovery without aiming to resolve the condition. Which type is it?", 0,
        "Supportive care.",
        [["Treatment with curative intent.", "That aims to resolve the condition."],
         ["Screening for the condition.", "Screening identifies who needs assessment."],
         ["Monitoring of the condition.", "Monitoring tracks change over time."]],
        "Supportive care manages effects or helps recovery. Treatment with curative intent aims to resolve the condition.",
        ["Does the treatment aim to resolve the condition?"], "Go back to the paragraph on choosing."),
      mc("balance", "Evaluate", "A choice between two treatments should depend on which factors?", 3,
        "How the mechanism fits and whether benefit justifies risk.",
        [["Which treatment is more invasive for the person.", "Invasiveness alone does not decide."],
         ["Which treatment has the fewest risks of any option.", "Risks must be weighed against expected benefit."],
         ["Which treatment is newest and least familiar.", "Being new does not decide the choice."]],
        "A choice depends on how a mechanism fits the circumstances and whether the expected benefit justifies the risks.",
        ["What two things are weighed?"], "Go back to the paragraph on choosing."),
      mc("local", "Link", followup.prompt, 1,
        followup.options[followup.answer][0],
        followup.options.filter((o, i) => i !== followup.answer).concat([["It treats every site of disease by acting across the body.", "Surgery acts at the site operated on."]]),
        followup.explanation, followup.hints, "Say where surgery acts, then what it can and cannot reach.")
    ];

    const recap = [
      mc("aligned", "Evaluate", "A wrist fracture remains aligned on repeat images in a cast. Which conclusion fits?", 2,
        "A cast could be sufficient; fixation adds risks without clear gain.",
        [["Fixation is needed because it is the more invasive option.", "Invasiveness is not a reason to choose it."],
         ["Fixation is needed in order to avoid any procedural risks.", "Fixation carries procedural risks."],
         ["The cast must have repaired the bone itself by now.", "A cast limits movement while bone repairs."]],
        "Alignment is maintained, so there is no clear added stabilising benefit from an operation. External immobilisation could be sufficient.",
        ["What does the evidence show about alignment?"], "Go back to the worked example."),
      mc("displaced", "Evaluate", "After realignment, two follow-up images show displacement despite a cast. Which comparison best justifies considering fixation?", 0,
        "Fixation may address the alignment that the cast did not maintain.",
        [["Fixation avoids procedural complications of any kind.", "Fixation carries procedural risks."],
         ["The cast has failed to repair the bone itself in this case.", "A cast limits movement. It does not repair the bone itself."],
         ["Fixation is always better than a cast for this fracture.", "The choice depends on circumstances and risks."]],
        "If the cast has not maintained alignment, fixation may address that loss, with its added risks weighed against benefit.",
        ["What has changed in the images?"], "Go back to the worked example."),
      mc("changed", "Predict", "If alignment changed on a later image, what happens to the judgement?", 1,
        "The balance of benefit and risk could change.",
        [["The same treatment is always right.", "The judgement depends on the evidence."],
         ["Surgery becomes necessary in every case.", "The balance could change but not automatically."],
         ["The images should be ignored.", "The images are the evidence that matters."]],
        "If alignment changed, the balance between benefit and risk could change.",
        ["What would the new evidence show?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "goal", heading: "Start with the problem and the goal", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "goal", q: goal },
      { type: "input", key: "choice", heading: "Choosing between mechanisms", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "choice", heading: "Weigh the mechanism and the risk", reteachInput: "choice", qs: set1 },
      { type: "input", key: "resistance", heading: "Antibiotics and resistance", paragraphs: [lesson.explain[2]] },
      { type: "ask", id: "resistance-selection", q: resistance },
      { type: "input", key: "koch", heading: "Investigate a possible microbial cause", paragraphs: [lesson.explain[3]] },
      { type: "ask", id: "koch-carrier", q: koch },
      { type: "input", key: "chemotherapy", heading: "Why can chemotherapy affect both a tumour and healthy tissue?", paragraphs: [
        "Many cytotoxic chemotherapy drugs interfere with cell division or damage DNA. Cancer cells that are dividing can be killed, but some healthy cells also divide frequently. For example, damage to cells that renew the lining of the mouth can cause soreness. The balance of benefit and harm depends on the cancer, the medicine and the person.",
        "Consider a tumour removed by surgery. Small groups of cancer cells may remain elsewhere. Chemotherapy carried in the blood may reach those cells and reduce the chance that the cancer returns. Course length tells you how long treatment is planned to last. To compare outcomes, check how similar the patients were and when each group was assessed. A clear scan at the end of treatment cannot establish that every cancer cell has gone.",
        "Cancer cells can also enter the lymphatic system and travel to the nearest lymph nodes. So a surgeon may remove a lymph node near the tumour, and a pathologist checks it for cancer cells. If it contains cancer cells, the cancer has started to spread.",
        "The order of treatment can depend on size. A small tumour can often be removed straight away. Chemotherapy before surgery can make a large tumour smaller, so that it is easier to remove.",
        "If cure is unlikely, shrinking a tumour may still relieve pressure or slow progression. A smaller tumour can therefore be evidence that treatment is meeting a management goal. To evaluate the result, identify the original aim and consider effects on the person’s daily life."
      ] },
      { type: "ask", id: "treatment-burden", q: mc("treatment-burden", "Interpret",
        "A tumour shrinks during chemotherapy, but the patient develops a sore mouth and finds eating difficult. Which explanation accounts for both observations?", 2,
        "The drug can damage dividing cancer cells and cells that normally renew the mouth lining.",
        [["Shrinkage shows every cancer cell has died; the soreness must have another cause.", "A size measurement cannot show that every cancer cell has gone."],
         ["The soreness shows the tumour has spread to the mouth during treatment.", "Soreness alone does not establish spread."],
         ["Both observations show that the drug acts only on cells inside the tumour.", "An effect limited to the tumour would not explain impaired renewal of the mouth lining."]],
        "The same effect on division can help shrink a susceptible tumour and harm healthy tissue. Difficulty eating matters when weighing the benefit to this patient.",
        ["Which healthy cells need to be replaced frequently?"], "Review the link between cell division and renewal of the mouth lining.") },
      { type: "input", key: "worked", heading: lesson.modelTitle || "Compare immobilisation with surgical fixation", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "paragraph", heading: lesson.writing.title, paragraphs: paragraph(lesson) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  });

  // ------------------------------------------------------------ 2.2 management therapy
  (function () {
    const k = kit.begin("f171/2.2");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Separate the three outcomes: pain, participation and joint damage. Then say which are supported by the findings and which are not.";
    const aid = lesson.followup;

    const pre = mc("pre", "", "What is a functional outcome?", 3,
      "A measured change in what a person can do.",
      [["A measured change in the structure of an organ.", "That describes a structural change."],
       ["The name given to the disease process.", "A functional outcome describes ability, not the disease name."],
       ["A change in the underlying cause of the condition.", "A functional outcome is about what a person can do."]],
      "A functional outcome is a measured change in what a person can do, such as walking more easily or completing a daily task.",
      ["Think about daily tasks."], "Read the opening question and its answer.");

    const value = mc("value", "Recall", "A therapy eases symptoms but the disease persists. Which statement is correct?", 1,
      "A change in one outcome can still be valuable.",
      [["The therapy has failed because the disease persists.", "Benefit in one outcome can be valuable even if the disease persists."],
       ["The disease process must have been reversed.", "Persistence of the disease shows it has not been reversed."],
       ["The therapy must have cured the cause.", "Easing symptoms does not show a cure."]],
      "Management therapy can reduce symptoms, help function or improve quality of life. A change in one outcome can be valuable even if the disease persists.",
      ["What can a therapy improve besides the disease itself?"], "Read the first paragraph and the diagram.");

    const swallowing = mc("swallowing-support", "Apply", "A person with a long-term condition reports difficulty swallowing. Which professional could assess this difficulty and help with a suitable plan?", 1,
      "A speech and language therapist.",
      [["A therapist assessing only the person's balance.", "Balance assessment does not address the stated swallowing difficulty."],
       ["A radiographer interpreting an image without assessing swallowing.", "The need described is support for swallowing."],
       ["A pharmacist supplying only an antibiotic.", "An antibiotic is not the stated support for swallowing."]],
      "Speech and language therapy can support swallowing as well as communication. An assessment can guide an individual plan.",
      ["Which therapy includes swallowing?"], "Review the therapy roles above.");

    const remission = mc("remission", "Interpret", "A person with Crohn's disease has no symptoms for a period. What does remission show?", 2,
      "Symptoms are absent for now; the disease may flare again.",
      [["The disease has definitely been cured permanently.", "Remission does not by itself establish a cure."],
       ["Management cannot help while symptoms are absent.", "The care plan can be reviewed even in remission."],
       ["Symptoms must be present continuously.", "Remission can be a period without symptoms."]],
      "Remission is a reduction or absence of signs or symptoms for a time. In Crohn's disease, symptoms can return.",
      ["Does feeling well now prove the disease cannot return?"], "Review the explanation of remission.");

    const reflux = mc("reflux-medicine", "Apply", "An acid-reducing medicine helps a person with reflux. Which conclusion follows most directly?", 0,
      "It can reduce acidity; it does not show the hernia has moved back.",
      [["It necessarily returns the stomach to its original position.", "Reducing acid does not itself move the stomach."],
       ["It guarantees reflux can never recur.", "The response and future symptoms can vary."],
       ["It treats all possible causes of chest discomfort.", "The medicine's effect does not identify every cause of discomfort."]],
      "The medicine can reduce acidity and symptoms. This does not establish that the anatomical hernia has been corrected.",
      ["Does the medicine act on acidity or move the stomach?"], "Review the management explanation.");

    const crohnEpisode = {
      prompt: "A person with confirmed Crohn's disease has kept the same prescribed medicine during two 28-day periods. In the first they recorded 3 days with abdominal symptoms and attended college on 18 days. In the second they recorded 11 symptom days and attended on 12 days. Explain what the comparison shows, how management could respond to the person's needs, and what the records cannot establish. You may plan a six-mark-style response on paper before comparing it with the model.",
      points: [
        "Compare equal periods: symptom days rose by 8 and college attendance fell by 6 days.",
        "Link the change to the person's reported symptoms and participation; Crohn's involves inflammation in the digestive tract.",
        "Explain that a previous quieter period does not establish cure and that management can be reviewed with the person.",
        "Suggest relevant further information or support, such as symptom details and the person's priorities, without prescribing a particular change.",
        "Qualify the conclusion: timing and the two records do not prove the medicine caused either change or that symptoms caused every missed day. Other justified interpretations are possible."
      ],
      explanation: "In equal 28-day periods, symptom days increased from 3 to 11, while attendance decreased from 18 to 12 days. The person reports more symptoms and attends college less often. Crohn's disease involves inflammation in the digestive tract; a quieter period may be remission but does not establish cure. The team could discuss symptoms, the person's goals and any barriers, then review management and support together. These records alone do not show why symptoms changed or why every college day was missed; further information is needed. Other justified responses to the limited evidence are possible.",
      hints: ["Compare the same-length periods first. Then separate what is recorded from what you can only suggest."],
      reteach: "Compare symptom and attendance days, link the findings to management goals, and say what the two records cannot prove."
    };

    const set1 = [
      mc("dialysis", "Recall", "What does dialysis do in kidney failure?", 0,
        "Removes some wastes and fluid, replacing part of the function.",
        [["Removes the cysts from the kidneys over time.", "Dialysis does not remove the cysts."],
         ["Cures polycystic kidney disease in the long term.", "It replaces part of the function and does not cure the disease."],
         ["Makes the kidneys start to filter normally again.", "It does not make the kidneys recover."]],
        "Dialysis can remove some waste products and excess fluid from the blood. It replaces part of the kidneys’ function.",
        ["Does it change the kidneys or replace part of their work?"], "Go back to the paragraph on dialysis."),
      mc("cysts", "Evaluate", "After dialysis starts, a student says the cysts have gone. Which response is best?", 2,
        "Disagree: dialysis does not remove cysts or cure the disease.",
        [["Agree: dialysis dissolves the cysts over time.", "Dialysis does not remove the cysts."],
         ["Agree: a lower blood result shows the cysts are gone.", "A blood result does not show the cysts have gone."],
         ["Disagree: dialysis has no effect on the blood.", "Dialysis removes some wastes from the blood."]],
        "Dialysis replaces part of kidney function. It does not remove the cysts or cure polycystic kidney disease.",
        ["What does dialysis act on?"], "Go back to the paragraph on dialysis."),
      mc("blood", "Interpret", "A blood waste measurement falls after dialysis. What does this show most directly?", 3,
        "Improvement in the variable measured, not recovery.",
        [["The kidneys have recovered their function in full.", "A better result after dialysis does not show recovery."],
         ["The disease process has been reversed.", "The disease persists."],
         ["Every symptom has now clearly improved.", "A blood result, symptoms and daily activity are different outcomes."]],
        "A better result after dialysis can show improvement in the variable measured without establishing that the kidneys have recovered.",
        ["What was actually measured?"], "Go back to the paragraph on outcomes.")
    ];

    const retinalLink = mc("retinal-link", "Link", "Why might a specialist offer eye injections for some people with retinal disease?", 1,
      "To treat the particular retinal change and protect vision.",
      [["To guarantee that all lost vision returns permanently.", "Treatment can slow worsening or improve vision for some people, but a full recovery is not guaranteed."],
       ["To replace the whole retina with a donor organ.", "An injection delivers medicine; it is not a retinal transplant."],
       ["To show that every type of retinal disease has the same treatment.", "The condition, stage and assessment affect the choice."]],
      "Anti-VEGF medicine can reduce abnormal blood-vessel growth and leakage in selected retinal conditions. The aim and likely benefit depend on the condition and stage.",
      ["Consider what the medicine targets and what outcome matters."], "Review the retinal management explanation.");

    const retinalApply = mc("retinal-apply", "Apply", "A fictional patient has wet age-related macular degeneration and finds reading difficult. After a specialist recommends anti-VEGF injections, the patient asks whether the plan guarantees normal sight. Which response best links treatment to their goal?", 2,
      "Injections can help limit worsening or sometimes improve vision; discuss reading support too.",
      [["Every person recovers normal vision, so reading support is unnecessary.", "Response varies and full recovery is not guaranteed."],
       ["Injections are a cure for every form of macular degeneration.", "Treatment depends on the type and stage; this is not a guaranteed cure."],
       ["Vision support can help only if the underlying condition has been cured.", "Low-vision support can help with daily tasks while disease persists."]],
      "Anti-VEGF injections may slow worsening or improve vision in some people with wet AMD. They do not guarantee normal vision. Discussing magnification or other low-vision support can address the person's reading goal alongside specialist treatment.",
      ["Separate the treatment's possible effect from the person's daily goal."], "Review the retinal management explanation.");

    const recap = [
      mc("physio", "Interpret", "After physiotherapy, balance improves and a person stands from a chair more easily. Which conclusion fits?", 1,
        "The person shows improvement in two measured functions.",
        [["The therapy removed the underlying cause.", "Improved function does not show the cause was removed."],
         ["The therapy had no benefit as it was not a cure.", "A benefit in function can be valuable."],
         ["The improvement is guaranteed to continue.", "The measurements do not show that."]],
        "Both measurements show improvement in function. They do not show a change in the underlying cause.",
        ["What was measured?"], "Go back to the worked example."),
      mc("aid", "Interpret", aid.prompt, 0,
        aid.options[aid.answer][0],
        aid.options.filter((o, i) => i !== aid.answer).concat([["Benefit for every person using the aid.", "The evidence concerns the measured person."]]).slice(0, 3),
        aid.explanation, aid.hints, "Say what was measured, then what it does not show."),
      mc("walk", "Evaluate", "A timed walk is quicker after levodopa. Which claim is supported?", 2,
        "A functional benefit here, not reversal of the disease.",
        [["The underlying disease has been fully reversed.", "The walk is evidence about one aspect of function."],
         ["Levodopa works in the same way for everyone.", "Individual effects and priorities matter."],
         ["There are no unwanted effects of taking levodopa.", "Effects and unwanted effects still matter."]],
        "A quicker comparable walk supports a functional benefit in this example. It does not show that the underlying disease has been reversed.",
        ["What does a timed walk measure?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "outcomes", heading: "What a management therapy can change", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "value", q: value },
      { type: "input", key: "palliation-remission", heading: "Care aims and remission", paragraphs: [lesson.explain[4]] },
      { type: "ask", id: "remission", q: remission },
      { type: "input", key: "hiatus-management", heading: "Manage reflux symptoms", paragraphs: [lesson.explain[5]] },
      { type: "ask", id: "reflux-medicine", q: reflux },
      { type: "input", key: "dialysis", heading: "Dialysis and what a result shows", paragraphs: [lesson.explain[1], lesson.explain[2]] },
      { type: "set", id: "dialysis", heading: "Judge what the improvement shows", reteachInput: "dialysis", qs: set1 },
      { type: "input", key: "retinal-management", heading: "Managing retinal disease and daily life", paragraphs: ["Diabetic retinopathy damages blood vessels in the retina. Management depends on the stage: an eye specialist may monitor the condition or offer treatment such as laser or injections for particular changes. Managing diabetes and attending follow-up are also important. Treatment may reduce the risk of further sight loss; it does not guarantee that sight already lost will return.", "Age-related macular degeneration (AMD) affects central vision. In wet AMD, abnormal blood vessels can leak. Anti-VEGF medicine injected into the eye can reduce vessel growth and leakage and may slow sight loss or improve vision for some people. Care depends on the type and stage; the response varies. Low-vision support, such as magnification or adapted lighting, may help with a person's daily goals alongside specialist care."] },
      { type: "ask", id: "retinal-link", q: retinalLink },
      { type: "ask", id: "retinal-apply", q: retinalApply },
      { type: "input", key: "therapy-roles", heading: "Choose support for the person's goals", paragraphs: [lesson.explain[3], "In motor neurone disease (MND), weakness can make speech tiring. A speech and language therapist can help someone choose another way to communicate. For example, a person who can point could use a letter board when speaking becomes difficult. The aid can help them express their own choices as their needs change."] },
      { type: "ask", id: "swallowing-support", q: swallowing },
      { type: "input", key: "worked", heading: "Linking a therapy to a measured function", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "paragraph", heading: lesson.writing.title, paragraphs: paragraph(lesson) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply },
      { type: "ask", id: "crohn-care-episode", heading: "Compare a care episode", q: crohnEpisode }
    ]);
  })();

  // ------------------------------------------------------------ 2.3 prevention, screening, diagnosis, monitoring
  (function () {
    const k = kit.begin("f171/2.3");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Take the three stages in order. For each, say who is being tested, why, and what the result can show.";
    const negative = lesson.followup;

    const pre = mc("pre", "", "What is the purpose of screening?", 0,
      "To identify people who may need assessment.",
      [["To confirm that a disease is present in them.", "Confirming a condition is the job of diagnostic assessment."],
       ["To treat the people who have the disease.", "Screening does not treat the disease."],
       ["To stop the disease from ever developing.", "Reducing risk is prevention."]],
      "Screening identifies people who may need further assessment. A positive result flags a higher chance.",
      ["Does a screen give a final answer?"], "Read the opening question and its answer.");

    const purpose = mc("purpose", "Recall", "Which purpose matches a repeated measurement after a condition is established?", 2,
      "Monitoring change over time.",
      [["Prevention of the condition.", "Prevention aims to reduce risk before disease develops."],
       ["Screening of apparently well people.", "Screening invites people who are not known to have the condition."],
       ["Diagnosis of whether it is present.", "The condition has already been established."]],
      "Monitoring uses repeated observations to track change. Prevention reduces risk, screening flags people for assessment and diagnosis investigates whether a condition is present.",
      ["Has the condition already been established?"], "Read the paragraph and the diagrams.");

    const child = mc("child-growth", "Apply", "At a well-child visit, a clinician plots a child's measurements alongside earlier ones. Why use the earlier measurements?", 1,
      "They help show the pattern of growth over time.",
      [["They prove a diagnosis from a single point.", "A single measurement does not establish a diagnosis."],
       ["They make future observations unnecessary.", "Further visits can show later changes."],
       ["They ensure every child grows at the same rate.", "Children's growth can vary."]],
      "A series can show a growth pattern; one measurement is only a single point. A concerning pattern can prompt further assessment.",
      ["What can a series show that one point cannot?"], "Review the paragraph on well-child visits.");
    const plan = mc("plan-support", "Apply", "A person says the foods in a suggested meal plan cost more than they can afford. What is the best next step?", 2,
      "Discuss affordable alternatives and review the plan together.",
      [["Keep the plan unchanged because cost does not affect its use.", "Cost can affect whether the person can follow the plan."],
       ["Assume the person does not want to improve their health.", "A practical barrier does not establish motivation."],
       ["Stop listening and prescribe the same foods again.", "Counselling includes listening and adapting goals."]],
      "Counselling can identify practical barriers. An affordable plan agreed with the person may be easier to use and can be reviewed.",
      ["What barrier has the person described?"], "Review the paragraph on plans and counselling.");

    const allergy = mc("allergy-history", "Interpret", "Two people report abdominal discomfort after eating. What can that symptom alone establish about food allergy or intolerance?", 1,
      "Neither is established; a clinical history and suitable assessment are needed.",
      [["An immune-mediated food allergy is certain in both people.", "A shared symptom does not establish the mechanism."],
       ["Food intolerance is certain in both people.", "The same symptom can have more than one explanation."],
       ["Neither person needs any further assessment.", "A clinician can use the history to decide what assessment is appropriate."]],
      "Allergy and intolerance can share symptoms. The history and appropriate assessment help distinguish possible causes.",
      ["Can one symptom identify the mechanism?"], "Review the allergy and intolerance explanation.");

    const set1 = [
      mc("who", "Apply", "A programme invites apparently well people to a test. What are the key facts for its purpose?", 1,
        "Who is invited and why: it flags who may need follow-up.",
        [["That the test is expensive to carry out for the service.", "Cost does not decide the purpose."],
         ["That the test is the same one that is used later.", "A similar measurement can serve a different purpose."],
         ["That every person invited has the condition tested.", "Screening invites people not known to have it."]],
        "The key facts are who is invited and why. A positive result flags a higher chance for follow-up.",
        ["Who is being tested?"], "Go back to the worked example."),
      mc("second", "Link", "A well person has a raised screening reading and a different test is arranged. Why is the second stage different?", 2,
        "It investigates whether the condition is present.",
        [["It monitors the response to treatment.", "Treatment has not started."],
         ["It prevents the condition by lowering the reading.", "Prevention is not the aim of the second stage."],
         ["It repeats the screen for the same purpose.", "The purpose has changed from screening."]],
        "A different assessment investigates whether the condition is present. That is diagnostic follow-up.",
        ["What question does the second stage answer?"], "Go back to the worked example."),
      mc("positive", "Evaluate", "A positive screening result is received. A student says the person has the condition. Which response is best?", 0,
        "Disagree: a positive screen flags a higher chance for follow-up.",
        [["Agree: a positive screen establishes that the condition is present.", "A screen flags a higher chance."],
         ["Agree: screening results are always correct in every case.", "Screening results can be false positives or false negatives."],
         ["Disagree: positive screens should simply be ignored.", "They are followed up with further assessment."]],
        "A screen identifies a higher chance. Further assessment can help establish whether the condition is present.",
        ["What can a screen show?"], "Go back to the worked example.")
    ];

    const set2 = [
      mc("false-negative", "Interpret", negative.prompt, 1,
        negative.options[negative.answer][0],
        negative.options.filter((o, i) => i !== negative.answer).concat([["A true positive, because the condition was present.", "A positive result would have been flagged. The earlier result was negative."]]),
        negative.explanation, negative.hints, "Compare the screening result with what the later assessment found."),
      mc("activity", "Apply", "A programme supports physical activity to lower the chance of disease developing. What is its aim?", 3,
        "Prevention, by reducing the risk of disease.",
        [["Screening, by finding people with early disease.", "Screening invites people for a test."],
         ["Diagnosis, by establishing a condition.", "Diagnosis investigates whether a condition is present."],
         ["Monitoring, by tracking a measurement over time.", "Monitoring tracks change in an established condition."]],
        "Prevention aims to reduce risk, such as by supporting physical activity.",
        ["Does the programme aim to find disease, or lower the chance of it?"], "Go back to the first paragraph."),
      mc("repeat", "Apply", "After a diagnosis, a team repeats a measurement six months later. What is the purpose?", 2,
        "Monitoring, to check change over time.",
        [["Screening, to find people who may be affected.", "The condition is already established."],
         ["Prevention, to lower the first measurement.", "The aim is not to prevent the condition."],
         ["Diagnosis, to establish whether it is present.", "The diagnosis has already been made."]],
        "Once the condition is established, repeating a measurement to check change over time is monitoring.",
        ["Has the condition been established yet?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "purposes", heading: "Four different purposes", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0), prior: true },
      { type: "ask", id: "purpose", q: purpose },
      { type: "input", key: "well-child", heading: "Check health and development over time", paragraphs: [lesson.explain[1]] },
      { type: "ask", id: "child-growth", q: child },
      { type: "input", key: "meal-plan", heading: "Make a plan practical", paragraphs: [lesson.explain[2]] },
      { type: "ask", id: "plan-support", q: plan },
      { type: "input", key: "food-reactions", heading: "Investigate food reactions", paragraphs: [lesson.explain[3]] },
      { type: "ask", id: "allergy-history", q: allergy },
      { type: "input", key: "worked", heading: "Following one programme through its stages", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "stages", heading: "Name the purpose of each stage", reteachInput: "worked", qs: set1 },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: set2 },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
