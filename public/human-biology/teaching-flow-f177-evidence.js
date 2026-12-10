/* F177 drug action and evidence lessons (a1, a2 and a3) as one page that alternates teaching and
   questions. Only the opening check is GCSE level. New questions are drafts for teacher review. */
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

  // ------------------------------------------------------------ a1 agonists and antagonists
  (function () {
    const k = kit.begin("f177/a1");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what the natural signal does at this receptor. Then say what a competitive antagonist does to activation by that signal, and what changes in secretion.";

    const pre = mc("pre", "", "What is a receptor?", 1,
      "A molecule that binds a specific signal and starts a response.",
      [["A molecule that is made when a response has finished.", "A receptor binds a signal. It is not a finished product."],
       ["A molecule that digests the signal once it has arrived.", "A receptor binds a signal and does not digest it."],
       ["A molecule that carries every signal around the blood.", "A receptor binds a specific signal at a target cell."]],
      "A receptor binds a specific signal, such as a hormone or neurotransmitter, and starts a response in the target cell.",
      ["Does a receptor bind a signal or carry it?"], "Read the opening question and its answer.");

    const terms = [
      mc("agonist", "Recall", guided.prompt, 1,
        "It activates the receptor after binding.",
        [["It blocks binding without activating the receptor.", "That describes an antagonist."],
         ["It never needs to interact with its target at all.", "An agonist has to bind its receptor to act."],
         ["It reduces activation caused by another agonist.", "That describes an antagonist."]],
        guided.explanation, guided.hints, "Go back to the paragraph on agonists."),
      mc("antagonist", "Recall", "What does an antagonist do?", 2,
        "It binds and reduces activation by an agonist, without activating it.",
        [["It binds and activates the receptor in the same way as before.", "That describes an agonist."],
         ["It destroys the receptor so that it cannot ever be used again.", "An antagonist binds and does not destroy the receptor."],
         ["It increases the amount of agonist that is released by cells.", "An antagonist reduces activation by an agonist."]],
        "An antagonist binds and reduces activation by an agonist without activating the receptor itself.",
        ["Does it switch the receptor on or block it?"], "Go back to the paragraph on agonists.")
    ];

    const model = [
      mc("fall", "Predict", "A receptor increases secretion when activated. A competitive antagonist is added. What may happen at a given agonist concentration?", 0,
        "Fewer receptors may be activated and secretion may fall.",
        [["More receptors may be activated and secretion may rise.", "The antagonist occupies binding sites and reduces activation."],
         ["The agonist may be changed into a different molecule.", "A competitive antagonist occupies the binding site."],
         ["The same number of receptors are activated regardless.", "Occupied sites mean fewer receptors can be activated."]],
        "A competitive antagonist occupies the binding site. At a given agonist concentration, fewer receptors may be activated and secretion may fall.",
        ["What does the antagonist occupy?"], "Go back to the worked example."),
      mc("site", "Interpret", "Why is the antagonist described as competitive?", 3,
        "It competes with the agonist for the same binding site.",
        [["It competes with the agonist for the same food supply.", "Competition is for the binding site on the receptor."],
         ["It competes with the receptor for the same location.", "The competition is between the antagonist and the agonist."],
         ["It competes with other antagonists to activate the cell.", "An antagonist does not activate the cell."]],
        "A competitive antagonist occupies the binding site, so it competes with the agonist for it.",
        ["What are the two molecules competing for?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "terms", heading: "Agonists and antagonists", paragraphs: [lesson.explain[0]] },
      { type: "set", id: "terms", heading: "Separate the two terms", reteachInput: "terms", qs: terms },
      { type: "input", key: "model", heading: "A competitive antagonist at a receptor", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "model", heading: "Predict the effect on secretion", reteachInput: "model", qs: model },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a2 uncontrolled observation and trials
  (function () {
    const k = kit.begin("f177/a2");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Work out each group’s proportion who improved. Then say what random allocation does, and what blinding the assessor adds that random allocation does not.";

    const pre = mc("pre", "", "What does a comparison group show?", 2,
      "What might have happened without the treatment.",
      [["How much the treatment cost for each of the participants.", "A comparison group is used to estimate what would have happened otherwise."],
       ["Which participants were most willing to take the treatment offered.", "A comparison group is about outcomes without the treatment."],
       ["Whether the treatment is safe for every possible person who takes it.", "A comparison group does not establish safety for everyone."]],
      "A comparison group helps estimate what might have happened under otherwise similar conditions without the intervention being studied.",
      ["What would happen without the treatment?"], "Read the opening question and its answer.");

    const design = [
      mc("random", "Recall", "What does randomisation do?", 0,
        "Allocates people to groups by chance.",
        [["Hides the group from the person assessing improvement.", "That describes blinding."],
         ["Makes sure that every participant improves in the trial.", "Randomisation does not control the outcome."],
         ["Gives all participants the same medicine at once.", "Randomisation allocates people to different groups."]],
        "Randomisation allocates people to groups by chance.",
        ["Who decides which group someone joins?"], "Go back to the paragraph on trials."),
      mc("blind", "Recall", "What can blinding reduce?", 1,
        "Biases that arise from knowing the allocation.",
        [["Differences that arise when groups are allocated by chance.", "That is the role of random allocation."],
         ["The number of people needed in each of the groups.", "Blinding does not change the size of the groups."],
         ["The time taken for the medicine to take effect.", "Blinding does not change how the medicine acts."]],
        "Blinding can reduce biases due to knowing the allocation.",
        ["Who is unaware of the group?"], "Go back to the paragraph on trials."),
      mc("rating", "Apply", guided.prompt, 2,
        "Keep the investigator unaware of each participant’s group.",
        [["Allocate participants to the groups by chance.", "Random allocation reduces differences between groups, not rating bias."],
         ["Measure more participants using the same rating process.", "More participants does not stop knowledge of the group influencing a rating."],
         ["Give every participant the same rating scale to use.", "A shared scale does not stop knowledge of group influencing a rating."]],
        guided.explanation, guided.hints, "Go back to the paragraph on trials.")
    ];

    const worked = [
      mc("uncontrolled", "Evaluate", "Eight of twelve people improved after trying a fictional medicine, with no comparison group. What follows?", 3,
        "It does not identify the cause, since some may have improved anyway.",
        [["The medicine must have caused the improvement of all eight people.", "Without a comparison group, the cause is not identified."],
         ["The medicine must have had no effect on any of the twelve of them.", "The result does not show that the medicine had no effect."],
         ["The medicine is safe, since twelve people tried it without problems.", "A small uncontrolled group says little about safety."]],
        "We cannot see how many would have improved anyway, so this alone does not identify the cause.",
        ["How many would have improved without it?"], "Go back to the first worked example."),
      mc("trial", "Interpret", "In the trial, 15 of 24 improve with the medicine and 11 of 24 in the comparison group. What does the comparison show?", 1,
        "People can improve without the medicine, so the gain is smaller.",
        [["Nobody improves without the medicine in the trial at all.", "Eleven of twenty-four in the comparison group improved."],
         ["The medicine caused every one of the 15 improvements seen.", "Some of the 15 would have improved without it."],
         ["The two groups must have been exactly the same at the start of the trial.", "In a small trial, groups can differ by chance."]],
        "The comparison shows that people can improve without the medicine. Random allocation reduces systematic differences between groups at the start.",
        ["How many improved in the comparison group?"], "Go back to the trial example."),
      mc("limits", "Evaluate", "What does one week of follow-up tell us about rare or delayed harms?", 2,
        "Little, since rare or delayed harms may not have appeared.",
        [["That there are none, because none were noticed in the week.", "A short small study cannot rule out rare or delayed harms."],
         ["That they are certain to happen in a much longer study.", "The result does not show that harms will occur."],
         ["That harms are impossible for anyone who is in a blinded trial.", "Blinding does not prevent harms."]],
        "The difference supports possible short-term benefit, but the small groups leave uncertainty. A week of follow-up tells us little about rare or delayed harms.",
        ["How long was the follow-up?"], "Go back to the trial example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "design", heading: "Comparison groups, randomisation and blinding", paragraphs: [lesson.explain[0]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "design", heading: "Name the features of a trial", reteachInput: "design", qs: design },
      { type: "input", key: "worked", table: true, heading: "Worked example: an uncontrolled observation and a trial", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "worked", heading: "Compare the two kinds of evidence", reteachInput: "worked", qs: worked },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 preclinical, clinical and post-market evidence
  (function () {
    const k = kit.begin("f177/a3");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what the raw counts show about the reports. Then name what you need to know about the people exposed and the time observed before comparing how often each event occurs.";

    const pre = mc("pre", "", "What is a comparison group for?", 0,
      "It gives a reference for what might have happened otherwise.",
      [["It makes sure that the intervention works for each and every person.", "A comparison group gives a reference. It does not make an intervention work."],
       ["It increases the number of people who receive the medicine being tested.", "A comparison group does not receive the intervention being studied."],
       ["It removes the need to measure any outcome in either of the groups.", "Outcomes are still measured in each of the groups."]],
      "A comparison group supplies a reference for what might have happened without the intervention.",
      ["What does it give you to compare with?"], "Read the opening question and its answer.");

    const stages = [
      mc("preclinical", "Recall", "What can preclinical evidence establish?", 1,
        "A biological effect in a model, which can justify further research.",
        [["Benefit in patients, since the model effect is seen.", "A biological effect in a model does not establish benefit in patients."],
         ["Safety in every patient, since the model effect is seen.", "Preclinical evidence does not establish safety in patients."],
         ["Uncommon harms in later wider use of the medicine.", "Later surveillance can flag such harms. Preclinical studies do not."]],
        "A biological effect in a model can justify further research. It does not establish benefit in patients.",
        ["Are the studies done in people yet?"], "Go back to the paragraph on preclinical evidence."),
      mc("clinical", "Recall", "What do clinical studies address?", 3,
        "Safety and effectiveness in people under specified conditions.",
        [["Biological activity in a dish under study conditions.", "That describes preclinical evidence."],
         ["Reports of uncommon harms in wider use of the medicine.", "That describes later surveillance."],
         ["Whether the medicine works for every future patient.", "Clinical studies cover people under specified conditions."]],
        "Clinical studies address safety and effectiveness in people under specified conditions.",
        ["Who are the participants in a clinical study?"], "Go back to the paragraph on clinical studies."),
      mc("rare", "Evaluate", guided.prompt, 2,
        "No cases were seen, and the study has limited power to detect rare effects.",
        [["The side effect is impossible, since no case was seen in the study.", "A study of twenty people cannot show that an effect is impossible."],
         ["Everyone would have the effect after a longer trial.", "The result does not show that everyone would have it."],
         ["The medicine is safe for everyone in the wider population of patients.", "A small study does not establish safety for everyone."]],
        guided.explanation, guided.hints, "Go back to the paragraph on clinical studies.")
    ];

    const surveillance = [
      mc("model", "Interpret", "A model result shows biological activity under study conditions. What can it not show?", 0,
        "Whether patients would improve.",
        [["Whether any biological activity occurs at all.", "The model result does show biological activity."],
         ["Whether the study conditions were set out clearly.", "That is not what a model result fails to show."],
         ["Whether an effect can occur in a laboratory dish.", "A model result can show an effect under study conditions."]],
        "The model result shows biological activity under study conditions. It cannot show whether patients would improve.",
        ["Does a result in a model tell you about patients?"], "Go back to the worked example."),
      mc("signal", "Interpret", "A report after wider use raises a signal. What should investigators do next?", 1,
        "Check timing, other causes and frequency in comparison records.",
        [["Conclude that the medicine caused the problem at once, without any checks.", "A report alone does not establish causation."],
         ["Ignore the report, since the earlier trial found no problem at all.", "A trial of limited size may miss uncommon harms."],
         ["Stop recording reports until a larger trial has been completed.", "Reports are what allow signals to be investigated."]],
        "A report after wider use can raise a signal. Investigators check timing, other possible causes and the frequency in suitable comparison records before drawing a causal conclusion.",
        ["Does a single report prove a cause?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "stages", table: true, heading: "What each stage of evidence can establish", paragraphs: [lesson.explain[0], lesson.explain[1]], figures: () => flat(lesson.explainDiagrams, [0, 1]) },
      { type: "set", id: "stages", heading: "Match the evidence to its limits", reteachInput: "stages", qs: stages },
      { type: "input", key: "worked", heading: "Worked example: a model, a trial and a report", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "worked", heading: "Interpret each kind of record", reteachInput: "worked", qs: surveillance },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
