/* F170 section 2 lessons as one page that alternates teaching and questions: 2.1.2 circulation and
   oxygen delivery, 2.1.3 gas exchange, 2.1.3 cirrhosis, 2.2.2 oxygen demand and 2.2.3 ventilation.
   Only the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;

  // ---------------------------------------------------------------- 2.1.2
  (function () {
    const k = kit.begin("f170/2.1.2");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Oxygen delivery needs oxygen to load in the lungs and enough blood to carry it. Check each link in turn.";

    const pre = choice("pre", "", "What makes blood flow through an open valve?", 2,
      [["Gravity pulls the blood through the valve.", "Gravity does not decide the direction of flow through a heart valve."],
       ["The valve flaps pull the blood along as they open.", "The flaps open because of the blood pressure. They do not pump."],
       ["Pressure is higher upstream of the valve than downstream.", ""],
       ["Pressure is higher downstream of the valve than upstream.", "Blood moves from higher to lower pressure, so downstream pressure cannot push it forward."]],
      "Blood moves from higher to lower pressure. A valve opens when the pressure upstream is higher than the pressure downstream.",
      ["Which side of the valve must have the higher pressure?"],
      lesson.activate[1]);

    const open = choice("valve-open", "Recall", "Which pressure relationship opens the pulmonary valve?", 1,
      [["Pulmonary artery pressure is higher than right ventricular pressure.", "That would close the valve and stop blood leaving the ventricle."],
       ["Right ventricular pressure is higher than pulmonary artery pressure.", ""],
       ["Right atrial pressure is higher than right ventricular pressure.", "That relationship opens the valve between the atrium and ventricle, not the pulmonary valve."],
       ["Left ventricular pressure is higher than right ventricular pressure.", "That compares the two ventricles. The pulmonary valve depends on the ventricle and the artery beside it."]],
      "The pulmonary valve lies between the right ventricle and the pulmonary artery. It opens when pressure in the ventricle exceeds pressure in the artery.",
      ["Name the two chambers or vessels either side of the valve."],
      "Read the paragraph on pressure and valves, and look at the labelled pulmonary valve.");

    const set1 = [
      choice("valves-closed", "Apply", "Pressure in the left ventricle rises above the left atrium but stays below the aorta. Which valves are closed?", 1,
        [["Only the aortic valve.", "The aortic valve is closed because ventricular pressure is below aortic pressure. The mitral valve is also closed."],
         ["Both the mitral and aortic valves.", ""],
         ["Only the mitral valve.", "The mitral valve is closed, but so is the aortic valve, as ventricular pressure has not yet exceeded aortic pressure."],
         ["Neither valve, because the ventricle is filling.", "Filling happens when atrial pressure exceeds ventricular pressure. Here the ventricular pressure is higher."]],
        "Ventricular pressure above atrial pressure closes the mitral valve. Ventricular pressure below aortic pressure keeps the aortic valve closed, so blood cannot leave yet.",
        ["Compare the ventricle with the chamber behind it, then with the artery ahead."],
        "Go back to the paragraph on pressure and valves."),
      choice("septum-flow", "Predict", "An opening in the ventricular septum lets blood cross between the ventricles. When left ventricular pressure is higher, what is the effect on blood flow to the lungs?", 0,
        [["More blood reaches the lungs, because blood crosses from left to right.", ""],
         ["Less blood reaches the lungs, because blood is lost to the body.", "Blood crosses from left to right here, which adds to the blood leaving the right ventricle."],
         ["Flow to the lungs is unchanged, because the valves stay closed.", "The opening bypasses the valves. Blood can cross whenever the pressures differ."],
         ["Blood crosses from right to left, so it skips the lungs.", "That would need right ventricular pressure above left, the opposite of this case."]],
        "Blood crosses towards the lower pressure. With the left ventricle at the higher pressure it flows left to right and adds to the volume going to the lungs.",
        ["Which ventricle has the higher pressure, and which way does blood move?"],
        "Read the paragraph on the septum: flow follows the pressure difference."),
      choice("septum-why", "Link", "Which reason best explains why blood crosses from the left ventricle to the right and not the other way?", 3,
        [["The left ventricle holds oxygenated blood, which moves towards deoxygenated blood.", "Blood does not move because of its oxygen content. Pressure difference decides the direction."],
         ["The right ventricle has a stronger wall.", "The left ventricle has the thicker wall, because it pumps against the higher pressure of the body circulation."],
         ["The septum valve only opens towards the lungs.", "The septum has no valve. An opening lets blood cross either way according to pressure."],
         ["The left ventricle generates a higher pressure than the right.", ""]],
        "The left ventricle pumps to the whole body, so it develops a higher pressure than the right ventricle. Blood crosses an opening from the higher to the lower pressure.",
        ["Think about which circulation each ventricle supplies."],
        "Go back to the paragraph on the right and left sides of the heart.")
    ];

    const route = choice("route", "Recall", "After leaving the lungs, oxygenated blood passes through which structures, in order?", 0,
      [["Pulmonary vein, left atrium, left ventricle, aorta.", ""],
       ["Pulmonary artery, left atrium, left ventricle, aorta.", "The pulmonary artery carries blood to the lungs. Blood returns by the pulmonary vein."],
       ["Pulmonary vein, right atrium, right ventricle, aorta.", "Oxygenated blood from the lungs enters the left side of the heart."],
       ["Vena cava, left atrium, left ventricle, aorta.", "The vena cava returns blood from the body to the right atrium. It does not carry blood from the lungs."]],
      "Oxygenated blood returns from the lungs in the pulmonary veins to the left atrium. The left ventricle pumps it into the aorta and on to the body.",
      ["Which side of the heart receives blood from the lungs?"],
      "Read the paragraph following blood from the lungs to the tissues, and the circulation diagram.");

    const set2 = [
      choice("vein-block", "Predict", "A narrowed pulmonary vein reduces the flow of blood returning from the lungs. Gas exchange in the alveoli is normal. What is the most direct result?", 2,
        [["Oxygen cannot diffuse across the alveolar wall.", "Exchange is stated to be normal, so diffusion across the alveolar wall is unchanged."],
         ["The blood in the vein has a lower oxygen content.", "The oxygen content is set during gas exchange, which is normal. The volume returning is what falls."],
         ["Less oxygenated blood reaches the left side of the heart each minute.", ""],
         ["More oxygenated blood reaches the left atrium than before.", "A narrowing restricts flow, so less blood returns."]],
        "Gas exchange loads the blood normally, but a narrowed vein returns less of it. Less oxygenated blood reaches the left heart each minute, which limits what can be sent to the body.",
        ["Is the problem in loading oxygen or in carrying the blood back?"],
        "Go back to the paragraph tracing blood from the lungs to the body."),
      choice("order-of-steps", "Link", "In which order do these steps deliver oxygen to a muscle?", 1,
        [["Blood flow to the muscle, diffusion into the blood, air moving into the alveoli.", "Air must reach the alveoli first, then oxygen enters the blood, and only then can blood carry it to the muscle."],
         ["Air moving into the alveoli, diffusion into the blood, blood flow to the muscle.", ""],
         ["Diffusion into the blood, air moving into the alveoli, blood flow to the muscle.", "Oxygen cannot diffuse into the blood until air has renewed the alveolar air."],
         ["Air moving into the alveoli, blood flow to the muscle, diffusion into the blood.", "Blood cannot carry oxygen it has not yet taken up, so diffusion into the blood must come before flow to the muscle."]],
        "Ventilation brings air to the alveoli, oxygen diffuses into the blood and binds to haemoglobin, and circulation carries it to the muscle.",
        ["Which step must happen before blood can carry oxygen?"],
        "Read the paragraph on ventilation, diffusion and circulation.")
    ];

    const recap = [
      choice("delivery-calc", "Interpret", "Two people have the same blood flow of 5 L per minute. Person A's blood carries 200 mL of oxygen per litre. Person B's carries 140 mL per litre. How much oxygen does B deliver each minute?", 3,
        [["140 mL per minute.", "That is the content of one litre. Multiply by the 5 litres delivered each minute."],
         ["200 mL per minute.", "That is the content of one litre of A's blood and does not use B's value or the flow."],
         ["1000 mL per minute.", "That is A's delivery: 5 L × 200 mL per litre. B's blood carries less oxygen per litre."],
         ["700 mL per minute.", ""]],
        "Oxygen delivered per minute is blood flow multiplied by the oxygen carried per litre: 5 × 140 = 700 mL per minute. A delivers 1000 mL per minute, so B delivers less even though the flow is the same.",
        ["Multiply the flow by the oxygen content of one litre."],
        "Go back to the paragraph on how circulation carries oxygen."),
      choice("loading-claim", "Evaluate", "A student says that because blood picks up oxygen normally in the lungs, muscles must receive enough oxygen. Which response is best?", 0,
        [["Disagree: delivery also depends on how much blood reaches the muscle each minute.", ""],
         ["Agree: oxygen loaded in the lungs is always delivered in full.", "Oxygen can only be delivered as fast as blood arrives. A reduced flow limits delivery."],
         ["Agree: the haemoglobin in the blood makes up for a reduced flow.", "Haemoglobin carries oxygen but cannot compensate for blood that does not arrive."],
         ["Disagree: oxygen cannot diffuse into the blood in the lungs.", "The student states that loading is normal, so diffusion is not the problem."]],
        "Delivery depends on loading and on flow. Normal loading with reduced flow to a muscle can still leave it short of oxygen.",
        ["What two things set oxygen delivery per minute?"],
        "Go back to the worked comparison of two people with equal blood flow.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "pressure", visual: true, explanation: "septum", heading: "Pressure moves blood", paragraphs: [lesson.explain[0],
        "A valve opens when the pressure upstream is higher than the pressure downstream, and closes when it falls below it. So the direction of flow follows the pressure difference."],
        figures: () => fig(lesson.modelDiagrams, 0).concat(fig(lesson.explainDiagrams, 0)) },
      { type: "ask", id: "valve-open", q: open },
      { type: "set", id: "valves", heading: "Apply the pressure rule", reteachInput: "pressure", qs: set1 },
      { type: "input", key: "transfers", heading: "From air to working cells", paragraphs: [lesson.explain[1], lesson.model[1] + " " + lesson.model[2]],
        figures: () => fig(lesson.modelDiagrams, 1) },
      { type: "ask", id: "route", q: route },
      { type: "set", id: "delivery", heading: "Trace the delivery of oxygen", reteachInput: "transfers", qs: set2 },
      { type: "set", id: "recap", heading: "Check the lesson", qs: recap },
      { type: "input", key: "coordination", heading: "What coordinates the heartbeat?", explain: [2, 3], table: true },
      { type: "ask", id: "coordination-delay", q: choice("coordination-delay", "Link", "A normal electrical signal reaches the AV node. Why is a brief delay there useful?", 1,
        [["It makes the ventricles contract before the atria.", "The normal sequence is atrial contraction followed by ventricular contraction."],
         ["It allows atrial contraction to help fill the ventricles before they contract.", ""],
         ["It opens the atrioventricular valves electrically.", "Valves respond to pressure differences; the node conducts an electrical signal."],
         ["It prevents the ventricles from receiving an electrical signal at all.", "A delay is not a permanent block. The signal normally continues to the ventricles."]],
        "The brief delay helps atrial contraction precede ventricular contraction, supporting ventricular filling. Electrical conduction coordinates the muscle; valves control blood flow in response to pressure differences.",
        ["What must happen before the ventricles contract?"], "Return to the AV-node step in the electrical sequence.") },
      { type: "input", key: "rate-control", heading: "How is the rate adjusted?", explain: [4], paragraphs: lesson.afterComparison.lines },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 2.1.3 gas exchange
  (function () {
    const k = kit.begin("f170/2.1.3");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what the lost surface does to the amount of oxygen entering blood each minute, then link that to what working muscles need.";

    const pre = choice("pre", "", "What determines the direction of net oxygen movement by diffusion?", 1,
      [["The direction in which the person is breathing.", "Breathing renews the air, but diffusion itself follows the gradient."],
       ["Oxygen moves from higher to lower concentration, or partial pressure.", ""],
       ["Oxygen moves towards the cells that need it most.", "Diffusion is passive. It does not respond to need, only to the gradient."],
       ["Oxygen moves from lower to higher concentration.", "That would be movement against the gradient, which needs energy."]],
      "Net movement of oxygen by diffusion is down its gradient, from higher to lower concentration. In gas exchange the comparison is between oxygen partial pressures.",
      ["Which way does a passive process move a substance?"], lesson.activate[1]);

    const factors = choice("factors", "Recall", "Which set of features gives the fastest diffusion across an exchange surface?", 2,
      [["Small surface area, thin barrier, steep gradient.", "A small surface area slows exchange. The other two features are helpful."],
       ["Large surface area, thick barrier, steep gradient.", "A thick barrier lengthens the diffusion distance and slows exchange."],
       ["Large surface area, thin barrier, steep gradient.", ""],
       ["Large surface area, thin barrier, shallow gradient.", "A shallow gradient gives a smaller driving force, so exchange is slower."]],
      "Diffusion is faster with a larger surface area, a shorter distance across the barrier and a steeper gradient.",
      ["Which of the three would you want large, and which small?"],
      "Read the opening paragraph and look at how oxygen moves from air to blood.");

    const set1 = [
      choice("fluid", "Apply", "Fluid collects between alveolar air and blood. Which change directly makes diffusion slower?", 0,
        [["The distance oxygen must diffuse increases.", ""],
         ["Haemoglobin can no longer bind any oxygen.", "Haemoglobin is in red cells in the blood, and the fluid does not stop it binding oxygen."],
         ["Cellular respiration in the lungs must stop.", "Respiration in lung cells is not what limits gas exchange, and fluid does not stop it."],
         ["The surface area of the alveolar wall falls.", "The wall is still present, so the area is similar. What changes is the thickness oxygen must cross."]],
        "Fluid adds to the layers oxygen must cross, so the diffusion distance rises and the rate of diffusion falls.",
        ["Which of surface area, distance and gradient does fluid change?"],
        "Go back to the paragraph on the alveolar barrier."),
      choice("breathing", "Predict", "Breathing becomes very shallow and slow, so alveolar air is renewed less often. What happens to the gradient for oxygen between alveolar air and blood?", 3,
        [["It steepens, because the air stays in contact with the blood for longer.", "Without renewal the oxygen in alveolar air is used up, so the gradient falls."],
         ["It is unchanged, because the blood controls the gradient.", "The gradient depends on both sides, and alveolar air is one of them."],
         ["It reverses, because oxygen moves from blood to air.", "The gradient becomes smaller, but blood does not gain more oxygen than the air has."],
         ["It becomes less steep, because alveolar oxygen falls.", ""]],
        "Ventilation renews the alveolar air and keeps its oxygen partial pressure high. If renewal slows, alveolar oxygen falls, so the gradient to the blood is less steep.",
        ["What does ventilation do to the oxygen in alveolar air?"],
        "Read the model step about fresh air and the alveolar gradient."),
      choice("emphysema-area", "Predict", "Walls between alveoli break down so that there are fewer, larger air spaces. Which exchange factor changes most directly?", 1,
        [["The gradient, because the walls no longer separate the air.", "Walls do not set the gradient. Ventilation and blood flow do."],
         ["The surface area, because less wall is available for exchange.", ""],
         ["The haemoglobin, because the blood is exposed to air.", "Haemoglobin is inside red blood cells and is not changed by wall loss."],
         ["The distance, because the remaining walls become thicker.", "Breakdown removes wall. It does not by itself thicken the walls that remain."]],
        "Fewer, larger air spaces have less total wall, so less surface is available for diffusion.",
        ["What is lost when walls break down?"],
        "Go back to the paragraph on surface area and thin walls.")
    ];

    const set2 = [
      choice("gradient-data", "Interpret", "Oxygen partial pressure in blood entering the lungs is 5 kPa. Alveolar air is 13 kPa. After the person breathes oxygen-enriched air, alveolar air is 30 kPa. What happens to the gradient?", 2,
        [["It falls from 8 kPa to 5 kPa.", "The gradient is the difference between alveolar air and blood, which rises as alveolar oxygen rises."],
         ["It is unchanged at 8 kPa.", "Alveolar oxygen rose, so the difference increased."],
         ["It rises from 8 kPa to 25 kPa.", ""],
         ["It rises from 13 kPa to 30 kPa.", "Those are the alveolar values. The gradient is the difference from the blood value."]],
        "The gradient is alveolar oxygen minus blood oxygen. It rises from 13 − 5 = 8 kPa to 30 − 5 = 25 kPa, so oxygen diffuses faster.",
        ["Subtract the blood value from the alveolar value."],
        "Read the model step about the gradient and look at the partial pressures."),
      choice("emph-fib", "Link", "In emphysema, walls between alveoli break down. In pulmonary fibrosis, scarring thickens the barrier. Which comparison explains how oxygen uptake can fall?", 2,
        [["Emphysema increases the distance. Fibrosis removes exchange surface.", "The two have been swapped: emphysema removes surface and fibrosis increases distance."],
         ["Each change makes oxygen diffuse faster.", "Less surface and a longer distance each slow diffusion."],
         ["Emphysema leaves less surface. Fibrosis increases the distance.", ""],
         ["Emphysema steepens the gradient. Fibrosis flattens it.", "Neither change is described as altering the gradient. They change surface and distance."]],
        "Emphysema leaves less exchange surface. Fibrosis thickens the barrier, which increases the distance oxygen must diffuse. Either slows oxygen uptake.",
        ["Match each disease to the exchange factor it changes."],
        "Go back to the paragraph on the exchange surface."),
      choice("fib-breathing", "Evaluate", "A person with pulmonary fibrosis breathes faster, but the oxygen in their arterial blood stays low. Which explanation fits best?", 0,
        [["Faster breathing renews alveolar air but cannot shorten the thickened barrier.", ""],
         ["Faster breathing lowers alveolar oxygen, so the gradient is smaller.", "Faster breathing renews the air, so alveolar oxygen is kept high rather than lowered."],
         ["The scarred lung cannot take in any air.", "Air still reaches the alveoli. The thickened barrier is what limits oxygen entering blood."],
         ["Haemoglobin cannot bind oxygen when the lung is scarred.", "Scarring thickens the wall. It does not change haemoglobin in red cells."]],
        "Ventilation keeps the gradient steep, but with a thickened barrier oxygen still has further to diffuse, so uptake stays limited.",
        ["Which factor is changed by scarring, and does breathing faster change it?"],
        "Go back to the paragraph on distance and the thickened barrier.")
    ];

    const recap = [
      choice("two-processes", "Evaluate", "A student writes that gas exchange and cellular respiration are the same process. Which correction is best?", 1,
        [["Gas exchange makes ATP in the alveoli, so the two overlap.", "ATP is made in cells by respiration. Gas exchange only moves gases."],
         ["Gas exchange moves oxygen into blood, while respiration uses it in cells.", ""],
         ["Respiration moves oxygen into blood, while gas exchange uses it.", "The two are swapped: gas exchange moves oxygen, respiration uses it."],
         ["Both occur in the alveoli, one in the air and one in the blood.", "Cellular respiration happens in the cells of the body, not in the alveolar air."]],
        "Gas exchange is the movement of oxygen and carbon dioxide across the exchange surface. Cellular respiration uses oxygen inside cells to release energy.",
        ["Which process moves gases, and which one uses them?"],
        "Read the opening paragraph on the four linked processes."),
      choice("chain", "Link", "Which chain best links lost alveolar walls to tired muscles during exercise?", 3,
        [["Less surface, so oxygen diffuses faster, so muscles get extra oxygen.", "Less surface slows diffusion, so more oxygen does not arrive."],
         ["Less surface, so more carbon dioxide is made, so muscles tire.", "Carbon dioxide production is not what is limited. The chain is about oxygen entering blood."],
         ["Less surface, so the heart beats more slowly, so muscles tire.", "Nothing in the chain slows the heart. Exchange limits oxygen entering blood."],
         ["Less surface, so less oxygen enters blood, so less is delivered for aerobic respiration.", ""]],
        "With less surface, less oxygen can enter the blood per minute. Working muscles then receive less for aerobic respiration, so they tire sooner.",
        ["Follow the oxygen from the alveolus to the muscle."],
        "Go back to the paragraph on how oxygen is delivered to respiring tissues.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "processes", heading: "Four linked processes", paragraphs: [lesson.explain[0],
        "Diffusion across the exchange surface is faster when the surface area is larger, the barrier is thinner and the gradient is steeper."],
        figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "factors", q: factors },
      { type: "input", key: "surface", heading: "The gradient and the barrier", paragraphs: [lesson.model[0], lesson.model[1]],
        figures: () => fig(lesson.modelDiagrams, 0).concat(fig(lesson.modelDiagrams, 1)) },
      { type: "set", id: "exchange", heading: "Predict what changes", reteachInput: "surface", qs: set1 },
      { type: "input", key: "tissues", heading: "Delivery to respiring cells", paragraphs: [lesson.model[2]] },
      { type: "set", id: "disease", heading: "Use the exchange factors", reteachInput: "surface", qs: set2 },
      { type: "set", id: "recap", heading: "Check the lesson", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 2.1.3 cirrhosis
  (function () {
    const k = kit.begin("f170/2.1.3.cirrhosis");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Start with what albumin does in blood plasma. Then say what happens to the movement of water when there is less of it.";

    const pre = choice("pre", "", "What are the main cells of the liver called?", 2,
      [["Neurones.", "Neurones are nerve cells."],
       ["Erythrocytes.", "Erythrocytes are red blood cells, which the liver does not consist of."],
       ["Hepatocytes.", ""],
       ["Osteoblasts.", "Osteoblasts make bone."]],
      "Liver cells are hepatocytes. They process substances in the blood and make plasma proteins.",
      ["The prefix hepato- refers to the liver."], "Hepatocytes are liver cells. Read the opening paragraph.");

    const what = choice("what", "Recall", "Which statement describes cirrhosis?", 0,
      [["Long-term scarring that changes the structure and function of the liver.", ""],
       ["A short-term infection that leaves the liver structure unchanged.", "Cirrhosis develops over a long time and the structure is changed by scarring."],
       ["The growth of extra hepatocytes that make the liver work harder.", "Scar tissue replaces working tissue, so function falls."],
       ["A blockage that stops blood entering the liver.", "The problem is scarring within the liver tissue."]],
      "Cirrhosis is long-term scarring. The scar tissue changes the structure of the liver and reduces its function.",
      ["Think about what scar tissue replaces."], "Read the opening paragraph and look at the scarred liver in the diagram.");

    const set1 = [
      choice("jaundice", "Link", "Damaged hepatocytes lead to jaundice, which is yellowing of the skin and eyes. Which steps complete the chain?", 1,
        [["The liver makes less albumin, so fluid accumulates in the abdomen.", "That chain leads to fluid build-up, not to yellowing."],
         ["The liver processes bilirubin less effectively, so bilirubin accumulates.", ""],
         ["The liver processes bilirubin faster, so bilirubin levels fall.", "Damaged cells work less well, so bilirubin would not be processed faster."],
         ["The liver breaks down more red cells, so less bilirubin is excreted.", "Bilirubin comes from breakdown of red cells, but the liver's role is to process it for bile."]],
        "Hepatocytes process bilirubin so that it can be excreted in bile. When they are damaged it accumulates in the blood and tissues, which colours the skin and eyes yellow.",
        ["What does the liver normally do with bilirubin?"],
        "Go back to the paragraph on bilirubin and albumin."),
      choice("plasma-test", "Predict", "A blood test is taken from a person with advanced cirrhosis. Which pair of changes is expected?", 3,
        [["Higher albumin and higher bilirubin.", "Damaged hepatocytes make less albumin, so it falls."],
         ["Lower albumin and lower bilirubin.", "Bilirubin is processed less effectively, so it rises."],
         ["Higher albumin and lower bilirubin.", "Both would move in the opposite direction to damage."],
         ["Lower albumin and higher bilirubin.", ""]],
        "Fewer working hepatocytes means less albumin is made and less bilirubin is processed, so albumin falls and bilirubin rises.",
        ["What does each substance depend on hepatocytes for?"],
        "Go back to the paragraph on what hepatocytes do."),
      choice("separate", "Interpret", "A person with cirrhosis has a high plasma bilirubin and a low plasma albumin. Which statement is justified?", 2,
        [["Bilirubin is high because albumin is low.", "The two are separate products of hepatocyte function. One does not cause the other."],
         ["Both changes show that red cells are breaking down faster.", "Bilirubin comes from red cell breakdown, but a low albumin does not."],
         ["Both changes are consistent with reduced hepatocyte function.", ""],
         ["Only one change can be caused by liver damage.", "Both processing bilirubin and making albumin depend on hepatocytes."]],
        "Processing bilirubin and making albumin both depend on working hepatocytes, so both results are consistent with reduced liver function.",
        ["What do both substances depend on?"],
        "Go back to the paragraph on bilirubin and albumin.")
    ];

    const set2 = [
      choice("bruising", "Apply", "Which chain links hepatocyte damage to easy bruising?", 0,
        [["Fewer clotting proteins are made, so blood clots less readily and bleeding continues for longer.", ""],
         ["More clotting proteins are made, so blood clots too quickly in small vessels.", "Damaged liver tissue makes fewer of these proteins, not more."],
         ["Bilirubin builds up, so red cells break down and leak into the tissue.", "Bilirubin colours the tissues. It does not make vessels leak."],
         ["Albumin falls, so the blood becomes too thick to clot.", "A low albumin does not make the blood thick. Clotting depends on other proteins."]],
        "The liver makes proteins needed for clotting. With fewer working hepatocytes, clotting is slower, so bleeding from small vessels after a bump lasts longer and bruises form.",
        ["What does the liver make that helps blood to clot?"],
        "Read the worked steps linking scarring to bruising."),
      choice("two-causes", "Evaluate", "A student says that jaundice and easy bruising must have different causes because they look so different. Which response is best?", 1,
        [["Agree: one cause cannot produce two different signs.", "A single change in the liver can affect several of its functions, so one cause can produce several signs."],
         ["Disagree: both follow from fewer working hepatocytes affecting different functions.", ""],
         ["Agree: bilirubin and clotting proteins are made in different organs.", "Clotting proteins are made in the liver, and bilirubin is processed there."],
         ["Disagree: jaundice and bruising both follow from low albumin.", "Albumin does not explain either. Bilirubin processing and clotting proteins do."]],
        "Reduced hepatocyte function affects several jobs of the liver. Less bilirubin processing leads to jaundice, and fewer clotting proteins lead to easy bruising.",
        ["How many jobs of the liver depend on hepatocytes?"],
        "Go back to the paragraphs on bilirubin and on clotting proteins.")
    ];

    const recap = [
      choice("chain-order", "Link", "Which order correctly traces a cause to a symptom?", 2,
        [["Easy bruising, fewer clotting proteins, damaged hepatocytes.", "This lists the symptom first. A trace starts with the change in the liver."],
         ["Damaged hepatocytes, easy bruising, fewer clotting proteins.", "The symptom comes last, after the loss of clotting proteins."],
         ["Damaged hepatocytes, fewer clotting proteins, easy bruising.", ""],
         ["Fewer clotting proteins, damaged hepatocytes, easy bruising.", "The damage to hepatocytes is the starting change, so it comes first."]],
        "A trace goes from the damaged structure, through the change in function, to the symptom the person notices.",
        ["Which comes first, the damaged tissue or the symptom?"],
        "Go back to the worked steps from scarring to bruising.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "cirrhosis", heading: "Scarring in the liver", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "what", q: what },
      { type: "input", key: "bilirubin", heading: "What hepatocytes do", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "markers", heading: "Link liver damage to what is measured", reteachInput: "bilirubin", qs: set1 },
      { type: "input", key: "clotting", media: "clotting-proteins", heading: "Clotting proteins and bruising", paragraphs: [lesson.model[0], lesson.model[1], lesson.model[2]], figures: () => fig(lesson.modelDiagrams, 0) },
      { type: "set", id: "bruises", heading: "Trace the effect", reteachInput: "clotting", qs: set2 },
      { type: "set", id: "recap", heading: "Check the lesson", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 2.2.2 oxygen demand
  (function () {
    const k = kit.begin("f170/2.2.2");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Oxygen delivery per minute depends on the blood flow and on how much oxygen each volume of blood carries. Compare the two runners on each.";

    const pre = choice("pre", "", "Why can working muscle need more oxygen?", 1,
      [["Muscles store oxygen and use it up when they contract.", "Muscle holds little oxygen and relies on a continuous supply in the blood."],
       ["More contractions need more ATP, so respiration rises.", ""],
       ["Contraction makes oxygen, which must then be removed.", "Contraction uses oxygen. It does not produce it."],
       ["Oxygen makes muscle fibres shorter when they contract.", "Oxygen is a reactant in respiration. It does not move the fibres."]],
      "More contractions need more ATP. An increase in aerobic respiration raises the demand for oxygen.",
      ["What does a muscle need to make ATP?"], lesson.activate[1]);

    const three = choice("three", "Recall", "Which three transfers must all keep pace for oxygen delivery to meet demand?", 0,
      [["Air into the alveoli, oxygen into the blood, blood to the tissues.", ""],
       ["Air into the blood, blood into the alveoli, oxygen into the muscle.", "Oxygen enters the blood from the alveoli, not the other way round."],
       ["Oxygen into the lungs, haemoglobin into the muscle, blood into the air.", "Haemoglobin stays in red cells and does not move into muscle."],
       ["Carbon dioxide out of the muscle, oxygen into the muscle, air out of the blood.", "That mixes up the gases. The three transfers deliver oxygen to tissues."]],
      "Delivery needs air to reach the alveoli, oxygen to diffuse into blood and blood to carry it to the tissues. Changing one process does not guarantee that the others keep pace.",
      ["Follow oxygen from air to the cell."], "Read the paragraph on the three transfers and the diagram.");

    const set1 = [
      choice("flow-falls", "Apply", "Lung exchange is normal and the oxygen content of arterial blood stays similar, but blood flow to a working muscle falls. Which link limits delivery?", 1,
        [["Oxygen can no longer diffuse into blood in the lungs.", "Lung exchange is stated to be normal, so this link is not the limit."],
         ["Less oxygen-carrying blood reaches the muscle per minute.", ""],
         ["The muscle must now need less ATP.", "A falling supply does not reduce demand. Demand is set by the work being done."],
         ["Air can no longer reach the alveoli.", "Ventilation is not described as changing, and the oxygen content is normal."]],
        "With normal loading, delivery falls because less blood, and so less oxygen, reaches the muscle each minute.",
        ["Which of the three transfers has changed?"], "Go back to the paragraph on the three transfers."),
      choice("alveolar-falls", "Predict", "A person's blood flow is unchanged but alveolar oxygen falls. Which step helps explain less oxygen reaching the tissues?", 2,
        [["Oxygen uptake is unaffected, because blood flow has not changed.", "Uptake depends on the gradient. A fall in alveolar oxygen reduces it."],
         ["Oxygen is pushed into the blood by the carbon dioxide gradient.", "Each gas moves down its own gradient. Carbon dioxide does not drive oxygen uptake."],
         ["Less oxygen diffuses into the blood and binds to haemoglobin.", ""],
         ["The muscle takes oxygen directly from the alveoli.", "Muscle receives oxygen from the blood, not directly from alveolar air."]],
        "A lower alveolar oxygen gives a less steep gradient, so less oxygen diffuses into blood and binds to haemoglobin before it is carried to tissues.",
        ["What does a fall in alveolar oxygen do to the gradient?"], "Go back to the model step on how oxygen enters the blood."),
      choice("co2", "Link", "Working muscle makes more carbon dioxide. Which statement describes how it is removed?", 3,
        [["It diffuses into the alveoli, then into the blood to be carried away.", "The direction is the reverse: it enters the blood from the muscle first."],
         ["It is stored in haemoglobin until the muscle stops working.", "Carbon dioxide is carried away in the blood and is breathed out."],
         ["It diffuses into the blood and is carried to the kidneys to be removed.", "It is carried to the lungs and breathed out."],
         ["It diffuses into blood, is carried to the lungs and diffuses into alveolar air.", ""]],
        "Carbon dioxide diffuses from the respiring cells into the blood, is carried to the lungs and diffuses into the alveolar air to be breathed out.",
        ["Which direction does carbon dioxide move compared with oxygen?"], "Read the final model step.")
    ];

    const recap = [
      choice("delivery-numbers", "Interpret", "Blood flow to a working muscle rises from 1 L per minute to 4 L per minute. The blood carries 0.2 L of oxygen per litre throughout. The muscle needs 0.9 L of oxygen per minute. What does the data show?", 2,
        [["Delivery is 0.2 L per minute, so it falls below demand.", "That is the content of one litre. Multiply by the flow."],
         ["Delivery is 0.8 L per minute, which exceeds demand.", "0.8 L per minute is below the 0.9 L the muscle needs."],
         ["Delivery is 0.8 L per minute, which is just below demand.", ""],
         ["Delivery is 4.0 L per minute, which exceeds demand.", "That is the blood flow. Oxygen delivered is flow multiplied by the oxygen carried per litre."]],
        "Oxygen delivered is 4 L per minute × 0.2 L per litre = 0.8 L per minute. This is just below the 0.9 L per minute needed, so the muscle cannot rely on aerobic respiration alone.",
        ["Multiply the flow by the oxygen content."], "Go back to the model step on blood flow and delivery."),
      choice("claim", "Evaluate", "A student says that breathing harder will always solve a muscle's lack of oxygen. Which response is best?", 0,
        [["Disagree: if blood flow is limited, breathing harder will not fix it.", ""],
         ["Agree: more ventilation always raises delivery to the muscle.", "Ventilation affects the first transfer. A limit in flow or in the blood is not corrected by breathing harder."],
         ["Agree: oxygen content depends only on the breathing rate.", "Blood oxygen content also depends on diffusion and haemoglobin."],
         ["Disagree: ventilation has no effect on oxygen entering the blood.", "Ventilation does renew alveolar air, which helps oxygen to enter the blood."]],
        "Breathing harder helps the first transfer. If the limit is blood flow or the blood itself, more ventilation cannot restore delivery to the muscle.",
        ["Which transfer does breathing control?"], "Go back to the paragraph saying changing one process does not guarantee the others keep pace.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "demand", visual: true, review: 1, heading: "Working muscle needs more oxygen", paragraphs: [lesson.model[0]], figures: () => fig(lesson.modelDiagrams, 0) },
      { type: "ask", id: "three", q: three },
      { type: "input", key: "transfers", review: [2, 3], heading: "Three transfers", paragraphs: [lesson.explain[0], lesson.model[1], lesson.model[2]],
        figures: () => fig(lesson.explainDiagrams, 0).concat(fig(lesson.modelDiagrams, 1)) },
      { type: "set", id: "limits", heading: "Find the limiting step", reteachInput: "transfers", qs: set1 },
      { type: "set", id: "recap", heading: "Check the lesson", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 2.2.3 ventilation
  (function () {
    const k = kit.begin("f170/2.2.3");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Say what the ventilation figure measures. Then name what else must happen before oxygen reaches the muscle.";

    const pre = choice("pre", "", "What does tidal volume measure?", 3,
      [["The air left in the lungs after a breath out.", "That is residual volume. Tidal volume is the air moved in one breath."],
       ["The number of breaths each minute.", "That is the breathing rate."],
       ["The greatest air flow during a forced breath.", "That describes peak expiratory flow."],
       ["The volume of air moved in one breath.", ""]],
      "Tidal volume is the volume of air moved in one breath. The breathing rate tells you how many breaths occur each minute.",
      ["It is a volume, measured for one breath."], lesson.activate[1]);

    const formula = choice("formula", "Recall", "Which expression gives pulmonary ventilation, in litres per minute?", 1,
      [["Breathing rate divided by tidal volume.", "Dividing gives breaths per litre. Ventilation multiplies the two."],
       ["Tidal volume multiplied by breathing rate.", ""],
       ["Tidal volume added to breathing rate.", "Adding a volume and a rate gives no meaningful unit."],
       ["Tidal volume multiplied by the peak flow.", "Peak flow measures something different. Ventilation uses the rate of breathing."]],
      "Pulmonary ventilation is tidal volume multiplied by breathing rate. It measures the air moved per minute.",
      ["Volume per breath times breaths per minute."], "Read the first paragraph and the worked example.");

    const set1 = [
      choice("calc", "Apply", "A person has a tidal volume of 450 mL and a breathing rate of 14 breaths per minute. What is their pulmonary ventilation?", 2,
        [["6300 L per minute.", "The 6300 is in millilitres. Convert to litres before giving the unit."],
         ["0.45 L per minute.", "This is the volume of one breath, not the air moved in a minute."],
         ["6.3 L per minute.", ""],
         ["63 L per minute.", "The decimal point has slipped. 450 mL is 0.45 L, and 0.45 × 14 = 6.3."]],
        "450 mL is 0.45 L per breath. 0.45 L × 14 breaths per minute = 6.3 L per minute.",
        ["Convert the millilitres to litres first."], "Go back to the worked example."),
      choice("shallow", "Interpret", "At rest a person breathes 500 mL at 12 breaths per minute. Later they breathe 250 mL at 24 breaths per minute. What can you conclude?", 0,
        [["The calculated volume of air moved per minute is the same, 6.0 L per minute.", ""],
         ["The volume of air moved per minute has doubled.", "The breath size halved while the rate doubled, so the product is unchanged."],
         ["The oxygen reaching the muscles is the same.", "Ventilation measures air moved. Oxygen delivery also depends on exchange and blood flow."],
         ["The volume of air moved per minute has halved.", "Halving the breath size would halve the volume only if the rate stayed the same."]],
        "500 mL × 12 and 250 mL × 24 both give 6.0 L per minute. The conclusion must stay with air volume, not with oxygen delivered.",
        ["Multiply each pair, then compare."], "Go back to the worked example."),
      choice("unit", "Link", "Which unit shows that a ventilation value measures air moved, and not oxygen taken up?", 1,
        [["Millilitres of oxygen per litre of blood.", "That unit describes the oxygen content of blood."],
         ["Litres of air per minute.", ""],
         ["Kilopascals per breath.", "That unit does not describe a volume per minute."],
         ["Breaths per litre.", "That inverts the quantity. Ventilation is a volume per time."]],
        "Litres per minute shows a volume of air moved in a time. It does not say how much of the oxygen enters the blood.",
        ["What quantity does each unit describe?"], "Read the second worked step on the units.")
    ];

    const set2 = [
      choice("peak-record", "Apply", "A student blows into a peak-flow meter three times and gets 380, 410 and 405 L per minute. A fourth, weak blow with a poor seal gives 300. Which value should be recorded?", 2,
        [["The mean of all four, which is 374 L per minute.", "A poor effort distorts the mean. The best acceptable blow is recorded."],
         ["The mean of the three good blows, which is 398 L per minute.", "The highest acceptable blow is recorded, not an average."],
         ["410 L per minute.", ""],
         ["300 L per minute, as the last reading.", "The last blow was a poor effort and should not be used."]],
        "Record the highest of the repeated acceptable blows. The weak blow with a poor seal is not an acceptable effort and is excluded.",
        ["Which blows count as acceptable, and which of those is recorded?"], "Read the paragraph on peak expiratory flow."),
      choice("compare", "Evaluate", "A student compares peak flow on Monday and Friday but uses a different seal and posture each time. What is the main problem?", 1,
        [["Peak flow can only be measured once a week.", "Repeated readings are normal. The problem is that the method differs."],
         ["The procedure is not consistent, so the difference may not be real.", ""],
         ["Peak flow cannot be compared between days.", "It can, if the procedure is consistent."],
         ["Both blows must be exactly equal for a valid result.", "Readings are expected to vary. What is needed is a consistent method."]],
        "Comparing results needs a consistent procedure. Different seals and postures could change the reading, so a difference may reflect the method rather than the lungs.",
        ["What must stay the same between the two sessions?"], "Go back to the paragraph on peak expiratory flow."),
      choice("ventilation-oxygen", "Link", "During exercise, ventilation rises from 6 L to 60 L per minute. Which statement is justified by this alone?", 3,
        [["Ten times as much oxygen reaches the muscles.", "Ventilation measures air, not oxygen delivered."],
         ["Oxygen delivery per minute has doubled.", "The measurement says nothing about the amount delivered."],
         ["Blood flow to the muscles has risen tenfold.", "Ventilation does not measure blood flow."],
         ["The volume of air moved per minute has risen tenfold.", ""]],
        "A ventilation measurement shows the air volume moved. To say how much oxygen reaches the muscles you also need evidence about exchange and blood flow.",
        ["What does the measurement actually record?"], "Go back to the final worked step.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "ventilation", review: [1, 2], heading: "Pulmonary ventilation", paragraphs: [lesson.explain[0], lesson.model[0], lesson.model[1], "You can also find the breathing rate when the volume per minute is known. If 8 L moves each minute and each breath moves 0.50 L, the rate is 8 ÷ 0.50 = 16 breaths per minute.", "On a breathing trace, read the change from a trough to the next peak to find the volume of one breath. Count complete cycles over a known time. For example, six breaths in 20 seconds is 18 breaths per minute. Multiply this rate by the volume per breath."], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "formula", q: formula },
      { type: "set", id: "calculate", heading: "Calculate and interpret", reteachInput: "ventilation", qs: set1 },
      { type: "input", key: "peak", review: 3, heading: "Peak expiratory flow", paragraphs: [lesson.explain[1], lesson.model[2]], figures: () => fig(lesson.explainDiagrams, 1).concat(fig(lesson.modelDiagrams, 2)) },
      { type: "set", id: "measure", heading: "Judge the measurement", reteachInput: "peak", qs: set2 },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();

(function () {
  const lesson = window.KeystoneHumanLessons?.["f170/2.1.2"];
  if (lesson) lesson.further = [...(lesson.further || []), ["challenge/f170/f170-cardiac-delay-timing", "Apply: heartbeat timing"]];
})();
