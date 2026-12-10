/* F170 1.2.1 "Tissue, organ and system" as one page that alternates input and questions. Only
   the opening check is GCSE level; every later question needs the specification content or a
   Level 3 use of it (progression standard, section 6). Two sentences of teaching are new, so
   that the questions can ask for linked reasoning: an organ contains several tissues, and the
   output of the heart depends on both rate and volume per beat. They are drafts for teacher review.
   Saved answers are keyed by the explicit ids below. */
(function () {
  "use strict";
  const lesson = window.KeystoneHumanLessons?.["f170/1.2.1"];
  const T = window.KeystoneHumanTeaching;
  if (!lesson || !T) return;
  const choice = (id, label, prompt, answer, options, explanation, hints, reteach) =>
    Object.assign(T.choice(prompt, answer, options, explanation, hints), {id, label, reteach});
  const reteachTissue = lesson.activate[1];
  const levels = lesson.explain[0];
  const method = lesson.explain[1];

  const pre = choice("pre", "", "What makes a group of cells a tissue?", 0,
    [["Related cells that work together to carry out a function.", ""],
     ["They are any group of cells that lie in the same organ.", "A tissue has a shared function. An organ contains several tissues."],
     ["They all contain identical genes, whatever their job.", "Almost all cells in an organism carry the same genes, whatever tissue they are in."],
     ["They are all supplied by the same blood vessel.", "A shared blood supply does not make cells a tissue. A shared function does."]],
    "Cells in a tissue work together for a particular function. A tissue may contain more than one cell type.",
    ["Think about what the cells do together."], reteachTissue);

  const levelRow = choice("lev-row", "Recall", "Which row places each structure at the correct level of organisation?", 0,
    [["Ventricular muscle: tissue. Heart: organ. Circulatory system: organ system.", ""],
     ["Ventricular muscle: organ. Heart: tissue. Circulatory system: organ system.", "Ventricular muscle is a tissue of many cells. The heart contains several tissues, so it is an organ."],
     ["Cardiac muscle cell: tissue. Heart: organ. Blood vessels: organ system.", "One cell is not a tissue. Tissues are made of many cells that work together."],
     ["Ventricular muscle: tissue. Heart: organ system. Circulatory system: organism.", "The heart is an organ. Organs cooperate in an organ system such as the circulatory system."]],
    "Cells form a tissue, several tissues form an organ, and organs that cooperate form an organ system. Ventricular muscle is a tissue, the heart is an organ and the circulatory system is an organ system.",
    ["Start with the smallest structure and work upwards."],
    "Read the first paragraph and follow the diagram from the cell upwards.");

  const trace = [
    choice("trace-method", "Strategy", "A tissue is damaged. Which order of steps best leads to an explanation of the effect on a system?", 2,
      [["State the effect on the system, then work back to a tissue that could cause it.", "That works backwards and may assume the cause. Start with what the affected tissue normally does."],
       ["Name the cells in the tissue, then describe the structure of each one.", "Describing the cells does not link the damage to the organ or the system. Link the tissue's job to the organ."],
       ["State the tissue's job, then the change in the organ, then the effect on the system.", ""],
       ["Name the damaged organ, then list every system in the body that it touches.", "Listing every system does not explain a particular effect. Trace the effect from the tissue's job."]],
      "Start with the job of the affected tissue. Then say what changes in the organ, and finally what that means for the system the organ belongs to.",
      ["Which step must come first, so that the rest of the explanation has something to follow?"],
      "Read the second paragraph about explaining the effect of damage."),
    choice("trace-heart", "Apply", "A large area of ventricular muscle is damaged and contracts less effectively. Heart rate and other factors stay the same. Which statement correctly links the levels?", 1,
      [["The ventricle ejects less blood per beat, but the system delivers the same blood each minute because the rate is unchanged.", "Output each minute depends on the rate and the volume per beat. With the same rate, a smaller volume per beat gives a smaller output."],
       ["The ventricle ejects less blood per beat, so the circulatory system delivers less blood each minute.", ""],
       ["The ventricle ejects more blood per beat to compensate, so output each minute is unchanged.", "Damaged muscle contracts less effectively, so it cannot eject more per beat."],
       ["Only the ventricle is affected, because the other organs of the circulatory system are unchanged.", "The heart is part of the circulatory system. A lower output affects the delivery of blood by the whole system."]],
      "The damaged muscle contracts less effectively, so the ventricle ejects less blood per beat. With the heart rate unchanged, the circulatory system delivers less blood each minute.",
      ["Name the job of the muscle first, then follow the change upwards."],
      "Go back to the second paragraph and the diagram of the damaged ventricle."),
    choice("trace-rate", "Link", "After the damage, the heart rate rises. Which statement is correct?", 3,
      [["Output each minute cannot change, because the damage is in the muscle and not in the rate.", "Output depends on the rate as well as the volume per beat, so a higher rate can change it."],
       ["Output each minute is always fully restored.", "Whether it is restored depends on how far the volume per beat has fallen and how far the rate can rise."],
       ["The volume per beat returns to normal, because the damaged area is replaced.", "A faster rate does not repair muscle. The damaged region still contracts less effectively."],
       ["Output each minute can be partly restored, because it depends on the rate as well as the volume per beat.", ""]],
      "Output each minute depends on both the rate and the volume ejected per beat. A higher rate can offset some of the fall in volume per beat, but it does not repair the damaged muscle.",
      ["What two things decide the output of the heart each minute?"],
      "Read the sentence about rate and volume per beat in the second paragraph."),
    choice("trace-gut", "Transfer", "A region of small-intestine epithelium loses many of its microvilli. Which chain traces the effect from tissue to system?", 0,
      [["Less membrane for absorption, so slower absorption in the small intestine, so less nutrient reaches the blood.", ""],
       ["Less membrane for absorption, so the stomach muscle cannot contract, so digestion stops.", "Stomach muscle is not affected by a change in the intestinal lining. Follow the affected tissue first."],
       ["Less membrane for absorption, so absorption speeds up, because fewer cells are in the way.", "Fewer microvilli reduce the membrane area available, so absorption cannot speed up."],
       ["Less membrane for absorption, so the liver stops making digestive enzymes, so digestion stops.", "The change is in the small-intestine lining. Ask what crosses that lining."]],
      "Microvilli increase the membrane area for absorption. With fewer of them, less digested nutrient crosses into the blood, which reduces what the digestive system delivers.",
      ["Identify the normal role of the surface facing the gut contents."],
      "Go back to the method paragraph. Start with what the tissue normally does.")
  ];

  // Word help as in the earlier version of this lesson: epithelium is shown freely, microvilli counts as help.
  trace[3].wordHelp = { incidental: ["aaq-epithelium"], targets: ["aaq-microvilli"] };

  const recap = choice("recap-claim", "Evaluate", "A student claims that damage to a tissue always has the same effect on the whole system. Which response is best?", 0,
    [["Disagree: the effect depends on the tissue's job, how much is damaged and whether other changes compensate.", ""],
     ["Agree: all tissues contribute equally to the job of their organ, so any damage has the same effect.", "Tissues have different jobs, so losing different tissues has different effects."],
     ["Agree: an organ system always fails when any one of its tissues is damaged.", "A small area of damage may have little effect, or other changes may compensate."],
     ["Disagree: damage to a tissue never affects a system, because each organ works independently.", "Organs cooperate in a system, so damage to a tissue can change what the system delivers."]],
    "The effect on a system depends on what the damaged tissue does, how much of it is damaged and whether other changes, such as a faster heart rate, offset the loss.",
    ["Compare the heart example with the intestine example."],
    "Go back to the method paragraph and the two examples you have traced.");

  const apply = lesson.apply;
  apply.reteach = "Start with what cilia normally do to mucus. Then say what changes in the airway, and what that means for infection.";

  lesson.flow = [
    {type: "ask", id: "pre", heading: "Check your prior understanding", q: pre},
    {type: "input", key: "levels", heading: "Levels of organisation", paragraphs: [
      levels, "An organ contains more than one tissue. The wall of the heart, for example, includes cardiac muscle, connective tissue and a lining of epithelium."
    ], figures: () => lesson.explainDiagrams?.[0] || []},
    {type: "ask", id: "lev-row", q: levelRow},
    {type: "input", key: "method", heading: "Tracing damage upwards", paragraphs: [
      method, "The output of the heart each minute depends on its rate and on the volume ejected per beat. A change in one can partly offset a change in the other."
    ], figures: () => lesson.explainDiagrams?.[1] || []},
    {type: "set", id: "trace", heading: "Trace damage from tissue to system", reteachInput: "method", qs: trace},
    {type: "ask", id: "recap-claim", heading: "Check the lesson", q: recap},
    {type: "ask", id: "apply", heading: "Try it yourself", q: apply}
  ];
  delete lesson.activate;
  lesson.skipModelTeachingDiagram = true;
})();
