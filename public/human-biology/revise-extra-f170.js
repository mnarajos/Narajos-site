/* Extra Revise questions for F170 Area 1 so that each idea's Revise set reaches about 12
   distinct questions. They join the set for their section (see pointQueue in challenge.js).
   All are Level 3 drafts for teacher review. Ids are stable because saved answers use them. */
(function () {
  "use strict";
  const db = window.KeystoneHumanChallenges;
  if (!db) return;
  // Place the correct option at a position that varies between questions.
  const Q = (id, section, level, stem, list, answer, explain, hintCue, misconception) => {
    let shift = 0;
    for (const ch of id) shift = (shift + ch.charCodeAt(0)) % list.length;
    const options = list.map((_, i) => list[(i + shift) % list.length]);
    const correct = (answer - shift + list.length) % list.length;
    add(id, section, level, stem, options, correct, explain, hintCue, misconception);
  };
  const add = (id, section, level, stem, options, correct, explain, hintCue, misconception) => db.questions.push({
    id: "rx-" + id, unit: "f170", area: 1, section, level, type: "single", stem, options, correct,
    model: options[correct], explain, hintCue, misconception: misconception || explain, samAligned: false
  });

  // 1.1.1 stem cells and specialised cells
  Q("stem-differentiate", "1.1.1", "core", "Which statement describes differentiation?",
    ["A cell divides to make two identical cells", "A cell becomes specialised by expressing particular genes", "A cell loses its nucleus and stops working", "A cell moves to a new tissue in the body"], 1,
    "Differentiation is the process by which a cell becomes specialised. Different genes are expressed, so the cell develops a structure suited to one function.",
    "What changes in a cell as it becomes specialised?");
  Q("stem-adult-limits", "1.1.1", "apply", "Adult stem cells from bone marrow are used to replace blood cells. Why are they less suitable for replacing nerve cells in the brain?",
    ["Adult stem cells cannot divide at all", "Bone marrow stem cells mainly produce blood cell types", "Nerve cells are not specialised cells", "Brain tissue has no cells that need replacing"], 1,
    "Adult stem cells usually produce a limited range of cell types related to their tissue. Bone marrow stem cells mainly give rise to blood cells.",
    "What range of cell types can an adult stem cell produce?");
  Q("stem-rbc", "1.1.1", "apply", "A mature red blood cell has no nucleus. Which consequence follows?",
    ["It can make new proteins throughout its life", "It cannot divide to make new red blood cells", "It carries less oxygen than a cell with a nucleus", "It can differentiate into a white blood cell"], 1,
    "Without a nucleus a red blood cell cannot divide, so new red cells are made from stem cells in bone marrow. Losing the nucleus leaves more space for haemoglobin.",
    "What does a cell need in order to divide?");

  // 1.1.3 organelles and protein secretion
  Q("route-order", "1.1.3", "core", "Which sequence shows the route of a secreted protein?",
    ["Golgi → rough ER → vesicle → cell-surface membrane", "Rough ER → Golgi → vesicle → cell-surface membrane", "Vesicle → rough ER → Golgi → nucleus", "Nucleus → lysosome → Golgi → rough ER"], 1,
    "The protein is made on ribosomes of the rough ER, modified and packaged in the Golgi, then carried in a vesicle that fuses with the cell-surface membrane.",
    "Where is the protein made, and where is it packaged?");
  Q("route-mito", "1.1.3", "apply", "A gland cell that secretes large amounts of enzyme contains many mitochondria. Why?",
    ["Mitochondria package the enzyme into vesicles", "Protein synthesis and vesicle transport need ATP", "Mitochondria make the enzyme's amino acids from glucose", "Mitochondria store the enzyme until it is released"], 1,
    "Making proteins and moving vesicles use ATP. Mitochondria produce ATP by aerobic respiration, so a cell with high secretion needs many of them.",
    "What do mitochondria supply to the rest of the cell?");

  // 1.1.4 membrane transport
  Q("mt-facilitated", "1.1.4", "core", "Glucose moves into a red blood cell through a carrier protein, down its concentration gradient, without using ATP. What is this process?",
    ["Active transport", "Facilitated diffusion", "Osmosis", "Exocytosis"], 1,
    "Movement down a gradient through a protein, without ATP, is facilitated diffusion. Active transport moves substances against a gradient and uses ATP.",
    "Is the movement down or against the gradient, and is ATP used?");
  Q("mt-osmosis", "1.1.4", "core", "A red blood cell is placed in a solution with a higher water potential than its cytoplasm. What happens?",
    ["Water leaves the cell and it shrinks", "Water enters the cell and it may burst", "Glucose enters by active transport", "Nothing, because water cannot cross membranes"], 1,
    "Water moves by osmosis from higher to lower water potential, so water enters the cell. An animal cell has no wall and can burst.",
    "Which way does water move between two water potentials?");
  Q("mt-cyanide", "1.1.4", "apply", "A respiratory poison stops ATP production. Which process across the membrane is affected first?",
    ["Diffusion of oxygen into the cell", "Osmosis of water into the cell", "Active transport of ions against their gradient", "Facilitated diffusion of glucose down its gradient"], 2,
    "Active transport needs ATP from respiration. Diffusion, osmosis and facilitated diffusion are passive and do not use ATP directly.",
    "Which of these processes uses ATP?");
  Q("mt-surface", "1.1.4", "apply", "Cells lining the small intestine have microvilli and many carrier proteins. How does this increase glucose absorption?",
    ["It increases the concentration of glucose in the gut", "It increases membrane surface area and the number of transport sites", "It removes the need for a concentration gradient", "It makes the cells thicker so less glucose is lost"], 1,
    "Microvilli increase the membrane area, and more carrier proteins provide more sites for glucose to cross, so the rate of absorption rises.",
    "What do both features increase?");
  Q("mt-endocytosis", "1.1.4", "core", "A white blood cell engulfs a bacterium by surrounding it with membrane. What is this process?",
    ["Exocytosis", "Endocytosis", "Facilitated diffusion", "Osmosis"], 1,
    "Taking material into a cell inside a vesicle formed from the membrane is endocytosis. Exocytosis releases material by vesicles fusing with the membrane.",
    "Is the material entering or leaving the cell?");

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
    ["Each cell receives two copies of every chromosome", "Crossing over and independent assortment mix the alleles", "DNA is not copied before meiosis begins", "Mitosis follows meiosis in every gamete"], 1,
    "Crossing over swaps sections between homologous chromosomes, and independent assortment shuffles which homologue goes to each cell.",
    "What happens to homologous chromosomes in meiosis?");

  // 1.2.1 tissues, organs and systems
  Q("org-tissue", "1.2.1", "core", "Which is a tissue?",
    ["The stomach", "Smooth muscle", "The digestive system", "A single red blood cell"], 1,
    "A tissue is a group of similar cells working together. Smooth muscle is a tissue; the stomach is an organ and the digestive system is an organ system.",
    "Which option is a group of similar cells?");
  Q("org-system", "1.2.1", "core", "The heart, arteries, veins and capillaries work together to transport blood. What is this group?",
    ["A tissue", "An organ", "An organ system", "A cell type"], 2,
    "Several organs and vessels cooperating for one function form an organ system, here the circulatory system.",
    "How many organs are involved?");
  Q("org-order", "1.2.1", "core", "Which sequence shows increasing levels of organisation?",
    ["Organ → tissue → cell → system", "Cell → tissue → organ → organ system", "Tissue → cell → system → organ", "System → organ → cell → tissue"], 1,
    "Specialised cells form tissues, tissues form organs and organs work together in organ systems.",
    "Start with the smallest unit.");
  Q("org-heart-tissues", "1.2.1", "apply", "Why is the heart an organ rather than a tissue?",
    ["It is made of only cardiac muscle cells", "It contains muscle, connective and nervous tissues working together", "It is large enough to see without a microscope", "It pumps blood around the body"], 1,
    "An organ contains several tissues working together. The heart has cardiac muscle, connective tissue and nervous tissue.",
    "How many kinds of tissue does an organ contain?");
  Q("org-damage", "1.2.1", "apply", "Part of the cardiac muscle tissue in the left ventricle dies after a heart attack. Which effect on the circulatory system is most likely?",
    ["Less blood is pumped to the body with each beat", "The lungs stop exchanging gases", "The blood stops carrying oxygen", "The right ventricle stops beating"], 0,
    "Damaged muscle contracts less effectively, so the left ventricle may eject less blood per beat and less blood reaches the body.",
    "What does left ventricular muscle normally do?");
  Q("org-epithelium-lung", "1.2.1", "apply", "The lungs contain epithelium, smooth muscle and connective tissue. Which tissue lines the alveoli and allows gas exchange?",
    ["Smooth muscle", "Squamous epithelium", "Cartilage", "Blood"], 1,
    "Thin squamous epithelium lines the alveoli and gives a short diffusion path. Other tissues support the airways and lungs.",
    "Which tissue gives a thin barrier?");
  Q("org-gut-muscle", "1.2.1", "apply", "Smooth muscle in the wall of the small intestine stops contracting. Which function of the digestive system is most directly affected?",
    ["Absorption of glucose across the epithelium", "Movement of food along the intestine", "Production of bile by the liver", "Filtration of blood in the kidney"], 1,
    "Contraction of smooth muscle in the gut wall moves food along. Absorption depends on the epithelium.",
    "What does the muscle in the gut wall do?");
  Q("org-blood-tissue", "1.2.1", "core", "Why is blood described as a tissue?",
    ["It is pumped by an organ", "It is made of cells and plasma that together carry out transport", "It contains only red blood cells", "It is found inside blood vessels"], 1,
    "Blood is made of several kinds of cell in plasma that work together for transport and defence, so it is a tissue.",
    "What are the components of blood?");

  // 1.2.2 tissue structure and function
  Q("ep-ciliated-damage", "1.2.2", "apply", "Smoking damages the cilia in the trachea. Which consequence is most likely?",
    ["Mucus and trapped particles are cleared more slowly", "Oxygen diffuses more slowly across the alveoli", "The trachea collapses during breathing", "Goblet cells stop making mucus"], 0,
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

  // 1.2.3 cultures and organoids
  Q("cul-aseptic", "1.2.3", "core", "Why is aseptic technique used when growing human cells in culture?",
    ["To make the cells divide faster", "To stop microorganisms contaminating the culture", "To turn the cells into an organoid", "To supply nutrients to the cells"], 1,
    "Microorganisms in a culture can outgrow or harm the human cells. Aseptic technique keeps them out.",
    "What could get into the culture from outside?");
  Q("cul-medium", "1.2.3", "core", "Which condition must be controlled for human cells to grow in culture?",
    ["Light intensity, because cells photosynthesise", "Temperature and pH of the medium", "The number of organs in the dish", "The blood supply to the dish"], 1,
    "Human cells need a medium with nutrients at a suitable temperature and pH, kept free of microorganisms.",
    "What conditions do enzymes in cells depend on?");
  Q("cul-invitro", "1.2.3", "core", "What does in vitro mean?",
    ["Inside a living organism", "Outside the body, for example in a laboratory dish", "In a computer simulation", "In a clinical trial with patients"], 1,
    "In vitro describes work done outside a living organism, such as cells in culture. In vivo means inside a living organism.",
    "Is the work inside or outside a body?");
  Q("cul-animal", "1.2.3", "apply", "A company tests a new medicine on human liver organoids before testing it in animals. Which benefit does this give?",
    ["It removes the need for clinical trials", "It can reduce animal use and gives results from human cells", "It shows the effect on every organ of the body", "It proves the medicine is safe for children"], 1,
    "Human-based models can reduce animal use and give results from human tissue. They do not replace testing in whole organisms and people.",
    "What can a human model show, and what can it not?");
  Q("cul-blood", "1.2.3", "apply", "A large organoid has dead cells in its centre. Which limitation of organoids explains this?",
    ["Organoids contain no cells", "Organoids often lack a blood supply to deliver oxygen and nutrients", "Organoids are too small to see", "Organoids are always made from animal cells"], 1,
    "Without blood vessels, oxygen and nutrients reach the centre only by diffusion, so central cells in a large organoid can die.",
    "How do oxygen and nutrients reach cells in a body?");
  Q("cul-stem", "1.2.3", "apply", "Why are stem cells used to grow organoids?",
    ["They cannot divide, so the organoid stays small", "They can divide and differentiate into the cell types of the tissue", "They are already a complete organ", "They do not need a culture medium"], 1,
    "Stem cells can divide and differentiate, so they can produce and organise the different cell types of the modelled tissue.",
    "What two things can stem cells do?");
  Q("cul-immune", "1.2.3", "apply", "A vaccine response is studied in a lung organoid with no immune cells. Which conclusion is justified?",
    ["The organoid shows the full immune response to the vaccine", "The organoid cannot show the immune response, because it lacks immune cells", "Lungs have no role in immunity", "The vaccine is safe for all patients"], 1,
    "A model can only show what it contains. Without immune cells, the organoid cannot show the immune response.",
    "What does the organoid lack?");
})();
