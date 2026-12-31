/* F170 1.2.2 tissue structure and function, 1.2.3 tissue cultures and organoids and 2.1.1 what
   physiologists study, each as one page that alternates teaching and questions. These lessons were
   short recaps before. The teaching text keeps the specification content of the earlier key ideas and
   adds worked reasoning. Only the opening check is GCSE level. New questions are drafts for teacher
   review. Saved answers are keyed by the explicit ids below. */
(function () {
  "use strict";
  const kit = window.KeystoneHumanFlowKit;
  const T = window.KeystoneHumanTeaching;
  if (!kit || !T || !window.KeystoneHumanLessons) return;
  const FIGS = {
    "f170/1.2.2/0": [
      {"src": "/human-biology/epithelia-comparison.svg", "width": 280, "height": 340, "compact": true, "alt": "Three types of epithelium. Thin, flat squamous cells, with a wavy arrow crossing them. Ciliated cells with an arrow moving material over their surface. Block-shaped cuboidal cells.", "caption": "Compare the cell shapes. The thin layer supports exchange; cilia move surface material, while many cuboidal cells absorb or secrete."},
    ],
    "f170/1.2.2/1": [
      {"src": "/human-biology/muscle-tissue-comparison.svg", "width": 280, "height": 320, "compact": true, "alt": "Three simplified muscle shapes: a long striated skeletal fibre, a branched striated cardiac cell, and a spindle-shaped smooth muscle cell without striations.", "caption": "Compare the striations and branching. The drawings show selected features, not size or an identification test."},
    ],
    "f170/1.2.2/2": [
      {"src": "/human-biology/connective-tissue-comparison.svg", "width": 280, "height": 300, "compact": true, "alt": "A compact-bone schematic shows concentric matrix around a central canal, with cells marked. A hyaline-cartilage schematic shows cells in spaces within extracellular matrix.", "caption": "Compare the selected examples: both contain cells within extracellular matrix; the matrix and arrangement differ. These drawings are not to scale."},
      {"src": "/human-biology/blood-components.svg", "width": 280, "height": 320, "compact": true, "alt": "Red blood cells, a white blood cell and small platelets are shown suspended in plasma. The symbols are schematic and not to scale.", "caption": "Locate red cells, a white cell and platelets within the plasma. Colours and sizes are schematic."},
    ],
    "f170/1.2.3/0": [
      {"src": "/human-biology/cell-culture-vessel.svg", "width": 280, "height": 365, "compact": true, "alt": "A schematic covered vessel contains cells and medium. A thermometer and labels indicate that temperature and medium pH are controlled to suit the culture.", "caption": "Locate the cells and medium. Suitable conditions and aseptic handling help maintain a culture; the drawing is a simplified setup."},
    ],
    "f170/1.2.3/1": [
      {"src": "/human-biology/organoid-structure.svg", "width": 280, "height": 280, "compact": true, "alt": "A schematic cross-section of a three-dimensional organoid shows a layer of cells around a lumen. Other organoids have different structures.", "caption": "Notice the organised cell layer around the lumen in this section through a three-dimensional model. Not every organoid has this shape."},
    ],
    "f170/1.2.3/2": [
      {"src": "/human-biology/organoid-context.svg", "width": 280, "height": 290, "compact": true, "alt": "A simplified organoid represents selected tissue features, while a body has interconnected systems. Models vary and do not reproduce the whole body.", "caption": "Compare selected tissue features with whole-body context. Some organoids include vascular or immune components, but no organoid reproduces the entire body's physiology."},
    ],
    "f170/2.1.1/0": [
      {"src": "/human-biology/f170-alveolar-barrier.svg", "width": 280, "height": 288, "compact": true, "alt": "A schematic alveolar barrier separates air and capillary blood. Oxygen moves from air to blood and carbon dioxide moves in the opposite direction.", "caption": "Anatomy describes the thin barrier; physiology investigates processes such as gas movement across it. The layers are enlarged for clarity."},
    ],
    "f170/2.1.1/1": [
      {"src": "/human-biology/pulse-measurement-context.svg", "width": 280, "height": 300, "compact": true, "alt": "A resting person and a person after activity each lead to a clock, representing pulse counts over the same time interval with conditions recorded.", "caption": "Compare the two conditions when measuring pulse. This is a method, not a set of measured results."},
    ],
  };
  const written = T.written;

  // ------------------------------------------------------------ 1.2.2 tissue structure
  (function () {
    window.KeystoneHumanLessons["f170/1.2.2"] = {
      revision: 1,
      goal: "Relate the structure of epithelial, muscle, connective and blood tissue to what each does.",
      explain: [
        "Epithelial tissue forms sheets of cells that cover surfaces and line cavities. The cells sit on a basement membrane, which supports them and helps repair after damage. Cell shape and layering suit the job. A thin squamous layer gives substances a short path for exchange. Where a surface faces abrasion, several layers protect the tissue beneath, because surface cells are lost and replaced from below. Ciliated epithelium moves material along a surface, and cuboidal epithelium is common where substances are secreted or absorbed.",
        "Skeletal muscle is typically voluntary and has a striped (striated) pattern. Cardiac muscle is also striated, and its cells are branched and joined to each other, so contraction spreads through the wall of the heart. Smooth muscle is not striated and occurs in the walls of hollow organs, where it contracts without conscious control.",
        "Bone and cartilage are specialised connective tissues. Both have cells within an extracellular matrix, and the matrix differs: bone is hard, and cartilage is firm but more flexible. Blood is also a tissue. It contains plasma, which carries cells and dissolved substances, red blood cells (erythrocytes), white blood cells (leukocytes) and platelets."
      ],
      apply: written("The lining of the trachea is ciliated epithelium with mucus-secreting cells, while the lining of an alveolus is a single layer of thin squamous cells. Explain how the structure of each lining suits its function.",
        ["Squamous cells are thin, which gives a short diffusion path between air and blood.",
         "Cilia in the trachea beat to move mucus, and the particles trapped in it, along the surface.",
         "The functions differ, exchange in the alveolus and clearance in the airway, so the structures differ."],
        "Each lining matches its job. A thin squamous layer allows exchange of oxygen and carbon dioxide, and ciliated cells with mucus clear trapped particles from the airway. Cilia would not help exchange, and thick layers would slow it.",
        ["Name the job of each lining first, then say which structural feature supports it."])
    };
    const k = kit.begin("f170/1.2.2");
    if (!k) return;
    const { lesson, mc, fig } = k;
    lesson.further = [...(lesson.further || []), ["challenge/f170/f170-epithelial-repair-support", "Apply: epithelial repair"]];
    lesson.apply.reteach = "State the function of each lining. Then link one structural feature to that function.";

    const pre = mc("pre", "", "Which process moves oxygen from the air in the alveoli into the blood?", 1,
      "Diffusion down a concentration gradient.",
      [["Osmosis through a partially permeable membrane.", "Osmosis is the movement of water, not oxygen."],
       ["Active transport against a concentration gradient.", "Oxygen moves down its gradient and does not need active transport."],
       ["Ventilation moving blood through the lungs.", "Ventilation moves air. Oxygen crosses the barrier by diffusion."]],
      "Oxygen moves from a higher concentration in the alveoli to a lower concentration in the blood by diffusion. A short diffusion path helps.",
      ["Which process moves a substance from high to low concentration?"], "Oxygen moves down a concentration gradient. That is diffusion.");

    const squamous = mc("squamous", "Link", "A capillary wall is a single layer of flat cells. Which feature of this structure most directly helps exchange with the tissue around it?", 2,
      "The thin cells give a short diffusion path.",
      [["Cilia move substances along the surface of the wall.", "Capillary walls do not have cilia, and moving substances along a surface is not exchange."],
       ["Several layers of cells protect the wall from abrasion.", "A single layer is shown, and protection is not the function being asked about."],
       ["Large cuboidal cells store substances inside the wall.", "The cells are flat, not cuboidal, and storing substances does not describe exchange."]],
      "A single thin layer means substances have only a short distance to cross, which supports rapid diffusion.",
      ["How many cell layers must a substance cross?"], "Read the paragraph on epithelial tissue and look at the thin layer in the figure.");

    const set1 = [
      mc("layers", "Apply", "The surface of a tissue is rubbed often and its outer cells are lost and replaced from below. Which structure suits this surface best?", 0,
        "Several layers of epithelial cells.",
        [["A single layer of very thin squamous cells.", "One thin layer would be lost quickly and would expose the tissue beneath."],
         ["A single layer of ciliated cells.", "Cilia move material along a surface and do not protect against abrasion."],
         ["A single layer of cuboidal secretory cells.", "A single layer, even of secretory cells, would not protect against repeated wear."]],
        "Several layers protect the tissue beneath. When surface cells are lost, cells from lower layers replace them.",
        ["What happens to the tissue underneath if the only layer is lost?"], "Read about surfaces that face abrasion."),
      mc("cilia", "Link", "In the airway, ciliated cells and mucus-secreting cells work together. What do the beating cilia achieve?", 2,
        "They move mucus and trapped particles along the surface.",
        [["They secrete the mucus that traps particles in the airway.", "Mucus-secreting cells make mucus. Cilia move it."],
         ["They shorten the diffusion path for oxygen.", "Cilia do not change the distance gases diffuse."],
         ["They absorb trapped particles into the cells.", "The particles are moved along the surface, not absorbed by cilia."]],
        "Cilia beat in a coordinated way and move mucus, with the particles it has trapped, along the surface.",
        ["What does a cilium do to the material on the surface?"], "Look at the ciliated cells and the arrow in the figure."),
      mc("membrane", "Link", "A scrape removes the outer epithelial cells but leaves the basement membrane in place. Why does this help repair?", 1,
        "The basement membrane supports the replacement cells.",
        [["It is made of the same cells that were removed.", "The basement membrane lies beneath the cells. It is not made of the lost epithelial cells."],
         ["It stops any bacteria from reaching the tissue below.", "A basement membrane does not by itself prevent infection, and this is not the repair role."],
         ["It makes new epithelial cells without cell division.", "New epithelial cells come from cell division, and the membrane supports them."]],
        "The basement membrane supports epithelial cells and helps repair. Replacement cells can attach to it and cover the surface again.",
        ["Where do the cells normally sit?"], "Read the sentence on the basement membrane."),
      mc("not-same", "Evaluate", "A student says the alveolar lining and the lining of the skin must be the same kind of epithelium because both are epithelia. Which response is best?", 3,
        "Disagree: shape and layering differ to suit each function.",
        [["Agree: all epithelia have the same structure.", "Epithelia differ in cell shape and in how many layers they have."],
         ["Agree: both are single layers of flat cells.", "Skin has many layers, which protects it from abrasion."],
         ["Disagree: epithelia cannot be classified by their structure.", "Epithelia are classified by features such as shape and layering."]],
        "Epithelia share a sheet-like organisation on a basement membrane, but the shape and number of layers differ to match each function.",
        ["Compare a surface for exchange with a surface for protection."], "Read the first paragraph and compare the three drawings.")
    ];

    const set2 = [
      mc("cardiac", "Link", "Which feature of cardiac muscle allows contraction to spread through the wall of the ventricle?", 0,
        "Its cells are branched and joined to each other.",
        [["Its fibres are long and attached to bone.", "That describes skeletal muscle, which moves bones."],
         ["Its cells have no striations and are spindle-shaped.", "That describes smooth muscle. Cardiac muscle is striated."],
         ["Its cells are under conscious control.", "Cardiac muscle contracts without conscious control."]],
        "Cardiac muscle cells are striated, branched and connected, so a wave of contraction passes through the wall.",
        ["Which muscle forms the wall of the heart, and how are its cells linked?"], "Compare the three muscle drawings."),
      mc("identify", "Interpret", "A micrograph shows spindle-shaped cells, each with one central nucleus and no striations, in a layer around a hollow tube. Which tissue is this most likely to be?", 2,
        "Smooth muscle.",
        [["Skeletal muscle, which is striated.", "Skeletal muscle has striations, which are absent here."],
         ["Cardiac muscle, which has branched striated cells.", "Cardiac cells are branched and striated, which does not match the description."],
         ["Ciliated epithelium, which has surface cilia.", "Nothing in the description suggests cilia, and the cells form a muscle layer."]],
        "Spindle-shaped cells without striations, forming the wall of a hollow organ, are typical of smooth muscle.",
        ["Which muscle type has no striations?"], "Compare the three muscle drawings."),
      mc("voluntary", "Link", "A person can choose to bend their elbow but cannot choose to move food along their gut. Which statement explains this?", 1,
        "Skeletal muscle is voluntary and the smooth muscle of the gut is not.",
        [["Smooth muscle is voluntary and skeletal muscle is not.", "The reverse is correct."],
         ["Both muscles are voluntary, but the gut muscle is much weaker.", "The gut muscle is not under conscious control, whatever its strength."],
         ["Cardiac muscle controls both movements.", "Cardiac muscle forms the wall of the heart only."]],
        "Skeletal muscle is typically voluntary. Smooth muscle in the walls of hollow organs contracts without conscious control.",
        ["Which muscle type moves bones, and which is found in hollow organs?"], "Read the paragraph on muscle.")
    ];

    const set3 = [
      mc("matrix", "Link", "What do bone and cartilage have in common?", 3,
        "Both have cells within an extracellular matrix.",
        [["Both are as hard as each other.", "Bone is hard and cartilage is firm but more flexible."],
         ["Both have no cells within their structure at all.", "Both contain cells within the matrix."],
         ["Both are made of striated fibres.", "Striated fibres describe skeletal and cardiac muscle."]],
        "Bone and cartilage are connective tissues with cells in an extracellular matrix, and the matrix differs between them.",
        ["What surrounds the cells in a connective tissue?"], "Look at the two drawings."),
      mc("blood", "Link", "Why is blood classed as a tissue?", 0,
        "Different cells in plasma work together to transport and defend.",
        [["It contains only one cell type, so it is the same as a cell.", "Blood contains several kinds of cell."],
         ["It is contained in vessels, so it is part of the vessel wall.", "Blood is not part of the vessel wall."],
         ["It contains no living cells.", "Blood contains red cells, white cells and platelets."]],
        "Blood is a tissue because several kinds of cell and plasma work together for transport and defence.",
        ["What are the components of blood, and what do they do together?"], "Read the final paragraph and look at the blood figure."),
      mc("plasma", "Interpret", "A blood sample is allowed to separate. The pale yellow liquid at the top is plasma. What does the plasma carry?", 2,
        "Cells and dissolved substances.",
        [["Only red blood cells.", "The plasma carries white cells and platelets as well."],
         ["Only dissolved gases.", "It carries many dissolved substances and the cells."],
         ["Nothing, because the cells carry everything.", "Plasma is the fluid that carries cells and dissolved substances."]],
        "Plasma is the fluid part of blood. It carries the blood cells and dissolved substances around the body.",
        ["Which part of blood is fluid?"], "Look at the labelled blood figure.")
    ];

    const recap = mc("recap", "Evaluate", "Which pairing of tissue and feature matches the function?", 1,
      "Squamous epithelium: thin cells for a short diffusion path.",
      [["Smooth muscle: striations for voluntary movement.", "Smooth muscle has no striations and is not usually voluntary."],
       ["Ciliated epithelium: many layers to resist abrasion.", "Cilia move material along a surface, and many layers describe protective epithelium."],
       ["Cardiac muscle: unbranched cells attached to bone.", "Cardiac muscle cells are branched and form the wall of the heart."]],
      "Squamous epithelium is thin, which gives a short path for exchange. The other pairings mix up features of different tissues.",
      ["Check each feature against the tissue it is paired with."], "Go back through the three paragraphs and match each feature to its tissue.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "epithelia", review: [1], heading: "Epithelial tissue", paragraphs: [lesson.explain[0]], figures: FIGS["f170/1.2.2/0"] },
      { type: "input", key: "basement", heading: "What supports the epithelial sheet?", paragraphs: [
        "Basal epithelial cells attach to a thin, non-cellular basement membrane between the epithelium and connective tissue. It helps anchor and support the sheet. In a many-layered epithelium, only the basal cells contact it directly.",
        "After a superficial injury leaves viable cells and the basement membrane, surviving cells can spread and divide to replace lost cells. The membrane supports attachment; it does not divide to produce cells. Repair also depends on viable cells and the extent of damage, so an intact membrane does not guarantee complete repair. A simple cuboidal epithelium has one layer of cells approximately as tall as they are wide in section. Examples in kidney tubules absorb and secrete substances."
      ], figures: [{src: "/human-biology/f170-epithelial-support.svg", width: 280, height: 235, compact: true,
        alt: "Section through epithelial cells with an exposed surface above, a thin basement membrane beneath their basal surfaces and connective tissue below.",
        caption: "Locate the support beneath the cells. Layer thicknesses are schematic; the basement membrane is non-cellular."}, {src: "/human-biology/f170-airway-lining.svg", width: 320, height: 352,
        alt: "Lining of the trachea in section: ciliated cells with cilia, two goblet cells full of mucus droplets, a layer of mucus over the cilia, small epithelial stem cells, the basement membrane under them all, and the lumen above.",
        caption: "The lining of the trachea. Every cell touches the basement membrane, but not every cell reaches the surface."}, {src: "/assets/micrographs/hb-trachea-lining-labelled.webp", width: 800, height: 955, compact: true,
        source: "https://commons.wikimedia.org/wiki/File:Masson%27s_trichrome_staining_of_the_Human_trachea.jpg", credit: "John.devos",
        licence: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0", adaptation: "Cropped, labelled and converted to WebP",
        alt: "Stained section of a human trachea lining seen with a light microscope. Labels point to the lumen, the cilia along the surface, two pale goblet cells, two ciliated cells, a small epithelial stem cell and the basement membrane below it.",
        caption: "The same lining in a stained section. Real cell edges are harder to see than in the drawing."}] },
      { type: "ask", id: "squamous", q: squamous },
      { type: "set", id: "epithelia", heading: "Match structure to function", reteachInput: "epithelia", qs: set1 },
      { type: "input", key: "muscle", review: [2], heading: "Muscle tissue", paragraphs: [lesson.explain[1]], figures: FIGS["f170/1.2.2/1"] },
      { type: "set", id: "muscle", heading: "Identify and compare muscle", reteachInput: "muscle", qs: set2 },
      { type: "input", key: "connective", review: [3], heading: "Connective tissue and blood", paragraphs: [lesson.explain[2]], figures: FIGS["f170/1.2.2/2"] },
      { type: "set", id: "connective", heading: "Bone, cartilage and blood", reteachInput: "connective", qs: set3 },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 1.2.3 cultures and organoids
  (function () {
    window.KeystoneHumanLessons["f170/1.2.3"] = {
      revision: 1,
      goal: "Explain what cultures and organoids show about human tissue, and why their results need further testing.",
      explain: [
        "Cell and tissue cultures grow cells outside the body (in vitro). The cells are kept in a suitable medium that supplies nutrients, at a controlled temperature and pH, and aseptic handling reduces contamination by microorganisms that could outgrow or harm them. Human cultures let researchers test how human cells respond to a substance under controlled conditions, and cultured stem cells can be encouraged to specialise into cell types for study. The cells are no longer part of a whole body, so the model does not reproduce all of its wider signals and interactions.",
        "Organoids are three-dimensional, self-organised tissue models. They reproduce selected structural or functional features of an organ, such as an organised layer of cells around a lumen. Different organoids represent different tissues, and none is a whole organ.",
        "Human-based models can reduce the use of animals and improve relevance to human tissue. Organoids and cultures often lack a complete blood supply, immune interactions or whole-body physiology. A result from a model is therefore evidence about the features it represents. It needs validation before it is applied to a person."
      ],
      apply: written("A drug reduces cell damage in a human liver organoid. A news report says the drug is now known to be safe for patients. Evaluate this claim.",
        ["The organoid reproduces selected features of liver tissue and not the whole liver.",
         "It lacks a complete blood supply, immune interactions and other organs, so whole-body metabolism and effects elsewhere are not tested.",
         "The finding is a promising result that needs further validation before safety in patients can be claimed."],
        "The claim goes beyond the evidence. A liver organoid can show a response in the features it models. It cannot show how the drug is distributed, broken down or tolerated in a whole body, or how it affects other organs and the immune system. Further testing is needed.",
        ["List what a whole body has that an organoid lacks, then say what that leaves untested."])
    };
    const k = kit.begin("f170/1.2.3");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.further = [...(lesson.further || []), ["challenge/f170/f170-culture-maintenance-needs", "Apply: culture maintenance"]];
    lesson.apply.reteach = "Say what the organoid models. Then say what a whole body adds that the organoid does not test.";

    const pre = mc("pre", "", "What does a culture medium supply to cells growing in a laboratory?", 3,
      "Nutrients such as glucose and amino acids.",
      [["A blood supply to carry away wastes.", "A culture dish has no blood supply. The medium supplies what the cells need."],
       ["Antibodies to protect the cells from infection.", "A culture medium is not a source of antibodies."],
       ["Nerve signals to control the cells.", "A culture dish has no nerve supply."]],
      "The medium supplies nutrients such as glucose and amino acids for the cells to grow. Temperature and pH are also controlled.",
      ["What do cells need to grow?"], "Cells need nutrients. A culture medium provides them.");

    const cloudy = mc("cloudy", "Interpret", "A culture of human cells is kept in medium at 37 °C. The next morning the medium is cloudy. Which explanation fits best?", 0,
      "Microorganisms have contaminated the culture and are multiplying.",
      [["The cells have become an organoid, which makes the medium cloudy.", "Organoids are three-dimensional models and do not cloud a medium."],
       ["The temperature is too low for any cells to survive.", "37 °C is a suitable temperature for human cells."],
       ["The medium has run out of nutrients and the cells have disappeared.", "Cloudiness within a night points to rapid growth of something, not to cells disappearing."]],
      "Rapid cloudiness can suggest microorganisms have entered and multiplied, but cloudiness alone does not establish contamination: debris or precipitated material can also cloud medium. Additional observations would be needed. Aseptic handling reduces the risk of contamination.",
      ["Which change in a liquid happens when microorganisms multiply?"], "Read the sentence on aseptic technique.");

    const set1 = [
      mc("use", "Link", "Why is a culture of human liver cells useful for testing how cells respond to a new compound?", 2,
        "Human cells can be exposed to measured amounts under controlled conditions.",
        [["The culture shows how the compound affects every organ of the body.", "A culture of liver cells shows nothing about other organs."],
         ["The culture includes the full immune response of the person.", "Cultured cells lack the immune interactions of a whole body."],
         ["The culture removes any need for later testing in people.", "A culture result needs further testing before it applies to patients."]],
        "A culture lets researchers control the conditions and the amount of a compound while using human cells. It does not reproduce the whole body.",
        ["What can the researcher control in a culture?"], "Read the first paragraph."),
      mc("claim", "Evaluate", "A study finds that a compound kills cancer cells in a culture. Which conclusion is justified?", 1,
        "The compound killed these cultured cells under these conditions.",
        [["The compound will shrink tumours in patients who are treated.", "A culture does not show what happens in a person."],
         ["The compound has no effect on healthy cells.", "The result concerns cancer cells and says nothing about healthy cells."],
         ["The compound is safe to give to patients.", "Safety needs to be tested in more realistic systems and in people."]],
        "A culture result is evidence about the cells and conditions tested. It needs further testing before it is applied to patients.",
        ["Which claim stays within what was actually tested?"], "Read the last sentences of the first paragraph."),
      mc("stem", "Link", "Why can stem-cell cultures be useful in research?", 3,
        "Stem cells can be encouraged to become specialised cell types.",
        [["They never divide, so every culture stays exactly the same.", "Stem cells divide, and the cultures can be encouraged to specialise."],
         ["They cannot become specialised cells.", "Cultured stem cells can be encouraged to specialise."],
         ["They are already a complete organ.", "A culture of stem cells is not an organ."]],
        "Stem cells can be encouraged to specialise, which gives researchers cell types to study without taking them from a patient each time.",
        ["What can stem cells become?"], "Read the sentence on stem cells.")
    ];

    const set2 = [
      mc("organoid", "Link", "Which feature best describes an organoid compared with a flat layer of cultured cells?", 0,
        "It is a three-dimensional, self-organised model of some organ features.",
        [["It is a complete organ with its own blood supply and immune cells.", "An organoid reproduces selected features and is not a complete organ."],
         ["It is a single cell grown in a medium.", "An organoid contains many cells that organise themselves."],
         ["It is identical in every way to the organ it represents.", "Organoids represent selected features only."]],
        "An organoid is three-dimensional and self-organised, and it reproduces selected features of an organ.",
        ["What makes an organoid different from a flat culture?"], "Read the second paragraph."),
      mc("lumen", "Interpret", "An intestinal organoid forms a hollow centre lined by a layer of cells. What does this show?", 2,
        "It reproduces a selected structural feature of intestinal tissue.",
        [["It reproduces every function of the intestine, including its immune role.", "A single structural feature does not show that every function is reproduced."],
         ["It is a working intestine that can replace a damaged one.", "An organoid is a model, not a replacement organ."],
         ["It proves that any drug tested on it will be absorbed in patients.", "Absorption in patients depends on factors the organoid does not include."]],
        "A lumen lined by an organised layer matches one structural feature of intestinal tissue. It does not show that everything about the intestine is modelled.",
        ["Which claim stays with the structure that was observed?"], "Look at the cross-section of the organoid."),
      mc("choose", "Evaluate", "A researcher uses a human organoid, not a mouse, to test the first response of tissue to a compound. Which is a justification?", 1,
        "It uses human cells, which may be more relevant, and can reduce animal use.",
        [["It shows the compound's effect on the whole body better than a mouse.", "A whole animal shows whole-body effects, which an organoid cannot."],
         ["It has the immune system and blood supply of a person.", "Organoids often lack a complete blood supply and immune interactions."],
         ["Its results never need to be checked in another system.", "Organoid results still need validation."]],
        "Human-based models can improve relevance to human tissue and can reduce animal use. They still do not model the whole body.",
        ["What is the advantage of human cells, and what is the limit of a model?"], "Read the final paragraph.")
    ];

    const recap = mc("recap", "Evaluate", "Which question can a liver organoid not answer on its own?", 3,
      "How the drug affects other organs and the immune system.",
      [["Whether liver cells in the model respond to the drug.", "The organoid can show a response of the cells it contains."],
       ["Whether the model forms an organised layer of cells.", "Organisation of cells in the model can be observed directly."],
       ["Whether the drug changes a feature of liver tissue in the model.", "A change in a feature of the modelled tissue can be observed."]],
      "An organoid lacks other organs, a full blood supply and immune interactions, so it cannot show effects across the whole body.",
      ["Which question needs a whole body to answer it?"], "Read the final paragraph on what models lack.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "culture", review: [1], heading: "Growing cells outside the body", paragraphs: [lesson.explain[0]], figures: FIGS["f170/1.2.3/0"] },
      { type: "input", key: "maintenance", heading: "Establish and maintain a culture", paragraphs: [
        "A primary culture starts with tissue pieces or cells separated from a human tissue sample, placed in a suitable vessel and nutrient medium. Cells differ in their requirements and not every type divides readily in culture. This is a conceptual account, not a laboratory protocol.",
        "Cells consume nutrients and release waste. Replacing medium replenishes nutrients and helps remove wastes. Where cells can multiply, transfer to a fresh vessel (subculture or passage) can provide more space and suitable medium. Temperature, pH and other conditions must suit the cells, with aseptic handling throughout."
      ]},
      { type: "ask", id: "medium-refresh", q: mc("medium-refresh", "Apply", "Two otherwise comparable cultures receive different schedules of medium replacement. Cells grow less in the culture whose medium is changed less often. Which explanation is consistent with this observation?", 1,
        "Nutrients may have become depleted or waste may have accumulated; the result alone does not distinguish these possibilities.",
        [["The cells must have changed their genes because the medium is old.", "A growth difference does not establish a genetic change."],
         ["More frequent replacement proves that nutrients alone caused the difference.", "Replacement changes both nutrient supply and accumulated waste, so it does not isolate either cause."],
         ["Only contamination could explain the lower growth; changes in nutrient supply and waste cannot.", "Contamination is possible, but nutrient depletion or waste accumulation can also reduce growth. The observation does not isolate one cause."]],
        "Refreshing medium supplies nutrients and removes some waste. Both mechanisms could contribute; an additional comparison would be needed to distinguish them.",
        ["What two changes does replacing medium make?"], "Return to the paragraph on maintaining a culture.") },
      { type: "ask", id: "cloudy", q: cloudy },
      { type: "set", id: "culture", heading: "What a culture can show", reteachInput: "culture", qs: set1 },
      { type: "input", key: "organoid", review: [2], heading: "Organoids", paragraphs: [lesson.explain[1]], figures: FIGS["f170/1.2.3/1"] },
      { type: "set", id: "organoid", heading: "What an organoid models", reteachInput: "organoid", qs: set2 },
      { type: "input", key: "limits", review: [3], heading: "What models leave out", paragraphs: [lesson.explain[2]], figures: FIGS["f170/1.2.3/2"] },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "input", key: "animal-comparison", heading: "What does an animal model add?", paragraphs: [
        "An animal model can show interactions between organs in a living body, including circulation and responses elsewhere. However, another species may respond differently from humans, and animal research has welfare limitations. Human cultures offer evidence about human cells and may reduce animal use, but omit some whole-body interactions. Suitability depends on the question being investigated; neither model alone guarantees a patient outcome."
      ]},
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();

  // ------------------------------------------------------------ 2.1.1 physiologists
  (function () {
    window.KeystoneHumanLessons["f170/2.1.1"] = {
      revision: 1,
      goal: "Distinguish anatomy from physiology and judge what a physiological measurement shows.",
      explain: [
        "Anatomy describes the structure of the body. Physiology investigates how organs and organ systems function and are regulated. A scan can show the size and position of a kidney, which is anatomy. Measuring how much urea the kidney removes each hour investigates its function, which is physiology. Physiologists work in clinical care, in sport and exercise, and in maintaining health and wellbeing.",
        "Physiologists use measurements such as pulse rate, blood pressure and breathing rate to characterise how the body responds to exercise, illness, treatment or ageing. A physiological variable is not constant. It changes with activity, posture, stress, temperature, hydration and time of day.",
        "A single reading is a snapshot, so the conditions need to be recorded. Measuring under standard conditions, for example after the same period of rest, improves comparability, and repeating a measurement shows whether results are consistent. Only then can a difference between two readings be linked to the factor being investigated."
      ],
      apply: written("One student records a pulse of 64 beats per minute after sitting quietly for five minutes. Another records 88 beats per minute after walking to class. A third student says the second student must be less fit. Evaluate this conclusion.",
        ["The two readings were taken under different conditions, rest and after activity.",
         "Activity raises heart rate, so the difference may be due to the walk and not to fitness.",
         "A fair comparison needs the same conditions, for example both after the same rest period, and repeated readings."],
        "The conclusion is not justified. The readings were not taken under the same conditions, and activity alone can raise pulse rate. To compare fitness, both students would be measured after the same rest period, and the measurement would be repeated.",
        ["Compare the conditions in which the two pulses were measured."])
    };
    const k = kit.begin("f170/2.1.1");
    if (!k) return;
    const { lesson, mc } = k;
    lesson.further = [...(lesson.further || []), ["challenge/f170/f170-physiologist-setting-purpose", "Apply: physiologist roles"]];
    lesson.apply.reteach = "Compare the conditions of the two readings. Then say what must be kept the same for a fair comparison.";

    const pre = mc("pre", "", "What does a person's pulse rate measure?", 0,
      "The number of heartbeats each minute.",
      [["The volume of blood in the body.", "Pulse rate counts beats, not volume of blood."],
       ["The pressure of blood in the arteries.", "That describes blood pressure, which is a different measurement."],
       ["The number of breaths each minute.", "That describes breathing rate."]],
      "A pulse rate counts how many times the heart beats in a minute. It can be felt as a pulse in an artery.",
      ["Think about what is felt at the wrist."], "The pulse is felt each time the heart beats.");

    const split = mc("split", "Interpret", "A scan shows the size and position of a kidney. A separate test measures how much urea the kidney removes each hour. Which description is correct?", 2,
      "The scan shows anatomy and the urea test investigates physiology.",
      [["Both are anatomy, because both are about the kidney.", "The urea test investigates how the kidney functions, which is physiology."],
       ["The scan shows physiology and the urea test shows anatomy.", "That reverses the two. A scan shows structure."],
       ["Both are physiology, because both are made on a person.", "A scan of size and position describes structure, which is anatomy."]],
      "Structure is anatomy, and the processes carried out by the structure are physiology. A scan is mainly structural and the urea measurement is about function.",
      ["Which one describes structure and which one describes activity?"], "Read the first paragraph.");

    const set1 = [
      mc("question", "Apply", "Which question is a physiological question?", 1,
        "How does blood leaving the ventricle each minute change during exercise?",
        [["Where is the right atrium relative to the diaphragm?", "Position is a structural question, which is anatomy."],
         ["How thick is the wall of the left ventricle in a scan image of the heart?", "Thickness on a scan describes structure, which is anatomy."],
         ["Which bones form the ribcage around the heart?", "Naming bones is anatomy."]],
        "Physiology investigates function and regulation. A change in the output of the ventricle during exercise is about function.",
        ["Which question is about what an organ does rather than where it is?"], "Read the first paragraph."),
      mc("pulse-context", "Interpret", "A person's resting pulse is 62 beats per minute in the morning and 78 after climbing stairs. What follows?", 3,
        "Activity can change heart rate, so the conditions need to be recorded.",
        [["The person's heart has become damaged.", "A rise in heart rate with activity is expected."],
         ["The first reading must be wrong, because pulse is constant.", "A physiological variable is not constant."],
         ["The second reading shows the person's resting rate.", "The second reading was taken after activity."]],
        "Heart rate rises with activity. The readings differ because the conditions differ, so conditions must be recorded.",
        ["What was different about the two readings?"], "Read the second paragraph."),
      mc("sport", "Link", "Why might a sport physiologist record an athlete's heart rate at several exercise intensities?", 0,
        "To characterise how the cardiovascular response changes with workload.",
        [["To show that heart rate does not change at all with exercise.", "Heart rate usually rises as workload increases."],
         ["To describe the structure of the athlete's heart.", "Heart rate gives information about function, not structure."],
         ["To find the athlete's blood group.", "Heart rate measurements give no information about blood group."]],
        "Measurements at different workloads show how the response of the cardiovascular system changes with exercise.",
        ["What does a physiologist want to know about the response?"], "Read the second paragraph.")
    ];

    const set2 = [
      mc("fair", "Apply", "Two nurses measure a patient's blood pressure. One measures just after the patient climbed stairs and the other after rest. Which change makes the comparison fairer?", 1,
        "Measuring both after the same rest period and in the same posture.",
        [["Measuring both just after the patient has climbed stairs.", "That makes the conditions the same, but it does not give a resting value."],
         ["Using a different arm for each reading and no rest period.", "Different arms and no rest make the conditions less alike."],
         ["Taking only the higher of the two readings.", "Choosing one reading by its value does not make the conditions equal."]],
        "A fair comparison keeps conditions the same. Resting for the same time in the same posture removes the effect of recent activity.",
        ["What was different about the two measurements?"], "Read the final paragraph."),
      mc("one", "Evaluate", "A student says that one pulse reading of 90 beats per minute shows a person is unfit. Which response is best?", 2,
        "Disagree: a single reading without recorded conditions cannot show fitness.",
        [["Agree: a pulse above 80 always shows poor fitness.", "Pulse depends on conditions such as activity and stress, so no single value shows fitness."],
         ["Agree: a single pulse reading is the standard way to test fitness.", "A single reading is a snapshot and needs conditions to be recorded."],
         ["Disagree: pulse rate cannot be measured accurately.", "Pulse rate can be measured, but it needs standard conditions to be useful."]],
        "One reading is a snapshot. Without the conditions, and without comparison under standard conditions, it cannot show fitness.",
        ["What would you need to know about the conditions?"], "Read the final paragraph."),
      mc("repeat", "Interpret", "A physiologist measures a resting variable three times under the same conditions and gets three close values. What does this suggest?", 3,
        "The measurement is consistent, so later differences are more likely real.",
        [["The variable cannot change under any condition.", "Close values under the same conditions do not show that the variable never changes."],
         ["The measurement is accurate whatever equipment is used or who uses it.", "Consistent values show repeatability and do not show that the equipment is accurate."],
         ["The variable does not depend on which person is being measured here.", "Consistency within one person says nothing about differences between people."]],
        "Close repeated values suggest the measurement is consistent. A later difference between conditions is then more likely to be real.",
        ["What does repeating a measurement check?"], "Read the final paragraph.")
    ];

    const recap = mc("recap", "Evaluate", "Which set of records would best show a person's response to exercise?", 2,
      "Pulse at rest and again straight after exercise, with other conditions the same.",
      [["Pulse at rest in the morning and after exercise in the evening.", "The time of day also differs, so the change cannot be linked to exercise alone."],
       ["Pulse after exercise only, taken once.", "Without a resting value there is nothing to compare it with."],
       ["Pulse at rest on one day and after exercise on another, with different equipment.", "Different days and equipment add differences besides exercise."]],
      "A fair test changes one condition, exercise, and keeps the others the same. The resting reading gives the comparison.",
      ["What should differ between the two readings, and what should not?"], "Read the final paragraph.");

    k.finish([
      { type: "ask", id: "pre", heading: "Check your prior understanding", q: pre },
      { type: "input", key: "anatomy", review: [1], heading: "Structure and function", paragraphs: [lesson.explain[0]], figures: FIGS["f170/2.1.1/0"] },
      { type: "ask", id: "split", q: split },
      { type: "set", id: "function", heading: "Anatomy or physiology?", reteachInput: "anatomy", qs: set1 },
      { type: "input", key: "roles", heading: "How does the purpose change with the setting?", paragraphs: [
        "In health and social care, a physiologist might measure lung function or record the heart's electrical activity and share the findings with the care team to support assessment or monitor change. The role depends on the service and the practitioner's training; one measurement does not establish every possible cause.",
        "In a general wellbeing clinic, an exercise physiologist might assess responses to activity and use the person's circumstances to help plan suitable physical activity. In sport, a physiologist might monitor an athlete's responses to training and discuss adjustments with the athlete and coach. The same measurement can serve different purposes, and the settings can overlap."
      ]},
      { type: "input", key: "context", review: [2], heading: "Measurements and context", paragraphs: [lesson.explain[1], lesson.explain[2]], figures: FIGS["f170/2.1.1/1"] },
      { type: "set", id: "context", heading: "Compare readings fairly", reteachInput: "context", qs: set2 },
      { type: "ask", id: "recap", heading: "Check the lesson", q: recap },
      { type: "ask", id: "apply", heading: "Try it yourself", q: lesson.apply }
    ]);
  })();
})();

