/* F171 section 1.2.1 structure-to-function examples as one page that alternates teaching and
   questions: airway and alveolar structure (COPD), hiatus hernia, Hodgkin lymphoma and polycystic
   kidney disease. Only the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), []);

  // ------------------------------------------------------------ 1.2.1 airways and alveoli (COPD)
  (function () {
    const k = kit.begin("f171/1.2.1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Separate what airflow measures from what the alveolar walls do. Then say what the imaging still shows before you judge whether gas exchange has recovered.";

    const pre = mc("pre", "", "Which statement describes gas exchange?", 1,
      "Oxygen and carbon dioxide cross the alveolar surfaces.",
      [["Air is moved into and out of the lungs.", "That describes ventilation, not gas exchange."],
       ["Air is warmed and moistened in the trachea.", "The trachea conditions air but does not exchange gases."],
       ["Blood is pumped through the lung capillaries by the heart.", "Pumping moves blood. Gas exchange is the movement across surfaces."]],
      "Gas exchange moves oxygen and carbon dioxide across the surfaces of the alveoli. Ventilation moves air into and out of the lungs.",
      ["Which process happens across a surface?"], "Read the opening question and its answer.");

    const loss = mc("loss", "Recall", "Which change in COPD reduces the surface available for gas exchange?", 0,
      "Destruction of alveolar walls in emphysema.",
      [["Mucus narrowing the small airways.", "Narrowing affects airflow, not the area for exchange."],
       ["Loss of cilia from the trachea lining.", "That affects clearance, not exchange area."],
       ["Thickening of the airway muscle layer.", "That would affect airflow rather than exchange area."]],
      "In emphysema, destruction of alveolar walls reduces the surface for gas exchange. Narrowed airways and mucus mainly reduce airflow.",
      ["Which structure is the exchange surface?"], "Read the first paragraph and the two diagrams.");

    const set1 = [
      mc("spiro", "Interpret", "Spirometry shows a person breathes out more slowly than expected. Which conclusion is supported?", 2,
        "Evidence of airflow obstruction, not of its cause.",
        [["Alveolar wall loss has been demonstrated by the test.", "Spirometry measures airflow, not the state of the walls."],
         ["Excess mucus is the only possible cause.", "Several changes can obstruct airflow."],
         ["Gas exchange must be completely normal.", "Airflow evidence does not measure exchange."]],
        "Spirometry gives objective evidence of airflow obstruction. It does not by itself show the cause or the state of gas exchange.",
        ["What does the test measure?"], "Go back to the paragraph on symptoms and spirometry."),
      mc("separate", "Apply", "Two patients are equally breathless. Which evidence best separates airway narrowing from alveolar wall loss?", 3,
        "Airflow measurements compared with imaging of the tissue.",
        [["How long each person has had a cough.", "Duration does not separate the two changes."],
         ["How much mucus each person produces daily.", "Mucus does not measure loss of exchange area."],
         ["Whether breathlessness is worse with activity or at rest.", "Both changes can cause breathlessness on activity."]],
        "Breathlessness can occur with either problem. Compare evidence about airflow with evidence about the tissue and gas exchange.",
        ["Which evidence tells you about the airway, and which about the walls?"], "Go back to the table of evidence."),
      mc("mucus-area", "Evaluate", "A student says the amount of mucus shows how much alveolar wall is lost. Which response is best?", 1,
        "Disagree: mucus does not measure loss of exchange area.",
        [["Agree: more mucus means more wall has been lost.", "Mucus and wall loss are different changes."],
         ["Agree: mucus is made by the alveolar walls.", "The claim confuses two separate changes."],
         ["Disagree: mucus has no effect on breathing.", "Mucus can reduce airflow."]],
        "Mucus narrows airways and reduces airflow. It does not measure how much alveolar surface has been lost.",
        ["Which change does mucus relate to?"], "Go back to the worked comparison.")
    ];

    const recap = [
      mc("resistance", "Predict", "The same pressure moves less air after a model airway's lumen narrows. Which explanation fits?", 0,
        "Narrowing increases resistance to air movement.",
        [["The smaller lumen increases the area for diffusion.", "Diffusion area is a feature of the alveoli, not the lumen."],
         ["The alveoli must have lost their walls.", "Narrowing of an airway does not show that alveoli were lost."],
         ["The air pressure must have fallen.", "The question states the same pressure was used."]],
        "A narrower opening gives greater resistance, so the same driving pressure moves less air.",
        ["What changes when a tube gets narrower?"], "Go back to the worked example."),
      mc("recoil", "Link", "Which change adds to difficulty breathing out in emphysema?", 2,
        "Loss of elastic recoil in the lung tissue.",
        [["An increase in the area for gas exchange.", "Emphysema reduces the area."],
         ["A thicker layer of cilia clearing mucus.", "Reduced clearance is described, not extra cilia."],
         ["Faster diffusion of oxygen into blood.", "Diffusion area is reduced, not improved."]],
        "Loss of elastic recoil adds to the difficulty breathing out, alongside narrowed airways.",
        ["What helps the lungs spring back after breathing in?"], "Go back to the first paragraph."),
      mc("clearance", "Link", "Why can reduced airway clearance make chest infections more likely?", 1,
        "Mucus stays in the airways, giving microorganisms a place to grow.",
        [["Cilia release more mucus, which dries the lining of the airway.", "Reduced clearance means mucus is moved less."],
         ["Alveolar walls are rebuilt too quickly.", "Wall loss is not rebuilt."],
         ["Air is forced out more quickly than usual.", "Airflow out is slower, not faster."]],
        "When mucus is not cleared, it remains in the airways, which can contribute to chest infections that worsen symptoms.",
        ["What happens to mucus that is not moved along?"], "Go back to the paragraph on daily life.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "copd", heading: "Two changes in COPD", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0), prior: true },
      { type: "ask", id: "loss", q: loss },
      { type: "input", key: "evidence", heading: "Evidence about each change", paragraphs: [lesson.explain[1]], table: true, figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "evidence", heading: "Match the evidence to the change", reteachInput: "evidence", qs: set1 },
      { type: "input", key: "worked", heading: "Tracing each change to its effect", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ hiatus hernia
  (function () {
    const k = kit.begin("f171/1.2.1.hiatus");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = {
      prompt: "A fictional person has a raised oesophagus–stomach junction on imaging but reports no heartburn. Another reports burning every night, with a normal image. Explain what each record can and cannot show about a hiatus hernia and about reflux.",
      points: ["The raised junction is objective evidence of the anatomical change, which can occur without symptoms.",
        "Nightly burning is a reported symptom of reflux, and reflux can occur without a hernia.",
        "Neither record alone shows both a hernia and reflux."],
      explanation: "The first person has objective evidence of displacement without the symptom. The second has a symptom of reflux with no displaced junction on imaging. Either the hernia or reflux can be present without the other, so neither record establishes both.",
      hints: ["Take each person separately: what was seen, and what was reported?"],
      reteach: "Sort each finding into something observed (the image) or something reported (the burning). Then say what each does and does not show."
    };

    const pre = mc("pre", "", "What separates the chest from the abdomen?", 2,
      "The diaphragm.",
      [["The ribcage.", "The ribs protect the chest but do not separate it from the abdomen."],
       ["The sternum.", "The sternum is the breastbone at the front of the chest."],
       ["The trachea.", "The trachea is the airway leading to the lungs."]],
      "The diaphragm is a sheet of muscle between the chest and the abdomen. The oesophagus normally passes through an opening in it.",
      ["Which sheet of muscle is involved in breathing?"], "Read the opening question and its answer.");

    const barrier = mc("barrier", "Recall", "Which pair normally works together to reduce backflow from the stomach?", 1,
      "The lower oesophageal sphincter and the diaphragm.",
      [["The pyloric sphincter and the small intestine.", "The pyloric sphincter lies at the exit of the stomach."],
       ["The epiglottis and the larynx.", "These protect the airway during swallowing."],
       ["The gall bladder and the liver.", "These are involved in bile, not in reflux."]],
      "The lower oesophageal sphincter and the surrounding diaphragm work together to reduce backflow into the oesophagus.",
      ["Which structures surround the junction?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("silent", "Interpret", "Imaging shows the junction above the diaphragm, but the person reports no heartburn. What follows?", 0,
        "The anatomical change can be present without symptoms.",
        [["The image must belong to a different person.", "Some people have no symptoms."],
         ["Reflux must be happening without being noticed.", "The record does not show reflux."],
         ["The barrier cannot have been affected at all.", "Displacement can weaken the barrier."]],
        "The displaced junction is objective evidence of the anatomical change. Some people have no symptoms.",
        ["Does a structural change always cause symptoms?"], "Go back to the paragraph on symptoms."),
      mc("function", "Link", "A junction above the diaphragm most directly affects which function?", 3,
        "The barrier to stomach contents moving back up.",
        [["Bile entering the small intestine.", "That happens beyond the stomach."],
         ["Acid being made in the stomach lining.", "The displacement does not make acid."],
         ["Nutrients being absorbed in the stomach.", "The stomach is not the main site of absorption."]],
        "The displaced junction can separate the two parts of the barrier, so stomach contents can reflux into the oesophagus more easily.",
        ["What stops backflow?"], "Go back to the paragraph on the barrier."),
      mc("classify", "Apply", "A person wakes with a burning feeling. Imaging shows a raised junction. Which classification is correct?", 2,
        "The burning is a symptom; the imaged junction is objective evidence.",
        [["Both are symptoms, since the person reported both.", "The image is evidence from imaging, not something the person reports."],
         ["The burning is objective evidence and the image a symptom.", "The two are the wrong way round."],
         ["Neither tells us anything about the barrier.", "The raised junction is objective evidence of anatomical change."]],
        "An experienced burning feeling is a symptom. The raised junction seen on imaging is objective evidence of the anatomical change.",
        ["Which finding was experienced and which was seen?"], "Go back to the worked example.")
    ];

    const recap = [
      mc("restore", "Predict", "Reflux episodes fall after the junction is restored, though stomach acidity stays similar. Which explanation fits?", 1,
        "Better position improves the barrier, so less acid enters the oesophagus.",
        [["The diaphragm now neutralises the acid.", "The diaphragm is muscle and does not neutralise acid."],
         ["The stomach must now be making a lot less acid than it was before.", "The stem says acidity stays similar."],
         ["The oesophagus lining must produce acid.", "The acid comes from the stomach."]],
        "Restoring the position can improve the barrier and reduce entry of acidic contents into the oesophagus.",
        ["What changed, and what stayed the same?"], "Go back to the worked example."),
      mc("no-hernia", "Evaluate", "A person has reflux symptoms but imaging shows the junction below the diaphragm. What does this show?", 3,
        "Reflux can occur without a hiatus hernia.",
        [["The person must be misreporting their symptoms.", "Symptoms are experienced and reported."],
         ["A hiatus hernia is certainly present.", "The image shows the junction in its usual position."],
         ["The barrier must be working perfectly.", "Reflux suggests the barrier is not preventing backflow."]],
        "Either the hernia or reflux can be present without the other.",
        ["Are the two always found together?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "hernia", heading: "What a sliding hiatus hernia is", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "barrier", q: barrier },
      { type: "input", key: "reflux", heading: "How the barrier weakens", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "reflux", heading: "Link the change to its effect", reteachInput: "reflux", qs: set1 },
      { type: "input", key: "worked", heading: "Trace the change from stomach position to heartburn", visual: true, paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "ct", visual: true, heading: "Find a large hiatus hernia on CT", paragraphs: ["This is a different person, with a much larger hernia. The same chest is shown three ways: a slice across, a view from the front and a view from the side. In each one, find the diaphragm first, then the stomach above it."], figures: () => lesson.ctDiagrams || [] },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ Hodgkin lymphoma
  (function () {
    const k = kit.begin("f171/1.2.1.hodgkin");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = {
      prompt: "A fictional person with confirmed Hodgkin lymphoma has a painless lump in the armpit and a swollen arm. Imaging shows enlarged nodes impeding lymph drainage from the arm. Explain the swelling and say what the imaging does not show.",
      points: ["The enlarged nodes restrict lymph drainage from the arm.",
        "Tissue fluid then accumulates, so the arm swells.",
        "The imaging shows the blockage. It does not show what is causing the enlargement."],
      explanation: "Enlarged nodes restrict drainage, so tissue fluid collects in the arm. The imaging shows the blocked drainage but not the cause of the enlargement, which tissue examined after a biopsy can establish.",
      hints: ["Follow the lymph from the arm, then ask what the image can and cannot show."],
      reteach: "Say where the lymph from the arm normally goes. Then say what happens when the nodes enlarge, and what evidence would show the cause."
    };

    const pre = mc("pre", "", "What do lymph nodes normally do?", 0,
      "Filter lymph so immune cells meet material from tissues.",
      [["Pump lymph around the body.", "Lymph is moved by body movement and valves, not pumped by nodes."],
       ["Make red blood cells for the blood.", "Red cells are made in bone marrow."],
       ["Store the bile made by the liver until it is needed.", "Bile is stored in the gall bladder."]],
      "Lymph nodes filter lymph and provide places where immune cells encounter material carried from tissues.",
      ["Think about what flows through a node."], "Read the opening question and its answer.");

    const origin = mc("origin", "Recall", "In classical Hodgkin lymphoma, which cells give rise to the cancer cells?", 2,
      "B lymphocytes.",
      [["Red blood cells.", "Red cells carry oxygen and are not the origin."],
       ["Phagocytes in the gut wall.", "The cancer cells come from B lymphocytes."],
       ["T lymphocytes in the thymus.", "In classical Hodgkin lymphoma the origin is B lymphocytes."]],
      "In classical Hodgkin lymphoma the cancer cells come from B lymphocytes. Tumour tissue and inflammatory cells accumulate in affected nodes.",
      ["Which lymphocytes make antibodies?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("airway", "Link", "Enlarged nodes press on an airway. Which reasoning connects the changes?", 1,
        "Expanded lymphatic tissue narrows the space for the airway.",
        [["A cough proves that the cancer began inside the lung tissue.", "Nodes can press on an airway without a lung tumour."],
         ["Painless swelling rules out cancer.", "Hodgkin lymphoma nodes are often painless."],
         ["The airway has made the nodes enlarge.", "The nodes enlarge because of the lymphoma, not the airway."]],
        "Nodes in the chest can press on nearby structures. Expansion of lymphatic tissue narrows the space available to the airway.",
        ["What happens to the space beside an enlarging node?"], "Go back to the paragraph on where nodes are."),
      mc("sweats", "Evaluate", "A person reports drenching night sweats. A student says this identifies lymphoma. Which response is best?", 3,
        "Disagree: night sweats occur in several conditions.",
        [["Agree: night sweats occur only in lymphoma.", "They can occur in several conditions."],
         ["Agree: a symptom is stronger evidence than a sign.", "Neither alone identifies a cause."],
         ["Disagree: night sweats can never prompt assessment.", "They can prompt assessment."]],
        "Reported night sweats can occur in several conditions, so they can prompt assessment but do not identify the cause.",
        ["Is the symptom specific to one disease?"], "Go back to the table."),
      mc("classify", "Apply", "A nurse measures a temperature of 38.5 °C and the person reports tiredness. Which classification is correct?", 0,
        "The temperature is a sign and the tiredness is a symptom.",
        [["Both are signs, since both help assessment.", "Tiredness is experienced and reported, so it is a symptom."],
         ["Both are symptoms, since the person is ill.", "A measured temperature is a sign."],
         ["The temperature is a symptom and the tiredness a sign.", "The two are the wrong way round."]],
        "A measured temperature is a sign. Reported tiredness is a symptom.",
        ["Which finding was measured?"], "Go back to the paragraph on fever and tiredness.")
    ];

    const recap = [
      mc("biopsy", "Apply", "Swollen nodes can have other causes, including infection. Which evidence can establish a diagnosis of lymphoma?", 1,
        "Tissue examined after a biopsy.",
        [["A painless swollen node on its own.", "Swollen nodes have other possible causes."],
         ["A reported cough with enlarged chest nodes.", "That shows pressure effects, not the cause."],
         ["Drenching night sweats on several nights.", "Night sweats occur in other conditions."]],
        "Tissue examined after a biopsy can establish a diagnosis. Swelling, cough and sweats do not identify the cause alone.",
        ["Which evidence looks at the cells themselves?"], "Go back to the worked example."),
      mc("lung-origin", "Evaluate", "Enlarged chest nodes press on an airway and cause cough. A student says the cancer began in the lung tissue. Which response is best?", 2,
        "Disagree: pressure from nodes can cause cough without a lung tumour.",
        [["Agree: a cough proves that the lung tissue itself is involved.", "A cough does not identify the site of origin."],
         ["Agree: nodes cannot affect the airway.", "Nodes in the chest can press on nearby structures."],
         ["Disagree: nodes never cause any cough.", "Pressure on an airway can contribute to cough."]],
        "The pressure can contribute to cough even without a primary tumour in the lung. The site of the enlarged nodes explains local effects.",
        ["Where are the enlarged nodes, and what is next to them?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "cells", heading: "What Hodgkin lymphoma is", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "origin", q: origin },
      { type: "input", key: "local", heading: "Effects depend on where the nodes are", paragraphs: [lesson.explain[1]], table: true, figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "local", heading: "Reason from the findings", reteachInput: "local", qs: set1 },
      { type: "input", key: "worked", heading: "From a swollen node to a local effect", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Daily life and diagnosis", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ polycystic kidney disease
  (function () {
    const k = kit.begin("f171/1.2.1.pkd");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Sort each finding into a sign or a symptom, then into what it measures. Say which measure tells you about filtration before deciding what the two visits show.";

    const pre = mc("pre", "", "What does a kidney do besides making urine?", 3,
      "Removes wastes and regulates water and ions in blood.",
      [["Makes the bile that digests fats.", "Bile is made by the liver."],
       ["Pumps blood around the whole body.", "Pumping blood is the job of the heart."],
       ["Exchanges oxygen and carbon dioxide with the air in the alveoli.", "Gas exchange happens in the lungs."]],
      "The kidneys remove wastes and help regulate the amount of water and dissolved ions in the blood.",
      ["Think about what the kidneys do to the blood."], "Read the opening question and its answer.");

    const cysts = mc("capacity", "Recall", "How can cysts in polycystic kidney disease change kidney function?", 0,
      "They disrupt functioning tissue, reducing waste removal.",
      [["They increase the surface area for filtering blood.", "Cysts disrupt functioning tissue, so they reduce capacity."],
       ["They make the kidneys filter blood faster.", "Capacity to remove wastes is reduced, not increased."],
       ["They block urine only at the bladder outlet.", "The cysts are within the kidneys."]],
      "Fluid-filled cysts can enlarge the kidneys and disrupt functioning tissue, reducing the capacity to remove wastes and regulate water and ions.",
      ["What happens to working tissue as cysts grow?"], "Read the first paragraph and the diagram.");

    const set1 = [
      mc("urea", "Interpret", "Scans show cysts at two visits. Blood tests show that urea in the blood has risen between them. Which conclusion fits?", 1,
        "The kidneys are now filtering less well.",
        [["Kidney function must be unchanged, as cysts were seen both times.", "The rise in urea shows a change in function."],
         ["The kidneys are now filtering more blood.", "Filtering more blood would not make urea build up."],
         ["The cysts are making the extra urea.", "Cysts do not make urea. Less of it is being removed."]],
        "When less blood is filtered each day, urea builds up in the blood.",
        ["What does a rise in urea show?"], "Go back to the table and the paragraph on function."),
      mc("tissue", "Predict", "An image shows large cysts and less functioning kidney tissue. Which effect is plausible?", 2,
        "The kidneys may remove wastes from blood less effectively.",
        [["The remaining tissue must compensate fully.", "Damaged tissue may not be made up for by the rest."],
         ["Normal urine colour is enough to confirm normal filtration.", "Colour does not measure filtration."],
         ["The kidneys must now make more urine.", "Less working tissue does not improve kidney function."]],
        "Less functioning tissue can leave less capacity to regulate the blood and remove waste.",
        ["What happens when there is less working tissue?"], "Go back to the first paragraph."),
      mc("colour", "Evaluate", "A person's urine looks normal in colour. A student says this shows filtration is normal. Which response is best?", 3,
        "Disagree: filtration needs blood-test evidence, not colour.",
        [["Agree: colour measures how well the kidney filters.", "Colour does not measure filtration."],
         ["Agree: the kidneys cannot be affected if urine passes.", "A normal colour does not show how well the kidneys filter."],
         ["Disagree: urine colour can never change in any condition.", "Urine can contain blood, which is a sign."]],
        "Urine colour is not a measure of filtration. A blood test is needed.",
        ["What evidence shows filtering?"], "Go back to the paragraph on function.")
    ];

    const recap = [
      mc("sign", "Apply", "A person has blood in the urine and pain in the side. Which classification is correct?", 1,
        "Blood in the urine is a sign and the pain is a symptom.",
        [["Both are signs, since both come from the kidneys.", "Pain is experienced and reported, so it is a symptom."],
         ["Both are symptoms, since both are unpleasant.", "Blood in urine is observed, so it is a sign."],
         ["The pain is a sign and the blood a symptom.", "The two are the wrong way round."]],
        "Blood in the urine can be observed, so it is a sign. Pain is experienced and reported, so it is a symptom.",
        ["Which finding was observed?"], "Go back to the paragraph on signs."),
      mc("same", "Evaluate", "Filtration results are similar at two visits. A student says the disease has not progressed. Which response is best?", 0,
        "Disagree: two similar results do not establish no change.",
        [["Agree: similar results prove no change at all.", "They do not show that nothing changed between or after visits."],
         ["Agree: filtration cannot change in this disease.", "Function can decline over time."],
         ["Disagree: filtration is not measured by blood tests.", "Repeat blood tests indicate filtration."]],
        "Similar results at two visits do not establish that no decline has occurred or that none will. They show what was measured at those times.",
        ["What can two measurements show?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "cysts", heading: "How cysts change the kidney", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "capacity", q: cysts },
      { type: "input", key: "evidence", heading: "Evidence about structure and function", paragraphs: [lesson.explain[1]], table: true, figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "evidence", heading: "Interpret the evidence", reteachInput: "evidence", qs: set1 },
      { type: "input", key: "worked", heading: "From cysts to a blood test result", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "input", key: "daily", heading: "Effects on daily life", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
