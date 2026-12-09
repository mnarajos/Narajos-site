/* F176 nervous-system lessons (a1, a2 and a3) as one page that alternates teaching and questions.
   Only the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // The staged layout showed these lesson-level diagrams with the explanation, so the first teaching
  // section of each flow keeps them (without repeating a figure that is already placed).
  const lead = lesson => [lesson.explanationDiagram, ...(lesson.explanationDiagrams || []),
    lesson.teachingDiagramModelOnly ? null : lesson.teachingDiagram].filter(Boolean);
  const finishWith = (k, flow) => {
    const first = flow.find(item => item.type === "input");
    const later = flow.filter(item => item.type === "input" && item !== first)
      .map(item => typeof item.figures === "function" ? item.figures() : item.figures || []).flat();
    const own = first.figures;
    first.figures = () => {
      const base = typeof own === "function" ? own() : own || [];
      const seen = new Set([...later, ...base].map(figure => figure.src));
      const added = lead(k.lesson).filter((figure, at, all) => !seen.has(figure.src) && all.findIndex(other => other.src === figure.src) === at);
      return [...added, ...base];
    };
    k.finish(flow);
  };

  // ------------------------------------------------------------ a1 sensory-to-motor route
  (function () {
    const k = kit.begin("f176/a1");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;

    const pre = mc("pre", "", "Which organs make up the central nervous system?", 1,
      "The brain and the spinal cord.",
      [["The brain and the peripheral nerves.", "Peripheral nerves are outside the central nervous system."],
       ["The spinal cord and the sense organs.", "Sense organs contain receptors and are not part of the CNS."],
       ["The brain and the muscles of the body.", "Muscles are effectors and are not part of the CNS."]],
      "The CNS consists of the brain and spinal cord.",
      ["Which two organs lie inside the skull and spine?"], "Read the opening question and its answer.");

    const structures = [
      mc("peripheral", "Recall", "What do peripheral nerves connect?", 0,
        "The CNS with receptors and effectors.",
        [["The brain with the spinal cord alone.", "The brain and spinal cord together form the CNS."],
         ["Receptors with other receptors only.", "Nerves link receptors and effectors with the CNS."],
         ["The cerebellum with the medulla alone.", "Those are regions inside the CNS."]],
        "Peripheral nerves connect the CNS with receptors and effectors.",
        ["What lies outside the CNS?"], "Go back to the paragraph on the CNS."),
      mc("cerebellum", "Recall", "Which region coordinates movement?", 2,
        "The cerebellum.",
        [["The cerebrum, which supports conscious processing.", "The cerebrum is linked with conscious processing."],
         ["The medulla, which helps control involuntary functions.", "The medulla helps control involuntary functions."],
         ["A peripheral nerve, which carries signals to the CNS.", "A nerve carries signals. It does not coordinate movement."]],
        "The cerebrum supports conscious processing, the cerebellum coordinates movement, and the medulla helps control involuntary functions.",
        ["Which region has movement in its description?"], "Go back to the paragraph on the CNS."),
      mc("refine", "Apply", guided.prompt, 1,
        "The cerebellum.",
        [["A peripheral sensory nerve, carrying signals inwards.", "A sensory nerve carries input. It does not refine movement."],
         ["An endocrine gland, releasing hormones into blood.", "An endocrine gland is not a nervous region."],
         ["A motor neurone, carrying instructions outwards.", "A motor neurone carries instructions. It does not coordinate them."]],
        guided.explanation, guided.hints, "Go back to the paragraph on the CNS.")
    ];

    const route = [
      mc("sensory", "Apply", apply.prompt, 2,
        "A sensory pathway in the peripheral nervous system.",
        [["A motor pathway in the peripheral nervous system.", "Motor pathways carry instructions away from the CNS."],
         ["An endocrine pathway through the blood plasma.", "Endocrine signalling uses hormones in blood, not neurones."],
         ["A motor pathway inside the cerebellum itself.", "The signal from a toe receptor travels in a sensory pathway."]],
        "A receptor signals through sensory neurones towards the CNS.",
        ["Is the signal travelling towards or away from the CNS?"], "Go back to the worked example."),
      mc("motor", "Interpret", "Which neurones carry instructions from the CNS back to muscles?", 3,
        "Motor neurones.",
        [["Sensory neurones, which carry signals inwards.", "Sensory neurones carry signals from receptors to the CNS."],
         ["Receptor cells, which detect the stimulus.", "Receptors detect stimuli. They do not carry instructions."],
         ["Hormone molecules, which travel in the blood.", "Hormones are chemical signals in blood, not neurones."]],
        "The CNS integrates the input. Motor neurones carry instructions back to muscles.",
        ["Which direction does the instruction travel?"], "Go back to the worked example.")
    ];

    const written = {
      prompt: "A person touches a hot object and moves their hand away. Describe the route of the signal from receptor to muscle, naming the type of neurone in each part and the structure that integrates the input.",
      points: ["A receptor detects the stimulus and sensory neurones carry the signal towards the CNS.",
        "The CNS integrates the input.",
        "Motor neurones carry instructions back to a muscle, which acts as the effector."],
      explanation: "Follow the route in order: receptor, sensory neurone, CNS, motor neurone, effector.",
      hints: ["Name the five parts of the route in order."],
      reteach: "Start at the receptor and follow the signal. Name the neurone type for each stage, and say which structure integrates the input."
    };

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "structures", prior: true, heading: "Central and peripheral structures", paragraphs: [lesson.explain[0]] },
      { type: "set", id: "structures", heading: "Name the structures", reteachInput: "structures", qs: structures },
      { type: "input", key: "route", heading: "A sensory-to-motor route", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "route", heading: "Follow the signal", reteachInput: "route", qs: route },
      { type: "ask", id: "apply", heading: "Try it yourself", q: written }
    ]);
  })();

  // ------------------------------------------------------------ a2 synaptic signalling and threshold
  (function () {
    const k = kit.begin("f176/a2");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    const followup = [].concat(lesson.followup)[0];
    apply.reteach = "Say what happens to the input from A when A stops firing. Then say why B only fires if its combined inputs reach threshold.";

    const pre = mc("pre", "", "What is the threshold in a neurone?", 2,
      "The membrane potential that must be reached to trigger firing.",
      [["The highest potential an action potential can reach at its peak.", "Threshold is the trigger level, not the peak."],
       ["The resting potential of the membrane before any input.", "Resting potential is the starting level, not the trigger level."],
       ["The potential that the membrane returns to afterwards.", "Threshold is the level that triggers the action potential."]],
      "The threshold is the membrane potential that must be reached to trigger an action potential at the usual site of initiation.",
      ["Is it a trigger level or a peak?"], "Read the opening question and its answer.");

    const channels = [
      mc("sodium", "Recall", "What happens when voltage-gated sodium channels open during depolarisation?", 0,
        "Sodium enters the cell.",
        [["Sodium leaves the cell.", "Sodium enters during depolarisation."],
         ["Potassium enters the cell.", "Potassium leaving contributes to repolarisation."],
         ["Calcium leaves the cell.", "Calcium entry happens at the presynaptic terminal."]],
        "Voltage-gated sodium channels open during depolarisation and sodium enters.",
        ["Which ion enters during depolarisation?"], "Go back to the paragraph on channels."),
      mc("potassium", "Recall", "Which movement contributes to repolarisation?", 1,
        "Potassium leaving the cell.",
        [["Sodium leaving the cell through the same channels.", "Potassium leaving contributes to repolarisation."],
         ["Calcium entering the presynaptic terminal.", "Calcium entry triggers neurotransmitter release."],
         ["Neurotransmitter entering the postsynaptic cell.", "Neurotransmitter binds receptors and does not enter."]],
        "Potassium leaving contributes to repolarisation.",
        ["Which ion leaves the cell?"], "Go back to the paragraph on channels.")
    ];

    const synapse = [
      mc("calcium", "Predict", guided.prompt, 0,
        "Less vesicle fusion and less transmitter release.",
        [["The postsynaptic cell must fire more rapidly.", "Less transmitter would make firing less likely."],
         ["Faster diffusion of the transmitter across the cleft.", "Calcium entry does not change the speed of diffusion."],
         ["More vesicles fuse with the presynaptic membrane.", "Less calcium entry would mean less fusion."]],
        guided.explanation, guided.hints, "Go back to the worked example."),
      mc("sequence", "Order", "What does calcium entering the presynaptic terminal lead to?", 3,
        "Vesicle fusion and release of neurotransmitter into the cleft.",
        [["Opening of sodium channels in the postsynaptic cell.", "Receptor binding comes after neurotransmitter release."],
         ["Repolarisation of the presynaptic membrane at once.", "Calcium entry promotes vesicle fusion."],
         ["Breakdown of the vesicles inside the terminal cell.", "Calcium promotes vesicle fusion with the membrane."]],
        "Voltage-gated calcium channels open and calcium ions enter. Calcium promotes vesicle fusion, and neurotransmitter is released into the synaptic cleft.",
        ["What does calcium promote?"], "Go back to the worked example."),
      mc("receptors", "Explain", "Why can the same transmitter excite one cell and inhibit another?", 1,
        "The effect depends on the receptors on the postsynaptic cell.",
        [["The transmitter changes its structure on each trip.", "The effect depends on the receptors, not on a changing transmitter."],
         ["The cleft is a different width at each synapse.", "Width of the cleft does not decide excitation or inhibition."],
         ["Calcium decides whether the cell is excited or not.", "Calcium acts presynaptically. Receptors decide the effect."]],
        "The transmitter diffuses across and binds specific postsynaptic receptors. Depending on the receptors, the effect makes firing more or less likely.",
        ["What does the transmitter bind to?"], "Go back to the worked example.")
    ];

    const threshold = [
      mc("compare", "Calculate", "A cell starts at −65 mV and reaches −58 mV. Threshold is −55 mV. What has happened?", 2,
        "It is closer to threshold but has not fired.",
        [["It has fired, because −58 mV is above −65 mV.", "The cell must reach −55 mV to fire."],
         ["It has moved further from threshold than before.", "−58 mV is closer to −55 mV than −65 mV is."],
         ["It cannot fire again, because it moved from start.", "The cell can still fire if it reaches threshold."]],
        "More excitation or less inhibition can each bring the trigger zone closer to threshold. In both examples −58 mV is below the threshold of −55 mV, so the neurone has not fired.",
        ["Compare −58 mV with −55 mV."], "Go back to the threshold example."),
      mc("weak", "Predict", followup.prompt, 1,
        "Firing may be more likely, but reaching threshold is uncertain.",
        [["It must fire immediately after losing the input.", "Less inhibition does not guarantee that threshold is reached."],
         ["Less inhibition always makes an action potential less likely.", "Less inhibition tends to make firing more likely."],
         ["It cannot fire because the excitation is weak.", "The cell might still reach threshold with other inputs."]],
        followup.explanation || "Less inhibition can make firing more likely, but the combined inputs still have to reach threshold.",
        followup.hints, "Go back to the threshold example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "channels", heading: "Ion movements in an action potential", media: "neuron-action-potential", paragraphs: [lesson.explain[0]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "channels", heading: "Name the ion movements", reteachInput: "channels", qs: channels },
      { type: "input", key: "synapse", heading: "Crossing a chemical synapse", review: [1, 2, 3, 4, 5], paragraphs: lesson.model.slice(0, 5), figures: () => flat(lesson.modelDiagrams, [0]), visual: true },
      { type: "set", id: "synapse", heading: "Predict a synaptic change", reteachInput: "synapse", qs: synapse },
      { type: "input", key: "threshold", heading: "Excitation, inhibition and threshold", review: [6], paragraphs: [lesson.model[5]], table: true, focus: lesson.focusCells[5], figures: () => flat(lesson.modelDiagrams, [5]) },
      { type: "set", id: "threshold", heading: "Compare with threshold", reteachInput: "threshold", qs: threshold },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 nociception and pain
  (function () {
    const k = kit.begin("f176/a3");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what the CNS does with the nociceptive input. Then say what else can change the experience, so similar input need not give identical pain.";

    const pre = mc("pre", "", "What is a receptor?", 0,
      "A cell or structure that detects a stimulus.",
      [["A cell or structure that carries out a response.", "That describes an effector."],
       ["A cell or structure that stores genetic material.", "A receptor detects stimuli."],
       ["A cell or structure that releases a hormone.", "That describes an endocrine gland."]],
      "A receptor detects a stimulus. An effector carries out a response.",
      ["Does a receptor detect or respond?"], "Read the opening question and its answer.");

    const terms = [
      mc("nociceptor", "Recall", "What do nociceptors detect?", 1,
        "Potentially damaging stimuli.",
        [["Changes in the concentration of blood glucose.", "Nociceptors detect potentially damaging stimuli."],
         ["The position of the limbs during movement.", "Nociceptors detect potentially damaging stimuli."],
         ["Pain itself, as an experience in the brain.", "Pain is an experience shaped by processing."]],
        "Nociceptors detect potentially damaging stimuli.",
        ["What does a nociceptor respond to?"], "Go back to the paragraph on nociception."),
      mc("nociception", "Recall", "What is nociception?", 3,
        "The neural encoding and processing of such stimuli.",
        [["The experience of pain shaped by context.", "That describes pain, not nociception."],
         ["The movement of a muscle away from a stimulus.", "That describes a withdrawal reflex."],
         ["The release of a hormone after damage to tissue.", "Nociception is neural, not hormonal."]],
        "Nociception is the neural encoding and processing of potentially damaging stimuli. Pain is an experience shaped by processing, context and other influences.",
        ["Is nociception an experience or neural processing?"], "Go back to the paragraph on nociception."),
      mc("reflex", "Interpret", guided.prompt, 0,
        "A spinal pathway can organise withdrawal before any report.",
        [["The muscles detected pain without any need for a neural pathway.", "A withdrawal needs a neural pathway."],
         ["The nociceptors cannot have acted before the person’s report.", "Nociceptors must have acted to start withdrawal."],
         ["Pain is always felt before any movement can possibly begin.", "A withdrawal can start before a conscious report."]],
        guided.explanation, guided.hints, "Go back to the worked example.")
    ];

    const experience = [
      mc("two-routes", "Interpret", "A hot object activates nociceptors. What follows in the model?", 2,
        "A withdrawal reflex, with signals also reaching the brain.",
        [["A withdrawal reflex only, with no signal reaching the brain at all.", "Signals also travel to brain regions."],
         ["Pain in the brain only, with no withdrawal reflex at all.", "A withdrawal reflex can occur at the same time."],
         ["A hormone response only, with no neural signals involved.", "Signals travel into the CNS along neurones."]],
        "A hot object activates nociceptors and signals travel into the CNS. A withdrawal reflex can occur while signals also travel to brain regions involved in the experience of pain.",
        ["How many routes can the signal take?"], "Go back to the worked example."),
      mc("context", "Evaluate", "Which statement about pain and nociception is justified?", 1,
        "Pain is shaped by processing and context, not only by the input.",
        [["Pain is identical to the signal in a nociceptor.", "Pain is shaped by processing and context."],
         ["Nociception always produces the same pain in everyone.", "Similar input does not guarantee identical experiences."],
         ["Pain can only occur when nociceptors are active.", "Pain is an experience, and nociception is a separate process."]],
        "Pain is an experience shaped by processing, context and other influences.",
        ["Is pain the same as the input?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "terms", heading: "Nociception and pain", paragraphs: [lesson.explain[0]] },
      { type: "set", id: "terms", heading: "Separate the terms", reteachInput: "terms", qs: terms },
      { type: "input", key: "worked", heading: "A hot object", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "worked", heading: "Check the lesson", reteachInput: "worked", qs: experience },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
  // ------------------------------------------------------------ a4 nervous tissue change and function
  (function () {
    const k = kit.begin("f176/a4");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say which pathways carry movement and which carry sensation. Then say how one injury can affect more than one pathway.";

    const pre = mc("pre", "", "What does a motor neurone do?", 2,
      "Carries instructions from the CNS to a muscle or gland.",
      [["Carries signals from a receptor to the CNS.", "That describes a sensory neurone."],
       ["Detects a stimulus such as heat at the skin.", "That describes a receptor."],
       ["Releases hormones into the bloodstream directly.", "That describes an endocrine gland."]],
      "Motor neurones carry instructions from the CNS to effectors such as muscles.",
      ["Which direction does a motor signal travel?"], "Read the opening question and its answer.");

    const symptoms = [
      mc("depends", "Recall", "What do symptoms depend on?", 0,
        "Which structures and pathways are affected.",
        [["Only the size of the person’s body.", "Body size is not what decides which symptoms appear."],
         ["Only the time of day when they are noticed.", "Time of day does not decide which symptoms appear."],
         ["Only the age of the person at the time.", "Age alone does not decide which symptoms appear."]],
        "Symptoms depend on which structures and pathways are affected.",
        ["What is damaged or interrupted?"], "Go back to the paragraph on symptoms."),
      mc("several", "Interpret", "Two people have similar symptoms. What can you conclude about the cause?", 3,
        "Similar symptoms can have several causes, so more is needed.",
        [["They must have the same injury in the same brain region.", "Similar symptoms can come from injuries in different regions."],
         ["They must have the same underlying disease process in both.", "Different processes can produce very similar symptoms."],
         ["Neither of them can have a nervous system injury at all.", "A nervous-system change can still explain symptoms."]],
        "Similar symptoms can have several causes. Anatomical and functional evidence answer different questions.",
        ["Does one symptom point to one cause?"], "Go back to the paragraph on symptoms."),
      mc("muscle", "Explain", guided.prompt, 0,
        "An interrupted motor pathway can reduce activation of the muscle.",
        [["Every muscle fibre must have been destroyed by injury.", "A nervous-system injury need not damage the muscle itself."],
         ["The muscle can no longer have sensory input anywhere.", "The effect is on the motor pathway activating the muscle."],
         ["The muscle fibres are always replaced by neural tissue.", "The muscle tissue is not changed into neural tissue."]],
        guided.explanation, guided.hints, "Go back to the paragraph on symptoms.")
    ];

    const scan = [
      mc("scan", "Interpret", "A scan shows an injury near the cerebellum. Which difficulty is consistent with it?", 1,
        "A coordination difficulty, since circuits there may be interrupted.",
        [["A difficulty detecting heat, because skin receptors were damaged.", "Skin receptors are not in the cerebellum, which coordinates movement."],
         ["A difficulty digesting food, because the gut was damaged.", "The gut is not affected by an injury near the cerebellum."],
         ["A difficulty seeing colours, because the retina was damaged.", "The retina is not in the cerebellum, which coordinates movement."]],
        "A coordination difficulty is consistent with interruption of circuits involving that region.",
        ["What does the cerebellum do?"], "Go back to the worked example."),
      mc("limit", "Evaluate", "Why is a scan finding alone not enough to explain a symptom?", 2,
        "Other structures and causes still need to be considered.",
        [["Scans cannot show any of the structures in the brain.", "A scan can show anatomy near a region."],
         ["The symptom must come from some different organ entirely.", "The scan finding may well be related."],
         ["Scans are always wrong about which region is involved.", "A scan is useful evidence but not the only evidence."]],
        "A coordination difficulty is consistent with interruption of circuits involving that region. Other structures and causes still need to be considered.",
        ["Does one finding rule out every other cause?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "symptoms", heading: "Symptoms and pathways", paragraphs: [lesson.explain[0]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "symptoms", heading: "Link change to function", reteachInput: "symptoms", qs: symptoms },
      { type: "input", key: "scan", heading: "Worked example: an injury near the cerebellum", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "scan", heading: "Interpret the scan", reteachInput: "scan", qs: scan },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a5 choosing an investigation
  (function () {
    const k = kit.begin("f176/a5");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "State what kind of evidence the aim needs: detailed soft-tissue structure. Then say what each of EEG, CT and structural MRI provides.";

    const pre = mc("pre", "", "What is an X-ray image used to show?", 3,
      "Dense structures such as bone, which absorb X-rays.",
      [["The electrical activity of cells in the brain.", "An X-ray does not record electrical activity."],
       ["The concentration of glucose in the blood.", "An X-ray does not measure chemical concentrations."],
       ["The movement of blood through the heart muscle.", "A plain X-ray does not show blood movement."]],
      "X-rays pass through soft tissue more easily than bone, so dense structures show clearly.",
      ["Which tissue absorbs X-rays most?"], "Read the opening question and its answer.");

    const methods = [
      mc("eeg", "Recall", "What does EEG record?", 1,
        "Changes in electrical activity at the scalp.",
        [["Images of soft tissue using magnetic fields.", "That describes MRI, which uses magnetic fields."],
         ["Cross-sectional images made using X-rays.", "That describes CT, which uses X-rays."],
         ["The concentration of ions inside nerve cells.", "EEG records activity at the scalp."]],
        "Electroencephalography (EEG) records changes in electrical activity at the scalp.",
        ["What does EEG stand for?"], "Go back to the paragraph on investigations."),
      mc("mri", "Recall", "What can MRI produce?", 2,
        "Anatomical images that can distinguish soft tissues.",
        [["A trace of electrical activity over time.", "That describes EEG, which records electrical activity."],
         ["Cross-sectional images made using X-rays.", "That describes CT, which uses X-rays."],
         ["Images of bone only, without any soft tissue.", "MRI can distinguish soft tissues."]],
        "MRI produces anatomical images and can distinguish soft tissues.",
        ["Which method is best for soft tissue?"], "Go back to the paragraph on investigations."),
      mc("ct", "Recall", guided.prompt, 2,
        "CT.",
        [["EEG, which records electrical activity at the scalp.", "EEG does not use X-rays."],
         ["MRI, which uses magnetic fields and radio waves.", "MRI does not use ionising X-rays."],
         ["A plain photograph taken of the surface of the scalp.", "A photograph does not use X-rays."]],
        guided.explanation, guided.hints, "Go back to the paragraph on investigations.")
    ];

    const choose = [
      mc("time", "Apply", "A team wants to follow changes over milliseconds. Which method fits?", 0,
        "EEG, which provides a time-varying signal.",
        [["CT, which provides cross-sectional anatomy.", "CT addresses anatomy, not changes over milliseconds."],
         ["Structural MRI, which provides anatomical images.", "Structural MRI addresses anatomy, not millisecond changes."],
         ["A single scan, which provides one still image.", "A single still image does not follow changes over time."]],
        "To examine changes over milliseconds, look for a method that records activity over time. EEG provides a time-varying signal.",
        ["Which method gives a signal over time?"], "Go back to the worked example."),
      mc("fracture", "Apply", "A question concerns the edge of a skull fracture. Which evidence suits it?", 1,
        "Structural evidence, because the question is about anatomy.",
        [["An electrical recording, because fractures are electrical.", "A fracture is structural, so a recording does not suit it."],
         ["A signal over time, because fractures change quickly.", "The question concerns structure, not change over time."],
         ["No evidence, because fractures cannot be imaged.", "Structural imaging can show a fracture."]],
        "Structural MRI and CT address anatomy. A question about the edge of a skull fracture calls for structural evidence rather than an electrical recording.",
        ["Is the question about structure or activity?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "methods", table: true, heading: "EEG, MRI and CT", paragraphs: [lesson.explain[0]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "methods", heading: "Name each method", reteachInput: "methods", qs: methods },
      { type: "input", key: "choose", heading: "Match the method to the evidence", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "choose", heading: "Choose a method", reteachInput: "choose", qs: choose },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
