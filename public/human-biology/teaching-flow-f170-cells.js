/* F170 focused cell lessons as one page that alternates teaching and questions: 1.1.1.surfaces,
   1.1.1.signals, 1.1.1.muscle, 1.1.3.evidence, 1.1.5.meiosis and 1.1.2.counting. Only the opening
   check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), []);

  // ------------------------------------------------------------ 1.1.1.surfaces
  (function () {
    const k = kit.begin("f170/1.1.1.surfaces");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Find the surface that faces the space. Then say what the preparation can no longer do, in each case, before you compare the two.";

    const pre = mc("pre", "", "Why does a larger surface area help a cell to absorb substances?", 1,
      "There is more membrane for substances to cross.",
      [["The cell is heavier, so substances sink in.", "Weight has no effect on how substances cross a membrane."],
       ["Substances must travel a longer distance.", "A larger area does not lengthen the path across the membrane."],
       ["Substances are less able to leave again.", "Surface area does not trap substances inside."]],
      "A larger surface area gives more membrane, so more of a substance can cross at one time.",
      ["Think about how much membrane is available for crossing."], "Read the paragraph about microvilli.");

    const path = mc("path", "Apply", "Two linings have equal area. Oxygen crosses one flattened cell layer faster than several layers. Which feature explains this?", 2,
      "A single layer gives a shorter diffusion path.",
      [["More cilia beat oxygen into the blood.", "Cilia move material along a surface. They do not drive oxygen across it."],
       ["A longer path lets more oxygen enter per second.", "A longer path slows diffusion, so less oxygen crosses per second."],
       ["A thicker wall holds oxygen until it can cross.", "A thicker barrier slows crossing and does not store oxygen."]],
      "The areas are equal, so area does not explain the difference. A single flattened layer gives a shorter diffusion path.",
      ["Equal area removes one possible explanation. What is left?"], "Read the sentence about a single thin layer.");

    const set1 = [
      mc("pump-block", "Predict", "A drug stops the mitochondria in a renal tubule cell releasing energy. The microvilli are unchanged. What is most likely to happen to glucose reabsorption?", 0,
        "It falls, because active transport no longer has the energy it needs.",
        [["It is unchanged, because the microvilli still give surface area.", "Surface area alone does not supply energy for active transport."],
         ["It rises, because the cell has more energy to spare.", "The drug stops energy being released, so there is less energy, not more."],
         ["It stops only if the microvilli are removed as well.", "Active transport already stops when the energy is lost. The microvilli are not the reason."]],
        "Reabsorbing glucose uses active transport, which needs energy released by mitochondria. Without that energy, less glucose is reabsorbed even though the microvilli are unchanged.",
        ["What does active transport need, and which organelle releases it?"], "Go back to the table row for the renal tubule."),
      mc("secretory", "Link", "A cell makes large amounts of protein for export. Which feature would you expect to be well developed?", 3,
        "Extensive rough ER with ribosomes attached.",
        [["Many cilia on its exposed surface.", "Cilia move material along a surface. They are not where proteins are made."],
         ["A single flattened layer with a very short path.", "A short diffusion path suits gas exchange, not protein export."],
         ["Smooth ER with no ribosomes at all.", "Smooth ER is mainly involved with lipids and some drugs."]],
        "Ribosomes on rough ER make proteins that are exported, so a cell secreting a lot of protein is expected to have extensive rough ER.",
        ["Where are proteins for secretion made?"], "Go back to the table row for the hepatocyte."),
      mc("cilia-stop", "Predict", "Cilia stop beating in a preparation of tracheal lining. Which consequence follows most directly?", 1,
        "Mucus with trapped particles is not moved along the surface.",
        [["The lining can no longer produce any mucus.", "Mucus comes from secretory cells. The cilia move it along."],
         ["Mucus with trapped particles is moved along faster.", "Without beating cilia there is no movement of the mucus."],
         ["Gas exchange across the lining is reduced.", "The trachea is not the site of gas exchange."]],
        "Cilia in the trachea beat to move mucus and trapped particles towards the throat. Without beating, this movement is lost.",
        ["What do the cilia move?"], "Go back to the row for the trachea and oviduct.")
    ];

    const recap = [
      mc("limits", "Evaluate", "Renal tubule cell A has few microvilli but normal energy release. Cell B has many microvilli but its mitochondria release little energy. Which statement is best supported?", 2,
        "Either cell can reabsorb less, for a different reason.",
        [["Only A is limited, because surface area controls all reabsorption.", "B is also limited: with little energy, active transport slows."],
         ["Only B is limited, because energy controls all reabsorption.", "A is also limited: less membrane surface area means less reabsorption."],
         ["Neither is limited, because each has one useful feature.", "Each has lost one of the two features that reabsorption depends on."]],
        "Reabsorption needs surface area and a supply of energy. A lacks surface area and B lacks energy, so both can reabsorb less, for different reasons.",
        ["What does reabsorption rely on, and which cell lacks what?"], "Go back to the worked steps on the renal tubule."),
      mc("not-all", "Evaluate", "A student says every surface feature of a cell exists to increase absorption. Which example shows this is wrong?", 0,
        "Cilia move material along a surface; they do not absorb.",
        [["Microvilli add membrane area for transport.", "Microvilli do increase absorption, so they do not contradict the claim."],
         ["A thin flattened cell shortens a diffusion path.", "That feature supports exchange, so it does not contradict the claim."],
         ["Rough ER makes proteins for secretion.", "That is not a surface feature of the type described in the claim."]],
        "Cilia beat to move mucus or an oocyte along a surface. That is movement of material, not absorption.",
        ["Which feature has a different job from absorbing?"], "Go back to the first paragraph and the comparison table.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "lumen", heading: "Start at the lumen", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "path", q: path },
      { type: "input", key: "compare", heading: "Matching structure to movement", paragraphs: ["Motile cilia on cells lining the trachea beat together. The cells stay in the lining while mucus travels towards the throat. A sperm cell has a flagellum. Its beating propels the whole cell through fluid."], table: true, afterTable: () => flat(lesson.comparisonFigures, [0, 1, 2, 3, 4]) },
      { type: "set", id: "match", heading: "Use the structure to predict", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "A worked example in the proximal tubule", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 1.1.1.signals
  (function () {
    const k = kit.begin("f170/1.1.1.signals");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Decide which receptor type works in dim light and which in bright light. Then link each to the result before you say what the study cannot show.";

    const pre = mc("pre", "", "What does a sensory neurone do?", 0,
      "Carries impulses from a receptor towards the CNS.",
      [["Carries impulses from the CNS to a muscle.", "That describes a motor neurone."],
       ["Connects two neurones inside the CNS.", "That describes a relay neurone."],
       ["Makes the hormones that control a reflex.", "Neurones carry impulses. Hormones come from glands."]],
      "A sensory neurone carries impulses from a receptor towards the central nervous system.",
      ["Think about the direction the impulse travels."], "Read the paragraph on neurones.");

    const converge = mc("converge", "Link", "Why can many rods converging on one retinal pathway help in dim light but reduce detail?", 2,
      "Small signals add together, but position is less certain.",
      [["Each rod has its own pathway, so signals cannot combine.", "Convergence means several rods share one output."],
       ["Rods respond only to bright light, so detail is lost.", "Rod pathways are sensitive in dim light."],
       ["Signals are blocked unless the light is strong enough.", "Adding the signals is what helps in dim light."]],
      "Several rod signals sum on one output, so faint light is easier to detect. The output cannot tell which rod was stimulated, so spatial detail is lost.",
      ["What happens when several inputs share one output?"], "Read the paragraph on rods and the convergence diagram.");

    const set1 = [
      mc("relay", "Apply", "A branching cell connects two neurones entirely inside the spinal cord. Which evidence supports a relay role?", 0,
        "Its connections link the input to another neurone in the CNS.",
        [["Its branches show that it detects light.", "Branches show connections. They do not show that a cell detects light."],
         ["Every neurone with branches activates muscle directly.", "Only motor neurones end at effectors."],
         ["It carries impulses from a receptor to the CNS.", "That describes a sensory neurone."]],
        "A relay neurone links neurones within the CNS, so connections joining the input pathway to another neurone support that role.",
        ["Where do the connections start and end?"], "Go back to the paragraph on neurones."),
      mc("motor", "Apply", "In a pathway diagram, which feature best identifies a motor neurone?", 1,
        "Its axon is long and ends at an effector.",
        [["Its dendrites collect signals from a receptor.", "That describes the receptor end of a sensory neurone."],
         ["Its axon is short and ends in the CNS.", "A motor neurone carries output out of the CNS to an effector."],
         ["Its processes branch widely within the spinal cord only.", "That describes a relay neurone."]],
        "A motor neurone has branched inputs and a long axon that ends at an effector such as a muscle.",
        ["Where does a motor neurone send its output?"], "Go back to the paragraph on motor neurones.")
    ];

    const recap = [
      mc("dim", "Predict", "A person detects faint white light as well as others but cannot say exactly where it is. Which feature of the retina fits best?", 3,
        "Many rod pathways converge on a shared output.",
        [["Cone types with different wavelength sensitivities.", "Cones support colour in brighter light and do not explain faint-light detection."],
         ["A motor neurone ending at an effector.", "Motor neurones are not part of the retinal pathway being described."],
         ["Myelin speeding conduction along a long axon.", "Myelin affects conduction speed and does not explain this pattern."]],
        "Convergence of many rod signals lets faint light be detected but gives poor information on position.",
        ["Which pathway is sensitive in dim light, and what is lost?"], "Go back to the worked comparison of rods and cones."),
      mc("fovea", "Link", "Why do cone pathways at the centre of the fovea preserve finer detail?", 1,
        "Fewer cones share each output, so position is kept.",
        [["More cones share each output, so signals add up.", "That describes the convergence of rod pathways."],
         ["Cones respond only to dim light, so detail is clearer.", "Cone pathways work in brighter light."],
         ["Cone signals are carried by motor neurones.", "Signals in the retina do not pass along motor neurones."]],
        "When fewer receptors share an output, the pathway keeps information about where light fell, so finer detail can be seen in good light.",
        ["How many inputs share each output?"], "Go back to the last worked step.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "photoreceptors", visual: true, heading: "Rods, cones and the signal they send", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "converge", q: converge },
      { type: "input", key: "neurones", heading: "Neurones that carry the signal on", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "neurones", heading: "Identify the neurone", reteachInput: "neurones", qs: set1 },
      { type: "input", key: "worked", heading: "Following directions, then comparing rods and cones", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 1.1.1.muscle
  (function () {
    const k = kit.begin("f170/1.1.1.muscle");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Separate what the single cell can do from what the junctions do. Then say what a weaker spread of excitation means for how many cells contract together.";

    const pre = mc("pre", "", "What do contractile filaments (protein threads inside the cell) help a muscle cell do?", 2,
      "Help the cell shorten and generate force.",
      [["Store the energy for contraction.", "Energy comes from respiration. The filaments produce movement."],
       ["Carry impulses along the cell membrane.", "Impulses travel along membranes, not along the filaments."],
       ["Join muscle cells to each other.", "Cell junctions hold cells together, not the filaments."]],
      "Contractile filaments help muscle cells shorten and generate force.",
      ["Which cell structures help produce force?"], "Read the opening paragraph.");

    const stripes = mc("stripes", "Apply", "A sample has striations. What further observation most strongly supports cardiac rather than skeletal muscle?", 1,
      "Branched cells join end to end at special joins called intercalated discs.",
      [["It contains contractile filaments.", "Skeletal muscle also contains contractile filaments."],
       ["It shortens when stimulated.", "Both tissue types shorten when stimulated."],
       ["Its cells have several nuclei each.", "Long multinucleate fibres suit skeletal muscle."]],
      "Both tissues are striated and contain contractile filaments. Branched cells joined by intercalated discs point to cardiac muscle.",
      ["Which features are shared, and which are different?"], "Go back to the comparison table.");

    const set1 = [
      mc("ring", "Predict", "A ring of smooth muscle surrounds a narrow tube. The ring shortens all the way round. What happens?", 0,
        "The lumen becomes narrower.",
        [["The lumen becomes wider.", "Shortening around a ring pulls the wall inwards."],
         ["The tube is pulled along its length.", "That describes force along parallel fibres pulling on a tendon."],
         ["Nothing changes, because smooth muscle cannot shorten.", "Smooth muscle contains contractile filaments and can shorten."]],
        "Shortening around the ring makes the ring smaller, so the lumen narrows.",
        ["What happens to a ring when it shortens?"], "Go back to the worked example of the ring of smooth muscle."),
      mc("xy", "Apply", "Strip X has long, parallel, multinucleate fibres attached to a tendon. Strip Y is a band of spindle-shaped cells around a narrow tube. What change would shortening cause?", 1,
        "X pulls along the tendon and Y reduces the lumen diameter.",
        [["X narrows a lumen and Y pulls a tendon.", "The structures are the other way round."],
         ["Only X can shorten, because Y lacks visible stripes.", "Smooth muscle also shortens, with filaments arranged without stripes."],
         ["Both pull on a tendon, because both contain filaments.", "Arrangement decides the direction of force."]],
        "Parallel fibres joined to a tendon pull along the tendon. Spindle cells in a ring around a tube narrow the lumen when they shorten.",
        ["Where does each arrangement apply its force?"], "Go back to the comparison table."),
      mc("no-stripes", "Evaluate", "A student says smooth muscle has no contractile filaments because it shows no stripes. Which response is best?", 3,
        "Disagree: the filaments are arranged differently, without visible bands.",
        [["Agree: stripes show where the proteins are, so none means none.", "Stripes come from how the filaments are arranged."],
         ["Agree: smooth muscle uses different proteins for force.", "Smooth muscle also uses contractile filaments."],
         ["Disagree: smooth muscle has stripes but they are too faint.", "Smooth muscle lacks visible striations."]],
        "The absence of stripes does not mean the cells lack contractile proteins. It reflects how their filaments are organised.",
        ["What causes stripes in a muscle cell?"], "Go back to the worked example.")
    ];

    const recap = [
      mc("gap", "Predict", "In a cardiac strip, gap junctions fail but mechanical junctions hold. Which result is most likely?", 2,
        "Cells stay joined but excitation spreads poorly.",
        [["The cells separate, so none can shorten.", "Mechanical junctions still hold the cells together."],
         ["The cells contract more strongly together.", "Poor spread of excitation would weaken coordination."],
         ["Excitation spreads faster along branches.", "Gap junctions are what let excitation pass between cells."]],
        "Mechanical junctions transmit force and gap junctions let excitation pass between cells. Losing the gap junctions leaves cells joined but poorly coordinated.",
        ["Which junction type spreads excitation?"], "Go back to the row for cardiac muscle."),
      mc("sarcomere", "Link", "Why does a skeletal muscle fibre look banded under a microscope?", 0,
        "Repeating sarcomeres arrange the filaments in a pattern.",
        [["The cell contains several nuclei at regular intervals.", "Nuclei are not what produces the bands."],
         ["Smooth muscle is joined to it in layers.", "The bands are inside the fibre itself."],
         ["It contains cilia that beat in sequence.", "Muscle fibres do not have cilia."]],
        "In skeletal and cardiac muscle, repeating sarcomeres arrange the contractile filaments (made of the proteins actin and myosin) in a regular pattern that appears as bands.",
        ["What repeats along the fibre?"], "Go back to the opening paragraph.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "force", heading: "How muscle cells produce force", explain: [0] },
      { type: "ask", id: "stripes", q: stripes },
      { type: "input", key: "compare", heading: "Three arrangements of contractile cells", table: true },
      { type: "set", id: "arrangement", heading: "Use the arrangement of the cells", reteachInput: "compare", qs: set1 },
      { type: "input", key: "worked", heading: "A ring of smooth muscle", paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply },
      { type: "input", key: "muscle-loss", heading: "Why can a muscle become weaker after disuse?", paragraphs: [
        "When a limb is used much less for several weeks, its skeletal muscle fibres may lose contractile proteins and become thinner. This decrease in fibre size is called atrophy. With fewer filaments working in parallel, the muscle can produce less maximum force.",
        "For example, after several weeks in a leg cast, a person may find climbing a step harder. The thigh muscles must straighten the knee against the weight of the body. With less force available, the same step takes more effort."
      ] },
      { type: "ask", id: "grip-after-disuse", heading: "Explain the change in grip", q: window.KeystoneHumanTeaching.written(
        "After a period of disuse, a person’s forearm muscle fibres are thinner. They can still close their fingers but struggle to hold a heavy shopping bag. Explain both observations.",
        ["Link the smaller fibres to a loss of force-producing material.", "Explain why movement remains possible.", "Relate the reduced maximum grip force to the load."],
        "The fibres still contain actin and myosin, so they can contract and close the fingers. Thinner fibres have less contractile material acting in parallel. The grip can exert enough force to close the fingers without a load, but too little to keep the heavy bag from slipping.",
        ["What can the remaining filaments do? How does the force needed change when the hand has to support a load?"]
      ) }
    ]);
  })();

  // ------------------------------------------------------------ 1.1.3.evidence
  (function () {
    const k = kit.begin("f170/1.1.3.evidence");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.diagrams = [apply.illustration];
    apply.reteach = "Compare the surface of each region: does it have ribosomes along it or not? Then say which product each cell makes and what that product needs.";
    const photoQuestion = lesson.followup;

    const pre = mc("pre", "", "What do ribosomes do in a cell?", 0,
      "Join amino acids to make polypeptides.",
      [["Store the genetic information of the cell.", "DNA in the nucleus stores genetic information."],
       ["Release energy from glucose.", "Mitochondria release energy through respiration."],
       ["Package proteins for secretion.", "The Golgi packages proteins into vesicles."]],
      "Ribosomes join amino acids to make polypeptides.",
      ["Which organelle makes proteins?"], "Read the opening paragraph.");

    const assembly = mc("assembly", "Recall", "Where are ribosomal subunits assembled before they join mRNA in the cytoplasm?", 2,
      "In the nucleolus; they leave through nuclear pores.",
      [["In the Golgi, then they leave in vesicles.", "Vesicles from the Golgi carry proteins. Subunits do not travel that way."],
       ["On rough ER, then they enter the nucleus.", "Subunits are assembled in the nucleolus and leave the nucleus."],
       ["In lysosomes, then they enter the cytoplasm.", "Lysosomes break material down. They do not assemble ribosomes."]],
      "The nucleolus makes much of the ribosomal RNA and assembles the subunits, which leave through nuclear pores.",
      ["Which structure inside the nucleus makes ribosomal RNA?"], "Read the paragraph on the nucleus and nucleolus.");

    const set1 = [
      mc("fractions", "Apply", "A preparation from human cells contains 80S ribosomes on membranes. A second contains 80S ribosomes free in the cytoplasm. Which conclusion fits?", 1,
        "Human cytoplasmic ribosomes can also attach to the ER.",
        [["The membrane sample must come from bacteria.", "Typical bacterial ribosomes are 70S."],
         ["Attachment converts a 70S ribosome into an 80S ribosome.", "Attachment does not change a ribosome from one type to another."],
         ["Ribosomes on membranes are a different type from free ones.", "Free and ER-bound cytoplasmic ribosomes are the same type."]],
        "Free and ER-bound cytoplasmic ribosomes in human cells are the same 80S type. They can attach to the ER when making certain proteins.",
        ["Compare the ribosome type in the two samples."], "Go back to the paragraph on ribosome types."),
      mc("seventy", "Interpret", "A sample of ribosomes sediments as 70S. Which source is most likely?", 3,
        "A bacterium, or a human mitochondrion.",
        [["Rough ER of a human cell only.", "ER-bound cytoplasmic ribosomes in human cells are 80S."],
         ["Free ribosomes in a human cell only.", "Free cytoplasmic ribosomes in human cells are also 80S."],
         ["The nucleolus of a human cell only.", "The nucleolus assembles subunits and is not defined by a 70S reading."]],
        "Typical bacterial ribosomes are 70S, and human mitochondrial ribosomes are a distinct type from cytoplasmic ribosomes.",
        ["Which ribosomes are 80S?"], "Go back to the paragraph on ribosome types.")
    ];

    const set2 = [
      mc("golgi", "Link", "A protein made on rough ER arrives at the Golgi. What happens to it next?", 0,
        "It is sorted into vesicles for different destinations.",
        [["It is made into a polypeptide at the Golgi.", "Polypeptides are made on ribosomes, before the Golgi."],
         ["It is broken down by enzymes in the rough ER.", "Breakdown happens in lysosomes, not in the ER."],
         ["It returns to the nucleus to be stored there.", "Proteins made on rough ER are not stored in the nucleus."]],
        "At the Golgi, different proteins enter vesicles bound for different destinations, and some digestive enzymes reach lysosomes.",
        ["What does the Golgi do to proteins?"], "Go back to the paragraph on rough ER and the Golgi."),
      Object.assign(mc("micrograph", "Interpret", photoQuestion.prompt, photoQuestion.answer,
        photoQuestion.options[photoQuestion.answer][0],
        photoQuestion.options.filter((o, i) => i !== photoQuestion.answer).concat([["Closely spaced membranes show that the cell is dividing.", "Membranes with particles on their surfaces point to protein-making capacity, not to division."]]),
        photoQuestion.explanation, photoQuestion.hints, "Look at the surfaces of the closely spaced membranes. Do they carry particles?"), { photo: photoQuestion.photo })
    ];

    const recap = [
      mc("misrouted", "Evaluate", "A tagged enzyme is present in rough ER and the Golgi, with very little in lysosomes and much more than usual outside the cell. Which conclusion is best supported?", 2,
        "Delivery to lysosomes is disrupted; cause not shown.",
        [["The enzyme was never made in the rough ER.", "The enzyme is present in rough ER, so it was made."],
         ["The sorting molecule is missing from the Golgi.", "The readings alone cannot say which molecule failed."],
         ["Lysosomes digest the enzyme far too quickly.", "Little enzyme in lysosomes does not show fast digestion."]],
        "Finding the enzyme in rough ER and the Golgi supports synthesis and passage. Much outside and little in lysosomes suggests misdirected delivery, but it does not identify which sorting molecule failed.",
        ["What do the readings show, and what do they leave open?"], "Go back to the worked example on a tagged enzyme."),
      mc("rrna", "Predict", "A human cell stops making new ribosomal RNA in the nucleolus. Its nuclear pores still work. What is most likely?", 1,
        "Fewer new subunits are available, so new ribosomes become scarce.",
        [["The pores block every molecule leaving, so ribosomes stop working.", "The pores still work, and existing ribosomes are not disabled at once."],
         ["Existing ribosomes stop working at once.", "Ribosomes already in the cytoplasm continue to function for a time."],
         ["More subunits are assembled to make up for the loss.", "Without new rRNA fewer subunits can be assembled."]],
        "Less new rRNA means fewer subunits can be assembled and exported, so the supply of new cytoplasmic ribosomes gradually falls. Existing ribosomes are not disabled at once.",
        ["Ask what is made, where it is assembled and whether it can move."], "Go back to the second result in the teaching.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "nucleolus", heading: "From the nucleolus to the cytoplasm", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "assembly", q: assembly },
      { type: "input", key: "ribosomes", heading: "Types of ribosome", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "ribosomes", heading: "Read a ribosome measurement", reteachInput: "ribosomes", qs: set1 },
      { type: "input", key: "routing", heading: "Rough ER, smooth ER, the Golgi and lysosomes", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "routing", heading: "Trace the route", reteachInput: "routing", qs: set2 },
      { type: "input", key: "micrograph", heading: "Find the parts in a micrograph", paragraphs: ["The drawing shows the same part of a pancreas cell as the micrograph. The nucleolus is the dark region inside the nucleus. Rough ER is the stack of thin membranes around it, with ribosomes as dots."],
        photos: [photoQuestion.photo], afterTable: [{ src: "/human-biology/f170-nucleus-rough-er.svg", width: 320, height: 228, alt: "Drawing of part of a pancreas cell. Labels point to the nucleus, the nucleolus and rough ER." }] },
      { type: "input", key: "worked", heading: "Reading evidence about where a process takes place", paragraphs: [lesson.model[0], lesson.model[1]], table: true, figures: () => flat(lesson.modelDiagrams, [0, 1]),
        afterTable: [] },
      { type: "input", key: "second", heading: "Work through a second result", paragraphs: [
        lesson.writing.prompt,
        "A first idea might be that " + lesson.writing.responses[0][1].charAt(0).toLowerCase() + lesson.writing.responses[0][1].slice(1) + " Tracing the steps gives a better answer: " + lesson.writing.responses[1][1].charAt(0).toLowerCase() + lesson.writing.responses[1][1].slice(1),
        lesson.writing.compare[0]] },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 1.1.5.meiosis
  (function () {
    const k = kit.begin("f170/1.1.5.meiosis");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.diagrams = [apply.illustration];
    apply.reteach = "Decide first whether the moving structures are doubled or single. Then say what is separating, and count the chromosomes before you count the DNA molecules.";

    const pre = mc("pre", "", "What are homologous chromosomes?", 1,
      "A pair that carry the same genes, one from each parent.",
      [["Two identical copies joined at the centromere.", "Those are sister chromatids, made by copying one chromosome."],
       ["Any two chromosomes in the same nucleus.", "Homologous chromosomes carry the same genes in the same positions."],
       ["The chromosomes found only in gametes.", "Homologous pairs are found in diploid cells before meiosis."]],
      "Homologous chromosomes carry the same genes at corresponding positions, one inherited from each parent, and can carry different alleles.",
      ["Think about where each member of a pair comes from."], lesson.prior?.[1] || "Review chromosomes and copying.");

    const crossing = mc("crossing", "Recall", "What is exchanged during crossing over?", 0,
      "Corresponding DNA segments between non-sister chromatids.",
      [["Whole chromosomes between two different cells.", "Crossing over exchanges segments, not whole chromosomes."],
       ["Identical DNA segments between sister chromatids.", "Sister chromatids are identical copies. Crossing over involves non-sister chromatids."],
       ["Alleles between two unrelated chromosomes.", "Crossing over occurs between homologous chromosomes."]],
      "In prophase I, homologous chromosomes pair and non-sister chromatids can exchange corresponding DNA segments, so chromatids can carry new combinations of alleles.",
      ["Which chromatids take part, and what moves?"], "Read the paragraph on prophase I and the diagram.");

    const set1 = [
      mc("count", "Apply", "In a different model, a nucleus just after meiosis I has three chromosomes. Each is still duplicated. How many DNA molecules are present?", 2,
        "Six, one in each of the two chromatids of each chromosome.",
        [["Three, because a chromosome always contains one DNA molecule.", "A duplicated chromosome contains two chromatids, each with one DNA molecule."],
         ["Twelve, because DNA is copied again before meiosis II.", "There is no new S phase between the divisions."],
         ["Nine, because each chromosome holds three DNA molecules.", "A duplicated chromosome holds two DNA molecules, one per chromatid."]],
        "Each duplicated chromosome has two chromatids and so two DNA molecules. Three chromosomes therefore have six.",
        ["How many chromatids does a duplicated chromosome have?"], "Go back to the table of chromosome and DNA counts."),
      mc("orientation", "Link", "Why does independent orientation of homologous pairs increase variation in gametes?", 1,
        "Each pair can face either way, so combinations differ.",
        [["Homologous chromosomes swap whole chromosomes at the equator.", "Homologous chromosomes line up. They do not swap whole chromosomes."],
         ["Each pair must face the same way as the others.", "Each pair can face either way independently of the others."],
         ["Sister chromatids separate in division I.", "Sisters stay joined in division I and separate in division II."]],
        "Each pair faces either way independently, so maternal and paternal chromosomes can combine in many ways in the products.",
        ["What can differ about the way each pair lines up?"], "Go back to the paragraph on metaphase I and the diagram.")
    ];

    const set2 = [
      mc("division-one", "Interpret", "A cell has 4 chromosomes and 8 DNA molecules before division I. How many chromosomes and DNA molecules does each nucleus hold after division I?", 3,
        "2 chromosomes and 4 DNA molecules.",
        [["4 chromosomes and 8 DNA molecules.", "Division I halves the number of chromosomes in each nucleus."],
         ["2 chromosomes and 2 DNA molecules.", "Each chromosome is still duplicated after division I."],
         ["4 chromosomes and 4 DNA molecules.", "The chromosome number is halved, and the chromosomes are still duplicated."]],
        "Homologous chromosomes separate in division I, so each nucleus has half the chromosomes. They are still duplicated, so there are 2 chromosomes and 4 DNA molecules.",
        ["What separates in division I, and are the chromosomes still duplicated?"], "Go back to the table of counts."),
      mc("oocyte", "Link", "Why is cytokinesis unequal when a human oocyte forms?", 0,
        "Most of the cytoplasm stays in one cell, a large secondary oocyte.",
        [["The nucleus divides unequally, so one cell has more DNA.", "Each nucleus receives the same amount of DNA. The cytoplasm is divided unequally."],
         ["Sister chromatids separate unequally in division I.", "Sister chromatids separate in division II."],
         ["One cell receives all of the homologous chromosomes.", "Homologous chromosomes are shared between the two nuclei."]],
        "Cytokinesis can be unequal. In oocyte formation one cell keeps most of the cytoplasm and the other is much smaller.",
        ["Is it the nuclei or the cytoplasm that is shared unequally?"], "Go back to the paragraph on division II and the diagram.")
    ];

    const recap = [
      mc("which-separate", "Evaluate", "A student says sister chromatids separate in anaphase I. Which response is best?", 2,
        "Disagree: homologous chromosomes separate in anaphase I and sisters in anaphase II.",
        [["Agree: sisters and homologous chromosomes separate together in anaphase I.", "Sisters stay joined until anaphase II."],
         ["Agree: sisters separate in anaphase I, and homologous chromosomes in anaphase II.", "The two events happen in the other order."],
         ["Disagree: neither pairs nor sisters separate in meiosis.", "Both separate, in different divisions."]],
        "In anaphase I the homologous chromosomes move apart while sisters stay joined. Sisters separate in anaphase II.",
        ["What is still joined at the end of division I?"], "Go back to the worked example of the two divisions.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "homologues", heading: "Homologous chromosomes and crossing over", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "crossing", q: crossing },
      { type: "input", key: "division1", heading: "Division I separates homologous chromosomes", paragraphs: [lesson.explain[1], lesson.model[0], lesson.model[1]], table: true, figures: () => flat(lesson.explainDiagrams, [1]).concat(flat(lesson.modelDiagrams, [0])) },
      { type: "set", id: "division1", heading: "Count and compare", reteachInput: "division1", qs: set1 },
      { type: "input", key: "division2", heading: "Division II separates sister chromatids", paragraphs: [lesson.explain[2], lesson.model[2]], figures: () => fig(lesson.explainDiagrams, 2).concat(flat(lesson.modelDiagrams, [2])) },
      { type: "set", id: "division2", heading: "Follow the chromosomes", reteachInput: "division2", qs: set2 },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "division2", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 1.1.2.counting
  (function () {
    const k = kit.begin("f170/1.1.2.counting");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const methodChoice = lesson.apply;
    // The earlier final question was a choice question. This lesson now ends on a written question.
    const apply = {
      prompt: "A laboratory must compare the concentration of intact cells in 40 prepared suspensions. Checks show separate cells with very little debris. The count is needed quickly and there is no requirement to assess viability. Choose a method and justify it, and state one limit of your choice.",
      points: ["A Coulter counter gives rapid counts of many separated, similar-sized cells.",
        "A haemocytometer count is slower and depends on the observer, so it suits 40 samples less well.",
        "The Coulter count can be distorted if cells clump, and it does not show whether cells are alive."],
      explanation: "A Coulter counter is suited to many dispersed suspensions that are needed quickly. A haemocytometer lets you inspect cell appearance but is slower and observer-dependent. A limit is that clumps can give one pulse for several cells, and pulses do not show viability.",
      hints: ["Compare speed, sampling and what each method can and cannot tell you."],
      reteach: "Say what each method records, then match the stated needs (many samples, quickly, no viability) to one method. Finish with a limit."
    };

    const pre = mc("pre", "", "What does cells per mL tell you?", 0,
      "How many cells are in each millilitre of liquid.",
      [["How big each cell is in millilitres.", "Cells per mL counts cells. It does not give their size."],
       ["How many millilitres of liquid one cell takes up.", "That reverses the quantity. The unit is cells in each millilitre."],
       ["How fast the cells move through the liquid.", "Cells per mL is a concentration and not a speed."]],
      "Cells per mL is a concentration: the number of cells in each millilitre. A known volume is needed to estimate it.",
      ["Think about what is counted, and in what volume."], lesson.activate[1]);

    const grid = mc("grid", "Recall", "Which part of a manual chamber makes it possible to turn a grid count into a concentration?", 2,
      "The counted grid area together with the known chamber depth.",
      [["The microscope magnification alone.", "Magnification does not give the volume that was sampled."],
       ["The total depth of the liquid in the original tube.", "The original tube is not the volume that was counted."],
       ["The number of cells on the edge of the grid.", "Edge cells need a boundary rule. They do not give the volume."]],
      "The area counted and the known chamber depth give the sampled volume, so the count can be converted into a concentration.",
      ["What two measurements give a volume?"], "Read the paragraph on the haemocytometer.");

    const set1 = [
      mc("dilute", "Apply", "A grid field is so crowded that the cells overlap and cannot be counted reliably. Which action helps most?", 1,
        "Dilute the sample and allow for the dilution.",
        [["Count only the cells in the corner of the grid.", "A biased region does not give a representative count."],
         ["Use a deeper chamber so that the volume is larger.", "The chamber depth is fixed and known. Changing it breaks the calculation."],
         ["Count more slowly so that each cell is seen twice.", "Counting twice does not separate overlapping cells."]],
        "Dilution can make an overcrowded field countable, as long as the dilution is accounted for when calculating the concentration.",
        ["What can you change about the sample?"], "Go back to the paragraph on the haemocytometer."),
      mc("clump", "Predict", "In a Coulter counter, two cells stick together and pass through the aperture as a clump. What is the likely effect on the count?", 0,
        "One pulse is recorded for two cells, so the count is too low.",
        [["Two pulses are recorded, so the count is correct.", "A clump passing through together gives a single pulse."],
         ["No pulse is recorded, so the clump is ignored.", "The clump disturbs the current and produces a pulse."],
         ["Three pulses are recorded, so the count is too high.", "A clump of two cells does not produce extra pulses."]],
        "A pulse is recorded each time a particle passes. A clump passing as one particle gives one pulse, so the number of cells is underestimated.",
        ["How many pulses does one particle make?"], "Go back to the Coulter counter diagram with clumps."),
      mc("viability", "Evaluate", "A Coulter counter reports 2.0 × 10⁶ particles per mL. A student says this shows that 2.0 × 10⁶ cells per mL are alive. Which response is best?", 3,
        "Particles of either kind are counted, so viability is not shown.",
        [["Agree: each pulse proves that a living cell was present.", "A pulse also arises from non-living particles of similar size."],
         ["Agree: dead cells cannot produce a pulse.", "Living and non-living cells of similar size can both produce pulses."],
         ["Disagree: the counter cannot detect cells at all.", "It does detect particles. It does not show viability."]],
        "A pulse registers a particle. Living and non-living cells of similar size can give the same pulse, so the electrical count alone does not show whether cells are alive.",
        ["What does a pulse tell you about the particle?"], "Go back to the paragraph on the Coulter counter.")
    ];

    const recap = [
      mc("debris", "Apply", "A researcher must exclude recognisable fragments that overlap the target cells in size. Which method fits better?", 2,
        "A haemocytometer, because appearance can be checked before counting.",
        [["A Coulter counter, because pulse size separates every fragment.", "Fragments of similar size can give similar pulses."],
         ["A Coulter counter, because it checks that each cell is alive.", "Pulses do not show viability."],
         ["Neither, because debris cannot be recognised by either method.", "A chamber lets the observer inspect appearance."]],
        "A chamber lets the observer inspect appearance and exclude fragments before counting. The trade-off is that counting takes longer and depends on the observer.",
        ["Which method lets you look at what is being counted?"], "Go back to the first worked step."),
      mc("choose-method", "Evaluate", "A lab compares intact cells in 40 suspensions with very little debris. The count is needed quickly and viability is not required. Which choice fits?", 1,
        "Use a Coulter counter, and check that the suspensions stay dispersed.",
        [["Use a chamber, because counts are independent of sampling.", "Chamber counts depend on how the small sample is taken."],
         ["Use an electrical counter, because every pulse proves a live cell.", "Pulses do not show viability."],
         ["Use a chamber, because it is the fastest method for 40 samples.", "A manual chamber count is slower for many samples."]],
        "For many separated suspensions of similar intact cells with little debris, a Coulter counter gives a rapid estimate. It needs a check that particles do not clump.",
        ["What does the lab need most: speed, appearance or viability?"], "Go back to the second worked step.")
    ];
    methodChoice.id = "choose-method";

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "haemocytometer", heading: "Counting in a chamber", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "grid", q: grid },
      { type: "input", key: "coulter", heading: "Counting pulses", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "methods", heading: "Use what each method records", reteachInput: "coulter", qs: set1 },
      { type: "input", key: "worked", heading: "Choosing a method for a purpose", paragraphs: lesson.model, table: true, figures: () => flat(lesson.modelDiagrams, [1]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
