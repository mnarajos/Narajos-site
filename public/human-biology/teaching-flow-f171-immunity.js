/* F171 immunity lessons (3.2.1, 3.2.2 and a3) as one page that alternates teaching and questions.
   Only the opening check is GCSE level. New questions are drafts for teacher review. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  if (!kit) return;
  const flat = (group, ids) => ids.reduce((all, i) => all.concat(group?.[i] || []), [])
    .filter((figure, at, all) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(figure)) === at);

  // ------------------------------------------------------------ 3.2.1 weakened, misdirected and transplant immunity
  (function () {
    const k = kit.begin("f171/3.2.1");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const judge = lesson.followup;
    judge.reteach = "Take Mina and Kai one at a time. Say whether the problem is the target of the response or its effectiveness. Then say what the records cannot show.";

    const pre = mc("pre", "", "What can adaptive immune cells recognise?", 1,
      "Specific molecular features, such as antigens.",
      [["Only whole bacteria and nothing smaller.", "They recognise specific molecular features, not only whole organisms."],
       ["Any chemical with the same response.", "Recognition is specific rather than the same for every chemical."],
       ["Only cells that are already damaged.", "They recognise features of antigens, not only damaged cells."]],
      "Adaptive immune cells recognise specific molecular features. Responses are ordinarily regulated to limit damage to the person’s own tissues.",
      ["Is the recognition general or specific?"], "Read the opening question and its answer.");

    const targets = [
      mc("deficiency", "Apply", guided.prompt, 2,
        "A weaker adaptive response reduces effective defence against pathogens.",
        [["The immune cells must be attacking self tissue.", "That describes autoimmunity, not weakened defence."],
         ["A harmless external antigen has caused an allergy.", "An allergy is a response to a usually harmless antigen."],
         ["Recipient immune cells have recognised donor tissue as foreign.", "That describes transplant rejection."]],
        guided.explanation, guided.hints, "Go back to the four types of immune problem."),
      mc("self", "Apply", "A person’s immune cells damage the lining of their own joints. Which type of problem is this?", 0,
        "Autoimmunity, a response directed at self tissue.",
        [["Immunodeficiency, a weakened defence.", "The problem here is the target, not weak defence."],
         ["Allergy, a response to a harmless antigen.", "The target here is self tissue."],
         ["Transplant rejection, a response to donor tissue.", "No donor tissue is involved."]],
        "Autoimmunity damages self tissue. The immune response is directed at the person’s own tissues.",
        ["What is the immune response aimed at?"], "Go back to the four types of immune problem."),
      mc("allergy", "Apply", "A person’s immune system responds strongly to pollen. Which statement is correct?", 3,
        "It is an inappropriate response to a usually harmless antigen.",
        [["It is a weakened defence against a pathogen in the body.", "The response is strong, not weak."],
         ["It is an attack on the person’s own tissue.", "Pollen is an external antigen."],
         ["It is a response to donor tissue.", "No donor tissue is involved."]],
        "Allergy is an inappropriate response to a usually harmless antigen.",
        ["Is the antigen usually harmful?"], "Go back to the four types of immune problem.")
    ];

    const graft = [
      mc("graft", "Apply", "An immune response damages a fictional donor graft. What is the target?", 1,
        "The donor tissue, which is recognised as foreign.",
        [["The recipient’s own tissue, recognised as self.", "The damage is to the graft, which is donor tissue."],
         ["A pathogen that is infecting the graft.", "Immune damage to a graft can occur without a pathogen."],
         ["The medicine given to the recipient.", "The target is the donor tissue."]],
        "The target is the donor tissue. Immune damage to the graft can occur without a pathogen causing it.",
        ["Whose tissue is being damaged?"], "Go back to the graft example."),
      mc("tradeoff", "Explain", "A transplant recipient has less graft inflammation on an immunosuppressive medicine but develops an infection. How can one effect of the medicine account for both?", 2,
        "Lower immune activity reduces graft damage and weakens defence against pathogens.",
        [["It removes the pathogen from the graft but also causes graft rejection.", "Rejection is reduced, and the medicine does not remove pathogens."],
         ["It damages the graft directly and causes the infection.", "The medicine reduces immune activity rather than directly damaging the graft."],
         ["It increases immune activity, which causes the infection.", "The medicine lowers immune activity."]],
        "Lower immune activity can reduce immune damage to donor tissue. The same reduction can weaken the response to pathogens.",
        ["What happens to immune activity overall?"], "Go back to the graft example."),
      mc("distinct", "Interpret", "A transplant recipient has both rejection and an infection. Which statement is supported?", 0,
        "They are distinct processes, and a patient can experience both.",
        [["One must have caused the other.", "Rejection and infection are different processes."],
         ["Rejection is always a result of infection.", "Rejection can occur without a pathogen."],
         ["Infection cannot occur in a person who has a donor graft.", "A patient can experience both."]],
        "Rejection involves an immune attack on donor tissue. Infection involves a pathogen. A patient can experience both.",
        ["Does each process need the same cause?"], "Go back to the graft example.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "targets", heading: "Four kinds of immune problem", paragraphs: [lesson.explain[0], "In allergic asthma, an inhaled allergen can trigger mast cells in the airway to release histamine. Nearby small blood vessels become more permeable. Fluid moves into the airway lining, which swells and leaves less space for air to flow."], figures: () => lesson.explainDiagrams[0] },
      { type: "set", id: "targets", heading: "Name the target and the mechanism", reteachInput: "targets", qs: targets },
      { type: "input", key: "graft", heading: "Rejection and suppression", paragraphs: [lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [1]) },
      { type: "set", id: "graft", heading: "Link the medicine to both outcomes", reteachInput: "graft", qs: graft },
      { type: "input", key: "records", heading: "Explaining each outcome", paragraphs: [lesson.model[2]] },
      { type: "ask", id: "judge", heading: "Try it yourself", q: Object.assign(judge) }
    ]);
  })();

  // ------------------------------------------------------------ 3.2.2 vaccine types
  (function () {
    const k = kit.begin("f171/3.2.2");
    if (!k) return;
    const { lesson, mc } = k;
    const toxoid = [].concat(lesson.guided)[0];
    const conjugate = lesson.apply;

    const pre = mc("pre", "", "What is the purpose of a vaccine?", 0,
      "To prepare the immune system for a later exposure to a pathogen.",
      [["To cure an infection that has already taken hold in the body.", "Vaccination prepares immunity. It is not an immediate cure."],
       ["To destroy every microbe in the body.", "A vaccine does not destroy every microbe."],
       ["To stop the immune system from responding.", "A vaccine prepares the immune system to respond."]],
      "Vaccination prepares adaptive immunity for later exposure.",
      ["Does a vaccine act before or after exposure?"], "Read the opening question and its answer.");

    const delivery = mc("delivery", "Recall", "Which vaccine delivers instructions for recipient cells to make an antigen?", 2,
      "An mRNA vaccine.",
      [["An inactivated vaccine.", "An inactivated vaccine provides antigens in killed organisms."],
       ["A toxoid vaccine.", "A toxoid vaccine provides an inactivated toxin."],
       ["A conjugate vaccine.", "A conjugate vaccine provides an antigen joined to a carrier."]],
      "A vaccine can deliver antigen directly, deliver instructions for cells to make an antigen, or expose the immune system to a weakened or inactivated organism.",
      ["Which vaccine delivers instructions rather than antigen?"], "Go back to the three ways a vaccine can work.");

    const types = [
      mc("inactivated", "Apply", "Why can an inactivated vaccine not cause the disease it protects against?", 1,
        "The killed organisms cannot replicate.",
        [["The organisms replicate but cause no harm.", "Inactivated organisms cannot replicate."],
         ["It contains only the antibodies against it.", "A vaccine provides antigen. It does not provide antibodies."],
         ["It delivers instructions to make antigen.", "That describes an mRNA vaccine."]],
        "An inactivated vaccine provides antigens in killed organisms. The organisms cannot replicate.",
        ["What happens to inactivated organisms?"], "Go back to the worked example."),
      mc("mrna", "Apply", "What happens in a recipient cell after an mRNA vaccine?", 3,
        "It temporarily makes an antigen that the adaptive immune system can recognise.",
        [["It permanently stores the instructions for every antigen it meets.", "The production is temporary."],
         ["It is destroyed before it makes anything.", "The cells make an antigen."],
         ["It delivers a killed organism for recognition.", "That describes an inactivated vaccine."]],
        "An mRNA vaccine delivers instructions. Recipient cells temporarily produce an antigen, which the adaptive immune system can recognise.",
        ["What do the cells make?"], "Go back to the worked example."),
      mc("toxoid", "Apply", toxoid.prompt, 1,
        "It provides an inactivated toxin that keeps recognisable antigen features.",
        [["It provides a live pathogen that makes the toxin in the body.", "A toxoid is inactivated. It is not a live toxin-producing pathogen."],
         ["It directly provides antibodies against the toxin that is produced.", "A vaccine prepares the recipient’s own response. It does not provide antibodies."],
         ["It provides a whole inactivated cell of the bacterium itself.", "A toxoid is an inactivated toxin, not a whole inactivated bacterial cell."]],
        toxoid.explanation, toxoid.hints, "Go back to the toxoid example.")
    ];

    const memory = [
      mc("shared", "Compare", "Which feature do an inactivated vaccine and an mRNA vaccine share?", 0,
        "Both can stimulate immune memory, but the delivered material differs.",
        [["Both deliver a live organism that replicates in the person.", "An inactivated vaccine contains killed organisms."],
         ["Both deliver ready-made antibodies.", "Vaccines prepare the recipient’s own response."],
         ["Neither can stimulate immune memory.", "Both routes can stimulate immune memory."]],
        "Both routes can stimulate immune memory. The delivered material differs.",
        ["What does each vaccine prepare?"], "Go back to the memory step."),
      mc("conjugate", "Explain", conjugate.prompt, 2,
        "It can recruit helper T-cell support, strengthening the response.",
        [["It makes the bacterium replicate in the vaccinated person.", "A conjugate vaccine does not make the bacterium replicate."],
         ["It stops all B cells recognising the polysaccharide.", "The carrier does not stop recognition. It adds helper T-cell support."],
         ["It replaces the polysaccharide with a different antigen.", "The polysaccharide stays as the antigen. The carrier adds support."]],
        conjugate.explanation, conjugate.hints, "Go back to the vaccine types."),
      mc("later", "Predict", "A person is vaccinated and meets the pathogen later. What can immune memory change?", 1,
        "A faster response involving the matching cells.",
        [["The person cannot become exposed at all.", "Vaccination does not prevent exposure."],
         ["A response that depends on an existing infection.", "Memory prepares for a later exposure."],
         ["A response that clears an infection immediately.", "Memory supports a faster response, not an immediate cure."]],
        "Memory lymphocytes can support a faster response to a matching antigen on later exposure.",
        ["What does memory speed up?"], "Go back to the memory step.")
    ];

    const apply = {
      prompt: "A student says an inactivated vaccine and an mRNA vaccine cannot both prepare immunity because they deliver different things. Evaluate this claim.",
      points: ["An inactivated vaccine provides antigens in killed organisms that cannot replicate.",
        "An mRNA vaccine delivers instructions, and recipient cells temporarily produce an antigen.",
        "Both routes expose the adaptive immune system to an antigen and can stimulate immune memory, so the claim is not supported."],
      explanation: "Different delivered material does not mean a different outcome: both routes can stimulate immune memory.",
      hints: ["Say what each vaccine delivers, then what both routes can lead to."],
      reteach: "State what each vaccine delivers. Then say what the immune system does with an antigen in both cases."
    };

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "delivery", heading: "Three ways a vaccine can work", paragraphs: [lesson.explain[0]], figures: () => lesson.explainDiagrams[0] },
      { type: "ask", id: "delivery", q: delivery },
      { type: "input", key: "types", heading: "Inactivated and mRNA vaccines", paragraphs: [lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "types", heading: "Match the vaccine to what it delivers", reteachInput: "types", qs: types },
      { type: "input", key: "memory", heading: "Preparing immune memory", paragraphs: [lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "memory", qs: memory },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a3 who does what in an adaptive response
  (function () {
    const k = kit.begin("f171/a3");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const cyto = lesson.followup;
    const apply = lesson.apply;
    apply.reteach = "Say what memory cells change on a later exposure. Then say why the response still takes time, and why that does not clear an existing infection at once.";

    const antibodyStructure = mc("antibody-structure", "Link", "Which parts of one IgG antibody form an antigen-binding site?", 1,
      "Variable parts of a heavy and a light chain at an arm tip.",
      [["Only the constant region at the base of the molecule.", "The base contains constant regions; the binding site is at an arm tip."],
       ["A plasma cell joined to a phagocyte.", "These are cells, not the protein chains forming an antibody site."],
       ["A disulfide bond alone with no variable region.", "Bonds link chains; variable regions form the binding site."]],
      "At each arm tip, variable parts of one heavy and one light chain form a binding site. The two sites of one IgG have the same specificity.",
      ["Look at the two chains meeting at an arm tip."], "Review the IgG structure and diagram.");

    const pre = mc("pre", "", "How does an antigen differ from an antibody?", 3,
      "An antigen is a target; an antibody is a protein that binds to it.",
      [["An antigen is a protein that binds to a specific target feature.", "That describes an antibody."],
       ["They are the same thing under different names.", "A target and a protein that binds it are different."],
       ["An antigen is made by plasma cells.", "Plasma cells secrete antibodies."]],
      "An antigen is a target recognised by the immune system. An antibody is a protein that binds to a specific feature of that target.",
      ["Which one is the target?"], "Read the opening question and its answer.");

    const innate = [
      mc("barrier", "Recall", "Which innate defence limits entry and clears material with cilia?", 0,
        "Skin and airway mucus.",
        [["Neutrophils and macrophages.", "Those cells engulf and digest microbes."],
         ["Mast cells and basophils.", "Those cells release inflammatory mediators."],
         ["Plasma cells.", "Plasma cells secrete antibodies in an adaptive response."]],
        "Intact skin limits entry. Mucus traps material for clearance by cilia. These defences do not need prior exposure.",
        ["Which defences form a physical barrier?"], "Go back to the table of innate defences."),
      mc("phagocyte", "Recall", "Which cells can engulf and digest microbes and also present antigen fragments?", 1,
        "Macrophages.",
        [["Mast cells.", "Mast cells release inflammatory mediators."],
         ["Basophils.", "Basophils release inflammatory mediators."],
         ["Plasma cells.", "Plasma cells secrete antibodies."]],
        "Neutrophils and macrophages can engulf and digest microbes. Some macrophages also present antigens.",
        ["Which cells are phagocytes?"], "Go back to the table of innate defences."),
      mc("histamine", "Apply", "What can mast-cell histamine do in a tissue?", 2,
        "Increase blood flow and vessel permeability.",
        [["Kill infected cells directly.", "That is a role of cytotoxic T cells."],
         ["Secrete antibodies into the tissue around the cells.", "Plasma cells secrete antibodies."],
         ["Make the skin a thicker barrier.", "Histamine acts on blood flow and permeability."]],
        "Mast-cell histamine can increase blood flow and vessel permeability. These cells can also contribute to allergic responses.",
        ["What does histamine change about blood vessels?"], "Go back to the table of innate defences.")
    ];

    const helper = [
      mc("helper", "Predict", guided.prompt, 1,
        guided.options[guided.answer][0],
        guided.options.filter((o, i) => i !== guided.answer).concat([["Phagocytes make extra antibody to compensate.", "Phagocytes engulf material. They do not make antibody."]]).slice(0, 3),
        guided.explanation, guided.hints, "Go back to the helper T cell step."),
      mc("presents", "Recall", "An antigen-presenting cell displays a fragment of the pathogen. Which cell can recognise that presentation?", 0,
        "A T cell with a matching receptor.",
        [["A plasma cell that secretes antibody.", "Plasma cells secrete antibody."],
         ["A mast cell.", "Mast cells release inflammatory mediators."],
         ["A neutrophil.", "Neutrophils engulf and digest microbes."]],
        "An antigen-presenting cell displays a fragment of the pathogen. A suitable T cell can recognise that presentation, and a B cell can bind its matching antigen.",
        ["Which lymphocyte recognises a presented fragment?"], "Go back to the antigen presentation step."),
      mc("multiply", "Interpret", "Which step comes after helper T cells support matching B cells?", 2,
        "The selected cells multiply.",
        [["The pathogen becomes an antibody.", "A pathogen is not converted into antibody."],
         ["Cytotoxic T cells secrete antibodies.", "Plasma cells secrete antibodies."],
         ["Memory cells are lost.", "Some selected cells persist as memory cells."]],
        "In many responses, activated helper T cells support the selected B cells. The cells multiply.",
        ["What happens to the selected B cells?"], "Go back to the antigen presentation step.")
    ];

    const recap = [
      mc("cytotoxic", "Predict", cyto.prompt, 2,
        cyto.options[cyto.answer][0],
        cyto.options.filter((o, i) => i !== cyto.answer).concat([["The release of antibody by plasma cells in future.", "The cytotoxic T cells are the cells that fail here."]]).slice(0, 3),
        cyto.explanation, cyto.hints, "Go back to the effectors step."),
      mc("effector", "Recall", "Which cells secrete antibodies?", 0,
        "Plasma cells that developed from B cells.",
        [["Cytotoxic T cells that kill infected cells.", "Cytotoxic T cells can kill suitable infected cells."],
         ["Phagocytes.", "Phagocytes engulf material."],
         ["Mast cells.", "Mast cells release inflammatory mediators."]],
        "Some B cells become plasma cells and secrete antibodies. A cytotoxic T cell can kill a suitable infected cell, and a phagocyte engulfs material.",
        ["Which cells descend from B cells?"], "Go back to the effectors step."),
      mc("memory", "Predict", "Which statement about memory cells on re-exposure is supported?", 3,
        "They can produce a faster specific response to a matching antigen.",
        [["They destroy every pathogen at once.", "Memory does not guarantee immediate clearance."],
         ["They respond to any antigen equally.", "Memory is specific to the matching antigen."],
         ["They remove the need for plasma cells to secrete antibody.", "Plasma cells still secrete antibody."]],
        "Some selected B and T cells persist as memory cells. On re-exposure to a matching antigen, they can produce a faster specific response.",
        ["What is memory specific to?"], "Go back to the memory step.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "innate", heading: "Innate defences", paragraphs: [lesson.explain[2], lesson.explain[3]], table: true },
      { type: "set", id: "innate", heading: "Connect each defence to its action", reteachInput: "innate", qs: innate },
      { type: "input", key: "adaptive", heading: "Who does what in an adaptive response", paragraphs: [lesson.explain[0], lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "helper", heading: "Predict an interruption", reteachInput: "adaptive", qs: helper },
      { type: "input", key: "igg-structure", heading: "The structure of one IgG antibody", paragraphs: [lesson.explain[4]], figures: [{src:"/human-biology/f171-igg-structure.svg",width:400,height:340,compact:true,alt:"A schematic Y-shaped IgG has two heavy chains and two shorter light chains linked by disulfide bonds. Each arm tip combines variable parts of one heavy and one light chain to form a binding site; the two sites have the same specificity. Heavy-chain constant regions form the lower stem.",caption:"One IgG molecule, shown schematically. Follow each heavy and light chain to an arm tip."}] },
      { type: "ask", id: "antibody-structure", q: antibodyStructure },
      { type: "input", key: "effectors", heading: "Effectors and memory", paragraphs: [lesson.model[2], lesson.model[3], lesson.explain[1]], figures: () => flat(lesson.modelDiagrams, [2, 3]) },
      { type: "set", id: "recap", heading: "Check the lesson", reteachInput: "effectors", qs: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
})();
