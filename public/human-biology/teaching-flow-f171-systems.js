/* F171 section 1.2.1 body-system examples as one page that alternates teaching and questions.
   Only the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // ------------------------------------------------------------ movement
  (function () {
    const k = kit.begin("f171/1.2.1.movement");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say which part of the pathway is affected in MND. Then link that to speech or swallowing, and give a consequence that does not assume understanding is lost.";

    const pre = mc("pre", "", "Which cells carry impulses to muscles?", 0,
      "Motor neurones.",
      [["Sensory neurones.", "Sensory neurones carry impulses towards the CNS."],
       ["Relay neurones.", "Relay neurones connect neurones within the CNS."],
       ["Red blood cells.", "Red cells carry oxygen and do not carry impulses."]],
      "Motor neurones carry signals from the CNS to muscles, which activate voluntary movement.",
      ["Which direction does a motor signal travel?"], "Read the first paragraph.");

    const signal = mc("signals", "Recall", "Which change most directly explains muscle wasting in MND?", 1,
      "Loss of signals from motor neurones.",
      [["Difficulty initiating movement alone.", "That describes a different change, seen in Parkinson’s disease."],
       ["Loss of dopamine-producing cells in the brain.", "That is the change in Parkinson’s disease."],
       ["Too many signals reaching the muscles.", "In MND fewer effective signals reach the muscles."]],
      "In MND motor neurones progressively stop working, so fewer effective signals reach the muscles and weakness and wasting can follow.",
      ["What do muscles need from motor neurones?"], "Read the paragraph on MND and the diagram.");

    const set1 = [
      mc("grip", "Interpret", "A person with MND has a declining measured grip force. What does this show?", 2,
        "Evidence of weakness, not which disease is responsible.",
        [["That dopamine-producing cells have been lost.", "Grip force does not measure dopamine cells."],
         ["That the person has difficulty starting movements.", "Grip force measures strength, not initiation."],
         ["That the person no longer understands speech.", "Understanding is not measured by grip force."]],
        "Declining grip force is evidence of weakness. Neither finding identifies a disease on its own.",
        ["What function does grip force measure?"], "Go back to the paragraph on MND."),
      mc("speech", "Link", "A person with MND understands a conversation, but their speech is less clear. Which link fits?", 3,
        "Impaired motor signals make the muscles of speech less coordinated.",
        [["Understanding of language has been lost.", "The question states that understanding is intact."],
         ["Dopamine-producing cells have all been lost.", "That is the change in Parkinson’s disease."],
         ["The muscles are receiving too many signals.", "Fewer effective signals reach the muscles in MND."]],
        "Impaired signals to the muscles of speech or swallowing can make them weaker or less coordinated, without loss of understanding.",
        ["Which muscles are used to speak?"], "Go back to the paragraph on MND."),
      mc("wasting", "Link", "Why can fewer signals from motor neurones lead to muscle wasting?", 0,
        "The muscle is activated less, so it can waste.",
        [["The muscle is stretched too far by each signal.", "Wasting follows reduced activation."],
         ["The brain makes the muscle smaller on purpose.", "Wasting is not a deliberate change."],
         ["Dopamine builds up in the muscle fibres.", "Dopamine is not the issue in MND."]],
        "Without effective signals, muscles are activated less and can waste.",
        ["What happens to a muscle that is rarely activated?"], "Go back to the paragraph on MND.")
    ];

    const set2 = [
      mc("initiation", "Interpret", "A person holds a cup firmly once reached but takes long to start reaching. Which function changed?", 1,
        "Initiation of movement.",
        [["Strength of the hand muscles.", "The grip is firm, so strength seems intact."],
         ["Ability to feel the cup.", "Nothing is said about sensation."],
         ["Understanding of the task.", "The observation concerns movement, not understanding."]],
        "Firm grip once reached but slow starting is an observation about movement initiation.",
        ["What was normal, and what was slow?"], "Go back to the paragraph on Parkinson’s disease."),
      mc("tremor", "Evaluate", "A resting tremor is visible. Which statement is supported?", 2,
        "It is an observed sign that can occur in Parkinson’s disease.",
        [["It identifies Parkinson’s disease by itself.", "Neither finding identifies a disease on its own."],
         ["It shows that motor neurones have stopped working.", "A tremor is not evidence of motor neurone loss."],
         ["It proves that dopamine-producing cells are intact.", "Parkinson’s disease involves their loss."]],
        "A resting tremor may be visible in Parkinson’s disease, but a single observation does not identify a disease.",
        ["What does one sign establish?"], "Go back to the paragraph on Parkinson’s disease.")
    ];

    const recap = [
      mc("two", "Evaluate", "A person is slow to start reaching and their measured grip force is declining. Which conclusion is best?", 3,
        "Two functions have changed; neither finding alone identifies a disease.",
        [["It must be MND, because grip is declining.", "Grip alone does not identify a disease."],
         ["It must be Parkinson’s, because starting is slow.", "Slow starting alone does not identify a disease."],
         ["Neither finding shows any change in function.", "Both findings show a change in function."]],
        "Ask what function changed before suggesting a mechanism. Neither finding identifies a disease on its own.",
        ["What changed in each finding?"], "Go back to the worked example."),
      mc("weak", "Interpret", "Which finding points to weakness rather than difficulty initiating movement?", 0,
        "A declining measured grip force.",
        [["A long delay before starting to reach.", "That concerns initiation."],
         ["A resting tremor of the hand.", "A tremor is not a measure of strength."],
         ["Stiffness when starting to walk.", "That concerns difficulty starting movement."]],
        "A declining measured grip force is evidence of weakness. A long delay before reaching concerns initiation.",
        ["Which finding measures strength?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "circuits", heading: "Circuits and motor neurones", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "signals", q: signal },
      { type: "input", key: "mnd", heading: "Motor neurone disease", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "mnd", heading: "Trace the change to its effect", reteachInput: "mnd", qs: set1 },
      { type: "input", key: "pd", heading: "Parkinson’s disease", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "pd", heading: "Separate what changed", reteachInput: "pd", qs: set2 },
      { type: "input", key: "worked", heading: "Reason from the evidence", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "input", key: "daily-impact", heading: "How can a change in movement affect other people?", paragraphs: [
        "In this example, Amira has motor neurone disease. Weaker hand muscles make it harder to grip a pan safely. She wants to keep cooking. An adapted handle may let her do that, while her partner takes on the heavy pans. The effect on her partner depends on which tasks they share.",
        "A community occupational therapist visits to help Amira choose equipment. The appointment uses staff time, but suitable equipment can support independence and may reduce the help needed later. The diagnosis alone cannot tell us how much help any particular family will need."
      ]},
      { type: "ask", id: "impact-transfer", heading: "Explain the effects in a different household", q: window.KeystoneHumanTeaching.written(
        "Leo has Parkinson’s disease. Stiffness slows his journey to the bus stop. He misses a bus to a clinic and his daughter leaves work to drive him. The clinic can offer a later appointment. Explain how the movement change affected Leo, his family and a service. Judge how far the later appointment could help.",
        ["Link stiffness to the slower walk and the missed bus or appointment.", "Use the daughter's lost work time and the clinic's need to rearrange care.", "A later slot may allow a less rushed journey or another bus. It cannot remove the stiffness, and its value depends on transport times."],
        "Stiffness slows Leo’s walk, so the bus leaves before he reaches it. His daughter then gives up time at work to drive him. Rearranging the visit uses clinic time. A later slot could help if another bus connects with it, reducing the need for a lift. It would leave the movement difficulty itself unchanged. Other conclusions are valid if they use the details given.",
        ["Follow the missed bus through to the family and clinic. What would changing the appointment time actually change?"]
      )},
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ aorta
  (function () {
    const k = kit.begin("f171/1.2.1.aorta");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what a scan measures and what a cuff measures. Then compare the two scans before you decide whether blood pressure can be judged from them.";

    const pre = mc("pre", "", "What does the aorta carry?", 1,
      "Blood from the left ventricle to the body.",
      [["Blood from the lungs to the heart.", "That is carried by the pulmonary veins."],
       ["Blood from the body to the right atrium.", "That is carried by the venae cavae."],
       ["Blood from the right ventricle to the lungs.", "That is carried by the pulmonary artery."]],
      "The aorta carries blood from the left ventricle. Its elastic wall stretches under pressure and recoils between beats.",
      ["Which ventricle pumps blood to the body?"], "Read the first paragraph.");

    const recoil = mc("recoil", "Recall", "What does the elastic wall of the aorta do?", 0,
      "It stretches under pressure and recoils between beats.",
      [["It stays rigid, so pressure never changes between beats.", "The wall stretches and recoils."],
       ["It pumps blood onwards between beats.", "The heart pumps. The wall stretches and recoils."],
       ["It absorbs oxygen from the passing blood.", "The wall does not absorb oxygen from the blood."]],
      "The aortic wall stretches under pressure and recoils between beats.",
      ["What does an elastic material do when released?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("scan", "Interpret", "A scan shows a local widening of the abdominal aorta. What does it measure?", 2,
        "Evidence about the diameter of the vessel.",
        [["The arterial blood pressure at the time.", "A cuff measures arterial pressure."],
         ["Whether the person has any symptoms.", "A scan does not measure symptoms."],
         ["The strength of the heart’s beat.", "The scan describes the vessel, not the heartbeat."]],
        "A scan showing local widening is evidence about diameter.",
        ["What does a scan show?"], "Go back to the paragraph on aneurysms."),
      mc("silent", "Predict", "A person has an abdominal aortic aneurysm but reports no symptoms. What follows?", 1,
        "A lack of symptoms does not show the wall is normal.",
        [["The aneurysm cannot be present.", "An aneurysm often causes no symptoms."],
         ["The aneurysm must be about to rupture very soon.", "Nothing about symptoms predicts imminent rupture."],
         ["The wall must have become stronger.", "The wall is described as weakened."]],
        "An abdominal aortic aneurysm often causes no symptoms, so a scan is needed to see the widening.",
        ["Do all structural changes cause symptoms?"], "Go back to the paragraph on aneurysms."),
      mc("rupture", "Link", "Why can rupture of the aortic wall be life-threatening?", 3,
        "Rapid internal blood loss reduces blood reaching organs.",
        [["The wall releases oxygen into the abdomen.", "Rupture causes blood loss, not oxygen release."],
         ["The heart stops pumping because of the widening.", "The consequence described is blood loss."],
         ["Blood pressure rises quickly to a safe level.", "Blood loss lowers the blood reaching organs."]],
        "Rupture can cause severe pain and rapid internal blood loss, which reduces blood reaching organs.",
        ["Where does the blood go?"], "Go back to the paragraph on aneurysms.")
    ];

    const set2 = [
      mc("cuff", "Apply", "One high cuff reading is recorded. Which statement is supported?", 0,
        "Repeated readings in comparable conditions address persistent pressure.",
        [["It shows that the person has persistent hypertension for sure.", "A single reading does not show persistent pressure."],
         ["It shows the aorta has widened locally.", "A cuff does not measure the width of the aorta."],
         ["It shows the person has an aneurysm.", "A cuff measures pressure, not vessel shape."]],
        "A pressure cuff measures arterial pressure. Repeated readings under comparable conditions address persistent pressure.",
        ["How many readings would you want?"], "Go back to the paragraph on hypertension."),
      mc("mass", "Evaluate", "Higher body mass can increase risk of hypertension. What does a person’s body mass establish about their blood pressure?", 2,
        "Nothing definite; the pressure itself must be measured.",
        [["That their blood pressure must be raised as a result.", "Risk does not establish someone’s blood pressure."],
         ["That their blood pressure is normal.", "A risk factor does not show normal pressure."],
         ["That they have an aneurysm.", "Body mass does not establish an aneurysm."]],
        "Higher body mass can increase risk but cannot establish someone’s blood pressure, which needs to be measured.",
        ["Is a risk factor the same as a measurement?"], "Go back to the paragraph on hypertension.")
    ];

    const recap = [
      mc("direct", "Apply", "Which result directly describes an aneurysm?", 1,
        "A scan showing local aortic widening.",
        [["One high cuff reading in clinic.", "A cuff reading is about pressure."],
         ["A report of tiredness after exercise.", "Tiredness does not describe the vessel."],
         ["A family history of high pressure.", "That is a risk factor, not a description of the aorta."]],
        "A scan showing local widening describes the structure of the aorta directly.",
        ["Which result shows the vessel?"], "Go back to the worked example."),
      mc("grew", "Evaluate", "Two scans show widening growing from 3.4 to 4.1 cm. A pupil says this proves blood pressure rose. Which response is best?", 3,
        "Disagree: scans measure diameter, not arterial pressure.",
        [["Agree: wider means higher pressure by definition.", "Diameter and pressure are different measurements."],
         ["Agree: scans can measure blood pressure directly.", "A cuff measures arterial pressure."],
         ["Disagree: the aorta has not changed at all.", "The scans show growth in diameter."]],
        "Comparing the same structural measurement shows the widening has grown. It does not measure pressure.",
        ["What does a scan measure?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "wall", heading: "The aorta and its elastic wall", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "recoil", q: recoil },
      { type: "input", key: "aneurysm", heading: "Abdominal aortic aneurysm", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "aneurysm", heading: "Interpret the structural change", reteachInput: "aneurysm", qs: set1 },
      { type: "input", key: "pressure", heading: "Hypertension", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "pressure", heading: "Separate pressure from structure", reteachInput: "pressure", qs: set2 },
      { type: "input", key: "worked", heading: "Reason from the evidence", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Monitoring and daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ airways (asthma and COPD)
  (function () {
    const k = kit.begin("f171/1.2.1.airways");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const written = lesson.followup;
    written.reteach = "Compare what each reading measures. Then link each person’s change to airflow or to exchange area, and say what the readings cannot show.";

    const pre = mc("pre", "", "Where does gas exchange happen in the lungs?", 0,
      "Across the thin walls of the alveoli.",
      [["Along the walls of the bronchioles.", "Bronchioles carry air to the alveoli but are not the exchange surface."],
       ["Inside the trachea, as air passes.", "The trachea is an airway and not an exchange surface."],
       ["In the fluid around the lungs.", "Gas exchange occurs across alveolar and capillary walls."]],
      "Gas exchange happens across the thin walls of the alveoli, which provide a large surface for diffusion.",
      ["Which structures have thin walls and a large surface?"], "Read the first paragraph.");

    const area = mc("area", "Recall", "Why are alveoli well suited to gas exchange by diffusion?", 1,
      "They have thin walls and a large total surface area.",
      [["They have thick walls that hold air in.", "Thin walls shorten the diffusion path."],
       ["They have a small surface so little air is lost.", "A large surface area increases diffusion."],
       ["They have muscle walls that squeeze air across.", "Gases cross by diffusion and are not squeezed across."]],
      "Thin alveolar walls and a large total surface area favour diffusion.",
      ["What makes diffusion faster?"], "Read the first paragraph and the diagrams.");

    const set1 = [
      mc("narrow", "Predict", "Muscle tightening and mucus narrow an airway. At the same driving pressure, what happens to airflow?", 2,
        "Less air moves, because resistance is greater.",
        [["More air moves, because the air is squeezed through.", "A narrower opening increases resistance."],
         ["The same air moves, because pressure is the same.", "Resistance changes how much air moves at the same pressure."],
         ["Less air moves, because alveolar walls were lost.", "Narrowing is an airway change, not alveolar wall loss."]],
        "A narrower airway offers greater resistance, so at the same driving pressure less air moves through it.",
        ["What happens to resistance when a tube narrows?"], "Go back to the paragraph on asthma."),
      mc("variable", "Link", "A person has episodes of wheeze between periods of normal breathing. Which feature of asthma fits?", 3,
        "Airway narrowing that varies as inflammation and muscle tone change.",
        [["Permanent loss of alveolar walls.", "That is a feature of emphysema, not variable episodes."],
         ["A fixed blockage that never changes.", "Asthma involves episodes, so narrowing varies."],
         ["A steady fall in oxygen across all of the tissues of the body.", "The description concerns episodes of airway narrowing."]],
        "Asthma involves inflamed, sensitive airways. Muscle tightening and mucus narrow them in episodes.",
        ["Does the airway stay narrow all the time?"], "Go back to the paragraph on asthma."),
      mc("pollution", "Evaluate", "Air pollution can trigger symptoms in some people with asthma. Which statement is best supported?", 0,
        "It can trigger symptoms in some people without causing them in all.",
        [["It causes asthma in everyone who is exposed to it for long.", "It triggers symptoms in some people."],
         ["It destroys alveolar walls in every case.", "That describes a different change."],
         ["It has no link to airway narrowing at all.", "It can trigger symptoms of airway narrowing."]],
        "Air pollution can trigger symptoms in some people. It does not cause asthma in everyone exposed.",
        ["Does a trigger affect everyone equally?"], "Go back to the paragraph on asthma.")
    ];

    const set2 = [
      mc("diffusion", "Link", "Which change directly reduces the area available for diffusion?", 1,
        "Loss of alveolar walls.",
        [["Contraction of airway muscle.", "That narrows airways and affects airflow."],
         ["Mucus in the bronchioles.", "That affects airflow, not exchange area."],
         ["Inflammation of the airway lining.", "That narrows airways and does not reduce exchange area."]],
        "In emphysema, loss of alveolar walls reduces the surface area available for gas exchange.",
        ["Which structure provides the exchange area?"], "Go back to the paragraph on COPD."),
      mc("dust", "Evaluate", "More COPD is found in workers exposed to dust than in unexposed workers. The exposed group is older and smokes more. What can be concluded?", 2,
        "The difference alone cannot isolate the effect of dust.",
        [["Dust exposure is proved to cause the difference.", "Age and smoking also differ between the groups."],
         ["Dust exposure has no effect on COPD at all.", "The data do not show that either."],
         ["Smoking must be the only cause of COPD.", "Several factors can contribute."]],
        "If exposed and unexposed groups differ in age or smoking, an observed difference alone cannot isolate the effect of dust.",
        ["What else differs between the groups?"], "Go back to the paragraph on COPD."),
      mc("risk", "Interpret", "Smoking is a risk factor for COPD. What does this mean for a person who smokes?", 3,
        "A higher probability of COPD, not a certain diagnosis.",
        [["They will certainly develop COPD.", "Risk is a probability, not a certainty."],
         ["They cannot develop asthma instead.", "Risk factors for one disease do not exclude another."],
         ["They will have COPD as soon as they start smoking.", "Risk does not establish a diagnosis."]],
        "A risk factor raises the probability. Several factors can contribute, so risk is not a certain diagnosis.",
        ["Is a risk the same as a diagnosis?"], "Go back to the paragraph on COPD.")
    ];

    const recap = [
      mc("stairs", "Apply", "Two people are breathless on stairs. One has variable airway narrowing and the other has lost alveolar walls. Which statement is correct?", 1,
        "The same symptom arises by different routes: airflow and exchange area.",
        [["Both symptoms arise from the same loss of gas exchange area.", "One has airway narrowing, which affects airflow."],
         ["The symptom shows that the structures are the same.", "A reported symptom does not show the structure."],
         ["Only the person with narrowed airways is limited.", "Both people can be limited by their changes."]],
        "Narrowed airways reduce airflow and lost alveolar walls reduce exchange area. The same symptom does not identify the same structural change.",
        ["Which route does each person have?"], "Go back to the worked example."),
      mc("reopen", "Evaluate", "Reopening a narrowed airway improves ventilation. A student says it also replaces destroyed alveolar walls. Which response is best?", 0,
        "Disagree: reopening cannot replace destroyed alveolar walls.",
        [["Agree: better airflow rebuilds the alveolar walls.", "Destroyed walls are not replaced by better airflow."],
         ["Agree: ventilation and exchange area are the same thing.", "Ventilation moves air, while exchange needs surface."],
         ["Disagree: reopening cannot improve airflow at all.", "Reopening can improve ventilation."]],
        "Reopening an airway can improve ventilation. It cannot replace destroyed alveolar walls.",
        ["Which structure has been lost?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "structure", heading: "Airways and alveoli", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "area", q: area },
      { type: "input", key: "asthma", heading: "Asthma", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "asthma", heading: "Trace the airway change", reteachInput: "asthma", qs: set1 },
      { type: "input", key: "copd", heading: "COPD", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "copd", heading: "Separate airflow, area and risk", reteachInput: "copd", qs: set2 },
      { type: "input", key: "worked", heading: "From airway to ventilation", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: written }
    ]);
  })();

  // ------------------------------------------------------------ digestive (Crohn's and hiatus hernia)
  (function () {
    const k = kit.begin("f171/1.2.1.digestive");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Separate intake from absorption. Then link the inflamed lining to nutrient uptake and weight, and say why the evidence cannot name the disease.";

    const pre = mc("pre", "", "Where are most nutrients absorbed into the blood?", 2,
      "The small intestine.",
      [["The stomach.", "The stomach mainly digests food and does not absorb most nutrients."],
       ["The large intestine.", "The large intestine absorbs mostly water."],
       ["The oesophagus.", "The oesophagus carries food to the stomach."]],
      "The small intestine absorbs nutrients through its lining. A barrier at the stomach entrance normally limits reflux.",
      ["Which part has a large, folded lining?"], "Read the first paragraph.");

    const barrier = mc("barrier", "Recall", "What normally limits reflux at the entrance to the stomach?", 0,
      "A barrier at the junction with the oesophagus.",
      [["The pyloric sphincter at the stomach exit.", "That controls the exit from the stomach."],
       ["The wall of the small intestine.", "That is further along the digestive tract."],
       ["The diaphragm without any sphincter.", "The sphincter and diaphragm work together."]],
      "At the stomach entrance a barrier normally limits reflux into the oesophagus.",
      ["Where does the oesophagus meet the stomach?"], "Read the first paragraph and the diagrams.");

    const set1 = [
      mc("uptake", "Link", "Which change most directly impairs nutrient uptake?", 1,
        "Inflammation of absorptive small intestine.",
        [["Displacement of the stomach junction alone.", "That affects reflux, not uptake."],
         ["Burning behind the breastbone after meals.", "That is a symptom of reflux."],
         ["Urgent bowel movements after a trip.", "That is a symptom, not a mechanism of uptake."]],
        "If enough absorptive intestine is inflamed, nutrient uptake may fall and weight loss may follow.",
        ["Where are nutrients absorbed?"], "Go back to the paragraph on Crohn’s disease."),
      mc("intake", "Apply", "A person’s food intake is stable but they lose weight. Extensive small-intestinal inflammation is found. Which mechanism fits?", 3,
        "Less of the nutrients eaten are absorbed.",
        [["The person is eating more than before.", "Intake is stable, so the person is not eating more."],
         ["The stomach junction has slid upwards.", "That would affect reflux, not absorption."],
         ["Reflux has reduced the food swallowed.", "Intake is stable, so swallowing is not reduced."]],
        "With stable intake, reduced absorption through an inflamed lining can lead to weight loss.",
        ["Is the problem intake or absorption?"], "Go back to the paragraph on Crohn’s disease."),
      mc("symptoms", "Evaluate", "A person has diarrhoea, pain and fatigue. A student says this proves Crohn’s disease. Which response is best?", 2,
        "Disagree: these findings can have several causes.",
        [["Agree: this set of findings is specific to Crohn’s.", "Other conditions cause similar findings."],
         ["Agree: diarrhoea alone identifies a disease.", "Symptoms alone do not name a disease."],
         ["Disagree: diarrhoea never relates to the gut.", "Diarrhoea can come from the gut."]],
        "Inflamed bowel can cause diarrhoea, pain and fatigue, but other conditions can too, so these findings alone do not name the disease.",
        ["Do the findings belong to only one disease?"], "Go back to the paragraph on Crohn’s disease.")
    ];

    const set2 = [
      mc("burning", "Link", "After a meal someone reports burning behind the breastbone. Which mechanism fits?", 1,
        "Backflow exposes the oesophageal lining to acidic contents.",
        [["Less nutrient absorption in the wall of the small intestine.", "Absorption does not explain burning."],
         ["Inflammation of the whole of the bowel.", "That would not explain burning behind the breastbone."],
         ["Food stays too long in the large intestine.", "That is further along the tract."]],
        "Backflow can expose the oesophageal lining to acidic stomach contents, causing a burning feeling.",
        ["Where is the burning felt?"], "Go back to the paragraph on hiatus hernia."),
      mc("weight", "Evaluate", "Reflux explains weight loss in a patient. Which response is best?", 0,
        "Disagree: it does not explain weight loss; consider intake and absorption.",
        [["Agree: reflux always causes weight loss.", "Reflux does not explain every digestive symptom."],
         ["Agree: reflux reduces absorption in the gut.", "Reflux affects the oesophagus rather than absorption."],
         ["Disagree: weight can never be related to any part of digestion.", "Intake and absorption affect weight."]],
        "That mechanism does not explain every digestive symptom. For weight loss, consider intake and absorption separately.",
        ["Which processes change body weight?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "structure", heading: "Absorption and the stomach entrance", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "barrier", q: barrier },
      { type: "input", key: "crohn", heading: "Crohn’s disease", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "crohn", heading: "Link inflammation to uptake", reteachInput: "crohn", qs: set1 },
      { type: "input", key: "hernia", heading: "Sliding hiatus hernia", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "input", key: "worked", heading: "Two mechanisms, two symptoms", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: set2 },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ renal (nephritis and PKD)
  (function () {
    const k = kit.begin("f171/1.2.1.renal");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Take each report separately. Say what each change does to the kidney, and whether it affects leakage or clearance, before you compare the two.";

    const pre = mc("pre", "", "What do the glomeruli do in the kidney?", 1,
      "Filter water and small solutes out of the blood.",
      [["Store urine until it is passed.", "Urine is stored in the bladder."],
       ["Carry urine to the bladder.", "That is the job of the ureters."],
       ["Make the hormones that raise blood pressure.", "The question concerns filtration."]],
      "Glomeruli filter water and small solutes from the blood. Healthy filtration barriers retain blood cells and most large proteins.",
      ["Which process happens at the start of the nephron?"], "Read the first paragraph.");

    const barrier = mc("barrier", "Recall", "What does a healthy filtration barrier normally retain?", 2,
      "Blood cells and most large proteins.",
      [["Water and small dissolved solutes.", "These are filtered out of the blood."],
       ["All of the urea in the blood.", "Small solutes such as urea are filtered."],
       ["Only the water in the blood.", "Water passes through the barrier."]],
      "A healthy barrier retains blood cells and most large proteins in the blood.",
      ["Which materials are too large to pass?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("protein", "Interpret", "Protein is found in a person’s urine. Which conclusion is supported?", 0,
        "The barrier may not retain protein, but the kidney’s shape is not shown.",
        [["The kidneys must contain fluid-filled cysts that block filtration.", "Protein in urine does not show the kidney’s shape."],
         ["The person must have kidney failure.", "The finding does not show the level of function."],
         ["The urine has been filtered too slowly.", "The finding concerns leakage, not speed."]],
        "Protein in urine suggests a problem retaining protein, but does not show the shape of the kidney.",
        ["What does protein in urine suggest about the barrier?"], "Go back to the paragraph on nephritis."),
      mc("swelling", "Link", "Why can nephritis contribute to swelling?", 3,
        "Reduced filtration and salt and water retention can build up fluid.",
        [["Inflamed filters release extra salt and water into the tissues.", "Retention, not release, contributes to swelling."],
         ["Cysts press on the nerves of the legs.", "Cysts are a feature of PKD, not nephritis."],
         ["Protein in the urine makes tissues expand.", "Protein in the urine does not itself make tissues expand."]],
        "Reduced filtration and salt and water retention can contribute to swelling in nephritis.",
        ["What happens to salt and water when filtration falls?"], "Go back to the paragraph on nephritis."),
      mc("leak", "Apply", "In glomerulonephritis, which finding in the urine fits inflamed filters?", 2,
        "Blood cells or protein that should have been retained.",
        [["More dissolved urea than usual.", "Urea is a small solute that is normally filtered."],
         ["A larger volume of very dilute urine than usual.", "That does not show leakage."],
         ["Fluid-filled cysts in the urine.", "Cysts are structures in the kidney, not in urine."]],
        "The inflamed filters may leak blood cells or protein into urine.",
        ["What should the barrier have kept in the blood?"], "Go back to the paragraph on nephritis.")
    ];

    const set2 = [
      mc("pkd-structure", "Apply", "Which finding directly shows a structural change in polycystic kidney disease?", 1,
        "Multiple fluid-filled cysts seen on imaging.",
        [["Fatigue reported by the person.", "Fatigue is a symptom, not structure."],
         ["Blood pressure measured at one visit.", "A reading does not show structure."],
         ["Protein found in a urine sample.", "That is a finding about leakage."]],
        "Imaging showing fluid-filled cysts describes the structure directly.",
        ["Which finding shows what the kidney looks like?"], "Go back to the paragraph on PKD."),
      mc("scan-function", "Evaluate", "A scan shows large cysts. A student says kidney function must be poor. Which response is best?", 3,
        "Disagree: function needs evidence about waste clearance as well.",
        [["Agree: the presence of any cysts means no waste is cleared.", "Function needs separate evidence."],
         ["Agree: a scan measures waste clearance.", "A scan shows structure, not clearance."],
         ["Disagree: cysts can never affect function.", "Cysts can damage functioning tissue."]],
        "A scan can reveal cysts. To assess function, consider evidence about waste clearance as well as structure.",
        ["What does the scan not measure?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "filter", heading: "The filtration barrier", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "barrier", q: barrier },
      { type: "input", key: "nephritis", heading: "Nephritis", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "nephritis", heading: "Link the change to leakage", reteachInput: "nephritis", qs: set1 },
      { type: "input", key: "pkd", heading: "Polycystic kidney disease", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "input", key: "worked", heading: "Leakage, shape and clearance", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: set2 },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ oxygen (CF, sickle cell, iron deficiency)
  (function () {
    const k = kit.begin("f171/1.2.1.oxygen");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what is limited in each patient: air reaching the alveoli, haemoglobin, or blood flow. Then explain what sickling adds in the second case.";

    const pre = mc("pre", "", "What does haemoglobin do in red blood cells?", 3,
      "Binds oxygen so that it can be carried in the blood.",
      [["Destroys microorganisms that enter the blood.", "That is the job of white blood cells."],
       ["Makes the clots that seal a wound.", "Clotting involves platelets and clotting proteins."],
       ["Carries digested food to the tissues.", "Haemoglobin binds oxygen."]],
      "Haemoglobin in red cells binds oxygen so that it can be carried through vessels to tissues.",
      ["Which molecule in red cells binds oxygen?"], "Read the first paragraph.");

    const stages = mc("stages", "Recall", "Which sequence describes oxygen delivery from air to tissues?", 0,
      "Reaches alveoli, binds haemoglobin, is carried in vessels to tissues.",
      [["Binds haemoglobin, reaches alveoli, is carried in vessels.", "Oxygen must reach the alveoli first."],
       ["Reaches alveoli, is carried in vessels, binds haemoglobin.", "Binding to haemoglobin occurs before transport."],
       ["Is carried in vessels, reaches alveoli, binds haemoglobin.", "Delivery begins at the alveoli."]],
      "Oxygen must reach the alveoli, bind to haemoglobin in red cells and be carried through vessels to tissues.",
      ["Where does oxygen enter the blood?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("cf", "Link", "Which change can contribute to cough and recurrent chest infections in cystic fibrosis?", 1,
        "Thick secretions obstruct airways and impair clearance.",
        [["Red cells become rigid and sickle-shaped.", "That is a feature of sickle cell disease."],
         ["Too little iron limits haemoglobin production.", "That is iron-deficiency anaemia."],
         ["The aorta wall becomes locally widened.", "That is not a feature of cystic fibrosis."]],
        "Inherited CFTR variants can produce thick secretions. Mucus can obstruct airways and impair clearance, contributing to cough and chest infections.",
        ["What do thick secretions do in the airways?"], "Go back to the paragraph on cystic fibrosis."),
      mc("ducts", "Link", "Why can cystic fibrosis also reduce delivery of digestive enzymes?", 2,
        "Blocked pancreatic ducts reduce enzyme delivery.",
        [["The stomach lining stops making acid.", "The description concerns pancreatic ducts."],
         ["Red cells carry fewer enzymes to the gut.", "Enzymes reach the gut through ducts, not red cells."],
         ["Airway mucus digests food in the lungs.", "Mucus does not digest food."]],
        "Blocked pancreatic ducts may reduce delivery of digestive enzymes in cystic fibrosis.",
        ["How do enzymes reach the small intestine?"], "Go back to the paragraph on cystic fibrosis.")
    ];

    const set2 = [
      mc("sickle", "Link", "Which two effects of sickle-shaped red cells are described?", 0,
        "Early breakdown causing anaemia, and obstruction of small vessels.",
        [["Thicker mucus and blocked pancreatic ducts.", "That describes cystic fibrosis."],
         ["Less iron is available, so less haemoglobin is made in the marrow.", "That describes iron-deficiency anaemia."],
         ["Faster breakdown of mucus in the airways.", "That is not a feature of sickle cell disease."]],
        "Sickle cells can break down early, causing anaemia, and can obstruct small vessels, causing painful episodes.",
        ["What happens to rigid cells in small vessels?"], "Go back to the paragraph on sickle cell disease."),
      mc("iron", "Link", "Which consequence most directly follows low available iron?", 3,
        "Less haemoglobin can be made.",
        [["Mucus blocks the pancreatic ducts.", "That is a feature of cystic fibrosis."],
         ["Red cells become rigid and sickle-shaped.", "That is a feature of sickle cell disease."],
         ["The airways are narrowed by thick mucus.", "That is a feature of cystic fibrosis."]],
        "Too little available iron limits haemoglobin production, so blood carries less oxygen per unit volume.",
        ["What is iron needed to make?"], "Go back to the paragraph on iron-deficiency anaemia."),
      mc("routes", "Evaluate", "Two patients are both fatigued. A student says they must have the same problem with oxygen delivery. Which response is best?", 1,
        "Disagree: oxygen delivery can be limited at different stages.",
        [["Agree: fatigue always shows low haemoglobin.", "Fatigue can follow limits at several stages."],
         ["Agree: all oxygen problems begin in the airways.", "Delivery can be limited at different stages."],
         ["Disagree: fatigue has no link at all to oxygen delivery.", "Fatigue can follow reduced oxygen delivery."]],
        "Oxygen delivery can be limited at the airways, at haemoglobin or in vessels, so the same symptom does not identify the same stage.",
        ["Which stages of delivery could be affected?"], "Go back to the worked example.")
    ];

    const recap = [
      mc("blocked-vessel", "Predict", "A small vessel is blocked and air reaches the lungs normally. Which effect is expected?", 2,
        "Blood reaching nearby tissue is limited, despite normal air entry.",
        [["Air entry falls because the alveoli are blocked by mucus.", "The blockage is in a vessel, not the alveoli."],
         ["Less haemoglobin is made in the red cells.", "That depends on iron, not vessel blockage."],
         ["Digestive enzymes are blocked in the pancreas.", "That is a feature of cystic fibrosis."]],
        "A blocked small vessel limits blood reaching the tissue even if air reaches the lungs.",
        ["Trace the route backwards from the muscle."], "Go back to the worked example."),
      mc("low-hb", "Predict", "A person has open vessels but low haemoglobin. What is expected?", 3,
        "Each volume of blood carries less oxygen.",
        [["Air entry into the alveoli is reduced.", "Airway obstruction affects a different stage."],
         ["Small vessels become blocked by rigid cells.", "That describes sickling."],
         ["Digestive enzymes are less available.", "That is a feature of cystic fibrosis."]],
        "With low haemoglobin, each volume of blood can carry less oxygen even with open vessels.",
        ["What carries oxygen in blood?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "delivery", heading: "The route oxygen takes", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "stages", q: stages },
      { type: "input", key: "cf", heading: "Cystic fibrosis", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "cf", heading: "Link the change to its effect", reteachInput: "cf", qs: set1 },
      { type: "input", key: "blood", heading: "Sickle cell disease and iron deficiency", paragraphs: [lesson.explain[2], lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 2).concat(fig(lesson.explainDiagrams, 3)) },
      { type: "set", id: "blood", heading: "Separate the stage that is limited", reteachInput: "blood", qs: set2 },
      { type: "input", key: "worked", heading: "Trace the route backwards from a muscle", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[4]], figures: () => fig(lesson.explainDiagrams, 4) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ tissues (MS, RA, melanoma, rickets)
  (function () {
    const k = kit.begin("f171/1.2.1.tissues");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what bone strength and nerve conduction each control in walking. Then explain why tiredness while walking cannot tell you which one has changed.";

    const pre = mc("pre", "", "What is the function of a joint?", 2,
      "To allow movement between bones.",
      [["To make new blood cells.", "Blood cells are made in bone marrow."],
       ["To carry signals to muscles.", "Nerves carry signals."],
       ["To produce pigment for the skin.", "Pigment is made by melanocytes."]],
      "Joints permit movement between bones. Nerves transmit signals, melanocytes make melanin and growing bones need mineral for strength.",
      ["What happens at a joint when you bend your arm?"], "Read the first paragraph.");

    const functions = mc("functions", "Recall", "Which pairing of tissue and function is correct?", 1,
      "Melanocytes produce melanin.",
      [["Joints transmit signals along the body.", "Nerves transmit signals."],
       ["Nerves provide strength to growing bones.", "Mineral gives growing bones their strength."],
       ["Growing bones produce pigment for the skin.", "Pigment is produced by melanocytes."]],
      "Nerves transmit signals, joints permit movement, pigment cells produce melanin and growing bones need mineral for strength.",
      ["Which tissue makes pigment?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("myelin", "Link", "Why does damage to myelin in the central nervous system disrupt movement?", 0,
        "Nerve conduction is disrupted, so signals do not travel normally.",
        [["Bones lose the mineral that they need for their strength.", "That describes rickets."],
         ["Joint tissues are attacked, causing swelling.", "That describes rheumatoid arthritis."],
         ["Pigment cells grow uncontrollably.", "That describes melanoma."]],
        "In multiple sclerosis, immune-mediated damage to myelin disrupts nerve conduction, so symptoms such as weakness or visual difficulty can vary over time.",
        ["What does myelin help nerves to do?"], "Go back to the paragraph on multiple sclerosis."),
      mc("ra", "Link", "Which mechanism fits swelling, pain and stiffness of joints in rheumatoid arthritis?", 3,
        "The immune system attacks joint tissues, causing inflammation.",
        [["Immune damage to the myelin disrupts nerve conduction.", "That describes multiple sclerosis."],
         ["Poor mineralisation weakens the growing bones.", "That describes rickets."],
         ["Melanocytes grow and may spread.", "That describes melanoma."]],
        "In rheumatoid arthritis the immune system mistakenly attacks joint tissues. The resulting inflammation affects joints.",
        ["Which tissue is attacked?"], "Go back to the paragraph on rheumatoid arthritis."),
      mc("sign", "Apply", "A clinician sees swollen finger joints and the patient reports pain when gripping. Which classification is correct?", 1,
        "Swelling is a sign; pain is a symptom.",
        [["Both are signs, since both concern the joints.", "Pain is experienced and reported, so it is a symptom."],
         ["Both are symptoms, since the patient is affected.", "Swelling is observed, so it is a sign."],
         ["Swelling is a symptom; pain is a sign.", "The two are the wrong way round."]],
        "Visible swelling is a sign. Reported pain is a symptom.",
        ["Which finding did the clinician observe?"], "Go back to the worked example.")
    ];

    const set2 = [
      mc("melanoma", "Evaluate", "A pigmented skin lesion has changed in appearance. Which statement is best supported?", 2,
        "It is an observable sign needing assessment, not a diagnosis.",
        [["It is melanoma, because it changed.", "A change needs assessment before a diagnosis."],
         ["It is harmless, because it is not painful to the person.", "A changing lesion needs assessment."],
         ["It shows that melanocytes are all normal.", "Melanoma involves uncontrolled growth of melanocytes."]],
        "A changing pigmented lesion is an observable sign needing assessment, not a diagnosis.",
        ["Does a visible change name the cause?"], "Go back to the paragraph on melanoma."),
      mc("rickets", "Link", "Why can vitamin D deficiency lead to weak growing bones?", 0,
        "Less calcium is absorbed, so mineralisation of bone is poor.",
        [["Immune cells attack the cartilage of the joints themselves.", "That describes rheumatoid arthritis."],
         ["Nerves lose the myelin that insulates them.", "That describes multiple sclerosis."],
         ["More melanin is made in the skin.", "Melanin is not the link to bone strength."]],
        "Vitamin D deficiency can reduce calcium absorption. In rickets, poor mineralisation weakens growing bones.",
        ["What does bone need to be strong?"], "Go back to the paragraph on rickets.")
    ];

    const recap = [
      mc("inflammation", "Interpret", "Which mechanism does joint swelling with restricted movement most directly show?", 1,
        "Inflammation that restricts joint movement.",
        [["Disrupted nerve signalling along an axon.", "That is a different cause of difficulty moving."],
         ["Reduced strength of poorly mineralised bone.", "That is a different cause of difficulty moving."],
         ["Uncontrolled growth of pigment cells.", "That concerns the skin, not joint movement."]],
        "Inflammation can restrict joint movement. This differs from disrupted nerve signalling or reduced bone strength.",
        ["Which tissue is swollen?"], "Go back to the worked example."),
      mc("same-symptom", "Evaluate", "Two people have difficulty walking. A student says the cause must be the same. Which response is best?", 3,
        "Disagree: nervous, joint or bone changes can each cause it.",
        [["Agree: difficulty walking always comes from the nerves.", "Joint or bone changes can also cause it."],
         ["Agree: difficulty walking always comes from the joints.", "Nerve or bone changes can also cause it."],
         ["Disagree: difficulty walking has no physical cause.", "Nervous, joint or bone changes can cause it."]],
        "Walking difficulties can have nervous, joint or bone causes, so the same difficulty does not identify the same disorder.",
        ["What could be limiting movement?"], "Go back to the paragraph on daily life.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "functions", heading: "Four tissues and their functions", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "functions", q: functions },
      { type: "input", key: "immune", heading: "Multiple sclerosis and rheumatoid arthritis", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "immune", heading: "Link the change to its effect", reteachInput: "immune", qs: set1 },
      { type: "input", key: "skin-bone", heading: "Melanoma and rickets", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "skin-bone", heading: "Interpret the findings", reteachInput: "skin-bone", qs: set2 },
      { type: "input", key: "worked", heading: "Separating signs, symptoms and mechanisms", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
