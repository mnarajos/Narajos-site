/* F170 and F171: more "State" and "Outline" short answers (29 December 2026).
   An audit on 29 December found that 114 of the 188 written F170 questions said "Explain", 4 said "State" and 5 said "Outline", although
   "Outline" and "State" are the most common command words on the F170 papers. Ten F170 sections and eight F171 sections had no question of
   this kind. This file adds short recall questions in those sections. Each question was checked against the OCR specification (version 8) and the course’s own teaching
   text. Contexts and wording are our own: see docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md.
   Builders and fields: f170-short-answers.js. Load after f171-short-answers.js and before mark-notes.js. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions) || !window.KeystoneShortAnswerKit) return;

/* ================= F170 ================= */
var written = window.KeystoneShortAnswerKit("f170").written;

/* ---------- 1.1.2 Observing cells and organelles ---------- */
written("so-tem-sem", "1.1.2", "core", 2, "outline", "TEM and SEM",
 "Outline two differences between a transmission electron microscope (TEM) and a scanning electron microscope (SEM).",
 [["In TEM, electrons pass through a thin section. In SEM, a beam scans the surface and the detector collects electrons from it.", ["a TEM needs a very thin specimen, but an SEM does not"], ["they use electrons"]],
  ["A TEM image is flat (2D) and shows the inside of a cell. An SEM image looks 3D and shows the surface.", ["TEM shows organelles inside the cell, but SEM shows the outside"], ["the images look different"]],
  ["TEM typically resolves finer detail than SEM.", ["a TEM can distinguish two points closer together"], ["a TEM can magnify more", "a TEM is better"]]],
 "any two of these differences.",
 "In TEM, electrons pass through a thin section to show internal detail. In SEM, a beam scans the surface. Electrons detected from the surface produce an image that shows its shape.",
 "A difference needs both sides. Say something about the TEM and something about the SEM.",
 "Both are electron microscopes, so ‘it uses electrons’ is not a difference.", "Where do the electrons go in each microscope? What does each image show?");
written("so-haemocytometer", "1.1.2.counting", "core", 2, "outline", "Counting cells in two ways",
 "State one advantage and one disadvantage of using a haemocytometer to count cells, compared with a Coulter counter.",
 [["Advantage: you can see the cells, so you can notice clumps or debris.", ["it is cheaper", "it needs only a microscope", "you can see which type of cell you are counting"], ["it is easier", "it is better"]],
  ["Disadvantage: it is slower.", ["fewer cells are counted, so the result is less reliable", "a person can make mistakes when counting"], ["it is worse", "it is harder"]]],
 "one for an advantage and one for a disadvantage.",
 "Advantage: you can see the cells, so you can notice clumps or debris. Disadvantage: it is slower than a Coulter counter.",
 "A haemocytometer is a counting chamber that you look at with a microscope. A Coulter counter is a machine that counts cells as electrical pulses.",
 "‘Easier’ and ‘better’ do not earn a mark. Say what is cheaper, slower or seen.", "Which method lets a person look at the cells? Which method counts thousands of cells quickly?");
written("so-first-pellet", "1.1.2", "core", 2, "outline", "The first pellet",
 "Cells are broken open, and the mixture is spun in a centrifuge at a low speed. Outline why the nuclei are found in the pellet.",
 [["Nuclei are the largest (densest) organelles.", ["nuclei are heavier than the other organelles"], ["nuclei are important"]],
  ["So they settle at the lowest speed.", ["they sink to the bottom first"], ["they sink"]],
  ["Smaller organelles, such as mitochondria, stay in the liquid above (the supernatant).", ["the supernatant contains the lighter organelles"], ["the other organelles are removed"]]],
 "any two of these points.",
 "Nuclei are the largest and densest organelles, so they settle at the lowest speed. Smaller organelles, such as mitochondria, stay in the supernatant.",
 "This method is called differential centrifugation. Each faster spin brings down smaller organelles.",
 "The pellet is the solid at the bottom of the tube. The supernatant is the liquid above it.", "Which organelle is the largest? What happens to large, dense objects when a tube is spun?");

/* ---------- 1.1.3 Organelle structure and function ---------- */
written("so-nucleolus-lysosome", "1.1.3", "core", 2, "outline", "Two organelles",
 "State one function of the nucleolus and one function of a lysosome.",
 [["Nucleolus: it makes ribosomal RNA (rRNA).", ["it assembles ribosome subunits", "it makes ribosomes"], ["it controls the cell", "it contains DNA"]],
  ["Lysosome: it contains enzymes that break down worn-out organelles.", ["its enzymes digest material that the cell has taken in", "it breaks down old parts of the cell"], ["it destroys things", "it stores enzymes (without saying what they do)"]]],
 "one for each organelle.",
 "The nucleolus makes ribosomal RNA and assembles ribosome subunits. A lysosome contains enzymes that break down worn-out organelles.",
 "The nucleolus is inside the nucleus, but it has its own job.",
 "The nucleolus is not the nucleus. ‘It controls the cell’ describes the nucleus.", "Which organelle are ribosomes linked to before they leave the nucleus? What is inside a lysosome?");
written("so-secretion-route", "1.1.3", "core", 3, "outline", "Secreting a protein",
 "A cell secretes a protein. Outline the role of the rough endoplasmic reticulum (RER), the Golgi body and the vesicles.",
 [["RER: ribosomes on the RER make (synthesise) the protein.", ["the protein is made at the RER", "the RER transports the new protein"], ["the RER makes energy"]],
  ["Golgi body: it modifies the protein and packages it.", ["it sorts proteins", "it adds a carbohydrate to the protein"], ["it stores the protein", "it makes the protein"]],
  ["Vesicles: they carry the protein to the cell surface membrane, where it is released.", ["the vesicle fuses with the cell surface membrane", "the protein leaves by exocytosis"], ["they move the protein (without saying where)"]]],
 "one for each structure.",
 "Ribosomes on the RER synthesise the protein. The Golgi body modifies and packages it. Vesicles carry the protein to the cell surface membrane, where it is released.",
 "Follow the protein in order: made, modified, moved out.",
 "The Golgi body does not make proteins. Ribosomes make them.", "Put the three structures in the order that the protein reaches them. What happens at each one?");
written("so-ribosomes", "1.1.3.evidence", "core", 2, "outline", "70S and 80S ribosomes",
 "State two differences between 70S ribosomes and 80S ribosomes.",
 [["70S ribosomes are smaller than 80S ribosomes.", ["80S ribosomes are larger"], ["they are different sizes (without saying which is larger)"]],
  ["70S ribosomes are found in bacteria. 80S ribosomes are found in the cytoplasm of human cells.", ["80S ribosomes are on the rough endoplasmic reticulum", "70S ribosomes are in mitochondria"], ["they are in different places"]]],
 "one for size and one for where they are found.",
 "70S ribosomes are smaller than 80S ribosomes. 70S ribosomes are found in bacteria, but 80S ribosomes are found in the cytoplasm of human cells.",
 "Mitochondria also contain 70S ribosomes.",
 "Both types make proteins, so ‘they make proteins’ is not a difference.", "Which number is larger? Which type does a bacterium have?");

/* ---------- 1.2.1 Definition of a tissue ---------- */
written("so-tissue-organ", "1.2.1", "core", 2, "outline", "Tissue and organ",
 "State what is meant by a tissue and by an organ.",
 [["Tissue: a group of similar cells that work together to carry out a function.", ["cells of the same type working together"], ["a group of cells", "part of an organ"]],
  ["Organ: a group of different tissues that work together to carry out a function.", ["several tissues working together"], ["a group of cells", "a part of the body"]]],
 "one for each term.",
 "A tissue is a group of similar cells that work together to carry out a function. An organ is a group of different tissues that work together to carry out a function.",
 "The order is: cells, tissues, organs, organ systems.",
 "‘A group of cells’ is not enough for a tissue. The cells are similar, and they work together.", "What is a tissue made of? What is an organ made of?");
written("so-stomach-organ", "1.2.1", "core", 2, "outline", "Why the stomach is an organ",
 "The wall of the stomach contains muscle and an epithelial lining. Outline why the stomach is an organ and not a tissue.",
 [["The stomach is made of more than one type of tissue.", ["it contains muscle tissue and epithelial tissue"], ["it is large", "it has many cells"]],
  ["These tissues work together to carry out a function.", ["together they digest food"], ["it digests food (without mentioning tissues)"]],
  ["A tissue is made of similar cells only.", ["a tissue has one main type of cell"], ["a tissue is smaller"]]],
 "any two of these points.",
 "The stomach is made of more than one type of tissue, such as muscle and epithelium. These tissues work together to digest food.",
 "Use the information in the question. It names two tissues.",
 "Size does not make something an organ. The number of types of tissue does.", "How many types of tissue does the question name? What do they do together?");

/* ---------- 2.1.3 Disease and failure of organs ---------- */
written("so-aneurysm-athero", "2.1.3.arteries", "core", 2, "outline", "Two problems in arteries",
 "State what is meant by atherosclerosis and by an aneurysm.",
 [["Atherosclerosis: a fatty plaque builds up in the wall of an artery, so the lumen becomes narrower.", ["fatty material builds up in the artery wall"], ["a blocked artery", "a blood clot"]],
  ["Aneurysm: a bulge where a weak part of an artery wall has widened.", ["a swelling in the wall of an artery"], ["a burst artery", "a weak artery"]]],
 "one for each term.",
 "In atherosclerosis, a fatty plaque builds up in the wall of an artery, so the lumen becomes narrower. An aneurysm is a bulge where a weak part of an artery wall has widened.",
 "A plaque limits the flow of blood. An aneurysm can burst.",
 "An aneurysm is the bulge. It is not the bleeding that follows if it bursts.", "Which one narrows the artery? Which one widens it?");
written("so-septal-defects", "2.1.3.defects", "core", 2, "outline", "Holes in the heart",
 "State where the opening is in an atrial septal defect and in a ventricular septal defect.",
 [["Atrial septal defect: in the wall (septum) between the two atria.", ["between the left atrium and the right atrium"], ["in the atrium", "at the top of the heart"]],
  ["Ventricular septal defect: in the wall (septum) between the two ventricles.", ["between the left ventricle and the right ventricle"], ["in the ventricle", "at the bottom of the heart"]]],
 "one for each defect.",
 "In an atrial septal defect, the opening is in the septum between the two atria. In a ventricular septal defect, it is in the septum between the two ventricles.",
 "The septum is the wall that separates the left side of the heart from the right side.",
 "The opening is between two chambers. ‘In the atrium’ does not say which wall.", "What does ‘septal’ refer to? Which chambers does each name include?");
written("so-dexa", "2.1.3", "core", 2, "outline", "A DEXA scan",
 "State what a DEXA scan measures and the condition that it is used to monitor.",
 [["It measures bone density.", ["bone mineral density", "how much mineral is in the bone"], ["it looks at bones", "bone strength"]],
  ["It is used to monitor osteoporosis.", ["osteoporosis"], ["broken bones", "arthritis"]]],
 "one for what is measured and one for the condition.",
 "A DEXA scan measures bone density. It is used to monitor osteoporosis.",
 "In osteoporosis, bones lose mineral, so they become less dense and break more easily.",
 "A DEXA scan does not show how a broken bone is healing. It measures how dense the bone is.", "Which condition makes bones less dense? What would a scan need to measure to follow it?");
written("so-cirrhosis-effects", "2.1.3.cirrhosis", "core", 2, "outline", "Effects of cirrhosis",
 "In cirrhosis, scar tissue replaces working liver cells. Outline two effects on the body.",
 [["Bilirubin builds up in the blood, so the skin looks yellow (jaundice).", ["jaundice"], ["the skin changes colour"]],
  ["The liver makes less albumin, so fluid leaves the blood vessels and causes swelling.", ["fluid collects in the abdomen", "less albumin is made"], ["swelling (without a reason)"]],
  ["The liver removes fewer toxins from the blood.", ["toxins build up in the blood"], ["the liver stops working"]]],
 "any two of these effects.",
 "Bilirubin builds up in the blood, so the skin looks yellow. The liver makes less albumin, so fluid leaves the blood vessels and causes swelling.",
 "Start with a job of a healthy liver cell. Then say what happens when fewer cells can do it.",
 "‘The liver stops working’ is too general. Name what is not made or not removed.", "What do liver cells normally do with bilirubin? What protein do they make for the blood?");

/* ---------- 2.2.1 The system ---------- */
written("so-system-example", "2.2.1", "core", 3, "outline", "An organ system",
 "State what is meant by an organ system. State the name of one organ system and two of its organs.",
 [["A group of organs that work together to carry out a function.", ["organs working together for one job"], ["a group of organs", "a group of tissues"]],
  ["A correct system, for example the digestive system.", ["respiratory system", "circulatory system", "excretory system", "nervous system"], ["the body"]],
  ["Two organs from that system, for example the stomach and the small intestine.", ["the lungs and the trachea", "the heart and the arteries", "the kidneys and the bladder"], ["one organ only", "an organ from a different system"]]],
 "one for the meaning, one for the system and one for two organs.",
 "An organ system is a group of organs that work together to carry out a function. One example is the digestive system, which includes the stomach and the small intestine.",
 "The two organs must be from the system that you named.",
 "Check that both organs belong to the same system. The heart is not part of the respiratory system.", "What does a system contain? Choose a system that you know well.");
written("so-system-functions", "2.2.1", "core", 3, "outline", "What three systems do",
 "State the main function of the respiratory system, the digestive system and the excretory system.",
 [["Respiratory system: it exchanges gases.", ["it takes in oxygen and removes carbon dioxide"], ["breathing", "respiration"]],
  ["Digestive system: it digests food and absorbs nutrients.", ["it breaks down food so that it can be absorbed"], ["eating", "it stores food"]],
  ["Excretory system: it removes waste from the body.", ["the kidneys remove urea in urine"], ["it removes faeces", "going to the toilet"]]],
 "one for each system.",
 "The respiratory system exchanges gases. The digestive system digests food and absorbs nutrients. The excretory system removes waste, such as urea, from the body.",
 "The circulatory system links these systems, because blood carries substances between them.",
 "Respiration happens in cells and releases energy. The respiratory system exchanges gases.", "What enters and leaves the body through each system?");

/* ---------- 3.1.1 The endocrine system and homeostasis ---------- */
written("so-hormone-sources", "3.1.1.sources", "core", 3, "outline", "Where three hormones are made",
 "State where each hormone is made: adrenaline, insulin and erythropoietin.",
 [["Adrenaline: the adrenal glands.", ["adrenal gland"], ["the kidneys", "the brain"]],
  ["Insulin: the pancreas.", ["the islets of Langerhans", "beta cells in the pancreas"], ["the liver"]],
  ["Erythropoietin: the kidneys.", ["kidney"], ["the bone marrow", "the liver"]]],
 "one for each hormone.",
 "Adrenaline is made in the adrenal glands. Insulin is made in the pancreas, in the islets of Langerhans. Erythropoietin is made mainly in the kidneys.",
 "Erythropoietin acts on the bone marrow, but it is made in the kidneys.",
 "Do not confuse where a hormone is made with where it acts. Insulin acts on the liver, but the pancreas makes it.", "Which gland sits on top of each kidney? Which organ contains the islets of Langerhans?");
written("so-adh-calcitonin", "3.1.1.sources", "core", 2, "outline", "What two hormones do",
 "State the effect of ADH on the kidneys, and the effect of calcitonin on the blood.",
 [["ADH: the kidneys reabsorb more water, so less urine is made.", ["more water returns to the blood", "the urine becomes more concentrated"], ["it controls water", "it changes the urine"]],
  ["Calcitonin: it lowers the concentration of calcium in the blood.", ["blood calcium falls"], ["it controls calcium", "it raises calcium"]]],
 "one for each hormone.",
 "ADH makes the kidneys reabsorb more water, so less urine is made. Calcitonin lowers the concentration of calcium in the blood.",
 "State the direction of the change: more or less, higher or lower.",
 "‘It controls water’ does not earn the mark. Say whether more or less water is reabsorbed.", "Does ADH make the body keep water or lose it? Does calcitonin raise or lower calcium?");
written("so-glucose-feedback", "3.1.1", "core", 3, "outline", "Bringing blood glucose down",
 "After a meal, the concentration of glucose in the blood rises. Outline how negative feedback returns it to normal.",
 [["The pancreas releases insulin.", ["insulin is secreted", "the pancreas detects the rise"], ["a hormone is released"]],
  ["Cells take up more glucose, and the liver stores glucose as glycogen.", ["liver and muscle cells take up glucose", "glucose is converted to glycogen"], ["glucose is used up", "insulin breaks down glucose"]],
  ["The concentration of glucose in the blood falls back towards the normal level.", ["blood glucose returns to the set-point", "less insulin is then released"], ["it goes back to normal (without saying what)"]]],
 "one for each step.",
 "The pancreas releases insulin. Cells take up more glucose, and the liver stores glucose as glycogen. The concentration of glucose in the blood falls back towards the normal level.",
 "Negative feedback reverses a change. Here the change is a rise, so the response lowers the glucose concentration.",
 "Insulin does not break down glucose. It makes cells take up glucose from the blood.", "Which organ responds to the rise? What does its hormone make cells do?");

/* ---------- 3.3.1 The reproductive system ---------- */
written("so-male-structures", "3.3.1.male", "core", 3, "outline", "Three male structures",
 "State the function of the epididymis, the vas deferens and the prostate gland.",
 [["Epididymis: sperm mature here.", ["sperm are stored here", "sperm become able to swim"], ["sperm are made here"]],
  ["Vas deferens: it carries sperm from the epididymis towards the urethra.", ["it is the sperm duct", "it carries sperm away from the testis"], ["it carries urine", "it makes sperm"]],
  ["Prostate gland: it adds fluid to the sperm.", ["it makes part of the semen"], ["it makes sperm", "it stores urine"]]],
 "one for each structure.",
 "Sperm mature in the epididymis. The vas deferens carries sperm from the epididymis towards the urethra. The prostate gland adds fluid to the sperm.",
 "Sperm are made in the testes. They then pass through these structures in order.",
 "The epididymis does not make sperm. The testes make them.", "Follow a sperm cell from the testis to the urethra. What happens at each place?");
written("so-female-structures", "3.3.1", "core", 3, "outline", "Three female structures",
 "State the function of the ovaries, the oviducts and the uterus.",
 [["Ovaries: they release eggs (oocytes).", ["they make oestrogen and progesterone", "eggs mature here"], ["they hold the baby"]],
  ["Oviducts: they carry the egg to the uterus.", ["fertilisation happens here"], ["they make eggs"]],
  ["Uterus: the embryo implants here and the fetus develops.", ["the fetus grows here", "its lining receives the embryo"], ["the egg is fertilised here", "it makes eggs"]]],
 "one for each structure.",
 "The ovaries release eggs. The oviducts carry the egg to the uterus. The embryo implants in the uterus, and the fetus develops there.",
 "The ovaries also make the hormones oestrogen and progesterone.",
 "Fertilisation usually happens in an oviduct, not in the uterus.", "Where does an egg start? Where does it travel, and where does an embryo develop?");

/* ---------- 3.3.2 Hormonal control of gametogenesis ---------- */
written("so-fsh-lh-female", "3.3.2", "core", 2, "outline", "FSH and LH in females",
 "State one function of FSH and one function of LH in females.",
 [["FSH: it stimulates a follicle to develop in the ovary.", ["it makes an egg mature", "it stimulates the ovary to make oestrogen"], ["it controls the cycle", "it releases the egg"]],
  ["LH: a surge of LH causes ovulation.", ["it makes the ovary release an egg"], ["it controls the cycle", "it makes the egg mature"]]],
 "one for each hormone.",
 "FSH stimulates a follicle to develop in the ovary. A surge of LH causes ovulation.",
 "The follicle develops first. Ovulation comes after it.",
 "FSH and LH are easy to mix up. FSH stands for follicle-stimulating hormone, which gives its job.", "Which hormone has ‘follicle’ in its name? Which hormone rises sharply just before the egg is released?");
written("so-lh-testosterone-male", "3.3.2", "core", 2, "outline", "LH and testosterone in males",
 "State one function of LH and one function of testosterone in males.",
 [["LH: it stimulates the testes to make testosterone.", ["it makes cells in the testes release testosterone"], ["it makes sperm", "it controls the testes"]],
  ["Testosterone: it is needed for sperm production.", ["it causes male secondary sexual characteristics, such as a deeper voice"], ["it makes a person male", "it controls puberty"]]],
 "one for each hormone.",
 "LH stimulates the testes to make testosterone. Testosterone is needed for sperm production.",
 "In males, FSH also supports sperm production.",
 "LH does not make sperm directly. It acts on the cells that make testosterone.", "Which hormone comes from the pituitary gland? Which one is made in the testes?");
written("so-continuous-sperm", "3.3.2.timing", "core", 2, "outline", "Once a month or all the time",
 "Outline why an egg is released about once in each menstrual cycle, but sperm are made all the time.",
 [["Ovulation needs a surge of LH, which happens about once in each cycle.", ["LH rises sharply only once in a cycle"], ["because of hormones"]],
  ["After ovulation, progesterone and oestrogen keep FSH and LH low.", ["the hormones from the ovary stop another egg developing"], ["the egg has gone"]],
  ["In males, the hormone levels stay fairly steady.", ["FSH, LH and testosterone do not rise and fall in a cycle"], ["males have different hormones"]]],
 "any two of these points.",
 "Ovulation needs a surge of LH, which happens about once in each cycle. In males, FSH, LH and testosterone stay fairly steady, so sperm are made all the time.",
 "Compare the pattern of the hormones: a cycle in females, and a steady level in males.",
 "‘Because of hormones’ is too general. Name the hormone and say how its level changes.", "What triggers ovulation, and how often does it happen? How do the hormone levels in males change over a month?");

/* ---------- 4.1.2 Fungi ---------- */
written("so-chitin-hypha", "4.1.2", "core", 2, "outline", "Two features of a fungus",
 "State what the cell wall of a fungus contains, and what a hypha is.",
 [["The cell wall contains chitin.", ["chitin"], ["cellulose", "protein"]],
  ["A hypha is a thin thread (filament) that the fungus grows as.", ["a branching thread of a fungus", "many hyphae make a mycelium"], ["a root", "a spore"]]],
 "one for each feature.",
 "The cell wall of a fungus contains chitin. A hypha is a thin, branching thread that the fungus grows as.",
 "Many hyphae together make a mycelium.",
 "Plant cell walls contain cellulose. Fungal cell walls contain chitin.", "Which substance is in a fungal cell wall and not in a plant cell wall? What shape do most fungi grow in?");
written("so-saprophyte-feeding", "4.1.2", "core", 3, "outline", "How a saprophytic fungus feeds",
 "Outline how a saprophytic fungus gets its nutrients.",
 [["It releases enzymes on to dead material.", ["the hyphae secrete enzymes", "it feeds on dead or decaying matter"], ["it eats dead things"]],
  ["The enzymes digest large molecules into small, soluble molecules outside the fungus.", ["digestion happens outside the hyphae", "the enzymes break down the food"], ["it digests the food (without saying where)"]],
  ["The hyphae absorb the small molecules.", ["the products are absorbed"], ["it takes the food in"]]],
 "one for each step.",
 "The fungus releases enzymes on to dead material. The enzymes digest large molecules into small, soluble molecules outside the fungus. The hyphae then absorb the small molecules.",
 "This is extracellular digestion: the food is digested before it is taken in.",
 "A parasitic fungus feeds on a living host. A saprophytic fungus feeds on dead material.", "Where does the digestion happen: inside the fungus or outside it? What must happen before the food can be absorbed?");
written("so-fungal-diseases", "4.1.2", "core", 2, "outline", "Fungal diseases",
 "State two diseases caused by fungi in humans. For each one, state the part of the body that it affects.",
 [["Athlete’s foot affects the skin of the feet.", ["athlete’s foot: between the toes"], ["athlete’s foot (without the part of the body)"]],
  ["Vaginal candidiasis (thrush) affects the vagina.", ["thrush: the vagina"], ["thrush (without the part of the body)"]],
  ["Aspergillosis affects the lungs.", ["aspergillosis: the airways"], ["aspergillosis (without the part of the body)"]]],
 "one for each disease with its part of the body; any two.",
 "Athlete’s foot affects the skin of the feet. Aspergillosis affects the lungs.",
 "Each mark needs the disease and the part of the body together.",
 "Tuberculosis and MRSA are caused by bacteria, not fungi.", "Think of one fungal disease of the skin and one that is breathed in.");

/* ---------- 4.1.5 Viruses ---------- */
written("so-virus-structure", "4.1.5", "core", 3, "outline", "The parts of a virus",
 "State three features of the structure of a virus.",
 [["A protein coat (capsid).", ["capsid"], ["a cell wall", "a membrane"]],
  ["Genetic material inside: DNA or RNA.", ["a core of DNA or RNA", "nucleic acid"], ["a nucleus", "DNA and RNA"]],
  ["Glycoprotein spikes on the outside.", ["spikes that attach to a host cell"], ["legs", "hairs"]]],
 "one for each feature.",
 "A virus has a protein coat called a capsid. Inside is its genetic material, which is DNA or RNA. Glycoprotein spikes are on the outside.",
 "A virus has DNA or RNA, not both.",
 "A virus has no nucleus, no cytoplasm and no ribosomes.", "What surrounds the genetic material? What is on the outside that attaches to a host cell?");
written("so-virus-not-living", "4.1.5", "core", 2, "outline", "Why a virus is not a living cell",
 "Outline two reasons why a virus is not a living cell.",
 [["It has no cytoplasm or organelles, such as ribosomes.", ["it has no ribosomes", "it is not made of cells"], ["it is small"]],
  ["It cannot reproduce by itself: it needs a living host cell.", ["it can only make new viruses inside a host cell"], ["it reproduces quickly", "it needs a host (without saying what for)"]],
  ["It does not respire.", ["it has no metabolism of its own", "it does not release its own energy"], ["it does not move"]]],
 "any two of these reasons.",
 "A virus has no cytoplasm or organelles, such as ribosomes. It cannot reproduce by itself, because it needs a living host cell to make new viruses.",
 "A virus uses the ribosomes of the host cell to make its proteins.",
 "Being small is not a reason. Some bacteria are very small, and they are living cells.", "What does a cell contain that a virus does not? What does a virus need before it can make copies of itself?");
written("so-bacteriophage", "4.1.5", "core", 2, "outline", "Bacteriophages",
 "State what a bacteriophage is, and how the size of a virus compares with the size of a bacterium.",
 [["A bacteriophage is a virus that infects bacteria.", ["a virus that puts its genetic material into a bacterium"], ["a type of bacterium", "something that eats bacteria"]],
  ["A virus is much smaller than a bacterium.", ["a bacterium is many times larger than a virus"], ["they are different sizes (without saying which is smaller)"]]],
 "one for each part.",
 "A bacteriophage is a virus that infects bacteria. A virus is much smaller than a bacterium.",
 "A bacteriophage attaches to a bacterium and delivers its genetic material into it.",
 "A bacteriophage is a virus. It is not a bacterium, and it is not a white blood cell.", "The name has ‘bacterio’ in it. What does this type of virus infect?");

/* ================= F171 ================= */
written = window.KeystoneShortAnswerKit("f171").written;

/* ---------- 1.2.2 Causes of physiological disorders ---------- */
written("so-polypharmacy", "1.2.2.causes", "core", 3, "outline", "Polypharmacy",
 "State what is meant by polypharmacy. State one benefit and one risk.",
 [["Polypharmacy: taking several medicines at the same time.", ["a person is prescribed many medicines together"], ["taking medicine", "taking too much of one medicine"]],
  ["Benefit: several conditions are treated at the same time.", ["each condition gets its own treatment"], ["it helps the patient"]],
  ["Risk: the medicines can interact, or cause more side effects.", ["adverse drug reactions are more likely", "it is easier to take the wrong dose"], ["it is dangerous"]]],
 "one for the meaning, one for a benefit and one for a risk.",
 "Polypharmacy means taking several medicines at the same time. A benefit is that several conditions are treated at the same time. A risk is that the medicines can interact, or cause more side effects.",
 "Polypharmacy is common in older people, who often have more than one long-term condition.",
 "Polypharmacy is not an overdose of one medicine. It is the use of many medicines together.", "‘Poly’ means many. What can happen when different medicines are in the body together?");
written("so-three-causes", "1.2.2.causes", "core", 3, "outline", "Three conditions and their causes",
 "State the main cause that is linked to each condition: COPD, cystic fibrosis and rheumatoid arthritis.",
 [["COPD: smoking.", ["tobacco smoke"], ["a bad lifestyle", "an infection"]],
  ["Cystic fibrosis: it is inherited.", ["a faulty allele from both parents", "a faulty gene"], ["it is caught from another person"]],
  ["Rheumatoid arthritis: autoimmunity.", ["the immune system attacks the person’s own joints"], ["old age", "wear and tear"]]],
 "one for each condition.",
 "COPD is linked to smoking. Cystic fibrosis is inherited. Rheumatoid arthritis is caused by autoimmunity, in which the immune system attacks the person’s own joints.",
 "Most disorders have more than one cause, but each of these has one main cause that you need to know.",
 "Rheumatoid arthritis is not caused by wear and tear. That describes osteoarthritis.", "Which condition damages the lungs over many years? Which one is present from birth?");

/* ---------- 1.3 Communicable diseases: signs and symptoms ---------- */
written("so-tb-sign-symptom", "1.3.1.bacteria", "core", 2, "outline", "A sign and a symptom of TB",
 "State one sign and one symptom of tuberculosis (TB).",
 [["Sign: a high temperature that is measured.", ["weight loss that is measured", "blood in the mucus that is coughed up", "a shadow on a chest X-ray"], ["feeling hot", "feeling ill"]],
  ["Symptom: tiredness.", ["chest pain", "feeling feverish", "feeling weak"], ["a high temperature (as a measurement)", "weight loss on the scales"]]],
 "one for a sign and one for a symptom.",
 "A sign of TB is a high temperature that is measured. A symptom is tiredness.",
 "A sign can be seen or measured by another person. A symptom is felt by the patient.",
 "Many students give two symptoms. Check that one answer is something that can be seen or measured.", "What could a nurse measure? What could only the patient describe?");
written("so-signs-symptoms-limits", "1.3.1.viruses", "core", 2, "outline", "Using signs and symptoms",
 "Outline one advantage and one disadvantage of using signs and symptoms to identify a communicable disease.",
 [["Advantage: it is quick, so care can start early.", ["no laboratory test is needed", "it is cheap", "the person can be kept apart from others sooner"], ["it is easy", "it is good"]],
  ["Disadvantage: different diseases can cause the same signs and symptoms, so the pathogen is not identified.", ["it is not specific", "some infected people have no symptoms"], ["it can be wrong (without a reason)"]]],
 "one for an advantage and one for a disadvantage.",
 "An advantage is that it is quick, so care can start early. A disadvantage is that different diseases can cause the same signs and symptoms, so the pathogen is not identified.",
 "A laboratory test is needed to show which pathogen is causing the disease.",
 "‘It can be wrong’ needs a reason: many infections cause a fever and a cough.", "How long does it take to notice a fever? Does a fever show which pathogen is the cause?");

/* ---------- 2.1 Curative therapies ---------- */
written("so-antibiotic-misuse", "2.1", "core", 2, "outline", "Using antibiotics wrongly",
 "State two ways of using antibiotics that make resistance more common.",
 [["Taking antibiotics when they are not needed, for example for a viral infection.", ["using them for a cold or flu"], ["taking antibiotics"]],
  ["Not finishing the course.", ["stopping when the person feels better"], ["taking them wrongly"]],
  ["Taking antibiotics that were prescribed for another person.", ["using left-over antibiotics"], ["taking too many"]]],
 "any two of these ways.",
 "Taking antibiotics when they are not needed, for example for a viral infection. Not finishing the course.",
 "Antibiotics kill bacteria that are not resistant. Resistant bacteria survive and reproduce, so they become more common.",
 "Antibiotics do not act on viruses, so they do not help a cold or flu.", "When should a person not take antibiotics? What should they do with the course that the doctor prescribes?");
written("so-control-disc", "2.1.plates", "core", 2, "outline", "A disc with no antibiotic",
 "Discs that contain antibiotics are placed on an agar plate of bacteria. One more disc has no antibiotic. Outline why this disc is used.",
 [["It is a control.", ["it is used for comparison"], ["to make it fair", "it is a repeat"]],
  ["It shows that the clear zones are caused by the antibiotic, and not by the disc itself.", ["it shows that the paper disc does not kill the bacteria"], ["it shows that the test works"]],
  ["Bacteria should grow right up to this disc.", ["there should be no clear zone around it"], ["nothing happens"]]],
 "any two of these points.",
 "The disc is a control. It shows that the clear zones are caused by the antibiotic, and not by the disc itself.",
 "A control makes the conclusion valid, because only one thing differs between the discs.",
 "A control is not a repeat. A repeat uses the same antibiotic again.", "What is the only difference between this disc and the others? What would you expect to see around it?");
written("so-casts", "2.1.casts", "core", 2, "outline", "Two types of cast",
 "State one advantage of a fibreglass cast and one advantage of a plaster cast.",
 [["Fibreglass: it is lighter.", ["it dries faster", "it is harder to damage"], ["it is better", "it is stronger (without a comparison)"]],
  ["Plaster: it costs less.", ["it is easier to shape closely around the limb"], ["it is better", "it is traditional"]]],
 "one for each type of cast.",
 "A fibreglass cast is lighter. A plaster cast costs less.",
 "Both types hold a broken bone still while it heals.",
 "‘It holds the bone still’ is true for both casts, so it is not an advantage of one of them.", "Which cast would a patient find easier to carry around? Which one costs a hospital less?");
written("so-three-transplants", "2.1.transplants", "core", 3, "outline", "Organ, cell and gene therapies",
 "State what is replaced or supplied in an organ transplant, in cell therapy and in gene therapy.",
 [["Organ transplant: a failing organ is replaced.", ["a donor organ replaces the organ that has failed"], ["something is replaced"]],
  ["Cell therapy: faulty cells are replaced with healthy cells.", ["healthy stem cells are given", "a bone marrow transplant gives new blood-forming cells"], ["cells are treated"]],
  ["Gene therapy: a working copy of a gene is supplied.", ["a normal allele is put into the person’s cells"], ["the DNA is changed", "the gene is removed"]]],
 "one for each therapy.",
 "An organ transplant replaces a failing organ. Cell therapy replaces faulty cells with healthy cells. Gene therapy supplies a working copy of a gene.",
 "Match the therapy to the level of the fault: organ, cell or gene.",
 "Gene therapy does not replace an organ. It adds a working gene to cells.", "What is faulty in each case: a whole organ, some cells or one gene?");
written("so-koch", "2.1", "core", 3, "outline", "Koch’s postulates",
 "Outline three of Koch’s postulates, which are used to show that a microorganism causes a disease.",
 [["The microorganism is found in every case of the disease.", ["it is found in people with the disease but not in healthy people"], ["the microorganism is found"]],
  ["The microorganism is taken from a person with the disease and grown in a pure culture.", ["it is isolated and cultured"], ["it is tested"]],
  ["The cultured microorganism causes the same disease in a healthy host.", ["a healthy organism given the microorganism develops the disease"], ["it makes people ill"]],
  ["The same microorganism is found again in this new host.", ["it is isolated again from the new host"], ["it is checked again"]]],
 "any three of the four postulates.",
 "The microorganism is found in every case of the disease. It is taken from a person with the disease and grown in a pure culture. The cultured microorganism causes the same disease in a healthy host.",
 "The postulates have limits. For example, some pathogens cannot be grown in a culture.",
 "‘It is tested’ is too general. Each postulate says what is done with the microorganism.", "Think of the order: find it, grow it, give it to a healthy host, find it again.");

/* ---------- 3.1 The immune system ---------- */
written("so-barriers", "a3", "core", 2, "outline", "Barriers to pathogens",
 "State two barriers that stop pathogens from entering the body. For each one, state how it works.",
 [["Skin: it is a physical barrier that pathogens cannot pass through.", ["the skin covers the body"], ["skin (without how it works)"]],
  ["Mucus: it traps pathogens in the airways.", ["cilia move the mucus away from the lungs"], ["mucus (without how it works)"]],
  ["Stomach acid: it kills pathogens that are swallowed.", ["hydrochloric acid in the stomach kills microbes"], ["acid (without saying where)"]],
  ["Tears: they contain an enzyme that kills bacteria.", ["lysozyme in tears breaks down bacteria"], ["tears (without how they work)"]]],
 "one for each barrier with how it works; any two.",
 "The skin is a physical barrier that pathogens cannot pass through. Mucus traps pathogens in the airways.",
 "These barriers are part of innate immunity. They act against any pathogen.",
 "White blood cells are not a barrier. They act after a pathogen has entered the body.", "How does the body stop microbes on the skin, in the air and in food from getting in?", { section: "3.1", area: 3 });
written("so-immune-cells", "a3", "core", 3, "outline", "Three cells of the immune system",
 "State the role of a macrophage, a plasma cell and a cytotoxic T cell.",
 [["Macrophage: it engulfs and digests pathogens.", ["it carries out phagocytosis"], ["it kills pathogens (without saying how)", "it eats bacteria"]],
  ["Plasma cell: it makes antibodies.", ["it secretes antibodies"], ["it makes antigens", "it remembers the pathogen"]],
  ["Cytotoxic T cell: it kills infected body cells.", ["it destroys cells that contain a virus"], ["it kills pathogens", "it makes antibodies"]]],
 "one for each cell.",
 "A macrophage engulfs and digests pathogens. A plasma cell makes antibodies. A cytotoxic T cell kills infected body cells.",
 "A plasma cell develops from a B cell.",
 "Antibodies and antigens are easy to mix up. Plasma cells make antibodies. Antigens are on the pathogen.", "Which cell engulfs? Which cell secretes a protein? Which cell kills the body’s own infected cells?", { section: "3.1", area: 3 });
written("so-antibody-actions", "3.1.antibodies", "core", 3, "outline", "What antibodies do",
 "Outline three ways that antibodies help to destroy a pathogen.",
 [["Neutralisation: they stop a virus or a toxin from binding to body cells.", ["antibodies block the part of the virus that attaches to a cell"], ["they kill the virus", "they neutralise it (without saying how)"]],
  ["Opsonisation: they coat the pathogen, so a phagocyte engulfs it more easily.", ["antibodies mark the pathogen for phagocytosis"], ["they engulf the pathogen"]],
  ["Complement: they start a reaction that makes pores in the pathogen, so it bursts.", ["they activate complement proteins"], ["they burst the pathogen (without mentioning complement or pores)"]]],
 "one for each way.",
 "Antibodies stop a virus or a toxin from binding to body cells. They coat a pathogen, so a phagocyte engulfs it more easily. They start a reaction that makes pores in the pathogen, so it bursts.",
 "Antibodies do not engulf or digest anything. Phagocytes do that.",
 "‘Antibodies kill the pathogen’ is not enough. Say what the antibody does to it.", "What happens when an antibody covers the part of a virus that attaches to a cell? Which cells engulf a coated pathogen?");

/* ---------- 3.2.1 Clinical immunology ---------- */
written("so-immunodeficiency", "3.2.1", "core", 3, "outline", "Immunodeficiency",
 "State what is meant by immunodeficiency. State the difference between primary and acquired immunodeficiency.",
 [["Immunodeficiency: part of the immune system is missing or works less well.", ["the body’s defence against infection is weakened"], ["a weak person", "an infection"]],
  ["Primary immunodeficiency arises from a problem in how the immune system develops or functions, often due to a genetic change.", ["an inherited change impairs immune function", "a new genetic change affects how immune cells develop"], ["it comes first", "it is the main type"]],
  ["Acquired immunodeficiency results from another condition or a treatment, for example HIV infection or chemotherapy.", ["it can be caused by medicines that suppress the immune system", "it can be caused by chemotherapy"], ["it is caught", "it comes second"]]],
 "one for the meaning and one for each type.",
 "Immunodeficiency means that part of the immune system is missing or works less well. In primary immunodeficiency, the problem originates in the immune system itself, often because of a genetic change. In acquired immunodeficiency, another factor, such as HIV infection or chemotherapy, weakens immune function.",
 "A person with an immunodeficiency gets more infections, and they can be more serious.",
 "Age at diagnosis alone cannot distinguish the two. A primary immunodeficiency can first be recognised in adulthood.", "Which type is a person born with the cause of? Which type can a virus cause?");
written("so-immune-targets", "3.2.1", "core", 3, "outline", "What the immune system attacks",
 "State what the immune system responds to in an allergy, in an autoimmune disease and in transplant rejection.",
 [["Allergy: a substance that is usually harmless, such as pollen.", ["an allergen", "a harmless antigen"], ["a pathogen", "food (without saying that it is harmless)"]],
  ["Autoimmune disease: the body’s own cells or tissues.", ["the person’s own antigens"], ["the immune system", "the body (without saying own cells)"]],
  ["Transplant rejection: the donor’s tissue.", ["antigens on the cells of the donor organ"], ["the operation", "the medicine"]]],
 "one for each.",
 "In an allergy, the immune system responds to a substance that is usually harmless, such as pollen. In an autoimmune disease, it responds to the body’s own cells. In transplant rejection, it responds to the donor’s tissue.",
 "In all three, the immune response itself causes the harm.",
 "An allergy is not an infection. The substance that starts it is harmless to most people.", "In each case, ask: where does the antigen come from?");

/* ---------- 4.2.1 Groups requiring monitoring ---------- */
written("so-why-screen-group", "4.2.1", "core", 2, "outline", "Screening one group",
 "A screening programme invites only one group of people, such as men aged 65. Outline two reasons for screening a group and not everyone.",
 [["The people in this group have a higher risk of the condition.", ["the condition is more common in this group"], ["they are older", "they are ill"]],
  ["The condition can be found early, before there are symptoms, so treatment works better.", ["early treatment is more successful"], ["to find out if they have it"]],
  ["Screening people at low risk costs money and finds very few cases.", ["fewer people have tests that they do not need", "there are fewer false positive results"], ["it is cheaper (without a reason)"]]],
 "any two of these reasons.",
 "The people in this group have a higher risk of the condition. The condition can be found early, before there are symptoms, so treatment works better.",
 "Screening tests people who feel well. It is most useful where the condition is more common.",
 "Screening does not prevent the condition. It finds it early.", "Why would a test find more cases in one group than in another? Why does finding a condition early help?");
written("so-percentile", "4.2.1.growth", "core", 2, "outline", "Reading a growth chart",
 "A child’s weight is on the 50th percentile at each check for two years. State what the 50th percentile means, and what this pattern shows.",
 [["Half of the children of the same age weigh less than this child.", ["the child’s weight is in the middle for their age", "half weigh more"], ["the child is 50% of the right weight", "the child weighs 50 kg"]],
  ["The child is growing steadily.", ["the child’s growth is following the expected line"], ["the child is healthy", "the child is not growing"]]],
 "one for the meaning and one for the pattern.",
 "Half of the children of the same age weigh less than this child. The child is following the same line, so the child is growing steadily.",
 "A child who follows one line is growing steadily, even if the line is a low one.",
 "The 50th percentile is not half of the correct weight. It is the middle of the range for that age.", "Out of 100 children of the same age, how many would weigh less? What does staying on one line show?");

/* ---------- 4.2.2 Methods of monitoring ---------- */
written("so-monitoring-meaning", "4.2.2.choosing", "core", 2, "outline", "What monitoring is for",
 "State what is meant by monitoring. State one benefit of regular monitoring for a person who has a long-term condition.",
 [["Monitoring: repeating a measurement over time to see if a condition changes.", ["checking the same thing again at intervals"], ["measuring something", "a test"]],
  ["Benefit: a change is found early, so the treatment can be adjusted.", ["complications can be prevented", "the person can see whether the treatment is working"], ["it keeps them healthy", "it helps the doctor"]]],
 "one for the meaning and one for a benefit.",
 "Monitoring means repeating a measurement over time to see if a condition changes. A benefit is that a change is found early, so the treatment can be adjusted.",
 "One measurement gives a result. Monitoring gives a pattern.",
 "A single test is not monitoring. Monitoring means that the measurement is repeated.", "What is the difference between one blood pressure reading and a reading every week?");
written("so-reagent-strip", "4.2.2", "core", 2, "outline", "Reagent strips",
 "A reagent strip changes colour when it is dipped in urine. Outline one advantage and one disadvantage of reagent strips for monitoring.",
 [["Advantage: the result is quick.", ["a person can use them at home", "they are cheap", "no laboratory is needed"], ["they are easy", "they are good"]],
  ["Disadvantage: the colour is judged by eye, so the result is less accurate.", ["the result is a range and not an exact value", "people may judge the colour differently"], ["they can be wrong (without a reason)"]]],
 "one for an advantage and one for a disadvantage.",
 "An advantage is that the result is quick. A disadvantage is that the colour is judged by eye, so the result is less accurate.",
 "A reagent strip is useful for a first check. A laboratory test gives an exact value.",
 "‘They can be wrong’ needs a reason, such as judging the colour by eye.", "How long does a strip take? How does the person decide what the result is?");
written("so-scoring-systems", "4.2.2", "core", 2, "outline", "Two scoring systems",
 "State the condition that each scoring system is used to monitor: DAS28 and UPDRS.",
 [["DAS28: rheumatoid arthritis.", ["disease activity in rheumatoid arthritis"], ["arthritis (without rheumatoid)", "diabetes"]],
  ["UPDRS: Parkinson’s disease.", ["Parkinson’s"], ["dementia", "a brain disease"]]],
 "one for each scoring system.",
 "DAS28 is used to monitor rheumatoid arthritis. UPDRS is used to monitor Parkinson’s disease.",
 "A clinical scoring system turns signs and symptoms into a number, so that scores can be compared over time.",
 "DAS28 is for rheumatoid arthritis, not for every type of arthritis.", "The ‘P’ and ‘D’ in UPDRS stand for the name of a disease. The ‘28’ in DAS28 is a number of joints.");

/* ---------- 5.1.2 The process of analytics ---------- */
written("so-analytics-types", "a5", "core", 4, "outline", "Four types of analytics",
 "State what each type of analytics tells a health team: descriptive, diagnostic, predictive and prescriptive.",
 [["Descriptive: what happened.", ["it summarises what has happened"], ["it describes the data (without saying what the team learns)"]],
  ["Diagnostic: why it happened.", ["it looks for possible reasons"], ["it diagnoses a patient"]],
  ["Predictive: what may happen next.", ["it estimates what is likely to happen"], ["what will happen for certain"]],
  ["Prescriptive: what action to take.", ["it suggests what to do"], ["which medicine to prescribe"]]],
 "one for each type.",
 "Descriptive analytics tells the team what happened. Diagnostic analytics tells them why it happened. Predictive analytics tells them what may happen next. Prescriptive analytics suggests what action to take.",
 "The four types go in order from the past, to the reasons, to the future, to a decision.",
 "A prediction is an estimate. It does not say what will happen for certain.", "Put the four questions in order: what happened, why, what next, what should we do?", { section: "5.1.2", area: 5 });
})();
