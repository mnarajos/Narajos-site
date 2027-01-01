/* F170 and F171 lessons for statements that OCR v8 names and the course did not yet teach (added 20 December 2026).
 * F170 2.1.3 colon cancer, inflammatory bowel disease and pancreatic cancer; 2.2.3 radial pulse and colonoscopy;
 * 3.1.1 the producer and job of each named hormone (including somatostatin); 3.2.2 vertical and transverse sections;
 * 3.3.1 and 3.3.2 variations in sex traits (intersex).
 * F171 2.1 reasons for dietary programmes; 2.2 exercise and cognitive therapy; 3.2.1 cancer in clinical immunology.
 * Scope follows the specification's own "to include" and "does not include" notes. */
(function () {
  "use strict";
  const T = window.KeystoneHumanTeaching;
  function add(key, lesson, steps) {
    window.KeystoneHumanLessons[key] = lesson;
    const kit = window.KeystoneHumanFlowKit.begin(key);
    kit.finish(steps(kit));
  }

  // Original drawings (20 December 2026). The question pictures carry no caption, so they do not name the answer.
  const GLANDS_FIGURE = {
    src: "/human-biology/f170-named-hormone-glands.svg", width: 280, height: 308, compact: true,
    alt: "Simplified front view of the head and trunk. The pituitary gland sits below the brain and releases ADH. The thyroid gland in the neck makes thyroxine and calcitonin. The adrenal glands sit on top of the two kidneys and make adrenaline. The kidneys make erythropoietin. The pancreas lies between the kidneys, and its islets make insulin and somatostatin.",
    caption: "Simplified front view, not to scale. The pancreas lies behind the stomach, which is not drawn."
  };
  const BRAIN_CUT = (caption) => Object.assign({
    src: "/assets/micrographs/wellcome-normal-brain-sagittal-mri.webp", width: 760, height: 762,
    alt: "A black and white MRI scan of a head from the side, front to the left, cut down the middle. The large folded cerebrum fills the top of the skull, with the cerebellum, which has a branching pattern, at the back below it. The brainstem runs down from beneath the cerebrum and continues as the narrow spinal cord into the neck. The face and the throat are also in the image. A 5 centimetre scale bar is on the right.",
    credit: "Normal brain. 6. Sagittal MRI scan, Wellcome Collection", licenceName: "CC BY 4.0", adaptation: "Resized and converted to WebP",
    source: "https://wellcomecollection.org/works/cxzcadnc", licence: "https://creativecommons.org/licenses/by/4.0/"
  }, caption ? { caption } : {});
  const CORD_CUT = (caption) => Object.assign({
    src: "/assets/micrographs/radiopaedia-normal-cervical-axial-mri.webp", width: 512, height: 512,
    alt: "A black and white MRI scan across the neck, seen from below, with the back of the neck at the bottom. In the middle, a round pale ring of fluid surrounds the grey, rounded spinal cord inside the bony canal. Muscles and blood vessels of the neck lie around it.",
    credit: "Case courtesy of Mohd Radhwan Bin Abidin", licenceName: "CC BY-NC-SA 3.0", adaptation: "Converted to WebP", site: "https://radiopaedia.org/", siteName: "Radiopaedia.org",
    source: "https://radiopaedia.org/cases/normal-mri-cervical-spine-1", licence: "https://radiopaedia.org/licence"
  }, caption ? { caption } : {});

  /* F170 2.1.3: colon and pancreas */
  add("f170/2.1.3.bowel", {
    title: "How can disease of the colon or pancreas change what the organ does?",
    goal: "Link a change in the colon wall or the pancreas to its effect on digestion, absorption or blood glucose.",
    practice: "2.1.3", revision: 1,
    explain: [
      "The colon (large intestine) takes water back from what is left of digested food and forms faeces. In colon cancer, abnormal cells divide without control and form a growth in the colon wall. A growth can narrow the colon, so faeces pass more slowly, or it can bleed, so blood appears in the faeces.",
      "Inflammatory bowel disease (IBD) is long-term inflammation of the gut wall. The inflamed lining can bleed and may absorb less, so a person can have diarrhoea, pain and weight loss."
    ],
    takeHome: [
      "Colon cancer is a growth of abnormal cells in the colon wall. It can narrow the colon or bleed.",
      "Inflammatory bowel disease is long-term inflammation of the gut wall. The damaged lining can bleed and absorb less.",
      "A pancreatic tumour can block the duct that carries enzymes, or damage islet cells that make insulin. The effect depends on which part it affects."
    ]
  }, kit => [
    {type: "input", key: "colon", heading: "How can a change in the colon wall cause symptoms?", paragraphs: [
      "The colon (large intestine) takes water back from what is left of digested food and forms faeces. In colon cancer, abnormal cells divide without control and form a growth in the colon wall. A growth can narrow the colon, so faeces pass more slowly, or it can bleed, so blood appears in the faeces.",
      "Inflammatory bowel disease (IBD) is long-term inflammation of the gut wall. The inflamed lining can bleed and may absorb less, so a person can have diarrhoea, pain and weight loss."
    ]},
    {type: "input", key: "pancreas", heading: "Why does the part of the pancreas affected matter?", paragraphs: [
      "The pancreas has two separate outputs. Digestive enzymes travel along a duct to the small intestine. Hormones such as insulin leave the islets of Langerhans (clusters of endocrine cells) and go straight into the blood.",
      "In pancreatic cancer, a growth that blocks the duct can stop enzymes reaching the small intestine, so fat is digested less well. A growth that damages the islet cells can reduce insulin release, so blood glucose can stay high, as in diabetes."
    ]},
    {type: "ask", id: "duct", q: kit.choice("duct", "Interpret", "A report says a tumour is blocking the duct from the pancreas to the small intestine. Which finding would this most directly explain?", 2, [
      ["Blood glucose is high because the liver makes less insulin.", "Insulin is made by islet cells in the pancreas, not by the liver, and a blocked duct does not stop it entering the blood."],
      ["The colon takes back less water from the faeces.", "Water is taken back in the colon. A blocked pancreatic duct changes digestion earlier in the gut."],
      ["Less fat is digested because enzymes cannot reach the gut.", ""]
    ], "Enzymes from the pancreas reach the small intestine along the duct. A blockage reduces the enzymes available there.", ["Which product of the pancreas travels along the duct?"], "Review the two outputs of the pancreas.")},
    {type: "ask", id: "compare-colon", heading: "Try it yourself", q: T.written(
      "Patient A has inflammatory bowel disease. Patient B has a growth in the colon wall. Both pass blood in their faeces. Explain how each condition could cause bleeding, and why bleeding alone cannot tell the two apart.",
      ["Inflammation damages the gut lining, which can bleed.", "A growth in the colon wall can also bleed.", "Both conditions cause bleeding, so other evidence is needed to tell them apart."],
      "In patient A, long-term inflammation damages the lining, and the damaged lining can bleed. In patient B, a growth in the wall can bleed. Because both conditions can cause blood in the faeces, the symptom alone does not identify the cause, and a doctor needs other evidence, such as a look inside the colon and a tissue sample.",
      ["For each patient, name the tissue change and say how it could damage the blood vessels in the wall."]
    )}
  ]);

  /* F170 3.1.1: the seven named hormones */
  add("f170/3.1.1.sources", {
    title: "Which gland makes each named hormone, and what does it do?",
    goal: "Name the gland or tissue that makes each hormone named in the course and say what the hormone does.",
    practice: "3.1.1", revision: 1,
    explain: [
      "A hormone is a chemical signal made by an endocrine gland or tissue and carried in the blood to target cells. Seven hormones are named in this course. For each one, learn where it is made and what it does."
    ],
    takeHome: [
      "Adrenaline (adrenal glands) prepares the body for action. Thyroxine and calcitonin come from the thyroid gland.",
      "Insulin and somatostatin are made in the islets of Langerhans in the pancreas.",
      "Erythropoietin is made mainly by the kidneys. ADH is released by the pituitary gland and acts on the kidneys."
    ]
  }, kit => [
    {type: "input", key: "map", heading: "Where are the named hormones made?", figures: [GLANDS_FIGURE], paragraphs: [
      "Five organs make the seven named hormones. Find each organ in the diagram, then read what its hormones do."
    ]},
    {type: "input", key: "glands", heading: "What does each hormone do?", paragraphs: [
      "Adrenaline is made by the adrenal glands. It prepares the body for action, for example by raising heart rate. Thyroxine is made by the thyroid gland and controls how fast cells use energy. Calcitonin is also made by the thyroid gland and lowers the calcium concentration in the blood. Erythropoietin (EPO) is made mainly by the kidneys. It makes the bone marrow produce more red blood cells.",
      "Insulin is made by beta cells in the islets of Langerhans in the pancreas and lowers blood glucose. Somatostatin is made by delta cells in the same islets. It reduces the release of other hormones, including insulin and glucagon. ADH (antidiuretic hormone) is made in the hypothalamus and released by the pituitary gland. It makes the kidneys take back more water."
    ]},
    {type: "ask", id: "kidney-failure", q: kit.choice("kidney-failure", "Apply", "A person with kidney failure becomes anaemic (has too few red blood cells). Which hormone, normally made by the kidneys, is the likely cause?", 1, [
      ["ADH, because it controls how much water the kidneys take back.", "ADH acts on the kidneys but is made in the hypothalamus. It does not control red blood cell production."],
      ["Erythropoietin, because it stimulates red blood cell production.", ""],
      ["Insulin, because it controls the blood glucose concentration.", "Insulin is made in the pancreas and has no direct role in making red blood cells."]
    ], "Red blood cells are made in the bone marrow, which responds to erythropoietin from the kidneys. Less hormone means fewer new red cells.", ["Which hormone acts on the bone marrow?"], "Review where each hormone is made.")},
    {type: "ask", id: "islet-hormones", heading: "Try it yourself", q: T.written(
      "Insulin and somatostatin are both made in the islets of Langerhans. Say where the islets are, which cells make each hormone, and give one effect of each hormone.",
      ["The islets of Langerhans are clusters of cells in the pancreas.", "Beta cells make insulin, which lowers blood glucose.", "Delta cells make somatostatin, which reduces the release of other hormones such as insulin and glucagon."],
      "The islets of Langerhans are clusters of endocrine cells in the pancreas. Beta cells make insulin, which lowers the concentration of glucose in the blood. Delta cells make somatostatin, which reduces the release of other hormones, such as insulin and glucagon.",
      ["Name the organ first, then the cell type that makes each hormone."]
    )}
  ]);

  /* F170 2.2.3: radial pulse and colonoscopy */
  add("f170/2.2.3.tools", {
    title: "How do a radial pulse reading and a colonoscopy help diagnosis?",
    goal: "Say how each is used, what it shows, and one benefit and one limit of each.",
    practice: "2.2.3", revision: 1,
    explain: [
      "The radial pulse is the pressure wave felt in the radial artery at the wrist each time the heart beats. To measure it, press two fingers lightly over the artery and count the beats for a set time, such as 15 or 30 seconds, then scale up to beats per minute. Count for a full minute if the rhythm is irregular. A pulse reading gives the heart rate and whether the rhythm is regular. It does not show how well the heart pumps or the blood pressure, and movement or pressing too hard can give a wrong count.",
      "A colonoscopy uses a long, flexible tube with a camera and a light, passed through the anus to look at the lining of the colon. The doctor can see growths, inflamed areas or bleeding and can take a small sample of tissue (a biopsy). It gives a direct view and a sample. The person must empty the bowel first, it can be uncomfortable, and there is a small risk of damage to the bowel wall."
    ],
    takeHome: [
      "A radial pulse gives heart rate and rhythm. It cannot show how well the heart pumps.",
      "A colonoscopy shows the lining of the colon directly and allows a biopsy.",
      "Each tool has benefits and limits, so a result is read with other evidence."
    ]
  }, kit => [
    {type: "input", key: "pulse", heading: "What does a radial pulse reading show?", paragraphs: [
      "The radial pulse is the pressure wave felt in the radial artery at the wrist each time the heart beats. To measure it, press two fingers lightly over the artery and count the beats for a set time, such as 15 or 30 seconds, then scale up to beats per minute. Count for a full minute if the rhythm is irregular.",
      "A pulse reading gives the heart rate and whether the rhythm is regular. It does not show how well the heart pumps or the blood pressure, and movement or pressing too hard can give a wrong count."
    ]},
    {type: "input", key: "colonoscopy", heading: "What does a colonoscopy show, and what are its limits?", paragraphs: [
      "A colonoscopy uses a long, flexible tube with a camera and a light, passed through the anus to look at the lining of the colon. The doctor can see growths, inflamed areas or bleeding and can take a small sample of tissue (a biopsy) for testing.",
      "It gives a direct view and a sample. The person must empty the bowel first, it can be uncomfortable, and there is a small risk of damage to the bowel wall."
    ]},
    {type: "ask", id: "rate", q: kit.choice("rate", "Calculate", "A nurse counts 21 beats at the wrist in 15 seconds. What is the pulse rate in beats per minute?", 0, [
      ["84 beats per minute.", ""],
      ["21 beats per minute.", "This is the count for 15 seconds. Scale it up to a full minute."],
      ["42 beats per minute.", "This scales the count to 30 seconds. A minute is longer."]
    ], "There are four 15-second periods in a minute, so multiply the count by 4: 21 × 4 = 84.", ["How many 15-second periods are there in one minute?"], "Review how a pulse count is scaled to a minute.")},
    {type: "ask", id: "choose-tool", heading: "Try it yourself", q: T.written(
      "A patient has bleeding from the bowel. Explain why a doctor might choose a colonoscopy rather than a radial pulse reading, and give one limit of a colonoscopy.",
      ["A colonoscopy lets the doctor see the lining of the colon directly and take a biopsy.", "A radial pulse gives only the heart rate and rhythm, so it cannot show where the bleeding is.", "One limit: the bowel must be emptied first, it can be uncomfortable, or there is a small risk of damage to the bowel wall."],
      "A colonoscopy shows the lining of the colon directly, so the doctor can find where the bleeding comes from and take a biopsy. A radial pulse reading gives only heart rate and rhythm, so it cannot locate the bleeding. A limit of a colonoscopy is that the person must empty the bowel first, and there is a small risk of damage to the bowel wall.",
      ["Ask what each tool can show about the colon."]
    )}
  ]);

  /* F170 3.2.2: vertical and transverse sections */
  add("f170/3.2.2.planes", {
    title: "How do a vertical and a transverse section show the brain and spinal cord?",
    goal: "Say which kind of section an image shows and use it to decide what the image can and cannot show.",
    practice: "3.2.2", revision: 1,
    explain: [
      "A section is a slice used to look inside an organ. A vertical section (VS) cuts from top to bottom, so it can show structures stacked one above another. A transverse section (TS) cuts across, like slicing a cucumber, so it shows only the structures at one level.",
      "In a vertical section of the brain, the cerebrum can appear above the cerebellum, with the brainstem and medulla leading down into the spinal cord. A transverse section of the spinal cord shows the cord as a rounded disc cut across at one level."
    ],
    takeHome: [
      "A vertical section cuts from top to bottom and shows structures stacked in one image.",
      "A transverse section cuts across and shows one level only.",
      "Decide the plane first. Then say what that plane can and cannot show."
    ]
  }, kit => [
    {type: "input", key: "planes", heading: "What does each kind of section show?", paragraphs: [
      "A section is a slice used to look inside an organ. A vertical section (VS) cuts from top to bottom, so it can show structures stacked one above another. A transverse section (TS) cuts across, like slicing a cucumber, so it shows only the structures at one level.",
      "In a vertical section of the brain, the cerebrum can appear above the cerebellum, with the brainstem and medulla leading down into the spinal cord. A transverse section of the spinal cord shows the cord as a rounded disc cut across at one level."
    ]},
    {type: "ask", id: "which-plane", q: Object.assign(kit.choice("which-plane", "Interpret", "The scan shows a cut through the brain and spinal cord. Which kind of section is it?", 2, [
      ["A transverse section, because it cuts across at one level.", "A transverse section shows one level only, so it cannot show structures stacked from top to bottom."],
      ["A transverse section, because it shows several parts at once.", "Showing several stacked parts needs a cut from top to bottom, not across."],
      ["A vertical section, because it cuts from top to bottom.", ""]
    ], "Several regions stacked one above another can appear together only in a cut from top to bottom.", ["Which cut can show structures stacked one above another?"], "Review what each kind of section cuts across."), {diagrams: [BRAIN_CUT()]})},
    {type: "ask", id: "two-images", heading: "Try it yourself", q: Object.assign(T.written(
      "Image 1 is a scan of a cut through the brain and spinal cord. Image 2 is a scan of a cut across the neck, through the spinal cord. Name the kind of section in each image and explain why Image 1 shows several regions but Image 2 shows only one level.",
      ["Image 1 is a vertical section and Image 2 is a transverse section.", "A vertical section cuts from top to bottom, so structures stacked one above another appear together.", "A transverse section cuts across, so it shows only the structures at one level."],
      "Image 1 is a vertical section and Image 2 is a transverse section. A vertical section cuts from top to bottom, so the cerebrum, cerebellum and brainstem, which lie one above another, can all appear. A transverse section cuts across, so it shows only what lies at that one level of the spinal cord.",
      ["Decide how each cut runs through the organ."]
    ), {diagrams: [BRAIN_CUT("Image 1"), CORD_CUT("Image 2")]})}
  ]);

  /* F170 3.3.1 and 3.3.2: variations in sex traits */
  add("f170/3.3.1.variation", {
    title: "Why can a reproductive system differ from the typical male or female pattern?",
    goal: "Explain how differences in hormone levels during development can lead to variations in sex traits.",
    practice: "3.3.1", revision: 1,
    explain: [
      "Most people have a reproductive system that fits the typical male or female pattern. Some people are born with variations in sex traits, also called intersex. Their reproductive structures, hormone levels or chromosomes do not all fit the typical male or female pattern. A variation in sex traits is not an illness in itself.",
      "Hormones help to direct how reproductive structures develop before birth. They also affect secondary sexual characteristics (such as body hair or breast development) and gamete production (gametogenesis) later. If hormone levels, or the way cells respond to hormones, differ from the usual pattern, the structures and the later development can differ too."
    ],
    takeHome: [
      "Variations in sex traits (intersex) include reproductive systems that are not the typical male or female pattern.",
      "Differences in hormone levels can change which structures form and how secondary sexual characteristics develop.",
      "Hormones also affect gametogenesis, so the effect depends on the structures present and the hormone levels."
    ]
  }, kit => [
    {type: "input", key: "variation", heading: "What is a variation in sex traits?", paragraphs: [
      "Most people have a reproductive system that fits the typical male or female pattern. Some people are born with variations in sex traits, also called intersex. Their reproductive structures, hormone levels or chromosomes do not all fit the typical male or female pattern. A variation in sex traits is not an illness in itself."
    ]},
    {type: "input", key: "hormones", heading: "How can hormone levels cause the differences?", paragraphs: [
      "Hormones help to direct how reproductive structures develop before birth. They also affect secondary sexual characteristics (such as body hair or breast development) and gamete production (gametogenesis) later.",
      "If hormone levels, or the way cells respond to hormones, differ from the usual pattern, the structures and the later development can differ too."
    ]},
    {type: "ask", id: "support", q: kit.choice("support", "Interpret", "Two people have different hormone levels during development and different reproductive structures. Which statement is best supported?", 1, [
      ["Hormone levels alone decide every sex trait a person has.", "Chromosomes and how cells respond to hormones also matter, so hormone levels are not the only factor."],
      ["Hormone levels can influence which structures form in development.", ""],
      ["Hormone levels never affect how reproductive structures develop.", "Hormones help to direct how reproductive structures develop."]
    ], "Hormones help direct development, so different levels or responses can change the structures formed. This does not mean they are the only cause.", ["Do hormones influence development, and are they the only influence?"], "Review how hormones affect development.")},
    {type: "ask", id: "explain-variation", heading: "Try it yourself", q: T.written(
      "Explain why a person with a variation in sex traits may have a reproductive system that is not the typical male or female pattern. Give one later effect that hormone levels can have.",
      ["Hormone levels, or the response of cells to hormones, during development can differ from the usual pattern.", "This can change which reproductive structures form, so the system is not the typical male or female pattern.", "Hormone levels also affect secondary sexual characteristics or gamete production later."],
      "During development, hormone levels or the response of cells to hormones can differ from the usual pattern. This can change which reproductive structures form, so the system is not the typical male or female pattern. Hormone levels also affect secondary sexual characteristics, such as body hair, and gamete production later.",
      ["Think about what hormones do before birth and what they do later."]
    )}
  ]);

  /* F170 3.3.2: hormones in pregnancy and birth */
  add("f170/3.3.2.pregnancy", {
    title: "What do hormones do in pregnancy and at birth?",
    goal: "Describe how oestrogen and progesterone support a pregnancy and how hormone changes help to start birth.",
    practice: "3.3.2", revision: 1,
    explain: [
      "After fertilisation, the embryo implants in the uterine lining. Progesterone, with oestrogen, keeps the lining in place, so it is not shed and there is no period. High levels of both hormones also stop FSH and LH being released, so no new follicle develops and no second egg is released.",
      "Near the end of pregnancy the balance of hormones changes. Oestrogen rises compared with progesterone, which makes the muscle of the uterus more able to contract. A hormone from the pituitary gland called oxytocin, which is not one of the five hormones named in the specification, then stimulates strong contractions that push the baby out."
    ],
    takeHome: [
      "In pregnancy, progesterone with oestrogen keeps the uterine lining in place, so there is no period.",
      "High oestrogen and progesterone stop FSH and LH being released, so no new egg develops.",
      "Near birth, oestrogen rises compared with progesterone, so the uterus muscle contracts more easily."
    ]
  }, kit => [
    {type: "input", key: "pregnancy", heading: "Which hormones keep a pregnancy going?", paragraphs: [
      "Before pregnancy, progesterone from the corpus luteum keeps the uterine lining in place for a short time. If no embryo implants, progesterone falls and the lining is shed in a period.",
      "If an embryo implants, progesterone and oestrogen stay high. They keep the lining in place, so there is no period. They also stop FSH and LH being released, so no new follicle develops."
    ]},
    {type: "ask", id: "no-period", q: kit.choice("no-period", "Explain", "Why does a pregnant woman not have a period?", 0, [
      ["Progesterone stays high and keeps the lining in place.", ""],
      ["Progesterone falls, so the lining stays in place.", "A fall in progesterone makes the lining break down, which is what causes a period."],
      ["FSH rises, so the lining is no longer needed.", "FSH helps follicles to develop. It does not hold the lining in place."]
    ], "While progesterone stays high, the lining is kept in place, so it is not shed.", ["What does progesterone do to the uterine lining?"], "Review what happens to the lining when progesterone falls.")},
    {type: "input", key: "birth", heading: "What helps to start birth?", paragraphs: [
      "Near the end of pregnancy the muscle of the uterus must contract strongly to push the baby out. The hormone balance changes: oestrogen rises compared with progesterone, and the uterus muscle becomes more able to contract.",
      "Oxytocin, a hormone from the pituitary gland, then stimulates strong contractions. It is not one of the five hormones named in the specification, so remember the oestrogen and progesterone change first."
    ]},
    {type: "ask", id: "birth-change", q: kit.choice("birth-change", "Interpret", "Which change near the end of pregnancy helps the uterus muscle to contract?", 1, [
      ["Progesterone rises compared with oestrogen.", "A relatively high progesterone level keeps the uterus muscle quiet during pregnancy."],
      ["Oestrogen rises compared with progesterone.", ""],
      ["FSH rises and LH falls.", "FSH and LH are held down in pregnancy. They do not trigger birth."]
    ], "Oestrogen rising compared with progesterone makes the uterus muscle more able to contract.", ["Which hormone keeps the uterus muscle relaxed during pregnancy?"], "Review which hormone changes near birth.")},
    {type: "ask", id: "explain-pregnancy", heading: "Try it yourself", q: T.written(
      "Explain how hormones prevent a period during pregnancy and how a change in hormones helps to start birth.",
      ["Progesterone and oestrogen stay high, so the uterine lining is kept in place and is not shed.", "Near the end of pregnancy oestrogen rises compared with progesterone.", "This makes the muscle of the uterus more able to contract, which helps to start birth."],
      "Progesterone and oestrogen stay high in pregnancy, so the uterine lining is kept in place and is not shed in a period. Near the end of pregnancy oestrogen rises compared with progesterone. This makes the muscle of the uterus more able to contract, which helps to start birth.",
      ["Think about what happens to the lining, then about the balance of the two hormones near birth."]
    )}
  ]);

  /* F171 2.1: dietary programmes */
  add("f171/2.1.diet", {
    title: "Why is a dietary programme introduced?",
    goal: "Give reasons for introducing a dietary programme and say what it can and cannot do.",
    practice: "a2", revision: 1,
    explain: [
      "A dietary programme is a planned change to what a person eats or drinks. A clinician introduces one for a reason: to manage a condition, to replace a nutrient the body lacks, to reduce the risk of the condition getting worse, or to prepare for another treatment such as surgery.",
      "For example, a person with type 2 diabetes may follow a programme that helps keep blood glucose steady. A person with iron-deficiency anaemia may be asked to eat more iron-rich foods. Some people with COPD use more energy to breathe. If someone is losing weight, higher-energy meals can help them meet their energy needs. A programme supports other treatment. It does not by itself cure the cause of a disease, and it works only if the person can follow it."
    ],
    takeHome: [
      "A dietary programme is introduced to manage a condition, replace a missing nutrient, reduce risk or prepare for treatment.",
      "It supports other treatment and does not by itself cure the cause.",
      "Whether it works depends on whether the person can follow it."
    ]
  }, kit => [
    {type: "input", key: "reasons", heading: "Why would a clinician introduce a dietary programme?", paragraphs: [
      "A dietary programme is a planned change to what a person eats or drinks. A clinician introduces one for a reason: to manage a condition, to replace a nutrient the body lacks, to reduce the risk of the condition getting worse, or to prepare for another treatment such as surgery."
    ]},
    {type: "input", key: "limits", heading: "What can a dietary programme not do?", paragraphs: [
      "For example, a person with type 2 diabetes may follow a programme that helps keep blood glucose steady. A person with iron-deficiency anaemia may be asked to eat more iron-rich foods. Some people with COPD use more energy to breathe. If someone is losing weight, higher-energy meals can help them meet their energy needs.",
      "A programme supports other treatment. Its benefit depends on whether the person can follow it.",
      "Judge progress against the aim. For example, if a person starts iron tablets and an iron-rich diet together, a rise in haemoglobin supports improvement but cannot tell us how much each change contributed."
    ]},
    {type: "ask", id: "role", q: kit.choice("role", "Interpret", "A clinic gives a dietary programme to a person with iron-deficiency anaemia. Which statement best describes its role?", 0, [
      ["It helps replace a lacking nutrient, alongside other treatment.", ""],
      ["It removes the need to look for the cause of the anaemia.", "The cause still needs to be found. A dietary change alone may not address it."],
      ["It works equally well whether or not the person follows it.", "A programme can help only if the person is able to follow it."]
    ], "The aim is to replace a missing nutrient, alongside other treatment. It does not remove the need to look for a cause.", ["Is the programme replacing something or curing the cause?"], "Review the reasons for a dietary programme.")},
    {type: "ask", id: "diabetes-diet", heading: "Try it yourself", q: T.written(
      "A clinic introduces a dietary programme for a patient with type 2 diabetes. Give two reasons for introducing it and one reason it may not work as intended.",
      ["It helps manage the condition by keeping blood glucose steadier.", "It can reduce the risk of complications or support other treatment.", "The person may not be able to follow it, for example because of cost, access or habits."],
      "The programme can help manage the condition by keeping blood glucose steadier, and it can reduce the risk of complications and support other treatment. It may not work as intended if the person cannot follow it, for example because of cost, access to food or established habits.",
      ["Name what the programme aims to do, then what could stop the person following it."]
    )}
  ]);

  /* F171 2.2: exercise and cognitive therapy */
  add("f171/2.2.therapies", {
    title: "What can exercise and cognitive therapy add to managing a disease?",
    goal: "Describe what exercise and cognitive therapy do in managing long-term disease and why they manage rather than cure.",
    practice: "a2", revision: 1,
    explain: [
      "Some diseases cannot be cured, so treatment aims to manage symptoms and keep function for as long as possible. Exercise can help a person keep muscle strength, balance and joint movement, for example in rheumatoid arthritis or Parkinson’s disease. In COPD, regular exercise makes the muscles stronger, so the person becomes less breathless during daily tasks. A physiotherapist can plan exercise that suits the person.",
      "If arthritis severely damages a knee, surgery can replace the damaged joint surfaces. Exercise helps the muscles that move the knee.",
      "Cognitive therapy helps a person notice and change unhelpful thoughts and learn strategies to cope, for example with the worry or low mood that can come with a long-term disease. It does not remove the disease. It can improve how well the person manages daily life."
    ],
    takeHome: [
      "Exercise can help keep strength, balance and movement. It manages the effects of a disease and does not cure it.",
      "Cognitive therapy helps a person change unhelpful thinking and use coping strategies.",
      "Management therapies work alongside medication and other care."
    ]
  }, kit => [
    {type: "input", key: "exercise", heading: "What can exercise add?", figures: [{
      src: "/assets/clinical-photos/physiotherapy-parallel-bars.webp", width: 960, height: 539,
      alt: "An older woman stands between two parallel bars in a physiotherapy gym. She holds the bars and lifts one foot off the floor. A physiotherapist stands beside her with his hands ready to support her.",
      caption: "A balance exercise. The physiotherapist stays close, so the patient can practise safely."
    }], paragraphs: [
      "Some diseases cannot be cured, so treatment aims to manage symptoms and keep function for as long as possible. Exercise can help a person keep muscle strength, balance and joint movement, for example in rheumatoid arthritis or Parkinson’s disease. In COPD, regular exercise makes the muscles stronger, so the person becomes less breathless during daily tasks. A physiotherapist can plan exercise that suits the person.",
      "If arthritis severely damages a knee, surgery can replace the damaged joint surfaces. Exercise helps the muscles that move the knee."
    ]},
    {type: "input", key: "cognitive", heading: "What can cognitive therapy add?", paragraphs: [
      "Cognitive therapy helps a person notice and change unhelpful thoughts and learn strategies to cope, for example with the worry or low mood that can come with a long-term disease.",
      "It does not remove the disease. It can improve how well the person manages daily life and takes part in other treatment."
    ]},
    {type: "ask", id: "expect", q: kit.choice("expect", "Interpret", "A person with Parkinson’s disease starts a planned exercise programme. Which outcome is most reasonable to expect?", 2, [
      ["The disease is cured and no further treatment is needed.", "Exercise helps manage the effects of the disease. It does not cure it."],
      ["The disease stops progressing altogether once exercise begins.", "Exercise can help function, but it is not shown here to stop the disease."],
      ["Better movement and balance, although the disease remains.", ""]
    ], "Management therapies aim to keep function and quality of life. They do not remove the cause of the disease.", ["Is the aim to cure the disease or to manage its effects?"], "Review what management therapies aim to do.")},
    {type: "ask", id: "ra-therapies", heading: "Try it yourself", q: T.written(
      "A person with rheumatoid arthritis is offered exercise and cognitive therapy. Explain what each could add to their management and why neither is a cure.",
      ["Exercise can help keep joint movement and muscle strength.", "Cognitive therapy can help the person cope with worry or low mood and manage daily life.", "Neither removes the cause of the disease, so they manage its effects."],
      "Exercise can help keep joint movement and muscle strength. Cognitive therapy can help the person cope with worry or low mood and manage daily life. Neither removes the cause of rheumatoid arthritis, so both manage its effects rather than curing it.",
      ["Say what each therapy changes, then say what it leaves unchanged."]
    )}
  ]);

  /* F171 3.2.1: cancer in clinical immunology */
  add("f171/3.2.1.cancer", {
    title: "Why is cancer a topic in clinical immunology?",
    goal: "Link immune dysfunction to cancer and say how clinical immunology helps to identify a weaker response.",
    practice: "a3", revision: 1,
    explain: [
      "The immune system can recognise and destroy some abnormal cells. Cancer develops when abnormal cells divide without control and are not removed. A cancer cell may escape the immune system, for example because it looks enough like a normal cell not to trigger a strong response.",
      "A person with an immunodeficiency (an immune system that works less well, from birth or acquired later) can be at higher risk of some cancers as well as infections. Clinical immunology uses tests, such as counting the different white blood cells or measuring antibodies in the blood, to find which part of the immune response is working less well."
    ],
    takeHome: [
      "The immune system can remove some abnormal cells. Cancer can develop when abnormal cells escape it.",
      "An immunodeficiency can raise the risk of some cancers as well as infections.",
      "Clinical immunology tests show which part of the immune response is working less well."
    ]
  }, kit => [
    {type: "input", key: "escape", heading: "How can a cancer cell escape the immune system?", paragraphs: [
      "The immune system can recognise and destroy some abnormal cells. Cancer develops when abnormal cells divide without control and are not removed. A cancer cell may escape the immune system, for example because it looks enough like a normal cell not to trigger a strong response."
    ]},
    {type: "input", key: "tests", heading: "What does clinical immunology add?", paragraphs: [
      "A person with an immunodeficiency (an immune system that works less well, from birth or acquired later) can be at higher risk of some cancers as well as infections.",
      "Clinical immunology uses tests, such as counting the different white blood cells or measuring antibodies in the blood, to find which part of the immune response is working less well."
    ]},
    {type: "ask", id: "supported", q: kit.choice("supported", "Interpret", "Which statement about cancer and the immune system is best supported?", 1, [
      ["The immune system always destroys every abnormal cell in the body.", "Some abnormal cells escape the immune system, which is why cancer can develop."],
      ["Some abnormal cells can escape the immune system and keep dividing.", ""],
      ["Cancer is caused by having too many antibodies in the blood.", "Cancer is a growth of abnormal cells. It is not caused by a high antibody count."]
    ], "Cancer develops when abnormal cells divide without control and are not removed, which can happen when they escape the immune response.", ["Does the immune system remove every abnormal cell?"], "Review how cancer can escape the immune system.")},
    {type: "ask", id: "immunodeficiency", heading: "Try it yourself", q: T.written(
      "Explain why a person with an immunodeficiency can be at greater risk of cancer, and say what a blood test of immune cells could show the clinical team.",
      ["Fewer or less effective immune cells may fail to recognise and remove abnormal cells.", "Abnormal cells can then keep dividing and form a tumour.", "A count of white blood cell types or a measure of antibodies can show which part of the immune response is working less well."],
      "With fewer or less effective immune cells, abnormal cells may not be recognised and removed, so they can keep dividing and form a tumour. A blood test that counts the different white blood cells or measures antibodies can show which part of the immune response is working less well.",
      ["Think about what the immune system normally does to abnormal cells."]
    )}
  ]);
})();
