/* F170 section 3 lessons as one page that alternates teaching and questions: 3.1.1 insulin and
   negative feedback, 3.1.2 glucose-tolerance data, 3.2.1 reflex and myelin, 3.3.1 reproductive
   tissues and gametes, 3.3.2 reproductive hormones. Only the opening check is GCSE level.
   New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;

  // ---------------------------------------------------------------- 3.1.1 insulin
  (function () {
    const k = kit.begin("f170/3.1.1");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Name the regulated variable and its first change. Then say how the response affects that variable.";

    const pre = choice("pre", "", "What is a target cell?", 1,
      [["A cell that makes a hormone.", "That describes a gland cell. A target cell responds to the hormone."],
       ["A cell with receptors that let it respond to a hormone.", ""],
       ["A cell that destroys a hormone in the blood.", "Target cells respond to the hormone. They do not destroy it."],
       ["Any cell that stores glucose.", "Storing glucose is a response some cells make. A target cell is defined by its receptors."]],
      "A target cell has receptors for a hormone, so it can respond to the signal that the hormone carries.",
      ["Think about what the receptor allows."], lesson.activate[1]);

    const opposes = choice("opposes", "Recall", "In negative feedback, how does the response relate to the change that started it?", 2,
      [["It makes the change larger.", "That describes positive feedback, which amplifies the change."],
       ["It has no effect on the change.", "A response in a feedback loop acts on the variable that triggered it."],
       ["It opposes the change.", ""],
       ["It stops the variable being measured.", "The variable is still regulated. The response acts on it."]],
      "In negative feedback the response opposes the change in the regulated variable and so returns it towards its usual range.",
      ["Does the response push the variable the same way or the other way?"], "Read the paragraph on negative feedback and look at the glucose graph.");

    const set1 = [
      choice("variable", "Apply", "After a meal blood glucose concentration and insulin concentration both rise. Which is the regulated variable?", 0,
        [["Blood glucose concentration.", ""],
         ["Blood insulin concentration.", "A hormone may increase during the response. It is the signal, not the variable being regulated."],
         ["The volume of the meal eaten.", "The meal is the disturbance. The variable is what the body keeps within a range."],
         ["Pancreatic beta-cell number.", "Beta cells release the insulin. They are not what the loop keeps steady."]],
        "The regulated variable is the quantity the response keeps within a range. Here it is blood glucose concentration. Insulin is the signal in the response.",
        ["Which quantity does the response bring back towards its usual range?"], "Go back to the paragraph on negative feedback."),
      choice("which-loop", "Interpret", "Which description is negative feedback?", 3,
        [["Glucose rises, so more glucose is released into the blood, so glucose rises further.", "That response amplifies the change, so it is positive feedback."],
         ["Glucose rises and insulin is released, but glucose stays high.", "That shows a failed response. A negative loop would lower glucose."],
         ["Glucose rises, so beta cells make less insulin, so glucose rises further.", "A reduced signal would let glucose keep rising, which is not an opposing response."],
         ["Glucose rises, so more insulin is released, so glucose falls.", ""]],
        "Negative feedback has a response that opposes the initial change. A rise in glucose leads to more insulin, which lowers glucose.",
        ["Does the end result oppose the first change?"], "Go back to the paragraph on negative feedback.")
    ];

    const set2 = [
      choice("muscle-response", "Predict", "In a fictional comparison, beta-cell secretion rises normally after a meal, but muscle cells respond less strongly. Which change is most likely?", 2,
        [["Less insulin must have been secreted.", "Secretion is stated to be normal. The tissue response has changed."],
         ["Insulin converts into glucose to compensate.", "Insulin is a signal. It is not converted into glucose."],
         ["Muscle glucose uptake rises less, so raised glucose can last longer.", ""],
         ["Beta cells stop releasing insulin once glucose has risen.", "The release is stated to rise normally after the meal."]],
        "Insulin acts on target cells. If muscle responds less strongly, less glucose is taken up, so blood glucose may stay raised for longer.",
        ["Is the change in the signal or in the target cells?"], "Go back to the paragraph on how insulin acts on target cells."),
      choice("beta-disorder", "Predict", "After a meal a beta-cell disorder reduces insulin release. Target cells respond normally to the insulin they receive. Which part of the loop has mainly changed?", 0,
        [["Secretion of the signal.", ""],
         ["Target cells' sensitivity to insulin.", "The target cells are stated to respond normally."],
         ["The identity of the regulated variable.", "The variable is still blood glucose. The loop's parts are what differ."],
         ["The sensing of glucose by muscle cells.", "Beta cells in the pancreas detect glucose. The muscle cells respond to insulin."]],
        "Fewer working beta cells means less insulin is released, so the signal is reduced even though the target cells respond normally.",
        ["Which step makes insulin?"], "Go back to the paragraph on beta cells releasing insulin."),
      choice("liver", "Link", "How does insulin reduce the amount of glucose entering the blood from the liver?", 1,
        [["It converts glucose into fat in the intestine.", "Insulin acts on target cells such as the liver. It does not act in the intestine."],
         ["It reduces glucose output from the liver and promotes glycogen synthesis.", ""],
         ["It digests glycogen so glucose can be stored.", "Insulin promotes glycogen synthesis. It does not digest glycogen."],
         ["It increases the glucose output from the liver.", "That would raise blood glucose, so it would not oppose the rise."]],
        "Insulin promotes glycogen synthesis in liver and muscle and reduces glucose output from the liver. Both oppose the rise in blood glucose.",
        ["Which responses would lower the glucose in the blood?"], "Read the paragraph on insulin and its target cells."),
      choice("falls", "Link", "Why does insulin release fall as blood glucose returns towards its usual range?", 3,
        [["Insulin is used up and cannot be replaced.", "Insulin is released in response to the stimulus. The fall follows the smaller stimulus."],
         ["Muscle cells stop responding as soon as glucose rises.", "Target cells carry on responding while insulin is present."],
         ["Beta cells can only release insulin once a day.", "Beta cells respond to glucose changes whenever they occur."],
         ["The extra stimulus for insulin release gets smaller.", ""]],
        "Removing glucose from the blood reduces the stimulus that caused insulin release. As the stimulus falls, so does insulin release and the loop settles.",
        ["What stimulates the beta cells?"], "Read the final step of the loop.")
    ];

    const recap = [
      choice("insulin-claim", "Evaluate", "A student says insulin is an enzyme that digests glucose into glycogen. Which correction is best?", 1,
        [["Insulin is a digestive enzyme, but it acts in the pancreas.", "Insulin is a hormone and is not a digestive enzyme."],
         ["Insulin is a hormone that signals target cells to take up glucose.", ""],
         ["Insulin is a source of glucose that stores energy.", "Insulin is a signal. It is not a store or source of glucose."],
         ["Insulin is the glucose that is released into the blood.", "Glucose is the regulated variable. Insulin is a different substance."]],
        "Insulin is a hormone, a chemical signal released by beta cells. It does not digest or supply glucose. It tells target cells to respond.",
        ["Is insulin a signal, a store or an enzyme?"], "Read the paragraph on pancreatic beta cells."),
      choice("slow-return", "Interpret", "In two fictional people insulin release after a meal is similar, but glucose takes much longer to return to its usual range in one of them. Which step of the loop is likely to differ?", 2,
        [["The release of glucose from the meal.", "That would change the rise in glucose, not how quickly insulin lowers it."],
         ["The release of insulin by beta cells.", "Insulin release is stated to be similar in both."],
         ["The response of target cells to insulin.", ""],
         ["The identity of the regulated variable.", "Both are regulating blood glucose, so the variable is the same."]],
        "If secretion is similar, a slower return suggests the target cells take up glucose less effectively, so the response to the signal is the likely difference.",
        ["Which step is stated to be similar, and which is left?"], "Go back to the paragraph on target cells.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "feedback", visual: true, review: 1, heading: "Negative feedback", paragraphs: [lesson.explain[0], lesson.model[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "opposes", q: opposes },
      { type: "set", id: "variable", heading: "Identify the loop", reteachInput: "feedback", qs: set1 },
      { type: "input", key: "insulin", review: [2, 3], heading: "Insulin and its target cells", paragraphs: [lesson.model[1], lesson.model[2]], figures: () => fig(lesson.modelDiagrams, 1).concat(fig(lesson.modelDiagrams, 2)) },
      { type: "set", id: "loop", heading: "Predict the effect of a change", reteachInput: "insulin", qs: set2 },
      { type: "input", key: "closing", review: 4, heading: "Closing the loop", paragraphs: [lesson.model[3],
        "A description states what changes. An explanation links a cause, a biological mechanism and a consequence."] },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "insulin", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 3.1.2 glucose tolerance
  (function () {
    const k = kit.begin("f170/3.1.2");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Compare each sample with its own starting value as well as with the other sample, and say what cannot be concluded from the readings alone.";

    const pre = choice("pre", "", "What is a baseline measurement?", 0,
      [["A starting value that later readings are compared with.", ""],
       ["The highest value reached during an investigation.", "That is the peak. A baseline comes before the change."],
       ["The mean of every reading taken.", "The mean includes later readings. A baseline is the value before the change."],
       ["A value predicted by a model.", "A baseline is measured, usually before the investigation starts."]],
      "A baseline is a measurement taken at the start. Later readings are compared with it. Fasting before the first measurement reduces the immediate influence of a recent meal.",
      ["Think about when it is measured."], lesson.activate[1]);

    const compare = choice("compare", "Recall", "Which readings are compared when you interpret a glucose-tolerance test?", 3,
      [["Only the final reading, as it shows the result.", "The final reading alone ignores the start and the peak."],
       ["Only the peak, as it shows the response.", "The peak alone does not show how glucose returns."],
       ["Only the starting value, as it shows health.", "The start is the reference. The pattern after the load is what is tested."],
       ["The starting value, the peak and the later readings.", ""]],
      "A glucose-tolerance test follows blood glucose after a measured glucose load. You compare the starting value, the peak and the later readings under a standard procedure.",
      ["Which readings tell you where it began, how high it went and where it ended?"], "Read the paragraph on glucose-tolerance tests and look at the graph.");

    const set1 = [
      choice("second-series", "Interpret", "Another fictional series starts at 5.0, reaches 8.8 at 30 minutes and is 7.2 mmol/L at 120 minutes. What is the direct comparison with the worked data?", 2,
        [["The second series had the higher peak.", "Both series peaked at 8.8 mmol/L."],
         ["The second series proves the pancreas released no insulin.", "A glucose curve alone cannot show the cause."],
         ["At 120 minutes the second series is further above its baseline.", ""],
         ["The second series returned closer to its baseline.", "It is at 7.2 compared with 5.3 in the worked data, so it is further away."]],
        "Both peak at 8.8. At 120 minutes the worked data is 0.3 above its baseline, while the second series is 2.2 above its baseline.",
        ["Compare each late value with its own starting value."], "Go back to the worked readings."),
      choice("closest", "Apply", "Series C reads 5.5, 9.5 and 5.8 mmol/L at 0, 30 and 120 minutes. Series D reads 4.5, 8.5 and 5.4. Which has returned closer to its own baseline by 120 minutes?", 0,
        [["C, because it is 0.3 above its baseline and D is 0.9 above.", ""],
         ["D, because its final reading is lower than C's.", "Compare each with its own baseline, not with the other series' reading."],
         ["D, because its peak was lower.", "The peak does not show how close it returned to baseline."],
         ["They are equal, because both fall by about 3 mmol/L from the peak.", "The falls are 3.7 and 3.1, and the distances from baseline differ."]],
        "Compare each final value with its own start. C ends 5.8 − 5.5 = 0.3 above baseline, and D ends 5.4 − 4.5 = 0.9 above, so C is closer.",
        ["Subtract each starting value from its final value."], "Go back to the worked readings and compare with the baseline."),
      choice("peak-meaning", "Evaluate", "A student says a peak of 8.8 mmol/L shows how quickly insulin was released. Which response is best?", 1,
        [["Agree: a higher peak means that insulin was released faster.", "The peak does not give the rate of insulin release."],
         ["Disagree: a peak does not show the rate of insulin release.", ""],
         ["Agree: the time of the peak shows when beta cells stop working.", "The time of a peak does not show that beta cells stop."],
         ["Disagree: peaks cannot be measured in a tolerance test.", "The test records readings over time, so a peak can be identified."]],
        "A peak shows the period when glucose is raised. The rate of insulin release is a different measurement that the glucose curve does not show.",
        ["What does a glucose reading tell you directly?"], "Go back to the step about the highest measured point.")
    ];

    const set2 = [
      choice("slow-fall", "Interpret", "A curve falls slowly after a glucose load. Which conclusion follows from this curve alone?", 1,
        [["The person's insulin receptors do not work.", "The curve alone does not identify the cause."],
         ["Recorded glucose fell slowly during the test.", ""],
         ["No glucose was absorbed from the gut at all.", "Glucose was absorbed, as the concentration rose."],
         ["The person has type 2 diabetes.", "A glucose curve alone does not identify the type of diabetes."]],
        "The curve shows how recorded glucose changed. It describes a slower fall, but the cause needs separate evidence.",
        ["What does the curve describe, and what does it not show?"], "Go back to the final worked step."),
      choice("same-curve", "Link", "One person has type 1 diabetes and another has type 2. Their glucose curves are almost identical. What can be said?", 3,
        [["The two must have the same cause.", "Different causes can produce a similar curve."],
         ["The curve proves both have type 1.", "The curve cannot establish either type."],
         ["Neither has raised blood glucose.", "Both can have raised glucose, as stated."],
         ["The curve does not identify the type.", ""]],
        "Both types can result in raised blood glucose. A glucose curve alone does not show whether insulin production or the response of target tissues is the cause.",
        ["What would the curve need to show to separate the two types?"], "Read the paragraph on type 1 and type 2 diabetes."),
      choice("monitoring", "Link", "Why does a person using insulin replacement need to monitor their blood glucose?", 2,
        [["Insulin replacement is needed only after eating a meal.", "Requirements vary with food and activity, not just after eating."],
         ["Insulin replacement stops beta cells working.", "The beta cells have already been damaged in type 1 diabetes."],
         ["The dose needed varies, and too much causes hypoglycaemia.", ""],
         ["Insulin raises glucose, so the dose has to be reduced.", "Insulin lowers blood glucose."]],
        "The insulin needed varies with food and activity. Too much insulin can lower blood glucose too far, which is hypoglycaemia, so monitoring guides the dose.",
        ["What happens if the dose is larger than the body needs?"], "Read the paragraph on type 1 diabetes.")
    ];

    const recap = choice("valid", "Evaluate", "Which condition makes the comparison of two glucose-tolerance curves most valid?", 0,
      [["The same fasting period, glucose load and times of measurement.", ""],
       ["Different loads, so the curves show a wider range.", "Different loads change the response, so the curves cannot be compared fairly."],
       ["The same final reading in both people.", "The final reading alone is not the condition that makes the comparison fair."],
       ["Measurements at different times, so more of the curve is seen.", "Different times make the readings unlike each other."]],
      "Comparison needs a standard procedure: the same fasting, the same measured glucose load and the same time points.",
      ["What must be kept the same between the tests?"], "Read the paragraph on glucose-tolerance tests.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "reading", review: [1], heading: "Reading a glucose-tolerance test", paragraphs: [lesson.explain[0], lesson.model[0]], graph: true },
      { type: "ask", id: "compare", q: compare },
      { type: "input", key: "peak", review: [2, 3], heading: "Peak and return", paragraphs: [lesson.model[1], lesson.model[2]] },
      { type: "set", id: "interpret", heading: "Interpret the readings", reteachInput: "peak", qs: set1 },
      { type: "input", key: "diabetes", explanation: "diabetes", heading: "Type 1 and type 2 diabetes", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "types", heading: "Separate the curve from its cause", reteachInput: "diabetes", qs: set2 },
      { type: "ask", id: "valid", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 3.2.1 reflex and myelin
  (function () {
    const k = kit.begin("f170/3.2.1");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Trace the pathway in order from receptor to effector. Say which links still work before the damaged one, and what the muscle depends on.";

    const pre = choice("pre", "", "What is an effector?", 2,
      [["A neurone that carries impulses to the brain.", "That describes a sensory neurone. An effector produces the response."],
       ["A receptor that detects a stimulus.", "A receptor detects the stimulus. The effector responds."],
       ["A muscle or gland that produces a response.", ""],
       ["A gap between two neurones.", "That is a synapse. An effector is the structure that responds."]],
      "An effector is a muscle or a gland that produces a response to a signal.",
      ["Which structures can respond to a nerve impulse?"], lesson.activate[1]);

    const order = choice("order", "Recall", "Which sequence describes a reflex pathway?", 1,
      [["Receptor, motor neurone, relay neurone, sensory neurone, effector.", "A sensory neurone carries impulses into the CNS, so it comes before the relay and the motor neurone."],
       ["Receptor, sensory neurone, relay neurone, motor neurone, effector.", ""],
       ["Effector, sensory neurone, relay neurone, motor neurone, receptor.", "The pathway starts at the receptor and ends at the effector."],
       ["Receptor, sensory neurone, motor neurone, relay neurone, effector.", "The relay neurone connects the sensory and motor neurones within the CNS."]],
      "A receptor detects the stimulus. A sensory neurone carries impulses to the CNS, a relay neurone connects within the CNS, and a motor neurone carries impulses to the effector.",
      ["Which neurone carries impulses towards the CNS, and which away?"], "Read the paragraph on the reflex pathway and follow the diagram.");

    const set1 = [
      choice("synapse-fail", "Apply", "Transmission fails at the first synapse in the spinal pathway. Which event can still occur?", 0,
        [["The sensory impulse can reach the end of its neurone.", ""],
         ["The spinal relay must still be activated by that input.", "That input must cross the synapse to activate the relay, so it fails."],
         ["The motor neurone carries the impulse from the skin to the cord.", "The sensory neurone does this. The motor neurone carries impulses away from the CNS."],
         ["The effector can still contract through this reflex.", "Without the relay and motor neurone the effector is not activated by this route."]],
        "Events before the failed synapse still happen, so the impulse reaches the end of the sensory neurone. Events after it do not.",
        ["Trace forwards from the receptor to the first failed step."], "Go back to the paragraph on the pathway and the synapse."),
      choice("blocker", "Predict", "A drug blocks neurotransmitter receptors on the relay neurone but nothing else changes. Which statement is correct?", 3,
        [["The skin receptor no longer detects the stimulus.", "The drug acts at the synapse, so the receptor in the skin is unaffected."],
         ["The motor neurone is activated normally by the relay.", "The relay neurone is not activated, so the motor neurone is not reached."],
         ["Neurotransmitter release is blocked at the sensory neurone.", "Release from the sensory neurone is not blocked. What changes is the response of the relay neurone."],
         ["Release occurs, but the relay neurone does not respond.", ""]],
        "A neurotransmitter carries the signal across the gap to receptors on the next neurone. If those receptors are blocked the relay neurone is not activated, even though the neurotransmitter is released.",
        ["Where does the neurotransmitter act?"], "Read the sentence about the chemical synapse.")
    ];

    const set2 = [
      choice("why-fast", "Link", "Why is conduction faster along a myelinated axon?", 2,
        [["Myelin makes the axon wider, so the signal travels more easily.", "Myelin insulates sections. The speed arises from how impulses are regenerated."],
         ["Neurotransmitter crosses the myelin at every point.", "Neurotransmitter acts at synapses, not along the myelin sheath."],
         ["Action potentials are regenerated only at the nodes of Ranvier.", ""],
         ["Action potentials are generated continuously along the whole axon.", "In a myelinated axon they are regenerated at the nodes of Ranvier, not continuously."]],
        "Current spreads quickly under the insulating myelin, and action potentials are regenerated at the nodes of Ranvier. This node-to-node propagation is saltatory conduction.",
        ["Where along the axon are action potentials regenerated?"], "Read the paragraph on myelin."),
      choice("demyelination", "Predict", "Myelin is damaged along part of a sensory axon in a reflex pathway. Which effect is most likely?", 1,
        [["The motor neurone transmits impulses faster.", "The damage is in the sensory axon, and slower conduction there does not speed up the motor neurone."],
         ["Conduction along that axon slows or is interrupted.", ""],
         ["The receptor stops detecting the stimulus.", "The receptor is not part of the damaged axon."],
         ["Neurotransmitter is no longer made in the CNS.", "Damage to myelin affects conduction along the axon. It does not stop neurotransmitter being made."]],
        "Damaged myelin can slow or interrupt conduction along the affected axon. A reflex that depends on it may be delayed or fail.",
        ["What does myelin damage change about conduction?"], "Go back to the sentence about multiple sclerosis."),
      choice("time-calc", "Interpret", "An impulse crosses 0.9 m of axon. In a myelinated axon it travels at 60 m per second and in a demyelinated axon at 4 m per second. How much longer does it take in the demyelinated axon?", 3,
        [["About 0.015 s longer.", "That is the time along the myelinated axon. Subtract it from the longer time."],
         ["About 56 s longer.", "That subtracts the speeds. Time is distance divided by speed."],
         ["About 0.225 s longer.", "That is the time in the demyelinated axon, not the extra time."],
         ["About 0.21 s longer.", ""]],
        "Time is distance divided by speed: ⟦0.9|60⟧ = 0.015 s and ⟦0.9|4⟧ = 0.225 s. The difference is 0.225 − 0.015 = 0.21 s.",
        ["Work out each time, then subtract."], "Go back to the paragraph on myelin and conduction speed.")
    ];

    const recap = [
      choice("ms-claim", "Evaluate", "A student says that because multiple sclerosis damages myelin in the CNS, a person with it can have no reflexes. Which response is best?", 0,
        [["Disagree: only the affected axons have slowed conduction.", ""],
         ["Agree: any myelin damage in the CNS stops all conduction.", "Damage can slow or interrupt conduction in affected axons. It does not stop all conduction."],
         ["Agree: reflexes depend on myelin around the effector.", "Myelin is part of axons. Effectors are muscles or glands."],
         ["Disagree: the CNS takes no part in a reflex pathway.", "A relay neurone in the CNS is part of a reflex pathway."]],
        "Myelin damage in the CNS can slow or interrupt conduction along affected axons. Which reflexes change depends on which axons are damaged.",
        ["Does the damage affect every axon equally?"], "Read the sentence about multiple sclerosis."),
      choice("full-chain", "Link", "Which chain correctly describes a hand withdrawing from a hot surface?", 1,
        [["Hot surface, motor neurone, relay neurone, sensory neurone, muscle contracts.", "The sensory neurone carries the signal in, so it comes before the relay and motor neurones."],
         ["Hot surface, receptor, sensory neurone, relay neurone, motor neurone, muscle contracts.", ""],
         ["Hot surface, effector, sensory neurone, relay neurone, receptor, limb withdraws.", "The effector comes at the end and the receptor at the start."],
         ["Hot surface, receptor, relay neurone, sensory neurone, motor neurone, muscle contracts.", "The relay neurone comes after the sensory neurone."]],
        "The stimulus activates receptors, a sensory neurone carries impulses to the spinal cord, a relay neurone connects within the CNS, and a motor neurone carries impulses to the muscle, which contracts.",
        ["Start at the stimulus and end at the response."], "Go back to the worked example of withdrawal.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "pathway", visual: true, explanation: "reflex", heading: "The reflex pathway", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "order", q: order },
      { type: "set", id: "signals", heading: "Predict where a pathway fails", reteachInput: "pathway", qs: set1 },
      { type: "input", key: "myelin", explanation: "myelin", heading: "Myelin and conduction", explain: [1] },
      { type: "set", id: "conduction", heading: "Use what you know about myelin", reteachInput: "myelin", qs: set2 },
      { type: "input", key: "follow", heading: "Following a withdrawal reflex", paragraphs: [lesson.explain[2], ...lesson.model] },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "follow", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 3.3.1 reproductive tissues and gametes
  (function () {
    const k = kit.begin("f170/3.3.1");
    if (!k) return;
    const { lesson, choice, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Name what you can see in each field first, such as a large cell with a ring of smaller cells, or layers lining a lumen. Then match each to a tissue.";

    const pre = choice("pre", "", "How does a tissue section differ from an anatomy diagram?", 1,
      [["A section shows the whole organ in three dimensions.", "A section is a thin slice, so it cannot show a whole three-dimensional organ."],
       ["A section is a thin slice cut in one plane.", ""],
       ["A section always shows every cell type in the tissue.", "A field of view may show only part of a tissue."],
       ["A section shows the true colours of living tissue.", "Colours come from the stain used and not the living tissue."]],
      "A section is a thin slice. A tube may look round or elongated depending on the cut, and a field may show only part of the tissue.",
      ["Think about what a thin slice through a tube would show."], lesson.activate[1]);

    const tubule = choice("tubule", "Recall", "Which feature supports an identification of testis in a micrograph?", 2,
      [["One large cell surrounded by a ring of smaller cells.", "That pattern supports an ovarian follicle."],
       ["Many small gland profiles beneath a free surface.", "That pattern supports endometrium."],
       ["Layers of developing germ cells around a pale lumen.", ""],
       ["A pink stain across the whole field.", "Stain colour depends on the stain used, so it is weak evidence."]],
      "Seminiferous tubules in testes have layers of developing germ cells around a lumen. Positions and sizes of cells and spaces are the evidence.",
      ["Which tissue has tubes with a lumen?"], "Read the opening paragraph and compare the three photographs.");

    const set1 = [
      choice("gland-profiles", "Apply", "In an unlabelled field, pale spaces lie beneath an exposed surface. Each has a small rim of cells, and none encloses a large cell. Which feature supports the identity best?", 1,
        [["The image is pink, so it must be ovary.", "Stain colour is not specific to a tissue."],
         ["Gland profiles beneath a free surface suggest endometrium.", ""],
         ["Any round space indicates a seminiferous tubule.", "A round space alone is weak evidence. A tubule has layers of cells around a lumen."],
         ["The pale spaces show that the tissue is mainly fluid.", "The spaces are gland profiles set within supporting tissue."]],
        "A free surface with several gland profiles beneath it supports endometrium. The pattern of cells and spaces is the evidence.",
        ["Identify the free surface first, then compare the pattern beneath it."], "Go back to the model steps on reading an unlabelled field."),
      choice("elongated", "Interpret", "In one section the tubules look round in one region and elongated in another. What is the most likely reason?", 0,
        [["The tubes were cut at different angles in the thin section.", ""],
         ["The tubes change shape along the edge of the testis.", "A tube may look different because of the plane of the cut, not because of the testis edge."],
         ["The stain makes some tubules longer.", "Stain changes colour. It does not change the shape of structures."],
         ["Only the round tubules are seminiferous tubules.", "A tubule may look round or elongated depending on how it is cut."]],
        "A tube cut across looks round and a tube cut along its length looks elongated. The thin section shows only one plane.",
        ["What does a thin slice through a tube show?"], "Go back to the first paragraph about tissue sections."),
      choice("weak", "Evaluate", "A student identifies a field as testis because the image is purple. Which response is best?", 3,
        [["Agree: purple staining is specific to testis.", "Colour depends on the stain and is less useful for identification."],
         ["Agree: stain colour shows which hormones are present.", "Colour comes from the stain, not from hormones in the tissue."],
         ["Disagree: stain colour is the best evidence, but it was misread.", "Colour is the weaker evidence. Positions and sizes of cells and spaces are the better evidence."],
         ["Disagree: stain colour is weaker evidence than cell positions.", ""]],
        "Stain colour depends on the stain used. The positions and sizes of cells and spaces give better evidence for identifying a tissue.",
        ["What does the colour of a stained section tell you?"], "Read the paragraph on using positions and sizes as evidence.")
    ];

    const set2 = [
      choice("tube-field", "Predict", "A new low-power field shows many neighbouring tube profiles. Each has layers of cells arranged towards its lumen. Which inference uses the best evidence?", 0,
        [["Testis, from the repeated layered tubule profiles.", ""],
         ["Endometrium, because the profiles are rounded.", "Roundness alone is weak evidence. Endometrium has gland profiles beneath a free surface."],
         ["Ovary, because the largest space must be an oocyte.", "An oocyte is a large cell, not a large space."],
         ["Cannot be identified, because only part of the tissue is shown.", "A field can show enough of the pattern, such as repeated layered tubules, to support an inference."]],
        "Repeated tube profiles with layers of developing cells towards a lumen is the pattern of seminiferous tubules in testis.",
        ["What pattern repeats across the field?"], "Go back to the paragraph on the testis field."),
      choice("follicle", "Apply", "A field shows one very large cell near the centre, surrounded by a ring of much smaller cells. What does this support?", 2,
        [["Endometrium, because the cell is surrounded by tissue.", "Endometrium has gland profiles under a free surface, not a single large cell."],
         ["Seminiferous tubule, because the cells form a ring.", "A tubule has layers of developing cells around a lumen, not one large central cell."],
         ["An ovarian follicle with a developing oocyte.", ""],
         ["A sperm cell, because it is a single cell.", "A sperm cell is small. The large cell here is much bigger than its neighbours."]],
        "A follicle encloses a developing oocyte. One large cell surrounded by smaller follicle cells is the visible evidence.",
        ["What does an ovarian follicle enclose?"], "Read the opening paragraph and look at the follicle photograph.")
    ];

    const gametes = [
      choice("sperm-mito", "Link", "Mitochondria in the middle section (midpiece) of a sperm are damaged. Which function is most directly affected?", 1,
        [["The acrosome releasing its contents.", "The acrosome is in the head and its contents help penetration."],
         ["Movement of the flagellum, which needs ATP.", ""],
         ["Carrying a haploid nucleus.", "The nucleus is in the head and is not powered by midpiece mitochondria."],
         ["Storing nutrients for early development.", "The oocyte holds nutrients, not the sperm."]],
        "Mitochondria in the midpiece supply some of the ATP for movement, so damage would most directly affect how the flagellum moves the sperm.",
        ["Which structure needs ATP for movement?"], "Read the comparison of the sperm cell and the oocyte."),
      choice("cortical", "Link", "Which feature helps to prevent entry by a second sperm after a sperm has entered an oocyte?", 3,
        [["The acrosome contents released by the first sperm.", "The acrosome helps a sperm to penetrate the coverings. It does not block another."],
         ["The haploid nucleus of the sperm.", "The nucleus carries DNA and has no role in blocking another sperm."],
         ["The stored RNA in the oocyte cytoplasm.", "Stored RNA supports early development, not the block to extra sperm."],
         ["Cortical granule release changes the oocyte coat.", ""]],
        "Cortical granules release material that changes the oocyte's coat. This helps prevent entry by another sperm.",
        ["Which structure just inside the oocyte cell membrane releases material?"], "Read the row for the oocyte.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "tissues", visual: true, heading: "Reproductive tissues", explain: [0] },
      { type: "ask", id: "tubule", q: tubule },
      { type: "input", key: "evidence", heading: "Evidence in a section", explain: [1] },
      { type: "set", id: "evidence", heading: "Use the evidence in a field", reteachInput: "evidence", qs: [set1[1], set1[2]] },
      { type: "input", key: "worked", heading: "Reading a field step by step", paragraphs: [lesson.model[0], lesson.model[1], lesson.model[2]],
        photos: () => [].concat(lesson.modelPhotos?.[0] || []) },
      { type: "set", id: "worked", heading: "Apply the steps to a field", reteachInput: "worked", qs: [set1[0], set2[1]] },
      { type: "input", key: "testis", explanation: "testis", heading: "Testis tissue", explain: [2] },
      { type: "ask", id: "tube-field", reteachInput: "testis", q: set2[0] },
      { type: "input", key: "gametes", explanation: "gamete-contributions", heading: "Sperm and oocyte", paragraphs: ["At ovulation an ovary releases an oocyte. The open end of an oviduct lies close to the ovary and can collect the oocyte. Beating cilia and contractions of the oviduct wall help move it towards the uterus. Fertilisation usually occurs in the oviduct. If an embryo forms, it continues to the uterus, where it can implant in the lining."], table: true, figures: () => fig(lesson.comparisonFigures, 0).concat(fig(lesson.comparisonFigures, 1)) },
      { type: "set", id: "gametes", heading: "Link gamete structure to function", reteachInput: "gametes", qs: gametes },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ---------------------------------------------------------------- 3.3.2 reproductive hormones
  (function () {
    const k = kit.begin("f170/3.3.2");
    if (!k) return;
    const { lesson, choice, fig, } = k;
    const leydig = lesson.apply;
    leydig.id = "leydig";
    // The earlier version ended on a choice question; the lesson now ends on a written explanation.
    const apply = {
      prompt: "Explain why both the LH surge and progesterone are needed in the ovarian sequence, and what would happen to the uterine lining if the corpus luteum failed to produce progesterone.",
      points: ["The LH surge triggers ovulation, the release of the secondary oocyte from a mature follicle.",
        "After ovulation the remaining follicular tissue forms the corpus luteum, which produces progesterone.",
        "Progesterone helps maintain the endometrium, so without it the lining would not be maintained."],
      explanation: "A mature follicle releases a secondary oocyte when the LH surge occurs. The remaining follicular tissue forms the corpus luteum, which produces progesterone. Progesterone helps maintain the uterine lining, so if the corpus luteum failed to produce it the lining would not be maintained.",
      hints: ["Put the events in order, starting from the mature follicle."],
      reteach: "Follow the order: follicle, LH surge, release of the oocyte, corpus luteum, progesterone, uterine lining."
    };

    const pre = choice("pre", "", "Where do FSH and LH come from?", 0,
      [["The anterior pituitary, carried in the blood.", ""],
       ["The ovaries and testes, carried along the nerves.", "Both are released by the pituitary and carried in the blood."],
       ["The uterus, released after ovulation.", "The uterus is a target of hormones. It does not release FSH and LH."],
       ["The adrenal glands, released during stress.", "FSH and LH are released by the anterior pituitary."]],
      "FSH and LH are released by the anterior pituitary and carried in the blood to their target tissues.",
      ["Which gland sits at the base of the brain?"], lesson.activate[1]);

    const sequence = choice("sequence", "Recall", "Which order correctly describes the ovarian sequence?", 2,
      [["LH surge, FSH acts on follicle, ovulation, progesterone.", "FSH supports follicle development before the LH surge."],
       ["Progesterone, ovulation, LH surge, FSH acts on follicle.", "Progesterone comes from the corpus luteum, formed after ovulation."],
       ["FSH acts on follicle, LH surge, ovulation, progesterone.", ""],
       ["FSH acts on follicle, progesterone, LH surge, ovulation.", "Progesterone is made after ovulation, by the corpus luteum."]],
      "FSH supports follicle development, an LH surge triggers ovulation, and after ovulation the corpus luteum produces progesterone.",
      ["Which hormone acts first on the follicle?"], "Read the paragraph on the ovarian hormones and follow the diagram.");

    const set1 = [
      choice("lh-fails", "Apply", "A follicle develops, but the LH surge fails. Which event is most directly affected?", 1,
        [["FSH being produced by the pituitary.", "Follicle development has already occurred, so FSH is not what is affected."],
         ["Release of the secondary oocyte.", ""],
         ["Sperm maturation in the epididymis.", "That is not part of the ovarian sequence."],
         ["Formation of the follicle.", "The follicle has developed in this example."]],
        "The LH surge triggers ovulation. Without it the secondary oocyte is not released, even though the follicle has developed.",
        ["Which hormone acts as the trigger?"], "Go back to the model steps on the follicle and the LH surge."),
      choice("no-corpus", "Predict", "Ovulation occurs but the remaining follicular tissue fails to form a corpus luteum. Which change is most likely?", 3,
        [["FSH release from the pituitary stops.", "The corpus luteum is not a source of FSH. FSH comes from the pituitary."],
         ["Less LH surge is needed.", "The LH surge happened before ovulation and does not depend on the corpus luteum."],
         ["More follicles develop at once.", "Nothing in the described change makes more follicles develop."],
         ["Less progesterone is available.", ""]],
        "The corpus luteum forms from the remaining follicular tissue and produces progesterone. Without it, less progesterone is available to help maintain the endometrium.",
        ["Which structure makes progesterone?"], "Read the final model step."),
      choice("trigger-target", "Link", "Which pair correctly matches a hormone with the event it controls in the ovary?", 0,
        [["LH surge and ovulation.", ""],
         ["FSH and ovulation.", "FSH supports follicle development. The LH surge triggers ovulation."],
         ["Progesterone and follicle development.", "Progesterone is made after ovulation and does not drive follicle development."],
         ["LH surge and follicle development.", "Follicle development is supported by FSH."]],
        "FSH supports follicle development. The LH surge triggers ovulation. Progesterone helps maintain the lining.",
        ["Which hormone supports the follicle, and which triggers its release of the oocyte?"], "Read the paragraph on the ovarian hormones.")
    ];

    const set2 = [
      Object.assign(leydig, { label: "Apply", reteach: "Match each hormone to the cells it acts on in the testis, then to the product of those cells." }),
      choice("sertoli", "Predict", "FSH signalling to Sertoli cells is blocked. Which change is most direct?", 2,
        [["Leydig cells make more testosterone.", "Leydig cells respond to LH, not to FSH."],
         ["The pituitary stops releasing LH.", "Blocking FSH signalling at Sertoli cells does not stop LH release."],
         ["Less support for sperm production.", ""],
         ["The corpus luteum makes less progesterone.", "The corpus luteum is in the ovary and is not part of this pathway."]],
        "In testes, FSH acts through Sertoli cells to support sperm production. Blocking that signal reduces the support for sperm production.",
        ["Which cells does FSH act on in the testis?"], "Read the paragraph on the testis."),
      choice("claim", "Evaluate", "A student writes that testosterone is made by Sertoli cells in response to FSH. Which correction is best?", 1,
        [["Testosterone is made by the corpus luteum in response to LH.", "The corpus luteum is in the ovary."],
         ["Leydig cells make it in response to LH; FSH acts on Sertoli cells.", ""],
         ["Testosterone is made by the anterior pituitary in response to FSH.", "The anterior pituitary releases FSH and LH. It does not make testosterone."],
         ["Both hormones act on Leydig cells, but LH acts only on Sertoli cells.", "FSH acts through Sertoli cells and LH on Leydig cells."]],
        "Leydig cells produce testosterone in response to LH. FSH acts through Sertoli cells to support sperm production.",
        ["Match each hormone with the cell it acts on."], "Read the paragraph on the testis and look at the diagram.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "ovary", explanation: "reproductive-hormones", heading: "Hormones and the ovary", paragraphs: [lesson.explain[0], ...lesson.model], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "sequence", q: sequence },
      { type: "set", id: "ovary", heading: "Apply the ovarian sequence", reteachInput: "ovary", qs: set1 },
      { type: "input", key: "testis", heading: "Hormones and the testis", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "testis", heading: "Match hormones to cells", reteachInput: "testis", qs: set2 },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
