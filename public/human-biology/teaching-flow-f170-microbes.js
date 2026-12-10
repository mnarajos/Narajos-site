/* F170 section 4 microbiology lessons as one page that alternates teaching and questions: 4.1.1 Gram
   stain and cell envelopes, 4.1.4 growth graphs, 4.1.5 viruses and 4.2 the gut microbiota. Only the
   opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;

  // ------------------------------------------------------------ 4.1.1 cell envelopes
  (function () {
    const k = kit.begin("f170/4.1.1");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = {
      prompt: "A technician reports that a rod-shaped bacterium from a sample stains pink after the Gram procedure. Using the structure of the cell envelope, explain what this indicates about the bacterium and one thing it cannot show.",
      points: ["Pink suggests a typical Gram-negative result, in which the purple stain is lost.",
        "This fits a thin peptidoglycan layer between an inner and an outer membrane.",
        "Gram class alone cannot identify the species or show which antibiotic will work."],
      explanation: "A pink result suggests a typical Gram-negative envelope, with thin peptidoglycan between two membranes. The Gram class is evidence about the envelope. It cannot identify the species or show which antibiotic will work.",
      hints: ["Start with the colour, then link it to the envelope layers, then say what stays unknown."],
      reteach: "Read the envelope layers in order from the cytoplasm outwards, link the colour to the layers, then say what the Gram class does not tell you."
    };

    const pre = mc("pre", "", "What is the function of a bacterial cell wall?", 0,
      "It supports the cell and helps to prevent bursting.",
      [["It stores the genetic material of the cell.", "A bacterium's DNA is held in the cytoplasm, not stored in the wall."],
       ["It makes the proteins that the cell needs.", "Ribosomes make proteins."],
       ["It releases energy from glucose for the cell.", "Respiration releases energy. The wall gives support."]],
      "The wall supports the cell and helps to stop it bursting. Peptidoglycan is the main wall material in bacteria.",
      ["Think about what a wall does for a cell."], lesson.activate[1]);

    const layers = mc("layers", "Recall", "Reading outwards from the cytoplasm, which order matches a typical Gram-negative envelope?", 2,
      "Inner membrane, thin peptidoglycan, outer membrane.",
      [["Cell membrane, thick peptidoglycan.", "That is the arrangement in a typical Gram-positive envelope."],
       ["Outer membrane, thin peptidoglycan, inner membrane.", "This lists the layers from the outside in. The question reads outwards."],
       ["Thick peptidoglycan, inner membrane, outer membrane.", "In a Gram-negative envelope the peptidoglycan layer is thin and lies between the membranes."]],
      "A typical Gram-negative envelope has an inner membrane, then a thin peptidoglycan layer, then an outer membrane.",
      ["Count the membranes, and say where the wall sits."], "Read the table of layers.");

    const set1 = [
      mc("outer", "Apply", "A drawing shows thin peptidoglycan outside the inner membrane. Which additional feature supports a Gram-negative interpretation?", 1,
        "A membrane outside the peptidoglycan.",
        [["A second wall made of chitin.", "Chitin is not part of a bacterial envelope."],
         ["A nucleus enclosed by its own membrane.", "Bacteria do not have a nucleus."],
         ["A thicker peptidoglycan layer than before.", "A thick layer would suggest the other group."]],
        "A typical Gram-negative envelope has thin peptidoglycan between inner and outer membranes, so a membrane outside the peptidoglycan supports that reading.",
        ["How many membranes does each group have?"], "Go back to the table of layers."),
      mc("pink", "Link", "Why do typical Gram-negative cells appear pink after the procedure?", 3,
        "They lose the purple and take up the second stain.",
        [["They never take up any stain at all.", "They do take up the contrasting stain, which is why they look pink."],
         ["They keep the first stain in a thick wall.", "That describes Gram-positive cells."],
         ["They are killed by the first stain.", "The stain does not depend on whether the cell is alive."]],
        "Gram-negative cells typically lose the first purple stain when decolourised, so they appear pink or red after the contrasting stain.",
        ["Which cells keep the purple, and which lose it?"], "Read the paragraph on the stain."),
      mc("species", "Evaluate", "A sample stains pink. A student concludes that the bacterium must be a particular species. Which response is best?", 0,
        "Disagree: pink is evidence about the envelope, not species.",
        [["Agree: a pink result identifies one species only.", "Many species share a Gram class."],
         ["Agree: Gram class also shows which antibiotic will work.", "Gram class alone cannot establish that."],
         ["Disagree: a pink result shows a cell with no wall.", "Gram-negative bacteria still have a peptidoglycan wall."]],
        "Gram class gives evidence about the envelope. It cannot by itself identify a species or show which antibiotic will work.",
        ["What does the stain actually tell you?"], "Read the final sentences of the paragraph on the stain.")
    ];

    const recap = [
      mc("rod-pair", "Apply", "Two rods of similar size differ: X has one membrane and thick peptidoglycan, Y has thin peptidoglycan between two membranes. Which interpretation is supported?", 0,
        "X usually stains purple and Y pink; shape does not decide.",
        [["Both stain purple because both are rods.", "Shape does not decide the Gram result. The envelopes differ."],
         ["X usually stains pink because thick peptidoglycan makes it Gram-negative.", "Thick peptidoglycan is typical of Gram-positive cells, which stay purple."],
         ["Y usually stains purple because it has two membranes.", "Two membranes with thin peptidoglycan is the typical Gram-negative pattern, which stains pink."]],
        "X has the typical Gram-positive envelope and Y the typical Gram-negative one, so X usually stains purple and Y pink. Shared shape does not make their envelopes alike.",
        ["Compare the layers, not the shape."], "Go back to the table of layers."),
      mc("shape", "Evaluate", "Two rods look identical under the microscope. A student says they must have the same envelope. Which response is best?", 2,
        "Disagree: shape does not show the same envelope.",
        [["Agree: all rods have the same envelope structure.", "Shape and envelope structure are not linked in that way."],
         ["Agree: shape decides the Gram result.", "The Gram result depends on the envelope, not the shape."],
         ["Disagree: rods never stain with the Gram procedure.", "Rods can be Gram-positive or Gram-negative."]],
        "Shape does not tell you the envelope. Compare the number and position of membranes and the thickness of the peptidoglycan.",
        ["What would you check first about the envelope?"], "Go back to the worked example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "envelope", heading: "Reading the cell envelope", paragraphs: [lesson.explain[0]], table: true, figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "layers", q: layers },
      { type: "input", key: "stain", heading: "What the Gram stain shows", explain: [1] },
      { type: "set", id: "stain", heading: "Link the stain to the structure", reteachInput: "stain", qs: set1 },
      { type: "input", key: "worked", heading: "Reading unfamiliar descriptions", paragraphs: lesson.model, figures: () => fig(lesson.modelDiagrams, 1) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "worked", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 4.1.4 growth graph
  (function () {
    const k = kit.begin("f170/4.1.4");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Convert each log value into a count first. Then say what changed in the viable count, and what a plateau does and does not show.";

    const pre = mc("pre", "", "What is binary fission?", 1,
      "One bacterial cell divides to form two daughter cells.",
      [["A bacterial cell joins with another to share DNA.", "That describes conjugation, not binary fission."],
       ["A bacterial cell makes spores to survive harsh conditions.", "Spore formation is not how a bacterial population grows by division."],
       ["Two bacterial cells fuse to make one larger cell.", "Binary fission makes two cells from one."]].reverse(),
      "In binary fission a cell copies its chromosome and divides into two daughter cells.",
      ["Think about how many cells you have before and after."], lesson.activate[1]);

    const balance = mc("balance", "Recall", "A viable count stays constant. Which statement is consistent with this?", 2,
      "Division and death may be at similar rates.",
      [["No cells can be dividing or dying.", "A constant count does not rule out both processes occurring."],
       ["Division has stopped but death continues.", "That would make the count fall."],
       ["Death has stopped but division continues.", "That would make the count rise."]],
      "A population increases when more cells are added than lost. A constant count can conceal division and death at similar rates.",
      ["What would change the count, and what would keep it level?"], "Read the paragraph on binary fission and the diagram of four cells.");

    const set1 = [
      mc("log", "Interpret", "On a log₁₀ axis a viable count rises from 2 to 4. What happened to the count?", 3,
        "It rose a hundredfold, from 100 to 10,000.",
        [["It increased by two cells in total.", "The axis is logarithmic, so a rise of 2 is a factor, not two cells."],
         ["It doubled in size over the interval.", "A rise of 1 on this scale is tenfold, so a rise of 2 is hundredfold."],
         ["It increased by 2,000 cells in total.", "Convert the log values to counts: 10² and 10⁴."]],
        "A rise from 2 to 4 means a rise from 100 to 10,000, a hundredfold increase, not an increase of two cells.",
        ["Convert 2 and 4 into counts first."], "Go back to the paragraph on the logarithmic axis."),
      mc("plateau", "Interpret", "At interval 5, a pupil says every cell stopped dividing when the graph first flattened. What can the graph establish?", 1,
        "The viable count stayed roughly constant.",
        [["No new cells were produced.", "A flat count does not show that division stopped."],
         ["No cells died at any point on the plateau.", "A flat count is consistent with deaths balancing new cells."],
         ["Every cell present was dividing at that time.", "The count gives no information on how many cells were dividing."]],
        "The graph shows the net viable count. A constant count does not show that division or death stopped.",
        ["What does the graph record, and what does it hide?"], "Go back to the paragraph on the plateau."),
      mc("phases", "Link", "Which phase is shown by the straight rising part of a log graph of viable count?", 0,
        "The exponential phase.",
        [["The lag phase of growth.", "The first period with little net increase is the lag phase."],
         ["The stationary phase of growth.", "The later plateau is the stationary phase."],
         ["The death phase of the culture.", "The viable count falls in the death phase."]],
        "A straight rising part on a log scale is exponential growth.",
        ["Which part of the curve is rising steeply?"], "Go back to the paragraph on the phases.")
    ];

    const recap = [
      mc("net-loss", "Interpret", "Between intervals 5 and 6 the viable count falls. What does this show?", 2,
        "Net loss: more cells were lost than were added.",
        [["Every cell has stopped dividing.", "A fall shows net loss. It does not show that division stopped."],
         ["Cells were lost, with no new cells at all.", "New cells may still have been produced, but fewer than the cells lost."],
         ["The count fell by two cells.", "The axis is logarithmic, so a fall of 2 is a factor, not two cells."]],
        "A fall in viable count shows that the net change is a loss. It does not show that division stopped.",
        ["What does net change combine?"], "Go back to the worked example of the last interval."),
      mc("sample", "Evaluate", "A student says a plateau at 6 on the log axis means no cells are being made. Which response is best?", 3,
        "Disagree: new cells could balance cells that die.",
        [["Agree: a plateau means that no cells are produced.", "A plateau shows no net change. It does not show that no cells are made."],
         ["Agree: a plateau means that all cells have died.", "A count of 10⁶ is far from zero."],
         ["Disagree: a plateau cannot occur on a log axis.", "Plateaus are shown on log axes, as in stationary phase."]],
        "A plateau is a constant viable count. It is consistent with division and death occurring at similar rates.",
        ["What can a constant count hide?"], "Go back to the paragraph on the plateau.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "fission", heading: "How a population changes", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "balance", q: balance },
      { type: "input", key: "graph", heading: "Reading the growth graph", paragraphs: [lesson.model[0], lesson.model[1]], graph: true },
      { type: "set", id: "graph", heading: "Interpret the curve", reteachInput: "graph", qs: set1 },
      { type: "input", key: "net", heading: "Net change", paragraphs: [lesson.model[2]], figures: () => fig(lesson.modelDiagrams, 2) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "net", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 4.1.5 viruses
  (function () {
    const k = kit.begin("f170/4.1.5");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Trace the infection in order: attachment, entry of the genome, then production of new particles. Say which step the damage affects and what follows from it.";
    const second = lesson.followup;

    const pre = mc("pre", "", "What does a ribosome do?", 2,
      "Joins amino acids to make a polypeptide.",
      [["Releases energy from glucose in respiration.", "Mitochondria release energy in respiration."],
       ["Stores the genetic information of the cell.", "DNA stores genetic information."],
       ["Packages proteins into vesicles for export.", "The Golgi packages proteins."]],
      "A ribosome joins amino acids to make a polypeptide. Viruses do not have their own ribosomes.",
      ["Which organelle makes proteins?"], lesson.activate[1]);

    const capsid = mc("capsid", "Recall", "Which structure surrounds the genetic material of every virus particle?", 1,
      "A protein coat called a capsid.",
      [["A cell membrane with ribosomes.", "A virus particle is not a cell and has no ribosomes."],
       ["A lipid envelope with glycoprotein spikes.", "Only some viruses have an envelope."],
       ["A cell wall made of peptidoglycan.", "Peptidoglycan is part of bacterial walls."]],
      "A virus particle has a genome of DNA or RNA surrounded by a protein capsid. Some viruses also have a lipid envelope.",
      ["Which layer is common to all virus particles?"], "Read the first paragraph and look at the labelled virus.");

    const set1 = [
      mc("ribosomes", "Link", "Why can a virus not make its own proteins outside a host cell?", 0,
        "It lacks ribosomes and independent metabolism.",
        [["Its capsid blocks all protein production.", "The capsid protects the genome. It does not prevent protein production."],
         ["Its genome is made of protein, not DNA or RNA.", "A virus genome is DNA or RNA."],
         ["It makes proteins only when the temperature is high.", "Protein production depends on a host cell, not on temperature."]],
        "Viruses lack ribosomes and independent metabolism, so they need a suitable host cell to make viral proteins.",
        ["What does a virus need to make protein?"], "Go back to the paragraph on host cells."),
      mc("size", "Evaluate", "A student says one virus is smaller than a bacterium because it is drawn smaller in two different diagrams. Which response is best?", 3,
        "Disagree: diagrams at different scales cannot be compared.",
        [["Agree: the drawn sizes always match the real sizes.", "Pictures can be drawn at different scales."],
         ["Agree: all viruses are smaller than all bacteria.", "Most viruses are smaller, but size ranges can overlap."],
         ["Disagree: viruses are always larger than bacteria.", "Most viruses are smaller than bacteria."]],
        "Compare stated measurements or scale bars. Diagrams at different scales cannot be compared directly.",
        ["What would you check to compare sizes?"], "Read the second paragraph."),
      mc("not-living", "Link", "Why is a virus particle not classed as a living cell?", 2,
        "It lacks ribosomes and cannot do cellular metabolism.",
        [["It contains no genetic material of any kind.", "A virus particle contains DNA or RNA."],
         ["It is too small to be seen with any microscope.", "Size does not decide whether something is a cell."],
         ["It always has a lipid envelope around its capsid.", "Not every virus has an envelope."]],
        "A virus is not a cell. It lacks ribosomes and independent metabolism, so it needs a suitable host cell to produce new particles.",
        ["What does a cell have that a virus lacks?"], "Go back to the comparison table.")
    ];

    const set2 = [
      mc("capsid-missing", "Predict", "A virus has entered a cell and its genome is copied, but capsid proteins are unavailable. Which later event is most directly affected?", 1,
        "Assembly of complete new virus particles.",
        [["The earlier attachment of the original particle.", "Attachment happened before the stage described."],
         ["The original genome entering the cell.", "The genome has already entered."],
         ["Copying of the genome that has already started.", "The genome is copied, as stated."]],
        "Copies of the genome alone cannot form complete particles without capsid proteins, so assembly is most directly affected.",
        ["Which step needs the capsid proteins?"], "Go back to the worked steps on host-cell ribosomes."),
      Object.assign(mc("second-phage", "Interpret", second.prompt, second.answer, second.options[second.answer][0],
        second.options.filter((o, i) => i !== second.answer).concat([["A second phage cannot bind any bacterium.", "The variant binds the cells, as stated."]]),
        second.explanation, second.hints, "Separate attachment from delivery of the genome."), {})
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "structure", heading: "What a virus particle is made of", paragraphs: [lesson.explain[0], lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "capsid", q: capsid },
      { type: "input", key: "host", heading: "Why a virus needs a host cell", paragraphs: [lesson.explain[2]], table: true },
      { type: "set", id: "host", heading: "Use host dependence", reteachInput: "host", qs: set1 },
      { type: "input", key: "worked", heading: "How new particles are produced", paragraphs: lesson.model },
      { type: "set", id: "worked", heading: "Predict what is affected", reteachInput: "worked", qs: set2 },
      { type: "input", key: "phage", heading: "Bacteriophages", paragraphs: [lesson.explain[3]], figures: () => fig(lesson.explainDiagrams, 3) },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ 4.2 gut microbiota
  (function () {
    const k = kit.begin("f170/4.2");
    if (!k) return;
    const { lesson, mc, fig } = k;
    const apply = lesson.apply;
    apply.reteach = "Name what each bacterial group does against a pathogen. Then say how losing each would change the pathogen's chances, and why other conditions still matter.";
    const resident = lesson.followup;

    const pre = mc("pre", "", "What is a microbiota?", 3,
      "A community of microbes at one body site.",
      [["A single bacterium that causes disease.", "A microbiota is a community and is not defined by causing disease."],
       ["A medicine made from living bacteria.", "That describes a probiotic product."],
       ["The immune cells that line the gut.", "A microbiota consists of microorganisms, not immune cells."]],
      "A microbiota is a community of microorganisms living at a particular site, such as the gut.",
      ["Think about who lives at a body site."], lesson.activate[1]);

    const harmless = mc("harmless", "Recall", "Which statement about microorganisms at a body site is correct?", 0,
      "Some help; others depend on circumstances.",
      [["All of them are harmful to the person.", "Some resident microbes are beneficial, so not all are harmful."],
       ["All of them are the same at every body site.", "Communities differ between sites and between people."],
       ["None of them can include fungi or archaea.", "Microbiota can include bacteria and fungi."]],
      "Communities differ between sites and people. Some microorganisms are beneficial and others can be harmless in one situation but harmful in another.",
      ["Is every microorganism the same?"], "Read the first paragraph and the diagram of sites.");

    const set1 = [
      mc("killing", "Apply", "In a laboratory, a resident gut bacterium releases a substance that kills a susceptible pathogen. Which mechanism is illustrated?", 1,
        "Killing or inhibition by a microbial product.",
        [["Competition for nutrients and space alone.", "Competition would not need a substance that kills the pathogen."],
         ["Human cells making antibodies against it.", "The substance comes from the resident bacterium."],
         ["Production of vitamin K for the host.", "That is a different benefit of gut bacteria."]],
        "Some resident microbes produce substances that inhibit or kill other microbes. This differs from competition for nutrients and space.",
        ["Where does the substance come from, and what does it do?"], "Go back to the paragraph on benefits of residents."),
      Object.assign(mc("inhibitor", "Predict", resident.prompt, resident.answer, "A susceptible pathogen may survive more readily; other factors matter.",
        resident.options.filter((o, i) => i !== resident.answer).concat([["The pathogen is certain to be killed by other residents.", "Nothing in the description supports that."]]),
        resident.explanation, resident.hints, "Separate the number of resident bacteria from what they make."), {}),
      mc("not-guarantee", "Evaluate", "A student says resident microbes always prevent infection by a pathogen. Which response is best?", 2,
        "Disagree: they limit pathogens but guarantee nothing.",
        [["Agree: competition prevents every infection.", "Competition makes establishment harder. It does not guarantee protection."],
         ["Agree: inhibitory substances kill every pathogen.", "Some pathogens may be unaffected."],
         ["Disagree: residents have no effect on pathogens.", "Competition and inhibitory substances can limit pathogens."]],
        "Competition and inhibitory substances are different ways of limiting pathogens. Neither guarantees protection from infection.",
        ["Is making something harder the same as preventing it?"], "Go back to the paragraph on benefits of residents.")
    ];

    const set2 = [
      mc("fibre", "Link", "A diet with very little fibre could reduce which benefit of the gut microbiota?", 2,
        "Fermentation of fibre to butyrate used by colon cells.",
        [["Production of antibodies by resident bacteria.", "Antibodies are made by the immune system, not by resident bacteria."],
         ["Digestion of protein in the stomach by bacteria.", "Fermentation of fibre happens in the colon."],
         ["Absorption of water by the gut microbes themselves.", "Water absorption is not the benefit described."]],
        "Some gut microbes ferment dietary fibre to substances such as butyrate that colon cells can use for energy, so less fibre could reduce that benefit.",
        ["What do some gut microbes make from fibre?"], "Read the paragraph on fermentation and the immune system."),
      mc("immune", "Evaluate", "A student says every microbe and every product always improves immune responses. Which response is best?", 1,
        "Disagree: microbes can help immune development, but not always.",
        [["Agree: every microbe improves every immune response.", "That claim is too strong."],
         ["Agree: microbes have no link to the immune system.", "Microbes and their products interact with the immune system."],
         ["Disagree: microbes can only harm the immune system.", "Some help its development and responses."]],
        "Microorganisms and their products interact with the immune system and can help its development and responses. This does not mean every microbe or product improves every response.",
        ["Which words in the claim are too strong?"], "Go back to the paragraph on fermentation and the immune system.")
    ];

    const recap = [
      mc("probiotic", "Evaluate", "A study finds a greater variety of gut microbes after a particular probiotic food. It did not assess any health outcome. Which conclusion is supported?", 0,
        "Variety rose in that study; benefit not shown.",
        [["The probiotic improved health in everyone who ate it.", "No health outcome was assessed."],
         ["Every probiotic food has the same effect on variety.", "The observation applies to that product in that study."],
         ["The increase must last for several years afterwards.", "An increase is not guaranteed or necessarily lasting."]],
        "The finding is an observation about the community in that study. To assess a health claim you need an appropriate health outcome compared with a suitable comparison group.",
        ["What was measured, and what was not?"], "Go back to the worked example on the probiotic food."),
      mc("fmt", "Evaluate", "A news story says that FMT is an established cure for obesity. Which response is best?", 3,
        "FMT is for selected C. difficile; obesity use is under study.",
        [["That is correct, because screening makes FMT risk-free.", "Screening reduces infection risks but cannot make them zero."],
         ["That is correct, because FMT is used for every condition.", "FMT is a clinical option for selected conditions only."],
         ["That is wrong, because FMT has no clinical use at all.", "It is a clinical option for selected recurrent C. difficile infections."]],
        "FMT is a clinical option for selected recurrent C. difficile infections. Using it to treat obesity is under investigation and is not an established cure.",
        ["What is FMT established for, and what is still being studied?"], "Read the paragraph on probiotics and FMT.")
    ];

    // Keep the correct options in the same range as the wrong ones.
    recap[1].options[3][0] = "FMT is for selected C. difficile; obesity use is under study.";

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "sites", heading: "Communities at body sites", paragraphs: [lesson.explain[0]], figures: () => fig(lesson.explainDiagrams, 0) },
      { type: "ask", id: "harmless", q: harmless },
      { type: "input", key: "benefits", heading: "Residents and pathogens", paragraphs: [lesson.explain[1]], figures: () => fig(lesson.explainDiagrams, 1) },
      { type: "set", id: "benefits", heading: "Use the mechanisms", reteachInput: "benefits", qs: set1 },
      { type: "input", key: "fermentation", heading: "Fermentation and the immune system", paragraphs: [lesson.explain[2]], figures: () => fig(lesson.explainDiagrams, 2) },
      { type: "set", id: "fermentation", heading: "Link the benefit to its source", reteachInput: "fermentation", qs: set2 },
      { type: "input", key: "interventions", heading: "Probiotics and faecal transplants", paragraphs: [lesson.explain[3], lesson.explain[4], lesson.model[0], lesson.model[1]], table: true, figures: () => fig(lesson.explainDiagrams, 4) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "interventions", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
