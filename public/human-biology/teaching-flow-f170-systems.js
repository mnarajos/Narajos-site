/* F170 2.1.4 transplants and artificial organs, 2.2.1 organ systems, 3.2.2 brain and spinal cord
   and 3.3.3 reproduction and ageing, each as one page that alternates teaching and questions. These
   lessons were short recaps before. The teaching text keeps the specification content of the earlier
   key ideas and adds worked reasoning. Only the opening check is GCSE level. New questions are
   drafts for teacher review. Saved answers are keyed by the explicit ids below. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const T = window.KeystoneHumanTeaching;
  if (!kit || !T || !window.KeystoneHumanLessons) return;
  const FIGS = {
    "f170/2.1.4/0": [
      null,
      {"src": "/human-biology/f170-transplant-risk.svg", "width": 280, "height": 390, "compact": true, "alt": "A donor and recipient share some schematic tissue-marker symbols. Matching helps assess compatibility. A medicine symbol represents immunosuppression, which reduces immune responses against the transplanted organ. Neither approach makes rejection impossible.", "caption": "Compare the donor and recipient markers, then the reduced immune response to the organ. Matching and immunosuppressants can reduce rejection risk; rejection is still possible. The symbols are illustrative, not test results."},
    ],
    "f170/2.1.4/1": [
      {"src": "/human-biology/ventricular-assist.svg", "width": 280, "height": 300, "compact": true, "alt": "A simplified ventricular assist device carries blood from the left ventricle through a pump to the aorta, supporting circulation.", "caption": "Follow blood from the ventricle through the assist pump to the aorta. Such support may bridge to recovery or transplant; infection and clotting remain possible."},
      {"src": "/human-biology/f170-vad-risks.svg", "width": 280, "height": 360, "compact": true, "alt": "A schematic shows germs near a driveline passing through skin; organisms may enter at the exit site in some ventricular assist devices. A second schematic shows a clot within a blood pathway that can obstruct flow. These are possible complications, not inevitable outcomes.", "caption": "Compare two possible complications of a ventricular assist device: infection at a driveline exit and a clot affecting blood flow. Not every device or patient experiences these problems."},
    ],
    "f170/2.1.4/2": [
      {"src": "/human-biology/valve-repair.svg", "width": 280, "height": 604, "compact": true, "alt": "A section through the whole heart, showing all four chambers, drawn twice while the ventricles relax. Before repair, the leaflets of the valve between the left ventricle and the aorta leave a gap, and some blood flows back from the aorta into the ventricle. After repair, the leaflets meet and no blood flows back.", "caption": "Compare the valve between the left ventricle and the aorta in the two drawings. Repair lets the leaflets meet, so blood no longer flows back. The patient keeps their own heart; results vary with the problem and the procedure."},
    ],
    "f170/2.2.1/1": [
      null,
      {"src": "/human-biology/f170-nephron-overview.svg", "width": 280, "height": 425, "compact": true, "alt": "Blood reaches a glomerulus inside the capsule, where fluid is filtered into the nephron. The capsule opens into one continuous tubule that ends in the collecting duct, with its fill fading from pale filtrate to yellow urine. Some water and ions return from the tubule to a blood capillary; remaining fluid and wastes continue as urine. The pathway is simplified.", "caption": "Follow filtration into the tubule, then reabsorption of some water and ions back to blood. Remaining fluid and wastes form urine. The tube is one continuous passage, and its colour fades from pale filtrate to yellow urine (schematic colour). This overview omits secretion and detailed tubule regions."},
    ],
    "f170/3.2.2/1": [
      {"src": "/human-biology/f170-medulla-control.svg", "width": 280, "height": 326, "compact": true, "alt": "A side-view schematic highlights the medulla in the lower brainstem above the spinal cord. Arrows connect it to heart-rate regulation and the muscles of breathing. The arrows indicate functions, not anatomical nerve routes; other brainstem regions also contribute.", "caption": "Locate the medulla, then follow its contribution to heart-rate regulation and breathing muscles. The pons and other circuits also influence breathing; arrows are functional, not nerve maps."},
      {"src": "/human-biology/hypothalamus-pituitary.svg", "width": 280, "height": 276, "compact": true, "alt": "A simplified side view locates the hypothalamus within the brain and the pituitary below it, linked by a stalk. The hypothalamus helps regulate homeostasis and influences pituitary activity.", "caption": "Locate the hypothalamus and the pituitary below it. The hypothalamus helps regulate homeostasis and influences pituitary activity."},
    ],
    "f170/3.2.2/2": [
      {"src": "/human-biology/meninges-csf.svg", "width": 280, "height": 360, "compact": true, "alt": "A schematic section shows skull, dura, arachnoid, a cerebrospinal-fluid-filled subarachnoid space, pia, and brain tissue containing a ventricle with cerebrospinal fluid.", "caption": "Locate the CSF-filled space around the brain and the ventricle within it. The layers are exaggerated for clarity."},
    ],
    "f170/3.3.3/0": [
      {"src": "/human-biology/f170-menopause-change.svg", "width": 280, "height": 420, "compact": true, "alt": "A schematic compares ovarian follicular activity before and after decline, with changing hormone patterns followed by irregular cycles and eventual cessation of periods. Hot flushes and vaginal dryness can occur, but experiences vary.", "caption": "Follow declining follicular activity to changing ovarian hormones and menstrual cycles. The follicle symbols are not counts; symptoms vary."},
    ],
    "f170/3.3.3/1": [
      {"src": "/human-biology/f170-menopause-therapy.svg", "width": 280, "height": 412, "compact": true, "alt": "Two sections. A skin patch on the skin: hormone passes by simple diffusion through the skin into a blood capillary and is carried to the whole body. Vaginal oestrogen on the lining of the vagina: the hormone passes into the lining and acts mainly there.", "caption": "Compare where the hormone goes. From a skin patch it enters the blood and reaches the whole body, so it can relieve hot flushes. Vaginal oestrogen acts mainly in the lining of the vagina, so it can relieve dryness but does not treat hot flushes."},
    ],
    "f170/3.3.3/2": [
      {"src": "/human-biology/f170-prostate-enlargement.svg", "width": 280, "height": 268, "compact": true, "alt": "Two simplified sections show the urethra running from the bladder through the prostate; an enlarged prostate can narrow the channel and affect urination.", "caption": "Compare the urethra through each prostate. Enlargement can restrict urine flow but does not always cause symptoms; these drawings are not to scale."},
      {"src": "/human-biology/f170-age-fertility.svg", "width": 280, "height": 370, "compact": true, "alt": "Two schematic ovaries show a general decline in remaining follicles with age. An upward arrow notes that some pregnancy risks, such as miscarriage, increase with maternal age on average. Symbols are not counts or predictions for an individual.", "caption": "Compare these qualitative examples: follicle reserve generally falls with age, and some pregnancy risks can increase. Fertility and pregnancy outcomes vary between individuals; the dots are not measurements."},
    ],
  };
  const written = T.written;
  const lessons = window.KeystoneHumanLessons;

  // ------------------------------------------------------------ 2.1.4 transplants
  (function () {
    lessons["f170/2.1.4"] = {
      revision: 1,
      goal: "Compare transplant, mechanical support and repair, and explain the limits of each.",
      explain: [
        "A donor organ can replace a failing organ. The recipient's immune system can recognise antigens on the donor cells as foreign and attack the organ, which is rejection. Matching donor and recipient markers reduces the risk, and immunosuppressant medicines reduce immune activity against the organ. Neither makes rejection impossible, and suppressing the immune system also weakens defence against infection.",
        "Artificial or mechanical support can take over part of an organ's work. A ventricular assist device carries blood from the left ventricle through a pump to the aorta. Such a device can bridge to recovery or to a transplant. It carries its own burdens: infection, clotting (thrombosis), mechanical problems and the resources needed to maintain it.",
        "Corrective surgery can repair a damaged organ without replacing it. Repairing a leaking heart valve so that the leaflets meet again keeps the patient's own organ, so there is no donor tissue to reject. Repair is possible only when enough of the organ can still do its job."
      ],
      table: { caption: "Three ways to restore organ function", head: ["Approach", "What it does", "Main limitation"], rows: [
        ["Transplant", "Replaces the organ with a donor organ", "Immune rejection, and immunosuppressants weaken defence against infection"],
        ["Mechanical support", "Carries out part of the organ's work", "Infection, clotting, mechanical problems and resource burden"],
        ["Corrective surgery", "Repairs the patient's own organ", "Possible only when the organ can still do enough of its work"]
      ] },
      apply: written("A patient receives a well-matched kidney and takes immunosuppressants. A year later they develop a serious chest infection. Explain how the treatment may have contributed, and why doctors cannot simply stop it.",
        ["Immunosuppressants reduce immune activity, which also reduces the defence against pathogens.",
         "This makes a serious infection more likely.",
         "Stopping them could allow the immune system to attack the antigens on the donor kidney, so the doctors must balance the two risks."],
        "The medicine lowers immune activity against the donor organ and also against pathogens, so infections can become more serious. Stopping it risks rejection of the kidney, because matching does not remove all differences in antigens. The doctors balance the risks.",
        ["Name what the medicine acts on. Then say what else that system does."])
    };
    const k = kit.begin("f170/2.1.4");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Say what immunosuppressants reduce. Then name the two things the immune system normally does.";
    const transplantFigs = () => [].concat(lessons["f170/1.1.4.surface"]?.explainDiagrams?.[2] || [], FIGS["f170/2.1.4/0"][1]);

    const pre = mc("pre", "", "What is an antigen?", 2,
      "A molecule that can trigger an immune response.",
      [["A chemical that kills bacteria inside the body.", "An antigen triggers a response. It does not kill bacteria."],
       ["A white blood cell that makes antibodies.", "That describes a lymphocyte. An antigen is a molecule recognised by the immune system."],
       ["A protein made by a pathogen to damage cells.", "Antigens are molecules that trigger a response, not only proteins that damage cells."]],
      "An antigen is a molecule, often on the surface of a cell, that the immune system can recognise. Antigens that are not the body's own can trigger an immune response.",
      ["What does the immune system respond to?"], "An antigen is a molecule the immune system can recognise and respond to.");

    const reject = mc("reject", "Link", "A kidney from an unrelated donor is transplanted. Why might the recipient's immune system attack it?", 1,
      "Recipient immune cells can recognise donor antigens as foreign.",
      [["The donor kidney has no antigens and so cannot be recognised.", "Donor cells carry antigens. Differences from the recipient's own can be recognised."],
       ["The recipient's immune system always attacks every organ.", "The immune system normally recognises the body's own antigens."],
       ["The donor kidney is too large for the recipient's body.", "Size can matter surgically, but the attack described is an immune response."]],
      "Cells of the donor organ carry antigens. If these differ from the recipient's own, the immune system can recognise them as foreign and respond.",
      ["What is different between the donor cells and the recipient's own cells?"], "Read the first paragraph and look at the marker symbols.");

    const set1 = [
      mc("matching", "Link", "Why does matching donor and recipient markers reduce the risk of rejection?", 0,
        "Fewer of the donor's antigens differ from the recipient's own.",
        [["The donor organ has no antigens once it has been matched.", "A matched organ still carries antigens, and some may differ."],
         ["The recipient's immune system is removed by matching.", "Matching does not remove the immune system. Medicines reduce its activity."],
         ["Matching makes the organ grow to the correct size.", "Matching of markers concerns antigens, not organ size."]],
        "Fewer differences in antigens means less for the recipient's immune system to recognise as foreign, so the response is less likely or weaker.",
        ["What does matching make more similar?"], "Read the first paragraph."),
      mc("not-zero", "Evaluate", "A surgeon says that a matched organ means rejection cannot happen. Which response is best?", 2,
        "Disagree: matching reduces the risk, but remaining differences can still be recognised.",
        [["Agree: matching removes every difference in antigens.", "Matching reduces differences and does not remove all of them."],
         ["Agree: immunosuppressants are not needed after a match.", "Medicines are usually still needed to reduce immune activity."],
         ["Disagree: matching has no effect on the risk of rejection.", "Matching does reduce the risk."]],
        "Matching lowers the chance and the strength of rejection. Remaining antigen differences can still trigger a response.",
        ["Does matching reduce the risk, or remove it?"], "Read the first paragraph."),
      mc("infection", "Link", "Why does taking immunosuppressants increase the risk of infection?", 3,
        "They reduce immune activity against pathogens as well as against the donor organ.",
        [["They kill the white blood cells that remove the donor organ's antigens.", "They reduce immune activity generally and do not target only one antigen."],
         ["They introduce pathogens into the body with each dose.", "The medicines do not contain pathogens."],
         ["They stop the donor organ from making antigens.", "The medicines act on the immune response, not on the donor antigens."]],
        "Immunosuppressants lower the activity of the immune system as a whole. This reduces the response to the donor organ and also the defence against pathogens.",
        ["What else does the immune system do besides responding to a donor organ?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("bridge", "Apply", "A patient waiting for a heart transplant is fitted with a ventricular assist device. What role does the device have?", 1,
        "It supports circulation as a bridge until a transplant or recovery.",
        [["It replaces the heart permanently and removes every risk.", "The device is described as a bridge and carries risks of its own."],
         ["It prevents the immune system from rejecting the new heart.", "The device does not act on the immune system."],
         ["It repairs the damaged valve so that no transplant is needed.", "A device that pumps blood does not repair the valve."]],
        "An assist device carries blood from the left ventricle to the aorta, which supports circulation. It can bridge to recovery or to transplant.",
        ["What does the device do to the blood, and for how long?"], "Read the second paragraph."),
      mc("risks", "Link", "Which pair lists risks of mechanical organ support?", 0,
        "Infection and clotting.",
        [["Rejection of donor antigens and ageing of the donor.", "A mechanical device has no donor tissue to reject."],
         ["Lower blood pressure and extra donor cells.", "Neither is a risk named for mechanical support, and a device has no donor cells."],
         ["Growth of a new organ and a need for no maintenance.", "Devices do not grow organs and they need maintaining."]],
        "Mechanical support can allow infection and the formation of clots, and it can fail mechanically or need resources to maintain.",
        ["Which risks come from a device, not from donor tissue?"], "Read the second paragraph and look at the risks figure."),
      mc("repair", "Apply", "A heart valve leaks because its leaflets no longer meet, but the heart muscle works well. Which approach is most suitable?", 2,
        "Corrective surgery that repairs the valve and keeps the heart.",
        [["A heart transplant, because repair is never possible.", "Repair is possible where enough of the organ still works, as here."],
         ["Immunosuppressants alone, to stop the valve leaking.", "Immunosuppressants reduce immune activity and do not repair a valve."],
         ["A mechanical device in place of the heart muscle.", "The heart muscle works well, so replacing its work is not needed."]],
        "When the problem is limited and the organ can still do its job, repair keeps the patient's own organ and avoids donor tissue and rejection.",
        ["What part of the organ is damaged, and what part still works?"], "Read the final paragraph and look at the valve figure.")
    ];

    const recap = mc("recap", "Evaluate", "Which statement compares the three approaches correctly?", 3,
      "Repair keeps the patient's own organ, while a transplant brings a risk of rejection.",
      [["A mechanical device carries a risk of rejection and a transplant does not.", "A transplant carries the risk of rejection. A device has no donor antigens."],
       ["Repair always works whatever the damage to the organ.", "Repair is possible only when the organ can still do enough of its work."],
       ["Immunosuppressants reduce infection risk after a transplant.", "Immunosuppressants increase the risk of infection."]],
      "A repaired organ is the patient's own, so there is no donor tissue to reject. Transplants bring a risk of rejection and need immune suppression.",
      ["Which approach uses donor tissue, and which does not?"], "Go back to the comparison table.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "transplant", review: [1], heading: "Replacing an organ", paragraphs: [lesson.explain[0]], figures: transplantFigs },
      { type: "ask", id: "reject", q: reject },
      { type: "set", id: "rejection", heading: "Rejection and its limits", reteachInput: "transplant", qs: set1 },
      { type: "input", key: "support", review: [2], heading: "Mechanical support and repair", paragraphs: [lesson.explain[1], lesson.explain[2]], figures: [].concat(FIGS["f170/2.1.4/1"], FIGS["f170/2.1.4/2"]), table: true },
      { type: "set", id: "options", heading: "Choose and compare approaches", reteachInput: "support", qs: set2 },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 2.2.1 organ systems
  (function () {
    lessons["f170/2.2.1"] = {
      revision: 1,
      goal: "Explain how organs cooperate in systems and trace the effect of a change in one system on another.",
      explain: [
        "Specialised cells contribute to tissues, different tissues work together in an organ, and several organs cooperate in an organ system. A system has a shared function. The circulatory system transports blood and the substances dissolved in it. The respiratory system provides ventilation and gas exchange. The gastrointestinal system digests food and absorbs the products. The renal (excretory) system removes wastes such as urea and regulates water and ions. The musculoskeletal system supports the body and produces movement.",
        "Systems depend on one another, and the circulation links them. Digestion makes substances small enough to absorb, and the blood carries absorbed nutrients to the tissues. The lungs take oxygen into the blood, and the circulation delivers it to the tissues. The kidneys filter the blood, so wastes carried in the blood reach the renal system by the circulation.",
        "To trace the effect of a change, name what is transferred between the systems. If the kidneys filter less, urea is removed more slowly and its concentration in the blood rises. If the small intestine absorbs less glucose, less glucose enters the blood for the tissues to use."
      ],
      apply: written("A person has a condition that reduces absorption of nutrients in the small intestine. Explain, with reference to two organ systems, why their muscles may have less glucose available.",
        ["The gastrointestinal system digests food and absorbs glucose into the blood.",
         "Reduced absorption means less glucose enters the blood.",
         "The circulatory system carries glucose to the muscles, so less is delivered."],
        "Absorption is the step that moves glucose from the gut into the blood. If it is reduced, the circulatory system has less glucose to carry to the muscles, so less is available for respiration.",
        ["Name the system that absorbs glucose and the system that delivers it."])
    };
    const k = kit.begin("f170/2.2.1");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Name the system that moves glucose into the blood. Then name the system that carries it to the muscles.";
    const circulationFigs = () => [].concat(lessons["f170/2.1.3"]?.explainDiagrams?.[0] || []);

    const pre = mc("pre", "", "What is the main function of red blood cells?", 0,
      "To carry oxygen around the body.",
      [["To fight infection by making antibodies.", "White blood cells defend against infection."],
       ["To help blood clot after an injury.", "Platelets help blood to clot."],
       ["To carry digested food from the gut.", "Dissolved nutrients are carried in the plasma."]],
      "Red blood cells contain haemoglobin and carry oxygen from the lungs to the tissues.",
      ["Which blood cell carries haemoglobin?"], "Red blood cells carry oxygen to the tissues.");

    const system = mc("system", "Link", "The stomach, small intestine and liver all contribute to digestion. Which statement is correct?", 2,
      "They are organs that work together as one organ system with a shared function.",
      [["They are tissues, because each contains only one cell type.", "Each of these is an organ, made of several tissues."],
       ["They are separate systems, because each is a different organ.", "Organs that cooperate for a shared function form one system."],
       ["They are cells that have specialised for digestion.", "Cells make up tissues, which make up organs."]],
      "An organ system is a group of organs that cooperate for a shared function. Here the function is digesting food and absorbing the products.",
      ["What do you call organs that share one function?"], "Read the first paragraph.");

    const set1 = [
      mc("pairing", "Recall", "Which pairing of system and function is correct?", 1,
        "Circulatory system: transports blood and dissolved substances.",
        [["Renal system: provides ventilation and gas exchange.", "Ventilation and gas exchange belong to the respiratory system."],
         ["Gastrointestinal system: removes urea in urine.", "The renal system removes urea. The gastrointestinal system digests and absorbs."],
         ["Respiratory system: supports the body and produces movement.", "That describes the musculoskeletal system."]],
        "The circulatory system carries blood and the substances dissolved in it between the other systems.",
        ["Match each system to the job in the first paragraph."], "Read the first paragraph."),
      mc("oxygen", "Link", "Ventilation moves air into the lungs. Why is ventilation alone not enough to supply oxygen to a muscle?", 3,
        "The circulatory system has to carry the oxygen in blood to the muscle.",
        [["Oxygen reaches muscle directly from the air in the lungs.", "Muscle is not in contact with the air in the lungs."],
         ["The gastrointestinal system carries oxygen to muscle.", "That system digests and absorbs food."],
         ["Muscle does not need oxygen when ventilation is working.", "Muscle needs oxygen for aerobic respiration."]],
        "Ventilation and gas exchange put oxygen into the blood. The circulatory system then transports it to the tissues.",
        ["What carries oxygen from the lungs to the muscle?"], "Read the second paragraph."),
      mc("definition", "Recall", "Which description fits an organ system best?", 0,
        "Several organs cooperating to carry out a shared function.",
        [["Several different cells of the same type with one function.", "That describes a tissue."],
         ["One organ made of several tissues.", "That describes an organ."],
         ["A group of organs that work independently of each other.", "Organs in a system coordinate their actions."]],
        "A system coordinates the actions of several organs to achieve a common function.",
        ["How many organs are in a system, and how do they work?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("kidney", "Apply", "A person's kidneys filter blood less effectively. Which change would you predict in the circulatory system?", 2,
        "Urea and other wastes build up in the blood.",
        [["The blood carries less oxygen because the lungs stop working.", "Reduced kidney function does not stop the lungs working."],
         ["The blood contains more of the digested food from the gut.", "Absorption of food from the gut is carried out by a different system."],
         ["The blood vessels contract and stop circulating the blood.", "Reduced filtration does not stop blood circulating."]],
        "The kidneys remove urea from the blood. If they filter less, urea is removed more slowly and its concentration in the blood rises.",
        ["What do the kidneys remove from the blood?"], "Read the final paragraph and look at the nephron figure."),
      mc("independent", "Evaluate", "A student says the respiratory system works independently of the circulatory system. Which response is best?", 1,
        "Disagree: gas exchange puts oxygen into the blood and circulation delivers it.",
        [["Agree: the lungs deliver oxygen straight to every cell.", "Cells in the body get oxygen from the blood."],
         ["Agree: the circulatory system carries only wastes from the kidneys.", "The circulatory system also carries oxygen, nutrients and other substances."],
         ["Disagree: the circulatory system makes the oxygen the body uses.", "Oxygen comes from the air and enters the blood in the lungs."]],
        "The two systems are linked. Gas exchange moves oxygen into the blood, and circulation carries it to the tissues.",
        ["Where does the oxygen go after it enters the blood?"], "Read the second paragraph."),
      mc("reabsorb", "Interpret", "In the nephron figure, some water and ions move back from the tubule into the blood. Which process is this?", 3,
        "Reabsorption.",
        [["Filtration of blood into the tubule.", "Filtration forms the fluid in the tubule. The movement back to blood is reabsorption."],
         ["Ventilation of the lungs.", "Ventilation moves air and is part of the respiratory system."],
         ["Digestion of large molecules.", "Digestion breaks down food and is part of the gastrointestinal system."]],
        "Filtration moves fluid out of the blood into the nephron. Reabsorption returns some water and ions from the tubule to the blood.",
        ["Which direction does the movement shown in the figure take?"], "Follow the arrows in the nephron figure.")
    ];

    const recap = mc("recap", "Apply", "Which sequence traces glucose from a meal to a muscle cell?", 1,
      "Absorbed by the gastrointestinal system, carried in blood by the circulatory system, then taken up by muscle tissue.",
      [["Carried in blood by the circulatory system, absorbed by the gastrointestinal system, then filtered by the renal system.", "Glucose is absorbed into the blood before it can be carried, and it is not filtered out for use by muscle."],
       ["Absorbed by the respiratory system, carried by the renal system, then taken up by bone.", "The respiratory and renal systems are not the route for absorbed glucose."],
       ["Digested by the musculoskeletal system, absorbed by the lungs, then carried by the kidney.", "The musculoskeletal system and lungs do not digest or absorb food."]],
      "Glucose enters the blood at the gut wall, is carried to the tissues by the circulatory system, and is taken up by muscle cells for respiration.",
      ["Where does glucose enter the blood?"], "Read the second paragraph.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "systems", review: [1], heading: "From cells to organ systems", paragraphs: [lesson.explain[0]], figures: circulationFigs },
      { type: "ask", id: "system", q: system },
      { type: "set", id: "systems", heading: "Match systems and functions", reteachInput: "systems", qs: set1 },
      { type: "input", key: "links", review: [2], heading: "How systems depend on each other", paragraphs: [lesson.explain[1], lesson.explain[2]], figures: FIGS["f170/2.2.1/1"].slice(1) },
      { type: "set", id: "links", heading: "Trace a change across systems", reteachInput: "links", qs: set2 },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 3.2.2 brain and spinal cord
  (function () {
    lessons["f170/3.2.2"] = {
      revision: 1,
      goal: "Relate regions of the brain, and the coverings of the central nervous system, to their roles.",
      explain: [
        "The central nervous system (CNS) is the brain and the spinal cord. The cerebrum is made of two cerebral hemispheres, and it supports higher processing and voluntary function. The cerebellum sits below the back of the cerebrum and helps coordinate movement and balance. Damage to a region tends to affect the functions that region supports.",
        "The medulla contains centres that are important in the control of the cardiovascular and respiratory systems, and it continues into the spinal cord. The hypothalamus lies near the base of the brain. It helps regulate body temperature and influences the pituitary gland, which hangs below it on a stalk. Other brain regions also contribute to breathing and to regulation, so the arrows in the diagrams show functions and not nerve routes.",
        "The meninges are membranes that protect the CNS. Cerebrospinal fluid (CSF) cushions the brain and spinal cord and circulates within the ventricles of the brain and in the space around the CNS. Because CSF surrounds the CNS, a sample can be tested when infection of the CNS is suspected. Taking a sample by lumbar puncture is an investigation, not a treatment."
      ],
      apply: written("A first patient has damage to the cerebellum, and a second has damage to the medulla. Compare the functions most likely to be affected in each patient and explain why the second is the more urgent.",
        ["Cerebellum damage affects the coordination of movement and balance, so movements are unsteady.",
         "Medulla damage affects centres controlling breathing and heart rate.",
         "These functions are needed to stay alive, so medulla damage is more urgent."],
        "The cerebellum coordinates movement and balance, so damage causes unsteady, poorly coordinated movement. The medulla contains centres for breathing and for control of the cardiovascular system, which are needed continuously, so damage there is more urgent.",
        ["Say what each region controls, then say which function cannot stop."])
    };
    const k = kit.begin("f170/3.2.2");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "State what each region is associated with. Then decide which function the body cannot do without.";
    const regionFigs = () => [].concat(lessons["f176/a1"]?.explanationDiagram || []);

    const pre = mc("pre", "", "Which two organs make up the central nervous system?", 2,
      "The brain and the spinal cord.",
      [["The brain and the nerves in the arm.", "Nerves outside the brain and spinal cord are part of the peripheral nervous system."],
       ["The spinal cord and the heart.", "The heart is not part of the nervous system."],
       ["The brain and the pituitary gland.", "The pituitary gland is part of the endocrine system."]],
      "The central nervous system is the brain and the spinal cord. Nerves that run out to the rest of the body are the peripheral nervous system.",
      ["Which parts are in the head and down the back?"], "The CNS is the brain and the spinal cord.");

    const balance = mc("balance", "Apply", "A patient understands speech and can move voluntarily, but has unsteady movements and difficulty keeping balance. Which region is most likely to be affected?", 1,
      "The cerebellum.",
      [["The medulla.", "The medulla contains centres for breathing and for the cardiovascular system."],
       ["The meninges.", "The meninges are protective membranes and do not coordinate movement."],
       ["The pituitary gland.", "The pituitary gland is part of the endocrine system."]],
      "The cerebellum supports the coordination of movement and balance. Understanding speech and voluntary movement point to the cerebrum working.",
      ["Which region coordinates movement?"], "Read the first paragraph.");

    const set1 = [
      mc("medulla", "Apply", "After an injury, a person cannot adjust their breathing rate and heart rate automatically. Which region is most directly associated with automatic control of these?", 2,
        "The medulla.",
        [["The cerebellum.", "The cerebellum is associated with movement and balance."],
         ["The cerebrum.", "The cerebrum is associated with higher processing and voluntary function."],
         ["The spinal cord.", "The spinal cord carries signals. The centres controlling these functions are in the medulla."]],
        "The medulla contains centres that are important in the control of the cardiovascular and respiratory systems.",
        ["Which region contains centres for heart rate and breathing?"], "Read the second paragraph and look at the medulla figure."),
      mc("hypothalamus", "Link", "Which structure regulates aspects of homeostasis and influences the pituitary gland?", 0,
        "The hypothalamus.",
        [["The cerebellum.", "The cerebellum coordinates movement and balance."],
         ["The medulla.", "The medulla contains centres for breathing and the cardiovascular system."],
         ["The meninges.", "The meninges are protective membranes."]],
        "The hypothalamus lies above the pituitary and influences it, which links the nervous system to hormone control.",
        ["Which structure sits above the pituitary in the figure?"], "Look at the hypothalamus and pituitary figure."),
      mc("cerebellum", "Evaluate", "A student says the cerebellum starts voluntary movements. Which response is best?", 3,
        "Disagree: it coordinates movement and balance, and the cerebrum supports voluntary function.",
        [["Agree: the cerebellum is the main region for higher processing and voluntary choices.", "Higher processing is associated with the cerebrum."],
         ["Agree: the cerebellum controls breathing and heart rate.", "Those centres are in the medulla."],
         ["Disagree: the cerebellum has no role in movement.", "The cerebellum supports coordination of movement."]],
        "The cerebellum supports coordination and balance. Voluntary function and higher processing are supported by the cerebrum.",
        ["Which region is linked to voluntary function?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("csf", "Recall", "What is the role of cerebrospinal fluid?", 1,
        "It cushions the brain and spinal cord and circulates around the CNS.",
        [["It carries nerve impulses from the brain to the muscles and glands.", "Nerve impulses are carried by neurones, not by the fluid."],
         ["It makes hormones that control the pituitary gland.", "Hormone release from the pituitary is controlled by the hypothalamus."],
         ["It forms the bony covering of the brain.", "The skull forms the bony covering. The fluid cushions."]],
        "CSF cushions the CNS and circulates in the ventricles and in the space around the brain and spinal cord.",
        ["Where does the fluid circulate, and what does it do?"], "Look at the meninges and CSF figure."),
      mc("sample", "Link", "Why might CSF be sampled when infection of the CNS is suspected?", 0,
        "It can be tested for microorganisms, immune cells and chemical changes.",
        [["It is a treatment that removes the infection from the whole CNS at once.", "A lumbar puncture is an investigation and not a treatment."],
         ["It contains the nerve cells that carry the infection.", "CSF is a fluid around the CNS and is not made of nerve cells."],
         ["It shows the size of the brain regions affected.", "Size of regions is shown by imaging, and CSF testing looks at contents."]],
        "CSF surrounds the CNS, so a sample can show microorganisms, immune cells or chemical changes that suggest infection.",
        ["What can be looked for in a fluid sample?"], "Read the final paragraph."),
      mc("meninges", "Evaluate", "Which statement about the meninges is correct?", 2,
        "They are membranes that protect the brain and spinal cord.",
        [["They are regions of the brain that control movement.", "Regions that control movement include the cerebrum and cerebellum."],
         ["They are fluid-filled spaces inside the brain.", "The fluid-filled spaces inside the brain are the ventricles."],
         ["They are nerves that carry signals to the pituitary gland.", "The meninges are membranes and not nerves."]],
        "The meninges are protective membranes around the brain and spinal cord. CSF lies in the space beneath them.",
        ["Are the meninges membranes, regions or nerves?"], "Look at the layers in the figure.")
    ];

    const recap = mc("recap", "Link", "Which pairing of region and role is correct?", 3,
      "Hypothalamus: regulates aspects of homeostasis and influences the pituitary.",
      [["Cerebellum: contains the centres that control breathing and heart rate.", "Those centres are in the medulla."],
       ["Medulla: supports voluntary movement and higher processing.", "Those are associated with the cerebrum."],
       ["Cerebrum: coordinates balance and the timing of movement.", "That is associated with the cerebellum."]],
      "The hypothalamus regulates aspects of homeostasis and influences the pituitary. The other pairings give a role to the wrong region.",
      ["Match each region to its role in the first two paragraphs."], "Go back to the first two paragraphs.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "regions", review: [1], heading: "Regions of the brain", paragraphs: [lesson.explain[0]], figures: regionFigs },
      { type: "ask", id: "balance", q: balance },
      { type: "input", key: "centres", review: [2], heading: "Control centres", paragraphs: [lesson.explain[1]], figures: FIGS["f170/3.2.2/1"] },
      { type: "set", id: "regions", heading: "Match a region to its role", reteachInput: "centres", qs: set1 },
      { type: "input", key: "protection", review: [3], heading: "Protecting the CNS", paragraphs: [lesson.explain[2]], figures: FIGS["f170/3.2.2/2"] },
      { type: "set", id: "protection", heading: "Meninges and cerebrospinal fluid", reteachInput: "protection", qs: set2 },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 3.3.3 reproduction and ageing
  (function () {
    lessons["f170/3.3.3"] = {
      revision: 1,
      goal: "Explain the hormonal changes of menopause, the limits of hormone therapy and ageing changes in fertility and the prostate.",
      explain: [
        "Menopause follows a decline in the function of the ovarian follicles. Less cyclical hormone production by the ovaries changes the stimulation of the uterine lining, so regular menstrual cycles cease. Symptoms can include vasomotor changes and urogenital symptoms. Altered oestrogen levels can affect thermoregulation, which contributes to hot flushes. Experiences vary between women.",
        "Hormone therapy may relieve symptoms. A skin patch delivers hormone into the blood and can relieve hot flushes. Vaginal oestrogen acts mainly in vaginal tissue and can relieve dryness, but it does not treat hot flushes. Whether a therapy is suitable depends on the individual's benefits, risks and clinical circumstances.",
        "Benign prostatic enlargement can obstruct the urethra and affect urination, because the prostate surrounds the first part of the urethra. Enlargement does not always cause symptoms. Fertility and the risks of pregnancy also change with age. For example, the risk of chromosomal abnormalities increases with maternal age."
      ],
      apply: written("A woman of 52 has not had a period for a year and has frequent hot flushes. She asks whether hormone therapy is suitable for her. Explain why menopause occurs and why the decision about hormone therapy should consider her individual circumstances.",
        ["Follicular function declines, so the ovaries make less cyclical oestrogen and the uterine lining is no longer stimulated regularly, and periods stop.",
         "Changes in oestrogen affect thermoregulation, which contributes to hot flushes.",
         "Hormone therapy may relieve symptoms, but benefits and risks differ between individuals, so her health history and circumstances must be considered."],
        "Menopause follows a decline in ovarian follicle function, so cyclical hormone production falls and the cycle stops. Altered oestrogen contributes to hot flushes. Therapy can relieve symptoms, but its benefits and risks depend on the individual, so a clinician considers her circumstances.",
        ["Link the decline in follicles to the hormones, then say why the same treatment may not suit everyone."])
    };
    const k = kit.begin("f170/3.3.3");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.apply.reteach = "Trace the decline in follicle activity to the hormones and the cycle. Then say why benefits and risks differ between people.";

    const pre = mc("pre", "", "Which gland releases FSH and LH?", 1,
      "The pituitary gland.",
      [["The ovary.", "The ovary releases oestrogen and progesterone, which respond to FSH and LH."],
       ["The thyroid gland.", "The thyroid gland releases thyroxine."],
       ["The adrenal gland.", "The adrenal glands release adrenaline and other hormones."]],
      "FSH and LH are released by the pituitary gland. They act on the ovary.",
      ["Which gland sits below the hypothalamus?"], "The pituitary gland releases FSH and LH.");

    const lining = mc("lining", "Link", "As a woman approaches menopause, fewer follicles develop. What is the direct effect on the uterine lining?", 0,
      "Less cyclical stimulation means the lining no longer builds up and breaks down.",
      [["The lining is stimulated more strongly by a rise in the cyclical hormones.", "Cyclical hormone production falls, so stimulation weakens."],
       ["The lining is replaced by a second lining each month.", "A cycle of build-up and breakdown stops. A second lining does not form."],
       ["The lining stops responding to every hormone for life.", "The lining still responds to hormones. What changes is the cyclical supply."]],
      "Fewer follicles mean less cyclical hormone production, so the uterine lining is no longer stimulated in the regular pattern of a cycle.",
      ["What does the ovary produce in a cycle?"], "Read the first paragraph and follow the arrows in the figure.");

    const set1 = [
      mc("periods", "Link", "Which statement best explains why periods stop at menopause?", 2,
        "Follicular function declines, so ovarian hormones no longer follow a regular cycle.",
        [["The pituitary gland stops releasing every hormone.", "The pituitary continues to release hormones. The ovarian response declines."],
         ["The uterus releases many eggs at the same time.", "The ovaries release eggs, and a decline in follicles reduces ovulation."],
         ["The uterine lining thickens permanently and can no longer be shed by the body.", "The cycle of build-up and shedding stops because hormone stimulation changes."]],
        "Menopause follows the decline of follicular function, so cyclical hormone production falls and regular cycles cease.",
        ["Which organ's function is declining?"], "Read the first paragraph."),
      mc("flush", "Link", "Which symptom is described as a vasomotor symptom of menopause?", 3,
        "Hot flushes.",
        [["Vaginal dryness, which is a urogenital symptom.", "Dryness is described as a urogenital symptom."],
         ["Heavier bleeding at each ovulation.", "Menopause is linked to the end of cycles."],
         ["A rise in the number of follicles.", "Menopause follows a decline in follicular function."]],
        "Hot flushes are vasomotor symptoms. Altered oestrogen levels can affect thermoregulation, which contributes to them.",
        ["Which symptom is linked to temperature regulation?"], "Read the first paragraph."),
      mc("vary", "Evaluate", "A student says every woman has the same symptoms at menopause. Which response is best?", 1,
        "Disagree: symptoms and their severity vary between women.",
        [["Agree: the hormonal change is identical in every woman, so symptoms are identical.", "Experiences of menopause vary."],
         ["Agree: hot flushes occur in every woman at the same age.", "Not every woman has hot flushes, and the age varies."],
         ["Disagree: menopause causes no symptoms in any woman.", "Symptoms such as hot flushes and vaginal dryness can occur."]],
        "Menopause follows a decline in ovarian function, but the symptoms that people experience vary.",
        ["Does everyone have the same experience?"], "Read the first paragraph.")
    ];

    const set2 = [
      mc("route", "Apply", "A woman has vaginal dryness only. Which statement about vaginal oestrogen is correct?", 0,
        "It acts mainly in vaginal tissue and relieves dryness, not hot flushes.",
        [["It enters the blood strongly enough to treat hot flushes everywhere.", "Vaginal oestrogen acts mainly in the vaginal tissue."],
         ["It stops all symptoms of menopause in the body.", "It does not treat symptoms such as hot flushes."],
         ["It restores the menstrual cycle to its earlier pattern.", "It acts on vaginal tissue and does not restore cycles."]],
        "Local therapy acts mainly where it is applied. A skin patch delivers hormone into the blood and can relieve hot flushes.",
        ["Where does the hormone act in each route?"], "Look at the therapy figure."),
      mc("everyone", "Evaluate", "A student says hormone therapy should be given to every woman at menopause because it relieves symptoms. Which response is best?", 3,
        "Disagree: suitability depends on individual benefits, risks and circumstances.",
        [["Agree: if a therapy relieves symptoms it is suitable for every person.", "Relief of symptoms does not remove the need to consider risks."],
         ["Agree: hormone therapy has no risks to consider.", "Therapy has benefits and risks that differ between individuals."],
         ["Disagree: hormone therapy cannot relieve any symptoms.", "It may relieve symptoms such as hot flushes."]],
        "Therapy may relieve symptoms, but whether it is suitable depends on the person's benefits, risks and circumstances.",
        ["What should be weighed up for each individual?"], "Read the second paragraph."),
      mc("info", "Apply", "A clinician is deciding whether hormone therapy suits a patient. Which information is most relevant?", 1,
        "Her symptoms, her health history and the benefits and risks for her.",
        [["Only the average age at which menopause occurs.", "The average age does not describe this person's circumstances."],
         ["Only whether her symptoms are the same as those of a friend.", "A friend's symptoms do not describe her own circumstances."],
         ["Only the cost of the patch.", "Cost may matter, but the decision depends on benefits and risks for her."]],
        "A decision about therapy weighs this person's symptoms and health history against the benefits and risks of the treatment.",
        ["Whose circumstances matter for the decision?"], "Read the second paragraph.")
    ];

    const set3 = [
      mc("prostate", "Link", "Why can enlargement of the prostate affect urination?", 2,
        "The prostate surrounds the urethra, so enlargement can narrow it and impede flow.",
        [["The prostate stores urine, so enlargement leaves less space for urine.", "Urine is stored in the bladder."],
         ["The prostate gland produces urine, so enlargement increases it.", "Urine is made in the kidneys."],
         ["The prostate gland blocks the ureters from the kidneys.", "The prostate surrounds the urethra, not the ureters."]],
        "The urethra runs through the prostate. If the prostate enlarges, it can narrow the urethra and restrict the flow of urine.",
        ["Which tube runs through the prostate?"], "Look at the two sections of the prostate."),
      mc("symptoms", "Evaluate", "A scan shows an enlarged prostate, but the man has no urinary symptoms. Which statement is correct?", 0,
        "Enlargement does not always cause symptoms.",
        [["The scan must be wrong, because enlargement always causes symptoms.", "Enlargement does not always cause symptoms."],
         ["The man must have a blocked ureter.", "Nothing in the observation points to a ureter."],
         ["The man's prostate cannot affect urination in any case.", "Enlargement can obstruct the urethra in some men."]],
        "Benign prostatic enlargement can obstruct the urethra, but it does not always cause symptoms.",
        ["Is a symptom certain whenever the gland is enlarged?"], "Read the final paragraph."),
      mc("age", "Link", "Which risk increases with maternal age and can affect pregnancy outcomes?", 3,
        "Chromosomal abnormalities.",
        [["A greater number of follicles.", "Follicle numbers decline with age."],
         ["A lower risk of every pregnancy complication.", "Pregnancy risks change with age and do not fall for every complication."],
         ["A higher chance of ovulating every day of the cycle.", "Ovulation does not increase with age."]],
        "Fertility declines and some pregnancy risks, such as chromosomal abnormalities, increase with maternal age.",
        ["Which risk is named in the final paragraph?"], "Read the final paragraph and look at the age figure.")
    ];

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "menopause", review: [1], heading: "Menopause", paragraphs: [lesson.explain[0]], figures: FIGS["f170/3.3.3/0"] },
      { type: "ask", id: "lining", q: lining },
      { type: "set", id: "menopause", heading: "Explain the changes", reteachInput: "menopause", qs: set1 },
      { type: "input", key: "therapy", review: [2], heading: "Hormone therapy", paragraphs: [
        lesson.explain[1],
        "The ovaries supply ovarian hormones. If both ovaries are removed before natural menopause, ovarian hormone levels fall abruptly and symptoms can start soon after surgery. Hormone replacement may be considered to relieve symptoms. Removing the uterus while retaining functioning ovaries stops menstrual bleeding because there is no uterine lining to shed, but the ovaries can continue to produce hormones."
      ], figures: FIGS["f170/3.3.3/1"] },
      { type: "ask", id: "hormone-source", q: k.choice("hormone-source", "Explain", "After surgery a patient has no uterus, but her ovaries still release oestrogen. Why can menstrual bleeding stop while ovarian hormone production continues?", 2, [
        ["The ovaries need a uterine lining to produce hormones.", "Functioning ovaries can still release hormones when the uterus is absent."],
        ["Oestrogen can only be released during menstrual bleeding.", "Oestrogen secretion and bleeding are different processes."],
        ["The lining that would shed is in the uterus.", ""]
      ], "Bleeding depends on tissue in the uterus. Ovarian hormone production depends on functioning ovarian tissue. The absence of bleeding alone does not establish that ovarian function has ended.", ["Which organ produces oestrogen? Which tissue would normally shed?"], "Revisit the different effects of surgery on the ovaries and uterus.") },
      { type: "set", id: "therapy", heading: "Weigh up a therapy", reteachInput: "therapy", qs: set2 },
      { type: "input", key: "ageing", review: [3], heading: "The prostate and fertility with age", paragraphs: [lesson.explain[2]], figures: FIGS["f170/3.3.3/2"] },
      { type: "set", id: "ageing", heading: "Ageing in males and in pregnancy", reteachInput: "ageing", qs: set3 },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();
})();
