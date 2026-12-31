/* Extra Revise questions for F170 Area 1 so that each idea's Revise set reaches about 12
   distinct questions. They join the set for their section (see pointQueue in challenge.js).
   All are Level 3 drafts for teacher review. Ids are stable because saved answers use them. */
(function () {
  "use strict";
  const db = window.KeystoneHumanChallenges;
  if (!db) return;
  // Replacement wrong options, so the correct answer is not given away by its length.
  const LONGER = {
      "ap-xray": "It measures the rate of bone repair after the fracture happens",
      "hs-wall": "It pumps blood only to the lungs, which needs more force than the body",
      "hs-artery": "They allow rapid exchange of substances with the cells of tissues",
      "inv-ecg-choose": "A spirometry test of the volume of air breathed out",
      "inv-limits": "Bone mineral density is lower than the value typical for the age",
      "tr-dialysis": "It replaces the kidney permanently with a working donor organ",
      "tr-shortage": "Donor hearts never cause rejection, so devices are only for research",
      "tr-valve-mech": "The valve contains donor antigens that trigger an immune attack",
      "os-bone": "The heart, arteries and veins",
      "pf-meaning": "The total volume of air the lungs can hold",
      "pf-asthma": "The alveoli become larger and hold air for longer",
      "in-glycogen": "Release extra glucose into the blood",
      "db-type1": "Target cells stop responding to insulin that is still made",
      "rf-order": "Receptor → motor neurone → relay neurone → sensory neurone → effector",
      "rf-fast": "Impulses in a reflex travel along the neurones at a higher speed",
      "rf-myelin": "Releases neurotransmitter at the synapse",
      "rf-synapse": "The electrical impulse jumps directly across the gap to the next cell",
      "br-cerebrum-damage": "Loss of automatic control of the breathing rate",
      "br-temperature": "Medulla oblongata",
      "br-meningitis": "The meninges carry impulses between the brain and the spinal cord",
      "br-pituitary": "It produces insulin and releases it into the blood",
      "ga-sperm-make": "The prostate gland below the bladder",
      "ga-egg-size": "It must swim much further than the sperm to reach the uterus",
      "hm-fsh": "It causes the mature follicle to release the egg",
      "hm-oestrogen": "Causes it to break down and be shed",
      "hm-fall": "Ovulation occurs immediately and the lining thickens further",
      "hm-pill": "They kill sperm directly in the vagina before they reach the egg",
      "hm-ivf": "To prevent ovulation entirely so the lining can be prepared instead",
      "ag-fsh-up": "The ovaries make more FSH as the number of follicles falls",
      "ag-eggs": "Older women make too much oestrogen, which blocks ovulation",
      "ag-male": "It stops completely at a fixed age for every man",
      "ag-down": "Every pregnancy has a chromosomal condition, so all must be tested",
      "bc-structure": "A cell membrane around the cytoplasm",
      "bc-plasmid": "The protein coat around a virus's genome",
      "bc-gram-pos": "They have an outer membrane that holds the crystal violet stain",
      "fg-yeast": "Yeast forms large mycelia, while moulds are mostly single cells",
      "fg-aspergillus": "Spores only grow in people with healthy immunity",
      "fg-candida": "Antibiotics contain sugars that Candida uses as its main food",
      "fg-antifungal": "Human cells have no membranes for the drugs to bind to",
      "fg-athlete": "Dry, cool skin feeds the fungus more than damp skin",
      "fg-eukaryote": "Fungi have peptidoglycan walls that human cells also contain",
      "sm-stomach": "It contains no nutrients that bacteria could use",
      "sm-control": "To grow more bacteria for the student to count later",
      "sm-temp": "Bacteria cannot grow at 37 °C, so 25 °C gives faster growth",
      "gr-lag": "All the bacteria are dying because of the new medium",
      "gr-decline": "The temperature of the culture keeps rising until it kills the cells",
      "vi-antibiotic": "Viruses are larger than bacteria, so antibiotics cannot reach them",
      "vi-spike": "The genome of the virus is destroyed",
      "vi-release": "The infection stops once one cell is destroyed",
      "vi-phage-use": "They infect human cells and make antibiotics",
      "mb-vitamin": "Producing insulin for the pancreas",
      "mb-fibre": "They make stomach acid to dissolve the fibre",
      "mb-compete": "By producing antibodies against pathogens",
      "mb-claim": "The bacterium is shown to cure depression in human patients",
      "mb-probiotic": "The number of bacteria in each bottle of the drink",
      "mb-vary": "It is fixed at birth by the genes inherited from the parents"
  };
  // Place the correct option at a position that varies between questions.
  const Q = (id, section, level, stem, list, answer, explain, hintCue, misconception) => {
    if (LONGER[id]) list = list.map((o, i) => i === 1 ? LONGER[id] : o);
    let shift = 0;
    for (const ch of id) shift = (shift + ch.charCodeAt(0)) % list.length;
    const options = list.map((_, i) => list[(i + shift) % list.length]);
    const correct = (answer - shift + list.length) % list.length;
    add(id, section, level, stem, options, correct, explain, hintCue, misconception);
  };
  const add = (id, section, level, stem, options, correct, explain, hintCue, misconception) => db.questions.push({
    id: "rx-" + id, unit: "f170", area: Number(section[0]), section, level, type: "single", stem, options, correct,
    model: options[correct], explain, hintCue, misconception: misconception || explain, samAligned: false
  });

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-stem-culture-source",
  "unit": "f170",
  "area": 1,
  "section": "1.1.1",
  "catchup": "1.1.1",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "A laboratory needs repeated supplies of one specialised human cell type. It keeps a population of pluripotent stem cells in one set of conditions and changes the signals for a separate group. Explain how this plan can maintain a source while producing specialised cells.",
  "markPoints": [
    "Stem cells can self-renew and expand under conditions that maintain them undifferentiated.",
    "Changed signals can induce differentiation in the separate group, producing the specialised cells needed for study."
  ],
  "model": "The first population can keep multiplying as stem cells, preserving a source for later work. Changed signals can guide cells in the separate group to differentiate, providing the specialised cells for the current investigations.",
  "explain": "Self-renewal maintains the source; differentiation changes cell features and function. Pluripotency is a capacity, not a guarantee that every desired cell appears without suitable conditions.",
  "markNotes": [
    {
      "accept": [
        "Stem cells make more stem cells, preserving a supply."
      ],
      "notEnough": [
        "They grow, without saying the source remains stem cells."
      ]
    },
    {
      "accept": [
        "Signals guide specialisation into the needed type."
      ],
      "notEnough": [
        "They change, without linking this to the specialised cell type."
      ]
    }
  ],
  "misconception": "Self-renewal maintains the source; differentiation changes cell features and function. Pluripotency is a capacity, not a guarantee that every desired cell appears without suitable conditions.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  db.questions.push({
    id: "f170-stem-repair-evidence", unit: "f170", area: 1, section: "1.1.1", catchup: "1.1.1",
    type: "written", level: "apply", samAligned: false,
    stem: "After skin damage, a resting adult stem cell nearby starts dividing. Explain what could trigger this change. Describe one observation that would show a descendant had also differentiated.",
    markPoints: ["A change in the local tissue environment can signal the resting cell to divide.",
      "A descendant develops a specialised feature or function, for example producing a protective barrier as a mature skin cell."],
    markNotes: [
      {accept: ["Chemical signals from nearby damaged tissue activate the stem cell."], notEnough: ["The skin needs repair. Explain how that need can affect the resting cell."]},
      {accept: ["A descendant starts making proteins characteristic of mature skin cells.", "A descendant develops a structure characteristic of a specialised skin cell."], notEnough: ["More cells are present. This shows division alone."]}
    ],
    model: "Signals from the damaged tissue can activate the nearby stem cell. Finding that a descendant now produces proteins characteristic of mature skin cells would give evidence of differentiation.",
    explain: "A larger number of cells shows that division occurred. A new specialised feature or function is evidence of a change in cell type.",
    misconception: "An increase in cell number alone cannot establish that descendants have specialised.",
    hintCue: "Which change would you look for within an individual descendant?"
  });

  db.questions.push({
    id: "f170-adult-tissue-renewal", unit: "f170", area: 1, section: "1.1.1", catchup: "1.1.1",
    type: "written", level: "core", samAligned: false, tariff: 3, listGroup: "sentences",
    listTitle: "Replacing worn-out cells", tariffNote: "Credit a valid site and each of the two cell fates.",
    stem: "Identify one tissue that contains adult stem cells. Explain how its stem cells can keep replacing specialised cells throughout adult life.",
    markPoints: ["A suitable site is bone marrow, skin or the lining of the intestine.",
      "Some descendants remain stem cells, maintaining a supply of cells that can divide.",
      "Other descendants differentiate into specialised cells that replace those lost from the tissue."],
    markNotes: [
      {accept: ["The basal layer of the epidermis or the intestinal crypts.", "Accept another valid adult stem-cell site."], notEnough: ["The abdomen. Name a tissue within that region."]},
      {accept: ["Self-renewal maintains the stem-cell population."], notEnough: ["The cells divide. Explain how the supply of stem cells is maintained."]},
      {accept: ["In bone marrow, some descendants develop into new blood cells."], notEnough: ["More stem cells are made. Explain where the specialised replacement cells come from."]}
    ],
    model: "In the intestinal lining, stem cells divide. Some descendants remain stem cells and can divide again. Others differentiate into cells that replace those shed from the lining.",
    explain: "Self-renewal maintains the stem-cell supply. Differentiation provides the specialised replacement cells.",
    misconception: "Every descendant must specialise immediately.",
    hintCue: "Which two kinds of cell must the tissue keep producing?"
  });

  db.questions.push({
    id: "f170-cell-boundary", unit: "f170", area: 1, section: "1.1.1", catchup: "1.1.1",
    type: "written", level: "core", samAligned: false, tariff: 3, listGroup: "sentences",
    listTitle: "Cells and their surroundings", tariffNote: "Credit the definition, the structure and its role.",
    stem: "State what a cell is. Identify the boundary of a human cell and explain how it controls exchange with its surroundings.",
    markPoints: ["A cell is the smallest living unit.", "The cell surface membrane forms the boundary.",
      "The membrane is selectively permeable, so substances can cross it at different rates or by different routes."],
    markNotes: [
      {accept: ["The basic structural and functional unit of life."], notEnough: ["A group of cells working together. This describes a tissue."]},
      {accept: ["Plasma membrane or cell membrane."], notEnough: ["Cell wall. Human cells have no cell wall."]},
      {accept: ["It controls which substances enter and leave the cytoplasm."], notEnough: ["It holds everything in. Some substances must cross it."]}
    ],
    model: "A cell is the smallest living unit. Its surface membrane controls which substances enter and leave, so the mixture inside can differ from the fluid outside.",
    explain: "Identify the boundary first, then link selective movement across it to the difference between the two fluids.",
    misconception: "A boundary must stop all exchange.",
    hintCue: "What would happen if every substance could move freely across the boundary?"
  });

  db.questions.push({
    id: "f170-passive-routes", unit: "f170", area: 1, section: "1.1.4", catchup: "1.1.4",
    type: "written", level: "apply", samAligned: false, tariff: 3, listGroup: "sentences",
    listTitle: "Comparing two routes into a red cell", tariffNote: "Credit the shared driving force and the route for each substance.",
    stem: "Glucose and oxygen are both more concentrated outside a red cell. Blocking glucose carriers slows glucose entry but leaves oxygen entry unchanged. Explain these results.",
    markPoints: ["Each substance can move into the cell down its own concentration gradient without an input of ATP.",
      "Glucose enters by facilitated diffusion through carrier proteins, so blocking the carriers reduces its rate of entry.",
      "Oxygen passes directly through the lipid bilayer by simple diffusion, so blocking glucose carriers leaves its route open."],
    markNotes: [
      {accept: ["Net movement of both substances is from higher to lower concentration."], notEnough: ["Both move into the cell. Explain why net movement is inward."]},
      {accept: ["Fewer working carriers can move glucose across the membrane."], notEnough: ["Glucose uses active transport because it needs a protein. A carrier can also allow movement down a gradient."]},
      {accept: ["Oxygen dissolves in the membrane lipids and can cross independently of the carriers."], notEnough: ["Oxygen is smaller. Identify the route that it takes."]}
    ],
    model: "Both substances move down their concentration gradients. Glucose uses facilitated diffusion, so fewer working carriers slow its entry. Oxygen diffuses directly through the bilayer and can still enter at the same rate.",
    explain: "A gradient explains the direction of net movement. The effect of blocking a particular protein gives evidence about the route.",
    misconception: "Any transport involving a protein must use ATP.",
    hintCue: "What is shared by the two movements, and what does the blocker affect?"
  });

  // 1.1.1 stem cells and specialised cells
  Q("stem-differentiate", "1.1.1", "core", "Which statement describes differentiation?",
    ["A cell divides to make two identical cells", "A cell switches on some genes and specialises", "A cell loses its genes and stops working", "A cell grows larger but stays unspecialised"], 1,
    "Differentiation is the process by which a cell becomes specialised. Different genes are expressed, so the cell develops a structure suited to one function.",
    "What changes in a cell as it becomes specialised?");
  Q("stem-adult-limits", "1.1.1", "apply", "Adult stem cells from bone marrow are used to replace blood cells. Why are they less suitable for replacing nerve cells in the brain?",
    ["They would be rejected, even in the same patient", "They mainly make types of blood cell", "They divide too slowly to replace any cells", "They do not contain the genes of nerve cells"], 1,
    "Adult stem cells usually produce a limited range of cell types related to their tissue. Bone marrow stem cells mainly give rise to blood cells.",
    "What range of cell types can an adult stem cell produce?");
  Q("stem-rbc", "1.1.1", "apply", "A mature red blood cell has no nucleus. Which consequence follows?",
    ["It carries less oxygen than other cells", "It cannot divide to make more cells", "It lives longer than cells that have a nucleus", "It can keep making new proteins for life"], 1,
    "Without a nucleus a red blood cell cannot divide, so new red cells are made from stem cells in bone marrow. Losing the nucleus leaves more space for haemoglobin.",
    "What does a cell need in order to divide?");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-microscope-final-magnification",
  "unit": "f170",
  "area": 1,
  "section": "1.1.2",
  "catchup": "1.1.2",
  "type": "number",
  "level": "apply",
  "samAligned": false,
  "stem": "A student locates a specimen using a ×4 objective, then changes to a ×40 objective. The eyepiece stays at ×10. What is the final total lens magnification?",
  "correct": 400,
  "answerUnit": "times",
  "tolerance": 1e-06,
  "model": "×400",
  "explain": "Use the final objective and the eyepiece: 40 × 10 = 400, so the final magnification is ×400. The earlier ×4 objective is no longer in use. Multiplying all three numbers would incorrectly include two objectives. Magnification is a ratio and has no length unit.",
  "misconception": "Only the objective currently in use combines with the eyepiece; an earlier lens setting is not an extra magnifying lens in the final path.",
  "hintCue": "Choose the two lenses in use for the final observation."
});

  // 1.1.3 organelles and protein secretion
  Q("route-order", "1.1.3", "core", "Which sequence shows the route of a secreted protein?",
    ["Golgi → rough ER → vesicle → cell-surface membrane", "Rough ER → Golgi → vesicle → cell-surface membrane", "Vesicle → rough ER → Golgi → nucleus", "Nucleus → lysosome → Golgi → rough ER"], 1,
    "The protein is made on ribosomes of the rough ER, modified and packaged in the Golgi, then carried in a vesicle that fuses with the cell-surface membrane.",
    "Where is the protein made, and where is it packaged?");
  Q("route-mito", "1.1.3", "apply", "A gland cell that secretes large amounts of enzyme contains many mitochondria. Why?",
    ["Mitochondria make the enzyme from glucose", "Making and moving proteins needs ATP", "Mitochondria store the enzyme until release", "Mitochondria package the enzyme in vesicles"], 1,
    "Making proteins and moving vesicles use ATP. Mitochondria produce ATP by aerobic respiration, so a cell with high secretion needs many of them.",
    "What do mitochondria supply to the rest of the cell?");

  // 1.1.4 membrane transport
  Q("mt-facilitated", "1.1.4", "core", "Glucose moves into a red blood cell through a carrier protein, down its concentration gradient, without using ATP. What is this process?",
    ["Active transport","Facilitated diffusion","Simple diffusion","Co-transport with sodium"], 1,
    "Movement down a gradient through a protein, without ATP, is facilitated diffusion. Active transport moves substances against a gradient and uses ATP.",
    "Is the movement down or against the gradient, and is ATP used?");
  Q("mt-osmosis", "1.1.4", "core", "A red blood cell is placed in a solution with a higher water potential than its cytoplasm. What happens?",
    ["Water leaves the cell and it shrinks", "Water enters the cell and it may burst", "Solutes leave the cell until both sides are equal", "Water enters, but the cell wall stops it bursting"], 1,
    "Water moves by osmosis from higher to lower water potential, so water enters the cell. An animal cell has no wall and can burst.",
    "Which way does water move between two water potentials?");
  Q("mt-cyanide", "1.1.4", "apply", "A respiratory poison stops ATP production. Which process across the membrane is affected first?",
    ["Diffusion of oxygen into the cell", "Osmosis of water into the cell", "Active transport of ions against their gradient", "Facilitated diffusion of glucose down its gradient"], 2,
    "Active transport needs ATP from respiration. Diffusion, osmosis and facilitated diffusion are passive and do not use ATP directly.",
    "Which of these processes uses ATP?");
  Q("mt-surface", "1.1.4", "apply", "Cells lining the small intestine have microvilli and many carrier proteins. How does this increase glucose absorption?",
    ["It makes the diffusion distance much shorter", "There is more surface and more carriers", "The microvilli sweep glucose towards the carriers", "It means no concentration gradient is needed"], 1,
    "Microvilli increase the membrane area, and more carrier proteins provide more sites for glucose to cross, so the rate of absorption rises.",
    "What do both features increase?");
  Q("mt-endocytosis", "1.1.4", "core", "A white blood cell engulfs a bacterium by surrounding it with membrane. What is this process?",
    ["Exocytosis", "Endocytosis", "Facilitated diffusion", "Osmosis"], 1,
    "Taking material into a cell inside a vesicle formed from the membrane is endocytosis. Exocytosis releases material by vesicles fusing with the membrane.",
    "Is the material entering or leaving the cell?");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-dna-copy-transfer",
  "unit": "f170",
  "area": 1,
  "section": "1.1.5",
  "catchup": "1.1.5.dna",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "A DNA molecule is copied before a body cell divides. Explain how the original strands help preserve the base sequence in the resulting molecules.",
  "markPoints": [
    "The original strands separate and each acts as a template for a new strand.",
    "Complementary pairing, A with T and C with G, determines the bases added to each new strand.",
    "Each resulting molecule has an original strand and a new complementary strand, preserving the information for daughter cells."
  ],
  "model": "Each original strand guides a new partner. A pairs with T and C with G, so the existing order determines the new bases. Each resulting molecule contains an original strand and a complementary new strand, allowing the information to pass to daughter cells.",
  "explain": "An equivalent account of templating and complementary pairing is valid. No enzyme names, direction labels or detailed replication chemistry are needed. Repeating the original strand beside itself is not complementary copying.",
  "markNotes": [
    {
      "accept": [
        "Each separated existing strand is a template."
      ],
      "notEnough": [
        "DNA doubles, without explaining the template."
      ]
    },
    {
      "accept": [
        "A–T and C–G select the partners at corresponding positions."
      ],
      "notEnough": [
        "Any bases join at random."
      ]
    },
    {
      "accept": [
        "One existing and one new complementary strand form each molecule."
      ],
      "notEnough": [
        "Both original strands are discarded."
      ]
    }
  ],
  "misconception": "An equivalent account of templating and complementary pairing is valid. No enzyme names, direction labels or detailed replication chemistry are needed. Repeating the original strand beside itself is not complementary copying.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-genome-reference-use",
  "unit": "f170",
  "area": 1,
  "section": "1.1.5",
  "catchup": "1.1.5.dna",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "A team compares a person's DNA sequence with the human reference genome when investigating a condition. Outline one useful role of the reference and one reason the comparison alone cannot guarantee a successful treatment.",
  "markPoints": [
    "The reference supports locating or comparing DNA sequences and investigating genes associated with a condition.",
    "A reference or sequence association does not demonstrate treatment effectiveness or suitability for a particular person."
  ],
  "model": "The reference provides a comparison that can help researchers investigate a gene associated with the condition. Finding a sequence difference is not a test showing that a treatment works; suitability needs further evidence and people differ.",
  "explain": "Accept other relevant reference-sequence uses and scientifically sound limitations. A reference genome is not identical to every person's genome, and genetic information alone does not determine every health outcome.",
  "markNotes": [
    {
      "accept": [
        "Comparison with a reference supports investigation of relevant sequences or genes."
      ],
      "notEnough": [
        "It helps research, without describing any use."
      ]
    },
    {
      "accept": [
        "An association or comparison is not evidence that a treatment works."
      ],
      "notEnough": [
        "Everyone has the same DNA, so the treatment must work."
      ]
    }
  ],
  "misconception": "Accept other relevant reference-sequence uses and scientifically sound limitations. A reference genome is not identical to every person's genome, and genetic information alone does not determine every health outcome.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // 1.1.5 cell division
  Q("div-meiosis-count", "1.1.5", "core", "A human cell with 46 chromosomes divides by meiosis. How many chromosomes are in each cell produced?",
    ["92", "23", "46", "12"], 1,
    "Meiosis halves the chromosome number, so each gamete has 23 chromosomes. Fertilisation restores 46.",
    "Does meiosis keep or halve the chromosome number?");
  Q("div-purpose", "1.1.5", "core", "Which process uses mitosis?",
    ["Making sperm cells in the testes", "Replacing skin cells lost from the surface", "Making egg cells in the ovary", "Halving the chromosome number before fertilisation"], 1,
    "Mitosis produces genetically identical cells for growth and repair, such as replacing skin cells. Gametes are made by meiosis.",
    "Which process makes identical body cells?");
  Q("div-variation", "1.1.5", "apply", "Why are the four cells produced by meiosis genetically different from each other?",
    ["Each cell receives two copies of every chromosome", "Crossing over and independent assortment mix the alleles", "DNA is not copied before meiosis begins, so the cells differ", "Random mutations change every chromosome in each division"], 1,
    "Crossing over swaps sections between homologous chromosomes, and independent assortment shuffles which homologous chromosome goes to each cell.",
    "What happens to homologous chromosomes in meiosis?");

  // 1.2.1 tissues, organs and systems
  Q("org-tissue", "1.2.1", "core", "Which is a tissue?",
    ["The stomach", "Smooth muscle", "The digestive system", "A single red blood cell"], 1,
    "A tissue is a group of similar cells working together. Smooth muscle is a tissue; the stomach is an organ and the digestive system is an organ system.",
    "Which option is a group of similar cells?");
  Q("org-system", "1.2.1", "core", "The heart, arteries, veins and capillaries work together to transport blood. What is this group?",
    ["A tissue layer", "A single organ", "An organ system", "A cell population"], 2,
    "Several organs and vessels cooperating for one function form an organ system, here the circulatory system.",
    "How many organs are involved?");
  Q("org-order", "1.2.1", "core", "Which sequence shows increasing levels of organisation?",
    ["Organ → tissue → cell → system", "Cell → tissue → organ → organ system", "Tissue → cell → system → organ", "System → organ → cell → tissue"], 1,
    "Specialised cells form tissues, tissues form organs and organs work together in organ systems.",
    "Start with the smallest unit.");
  Q("org-heart-tissues", "1.2.1", "apply", "Why is the heart an organ rather than a tissue?",
    ["It is large enough to be seen without a microscope", "It has several tissues working together", "It pumps blood all the way round the body", "It is made of many cardiac muscle cells"], 1,
    "An organ contains several tissues working together. The heart has cardiac muscle, connective tissue and nervous tissue.",
    "How many kinds of tissue does an organ contain?");
  Q("org-damage", "1.2.1", "apply", "Part of the cardiac muscle tissue in the left ventricle dies after a heart attack. Which effect on the circulatory system is most likely?",
    ["Less blood is pumped to the body with each beat","The lungs stop exchanging gases with the blood","The blood stops carrying oxygen to the tissues","The right ventricle stops beating straight away"], 0,
    "Damaged muscle contracts less effectively, so the left ventricle may eject less blood per beat and less blood reaches the body.",
    "What does left ventricular muscle normally do?");
  Q("org-epithelium-lung", "1.2.1", "apply", "The lungs contain epithelium, smooth muscle and connective tissue. Which tissue lines the alveoli and allows gas exchange?",
    ["Smooth muscle tissue", "Squamous epithelium", "Hyaline cartilage", "Connective tissue"], 1,
    "Thin squamous epithelium lines the alveoli and gives a short diffusion path. Other tissues support the airways and lungs.",
    "Which tissue gives a thin barrier?");
  Q("org-gut-muscle", "1.2.1", "apply", "Smooth muscle in the wall of the small intestine stops contracting. Which function of the digestive system is most directly affected?",
    ["Absorption of glucose across the epithelium", "Movement of food along the intestine", "Production of bile by the liver", "Filtration of blood in the kidney"], 1,
    "Contraction of smooth muscle in the gut wall moves food along. Absorption depends on the epithelium.",
    "What does the muscle in the gut wall do?");
  Q("org-blood-tissue", "1.2.1", "core", "Why is blood described as a tissue?",
    ["It is pumped by an organ called the heart round the body", "It is made of cells and plasma that together carry out transport", "It contains only red blood cells that carry out transport", "It is found inside blood vessels and flows around the whole body"], 1,
    "Blood is made of several kinds of cell in plasma that work together for transport and defence, so it is a tissue.",
    "What are the components of blood?");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-epithelial-repair-support",
  "unit": "f170",
  "area": 1,
  "section": "1.2.2",
  "catchup": "1.2.2",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "After a shallow injury to an epithelial lining, viable epithelial cells remain beside the gap and the basement membrane is intact. Explain how these features can help the lining to be restored.",
  "markPoints": [
    "Surviving epithelial cells can spread and divide to replace lost cells.",
    "The basement membrane supports attachment and organisation of the replacement epithelial sheet."
  ],
  "model": "The surviving cells can spread into the gap and divide to supply replacement cells. The intact basement membrane provides support for attachment, helping rebuild a continuous epithelial sheet.",
  "explain": "Replacement cells come from viable cells, not from division of the non-cellular basement membrane. These features support repair; they do not guarantee complete healing in every injury.",
  "markNotes": [
    {
      "accept": [
        "Remaining cells spread or migrate and divide to replace lost cells."
      ],
      "notEnough": [
        "The cells heal, without describing replacement."
      ]
    },
    {
      "accept": [
        "The basement membrane anchors or supports the new sheet."
      ],
      "notEnough": [
        "The basement membrane divides to make epithelial cells."
      ]
    }
  ],
  "misconception": "Replacement cells come from viable cells, not from division of the non-cellular basement membrane. These features support repair; they do not guarantee complete healing in every injury.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // 1.2.2 tissue structure and function
  Q("ep-ciliated-damage", "1.2.2", "apply", "Smoking damages the cilia in the trachea. Which consequence is most likely?",
    ["Mucus and trapped particles are cleared more slowly", "Oxygen diffuses more slowly across the alveoli", "The trachea collapses inwards during each breath", "Mucus stops being made in the trachea"], 0,
    "Cilia move mucus and trapped particles out of the airway. If they are damaged, clearance slows and infection becomes more likely.",
    "What do cilia normally move?");
  Q("ep-cuboidal", "1.2.2", "core", "Kidney tubules are lined by cuboidal cells with many mitochondria. Which function does this structure suggest?",
    ["Protection from abrasion", "Active absorption of substances", "Rapid diffusion of gases", "Contraction to move fluid"], 1,
    "Cuboidal epithelium is common where substances are absorbed or secreted. Many mitochondria supply ATP for active transport.",
    "What do mitochondria supply, and which job uses it?");
  Q("ep-cartilage", "1.2.2", "core", "What feature makes cartilage suited to the ends of bones at a joint?",
    ["It is hard and contains a mineral matrix like bone", "It is firm but flexible and reduces friction", "It contracts to move the joint", "It carries blood to the bone"], 1,
    "Cartilage has a firm but flexible matrix, which cushions the joint and gives smooth surfaces that reduce friction.",
    "Compare cartilage with bone.");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-culture-maintenance-needs",
  "unit": "f170",
  "area": 1,
  "section": "1.2.3",
  "catchup": "1.2.3",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "Human cells that can divide in culture now cover most of their growth surface, and the medium is depleted of nutrients. Outline two maintenance changes and explain how each could help continued growth.",
  "markPoints": [
    "Transfer some cells to another suitable vessel or provide additional suitable growth surface, reducing crowding.",
    "Supply suitable fresh medium to replenish nutrients; replacement also helps remove accumulated waste."
  ],
  "model": "Subculture some cells into a suitable fresh vessel to provide more growth space. Replace the medium appropriately to replenish nutrients and help remove waste. Conditions and handling must still suit the cells.",
  "explain": "Connect each change to a stated need. Accept an equivalent way of providing suitable growth space and nutrient supply; a detailed laboratory protocol or fixed schedule is not required.",
  "markNotes": [
    {
      "accept": [
        "Passage or transfer some cells to provide more space."
      ],
      "notEnough": [
        "Move the vessel, without providing more growth space."
      ]
    },
    {
      "accept": [
        "Refresh suitable medium to replace used nutrients."
      ],
      "notEnough": [
        "Add any liquid, without suitable nutrients."
      ]
    }
  ],
  "misconception": "Connect each change to a stated need. Accept an equivalent way of providing suitable growth space and nutrient supply; a detailed laboratory protocol or fixed schedule is not required.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // 1.2.3 cultures and organoids
  Q("cul-aseptic", "1.2.3", "core", "Why is aseptic technique used when growing human cells in culture?",
    ["To make the cells divide faster in the culture", "To stop microorganisms contaminating the culture", "To turn the cells into a small organoid in the dish", "To supply the cells with nutrients and oxygen"], 1,
    "Microorganisms in a culture can outgrow or harm the human cells. Aseptic technique keeps them out.",
    "What could get into the culture from outside?");
  Q("cul-medium", "1.2.3", "core", "Which condition must be controlled for human cells to grow in culture?",
    ["Humidity, which should be as low as possible", "Temperature and pH of the medium", "Glucose concentration, which should be as high as possible", "The size of the dish, because cells stop dividing in small dishes"], 1,
    "Human cells need a medium with nutrients at a suitable temperature and pH, kept free of microorganisms.",
    "What conditions do enzymes in cells depend on?");
  Q("cul-invitro", "1.2.3", "core", "What does in vitro mean?",
    ["Inside a living organism, for example a mouse model","Outside the body, for example in a laboratory dish","In a computer simulation of the cells’ behaviour","In a clinical trial with volunteer patients in a hospital"], 1,
    "In vitro describes work done outside a living organism, such as cells in culture. In vivo means inside a living organism.",
    "Is the work inside or outside a body?");
  Q("cul-animal", "1.2.3", "apply", "A company tests a new medicine on human liver organoids before testing it in animals. Which benefit does this give?",
    ["It proves that the medicine is safe for every patient", "It uses human cells and may reduce animal tests", "It means that no trial in people is needed", "It shows the effect on every organ at once"], 1,
    "Human-based models can reduce animal use and give results from human tissue. They do not replace testing in whole organisms and people.",
    "What can a human model show, and what can it not?");
  Q("cul-blood", "1.2.3", "apply", "A large organoid has dead cells in its centre. Which limitation of organoids explains this?",
    ["The medium cannot enter cells once they have specialised", "Organoids often have no blood supply", "The cells in the centre are the oldest, so they die first", "The cells in the centre are crushed by the cells around them"], 1,
    "Without blood vessels, oxygen and nutrients reach the centre only by diffusion, so central cells in a large organoid can die.",
    "How do oxygen and nutrients reach cells in a body?");
  Q("cul-stem", "1.2.3", "apply", "Why are stem cells used to grow organoids?",
    ["They keep dividing without any growth factors", "They can divide and differentiate into the cell types of the tissue", "They are taken from that organ, so they are already specialised", "They cannot be rejected, because they have no antigens"], 1,
    "Stem cells can divide and differentiate, so they can produce and organise the different cell types of the modelled tissue.",
    "What two things can stem cells do?");
  Q("cul-immune", "1.2.3", "apply", "A vaccine response is studied in a lung organoid with no immune cells. Which conclusion is justified?",
    ["It shows how the whole body responds to the vaccine", "It cannot show how immune cells would respond", "It shows that the lungs play no part in immunity", "It shows that the vaccine is safe for all patients"], 1,
    "A model can only show what it contains. Without immune cells, the organoid cannot show the immune response.",
    "What does the organoid lack?");

  // ---------------------------------------------------------------- Area 2
  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-physiologist-setting-purpose",
  "unit": "f170",
  "area": 2,
  "section": "2.1.1",
  "catchup": "2.1.1",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "A general wellbeing clinic and a sports team both record heart-rate responses during a standard activity. Outline a useful purpose for each setting, and explain why the measurement alone does not determine one plan suitable for everyone.",
  "markPoints": [
    "The clinic can use the response with other information to help plan suitable activity for wellbeing.",
    "The sports team can monitor training responses and discuss adjustments to training with the athlete and coach.",
    "Individual circumstances, goals and other relevant findings are needed; the same measurement can serve overlapping purposes."
  ],
  "model": "The clinic could use the response to help plan suitable activity for the person. The sports team could use it to review training and discuss adjustments. Health, goals and other findings differ between people, so one response cannot determine a universal plan.",
  "explain": "Accept other realistic purposes linked to the two settings. A clinic can support performance and a sports service can support health: the distinction is contextual, not an absolute division of roles.",
  "markNotes": [
    {
      "accept": [
        "Suitable activity or health support matched to the person."
      ],
      "notEnough": [
        "They measure pulse, without saying how it is used."
      ]
    },
    {
      "accept": [
        "Review of training or performance with athlete and coach."
      ],
      "notEnough": [
        "Sport makes heart rate better, without a role for the measurements."
      ]
    },
    {
      "accept": [
        "Different needs, conditions or goals require individual interpretation."
      ],
      "notEnough": [
        "A single result proves everyone needs the same programme."
      ]
    }
  ],
  "misconception": "Accept other realistic purposes linked to the two settings. A clinic can support performance and a sports service can support health: the distinction is contextual, not an absolute division of roles.",
  "hintCue": "Consider how each setting could use the result, then what else would be needed to choose a suitable plan."
});

  // 2.1.1 anatomy and physiology
  Q("ap-ecg", "2.1.1", "core", "An ECG records the electrical activity of the heart over time. What kind of information does it give?",
    ["About how the heart is working", "About the shape and size of each heart valve", "About where the heart lies inside the chest", "About how narrow each coronary artery is"], 0,
    "An ECG measures electrical activity as the heart works, which is function. Shape and position are anatomy.", "Does the ECG measure a structure or an activity?");
  Q("ap-xray", "2.1.1", "core", "The X-ray shows a broken femur. Which statement is correct?",
    ["It gives anatomical information about the bone's structure", "It measures how fast the bone is repairing", "It shows how much the muscles are contracting", "It shows whether the nerves in the leg are working"], 0,
    "An X-ray image shows structure. Measuring a rate of repair or contraction would investigate function.", "Is an image of a bone about structure or function?");
  // A real radiograph (Radiopaedia, CC BY-NC-SA 3.0; the owner treats narajos.com as non-commercial, 20 December 2026).
  db.questions.find(q => q.id === "rx-ap-xray").figure = {
    src: "/assets/micrographs/radiopaedia-femoral-shaft-fracture-xray.webp", width: 524, height: 630,
    alt: "A black and white X-ray of the upper left thigh and hip. The thigh bone runs from the hip joint at the top towards the knee at the bottom. Part way down, the bone is broken into several pieces, with the lower part shifted out of line and small fragments lying beside the break. A letter L marks the left side.",
    credit: "Case courtesy of Kevan English", licenceName: "CC BY-NC-SA 3.0", adaptation: "Converted to WebP",
    source: "https://radiopaedia.org/cases/mid-shaft-femoral-shaft-fracture-1", licence: "https://radiopaedia.org/licence",
    site: "https://radiopaedia.org/", siteName: "Radiopaedia.org"
  };
  Q("ap-posture", "2.1.1", "apply", "A person's blood pressure is measured lying down and then standing. The readings differ. What should be recorded with each reading?",
    ["The posture of the person at the time", "Only the higher of the two readings", "Only the mean of the two readings", "Only the first reading, as the second is an error"], 0,
    "Posture can change blood pressure, so it is part of the conditions that must be recorded for a reading to be interpreted.", "What differed between the two readings?");
  Q("ap-time", "2.1.1", "apply", "A study compares morning and evening body temperature in the same people. Why should every person be measured at the same two times?",
    ["Body temperature varies with time of day", "Thermometers read higher in the evening whatever the person's temperature", "The room is always warmer in the morning", "Temperature cannot change during a day"], 0,
    "Many physiological variables change through the day. Using the same times makes readings comparable.", "Is body temperature constant through the day?");
  Q("ap-hydration", "2.1.1", "apply", "An athlete's heart rate during a run is higher than usual on a hot day when they drank little. Which explanation is most likely?",
    ["Heat and lack of water can raise heart rate", "The athlete’s heart has shrunk during the run", "Hot weather lowers the amount of oxygen muscles need", "Drinking little raises the volume of blood"], 0,
    "Hydration and temperature affect physiology. Lower blood volume and heat can increase heart rate at the same workload.", "What was different on this day?");
  Q("ap-role", "2.1.1", "core", "A clinical physiologist carries out breathing tests for a patient with asthma. What is the purpose of these tests?",
    ["To measure how well the lungs work", "To describe the shape of the ribs", "To decide which operation is needed", "To count the alveoli in each lung"], 0,
    "Clinical physiologists measure how body systems work, such as lung function, to help diagnosis and monitoring.", "Does the test look at structure or function?");
  Q("ap-ageing", "2.1.1", "apply", "Maximum heart rate tends to fall with age. Why should a physiologist consider age when interpreting a result?",
    ["What is typical changes with age", "A low maximum heart rate always shows heart disease", "Age changes the structure of the body but not how it works", "Heart rate should be the same at every healthy age"], 0,
    "Physiological measurements change with ageing, so results are compared with values expected for that age.", "Does the expected value depend on age?");
  Q("ap-both", "2.1.1", "apply", "A scan shows a narrowed artery and a test shows reduced blood flow through it. Why are both useful?",
    ["One shows structure, and the other shows its effect", "The scan shows function, and the test shows structure", "They both show structure, so one checks the other", "The test shows where the artery is, and the scan its flow"], 0,
    "Anatomy and physiology together show what is changed and what effect it has.", "What does each test add?");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-cardiac-delay-timing",
  "unit": "f170",
  "area": 2,
  "section": "2.1.2",
  "catchup": "2.1.2",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "Electrical activity starts normally in the SA node and reaches the AV node. The signal still passes through the AV node, but with a longer delay. Other conduction intervals are unchanged. Explain the expected change in the timing of ventricular contraction, and why this does not show that a heart valve has failed.",
  "markPoints": [
    "Ventricular contraction follows atrial activation after a longer interval because the AV-node delay has increased.",
    "The observation concerns electrical conduction; valves control blood flow in response to pressure differences, so changed timing alone does not establish valve failure."
  ],
  "model": "With the other intervals unchanged, the ventricles contract later relative to atrial activation. The AV node carries an electrical signal. A heart valve opens or closes with pressure differences, so evidence about the node delay does not by itself show a faulty valve.",
  "explain": "Use the stated timing assumption. Do not confuse the AV node with an atrioventricular valve or infer that the ventricles stop when the signal is delayed but still passes.",
  "markNotes": [
    {
      "accept": [
        "A longer atrial-to-ventricular interval under the stated conditions."
      ],
      "notEnough": [
        "The heart changes, without specifying the relative timing."
      ]
    },
    {
      "accept": [
        "Electrical conduction and pressure-driven valve function are different, so more evidence is needed for valve failure."
      ],
      "notEnough": [
        "The valve delays the electrical signal."
      ]
    }
  ],
  "misconception": "Use the stated timing assumption. Do not confuse the AV node with an atrioventricular valve or infer that the ventricles stop when the signal is delayed but still passes.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // 2.1.2 heart and circulation
  Q("hs-double", "2.1.2", "core", "Why is human circulation called a double circulation?",
    ["Blood passes through the heart twice in each complete circuit", "Blood travels in two separate sets of vessels that never join", "The two sides of the heart beat one after the other", "Blood is filtered twice, once in the lungs and once in the kidneys"], 0,
    "Blood goes heart → lungs → heart → body → heart, passing through the heart twice per circuit.", "How many times does blood pass through the heart in one circuit?");
  Q("hs-wall", "2.1.2", "core", "Why is the wall of the left ventricle thicker than the wall of the right ventricle?",
    ["It pumps blood at higher pressure around the whole body", "It pumps blood only to the lungs", "It receives blood from the body", "It pumps out a larger volume of blood with each beat"], 0,
    "The left ventricle generates higher pressure to push blood through the systemic circulation. The right pumps to the nearby lungs.", "Where does each ventricle send blood?");
  Q("hs-valves", "2.1.2", "core", "What is the role of the valves between the atria and ventricles?",
    ["To stop blood flowing back into the atria", "To pump blood into the arteries", "To mix blood from the two sides", "To start each heartbeat"], 0,
    "Atrioventricular valves close when the ventricles contract, which stops blood flowing back into the atria.", "Which direction must blood not flow?");
  Q("hs-hole", "2.1.2", "apply", "A baby has a hole in the septum between the ventricles. What happens to blood in the left ventricle?",
    ["Some of it goes into the right side and back to the lungs", "It carries more oxygen, as blood goes through the lungs twice", "All of it goes to the lungs, and none reaches the body", "It is pumped at a higher pressure to the body"], 0,
    "Blood can pass through the hole, so oxygenated and deoxygenated blood mix and less oxygen reaches the body.", "What does the septum normally keep apart?");
  Q("hs-pulmonary", "2.1.2", "core", "Which vessel carries deoxygenated blood from the heart to the lungs?",
    ["Pulmonary artery", "Pulmonary vein", "Coronary artery", "Superior vena cava"], 0,
    "The pulmonary artery leaves the right ventricle and carries deoxygenated blood to the lungs.", "Arteries carry blood away from the heart.");
  Q("hs-capillary", "2.1.2", "apply", "Why are capillary walls one cell thick?",
    ["To give a short distance for exchange with tissues", "To withstand the high blood pressure in the arteries", "To contract and help to pump blood along the vessel", "To prevent any substance leaving the blood"], 0,
    "A thin wall gives a short diffusion path between blood and tissue fluid.", "What happens at capillaries?");
  Q("hs-artery", "2.1.2", "apply", "Arteries have thick walls with elastic tissue. How does this suit their function?",
    ["They withstand and smooth out high-pressure surges of blood", "They allow exchange with tissue cells", "They contain valves to stop backflow", "They carry blood at low pressure to the heart"], 0,
    "Blood leaves the ventricles at high pressure. Thick, elastic walls withstand it and recoil to smooth the flow.", "What is the pressure like in arteries?");

  // 2.1.3 investigations
  Q("inv-spiro", "2.1.3", "core", "Which investigation is most suitable for measuring the volume of air a person breathes out?",
    ["Spirometry", "A DEXA scan", "An X-ray of the chest", "A peak flow test"], 0,
    "Spirometry measures volumes and flows of air during breathing. DEXA measures bone mineral density.", "Which test measures air volume?");
  Q("inv-dexa-why", "2.1.3", "core", "Why is a DEXA scan used when osteoporosis is suspected?",
    ["It estimates bone mineral density", "It measures the strength of muscles", "It records the heart's electrical activity", "It shows how much cartilage is left in a joint"], 0,
    "Osteoporosis lowers bone mineral density, which a DEXA scan estimates.", "What property of bone changes in osteoporosis?");
  Q("inv-xray-osteo", "2.1.3", "apply", "Image 1 is an X-ray of the lower legs of a person with severe osteoporosis. Image 2 is an X-ray of a normal lower leg. Which difference in Image 1 fits low bone mineral density?",
    ["The bones look greyer and fainter, with thinner outer edges", "The bones look whiter and thicker, with solid outer edges", "The bones look exactly as white as the bones in Image 2", "The bones look the same, but the muscles look larger"], 0,
    "Less mineral lets more X-rays pass through, so the bones look greyer. An X-ray gives only an impression; a DEXA scan estimates bone mineral density.", "Does bone with less mineral look whiter or greyer on an X-ray?");
  // Real radiographs (Radiopaedia, CC BY-NC-SA 3.0; the owner treats narajos.com as non-commercial, 20 December 2026).
  const OSTEO_FB = {
    "The bones look whiter and thicker, with solid outer edges": "That describes the normal bone in Image 2. Less mineral makes bone look greyer, not whiter.",
    "The bones look exactly as white as the bones in Image 2": "The two images differ. Image 1 shows bone with less mineral, which absorbs fewer X-rays.",
    "The bones look the same, but the muscles look larger": "Osteoporosis changes bone, not muscle size, and the bones in Image 1 do look different."
  };
  { const oq = db.questions.find(q => q.id === "rx-inv-xray-osteo"); oq.optionFeedback = oq.options.map((o, i) => i === oq.correct ? null : OSTEO_FB[o]); }
  const RP = (src, width, height, alt, credit, source, adaptation) => ({src: "/assets/micrographs/" + src + ".webp", width, height, alt, credit, licenceName: "CC BY-NC-SA 3.0", adaptation: adaptation || "Converted to WebP", source, licence: "https://radiopaedia.org/licence", site: "https://radiopaedia.org/", siteName: "Radiopaedia.org"});
  db.questions.find(q => q.id === "rx-inv-xray-osteo").figure = [
    RP("radiopaedia-severe-osteoporosis-lower-legs-xray", 570, 630, "Image 1. A black and white X-ray of both lower legs and ankles seen from the front. The bones look grey and faint, with thin outer edges and a coarse, patchy pattern inside.", "Image 1: Case courtesy of Mohammad T. Niknejad", "https://radiopaedia.org/cases/severe-osteoporosis-end-stage-renal-disease"),
    RP("radiopaedia-normal-tibia-fibula-xray", 219, 521, "Image 2. A black and white X-ray of the lower part of one leg seen from the front, from the middle of the shin at the top to the ankle at the bottom, with a letter L at the lower right. The two bones look bright white with clear, solid outer edges.", "Image 2: Case courtesy of Ian Bickle", "https://radiopaedia.org/cases/normal-ap-tibia-fibula-radiograph", "Cropped to the lower leg; converted to WebP")
  ];
  Q("inv-ecg-choose", "2.1.3", "apply", "A patient reports an irregular heartbeat. Which investigation best matches the property to be measured?",
    ["An ECG recording the heart's electrical activity", "A spirometry test", "A DEXA scan", "A blood pressure reading taken at the arm"], 0,
    "An irregular rhythm is an electrical property of the heart, so an ECG records it.", "Which property is affected?");
  Q("inv-limits", "2.1.3", "apply", "A single DEXA result shows low bone density. Which conclusion goes beyond the evidence?",
    ["The low density is the cause of the patient's back pain", "Bone mineral density is lower than typical", "Further assessment may be useful", "The scan estimated bone mineral density"], 0,
    "The scan measures density. Linking it to a particular symptom needs further evidence, because pain has several causes.", "What did the scan actually measure?");

  // 2.1.4 transplants and artificial organs
  Q("tr-living", "2.1.4", "core", "Why can a kidney be transplanted from a living donor?",
    ["A person can live with one working kidney","Kidneys regrow in the donor after removal","The donor's immune system is switched off","Kidneys carry no antigens on their cells"], 0,
    "One healthy kidney can carry out enough filtration, so a living person can donate the other.", "How many kidneys does a person need?");
  Q("tr-dialysis", "2.1.4", "core", "What does dialysis do for a person whose kidneys have failed?",
    ["It removes wastes such as urea from the blood", "It replaces the kidney permanently", "It stops the immune system working", "It helps the kidneys to filter faster until they recover"], 0,
    "Dialysis removes wastes and excess water from the blood, carrying out part of the kidney's work.", "Which kidney job is taken over?");
  Q("tr-dialysis-limit", "2.1.4", "apply", "Why is a transplant often preferred to long-term dialysis?",
    ["Dialysis takes many hours and does only some kidney jobs", "Dialysis has no risks, but it is not offered for long", "A transplant means no medicines are needed afterwards", "Dialysis cures the kidneys, so it is soon stopped"], 0,
    "Dialysis is time-consuming and replaces only some functions. A transplant can restore more function but needs immunosuppression.", "What are the burdens of dialysis?");
  Q("tr-shortage", "2.1.4", "apply", "Why are artificial hearts being developed even though heart transplants work?",
    ["There are not enough donor hearts for everyone who needs one", "Donor hearts never cause rejection", "Artificial hearts have no risk of clotting", "Artificial hearts last longer than donor hearts"], 0,
    "Donor organs are scarce. Artificial devices can support patients while they wait, or when no organ is available.", "What limits the number of transplants?");
  Q("tr-own-cells", "2.1.4", "apply", "Why might tissue grown from a patient's own stem cells reduce rejection?",
    ["They have the patient’s own antigens", "They grow too fast for the immune system to respond", "They have no antigens of any kind", "They switch off the patient’s immune system"], 0,
    "Cells derived from the patient carry their own antigens, so the immune system is less likely to recognise them as foreign.", "Whose antigens are on the cells?");
  Q("tr-liver", "2.1.4", "core", "Part of a liver can be donated by a living person. Why is this possible?",
    ["The liver can regenerate lost tissue", "The liver is made of one cell type, so any piece works the same", "The liver's functions are shared with the spleen, which takes over", "The liver cannot be rejected"], 0,
    "Liver tissue can regrow, so both the remaining and the transplanted part can increase in size.", "What can liver tissue do after damage?");
  Q("tr-cross", "2.1.4", "apply", "Before a transplant, the recipient's blood is mixed with donor cells to check for a reaction. What is this test checking?",
    ["Whether the patient has antibodies against the donor", "Whether the donor organ is the right size", "Whether the donor has antibodies against the patient", "Whether the donor organ is still alive"], 0,
    "A cross-match checks for existing antibodies that would attack donor cells and cause rapid rejection.", "What would react with donor cells?");
  Q("tr-valve-mech", "2.1.4", "apply", "A patient receives a mechanical heart valve. Why might they take anticoagulant medicine (a drug that reduces blood clotting) for life?",
    ["Blood can clot on the artificial surface", "The valve contains donor antigens that trigger an immune attack", "The valve narrows an artery, so blood moves too fast", "Anticoagulants make the valve last longer by reducing wear"], 0,
    "Artificial surfaces can trigger clotting. Anticoagulants reduce the risk of clots forming on the valve.", "What risk do artificial surfaces bring?");

  // 2.2.1 organ systems
  Q("os-nervous", "2.2.1", "core", "Which system coordinates rapid responses using electrical impulses?",
    ["Nervous system", "Endocrine system", "Digestive system", "Excretory system"], 0,
    "The nervous system carries electrical impulses for rapid responses. The endocrine system uses hormones.", "Which system uses impulses?");
  Q("os-endocrine", "2.2.1", "core", "Which system uses hormones carried in the blood?",
    ["Endocrine system", "Musculoskeletal system", "Respiratory system", "Nervous system"], 0,
    "Endocrine glands release hormones into the blood, which carries them to target organs.", "Which system has glands that release into blood?");
  Q("os-urea", "2.2.1", "apply", "Urea is made in the liver and excreted by the kidneys. Which system carries it between them?",
    ["Circulatory system", "Digestive system", "Respiratory system", "Musculoskeletal system"], 0,
    "Urea is carried in the blood plasma from the liver to the kidneys.", "How do substances travel between organs?");
  Q("os-exercise", "2.2.1", "apply", "During exercise, breathing rate and heart rate both increase. Why must both systems respond?",
    ["More oxygen must be taken in and carried to muscles", "The lungs pump more blood straight to the muscles", "The heart takes more oxygen from the air", "The muscles need less oxygen but more blood"], 0,
    "The respiratory system loads oxygen into blood; the circulatory system delivers it. Both must increase for supply to rise.", "What does each system contribute?");
  Q("os-co2", "2.2.1", "apply", "Carbon dioxide made in muscle cells is removed from the body. Which systems are involved?",
    ["Circulatory system, then respiratory system", "Nervous system, then endocrine system", "Digestive system, then excretory system", "Respiratory system, then digestive system"], 0,
    "Blood carries carbon dioxide to the lungs, where it diffuses into the alveoli and is breathed out.", "How does carbon dioxide reach the lungs?");
  Q("os-bone", "2.2.1", "core", "Which pair of organs forms part of the musculoskeletal system?",
    ["Bones and skeletal muscles", "Heart and arteries", "Kidneys and bladder", "Stomach and liver"], 0,
    "The musculoskeletal system includes bones, joints and skeletal muscles that support and move the body.", "Which system moves the body?");
  Q("os-kidney-water", "2.2.1", "core", "Which system regulates the water content of the blood?",
    ["The renal system", "The digestive system", "The respiratory system", "The musculoskeletal system"], 0,
    "The kidneys regulate water and ions by changing how much is reabsorbed.", "Which organs make urine?");
  Q("os-failure", "2.2.1", "apply", "A person with heart failure develops swollen ankles and breathlessness. Why can one failing organ affect several systems?",
    ["Other systems depend on the blood it pumps", "The lungs pump the blood, so they stop working too", "Each system works alone, so there must be two diseases", "The heart makes urine, so fluid builds up"], 0,
    "Reduced pumping means fluid builds up in tissues and lungs. Other systems depend on circulation working properly.", "Which system links the others?");

  // 2.2.2 exercise and cooperation
  Q("ex-stroke", "2.2.2", "core", "Cardiac output is stroke volume multiplied by heart rate. What happens to cardiac output if both increase during exercise?",
    ["It increases", "It decreases", "It stays the same", "It increases only if stroke volume rises more than heart rate"], 0,
    "Both factors multiply together, so raising both increases the volume of blood pumped per minute.", "Multiply the two factors.");
  Q("ex-calc", "2.2.2", "apply", "Stroke volume is 70 cm³ and heart rate is 80 beats per minute. What is cardiac output?",
    ["5600 cm³ per minute", "150 cm³ per minute", "1.1 cm³ per minute", "560 cm³ per minute"], 0,
    "Cardiac output = stroke volume × heart rate = 70 × 80 = 5600 cm³ per minute.", "Multiply stroke volume by heart rate.");
  Q("ex-redistribute", "2.2.2", "apply", "During exercise, more blood flows to the muscles and less to the gut. Why?",
    ["The muscles need more oxygen and glucose", "The gut needs more oxygen during exercise", "Blood cannot reach the gut during exercise", "The gut stops using oxygen during exercise"], 0,
    "Blood is redirected to the tissues with the greatest demand, the working muscles.", "Which tissues have the highest demand?");
  Q("ex-recovery", "2.2.2", "apply", "Breathing stays fast for several minutes after exercise stops. Which explanation fits?",
    ["Extra oxygen is still needed, for example to remove lactate", "The lungs must keep pumping blood round the body", "The muscles have stopped making carbon dioxide", "The body needs less oxygen than it did at rest"], 0,
    "After intense exercise, extra oxygen is used to break down lactate and restore stores, so breathing remains raised.", "What built up during exercise?");

  // 2.2.3 ventilation and peak flow
  Q("pf-meaning", "2.2.3", "core", "What does a peak expiratory flow reading measure?",
    ["The fastest rate air can be breathed out", "The total volume of the lungs", "The oxygen content of blood", "The number of breaths per minute"], 0,
    "Peak flow is the maximum speed of air leaving the lungs in a forceful breath out.", "Is it a rate or a volume?");
  Q("pf-asthma", "2.2.3", "apply", "During an asthma attack, a person's peak flow falls. Which explanation fits?",
    ["Narrowed airways reduce the rate air can leave", "The alveoli become larger", "The breathing muscles relax, so air is pushed out weakly", "The blood carries less carbon dioxide"], 0,
    "Airway narrowing increases resistance, so air cannot be breathed out as fast.", "What happens to the airways in asthma?");
  Q("pf-best", "2.2.3", "apply", "Why is the best of three peak flow readings usually recorded?",
    ["The highest shows the person’s best effort", "Only the third try can ever be accurate", "The mean would show the volume of air, not its speed", "The first try is always too high"], 0,
    "Peak flow depends on effort. Taking the best of several attempts reduces the effect of one weak blow.", "What can make one attempt low?");
  Q("pf-ventilation", "2.2.3", "apply", "Tidal volume is 0.5 dm³ and breathing rate is 12 breaths per minute. What is pulmonary ventilation?",
    ["6 dm³ per minute", "24 dm³ per minute", "0.04 dm³ per minute", "12.5 dm³ per minute"], 0,
    "Ventilation = tidal volume × breathing rate = 0.5 × 12 = 6 dm³ per minute.", "Multiply volume by rate.");

  // ---------------------------------------------------------------- Area 3
  // 3.1.1 insulin and negative feedback
  Q("in-source", "3.1.1", "core", "Which cells release insulin when blood glucose rises?",
    ["Beta cells in the pancreas", "Alpha cells in the pancreas", "Liver cells", "Cells that line the small intestine"], 0,
    "Beta cells in the islets of the pancreas detect raised glucose and release insulin.", "Which pancreatic cells make insulin?");
  Q("in-glucagon", "3.1.1", "core", "Blood glucose falls between meals. Which hormone is released to raise it?",
    ["Glucagon", "Insulin", "Adrenaline only after exercise", "Oestrogen"], 0,
    "Glucagon from alpha cells stimulates the liver to release glucose, which raises blood glucose.", "Which hormone opposes insulin?");
  Q("in-glycogen", "3.1.1", "apply", "After a meal, insulin acts on liver cells. What do they do with glucose?",
    ["Take it up and store it as glycogen", "Release it into the blood", "Convert it into insulin", "Excrete it in urine"], 0,
    "Insulin stimulates liver and muscle cells to take up glucose and convert it to glycogen, lowering blood glucose.", "Does insulin raise or lower glucose?");
  Q("in-feedback-stop", "3.1.1", "apply", "As blood glucose returns to normal after a meal, what happens to insulin release?",
    ["It decreases, because the stimulus is removed", "It increases further", "It continues at the same rate", "It is replaced by glucagon at a high rate immediately"], 0,
    "In negative feedback, as the variable returns towards normal, the stimulus for the response falls, so less insulin is released.", "What triggered the insulin release?");
  Q("in-receptor", "3.1.1", "apply", "Why does insulin affect liver and muscle cells but not every cell type equally?",
    ["Target cells have insulin receptors", "Insulin is only carried to those organs", "Other cells destroy insulin", "Insulin is made inside those cells"], 0,
    "A hormone acts on cells with the right receptors. Insulin travels in blood to all tissues but acts on its target cells.", "What lets a cell respond to a hormone?");

  // 3.1.2 diabetes and glucose tolerance
  Q("db-type1", "3.1.2", "core", "What is the cause of type 1 diabetes?",
    ["Beta cells are destroyed and little insulin is made", "Cells stop responding properly to insulin", "Too much glucagon is made", "The kidneys absorb too much glucose"], 0,
    "In type 1 diabetes the immune system destroys beta cells, so insulin production is very low.", "Is insulin missing, or is the response reduced?");
  Q("db-type2", "3.1.2", "core", "What is a main feature of type 2 diabetes?",
    ["Target cells respond less to insulin", "No insulin is ever made by the pancreas", "It always starts in early childhood", "It is caused by a virus in the pancreas"], 0,
    "Type 2 diabetes involves reduced response of target cells to insulin, often with reduced insulin release later.", "What happens to the response to insulin?");
  Q("db-treat1", "3.1.2", "apply", "Why is type 1 diabetes treated with insulin injections rather than diet alone?",
    ["The body cannot make enough insulin", "Diet has no effect on blood glucose", "Insulin tablets are not available", "Injections cure the condition"], 0,
    "Without functioning beta cells, insulin must be replaced. Diet helps but cannot replace the missing hormone.", "What is missing in type 1?");
  Q("db-treat2", "3.1.2", "apply", "Why is type 2 diabetes often first managed with diet and exercise?",
    ["They can help cells respond to insulin again", "They make the pancreas grow new beta cells", "They make the muscles produce insulin", "They stop glucose being absorbed at all"], 0,
    "Weight loss and activity can improve insulin sensitivity and lower blood glucose.", "What is impaired in type 2?");
  Q("db-urine", "3.1.2", "apply", "Why may glucose appear in the urine of a person with untreated diabetes?",
    ["There is too much for the kidneys to take back", "Insulin is broken down into glucose in the urine", "Healthy kidneys never take glucose back", "The kidneys start making glucose and adding it"], 0,
    "Normally all filtered glucose is reabsorbed. Very high blood glucose exceeds this capacity, so some stays in urine.", "What do kidney tubules normally do with glucose?");
  Q("db-hypo", "3.1.2", "apply", "A person with type 1 diabetes injects insulin but then exercises without eating. What risk increases?",
    ["Hypoglycaemia, as glucose falls too low", "Hyperglycaemia, as glucose rises too high", "Their beta cells recover", "Their insulin stops working"], 0,
    "Insulin and exercise both lower blood glucose, so it can fall too low.", "Which way do insulin and exercise push glucose?");

  // 3.2.1 reflexes and myelin
  Q("rf-order", "3.2.1", "core", "Which sequence describes a reflex arc?",
    ["Receptor → sensory neurone → relay neurone → motor neurone → effector", "Effector → motor neurone → receptor → brain", "Receptor → motor neurone → sensory neurone → effector", "Brain → receptor → effector → relay neurone"], 0,
    "Information passes from receptor to sensory, relay and motor neurones, then to the effector.", "Start at the receptor.");
  Q("rf-fast", "3.2.1", "apply", "Why is a reflex faster than a response that involves conscious thought?",
    ["Few synapses are involved and the conscious brain is bypassed", "Impulses travel faster in reflexes", "Impulses in a reflex do not enter the central nervous system", "Reflexes have no synapses"], 0,
    "A reflex arc passes through the spinal cord with few synapses, without waiting for conscious processing.", "What does a reflex not involve?");
  Q("rf-myelin", "3.2.1", "core", "What does the myelin sheath do?",
    ["Increases the speed of impulse conduction", "Releases neurotransmitter at the synapse", "Detects stimuli in the environment", "Stores glucose for use by the neurone"], 0,
    "Myelin insulates the axon, so impulses jump between gaps and travel faster.", "What does insulation change?");
  Q("rf-synapse", "3.2.1", "core", "How is a signal passed across a synapse?",
    ["A neurotransmitter diffuses across the gap and binds receptors", "The electrical impulse jumps directly across", "A hormone is carried in blood", "Sodium ions carry the signal across the gap"], 0,
    "Neurotransmitter is released, diffuses across the gap and binds receptors on the next neurone.", "What crosses the gap?");
  Q("rf-damage", "3.2.1", "apply", "A person's sensory neurone from the hand is damaged. What happens when they touch a hot surface?",
    ["The withdrawal reflex may not occur", "The hand moves away, but no pain is felt", "Only the motor neurone stops working", "Pain is felt more strongly"], 0,
    "Without the sensory neurone, the impulse cannot reach the spinal cord, so the reflex response is lost.", "Which part carries the signal in?");

  // 3.2.2 brain and spinal cord
  Q("br-cord", "3.2.2", "core", "What is a role of the spinal cord?",
    ["It carries impulses between brain and body", "It releases the hormones that control the pituitary", "It stores memories and controls conscious thought", "It makes the insulin that controls blood glucose"], 0,
    "The spinal cord relays information between the brain and the body and is the centre for many reflexes.", "What runs between the brain and the body?");
  Q("br-cord-injury", "3.2.2", "apply", "A spinal cord injury in the neck stops impulses passing that point. Which effect is most likely?",
    ["Loss of feeling and movement below the injury", "A faster heart rate, with no other effect", "Loss of sight and of recent memories", "Loss of movement above the injury only"], 0,
    "Signals cannot pass the damaged region, so control and sensation below it are affected.", "Which parts are below the injury?");
  Q("br-cerebrum-damage", "3.2.2", "apply", "A stroke damages part of the cerebrum. Which effect fits?",
    ["Difficulty with voluntary movement or speech", "Loss of automatic breathing control", "Loss of balance only", "Failure of the pituitary gland"], 0,
    "The cerebrum supports voluntary function, language and thought. Automatic breathing is controlled by the medulla.", "What functions does the cerebrum support?");
  Q("br-temperature", "3.2.2", "apply", "Which brain region detects a rise in blood temperature and starts cooling responses?",
    ["Hypothalamus", "Medulla oblongata", "Pituitary gland", "Cerebellum"], 0,
    "The hypothalamus regulates body temperature as part of homeostasis.", "Which region regulates homeostasis?");
  Q("br-alcohol", "3.2.2", "apply", "Alcohol affects the cerebellum. Which effect would you expect?",
    ["Poor coordination and balance", "Faster reflexes", "Slower breathing at rest", "Loss of recent memories"], 0,
    "The cerebellum coordinates movement and balance, so alcohol's effect on it causes unsteady movement.", "What does the cerebellum do?");
  Q("br-csf-cushion", "3.2.2", "core", "How does cerebrospinal fluid protect the brain?",
    ["It cushions it against impact", "It forms a hard shell around it", "It carries impulses to muscles", "It brings red blood cells that carry oxygen"], 0,
    "CSF surrounds the brain and spinal cord and absorbs shocks.", "What does a fluid layer do in a knock?");
  Q("br-meningitis", "3.2.2", "apply", "Meningitis is inflammation of the meninges. Why is it serious?",
    ["The meninges surround and protect the brain and spinal cord", "The meninges carry impulses between the brain and the spinal cord", "The meninges are the part of the brain that controls breathing", "The meninges make hormones that control the pituitary gland"], 0,
    "Inflammation of the coverings of the CNS can affect the brain and spinal cord beneath them.", "Where are the meninges?");
  Q("br-pituitary", "3.2.2", "core", "How does the hypothalamus influence the endocrine system?",
    ["It controls hormone release by the pituitary gland", "It produces insulin and releases it into the blood", "It releases adrenaline into the blood during stress", "It receives hormones from the pituitary and passes them on to target organs"], 0,
    "The hypothalamus sends signals to the pituitary, which releases hormones that act on other glands.", "Which gland lies below the hypothalamus?");

  // 3.3.1 reproductive tissues and gametes
  Q("ga-sperm-make", "3.3.1", "core", "In which part of the male reproductive system are sperm produced?",
    ["Seminiferous tubules of the testes", "The prostate gland", "The urethra", "The bladder"], 0,
    "Sperm are produced in the seminiferous tubules. They mature in the epididymis.", "Where in the testis are sperm made?");
  Q("ga-epididymis", "3.3.1", "core", "What happens to sperm in the epididymis?",
    ["They mature and are stored", "They are produced by meiosis", "They mix with fluid from the prostate", "They are broken down"], 0,
    "Sperm complete maturation and are stored in the epididymis before ejaculation.", "Is the epididymis for production or maturation?");
  Q("ga-acrosome", "3.3.1", "apply", "What is the role of the acrosome in a sperm cell?",
    ["It has enzymes that help the sperm enter the egg", "It holds the sperm’s chromosomes", "It beats to move the sperm forward", "It releases energy for the tail"], 0,
    "The acrosome contains enzymes that digest a path through the layers around the egg.", "What must the sperm get through?");
  Q("ga-mito", "3.3.1", "apply", "Why does the middle section (midpiece) of a sperm contain many mitochondria?",
    ["To release energy for the tail to move", "To store the sperm's DNA in the midpiece", "To make enzymes for fertilisation", "To attach the sperm to the egg"], 0,
    "Mitochondria release energy by respiration, which powers the beating tail.", "What does the tail need?");
  Q("ga-egg-size", "3.3.1", "apply", "Why is the egg cell much larger than a sperm cell?",
    ["It contains cytoplasm with nutrients for early development", "It must swim much further than the sperm to reach the uterus", "It has more chromosomes", "It needs a large surface to be detected by the sperm"], 0,
    "The egg provides the cytoplasm and stored nutrients for the early embryo.", "What does the early embryo need?");
  Q("ga-haploid", "3.3.1", "core", "How many chromosomes does a human gamete contain?",
    ["23", "46", "92", "12"], 0,
    "Gametes are haploid with 23 chromosomes, so fertilisation restores 46.", "Gametes are made by meiosis.");
  Q("ga-oviduct", "3.3.1", "core", "Where does fertilisation usually take place?",
    ["In the oviduct", "In the ovary", "In the uterus lining", "In the cervix"], 0,
    "Fertilisation usually happens in the oviduct as the egg moves towards the uterus.", "Where does the egg travel after release?");

  // 3.3.2 reproductive hormones
  Q("hm-fsh", "3.3.2", "core", "What is the main role of FSH in the menstrual cycle?",
    ["It stimulates a follicle to develop in the ovary", "It causes ovulation", "It maintains the uterine lining", "It makes the corpus luteum release progesterone"], 0,
    "FSH from the pituitary stimulates a follicle to mature and to produce oestrogen.", "What develops early in the cycle?");
  Q("hm-lh", "3.3.2", "core", "Which event is triggered by a surge in LH?",
    ["Ovulation", "Menstruation", "Follicle development starting", "Implantation"], 0,
    "A surge in LH causes the mature follicle to release the egg.", "What happens mid-cycle?");
  Q("hm-oestrogen", "3.3.2", "core", "What does oestrogen do to the uterine lining?",
    ["Stimulates it to thicken and repair", "Causes it to break down", "Releases the egg", "Stops it from forming"], 0,
    "Oestrogen stimulates growth and repair of the lining in the first half of the cycle.", "What happens to the lining after a period?");
  Q("hm-progesterone", "3.3.2", "core", "What is the role of progesterone after ovulation?",
    ["To maintain the uterine lining", "To trigger ovulation", "To stimulate follicle development", "To make the lining break down"], 0,
    "Progesterone, released by the corpus luteum, maintains the thickened lining.", "What must stay in place for implantation?");
  Q("hm-fall", "3.3.2", "apply", "If no pregnancy occurs, progesterone falls. What follows?",
    ["The uterine lining breaks down and menstruation occurs", "Ovulation occurs immediately and the lining thickens further", "The corpus luteum begins to make more progesterone", "Oestrogen rises and keeps the lining in place"], 0,
    "Without progesterone, the lining is not maintained, so it is shed.", "What did progesterone maintain?");
  Q("cell-endosym", "1.1.1", "apply", "Which evidence suggests that mitochondria were once prokaryotes?",
    ["It has its own loop of DNA and its own ribosomes", "It has a nucleus and straight chromosomes, like a small cell", "It has one membrane and can live on its own outside the cell", "It has a cell wall of peptidoglycan, like many bacteria"], 0,
    "This is the endosymbiotic idea. A mitochondrion has its own DNA and ribosomes, which are like those of bacteria, and it divides inside the cell.", "Which features of a mitochondrion look like a bacterium?");
  Q("gen-monohybrid", "1.1.5", "apply", "Two parents are both carriers of a recessive allele (Ff). What is the probability that their child has the recessive condition?",
    ["1 in 4", "1 in 2", "3 in 4", "None, because both parents are unaffected"], 0,
    "A Punnett square for Ff × Ff gives FF, Ff, Ff and ff. Only ff, one box in four, has the recessive condition.", "Draw a Punnett square for Ff × Ff and count the ff boxes.");
  Q("gen-dihybrid", "1.1.5", "apply", "A person has the genotype AaBb, and the two genes are on different chromosomes. How many types of gamete can they make?",
    ["Four: AB, Ab, aB and ab", "Two: AB and ab", "Three: AB, Ab and ab", "Sixteen: every possible pairing"], 0,
    "The alleles of each gene separate into gametes independently (random assortment), so each gamete gets A or a and B or b. That gives four combinations.", "Each gamete gets one allele of each gene. List the combinations.");
  Q("asep-record", "4.1.4", "apply", "Which entry belongs in a health and safety record for aseptic technique?",
    ["A risk, such as a spill, and how to control it", "The colour and shape of each colony", "The number of colonies on each plate", "A graph of the results"], 0,
    "A health and safety record lists risks and the steps that control them, such as disinfecting the bench or sealing used plates.", "A safety record is about hazards and how they are controlled, not results.");
  Q("hm-preg-period", "3.3.2", "apply", "Why does a woman who is pregnant not have a period?",
    ["Progesterone stays high, so the lining stays", "Progesterone falls, so the lining stays", "FSH rises, so the lining is not needed", "Oestrogen stops, so no lining builds up"], 0,
    "While progesterone, with oestrogen, stays high, the lining is kept in place, so it is not shed.", "What happens to the lining when progesterone falls?");
  Q("hm-preg-feedback", "3.3.2", "apply", "In pregnancy, high oestrogen and progesterone stop FSH and LH being released. What does this prevent?",
    ["A new egg developing and being released", "The embryo implanting in the uterine lining", "The placenta forming around the embryo", "The corpus luteum forming after ovulation"], 0,
    "FSH helps follicles to develop and LH triggers ovulation. If both are held down, no new egg is released.", "Which hormones start follicle development and ovulation?");
  Q("hm-birth", "3.3.2", "apply", "Which change in hormone levels near the end of pregnancy helps to start labour?",
    ["Oestrogen rises compared with progesterone", "Testosterone rises and contracts the uterus", "Progesterone rises and contracts the uterus", "FSH rises and contracts the uterus"], 0,
    "Before birth the balance shifts towards oestrogen, which helps the uterus muscle to contract. Oxytocin, from the pituitary gland, then stimulates strong contractions.", "Which hormone keeps the uterus muscle relaxed in pregnancy, and what happens to the balance near birth?");
  Q("hm-pill", "3.3.2", "apply", "Combined contraceptive pills contain oestrogen and progesterone. How do they prevent pregnancy?",
    ["They inhibit FSH and LH release, so ovulation does not occur", "They kill sperm directly in the vagina before they reach the egg", "They block the oviduct so sperm cannot reach the egg", "They increase LH to cause many ovulations"], 0,
    "High levels of these hormones inhibit FSH and LH, so follicles do not mature and no egg is released.", "Which hormones trigger ovulation?");
  Q("hm-graph", "3.3.2", "apply", "A hormone graph shows a sharp peak in LH on day 14. What is the most likely event on day 15?",
    ["An egg has been released", "Menstruation begins", "A new follicle starts to develop", "The corpus luteum disappears"], 0,
    "The LH surge triggers ovulation shortly after the peak.", "What does LH trigger?");
  Q("hm-ivf", "3.3.2", "apply", "In IVF, a woman is given FSH. Why?",
    ["To stimulate several follicles to mature so eggs can be collected", "To prevent ovulation entirely so the lining can be prepared instead", "To make the eggs easier for sperm to enter", "To shed the uterine lining"], 0,
    "FSH stimulates follicle development, so more eggs are available for collection.", "What does FSH stimulate?");

  // 3.3.3 reproduction and ageing
  Q("ag-fsh-up", "3.3.3", "apply", "After menopause, FSH levels in the blood are high. Which explanation fits?",
    ["Less oestrogen means less negative feedback on FSH release", "The ovaries make more FSH as the number of follicles falls", "The pituitary gland grows larger with age", "Oestrogen levels rise, which stimulates FSH release"], 0,
    "Oestrogen normally inhibits FSH. With fewer active follicles, oestrogen falls and FSH rises.", "What normally inhibits FSH?");
  Q("ag-bone", "3.3.3", "apply", "Why are women after menopause at greater risk of osteoporosis?",
    ["Less oestrogen means bone is lost faster", "Higher oestrogen weakens the bones", "No more calcium can be absorbed", "Periods no longer add calcium to bone"], 0,
    "Oestrogen helps maintain bone density, so lower levels are linked to increased bone loss.", "Which hormone falls?");
  Q("ag-eggs", "3.3.3", "core", "Why does female fertility decline with age?",
    ["The number and quality of eggs decrease", "Older women make too much oestrogen, which blocks ovulation", "The uterus can no longer hold an embryo in any woman over 35", "FSH is no longer made"], 0,
    "Follicle numbers fall and egg quality declines with age, reducing fertility.", "What happens to follicles with age?");
  Q("ag-male", "3.3.3", "core", "How does fertility usually change with age in males?",
    ["It declines gradually, but sperm production continues", "It stops completely at a fixed age for every man", "It increases steadily with age as more sperm are made", "It is not affected at all by the age of the man"], 0,
    "Sperm production continues but quality and quantity may decline gradually.", "Is the change sudden or gradual?");
  Q("ag-psa", "3.3.3", "apply", "An older man has difficulty starting urination. Why should a clinician investigate further rather than assume benign enlargement?",
    ["Other conditions can cause the same symptom", "A large prostate never causes this symptom", "The prostate has no effect on urination", "This symptom shows that he has cancer"], 0,
    "Several causes can produce the same symptom, so evidence is needed before concluding.", "Can one symptom have several causes?");
  Q("ag-hrt-risk", "3.3.3", "apply", "Hormone therapy relieves hot flushes but can carry risks. What should a decision weigh up?",
    ["The benefits and risks for that person", "Only the cost of the treatment", "Only the age when the menopause started", "Only how severe the symptoms are"], 0,
    "Suitability depends on each person's benefits, risks and circumstances.", "Whose circumstances matter?");
  Q("ag-down", "3.3.3", "apply", "Why is screening for chromosomal conditions offered in pregnancy?",
    ["The risk of some chromosomal conditions rises with maternal age", "Every pregnancy has a chromosomal condition", "Screening prevents the condition", "Screening gives a definite diagnosis"], 0,
    "Screening estimates risk. A diagnostic test is needed to confirm.", "Does screening diagnose?");
  Q("ag-cycle", "3.3.3", "core", "Which change usually occurs in the years before periods stop?",
    ["Periods become irregular", "Periods become lighter but stay regular", "FSH stops being made", "Eggs are released more often"], 0,
    "As follicle activity declines, hormone patterns change and cycles become irregular before they stop.", "What happens to hormone patterns?");

  // ---------------------------------------------------------------- Area 4
  // 4.1.1 bacterial structure and Gram staining
  Q("bc-structure", "4.1.1", "core", "Which structure is found in a bacterial cell but not in a human cell?",
    ["A cell wall containing peptidoglycan", "A cell membrane", "Ribosomes", "Cytoplasm"], 0,
    "Bacteria have a peptidoglycan wall. Human cells have no cell wall.", "Which feature do human cells lack?");
  Q("bc-plasmid", "4.1.1", "core", "What is a plasmid?",
    ["A small ring of DNA in some bacteria", "The protein coat of a virus", "A fungal spore", "A membrane around the nucleus"], 0,
    "Plasmids are small circular DNA molecules separate from the main bacterial chromosome.", "Where is extra DNA found in bacteria?");
  Q("bc-gram-pos", "4.1.1", "core", "Why do Gram-positive bacteria stain purple?",
    ["Their thick peptidoglycan wall retains the crystal violet stain", "They have an outer membrane that holds the crystal violet stain", "They are smaller than Gram-negative cells, so the dye is held in more tightly", "They contain more DNA, which binds the purple dye"], 0,
    "A thick peptidoglycan layer keeps the crystal violet stain after decolourising.", "Which layer is thick in Gram-positive bacteria?");
  Q("bc-gram-neg", "4.1.1", "core", "Why do Gram-negative bacteria appear pink or red after Gram staining?",
    ["Their thin wall loses the purple dye", "Their large size spreads out the purple dye", "They have no cell membrane to hold the dye", "They make a pink pigment of their own"], 0,
    "A thin peptidoglycan layer and outer membrane mean crystal violet is washed out, so the counterstain shows.", "What happens at the decolourising step?");
  Q("bc-antibiotic", "4.1.1", "apply", "Penicillin interferes with building peptidoglycan. Why does it harm bacteria but not human cells?",
    ["Human cells have no peptidoglycan", "Human cells have thicker cell walls", "Penicillin cannot get into the body", "Human cells have no ribosomes"], 0,
    "The target is absent from human cells, so they are not affected in this way.", "Do human cells have peptidoglycan?");
  Q("bc-shapes", "4.1.1", "core", "Which term describes a rod-shaped bacterium?",
    ["Bacillus", "Coccus", "Spirillum", "Vibrio"], 0,
    "Bacilli are rods, cocci are spheres and spirilla are spirals.", "Which shape word means rod?");
  Q("bc-flagellum", "4.1.1", "core", "What is the function of a bacterial flagellum?",
    ["Movement", "Protein synthesis", "Storing genes", "Making the cell wall"], 0,
    "A flagellum rotates to move the bacterium.", "What can a flagellum do?");
  Q("bc-gram-use", "4.1.1", "apply", "Why is Gram staining useful before choosing an antibiotic?",
    ["The two groups respond to different antibiotics", "It counts the bacteria, to choose the dose", "It kills the bacteria in the sample", "It names the exact species in every case"], 0,
    "Wall structure affects which antibiotics can act, so the Gram result helps guide early treatment.", "Why might wall structure matter for a drug?");

  // Original ordinary examination application; written responses use self-review.
  db.questions.push({
  "id": "f170-fungal-pore-consequences",
  "unit": "f170",
  "area": 4,
  "section": "4.1.2",
  "catchup": "4.1.2",
  "type": "written",
  "level": "apply",
  "samAligned": false,
  "stem": "Three hyphal compartments, A–B–C, lie in a row. B is damaged. The pore between B and C closes, but the pore between A and B stays open. Explain how this affects movement of material and isolation of the damage.",
  "markPoints": [
    "Closing the B–C pore restricts movement of molecules and ions through it and can help isolate C from the damaged compartment.",
    "A remains connected to B through the open pore, so the same isolation is not provided on that side."
  ],
  "model": "The closed B–C pore restricts exchange and can help protect C from material in damaged B. The open A–B pore still allows movement between A and B, so B has not been isolated from A.",
  "explain": "Follow each connection separately. Closing one pore does not isolate the damaged compartment from every neighbour or guarantee survival.",
  "markNotes": [
    {
      "accept": [
        "C has a closed connection to B; exchange through it is restricted."
      ],
      "notEnough": [
        "C is protected, without linking protection to the closed connection."
      ]
    },
    {
      "accept": [
        "A is still linked to B, so damage has not been isolated on that side."
      ],
      "notEnough": [
        "All compartments are isolated, despite the open A–B pore."
      ]
    }
  ],
  "misconception": "Follow each connection separately. Closing one pore does not isolate the damaged compartment from every neighbour or guarantee survival.",
  "hintCue": "Link each biological feature or process to its consequence in this case."
});

  // 4.1.2 fungi
  Q("fg-yeast", "4.1.2", "core", "Yeast is a fungus. How does its body form differ from most moulds?",
    ["Yeast is mostly single-celled, while moulds form hyphae", "Yeast forms large mycelia", "Yeast cells have no nucleus, while mould cells do", "Yeast has no cell wall"], 0,
    "Yeasts are mainly unicellular. Moulds grow as hyphae forming a mycelium.", "Does yeast form filaments?");
  Q("fg-spores", "4.1.2", "core", "How do many fungi spread to new places?",
    ["By releasing spores", "By flagella", "By living in the blood of insects", "By binary fission only"], 0,
    "Fungi release spores that can be carried by air or water.", "What do fungi release?");
  Q("fg-aspergillus", "4.1.2", "apply", "Why is aspergillosis more likely in people with weakened immune systems?",
    ["Inhaled spores are less effectively cleared", "Spores only grow in people with healthy immunity", "Antibiotics do not work in people with weak immunity", "Weak immunity makes the spores more numerous in the air"], 0,
    "Many people inhale spores without harm. A weakened immune system clears them less effectively.", "Who is exposed to spores?");
  Q("fg-candida", "4.1.2", "apply", "A course of broad-spectrum antibiotics can lead to oral thrush. Why?",
    ["Antibiotics reduce bacteria that normally compete with Candida", "Antibiotics contain sugars that Candida uses as its main food", "Antibiotics feed fungi directly, which makes the fungi multiply", "Candida is a bacterium, so the antibiotics should have killed it"], 0,
    "Antibiotics do not kill fungi but reduce competing bacteria, so Candida can overgrow.", "Do antibiotics act on fungi?");
  Q("fg-antifungal", "4.1.2", "apply", "Many antifungal drugs target ergosterol in fungal membranes. Why does this limit harm to human cells?",
    ["Human membranes use cholesterol rather than ergosterol", "Human cells have no membranes for the drugs to bind to", "Human cells have a cell wall that protects them from the drug", "Ergosterol is also in human membranes, but in smaller amounts"], 0,
    "A target that differs between fungal and human cells allows selective action.", "Do human cells use ergosterol?");
  Q("fg-athlete", "4.1.2", "apply", "Why is athlete's foot more common when feet stay warm and damp?",
    ["These conditions favour fungal growth on the skin", "Dry skin feeds the fungus", "Cold kills the skin cells", "Sweat contains the fungus that causes the disease"], 0,
    "Warmth and moisture help dermatophytes grow on the skin.", "What conditions do fungi grow well in?");
  Q("fg-eukaryote", "4.1.2", "apply", "Why is it harder to find drugs that kill fungi than drugs that kill bacteria, without harming human cells?",
    ["Fungi and humans are both eukaryotes with many similar cell structures", "Fungi have peptidoglycan walls that human cells also contain", "Fungi are smaller than viruses, so drugs cannot reach them", "Fungi lack ribosomes, so drugs that block ribosomes cannot work on them"], 0,
    "Fungal cells share more features with human cells, so there are fewer unique targets.", "How similar are fungal and human cells?");

  // 4.1.3 where bacteria are found
  Q("sm-skin", "4.1.3", "core", "Why are bacteria found on healthy skin?",
    ["Many can live there without causing disease", "Bacteria only live on skin that is injured", "All skin bacteria cause infection", "Skin is too dry for any bacteria to live"], 0,
    "The skin has a normal community of microbes, most of which are harmless.", "Is the skin sterile?");
  Q("sm-colon", "4.1.3", "core", "Which part of the gut has the densest community of bacteria?",
    ["Colon", "Stomach", "Oesophagus", "Mouth only"], 0,
    "The colon has the most bacteria. The acidic stomach has relatively few.", "Which region is acidic?");
  Q("sm-stomach", "4.1.3", "apply", "Why does the stomach contain relatively few bacteria?",
    ["Its acidic conditions kill or inhibit many bacteria", "It contains no nutrients that bacteria could use", "It is too cold for bacteria to grow in the stomach", "Bacteria cannot enter it because the oesophagus is sealed"], 0,
    "Stomach acid has a low pH that most bacteria cannot tolerate.", "What are conditions in the stomach like?");
  Q("sm-control", "4.1.3", "apply", "A student incubates an unopened sterile agar plate alongside swabbed plates. Why?",
    ["To check that the plates and method were not contaminated", "To grow more bacteria for the student to count later", "To speed up the growth of bacteria on the swabbed plates", "To identify the species of bacteria on the swabbed plates"], 0,
    "A control plate shows whether colonies could have come from the plates or handling rather than the sample.", "What would growth on the control show?");
  Q("sm-temp", "4.1.3", "apply", "Why are school cultures incubated at 25 °C rather than 37 °C?",
    ["To reduce the chance of growing human pathogens", "Bacteria do not grow at 37 °C", "Agar melts at 37 °C", "To stop any colonies from forming"], 0,
    "Many human pathogens grow best near body temperature, so a lower temperature reduces the risk.", "Which bacteria grow best at body temperature?");
  Q("sm-flame", "4.1.3", "core", "Why is an inoculating loop heated in a flame until red hot before use?",
    ["To kill microorganisms on it", "To melt the agar so that bacteria stick to it", "To dry the surface of the agar", "To add nutrients to the loop"], 0,
    "Heating sterilises the loop so it does not carry unwanted microbes into the culture.", "What could be on the loop?");
  Q("sm-lid", "4.1.3", "core", "Why is the lid of a Petri dish taped but not sealed all round?",
    ["To keep it shut but let oxygen in", "To let bacteria out so numbers stay low", "To stop the agar from drying out", "To keep all air out of the dish"], 0,
    "Partial taping prevents accidental opening and keeps conditions aerobic.", "Why does oxygen matter?");
  Q("sm-mucus", "4.1.3", "apply", "How do mucous membranes help limit infection by bacteria?",
    ["Sticky mucus traps microbes", "Mucus releases antibiotics that kill microbes", "Mucus feeds microbes so they stay outside", "Mucus makes antibodies from dead microbes"], 0,
    "Mucus traps microbes and the epithelium forms a barrier, reducing entry into tissues.", "What does mucus do?");

  // 4.1.4 population growth
  Q("gr-fission", "4.1.4", "core", "How do bacteria reproduce?",
    ["By binary fission", "By meiosis", "By releasing spores only", "By fertilisation"], 0,
    "A bacterium copies its DNA and divides into two cells by binary fission.", "How many cells does one become?");
  Q("gr-calc", "4.1.4", "apply", "A population of 100 bacteria divides every 20 minutes with no deaths. How many are present after 1 hour?",
    ["800", "300", "600", "400"], 0,
    "One hour is 3 generations: 100 × 2³ = 800.", "How many divisions happen in an hour?");
  Q("gr-lag", "4.1.4", "core", "Why is there a lag phase when bacteria are added to fresh medium?",
    ["Cells are making enzymes and adjusting before dividing", "All the bacteria are dying because of the new medium", "The nutrients have already run out and the cells have stopped dividing", "Waste has built up and is slowing the growth of the cells"], 0,
    "In the lag phase, bacteria prepare for growth by making enzymes and other molecules.", "What must happen before division?");
  Q("gr-decline", "4.1.4", "apply", "Why does a closed culture eventually enter a decline phase?",
    ["Nutrients run out and toxic wastes build up", "The temperature of the culture keeps rising until it kills the cells", "The cells become too large to divide", "Phagocytes engulf the bacteria"], 0,
    "In a closed system, resources are used up and wastes accumulate, so death rate exceeds division.", "What happens to nutrients in a closed system?");

  // 4.1.5 viruses
  Q("vi-size", "4.1.5", "core", "Which microscope is usually needed to see the structure of a virus?",
    ["An electron microscope", "A hand lens", "A light microscope at low power", "A light microscope with a stained sample"], 0,
    "Most viruses are too small to resolve with a light microscope.", "How small are most viruses?");
  Q("vi-antibiotic", "4.1.5", "apply", "Why are antibiotics not used to treat viral infections?",
    ["Viruses lack the bacterial structures that antibiotics target", "Viruses are larger than bacteria, so antibiotics cannot reach them", "Viruses have a cell wall that antibiotics cannot break down", "Viruses are too small for antibiotics to bind to"], 0,
    "Antibiotics target features such as bacterial walls and ribosomes, which viruses do not have.", "What do antibiotics act on?");
  Q("vi-host", "4.1.5", "core", "What does a virus need in order to make new virus particles?",
    ["A suitable living host cell", "A culture medium with glucose only", "Oxygen for its own respiration", "Its own ribosomes"], 0,
    "Viruses use the host cell's ribosomes and metabolism to make new particles.", "What does a virus lack?");
  Q("vi-spike", "4.1.5", "apply", "Antibodies bind to spike proteins on a virus. Why can this stop infection?",
    ["The virus can no longer attach to host cells","The genome of the virus is destroyed","Antibodies make the virus too large to enter the bloodstream","The antibodies take over the host cell's receptors"], 0,
    "Spikes help the virus attach to host cells. Blocking them prevents attachment and entry.", "What do spikes normally do?");
  Q("vi-release", "4.1.5", "apply", "New virus particles leave a host cell, and the cell is destroyed. What follows in the tissue?",
    ["New particles can infect neighbouring cells", "The infection stops once one cell is destroyed", "The virus particles are broken down inside the neighbouring cells", "Nearby cells become immune, so the infection stops"], 0,
    "Released particles can reach and infect other cells, spreading the infection.", "Where do released particles go?");
  Q("vi-rna", "4.1.5", "core", "Which statement about viral genetic material is correct?",
    ["It can be DNA or RNA", "It is always DNA", "It is always protein", "Viruses have no genetic material"], 0,
    "Different viruses have DNA or RNA genomes.", "Is it the same for all viruses?");
  Q("vi-phage-use", "4.1.5", "apply", "Bacteriophages are being studied as treatments for infections resistant to antibiotics. Why could they work?",
    ["They infect and destroy specific bacteria", "They infect human cells and make antibiotics", "They boost the immune system so that it can kill any bacterium", "They strengthen bacterial walls"], 0,
    "Phages infect particular bacteria and can kill them, regardless of antibiotic resistance.", "What do phages infect?");

  // 4.2 gut microbiota
  Q("mb-vitamin", "4.2", "core", "Which is a benefit attributed to gut bacteria?",
    ["Producing some vitamins such as vitamin K", "Producing insulin for the pancreas", "Making bile that digests fats in the gut", "Making red blood cells in the large intestine"], 0,
    "Some gut bacteria make vitamins, including vitamin K.", "What can bacteria make?");
  Q("mb-fibre", "4.2", "core", "How do gut bacteria help with digestion of dietary fibre?",
    ["They ferment fibre that human enzymes cannot digest", "They make stomach acid to dissolve the fibre", "They absorb all glucose before the fibre reaches the colon", "They produce bile to break the fibre into fatty acids"], 0,
    "Human enzymes cannot break down much fibre, but gut bacteria ferment it.", "Can human enzymes digest fibre?");
  Q("mb-compete", "4.2", "apply", "How can a healthy gut microbiota protect against some pathogens?",
    ["By competing for nutrients and space", "By producing antibodies", "By making the wall of the gut thicker", "By raising stomach pH"], 0,
    "Established microbes occupy sites and use resources, leaving less for pathogens.", "What do microbes compete for?");
  Q("mb-cdiff", "4.2", "apply", "After antibiotics, some patients develop infection with Clostridioides difficile (a gut bacterium). Which explanation fits?",
    ["Fewer normal bacteria are left to limit it", "The antibiotic makes this bacterium in the gut", "The antibiotic changes normal bacteria into this one", "The antibiotic makes the immune system attack"], 0,
    "Disruption of the normal community can let resistant organisms grow.", "What do antibiotics do to gut bacteria?");
  Q("mb-claim", "4.2", "apply", "A study links a gut bacterium to better mood in mice. Which conclusion is justified?",
    ["An association was found in mice that needs testing in humans", "The bacterium is shown to cure depression in human patients", "Gut bacteria control all behaviour in mice and humans", "Mice and humans have identical gut microbiota, so the result applies"], 0,
    "An animal association does not establish a cause in humans.", "What was actually shown?");
  Q("mb-probiotic", "4.2", "apply", "A probiotic drink claims to improve gut health. What evidence would best support this?",
    ["Controlled trials in people measuring health outcomes", "The number of bacteria in each bottle of the drink", "The packaging claims that the drink is natural and gentle on the stomach", "A single customer review on the company's website"], 0,
    "Health claims need controlled human trials with measured outcomes.", "What kind of study tests a claim?");
  Q("mb-vary", "4.2", "core", "Why does gut microbiota differ between people?",
    ["Diet, environment, age and medicines affect it", "It is fixed at birth by the genes inherited from the parents", "It changes only when a person takes antibiotics", "It never changes after birth"], 0,
    "Many factors shape the microbiota, so communities vary between people and over time.", "What affects which microbes live in the gut?");
})();

