/* F170: exam-style short answers (24 December 2026).
   The four F170 papers read (sample, practice, January 2026, June 2026) have 130 parts, each worth 1 to 4 marks. "Outline" and "State" are the
   most common command words, but the bank's written questions mostly asked students to "Explain". This file adds the missing forms:
   outline and state, linked functions, mistakes in a method, sentences to complete, and calculations whose working earns marks.
   All contexts and numbers are our own: see docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md.
   tariff: marks, shown as a tag. tariffNote: how the marks are shared. listTitle: the row on #challenge/f170/short-answers.
   listGroup: outline | describe | sentences | calculate. working: one line for each mark. gaps + extras: complete-the-sentence questions.
   Hints and sentence starters: scaffolds-f170-f171.js. Load after exam-unit-depth.js and before mark-notes.js. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions)) return;
var byId = {};
bank.questions.forEach(function (q) { byId[q.id] = q; });
/* The same builders make the F171 set (f171-short-answers.js). */
function kit(unit) {
function add(id, catchup, type, level, tariff, group, title, stem, more) {
 var section = catchup.split(".").filter(function (p) { return /^\d+$/.test(p); }).join("."), key = "sa-" + unit + "-" + id;
 if (byId[key]) return;
 bank.questions.push(byId[key] = Object.assign({ id: key, unit: unit, area: +section.charAt(0), section: section, catchup: catchup, type: type, level: level,
  tariff: tariff, listGroup: group, listTitle: title, stem: stem }, more));
}
/* points: [marking point, [answers to accept], [not enough on its own]] */
function written(id, catchup, level, tariff, group, title, stem, points, note, model, explain, misconception, hintCue, more) {
 add(id, catchup, "written", level, tariff, group, title, stem, Object.assign({ markPoints: points.map(function (p) { return p[0]; }),
  markNotes: points.map(function (p) { return { accept: p[1], notEnough: p[2] }; }), tariffNote: note, model: model, explain: explain, misconception: misconception, hintCue: hintCue }, more));
}
function sentences(id, catchup, title, stem, pairs, extras, explain, misconception, hintCue) {
 add(id, catchup, "match", "core", pairs.length, "sentences", title, stem, { gaps: true, pairs: pairs, extras: extras,
  model: pairs.map(function (p) { return p[0].replace("____", p[1]); }).join(" "), explain: explain, misconception: misconception, hintCue: hintCue });
}
function calculate(id, catchup, level, title, stem, correct, unit, working, feedback, explain, misconception, hintCue, more) {
 add(id, catchup, "number", level, working.length, "calculate", title, stem, Object.assign({ correct: correct, answerUnit: unit, tolerance: 1e-6, model: String(correct) + (unit ? " " + unit : ""),
  working: working, explain: explain, numberFeedback: feedback, safeNumberFeedback: feedback.map(function (_, i) { return i; }), misconception: misconception, hintCue: hintCue }, more));
}
return { add: add, written: written, sentences: sentences, calculate: calculate };
}
window.KeystoneShortAnswerKit = kit;
var made = kit("f170"), written = made.written, sentences = made.sentences, calculate = made.calculate;

/* ---------- State and outline ---------- */
written("two-tissue-section", "1.2.2", "apply", 3, "outline", "Two tissues in a section",
 "This section passes through two tubes in the neck. Identify the tissues at A and B. Describe one visible feature that supports your identification of B.",
 [["A is cartilage.", ["hyaline cartilage"], ["trachea (an organ)", "connective tissue alone"]],
  ["B is epithelium.", ["epithelial tissue", "stratified squamous epithelium"], ["oesophagus (an organ)"]],
  ["At B a continuous layer follows the folds along the edge of the lumen.", ["a sheet of tissue lines the inner surface", "the lining can be traced around the opening"], ["it is purple", "it is folded (without identifying what the fold borders)"]]],
 "one for each tissue and one for visible evidence at B.",
 "A is cartilage in the wall of the trachea. B is epithelium: its continuous layer follows the folded inner surface of the oesophagus.",
 "Follow B along the border of the open space. The thicker tissue outside that lining belongs to another layer of the same organ.",
 "The name of a tube identifies the organ. The question asks which tissue its pointer touches.",
 "Trace the edge of the opening at B.", {
  figure: {src:"/assets/own-photos/trachea-and-oesophagus-section.webp", width:960, height:1280,
   alt:"Cross-section of two tubes. A points to a curved band containing many small pale spaces. B points to a darker layer following a folded opening on the right. C points farther out in the thick wall.",
   credit:"Author’s own photograph", source:"/terms/", licenceName:"Site terms", licence:"/terms/", adaptation:"Lettered section."}
 });
written("oocyte-transport", "3.3.1", "core", 3, "describe", "Oocyte transport",
 "Describe the route of an oocyte after ovulation. Identify where fertilisation usually occurs and where the resulting embryo can implant.",
 [["The ovary releases the oocyte, which enters an oviduct.", ["from the ovary into a fallopian tube"], ["the ovary releases it into the uterus"]],
  ["Fertilisation usually occurs in the oviduct.", ["sperm and egg usually meet in a uterine tube"], ["in the ovary"]],
  ["The embryo travels to the uterus and can implant in its lining.", ["implantation in the endometrium"], ["fertilisation and implantation happen in the same place"]]],
 "one for the route after release, one for the usual fertilisation site and one for the implantation site.",
 "The oocyte leaves the ovary and enters an oviduct. It can be fertilised there. The developing embryo then travels to the uterus and can implant in the uterine lining.",
 "Keep track of what is moving: fertilisation changes the oocyte into a zygote, which begins dividing.",
 "The ovary releases the oocyte. The uterus is the usual site of implantation.", "Trace the journey in time order.");
written("reproductive-section", "3.3.1", "apply", 2, "outline", "Identify tissue in a micrograph",
 "This section is from a reproductive organ of a rhesus monkey. Identify the organ and describe one visible feature that supports your answer.",
 [["Ovary.", ["ovarian tissue", "ovarian cortex"], ["female reproductive system"]],
  ["A large cell is surrounded by a ring of smaller cells.", ["an oocyte surrounded by follicle cells", "follicles with a large central cell"], ["round shapes", "purple stain"]]],
 "one for the organ and one for a distinguishing feature.",
 "This is an ovary. At the upper left, one large cell sits inside a ring of much smaller cells. Together these form a follicle.",
 "Look inside a round profile. The centre contains a cell with a visible nucleus. A gland cut across can also look round, but its centre is a lumen.",
 "Shape alone is insufficient to distinguish a follicle from a gland.",
 "Compare the centre and the edge of one round profile.", {
  figure: {src:"/assets/catchup-photos/ovary-follicles-rhesus-monkey.webp", width:960, height:720,
   alt:"Stained section. At the upper left a large pale cell with a visible nucleus is encircled by several rows of smaller, darker cells. Similar profiles lie below.",
   credit:"Tulemo", source:"https://commons.wikimedia.org/wiki/File:Ovarian_cortex_in_a_rhesus_monkey.jpg",
   licenceName:"CC BY-SA 4.0", licence:"https://creativecommons.org/licenses/by-sa/4.0/", adaptation:"Resized and converted to WebP."}
 });
written("muscle-compare", "1.1.1.muscle", "apply", 2, "outline", "Cardiac and skeletal muscle",
 "Compare cardiac muscle with skeletal muscle. Outline one similarity and one difference.",
 [["Similarity: both have a striped (striated) pattern.", ["both have contractile filaments in a regular arrangement", "both contract"], ["both are muscles"]],
  ["Difference: cardiac muscle is only in the heart, but skeletal muscle is attached to bones.", ["a tendon attaches skeletal muscle to bone"], ["cardiac muscle is in the heart (without comparing)"]],
  ["Difference: cardiac muscle contracts without conscious control, but we can control skeletal muscle.", ["cardiac is involuntary and skeletal is voluntary", "cardiac cells are branched, but skeletal fibres are not"], ["one is voluntary (without saying which)"]]],
 "one for a similarity and one for a difference.",
 "Both cardiac muscle and skeletal muscle are striated. Cardiac muscle contracts without conscious control, but skeletal muscle is under conscious control.",
 "A difference needs both sides. Use ‘but’ or ‘whereas’ to say something about each muscle.",
 "Many students give a difference and forget the similarity. Each one earns its own mark.", "What can you see in both under a microscope? Which one can you choose to move?", { mustInclude: [0] });
written("dna-compare", "4.1.1", "apply", 2, "outline", "DNA in bacteria and in human cells",
 "Outline two differences between the DNA in a bacterium and the DNA in a human cell.",
 [["Bacterial DNA is in the cytoplasm, but most human DNA is in the nucleus.", ["bacteria have no nucleus around their DNA"], ["bacteria have no nucleus (without mentioning DNA)"]],
  ["The main DNA in a bacterium is one loop, but human DNA is in 46 linear chromosomes.", ["circular DNA compared with linear chromosomes"], ["bacteria have less DNA"]],
  ["Bacteria can also have small loops of DNA called plasmids, but human cells do not.", ["plasmids are only in the bacterium"], ["bacteria have plasmids (without comparing)"]]],
 "any two of these differences.",
 "The DNA in a bacterium is in the cytoplasm, but most of the DNA in a human cell is in the nucleus. A bacterium’s main DNA is a loop, but human DNA is in linear chromosomes.",
 "The question is about DNA, so other differences, such as a cell wall, earn nothing here.",
 "Read the noun in the question. ‘Differences in the DNA’ is not the same as ‘differences between the cells’.", "Think about where the DNA is, and what shape it is.");
written("bone-connective", "1.2.2.nervousblood", "apply", 2, "outline", "Why bone is a connective tissue",
 "Outline two features of bone that show it is a type of connective tissue.",
 [["It has cells (osteocytes) inside a matrix.", ["cells with an extracellular matrix around them"], ["it has cells"]],
  ["Its matrix contains fibres, such as collagen.", ["collagen fibres"], ["it is strong"]],
  ["Its matrix contains calcium, which is what makes it a special type.", ["a calcified matrix"], ["it is hard", "it contains calcium (without mentioning the matrix)"]]],
 "any two of these features.",
 "Bone has cells called osteocytes inside a matrix. The matrix contains collagen fibres.",
 "Osteocytes sit in a matrix containing collagen fibres. Deposits of calcium salts make the matrix hard.",
 "‘It is strong’ and ‘it helps us to move’ are functions. The question asks for features of the tissue.", "What is between the cells in bone? What does it contain?");
written("hrt-symptoms", "3.3.3", "core", 2, "outline", "Symptoms that HRT can reduce",
 "State two symptoms of the menopause that hormone replacement therapy (HRT) can reduce.",
 [["Hot flushes.", ["feeling suddenly hot"], ["temperature"]],
  ["Night sweats, or poor sleep.", ["tiredness caused by poor sleep", "difficulty sleeping"], ["sweating (without saying when)"]],
  ["Low mood or anxiety.", ["mood swings"], ["feeling bad"]],
  ["Vaginal dryness.", ["pain during sex"], ["dryness"]]],
 "any two of these symptoms.",
 "Hot flushes and night sweats.", "‘State’ needs a short answer. You do not need to explain how HRT works.",
 "Hormone names, such as oestrogen, are not symptoms.", "A symptom is something the person feels.");
written("skeleton-functions", "2.1.2.bonemuscle", "apply", 2, "outline", "What the skeleton does",
 "Muscles pull on bones to move the body. Outline two other functions of bones.",
 [["They support the body.", ["they hold the body upright", "they give the body its shape"], ["they are strong"]],
  ["They protect organs, for example the ribs protect the lungs.", ["the skull protects the brain"], ["protection (without saying what is protected)"]],
  ["Red bone marrow makes blood cells.", ["red blood cells, white blood cells and platelets are made in bone marrow"], ["bones contain marrow"]],
  ["They store calcium.", ["calcium can move between bone and blood"], ["they contain calcium"]]],
 "any two of these functions.",
 "Bones protect organs. For example, the ribs protect the lungs. The red marrow inside some bones makes blood cells.",
 "The question already gives movement, so movement cannot earn a mark.",
 "Information that is already in the question does not earn a mark.", "What is inside some bones? What do the skull and the ribs surround?");

/* ---------- Describe and explain ---------- */
written("insulin-organelles", "1.1.3", "apply", 3, "describe", "Two organelles working together",
 "A cell in the pancreas makes insulin, which is a protein. Describe how the functions of its rough endoplasmic reticulum (RER) and its mitochondria are linked.",
 [["Ribosomes on the RER make (synthesise) the protein.", ["protein synthesis happens on the RER"], ["the RER transports protein"]],
  ["Mitochondria release energy (ATP) by aerobic respiration.", ["ATP is made in aerobic respiration"], ["mitochondria produce or make energy"]],
  ["The link: protein synthesis on the RER needs this energy (ATP).", ["the RER uses the ATP to make insulin"], ["they work together", "both are needed"]]],
 "one for each function and one for the link.",
 "Ribosomes on the RER synthesise insulin. Mitochondria release energy, as ATP, by aerobic respiration. The RER needs this ATP to synthesise the insulin.",
 "When a question asks how two things are linked, one sentence must join them: ‘this is used for …’.",
 "Mitochondria release energy. Do not write that they ‘produce’ or ‘create’ energy.", "Write one sentence for each organelle. Then write one sentence that joins them.");
written("smooth-muscle-places", "1.1.1.muscle", "apply", 3, "describe", "What smooth muscle does",
 "Smooth muscle is found in the walls of the small intestine, arteries and oviducts. Outline what it does in each place.",
 [["Small intestine: it contracts in waves (peristalsis) to move food along.", ["it pushes food along the intestine"], ["it helps digestion"]],
  ["Arteries: it contracts or relaxes to change the width of the artery, which controls the flow of blood.", ["it narrows or widens the artery"], ["it pumps the blood"]],
  ["Oviducts: it contracts to help move the egg towards the uterus.", ["it moves the ovum or the embryo"], ["it helps reproduction"]]],
 "one for each place.",
 "In the small intestine, smooth muscle contracts in waves to move food along. In an artery, it contracts or relaxes to change the width of the artery, which controls the flow of blood. In an oviduct, it contracts to help move the egg towards the uterus.",
 "Smooth muscle is in the walls of tubes. In each place, say what moves or changes.",
 "Smooth muscle in arteries does not pump blood. The heart does that.", "What is inside each tube? What does the muscle do to it?");
written("one-heartbeat", "2.1.2", "apply", 4, "describe", "How one heartbeat is started",
 "Describe how the electrical impulse for one heartbeat starts and spreads through the heart.",
 [["The impulse starts at the sinoatrial node (SAN).", ["the SAN is the pacemaker"], ["the brain sends the impulse"]],
  ["It spreads across the atria, so the atria contract.", ["a wave of excitation crosses the atria"], ["the heart contracts"]],
  ["It is delayed for a short time at the atrioventricular node (AVN).", ["the delay lets the atria empty first"], ["it reaches the AVN"]],
  ["The bundle of His and Purkinje fibres carry it to the ventricles, so the ventricles contract.", ["Purkinje fibres carry the impulse through the ventricle walls"], ["it goes to the ventricles (without saying how)"]]],
 "one for each step.",
 "The impulse starts at the sinoatrial node (SAN). It spreads across the atria, so they contract. It is delayed for a short time at the atrioventricular node (AVN), so that the atria can empty. The bundle of His and Purkinje fibres then carry it to the ventricles, which contract.",
 "‘Describe’ asks for what happens, in the correct order.",
 "The SAN starts each heartbeat. Nerves from the brain only make it faster or slower.", "Follow the impulse from the top of the heart to the bottom.");
written("cell-division-bacteria", "4.1.4", "apply", 3, "describe", "How a bacterium divides",
 "In warm milk, some bacteria can divide every 20 minutes. Describe what happens inside one bacterium when it divides into two.",
 [["The loop of DNA is copied (replicated).", ["plasmids may be copied too"], ["the DNA divides"]],
  ["The cell gets longer, and one copy of the DNA moves to each end.", ["the two copies of the DNA separate"], ["the cell grows"]],
  ["The cytoplasm divides, and a new cell membrane and cell wall form, to give two cells.", ["the cell splits into two daughter cells with the same DNA"], ["it splits in half (without mentioning the cytoplasm or the wall)"]]],
 "one for each step.",
 "The loop of DNA is copied. The cell gets longer, and one copy moves to each end. The cytoplasm divides, and a new cell membrane and cell wall form. This gives two cells with the same DNA.",
 "The process is called binary fission. The step that students most often leave out is the division of the cytoplasm.",
 "Bacteria have no nucleus, so do not describe a nucleus dividing.", "What has to be copied first? What has to divide last?");
written("virus-cycle", "4.1.5", "apply", 3, "describe", "How a virus makes more viruses",
 "A cold virus reaches a cell in the lining of the nose. Describe how it causes many new viruses to be made and released.",
 [["The virus attaches to the cell, and its genetic material enters.", ["its DNA or RNA enters the host cell"], ["the virus attacks the cell"]],
  ["The host cell copies the genetic material and makes viral proteins, using its own ribosomes.", ["the virus uses the cell to replicate"], ["the virus reproduces"]],
  ["New viruses are assembled and leave the cell, for example when it bursts.", ["the new viruses infect other cells"], ["the virus spreads"]]],
 "one for each stage: entry, copying and release.",
 "The virus attaches to the cell and its genetic material enters. The host cell copies this genetic material and makes viral proteins on its own ribosomes. New viruses are assembled. They leave the cell, for example when it bursts, and can infect other cells.",
 "Plan the answer in three stages: in, copy, out.",
 "A virus does not divide. It cannot copy itself without the ribosomes and other parts of a host cell.", "Think of three stages: how it gets in, what the cell makes, and how the new viruses get out.");
written("later-pregnancy", "3.3.3.pregnancy", "apply", 3, "describe", "Pregnancy later in life",
 "The table shows how many couples in each age group are expecting a baby within a year of trying.\n\nDescribe and explain the trend. Then state one possible advantage of having a baby later in life.",
 [["The percentage falls as age increases, from 92% to 57%.", ["a trend with two figures from the table"], ["it goes down (without figures)"]],
  ["Fewer follicles remain in the ovaries, or errors in chromosome separation in eggs become more common.", ["fewer eggs are left", "more eggs have the wrong number of chromosomes"], ["she is older", "the body is weaker"]],
  ["Advantage: for example, the parents may have more support, a settled home or finished training.", ["any benefit that fits the parents’ circumstances"], ["they are more mature (without a reason)"]]],
 "one for the trend with figures, one for a reason and one for an advantage.",
 "The percentage falls as age increases, from 92% at 19 to 26 to 57% at 40 to 44. This is because fewer follicles remain in the ovaries. One advantage of waiting is that the parents may have finished their training, so they can afford more help.",
 "Use figures to describe the trend. Then answer the other two parts.",
 "This question has three parts. Count the parts before you start, so that you do not miss one.", "Which two figures show the trend best? What happens to the number of follicles with age?",
 { evidenceTable: { caption: "Couples expecting a baby within a year (example data)", columns: ["Age of the woman (years)", "Percentage of couples"], rows: [["19 to 26", "92%"], ["27 to 34", "86%"], ["35 to 39", "81%"], ["40 to 44", "57%"]] } });
written("method-mistakes", "4.1.4.cultures", "apply", 4, "describe", "Mistakes in a method",
 "The notes show how a student moves bacteria from a broth to an agar plate.\n\nIdentify two mistakes in her method. For each one, explain why it is a problem.",
 [["She wipes the bench with water. Water does not kill microbes, so they could get into the culture.", ["she should use disinfectant", "the bench is not sterile"], ["the bench is dirty"]],
  ["She does not let the loop cool. The hot loop kills the bacteria in the broth.", ["she should let the loop cool first"], ["the loop is hot (without a result)"]],
  ["She leaves the lid off. Microbes from the air can land on the agar.", ["she should lift the lid only a little"], ["it is not safe"]],
  ["She tapes the lid all the way round. This stops oxygen getting in, so harmful bacteria that do not need oxygen could grow.", ["she should tape it in a few places"], ["the lid is taped wrongly"]]],
 "two for each mistake: one for the mistake and one for the reason. You need two mistakes.",
 "She wipes the bench with warm water. This is a problem because water does not kill microbes, so they could get into the culture. She also puts the hot loop straight into the broth. This is a problem because the heat kills the bacteria that she wants to grow.",
 "Copying a step from the method is not enough. Say what would go wrong.",
 "For 4 marks you need two mistakes and two reasons, not four mistakes.", "Check each step: does it keep microbes out of the culture, and does it keep the bacteria alive?",
 { needPoints: 2, caseNotes: ["She wipes the bench with warm water.", "She heats the metal loop until it glows, then puts it straight into the broth.", "She takes the lid off the plate and leaves it on the bench while she streaks the agar.", "She puts the lid back on and tapes it all the way round."] });

/* ---------- Complete the sentences ---------- */
sentences("gap-glucose", "3.1.1", "Controlling blood glucose", "Complete the sentences about what happens after a meal. You do not need every word.",
 [["The blood glucose level rises, so the ____ releases insulin.", "pancreas"], ["Cells take up more glucose, and the liver changes some of it into ____.", "glycogen"], ["The blood glucose level then ____.", "falls"]],
 ["glucagon", "kidney", "rises"], "A high blood glucose level is the signal for insulin. Glycogen is a store of glucose.",
 "Glycogen is a store of glucose. Glucagon is a hormone. The two words look alike, so check the spelling.", "Which organ makes insulin? What is glucose stored as?");
sentences("gap-spinal-cord", "3.2.2.cord", "The spinal cord", "Complete the sentences about the spinal cord. You do not need every word.",
 [["The region in the middle, shaped like an H, is the ____.", "grey matter"], ["Axons with a myelin sheath are found in the ____.", "white matter"], ["The small space in the centre is the ____.", "central canal"], ["Three layers called the ____ protect the cord.", "meninges"]],
 ["ventricles", "cerebellum"], "Myelin makes the white matter look pale. Cell bodies are in the grey matter.",
 "The ventricles are spaces in the brain. The space in the spinal cord is the central canal.", "Myelin is pale. Which region would it be in?");
sentences("gap-fungi", "4.1.2", "How fungi grow and feed", "Complete the sentences about fungi. You do not need every word.",
 [["Many fungi grow as thin threads called ____.", "hyphae"], ["A network of these threads is called a ____.", "mycelium"], ["The threads release ____, which digest food outside the fungus.", "enzymes"], ["Fungi can spread to new places by releasing ____.", "spores"]],
 ["antibodies", "plasmids"], "A fungus digests its food outside its cells and then absorbs the products.",
 "One thread is a hypha. The whole network is a mycelium.", "Which word means one thread, and which means the whole network?");

/* ---------- Calculate ---------- */
calculate("sphere-volume", "1.1.2.units", "apply", "The volume of a cell", "A white blood cell is a sphere with a diameter of 12 µm.\n\nVolume = ⟦4|3⟧ × π × r³\n\nUse π = 3.14 to calculate the volume. Give your answer to the nearest whole number.",
 904, "µm³", ["Radius = half of 12 µm = 6 µm", "r³ = 6 × 6 × 6 = 216", "⟦4|3⟧ × 3.14 × 216 = 904 µm³"],
 [[7235, "This uses the diameter, 12. The equation needs the radius."], [7234.56, "This uses the diameter, 12. The equation needs the radius."], [151, "This uses 6 × 6. The equation has r³, so use 6 × 6 × 6."], [150.72, "This uses 6 × 6. The equation has r³, so use 6 × 6 × 6."], [678, "This leaves out ⟦4|3⟧."], [678.24, "This leaves out ⟦4|3⟧."]],
 "Halve the diameter first. If you use the π button on a calculator you get 905, which is also accepted.", "The equation uses the radius, not the diameter.", "Halve the diameter first. Then multiply the radius by itself three times.", { tolerance: 1 });
calculate("surface-ratio", "1.1.2.units", "apply", "A surface area to volume ratio", "A round bacterium has a diameter of 2 µm.\n\nSurface area = 4 × π × r²\n\nVolume = ⟦4|3⟧ × π × r³\n\nUse π = 3.14. Find the ratio of surface area to volume, and write the missing number: ___ : 1",
 3, "", ["Surface area = 4 × 3.14 × 1 × 1 = 12.56 µm²", "Volume = ⟦4|3⟧ × 3.14 × 1 × 1 × 1 = 4.19 µm³", "⟦12.56|4.19⟧ = 3, so the ratio is 3 : 1"],
 [[1.5, "This uses the diameter, 2. The equations need the radius."], [0.33, "This divides the volume by the surface area. Divide the surface area by the volume."], [12.56, "This is the surface area. Now divide it by the volume."], [4.19, "This is the volume. Divide the surface area by it."]],
 "Halve the diameter first. The ratio is large because a bacterium is very small.", "‘Surface area to volume’ means surface area divided by volume.", "What is the radius? Calculate both values before you divide.", { tolerance: 0.02 });
calculate("hand-gel-percentage", "4.1.4.cultures", "apply", "A percentage decrease", "A student presses her fingers on agar before and after using hand gel. Before, 250 colonies grow. After, 40 colonies grow. Calculate the percentage decrease.",
 84, "%", ["Decrease = 250 − 40 = 210", "Percentage decrease = ⟦210|250⟧ × 100% = 84%"],
 [[16, "This is the percentage that remains. Find the decrease first."], [525, "This divides by 40. Divide by the starting number, 250."], [210, "This is the decrease in colonies. Change it into a percentage of 250."], [0.84, "This is a decimal. Multiply by 100%."]],
 "Always divide by the starting number.", "Divide the change by the starting number, not by the final number.", "How many fewer colonies are there? What fraction of 250 is that?");
calculate("growth-rate", "4.1.4", "apply", "A rate of growth", "In the log phase, the number of bacteria in a flask rises from 3,000 to 48,000 in 90 minutes. Calculate the mean rate of increase in bacteria per minute.",
 500, "bacteria per minute", ["Increase = 48,000 − 3,000 = 45,000", "Rate = ⟦45,000|90⟧ = 500 bacteria per minute"],
 [[533, "This divides 48,000 by 90. Find the increase first."], [45000, "This is the increase. Divide it by the time."], [30000, "This is the rate for each hour. The question asks for each minute."], [0.002, "This divides the time by the increase. Divide the increase by the time."]],
 "A rate is a change divided by the time it takes.", "Find the change first. Do not divide the final number by the time.", "How many more bacteria are there at the end? How long did this take?");
calculate("drawing-scale", "1.1.2", "apply", "The magnification of a diagram", "In a textbook diagram a kidney is 44 mm long. The real kidney is 11 cm long.\n\nMagnification = ⟦image size|actual size⟧\n\nCalculate the magnification.",
 0.4, "×", ["Same unit: 11 cm = 110 mm", "Magnification = ⟦44|110⟧ = × 0.4"],
 [[4, "The units are different. Change 11 cm into mm first."], [2.5, "This divides the actual size by the image size."], [0.04, "Check the conversion: 1 cm = 10 mm, so 11 cm = 110 mm."], [40, "Check the conversion: 1 cm = 10 mm."]],
 "The diagram is smaller than the real kidney, so the magnification is less than 1.", "A magnification can be less than 1 when the drawing is smaller than the real object.", "Put both lengths in mm before you divide.");

/* Scenario flashcards moved into written questions (31 December 2026). */
written("culture-fair-test", "1.2.3", "apply", 3, "describe", "A test on cultured cells",
 "A cell culture given a new substance grows more slowly than an untreated one. It was also kept colder. Explain why this does not show that the substance slowed growth, and describe a better test.",
 [["Temperature also affects the rate of growth, so the lower temperature could have caused the slower growth.", ["there are two differences between the cultures"], ["the test is unfair (with no reason)"]],
  ["Keep both cultures at the same temperature, with all other conditions the same.", ["control the temperature and the nutrients"], ["repeat it (without controlling temperature)"]],
  ["The only difference between the cultures should be whether the substance is added.", ["change one variable only"], ["use more substance"]]],
 "one for the problem and two for the improvement.",
 "The treated culture was colder, and that alone could slow growth. Both cultures should be kept at the same temperature with the same nutrients. Only the substance should be different.",
 "A fair comparison changes one thing at a time.",
 "A difference between two cultures does not show which condition caused it.",
 "How many things are different between the two cultures?");
written("heart-rate-two-settings", "2.1.1", "core", 2, "outline", "One measurement, two purposes",
 "A wellbeing clinic and a sports team both measure heart rate during exercise. Outline a different purpose for each.",
 [["The clinic uses it to plan safe and suitable activity for a person's health.", ["to support health or recovery"], ["to see the heart rate"]],
  ["The sports team uses it to check or change training so that performance improves.", ["to monitor fitness for competition"], ["to see the heart rate"]]],
 "one for each purpose.",
 "The clinic uses heart rate to plan activity that is safe for the person's health. The sports team uses it to adjust training and improve performance.",
 "The measurement is the same. The reason for taking it is different.",
 "Saying that both places ‘check the heart’ does not give two purposes.",
 "What is each place trying to achieve?");
written("falling-lung-function", "2.1.1", "apply", 3, "describe", "Falling lung function",
 "A man’s lung function results fall over several visits. Explain how a clinical physiologist can help the care team, and why the results alone do not show the cause.",
 [["The physiologist carries out the test in the same way each time and compares the results.", ["reliable repeated measurements show a trend"], ["the physiologist does a test"]],
  ["The physiologist shares the trend with the care team, to help them decide on more checks or treatment.", ["report the change to the doctor"], ["the physiologist treats the man"]],
  ["Several different lung conditions can lower lung function, so more information is needed.", ["a fall can have more than one cause"], ["the test is wrong"]]],
 "one for measuring, one for sharing and one for the limit.",
 "The physiologist measures his lung function in the same way at each visit and reports the fall to the care team. Several conditions can cause a fall, so his symptoms and other tests are also needed.",
 "A trend shows that something has changed. It does not show why.",
 "A fall in the results is not a diagnosis.",
 "Could two different lung conditions give the same results?");

/* Questions that were already in the bank, in the same style and with one point for each mark, join the list. */
var existing = {
 "f170-ultrasound-benefit-limit": [2, "outline", "Ultrasound: a benefit and a limitation"],
 "lp-f170-lymph-three-functions": [3, "outline", "Functions of the lymphatic system"],
 "f170-nervous-hormonal-compare": [3, "outline", "Nervous and hormonal control"],
 "f170-inspiration-sequence": [3, "describe", "How we breathe in"],
 "f170-kidney-glucose-urine": [2, "describe", "Why urine contains no glucose"],
 "f170-bp-reading-explain": [3, "describe", "What a blood pressure reading shows"],
 "ep-f170-units-times": [3, "calculate", "How many times larger?", ["14 µm = 14 × 1000 = 14,000 nm", "Divide the larger size by the smaller size", "⟦14,000|28⟧ = 500 times"]],
 "lp-f170-ecg-exercise-trace": [2, "calculate", "Heart rate from an ECG", ["8 beats in 4 seconds", "⟦8|4⟧ × 60 = 120 beats per minute"]]
};
Object.keys(existing).forEach(function (id) {
 var q = byId[id], e = existing[id];
 if (!q || (q.markPoints && q.markPoints.length !== e[0])) return;
 q.tariff = e[0]; q.listGroup = e[1]; q.listTitle = e[2];
 if (q.markPoints) q.tariffNote = "one for each point.";
 if (e[3]) q.working = e[3];
});

/* Marks for the older written questions on cells and organisation (topic 1). The marks are ours, not OCR's.
   They are marked unlisted, so the 1- to 4-mark page does not grow. */
var shares = {
 "lp-f170-plasma-carry": "one for one substance, one for two more, one for the reason."
};
[
 "cell-s-phase",
 "cell-organoid",
 "visual-f170-airway-block",
 "f170-gamete-contributions",
 "f170-lysosome-evidence",
 "f170-vesicle-directions",
 "f170-tubule-liver-evidence",
 "f170-fractionation-transfer",
 "f170-organelle-export-evidence",
 "f170-cheek-organelle-evidence",
 "xp-f170-1-1-1",
 "xp-f170-1-1-4",
 "xp-f170-1-1-5",
 "xp-f170-1-2-1",
 "xp-f170-1-2-2",
 "lp-f170-dihybrid-one-carrier",
 "lp-f170-two-meters",
 "lp-f170-nucleolus-rough-link",
 "lp-f170-endo-two-pieces",
 "lp-f170-rod-features",
 "lp-f170-chloroplast-origin",
 "lp-f170-stomach-mucus",
 "lp-f170-debris-count",
 "lp-f170-mtdna-explain",
 "lp-f170-graft-antigens",
 "lp-f170-plasma-carry",
 "f170-stem-culture-source",
 "f170-dna-copy-transfer",
 "f170-genome-reference-use",
 "f170-epithelial-repair-support",
 "f170-culture-maintenance-needs",
 "cell-protein-route-v3",
 "cell-stem-benefits-v3",
 "cell-organoid-v2",
 "p-cell-stem-benefits-challenge",
 "p-cell-protein-route-challenge",
 "p-cell-membrane-transport-challenge",
 "p-cell-stage-metaphase-challenge",
 "p-f170-tissue-hierarchy-challenge",
 "p-cell-epithelium-challenge",
 "p-cell-organoid-challenge",
 "var-f170-atp-secretion",
 "var3-f170-neurone-structure",
 "var3-f170-tissue-culture-evaluate",
 "f170-inherit-carrier-cross",
 "f170-inherit-mrt-evaluate",
 "f170-neurone-roles-explain",
 "f170-plasma-transport-case"
].forEach(function (id) {
 var q = byId[id];
 if (!q || q.tariff) return;
 q.unlisted = true;
 q.tariff = q.markPoints ? Math.min(q.markPoints.length, 4) : 1;
 if (q.markPoints) q.tariffNote = shares[id] || "one for each point.";
});
if (byId["cell-protein-route-v3"]) byId["cell-protein-route-v3"].stem = "A secreted protein has just been made on the rough ER. Outline how it gets to the outside of the cell.";

/* Marks for the older written questions on physiology (topic 2), set in the same way. [marks, how they are shared, points needed]
   is given where the question asks for fewer or more things than there are points. */
var physiologyShares = {
 "xp-f170-2-1-1": [2, "one for each reason."],
 "f170-liver-double-supply": [2, "one for each vessel with what it carries."],
 "var2-f170-kidney-failure": [2, "any two of these effects."],
 "lp-f170-dialysis-wait": [2, "any two of these changes."],
 "f170-circulation-transports": [4, "one for each thing transported (three), and one for the other function.", 2]
};
[
 "phys-vsd",
 "phys-ecg-explanation",
 "phys-homeostasis-cross",
 "visual-f170-volume-effort",
 "f170-lung-diffusion-compare",
 "xp-f170-2-1-1",
 "xp-f170-2-1-2",
 "xp-f170-2-1-4",
 "xp-f170-2-2-1",
 "lp-f170-exercise-flow",
 "lp-f170-ecg-two-rhythms",
 "lp-f170-aneurysm-burst",
 "lp-f170-ulcer-tired",
 "lp-f170-ibd-weight",
 "lp-f170-jaundice-explain",
 "lp-f170-sketch-trained",
 "lp-f170-ultrasound-lungs",
 "lp-f170-stairs-breathing",
 "lp-f170-blood-heat",
 "lp-f170-aneurysm-watch",
 "lp-f170-two-tumours",
 "lp-f170-cirrhosis-surgery",
 "lp-f170-emphysema-section",
 "lp-f170-outlet-weight",
 "lp-f170-sweat-sketch",
 "lp-f170-colonoscopy-choice",
 "lp-f170-dialysis-wait",
 "lp-f170-living-liver",
 "f170-physiologist-setting-purpose",
 "f170-cardiac-delay-timing",
 "phys-vsd-v2",
 "phys-transplant-v3",
 "phys-homeostasis-cross-v2",
 "phys-peakflow-technique-v2",
 "p-f170-physiology-function-challenge",
 "p-phys-heart-septum-challenge",
 "p-phys-bone-dexa-challenge",
 "p-phys-transplant-challenge",
 "p-phys-tissue-order-challenge",
 "p-phys-homeostasis-cross-challenge",
 "p-phys-peakflow-technique-challenge",
 "var2-f170-emphysema-explain",
 "var2-f170-kidney-failure",
 "var2-f170-artificial-heart",
 "var3-f170-skin-blood-flow",
 "var3-f170-ultrasound-evaluate",
 "var3-f170-feno-limit",
 "f170-vein-structure-explain",
 "f170-capillary-damage-case",
 "f170-liver-double-supply",
 "f170-liver-canaliculi-block",
 "f170-stomach-features-explain",
 "f170-ileum-removed-case",
 "f170-kidney-protein-evidence",
 "f170-diaphragm-paralysis-case",
 "f170-bone-repair-supply",
 "f170-bed-rest-muscle-bone",
 "f170-artificial-vs-transplant",
 "f170-dialysis-or-transplant-case",
 "f170-circulation-transports",
 "f170-lymph-node-removal-case",
 "f170-ecg-limits-case",
 "f170-tests-choose-case"
].forEach(function (id) {
 var q = byId[id], e = physiologyShares[id];
 if (!q || q.tariff) return;
 q.unlisted = true;
 q.tariff = e ? e[0] : q.markPoints ? Math.min(q.markPoints.length, 4) : 1;
 if (q.markPoints) q.tariffNote = e ? e[1] : "one for each point.";
 if (e && e[2]) q.needPoints = e[2];
});
if (byId["xp-f170-2-1-1"]) byId["xp-f170-2-1-1"].stem = "A healthy person's pulse rate is measured twice and the two results are different. State two reasons why this might happen.";
/* This question asks for two features and lists three, so any two are enough. */
if (byId["lp-f170-rod-features"]) Object.assign(byId["lp-f170-rod-features"], { tariff: 2, tariffNote: "any two of these features, each with how it helps." });

/* Marks for the older written questions on control systems and microorganisms (topics 3 and 4), set in the same way.
   [marks, how they are shared, points needed] is given where the question asks for fewer or more things than there are points. */
var systemsShares = {
 "xp-f170-4-1-3": [1, "any one limitation."],
 "lp-f170-type2-lifestyle": [2, "any two of these changes, each with its reason."],
 "lp-f170-capsule-infection": [2, "any two of these ways."]
};
[
 "endo-closed-loop",
 "endo-menopause",
 "micro-aseptic",
 "micro-fungus",
 "micro-probiotics",
 "f170-phage-entry-evidence",
 "xp-f170-3-1-1",
 "xp-f170-3-1-2",
 "xp-f170-3-3-1",
 "xp-f170-3-3-2",
 "xp-f170-3-3-3",
 "xp-f170-4-1-1",
 "xp-f170-4-1-2",
 "xp-f170-4-1-3",
 "lp-f170-beta-blocker-run",
 "lp-f170-gamete-patterns-evolved",
 "lp-f170-type2-lifestyle",
 "lp-f170-capsule-infection",
 "lp-f170-semen-parts",
 "lp-f170-plane-scan-choice",
 "lp-f170-later-balanced",
 "lp-f170-sensor-check",
 "lp-f170-sensor-lag-graph",
 "lp-f170-cord-virus",
 "lp-f170-tumour-size",
 "lp-f170-semen-two-men",
 "lp-f170-miscarriage-claim",
 "lp-f170-capsule-enzyme",
 "lp-f170-cold-heat-balance",
 "lp-f170-old-man-cold",
 "lp-f170-variation-answer",
 "lp-f170-pregnant-no-egg",
 "lp-f170-insulin-not-exercise",
 "f170-fungal-pore-consequences",
 "endo-ms-myelin-v2",
 "endo-menopause-v2",
 "micro-virus-v3",
 "micro-aseptic-v2",
 "micro-microbiota-v3",
 "p-endo-insulin-loop-challenge",
 "p-endo-type1-challenge",
 "p-endo-reflex-arc-challenge",
 "p-endo-brain-challenge",
 "p-endo-gametes-challenge",
 "p-endo-repro-hormones-challenge",
 "p-endo-menopause-challenge",
 "p-micro-gram-challenge",
 "p-micro-hypha-challenge",
 "p-micro-aseptic-challenge",
 "p-micro-culture-phases-challenge",
 "p-micro-virus-challenge",
 "p-micro-microbiota-challenge",
 "var-f170-microbiota-mechanism",
 "var2-f170-type1-written",
 "var2-f170-thyroxine-written",
 "var2-f170-periodic-continuous",
 "var3-f170-csf-written",
 "f170-autonomic-exercise-case",
 "f170-periodic-continuous-explain",
 "f170-pill-hormone-case",
 "f170-agar-broth-compare",
 "f170-contaminated-plate-case"
].forEach(function (id) {
 var q = byId[id], e = systemsShares[id];
 if (!q || q.tariff || q.marks) return;
 q.unlisted = true;
 q.tariff = e ? e[0] : q.markPoints ? Math.min(q.markPoints.length, 4) : 1;
 if (q.markPoints) q.tariffNote = e ? e[1] : "one for each point.";
 if (e && e[2]) q.needPoints = e[2];
});
if (byId["micro-aseptic"]) byId["micro-aseptic"].stem = "State TWO reasons aseptic technique is important during a bacterial culture investigation.";
/* The two effects are asked for separately, so each has its own mark. */
if (byId["var2-f170-thyroxine-written"]) byId["var2-f170-thyroxine-written"].stem = "A person's thyroid gland makes too little thyroxine. State the effect on their metabolic rate and one symptom.";
})();
