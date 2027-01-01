/* F175 reproduction and pregnancy lessons (2.1, a1 and a2) as one page that alternates teaching and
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

  // ------------------------------------------------------------ 2.1 the first antenatal appointment
  (function () {
    const k = kit.begin("f175/2.1");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what a booking history supplies, and why it describes context rather than this foetus. Then name a measurement that is taken over time.";

    const pre = mc("pre", "", "What is a baseline measurement?", 0,
      "A starting observation to compare later ones with.",
      [["The highest value that a person can ever reach in life.", "A baseline is a starting observation, not a maximum."],
       ["The average of every measurement ever taken in a lifetime.", "A baseline is a starting observation that later values are compared with."],
       ["A measurement that must never be repeated at a later time.", "A baseline is usually repeated so that later values can be compared."]],
      "A baseline is a starting observation against which later observations can be compared.",
      ["What does the word start suggest?"], "Read the opening question and its answer.");

    const booking = [
      mc("purpose", "Recall", "What is the main purpose of the first antenatal appointment?", 2,
        "To record the health history and take starting measurements.",
        [["To track how quickly the foetus grows over the later weeks.", "Growth tracking depends on later measurements."],
         ["To give a final diagnosis for every possible condition at once.", "The first appointment helps decide what further assessment may be relevant."],
         ["To replace all of the later appointments with one single record.", "Later follow-up tracks development and offers further assessments."]],
        "A first antenatal appointment helps a midwife establish a pregnancy and health history, discuss support needs and obtain starting measurements.",
        ["Is the visit a start or a follow-up?"], "Go back to the paragraph on the first appointment."),
      mc("history", "Interpret", "A record lists previous pregnancies. What does it help with?", 1,
        "Understanding the background and topics needing follow-up.",
        [["Measuring the growth of the current foetus directly from history.", "A history is not a measurement of this foetus."],
         ["Showing a trend in the mother’s blood pressure over time.", "A trend needs readings taken at different times."],
         ["Replacing the need for any later assessment of foetal growth.", "History supplies context. It does not replace later measurement."]],
        "The purpose is to understand the background and identify topics that may need follow-up.",
        ["Is history a measurement or context?"], "Go back to the worked example."),
      mc("single", "Interpret", "A record has one blood-pressure reading. What does it supply?", 3,
        "A starting measurement, but not a description of a trend.",
        [["A trend showing that pressure has risen steadily.", "One reading cannot show a trend over time."],
         ["Proof that the pressure will stay at that value.", "One reading says nothing about later values."],
         ["A measure of the growth of the foetus itself.", "Blood pressure describes the mother, not foetal growth."]],
        "One blood-pressure reading supplies a starting measurement. A single entry alone does not describe a trend.",
        ["How many readings make a trend?"], "Go back to the worked example.")
    ];

    const monitoring = [
      mc("claim", "Evaluate", guided.prompt, 1,
        "It compares readings over time.",
        [["The first reading concerned the mother’s health.", "Any single reading can concern her health, so this does not make a claim about change."],
         ["It used the same record as the booking history.", "Sharing a record does not make a claim about change."],
         ["It was written down by the same midwife each time.", "Who recorded it does not make it a monitoring claim."]],
        guided.explanation, guided.hints, "Go back to the worked example."),
      mc("scan", "Apply", "Which comparison best supports a claim about foetal development?", 2,
        "Scan measurements compared with gestational age.",
        [["The booking history compared with the mother’s own age.", "History gives context. It is not a measure of development."],
         ["One blood-pressure reading compared with a typical range.", "Blood pressure describes the mother, not foetal development."],
         ["The first appointment date compared with the due date given.", "Dates do not measure development."]],
        "Later scan measurements provide evidence about development. Compare them with gestational age and relevant previous findings rather than with the history alone.",
        ["Which evidence measures the foetus?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "booking", prior: true, heading: "What the first appointment is for", review: [1, 2], paragraphs: [lesson.explain[0], lesson.model[0], lesson.model[1]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "booking", heading: "Separate history from measurement", reteachInput: "booking", qs: booking },
      { type: "input", key: "personal-needs", heading: "How can the conversation change the care offered?", paragraphs: [
        "Previous pregnancies and medical conditions can affect what care is useful this time. Family history from either biological parent can identify an inherited condition worth discussing. A history gives a reason to offer further assessment. It cannot establish whether this foetus has the condition.",
        "Asking about mental health, support at home, smoking, alcohol and other drug use can identify practical help the patient wants. For example, someone anxious about giving birth may value a discussion with the midwife and an antenatal class. Someone struggling to attend visits may need help arranging appointments.",
        "A private conversation gives the patient a chance to discuss domestic abuse or female genital mutilation (FGM) safely. The midwife can explain confidentiality and safeguarding responsibilities, listen to the patient's concerns and arrange appropriate support. Previous FGM can also mean specialist assessment is needed when planning the birth."
      ] },
      { type: "input", key: "booking-tests", heading: "What does each booking test tell the team?", paragraphs: [
        "Blood pressure gives a starting measurement. A urine test can detect protein. Raised blood pressure and protein in urine later in pregnancy can prompt assessment for pre-eclampsia. A single urine result has other possible explanations and needs clinical interpretation.",
        "A full blood count can reveal low haemoglobin, prompting assessment for anaemia. Blood grouping identifies the patient's ABO group and rhesus D status. If the patient is rhesus D negative, the team can assess whether care is needed to reduce the risk of antibodies forming against rhesus D positive red cells.",
        "Screening for HIV, hepatitis B and syphilis is offered because an infection may be present without symptoms. A positive screening result leads to follow-up. When infection is confirmed, appropriate care can protect the patient and reduce the risk to the baby.",
        "Height and weight allow the team to calculate BMI. It is one piece of evidence for discussing nutrition, activity and care needs. Advice also takes account of health, preferences and circumstances."
      ] },
      { type: "ask", id: "booking-support-reason", heading: "Connect a finding to a decision", q: window.KeystoneHumanTeaching.written(
        "A fictional booking record notes low haemoglobin and difficulty getting time off work for appointments. Explain one follow-up for each finding and why a blood test alone cannot address both needs.",
        ["Low haemoglobin warrants assessment for anaemia and its cause.", "Discuss appointment arrangements or practical support with the patient.", "A blood measurement provides evidence about physical health. The conversation identifies a barrier to attending care."],
        "The team could investigate the low haemoglobin to establish the cause before advising on treatment. Agreeing a feasible appointment time could help the patient attend that follow-up. The blood count measures haemoglobin, while the patient's account explains the difficulty attending.",
        ["Which finding concerns oxygen-carrying capacity? Which concerns access to care?"]
      ) },
      { type: "input", key: "monitoring", table: true, heading: "Tracking development later", review: [3], paragraphs: [lesson.explain[1], lesson.model[2]], figures: () => flat(lesson.modelDiagrams, [2]) },
      { type: "set", id: "monitoring", heading: "Choose the evidence", reteachInput: "monitoring", qs: monitoring },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a1 routes of the gametes
  (function () {
    const k = kit.begin("f175/a1");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    const followup = lesson.followup && [].concat(lesson.followup)[0];
    apply.reteach = "Work through the events in order: fertilisation, cleavage, blastocyst, then implantation. Decide which of these the unsuitable lining can affect.";

    const pre = mc("pre", "", "Where does an oocyte develop?", 2,
      "Inside a follicle in the ovary.",
      [["Inside a seminiferous tubule in the testis.", "Seminiferous tubules are where sperm are produced."],
       ["Inside the epididymis beside the testis.", "Sperm mature in the epididymis."],
       ["Inside the lining of the uterus before release.", "An oocyte develops in an ovarian follicle."]],
      "Sperm are produced in seminiferous tubules in the testes and mature in the epididymis. An oocyte develops inside an ovarian follicle.",
      ["Which organ contains follicles?"], "Read the opening question and its answer.");

    const routes = [
      mc("sperm", "Recall", "Which structure carries sperm from the epididymis?", 0,
        "The vas deferens.",
        [["The urethra, which only carries semen out of the body.", "Sperm leave the epididymis along the vas deferens first."],
         ["The oviduct, which carries gametes from the ovary.", "The oviduct is part of the female route."],
         ["The seminiferous tubule, where sperm form.", "Sperm are produced there, before maturing."]],
        "Sperm travel from the epididymis along the vas deferens. Secretions from accessory glands contribute to semen, which leaves through the urethra.",
        ["Which tube comes after the epididymis?"], "Go back to the paragraph on the sperm route."),
      mc("fimbriae", "Recall", "How is a released oocyte moved into and along the oviduct?", 3,
        "Fimbriae receive it, then cilia and muscle contractions move it.",
        [["Its own tail pushes it steadily along the oviduct wall.", "An oocyte has no tail. Sperm do."],
         ["The follicle carries it directly into the lining of the uterus.", "The follicle stays in the ovary."],
         ["Pressure from the blood moves it along the tube to the uterus.", "Cilia and muscular contractions move it."]],
        "The oviduct opens near the ovary. Fimbriae help receive the released oocyte, then cilia and muscular contractions help move it along the oviduct.",
        ["What lines the oviduct and moves the oocyte?"], "Go back to the paragraph on the oocyte route.")
    ];

    const hormones = [
      mc("fsh", "Interpret", "What does FSH support in the model?", 1,
        "The growth of a follicle that contains an oocyte.",
        [["The release of the secondary oocyte from the ovary.", "Release follows an LH surge, not FSH."],
         ["The attachment of a blastocyst to the endometrium.", "Implantation happens much later."],
         ["The movement of sperm along the vas deferens.", "FSH supports follicle growth in the ovary."]],
        "FSH supports follicle development, so growth is visible while the oocyte is still inside.",
        ["Which hormone acts before release?"], "Go back to the model of the follicle."),
      mc("lh", "Interpret", followup ? followup.prompt : "Which event follows a normal LH surge most directly?", 2,
        "Release of a secondary oocyte from a follicle.",
        [["Attachment of a blastocyst to the lining.", "Implantation happens several days after fertilisation."],
         ["Entry of sperm into the cervix.", "That depends on intercourse, not on an LH surge."],
         ["Growth of the follicle before it is mature.", "Growth is supported earlier by FSH."]],
        "When LH acts, the follicle stays in the ovary and forms the corpus luteum. The released secondary oocyte crosses the gap towards the opening of the oviduct.",
        ["What does LH trigger?"], "Go back to the model of the follicle.")
    ];

    const meeting = [
      mc("meet", "Apply", guided.prompt, 1,
        "A viable sperm and a viable oocyte must meet in the same place.",
        [["The sperm must enter the ovary before it can fuse.", "Sperm do not need to enter the ovary."],
         ["Implantation must happen before the gametes can fuse.", "Implantation follows fertilisation."],
         ["The follicle must remain in the ovary for fusion.", "Fusion needs the gametes together in one oviduct."]],
        guided.explanation, guided.hints, "Go back to the comparison of the two routes."),
      mc("blastocyst", "Recall", "When does the embryo reach the stage of attachment?", 0,
        "As a blastocyst, several days after fertilisation.",
        [["Immediately when the sperm fuses with the oocyte in the oviduct.", "Cleavage and development occur before attachment."],
         ["Before the oocyte is released from the follicle in the ovary.", "An oocyte must be released and fertilised first."],
         ["Only after the baby has been fully formed in the uterus.", "Implantation occurs at the blastocyst stage."]],
        "Cleavage starts during transport. The blastocyst may implant several days later in the endometrium, the lining of the uterus.",
        ["What happens before attachment?"], "Go back to the fertilisation branch.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "routes", prior: true, heading: "The two routes", paragraphs: [lesson.explain[0], lesson.explain[1]], figures: () => flat(lesson.explainDiagrams, [0, 1]) },
      { type: "set", id: "routes", heading: "Trace each route", reteachInput: "routes", qs: routes },
      { type: "input", key: "hormones", heading: "FSH, LH and release", review: [1, 2], paragraphs: [lesson.model[0], lesson.model[1]], figures: () => flat(lesson.modelDiagrams, [0, 1]) },
      { type: "set", id: "hormones", heading: "Order the hormone events", reteachInput: "hormones", qs: hormones },
      { type: "input", key: "meeting", heading: "Where the gametes meet", review: [3, 4], paragraphs: [lesson.model[2], lesson.model[3]], figures: () => flat(lesson.modelDiagrams, [2, 3]), visual: true },
      { type: "set", id: "meeting", heading: "Check the conditions for fertilisation", reteachInput: "meeting", qs: meeting },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a2 placental exchange
  (function () {
    const k = kit.begin("f175/a2");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what a thicker barrier does to the diffusion distance. Then say what that does to the rate of oxygen transfer when other conditions stay comparable.";

    const structure = [
      mc("cord", "Recall", "What does the umbilical cord carry?", 2,
        "Foetal blood between the foetus and the placenta.",
        [["Maternal blood between the uterus and the foetus.", "The circulations remain largely separate."],
         ["Air between the foetus and the mother’s lungs.", "The foetus does not breathe air in the uterus."],
         ["Digested food from the mother’s intestine only.", "The cord carries foetal blood."]],
        "The foetus is connected to the placenta by the umbilical cord, which carries foetal blood between them.",
        ["Whose blood runs through the cord?"], "Go back to the paragraph on the placenta."),
      mc("villi", "Recall", "What do chorionic villi contain, and what surrounds them?", 0,
        "Foetal vessels, bathed by maternal blood.",
        [["Maternal vessels, bathed by foetal blood.", "The villi contain foetal vessels and the maternal blood is outside."],
         ["Foetal and maternal blood mixed together.", "The circulations remain largely separate."],
         ["Air spaces, bathed by amniotic fluid.", "The villi contain foetal vessels."]],
        "Chorionic villi contain foetal vessels and are bathed by maternal blood. The circulations remain largely separate.",
        ["Which blood is inside the villus?"], "Go back to the paragraph on villi."),
      mc("area", "Predict", guided.prompt, 1,
        "Fewer villi in contact with maternal blood.",
        [["A faster foetal pulse and nothing else changing.", "A faster pulse alone does not directly reduce exchange area."],
         ["Mixing of the two circulations being stopped.", "The circulations are already largely separate."],
         ["More capillaries inside each villus than before.", "More capillaries would tend to help exchange."]],
        guided.explanation, guided.hints, "Go back to the paragraph on villi.")
    ];

    const exchange = [
      mc("gradient", "Interpret", "Why does oxygen move from maternal blood to foetal blood?", 3,
        "It moves down its gradient across the placental barrier.",
        [["It is pumped across using energy from the foetal heart.", "The model describes movement down a gradient."],
         ["It moves because the two bloods mix in the villus.", "The circulations remain largely separate."],
         ["It moves from low concentration to high concentration.", "Movement is down the gradient, from high to low."]],
        "Oxygen moves down its gradient across the placental barrier. Foetal capillaries take up oxygen and foetal blood carries it away.",
        ["Which side has the higher oxygen concentration?"], "Go back to the worked example."),
      mc("co2", "Interpret", "In which direction does carbon dioxide move across the placental barrier?", 2,
        "From foetal blood to maternal blood.",
        [["From maternal blood to foetal blood.", "That is the direction of oxygen."],
         ["It does not cross the placental barrier at all.", "Carbon dioxide moves in the opposite direction to oxygen."],
         ["From the villi into the umbilical cord only.", "Carbon dioxide leaves the foetal blood across the barrier."]],
        "Carbon dioxide moves in the opposite direction to oxygen.",
        ["What did the paragraph say about the opposite direction?"], "Go back to the worked example."),
      mc("features", "Link", "Which features help exchange across the placenta?", 1,
        "A large area and short diffusion distances.",
        [["A small area and long diffusion distances.", "That would reduce exchange."],
         ["Mixing of maternal and foetal circulations.", "The circulations remain largely separate."],
         ["A thick barrier between the two blood supplies.", "A thick barrier would increase the diffusion distance."]],
        "A large area and short diffusion distances help exchange.",
        ["Which gives the best surface for diffusion?"], "Go back to the worked example.")
    ];

    finishWith(k, [
      { type: "input", key: "structure", heading: "Structure of the placenta", paragraphs: [lesson.explain[0], lesson.explain[1]], figures: () => flat(lesson.explainDiagrams, [0, 1]) },
      { type: "set", id: "structure", heading: "Describe the structure", reteachInput: "structure", qs: structure },
      { type: "input", key: "exchange", heading: "Exchange across the barrier", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [1]) },
      { type: "set", id: "exchange", heading: "Follow the exchange", reteachInput: "exchange", qs: exchange },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();
  // ------------------------------------------------------------ a3 causes of reduced fertility
  (function () {
    const k = kit.begin("f175/a3");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;
    apply.reteach = "Say what motility does for a sperm on its journey. Then say how fewer sperm arriving would change the chance of fertilisation.";

    const pre = mc("pre", "", "Which structure carries a released oocyte towards the uterus?", 1,
      "The oviduct (Fallopian tube).",
      [["The vas deferens, which carries sperm from the epididymis.", "The vas deferens is part of the male route."],
       ["The urethra, which carries semen out of the body.", "The urethra is part of the male route."],
       ["The ovarian follicle, which holds the developing oocyte.", "The follicle stays in the ovary."]],
      "The oviduct receives the released oocyte and moves it along towards the uterus.",
      ["Which tube opens near the ovary?"], "Read the opening question and its answer.");

    const steps = [
      mc("steps", "Recall", "Which list names steps at which fertility can be affected?", 2,
        "Gamete production, ovulation, transport and implantation.",
        [["Gamete production, digestion, transport, absorption and excretion.", "Digestion and excretion are not steps in reproduction."],
         ["Ovulation, ventilation, fertilisation, gas exchange and growth.", "Ventilation and gas exchange are not steps in reproduction."],
         ["Gamete production, circulation, growth, ageing and repair only.", "Those are not the steps that the lesson describes."]],
        "Fertility can be affected by gamete production, ovulation, transport or conditions affecting fertilisation and implantation.",
        ["Follow the gametes from production to attachment."], "Go back to the paragraph on fertility."),
      mc("ovulation", "Apply", guided.prompt, 1,
        "Release of a secondary oocyte.",
        [["Sperm maturation in the epididymis.", "Sperm maturation is a separate step in the male route."],
         ["Attachment of an already developed blastocyst.", "Attachment comes after ovulation and fertilisation."],
         ["Movement of sperm along the vas deferens.", "Sperm movement is a separate step in the male route."]],
        guided.explanation, guided.hints, "Go back to the paragraph on fertility."),
      mc("several", "Interpret", "A finding shows low fertility at one step. What does this tell you about its cause?", 0,
        "It may have several explanations, so is not conclusive.",
        [["It identifies one single cause with complete certainty.", "A finding at one step may have several explanations."],
         ["It shows that all of the other steps must be normal.", "The other steps may not have been tested."],
         ["It shows that the couple can never conceive naturally.", "A single finding does not show that conception is impossible."]],
        "A finding at one step may have several explanations.",
        ["Can one result rule out every other cause?"], "Go back to the paragraph on fertility.")
    ];

    const blocked = [
      mc("both", "Interpret", "Both oviducts are obstructed. What can still happen?", 3,
        "Gametes can still be produced, but their chance of meeting falls.",
        [["Gametes cannot be produced because the ducts are blocked.", "Gamete production is separate from the obstruction."],
         ["Fertilisation happens normally in the uterine lining.", "Fertilisation usually occurs in an oviduct."],
         ["The oocyte is no longer released from the follicle.", "Ovulation is a separate step from the obstruction."]],
        "An oocyte and sperm may still be produced. The obstruction can reduce their chance of meeting in an oviduct.",
        ["Which step is blocked: making gametes, or meeting?"], "Go back to the blocked-oviduct example."),
      mc("meeting", "Explain", "Why does a blocked oviduct reduce the chance of fertilisation?", 2,
        "Sperm and oocyte have less chance of meeting in an oviduct.",
        [["The oocyte can no longer form inside the ovary.", "The oocyte is still produced in the ovary."],
         ["The sperm can no longer be produced in the testis.", "The obstruction does not affect sperm production."],
         ["The uterus can no longer attach a blastocyst.", "The obstruction comes before implantation."]],
        "The obstruction can reduce the chance of the gametes meeting in an oviduct.",
        ["Where do the gametes normally meet?"], "Go back to the blocked-oviduct example.")
    ];

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "steps", heading: "Where fertility can be affected", paragraphs: [lesson.explain[0]], figures: () => flat(lesson.explainDiagrams, [0]) },
      { type: "set", id: "steps", heading: "Match a finding to a step", reteachInput: "steps", qs: steps },
      { type: "input", key: "blocked", heading: "Worked example: blocked oviducts", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "blocked", heading: "Explain the effect of a blockage", reteachInput: "blocked", qs: blocked },
      { type: "ask", id: "apply", heading: "Try it yourself", q: apply }
    ]);
  })();

  // ------------------------------------------------------------ a4 IVF and ICSI
  (function () {
    const k = kit.begin("f175/a4");
    if (!k) return;
    const { lesson, mc } = k;
    const guided = [].concat(lesson.guided)[0];
    const apply = lesson.apply;

    const pre = mc("pre", "", "Where does fertilisation normally take place?", 0,
      "In an oviduct, where sperm and oocyte meet.",
      [["In the uterus, where the embryo grows.", "Implantation happens in the uterus, after fertilisation."],
       ["In the ovary, inside the follicle.", "The oocyte is released from the follicle before fertilisation."],
       ["In the vagina, where sperm are deposited.", "Sperm travel on to the oviduct to meet the oocyte."]],
      "Fertilisation normally takes place in an oviduct, so the oocyte and sperm have to meet there.",
      ["Where do the gametes meet?"], "Read the opening question and its answer.");

    const methods = [
      mc("ivf", "Recall", "What does in vitro fertilisation (IVF) involve?", 1,
        "Fertilisation outside the body, then later embryo transfer.",
        [["Fertilisation inside the uterus, then embryo removal.", "IVF fertilisation takes place outside the body."],
         ["Injecting hormones to release oocytes into the uterus.", "IVF is defined by fertilisation outside the body."],
         ["Placing sperm directly into the uterus of the woman.", "That is not fertilisation outside the body."]],
        "In vitro fertilisation (IVF) involves fertilisation outside the body and later embryo transfer.",
        ["What does in vitro mean for the location?"], "Go back to the paragraph on IVF."),
      mc("icsi", "Apply", guided.prompt, 2,
        "Injecting an individual sperm into an oocyte.",
        [["Transferring an embryo into the uterus.", "Embryo transfer happens in conventional IVF as well."],
         ["Preserving an embryo for later use.", "Preserving an embryo is a separate step."],
         ["Placing the oocyte back into the oviduct.", "ICSI is about how fertilisation is attempted."]],
        guided.explanation, guided.hints, "Go back to the paragraph on ICSI."),
      mc("within", "Recall", "How is ICSI related to an IVF cycle?", 3,
        "It is a particular fertilisation method within an IVF cycle.",
        [["It replaces an IVF cycle with a different treatment.", "ICSI is a method used within an IVF cycle."],
         ["It is carried out after the embryo has implanted.", "ICSI is a fertilisation method, so it comes before transfer."],
         ["It is used only after a natural pregnancy has begun.", "ICSI is used within an IVF cycle."]],
        "ICSI is a particular fertilisation method within an IVF cycle in which one sperm is injected into an oocyte.",
        ["Is ICSI inside IVF or instead of IVF?"], "Go back to the paragraph on ICSI.")
    ];

    const transfer = [
      mc("bypass", "Interpret", "Fertilisation is attempted outside the body. Which part of the usual journey is bypassed?", 0,
        "The usual journey through the oviduct.",
        [["The release of the oocyte from the follicle.", "Oocytes still need to be obtained for IVF."],
         ["The later growth of the embryo in the uterus.", "The embryo is still placed in the uterus."],
         ["The production of sperm in the seminiferous tubules.", "Sperm are still needed from the male."]],
        "When fertilisation is attempted outside the body, the usual journey through the oviduct is bypassed.",
        ["Where does fertilisation normally occur?"], "Go back to the worked example."),
      mc("transferred", "Evaluate", apply.prompt, 1,
        "The embryo has been placed in the uterus and may implant.",
        [["The pregnancy has necessarily started.", "Implantation is a later process and its occurrence is uncertain."],
         ["Fertilisation now normally occurs in the uterine lining.", "Fertilisation happened before transfer."],
         ["The embryo has already attached to the endometrium.", "Attachment would be a later event."]],
        "Transfer places an embryo in the uterus. Implantation is still a later process, and its occurrence is uncertain.",
        ["Does transfer guarantee attachment?"], "Go back to the worked example.")
    ];

    const written = {
      prompt: "A fictional couple’s sperm cannot enter the oocyte during conventional insemination in an IVF cycle. Explain which step ICSI addresses and why a later embryo transfer would still not guarantee a pregnancy.",
      points: ["ICSI addresses fertilisation because one sperm is injected into the oocyte.",
        "An embryo can form and be transferred to the uterus.",
        "Implantation is a later process and may not occur, so pregnancy is not guaranteed."],
      explanation: "ICSI changes how fertilisation is attempted. Transfer places an embryo in the uterus, but implantation is a separate later step.",
      hints: ["Say which step ICSI changes, then which later step transfer cannot guarantee."],
      reteach: "Separate fertilisation from implantation. Say which method addresses the first, and why the second is still uncertain after transfer."
    };

    finishWith(k, [
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "methods", heading: "IVF and ICSI", paragraphs: [lesson.explain[0], "In either method, if fertilisation produces a zygote, it can divide by mitosis to form an early embryo."] },
      { type: "set", id: "methods", heading: "Separate IVF from ICSI", reteachInput: "methods", qs: methods },
      { type: "input", key: "transfer", heading: "What transfer does and does not do", review: lesson.model.map((step, i) => i + 1), paragraphs: lesson.model, figures: () => flat(lesson.modelDiagrams, [0]) },
      { type: "set", id: "transfer", heading: "Check the lesson", reteachInput: "transfer", qs: transfer },
      { type: "ask", id: "apply", heading: "Try it yourself", q: written }
    ]);
  })();
})();
