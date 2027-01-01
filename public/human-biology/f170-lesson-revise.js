/* Revise questions for 24 F170 lessons that had fewer than four of their own (24 December 2026).
   A lesson with at least four opens its own set when a student presses Revise (topicPracticeScope in companion.js). Before, these lessons opened
   the set for a whole section, or one single question. Each question can be answered from its lesson. Contexts and numbers are our own.
   Load after lesson-points-revise.js, which has the builders. Hints and sentence starters: scaffolds-f170-f171.js.
   Older questions that belong to these lessons: f170-lesson-links.js. */
(function(){
"use strict";
var kit=window.KeystoneRevisePointKit;
if(!kit)return;
var s=kit.s,n=kit.n,match=kit.match,order=kit.order,sort=kit.sort,w=kit.w;
var hb="/human-biology/",slides="/assets/micrographs/";
var trace={src:hb+"f170-impulse-points.svg",width:340,height:290,alt:"Graph of membrane potential in millivolts against time from 0 to 4 milliseconds. Point A is on the flat line at −70. The line rises quickly through point B to +30. It falls through point C, and reaches its lowest value, −80, at point D. Then it returns to −70. A dashed line marks −70."};
var arteries={src:hb+"f170-three-arteries.svg",width:330,height:270,alt:"Three arteries, cut lengthways. Artery 1 has straight walls. In artery 2, yellow material inside the wall makes the space for blood much narrower. In artery 3, the wall bulges outwards, so the space is much wider. Arrows show that blood flows downwards."};
var heart={src:slides+"hb-cardiac-interstitial-fibrosis.webp",width:887,height:820,alt:"A tissue section stained pink. Bundles of dark pink muscle are separated by wide areas of paler, fine fibres.",credit:"Mikael Häggström",licenceName:"CC0",adaptation:"Converted to WebP",source:"https://commons.wikimedia.org/wiki/File:Histopathology_of_interstitial_fibrosis_of_chronic_ischemic_heart_disease.jpg",licence:"https://creativecommons.org/publicdomain/zero/1.0/"};
var lung={src:slides+"hb-lung-emphysema-comparison.webp",width:900,height:542,alt:"A section of lung stained pink. On the left there are large empty spaces with few walls between them. On the right there are many smaller spaces with more walls.",credit:"Nephron",licenceName:"CC BY-SA 3.0",adaptation:"Resized and converted to WebP",source:"https://commons.wikimedia.org/wiki/File:Emphysema_low_mag.jpg",licence:"https://creativecommons.org/licenses/by-sa/3.0"};
var brain={src:slides+"wellcome-normal-brain-sagittal-mri.webp",width:760,height:762,alt:"A black and white MRI scan of a head from the side, front to the left, cut down the middle. A large folded region fills the top of the skull. A smaller region with a branching pattern is at the back, below it. The spinal cord runs down into the neck.",credit:"Normal brain. 6. Sagittal MRI scan, Wellcome Collection",licenceName:"CC BY 4.0",adaptation:"Resized and converted to WebP",source:"https://wellcomecollection.org/works/cxzcadnc",licence:"https://creativecommons.org/licenses/by/4.0/"};
var neck={src:slides+"radiopaedia-normal-cervical-axial-mri.webp",width:512,height:512,alt:"A black and white MRI scan of a neck. In the middle, a pale ring surrounds a grey, rounded disc. Muscles and blood vessels lie around it.",credit:"Case courtesy of Mohd Radhwan Bin Abidin",licenceName:"CC BY-NC-SA 3.0",adaptation:"Converted to WebP",site:"https://radiopaedia.org/",siteName:"Radiopaedia.org",source:"https://radiopaedia.org/cases/normal-mri-cervical-spine-1",licence:"https://radiopaedia.org/licence"};
kit.add([
/* ---------- 1.1.1 Why do mitochondria have their own DNA? ---------- */
sort("f170-endo-evidence","1.1.1.endosymbiosis","core","Does each fact support the idea that mitochondria came from bacteria?",["Supports the idea","Does not show this"],
 [["Mitochondria have a small loop of DNA",0],["Their ribosomes are like the ribosomes of bacteria",0],["New mitochondria form when existing ones divide",0],["Mitochondria contain proteins",1],["Active cells have more mitochondria",1]],
 "Supports the idea: a small loop of DNA, ribosomes like those of bacteria, new mitochondria form when existing ones divide. Does not show this: they contain proteins, active cells have more of them.",
 "Good evidence is a feature that mitochondria share with bacteria, but not with the rest of the human cell.","All parts of a cell contain proteins, so this fact does not point to bacteria.","Which facts are also true of a bacterium, but not of the cell nucleus?"),
order("f170-endo-steps","1.1.1.endosymbiosis","core","Put these steps of the endosymbiotic theory in order.",["Some bacteria used oxygen to release energy","A larger cell took in one of these bacteria","The bacterium stayed alive inside the cell","Both divided for many generations","The bacteria became mitochondria"],
 "The larger cell gained a source of ATP, so this was useful to both of them.","The change took many generations. One bacterium did not turn into a mitochondrion.","What could the bacterium do before it entered the larger cell?"),
match("f170-endo-where","1.1.1.endosymbiosis","core","Match each feature to where it is found.",[["Straight (linear) chromosomes","The nucleus of a human cell"],["Large (80S) ribosomes","The cytoplasm of a human cell"],["A small loop of DNA inside an organelle","A mitochondrion"],["DNA in the cytoplasm, with no nucleus","A bacterial cell"]],
 "A mitochondrion has a loop of DNA, as bacteria do, but it is inside a human cell.","A human cell has two kinds of ribosome. Those in the cytoplasm are larger than those in the mitochondria.","Which of these has no nucleus?"),
s("f170-endo-depends","1.1.1.endosymbiosis","apply","Scientists take mitochondria out of human cells and keep them in a warm solution with glucose and oxygen. The mitochondria do not divide. Which reason explains this best?","Many of their proteins are coded for in the nucleus",
 [["They have no DNA, so they cannot copy themselves","Mitochondria do have their own DNA."],["They have no ribosomes, so they cannot make proteins","Mitochondria have their own ribosomes."],["They have no membranes left once taken from the cell","They still have their two membranes."]],
 "Many of their proteins are coded for in the nucleus","Most of the instructions for the proteins of a mitochondrion are now in the nucleus. So it cannot live outside the cell.","A mitochondrion is like a bacterium in some ways, but it is no longer a free-living cell.","Where are most of the proteins of a mitochondrion made?"),

/* ---------- 1.1.1 From light detection to a nerve signal ---------- */
sort("f170-rods-cones","1.1.1.signals","core","Sort each feature: rod cells or cone cells?",["Rod cells","Cone cells"],
 [["Work in dim light",0],["Many share one pathway to the brain",0],["Work best in bright light",1],["Allow us to see colours",1],["Help us to see fine detail",1]],
 "Rod cells: work in dim light, many share one pathway to the brain. Cone cells: work best in bright light, allow us to see colours, help us to see fine detail.",
 "Signals from many rods add together, so rods can detect dim light. But the brain cannot tell which rod was stimulated.","Rods detect light, but they do not allow us to tell colours apart.","At night, can you see the colour of a car? Which cells are you using?"),
s("f170-motor-cut","1.1.1.signals","apply","An injury cuts the motor neurones to a man’s hand. His sensory neurones still work. He touches a hot pan with this hand. What happens?","He feels the heat, but his hand muscles do not move.",
 [["He does not feel the heat, but his hand moves away.","His sensory neurones still work, so he can feel the heat."],["He does not feel the heat, and his hand does not move.","The message from the skin still reaches the spinal cord and the brain."],["He feels the heat, and his hand moves away more slowly.","No impulse can reach the hand muscles, so this reflex cannot happen."]],
 "He feels the heat, but his hand muscles do not move.","The sensory neurones carry impulses to the spinal cord. The motor neurones cannot carry impulses to the muscles.","Feeling and movement use different neurones. One can work without the other.","Which neurones bring the message in? Which ones carry it out to the muscle?"),

/* ---------- 1.1.2 Choosing a cell-counting method ---------- */
sort("f170-count-method-sort","1.1.2.counting","core","Sort each statement: haemocytometer or Coulter counter?",["Haemocytometer","Coulter counter"],
 [["Uses a ruled grid and a light microscope",0],["A person can see what each cell looks like",0],["It takes a long time to count many samples",0],["Each particle gives an electrical pulse",1],["It counts many samples quickly",1]],
 "Haemocytometer: a ruled grid and a light microscope, a person can see each cell, slow for many samples. Coulter counter: an electrical pulse for each particle, fast for many samples.",
 "A haemocytometer is slower, but a person can leave out debris. A Coulter counter is faster, but it may count debris as cells.","Neither count shows whether the cells are alive.","Which method uses a microscope?"),
match("f170-count-steps","1.1.2.counting","core","Match each step in a cell count to the reason for it.",[["Mix the sample gently","The cells are spread evenly"],["Dilute the sample","The cells do not overlap"],["Leave out cells on two of the edges","No cell is counted in two squares"],["Multiply the grid area by the depth","This gives the volume of the sample"]],
 "Each step makes the count closer to the true number of cells in the sample.","A count without a volume does not give a concentration.","What would go wrong without each step?"),
n("f170-count-concentration","1.1.2.counting","apply","A student counts 46 cells in 0.0001 cm³ of diluted blood.\n\nCells per cm³ = ⟦cells counted|volume⟧\n\nThe blood was diluted by a factor of 2. Calculate the concentration of cells in the undiluted blood.",920000,"cells per cm³",
 "Cells per cm³ = ⟦46|0.0001⟧. This is for the diluted blood. Then multiply by the dilution factor, 2.",
 [[460000,"This is the concentration in the diluted blood. The undiluted blood has more cells in each cm³."],[230000,"The undiluted blood has more cells in each cm³, so multiply by 2. Do not divide."],[92,"This does not use the volume. Divide the number of cells by 0.0001 first."],[0.0092,"Divide by the volume. Do not multiply by it."]],
 "Diluted blood has fewer cells in each cm³, so the final answer must be larger.","Put the numbers into the equation. What is 46 divided by 0.0001?"),
s("f170-count-clumps","1.1.2.counting","apply","A Coulter counter gives a count of 3.1 million cells per cm³. With a microscope, a student sees that many of the cells are stuck together in pairs. What does this show?","The true number of cells is higher than the count.",
 [["The true number of cells is lower than the count.","A pair gives one pulse, so some cells are missed. They are not counted twice."],["The count is correct, because each cell gives one pulse.","This is true only when the cells are separate."],["The cells are dead, because living cells do not stick together.","Living cells can stick together. This count does not show if cells are alive."]],
 "The true number of cells is higher than the count.","A pair of cells goes through the narrow gap together, so it gives one pulse.","The counter counts pulses, not cells.","How many pulses does a pair of cells give?"),

/* ---------- 1.1.4 How a membrane's components work together ---------- */
match("f170-membrane-jobs","1.1.4.surface","core","Match each part of the cell surface membrane to its function.",[["Phospholipid tails","Stop charged particles from passing through"],["Cholesterol","Makes the membrane more stable at body temperature"],["Glycoproteins","Allow immune cells to recognise the cell"],["Extrinsic proteins on the outer surface","Act as receptor sites"]],
 "The bilayer is the barrier. The other parts make it stable, or let the cell recognise signals and other cells.","Phospholipids do not recognise other cells. Glycoproteins do this.","Which part has a carbohydrate chain that sticks out of the cell?"),
s("f170-cholesterol-limit","1.1.4.surface","core","What is a disadvantage of too much cholesterol in the membranes of the cells that line blood vessels?","The membranes become less flexible.",
 [["The membranes become more leaky.","Cholesterol reduces leaking. This is one of its advantages."],["The phospholipid tails turn to face the water.","The tails repel water, so they always point inwards."],["The membranes lose all of their proteins.","Cholesterol sits between the phospholipid tails. It does not remove proteins."]],
 "The membranes become less flexible.","Cholesterol makes a membrane more stable. But too much of it makes the membrane stiff.","Cholesterol has an advantage and a disadvantage. The amount matters.","Cholesterol holds the tails in place. What happens if there is too much of it?"),

/* ---------- 1.1.5 How does DNA carry and copy information? ---------- */
s("f170-dna-partner","1.1.5.dna","core","One strand of DNA has the bases A C T G. What are the bases on the other strand, in the same order?","T G A C",
 [["A C T G","This is the same strand. Each base pairs with a different base."],["G T C A","This is the same strand in reverse order."],["U G A C","U is found in RNA. In DNA, A pairs with T."]],
 "T G A C","A pairs with T, and C pairs with G.","Work through one base at a time. Do not reverse the order.","Which base pairs with A? Which base pairs with C?"),
match("f170-dna-words","1.1.5.dna","core","Match each word to its meaning.",[["Nucleotide","A sugar, a phosphate group and a base"],["Gene","A length of DNA that codes for a protein"],["Genome","All of the DNA of an organism"],["Complementary bases","Two bases that pair with each other"]],
 "From small to large: base, nucleotide, gene, genome.","A gene is only a small part of the genome.","Which one is the smallest? Which one is the largest?"),
order("f170-dna-copy-order","1.1.5.dna","core","Put these steps in order to show how DNA is copied.",["The two strands separate","New nucleotides pair with the bases on each strand","The new nucleotides join together to form a strand","There are two identical molecules of DNA"],
 "Each new molecule has one old strand and one new strand.","Both of the old strands are used. One is not thrown away.","The bases must be free before new nucleotides can pair with them. What must happen first?"),
n("f170-dna-percent","1.1.5.dna","apply","In a molecule of DNA, 30% of the bases are adenine (A). What percentage are cytosine (C)?",20,"%",
 "A pairs with T, so T is also 30%. The other 40% is shared equally between C and G.",
 [[30,"This is the percentage of T, because T pairs with A."],[40,"This is C and G together. They are present in equal amounts."],[70,"This is T, C and G together. Find T first."]],
 "Pairs of bases are present in equal amounts: A with T, and C with G.","If A is 30%, what is T? How much is left for C and G together?"),

/* ---------- 1.1.5 Meiosis ---------- */
order("f170-meiosis-order","1.1.5.meiosis","apply","Put these events of meiosis in order.",["Homologous chromosomes pair up and cross over","Homologous pairs line up in the middle of the cell","Homologous chromosomes move to opposite ends","In each new cell, single chromosomes line up in the middle","Sister chromatids move to opposite ends"],
 "Pairs separate in the first division. Sister chromatids separate in the second division.","In mitosis, sister chromatids separate in the only division. In meiosis, the pairs separate first.","What separates first: the pairs, or the sister chromatids?"),
n("f170-meiosis-six","1.1.5.meiosis","apply","A body cell of a fruit fly has 8 chromosomes. How many chromosomes does each of its gametes have?",4,"chromosomes",
 "Meiosis halves the number of chromosomes. Each gamete gets one chromosome from each of the four homologous pairs.",
 [[8,"This is the number in a body cell. Gametes have half of this number."],[16,"Two divisions make the number smaller, not larger."],[2,"The number of chromosomes is halved only once. In the second division, the sister chromatids separate."]],
 "There are two divisions, but the number of chromosomes is halved only once.","How many homologous pairs are there? How many chromosomes of each pair go into one gamete?"),

/* ---------- 2.1.3 Narrowing and widening of an artery ---------- */
s("f170-artery-three","2.1.3.arteries","core","The drawings show three arteries, cut lengthways. What is the problem in artery 3?","An aneurysm",
 [["Atherosclerosis","In atherosclerosis, a plaque makes the space for blood narrower. Look at artery 2."],["A septal defect","A septal defect is a hole in the wall between two chambers of the heart."],["A leaky valve","Valves are found in the heart and in veins. There is no valve in this drawing."]],
 "An aneurysm","An aneurysm is a part of an artery where the wall is weak and bulges outwards.","An aneurysm makes an artery wider. Atherosclerosis makes the space inside it narrower.","Is the space for blood wider or narrower than in artery 1?",{figure:arteries}),
match("f170-artery-words","2.1.3.arteries","core","Match each word to its meaning.",[["Atherosclerosis","A plaque narrows the space inside an artery"],["Aneurysm","A weak part of an artery wall bulges outwards"],["Angiogram","X-ray images that show dye in the blood"],["Stent","A small tube that holds an artery open"]],
 "The first two are problems with an artery. An angiogram is a test, and a stent is a treatment.","An angiogram shows where the blood flows. It does not show the plaque itself.","Which two are diseases? Which one is a test?"),
order("f170-angina-chain","2.1.3.arteries","apply","Put these steps in order to show how a plaque can cause chest pain during exercise.",["A plaque forms in the wall of a coronary artery","The space inside the artery becomes narrower","Less blood reaches part of the heart muscle","During exercise, this muscle gets too little oxygen","The person feels pain in the chest"],
 "The coronary arteries supply the heart muscle itself.","The blood inside the chambers of the heart does not supply the thick heart muscle. The coronary arteries do this.","What changes first: the artery wall or the heart muscle?"),
s("f170-angina-rest","2.1.3.arteries","apply","A woman has a plaque in a coronary artery. She has chest pain when she runs, but not when she sits. Which reason explains this?","At rest, her heart muscle needs less oxygen",
 [["At rest, the plaque shrinks and the artery widens","A plaque does not come and go like this."],["At rest, her heart muscle does not need any blood","Heart muscle always needs blood."],["At rest, her heart muscle respires only anaerobically","At rest, enough oxygen reaches the heart muscle for aerobic respiration."]],
 "At rest, her heart muscle needs less oxygen","The narrow artery can carry enough blood for a heart at rest. It cannot carry enough for a heart that beats fast.","The artery is the same in both cases. The need for oxygen changes.","What does the heart do differently when she runs?"),
w("f170-aneurysm-burst","2.1.3.arteries","apply","An aneurysm in a man’s aorta bursts. Explain why he may die within minutes.",
 [["Blood leaves the aorta quickly, because the pressure in the aorta is high.",["he loses a lot of blood inside his body in a short time"],["he bleeds"]],
  ["Less blood reaches the brain and other organs.",["his blood pressure falls, so blood does not reach the brain"],["his heart stops (without a reason)"]],
  ["The organs get too little oxygen, so their cells die.",["cells cannot release enough energy in aerobic respiration"],["he cannot breathe"]]],
 "Blood leaves the aorta quickly, because the pressure in the aorta is high. Less blood reaches his brain and other organs. The organs get too little oxygen, so their cells die.",
 "Link three steps: the loss of blood, the organs and the lack of oxygen.","The lungs can still take in oxygen. The problem is that too little blood carries it.","The aorta is the first artery after the heart. What is the pressure like there?"),

/* ---------- 2.1.3 Heart defects ---------- */
match("f170-defect-words","2.1.3.defects","core","Match each heart problem to its description.",[["Atrial septal defect (ASD)","A hole between the two atria"],["Ventricular septal defect (VSD)","A hole between the two ventricles"],["A valve that does not open fully","Blood is slow to move forwards"],["A valve that does not close fully","Some blood flows backwards"]],
 "A septal defect is a hole in the wall. A valve problem is a different fault, because the wall can be normal.","The septum is the wall between the left and right sides. A valve is a door between two spaces.","Which two problems are in the wall? Which two are in a valve?"),
s("f170-vsd-direction","2.1.3.defects","core","A baby has a hole between the ventricles. Why does blood move from the left ventricle to the right ventricle?","The pressure is higher in the left ventricle.",
 [["The pressure is higher in the right ventricle.","Blood moves from high pressure to low pressure, so this would move it the other way."],["The left ventricle has no way out for the blood.","The aorta carries blood out of the left ventricle."],["The right ventricle needs more oxygen.","Blood does not move because of need. It moves because of a difference in pressure."]],
 "The pressure is higher in the left ventricle.","The left ventricle has a thicker wall, so it contracts with more force.","Blood moves from high pressure to low pressure.","Which ventricle pumps blood around the whole body?"),
order("f170-vsd-chain","2.1.3.defects","apply","Put these steps in order to show how a large hole between the ventricles affects the heart.",["The left ventricle contracts","Some blood goes through the hole into the right ventricle","Extra blood is pumped to the lungs","Extra blood returns to the left side of the heart","The heart has to work harder"],
 "The same blood goes to the lungs twice, so the heart does extra work.","This blood already has oxygen. A second trip to the lungs does not help the body.","Start with the contraction. Where does the right ventricle send its blood?"),
s("f170-leaky-valve","2.1.3.defects","apply","The valve between the left ventricle and the aorta does not close fully. What happens when the ventricle relaxes?","Some blood flows back from the aorta into the left ventricle.",
 [["Some blood flows from the left ventricle into the right ventricle.","This needs a hole in the wall between the ventricles."],["Some blood flows back from the lungs into the right ventricle.","This needs a leaky valve between the right ventricle and the pulmonary artery."],["Some blood flows from the left ventricle into the left atrium.","This needs a leaky valve between the left atrium and the left ventricle."]],
 "Some blood flows back from the aorta into the left ventricle.","The pressure in the aorta is higher than in the relaxed ventricle, so blood flows back through the gap.","Name the two spaces on each side of the valve. Blood can only move between them.","Which two spaces does this valve separate?"),

/* ---------- 2.1.3 Heart and lung sections ---------- */
s("f170-heart-observe","2.1.3.sections","apply","The image shows heart muscle from a patient. The dark pink areas are bundles of muscle. The pale pink areas between them are fibrous tissue. What can you tell from this image alone?","There is a lot of fibrous tissue in this section.",
 [["The heart pumps less blood than normal each minute.","A thin section cannot show how much blood the heart pumps."],["The patient is often tired and short of breath.","A section does not show how the patient feels."],["The heart beats faster than normal.","A section does not move, so it cannot show the heart rate."]],
 "There is a lot of fibrous tissue in this section.","This is an observation, because you can see it. The other statements need other tests.","A section can support an idea about the heart, but it does not measure how the heart works.","Which statement describes something that you can see?",{figure:heart}),
s("f170-lung-left","2.1.3.sections","apply","The image shows a section of lung from a person with emphysema. The left side has fewer walls between the air spaces. How does this affect gas exchange?","Less oxygen enters the blood, as there is less surface",
 [["More oxygen enters the blood, because the spaces are bigger","Bigger spaces with fewer walls give less surface."],["Less oxygen enters the blood, because there is more mucus","The picture shows lost walls, not mucus."],["More oxygen enters the blood, because air moves more freely","Fewer walls mean less surface for diffusion."]],
 "Less oxygen enters the blood, as there is less surface","The walls of the alveoli are the surface for gas exchange. When they break down, there is less surface.","A larger air space does not mean better gas exchange.","Across which structure does oxygen move into the blood?",{figure:lung}),
sort("f170-section-observe-infer","2.1.3.sections","core","Sort each statement: can you see it in a tissue section, or is it a conclusion?",["You can see it","It is a conclusion"],
 [["There are few walls between the air spaces",0],["Pale fibres lie between the muscle bundles",0],["The bronchiole has a thick wall",0],["Less oxygen enters the blood",1],["The heart wall is stiff",1]],
 "You can see it: few walls between the air spaces, pale fibres between the muscle bundles, a thick wall. It is a conclusion: less oxygen enters the blood, the heart wall is stiff.",
 "First say what you can see. Then use your knowledge to say how it affects the organ.","Stiffness and the movement of oxygen cannot be seen in a photograph of a dead tissue section.","Can you point to it in the image?"),

/* ---------- 2.1.3 Stomach ulcers and stomach cancer ---------- */
s("f170-ulcer-meaning","2.1.3.stomach","core","What is a stomach ulcer?","An open sore in the lining of the stomach.",
 [["A group of cells that divide without control.","This is a tumour. In an ulcer, tissue is lost."],["A narrow part at the outlet of the stomach.","A tumour can make the outlet narrow. An ulcer is a sore in the lining."],["A layer of mucus that is too thick.","Mucus protects the stomach. An ulcer can form when this protection is lost."]],
 "An open sore in the lining of the stomach.","Acid and enzymes injure the tissue when the mucus no longer protects it.","In an ulcer, tissue is lost. In a tumour, extra cells grow.","Is tissue lost, or do extra cells grow?"),
sort("f170-ulcer-cancer","2.1.3.stomach","core","Which process does each description illustrate?",["Ulcer formation","Tumour growth or spread"],
 [["Tissue is lost from the lining",0],["Acid injures a part that has lost its mucus",0],["Cells divide without control",1],["A growth can block the outlet of the stomach",1],["Cells can spread into other tissues",1]],
 "Stomach ulcer: tissue is lost, acid injures a part without mucus. Stomach cancer: cells divide without control, a growth can block the outlet, cells can spread.",
 "Both can bleed and cause pain, so these signs do not show which disease a patient has.","An ulcer is a loss of tissue. A tumour can also have an ulcerated surface.","Which features describe a growth of cells?"),
order("f170-ulcer-chain","2.1.3.stomach","apply","Put these steps in order to show how an ulcer can cause bleeding.",["The layer of mucus is damaged","Acid touches the cells of the lining","An open sore forms in the stomach wall","The sore reaches a blood vessel","Blood leaks into the stomach"],
 "The mucus contains bicarbonate, which protects the lining from acid.","The acid is normally present. The change is the loss of protection.","What normally protects the lining from acid?"),
s("f170-stomach-full","2.1.3.stomach","apply","A man has a tumour near the outlet of his stomach. He feels full after a few mouthfuls of food. Which reason explains this?","Food leaves his stomach more slowly",
 [["Food cannot pass from his mouth into his stomach","The tumour is at the outlet, not the entrance."],["His stomach absorbs food into the blood faster","The stomach absorbs very little food."],["His stomach makes less acid, so he feels full","A narrow outlet holds food back."]],
 "Food leaves his stomach more slowly","The growth makes the outlet narrow, so food stays in the stomach for longer.","The place of a growth decides its effect.","Which part does food go to after the stomach?"),
w("f170-ulcer-tired","2.1.3.stomach","apply","A woman has a stomach ulcer that bleeds slowly for months. She becomes tired and short of breath. Explain why.",
 [["She loses red blood cells (and the iron in them).",["she loses haemoglobin"],["she loses blood (without saying what is in it)"]],
  ["Her blood carries less oxygen to her cells.",["less oxygen reaches her muscles"],["she breathes in less oxygen"]],
  ["Her cells release less energy in aerobic respiration.",["there is less aerobic respiration"],["she has less energy (without a reason)"]]],
 "She loses red blood cells from the ulcer. Her blood carries less oxygen to her cells. Her cells release less energy in aerobic respiration, so she feels tired.",
 "Start with what is in the blood that she loses.","The lungs work normally. The problem is that her blood carries less oxygen.","What do red blood cells do? What do cells need oxygen for?"),

/* ---------- 2.1.3 Colon and pancreas ---------- */
sort("f170-bowel-sort","2.1.3.bowel","core","Sort each change by disease.",["Colon cancer","Inflammatory bowel disease","Pancreatic cancer"],
 [["A growth makes the colon narrow",0],["The gut wall is inflamed for a long time",1],["The damaged lining absorbs less",1],["Enzymes cannot reach the small intestine",2],["The body makes too little insulin",2]],
 "Colon cancer: a growth makes the colon narrow. Inflammatory bowel disease: long-term inflammation, the lining absorbs less. Pancreatic cancer: enzymes cannot reach the small intestine, too little insulin.",
 "The pancreas makes enzymes and insulin, so a tumour there can affect digestion or blood glucose.","Inflammatory bowel disease is not a cancer. The gut wall is inflamed.","Which organ makes both enzymes and insulin?"),
s("f170-islets-tumour","2.1.3.bowel","apply","A tumour destroys most of the islets of Langerhans in a man’s pancreas. The duct is still open. Which effect fits?","His blood glucose stays high after a meal.",
 [["He digests less fat in his small intestine.","The duct is open, so enzymes still reach the small intestine."],["His faeces move slowly through a narrow colon.","The tumour is in the pancreas, not in the colon wall."],["He has inflammation along the wall of his gut.","This happens in inflammatory bowel disease."]],
 "His blood glucose stays high after a meal.","The islets contain the beta cells that make insulin. With less insulin, less glucose moves into cells.","The effect depends on which part of the pancreas is damaged.","Which hormone do the islets make when blood glucose is high?"),
w("f170-ibd-weight","2.1.3.bowel","apply","A student has inflammatory bowel disease. She has watery faeces, and she is losing weight. Explain both effects.",
 [["The lining of her gut is inflamed and damaged, so it absorbs less.",["the damaged gut wall absorbs less water and fewer nutrients"],["her gut is swollen"]],
  ["Less water is absorbed, so her faeces are watery.",["more water stays in the colon"],["she drinks too much water"]],
  ["Fewer nutrients are absorbed, so she loses weight.",["her body gets less energy from food, so it uses its fat stores"],["she eats less (this is not in the question)"]]],
 "The lining of her gut is inflamed and damaged, so it absorbs less. Less water is absorbed, so her faeces are watery. Fewer nutrients are absorbed, so she loses weight.",
 "Start with the damaged lining. Then explain each effect.","Both effects have the same cause: less absorption.","What does a healthy gut lining absorb? What does the colon absorb?"),

/* ---------- 2.1.3 Cirrhosis ---------- */
match("f170-liver-jobs","2.1.3.cirrhosis","core","In cirrhosis, the liver does less of its work. Match each function to the effect when it is lost.",[["The liver removes bilirubin","The skin and eyes turn yellow"],["The liver makes albumin","Fluid builds up in the abdomen"],["The liver makes clotting proteins","The patient bruises easily"]],
 "One damaged organ can cause several different symptoms, because the liver has many functions.","The symptoms look different, but they have the same cause: fewer working liver cells.","Bilirubin is a yellow pigment. Albumin keeps water in the blood."),
order("f170-ascites-chain","2.1.3.cirrhosis","apply","Put these steps in order to show why fluid builds up in the abdomen of a person with cirrhosis.",["Liver cells are damaged for many years","Scar tissue replaces the liver cells","The liver makes less albumin","Less water stays in the blood vessels","Fluid builds up in the abdomen"],
 "Albumin is a protein in the plasma. It helps to keep water in the blood vessels by osmosis.","The fluid comes from the blood. It is not extra water that the person drinks.","Which protein helps to keep water in the blood?"),
s("f170-scar-tissue","2.1.3.cirrhosis","core","Why does a liver with a lot of scar tissue make less albumin?","Scar tissue has no working liver cells.",
 [["Scar tissue breaks albumin down.","Scar tissue does not break it down. Too little albumin is made."],["Scar tissue changes albumin into bilirubin.","Bilirubin comes from the breakdown of red blood cells."],["Scar tissue makes the liver cells divide too fast.","Too few working cells are left. They do not divide without control, as in cancer."]],
 "Scar tissue has no working liver cells.","Liver cells (hepatocytes) make albumin. Scar tissue takes their place.","Scar tissue fills the space, but it cannot do the work of the cells.","Which cells make albumin?"),
w("f170-jaundice-explain","2.1.3.cirrhosis","apply","A man with cirrhosis has yellow skin and yellow eyes. Explain why.",
 [["Bilirubin is a yellow pigment. It forms when red blood cells are broken down.",["bilirubin comes from old red blood cells"],["his blood is yellow"]],
  ["His damaged liver cannot remove enough bilirubin.",["fewer working liver cells process bilirubin","less bilirubin leaves in the bile"],["his liver does not work (without saying what it cannot do)"]],
  ["Bilirubin builds up in his blood and his skin.",["the amount of bilirubin in the body rises"],["he makes more red blood cells"]]],
 "Bilirubin is a yellow pigment that forms when red blood cells are broken down. His damaged liver cannot remove enough of it. So bilirubin builds up in his blood and his skin.",
 "Name the pigment, say what the liver cannot do, and then say where the pigment goes.","The yellow colour comes from bilirubin, not from albumin.","What is the name of the yellow pigment? How does it normally leave the body?"),

/* ---------- 2.2.3 Radial pulse and colonoscopy ---------- */
s("f170-pulse-beyond","2.2.3.tools","apply","A nurse feels 18 regular beats in 15 seconds at a patient’s wrist. Which statement cannot be supported by this test?","His heart pumps a normal volume of blood.",
 [["His heart rate is 72 beats per minute.","The count shows this: 18 × 4 = 72."],["His heart has a regular rhythm.","The nurse can feel that the beats are regular."],["Blood reaches the artery in his wrist.","The nurse feels a pulse there, so blood reaches it."]],
 "His heart pumps a normal volume of blood.","A radial pulse shows the rate and the rhythm. It does not show how much blood each beat pumps.","A normal heart rate does not prove that the heart pumps well.","Which statement is not about the rate, the rhythm or the wrist?"),
order("f170-colonoscopy-order","2.2.3.tools","core","Put the steps of a colonoscopy in order.",["The patient empties the bowel","A flexible tube goes in through the anus","A camera shows the lining of the colon","The doctor takes a small sample (a biopsy)","The sample is checked with a microscope"],
 "The bowel must be empty, or the doctor cannot see the lining.","The camera shows what the lining looks like. The biopsy shows what the cells look like.","What must happen before the camera can show the lining clearly?"),

/* ---------- 3.1.1 Hormones and glands ---------- */
w("f170-adh-source-release","3.1.1.sources","core","Identify where ADH is made and where it is released into the blood.",
 [["ADH is made in the hypothalamus.",["Neurones in the hypothalamus produce it."],["The brain, without identifying the region."]],
  ["ADH is released into the blood from the pituitary gland.",["The posterior pituitary releases it.","It enters the blood from the back of the pituitary."],["The kidneys. These respond to ADH."]]],
 "ADH is made in the hypothalamus and released into the blood from the pituitary gland.",
 "The kidneys respond to circulating ADH by increasing water reabsorption.","Naming the pituitary alone identifies only the site of release.","Give a location for each step."),
w("f170-islet-release","3.1.1.sources","apply","Two samples of pancreatic islets receive the same glucose stimulus. One sample is also given somatostatin. Explain how its insulin release is likely to differ from that of the other sample.",
 [["The sample given somatostatin releases less insulin.",["Insulin secretion is lower than in the other sample."],["Insulin changes."]],
  ["Somatostatin inhibits insulin secretion by beta cells.",["Somatostatin acts as an inhibitory signal to the cells that release insulin."],["Somatostatin removes insulin from the sample."]]],
 "The sample given somatostatin releases less insulin. Somatostatin signals the beta cells to reduce insulin secretion.",
 "Compare the samples, then explain the change in secretion.","Reduced release does not mean that insulin already present has been destroyed.","Which substance differs between the two samples?"),
w("f170-thyroid-actions","3.1.1.sources","core","Identify the gland that makes both calcitonin and thyroxine. Describe one effect of each hormone.",
 [["Both are made by the thyroid gland.",["Thyroid."],["The neck."]],
  ["Calcitonin lowers blood calcium concentration.",["It reduces the calcium ion concentration in the blood."],["It controls calcium."]],
  ["Thyroxine regulates metabolic rate.",["It increases the rate at which cells use energy."],["It gives cells energy."]]],
 "The thyroid gland makes both hormones. Calcitonin lowers blood calcium concentration. Thyroxine helps regulate the rate at which cells use energy.",
 "Give the direction of the calcium change and identify the process thyroxine regulates.","Naming the gland does not explain either hormone’s action.","Which effect concerns a mineral and which concerns energy use?"),
match("f170-gland-hormone","3.1.1.sources","core","Match each hormone to the place that makes or releases it.",[["Calcitonin","Thyroid gland"],["Adrenaline","Adrenal glands"],["Somatostatin","Pancreas"],["Erythropoietin","Kidneys"],["ADH","Pituitary gland"]],
 "ADH is made in the hypothalamus and released by the pituitary gland.","The adrenal glands sit on top of the kidneys, but they make a different hormone.","The kidneys make the hormone that increases the number of red blood cells. Which one is it?"),
s("f170-epo-therapy","3.1.1.sources","apply","A patient with kidney failure has too few red blood cells. Her doctor gives her synthetic erythropoietin (EPO). How does this help?","Her bone marrow makes more red blood cells.",
 [["Her kidneys make more red blood cells.","The kidneys make EPO. Red blood cells are made in the bone marrow."],["Her thyroid gland makes more thyroxine.","EPO does not act on the thyroid gland."],["Her red blood cells turn back into stem cells.","Red blood cells have no nucleus, so they cannot change into other cells."]],
 "Her bone marrow makes more red blood cells.","Damaged kidneys make too little EPO. The synthetic hormone replaces it.","The hormone is made in one organ and acts on another.","Where are red blood cells made?"),

/* ---------- 3.1.2 Glucose monitors ---------- */
sort("f170-sensor-sort","3.1.2.monitoring","core","A patient has a glucose sensor under the skin. Sort each statement: is it an advantage or a disadvantage?",["Advantage","Disadvantage"],
 [["It shows a rise between two meals",0],["It shows if glucose is rising or falling",0],["The patient needs fewer finger pricks",0],["The reading can lag behind the blood",1],["The sensor goes through the skin",1]],
 "Advantage: it shows a rise between meals, shows if glucose is rising or falling, fewer finger pricks. Disadvantage: the reading can lag behind the blood, the sensor goes through the skin.",
 "The sensor measures the fluid around the cells. Glucose takes time to move there from the blood.","A sensor under the skin still goes through the skin. It is not fully non-invasive.","Which statements describe a problem for the patient or for the reading?"),
s("f170-two-readings","3.1.2.monitoring","apply","A man tests his blood with a finger prick at 9 am and at 1 pm. The results are 5.3 and 5.6 mmol/L. He says that his glucose was steady all morning. Which reply is correct?","The tests do not show what happened between them.",
 [["He is correct, because the two results are close.","His glucose could rise after breakfast and fall again before 1 pm."],["He is wrong, because both results are too high.","Both results are close to normal."],["He is wrong, because his blood was tested in his finger.","A finger prick uses blood from capillaries. This is a good sample."]],
 "The tests do not show what happened between them.","Two results give two moments. A sensor takes many readings, so it can show a rise and a fall.","Two similar results do not prove that nothing changed.","How many readings does he have for the four hours?"),
s("f170-new-watch","3.1.2.monitoring","apply","A company makes a watch that measures glucose with light through the skin. What must it do before patients can trust the results?","Compare it with blood tests taken at the same times",
 [["Ask patients if the watch is comfortable to wear","Comfort does not show if the readings are right."],["Test it on people who have normal glucose only","It must work for high and low values."],["Check that it gives the same reading all day","Glucose changes, and a steady wrong reading is no use."]],
 "Compare it with blood tests taken at the same times","A new method must agree with a method that is known to be accurate, at low, normal and high glucose.","A test can be easy and painless, but still be wrong.","How can the company find out if a result is correct?"),

/* ---------- 3.1.2 Core temperature ---------- */
sort("f170-hot-cold","3.1.2.temperature","core","Sort each change: does it happen when the body is too cold or too hot?",["Too cold","Too hot"],
 [["Blood vessels near the skin become narrower",0],["Muscles shiver",0],["Blood vessels near the skin become wider",1],["Sweat evaporates from the skin",1]],
 "Too cold: blood vessels near the skin become narrower, muscles shiver. Too hot: blood vessels near the skin become wider, sweat evaporates.",
 "Narrow vessels reduce heat loss. Wide vessels and sweat increase heat loss.","The blood vessels do not move towards the skin or away from it. They become wider or narrower.","Which changes help the body to lose heat?"),
s("f170-core-rise","3.1.2.temperature","apply","A builder works on a hot day. His core temperature is 37.4 °C at noon and 38.6 °C at 2 pm. What do the readings show?","His body gained more heat than it lost.",
 [["His body lost more heat than it gained.","Then his core temperature would fall."],["His skin was hot, but his core was normal.","These are core readings. 38.6 °C is above normal."],["He has hypothermia, because he is sweating.","Hypothermia is a core temperature below 35 °C."]],
 "His body gained more heat than it lost.","His muscles released heat, and the air was hot. He could not lose heat quickly enough.","Sweating does not always keep the core temperature normal.","Did the reading go up or down? What does this say about heat gained and heat lost?"),

/* ---------- 3.1.2 Low and high blood glucose ---------- */
order("f170-thirst-chain","3.1.2.effects","apply","Put these steps in order to explain why a person with very high blood glucose is thirsty.",["Blood glucose is very high","The kidneys cannot reabsorb all of the glucose","Glucose in the urine keeps water there by osmosis","The person makes a large volume of urine","The body loses water, so the person is thirsty"],
 "The glucose holds water in the kidney tubules, so less water returns to the blood.","The person does not make more urine because of drinking more. The loss of water comes first.","What stays in the urine when there is too much of it? What does this substance do to water?"),
s("f170-hypo-brain","3.1.2.effects","core","Why can very low blood glucose make a person confused?","The brain gets too little glucose for respiration.",
 [["The brain gets too much oxygen from the blood.","Low blood glucose does not increase the oxygen in the blood."],["The kidneys keep all of the glucose for themselves.","The kidneys return glucose to the blood. They do not keep it."],["The blood vessels in the brain become blocked.","Damage to blood vessels is a long-term effect of high glucose, not of low glucose."]],
 "The brain gets too little glucose for respiration.","Brain cells need a constant supply of glucose from the blood.","Low glucose affects the brain quickly. High glucose usually damages the body slowly.","What do brain cells use glucose for?"),
w("f170-type2-lifestyle","3.1.2.effects","apply","A man of 52 has type 2 diabetes. He smokes, and he does very little exercise.\n\nOutline two changes that could lower his risk of long-term problems.",
 [["More exercise: his muscles take up more glucose, so his blood glucose falls.",["exercise helps his cells to respond better to insulin"],["he gets fitter"]],
  ["Stop smoking: this lowers his risk of heart disease and damage to blood vessels.",["fewer problems with his heart and blood vessels"],["smoking is bad for him"]],
  ["Change his diet, for example eat less sugar: his blood glucose rises less after meals.",["he loses weight, so his cells respond better to insulin"],["he eats well"]]],
 "If he does more exercise, his muscles take up more glucose, so his blood glucose falls. If he stops smoking, he has a lower risk of heart disease and damage to his blood vessels.",
 "Two of these three changes are enough. Give a reason for each one.","These changes lower the risk. They do not cure the diabetes.","Use the details in the question. What does he do now that he could change?",{needPoints:2}),

/* ---------- 3.1.2 Water balance ---------- */
w("f170-adh-recovery","3.1.2.water","apply","After a runner drinks water, their plasma concentration falls back to its usual level. Their blood pressure stays the same. Explain how the change in plasma concentration affects ADH release and water reabsorption.",
 [["The stimulus for ADH release becomes weaker as plasma concentration falls.",["osmoreceptors detect that the plasma is less concentrated than before"],["blood pressure has fallen"]],
  ["Less ADH is released than when the plasma was concentrated.",["ADH release returns towards its usual level"],["all ADH release stops"]],
  ["The collecting ducts become less permeable to water, so less water is reabsorbed.",["less water returns from the collecting ducts to the blood because their water permeability falls"],["the kidneys stop filtering"]]],
 "As the plasma returns to its usual concentration, the stimulus for ADH release weakens. Less ADH is released. The collecting ducts become less permeable to water, so less water returns to the blood.",
 "Compare recovery with the earlier, more concentrated state. The unchanged blood pressure does not tell you whether plasma concentration has changed.",
 "ADH release can fall without stopping altogether.","Which change do the osmoreceptors detect?"),
sort("f170-water-tests","3.1.2.water","core","Sort each statement: is it about blood pressure or about how concentrated the plasma is?",["Blood pressure","Concentration of the plasma"],
 [["It is measured with a cuff on the arm",0],["The unit is mmHg",0],["It measures the force per unit area on artery walls",0],["It needs a sample of blood",1],["It shows if there is too little water for the solutes",1]],
 "Blood pressure: force per unit area on artery walls, measured with a cuff in mmHg. Concentration of the plasma: a sample of blood, it shows if there is too little water for the solutes.",
 "The heart and the blood vessels can keep the pressure normal for some time after a person loses water.","A normal blood pressure does not prove that the body has enough water.","Which test needs a needle?"),
s("f170-urine-runner","3.1.2.water","core","A runner sweats for two hours and drinks nothing. What will her urine be like?","A small volume of concentrated urine",
 [["A large volume of dilute urine","This happens when a person drinks a lot of water."],["A large volume of concentrated urine","More ADH is released, so less water leaves in the urine."],["A small volume of dilute urine","The kidneys return more water to the blood, so the urine is concentrated."]],
 "A small volume of concentrated urine","She has lost water, so more ADH is released. Her kidneys return more water to the blood.","More ADH means less urine, not more.","Does her body need to keep water or to lose it?"),
s("f170-weak-adh","3.1.2.water","apply","A patient’s kidneys respond poorly to ADH. His doctor tells him to drink water through the day. Why does this help?","It replaces the extra water lost in his urine",
 [["It makes his kidneys respond to ADH again","Water does not change the response to ADH."],["It makes his urine become more concentrated","More water makes urine more dilute."],["It stops his kidneys filtering so much blood","Drinking does not stop filtration."]],
 "It replaces the extra water lost in his urine","His kidneys return less water to the blood. Drinking keeps the concentration of his plasma normal.","Drinking helps with the effect. It does not cure the cause.","What does ADH normally do? What does he lose when it does not work well?"),

/* ---------- 3.2.1 Reading a nerve impulse trace ---------- */
match("f170-trace-match","3.2.1.trace","core","The graph shows a nerve impulse at one point on a neurone. Match each point to its name.",[["Point A","Resting potential"],["Point B","Depolarisation"],["Point C","Repolarisation"],["Point D","Hyperpolarisation"]],
 "A is at rest. At B the inside becomes less negative. At C it returns towards the resting value. At D it is more negative than at rest.","B and C have the same value, −20 mV. The direction of the line shows which is which.","Is the line rising or falling at each point? Which point is below the dashed line?",{figure:trace}),
n("f170-trace-change","3.2.1.trace","apply","The graph shows a nerve impulse. By how many millivolts does the membrane potential change from the resting level to the peak?",100,"mV",
 "The line goes from −70 mV to +30 mV. It is 70 mV up to zero, and then 30 mV more.",
 [[40,"This takes 30 away from 70. The line crosses zero, so add the two parts."],[30,"This is the value at the peak. Start from −70 mV."],[70,"This is the change from rest to zero. The line goes higher than zero."],[110,"This starts from the lowest point, −80 mV. Start from the resting level."]],
 "When a change crosses zero, add the part below zero to the part above zero.","How far is it from −70 to 0? How far is it from 0 to +30?",{figure:trace}),
s("f170-polarised","3.2.1.trace","core","At rest, the membrane of a neurone is polarised. What does this mean?","The inside is negative compared with the outside.",
 [["The inside is positive compared with the outside.","This is true only for a short time, at the peak of an impulse."],["The inside and the outside have the same charge.","Then the membrane potential would be 0 mV. At rest it is about −70 mV."],["The inside has no charged particles.","There are charged particles on both sides. The balance is different."]],
 "The inside is negative compared with the outside.","The two sides have a different charge. The resting potential is about −70 mV.","‘At rest’ does not mean 0 mV.","Is −70 mV above or below zero?"),
s("f170-hyperpolar-harder","3.2.1.trace","apply","Look at point D on the graph. Why does it need a larger change than usual to start a new impulse at this time?","The potential is further below the threshold",
 [["The membrane potential is closer to the threshold","At D it is below the resting level."],["The sodium ion channels have been destroyed","They are not destroyed."],["The membrane potential is still above zero","At D it is below the resting level."]],
 "The potential is further below the threshold","The threshold is above the resting level. At D the inside is more negative than at rest, so it is further from the threshold.","A more negative value is further from zero.","Is D above or below the dashed line? Is the threshold above or below this line?",{figure:trace}),

/* ---------- 3.2.2 Sections of the brain and spinal cord ---------- */
s("f170-neck-plane","3.2.2.planes","core","The scan shows a slice through a person’s neck. Which kind of section is it?","Transverse, because it cuts across the spinal cord.",
 [["Transverse, because it cuts from top to bottom.","A cut from top to bottom is a vertical section."],["Vertical, because it cuts across the spinal cord.","A cut across is a transverse section."],["Vertical, because it shows the brain above the cord.","This scan shows only one level. The brain is not in it."]],
 "Transverse, because it cuts across the spinal cord.","The spinal cord looks like a round disc, so the cut goes across it.","A long structure looks round when you cut across it, like a slice of cucumber.","What shape is the spinal cord in this scan?",{figure:neck}),
sort("f170-plane-sort","3.2.2.planes","core","Which section shows each view? Sort the views.",["Vertical section (VS)","Transverse section (TS)"],
 [["The cerebrum above the cerebellum",0],["The medulla that leads down into the spinal cord",0],["The spinal cord as a round disc",1],["The left and right sides of the cord at one level",1]],
 "Vertical section: the cerebrum above the cerebellum, the medulla that leads down into the spinal cord. Transverse section: the cord as a round disc, the left and right sides at one level.",
 "A vertical section cuts from top to bottom. A transverse section cuts across.","No single section shows everything.","Which views show one part above another?"),
s("f170-brain-back","3.2.2.planes","core","The scan is a vertical section of the head. The face is on the left. Which region is at the back, below the cerebrum?","The cerebellum",
 [["The hypothalamus","The hypothalamus is small and lies near the middle of the brain."],["The pituitary gland","The pituitary gland is very small and hangs below the hypothalamus."],["The spinal cord","The spinal cord runs down into the neck."]],
 "The cerebellum","The cerebellum controls balance and coordinated movement.","The cerebrum is the large folded region at the top. The cerebellum is the smaller one below it at the back.","Find the smaller region with a branching pattern. What does it control?",{figure:brain}),
s("f170-plane-choose","3.2.2.planes","apply","A tumour may press on the left side of a patient’s spinal cord. The doctor wants to compare the left and right sides at that level. Which section is best?","A transverse section, because it shows both sides at one level.",
 [["A transverse section, because it shows the whole length of the cord.","A cut across shows only one level, not the whole length."],["A vertical section, because it shows both sides at one level.","A vertical section shows many levels. It does not show the whole of both sides."],["A vertical section, because it cuts across the spinal cord.","A vertical section cuts from top to bottom."]],
 "A transverse section, because it shows both sides at one level.","The choice depends on the question that the doctor asks.","A vertical section shows more levels, but this does not make it better for every question.","Which cut gives a view of the left side next to the right side?"),

/* ---------- 3.3.1 Variations in sex traits ---------- */
s("f170-intersex-meaning","3.3.1.variation","core","What does a variation in sex traits (intersex) mean?","Sex traits that differ from typical male or female",
 [["A person has an infection of the reproductive system","It is not an infection."],["A person has reached puberty later than others","Late puberty is not the meaning."],["A person is not able to have any children","Fertility varies. It is not the meaning."]],
 "Sex traits that differ from typical male or female","The structures, the hormone levels or the chromosomes are different from the typical male or female pattern.","It is a natural variation, not a disease that a person catches.","Is it present from birth, or does it start later?"),
order("f170-variation-chain","3.3.1.variation","apply","Before birth, the cells of a baby respond weakly to testosterone. Put the possible effects in order.",["The cells respond weakly to testosterone before birth","The reproductive structures develop differently","The baby is born with a variation in sex traits","At puberty, features such as body hair develop differently"],
 "Hormones help to direct development before birth. They act again at puberty.","The hormone may be present in a normal amount. The response of the cells also matters.","Which effects happen before birth? Which one happens many years later?"),
s("f170-low-testosterone","3.3.1.variation","apply","A young man’s testes release very little testosterone. Which effect is most likely?","He has less facial hair, and he makes fewer sperm.",
 [["He has more facial hair, and he makes more sperm.","This is the opposite. Testosterone increases both of these."],["He has the usual facial hair, and he makes egg cells.","Testes do not make egg cells."],["His chromosomes change, and he makes no hormones.","Hormone levels do not change a person’s chromosomes."]],
 "He has less facial hair, and he makes fewer sperm.","Testosterone controls secondary sexual characteristics, such as facial hair. It is also needed to make sperm.","Hormones affect the body and the production of gametes.","What does testosterone normally do at puberty?"),

/* ---------- 3.3.2 Hormones in pregnancy and at birth ---------- */
sort("f170-pregnancy-birth","3.3.2.pregnancy","core","Sort each change: does it happen during pregnancy, or near the time of birth?",["During pregnancy","Near the time of birth"],
 [["Progesterone keeps the lining of the uterus in place",0],["FSH and LH stay low, so another ovulation does not occur",0],["Oestrogen rises compared with progesterone",1],["The muscle of the uterus contracts strongly",1]],
 "During pregnancy: progesterone keeps the lining in place, FSH and LH stay low. Near the time of birth: oestrogen rises compared with progesterone, the uterus contracts strongly.",
 "During pregnancy, the lining must stay in place. At birth, the muscle must push the baby out.","The uterus should not contract strongly until the time of birth.","Which changes keep the baby in the uterus? Which ones push it out?"),
s("f170-progesterone-drug","3.3.2.pregnancy","apply","A doctor gives progesterone to a woman in early pregnancy, because her own level is low. What does the progesterone do?","It helps to keep the lining of the uterus in place.",
 [["It makes the muscle of the uterus contract strongly.","This would push the baby out too early. Oxytocin causes strong contractions at birth."],["It makes her ovary release another egg.","High progesterone and oestrogen suppress FSH and LH release, preventing another ovulation."],["It turns the lining of the uterus into the placenta.","Progesterone does not do this. It keeps the lining in place."]],
 "It helps to keep the lining of the uterus in place.","If progesterone falls, the lining breaks down. Then the embryo cannot stay in the uterus.","A fall in progesterone causes a period. In pregnancy, the level must stay high.","What happens to the lining when progesterone falls at the end of a cycle?"),

/* ---------- 3.3.3 Pregnancy in later life ---------- */
sort("f170-later-sort","3.3.3.pregnancy","core","Sort each statement about pregnancy in later life.",["Possible advantage","Possible disadvantage"],
 [["The parents may have a more secure income",0],["The parents may have more life experience",0],["It can take longer to become pregnant",1],["The risk of a miscarriage is higher",1],["The baby is more likely to have an extra chromosome",1]],
 "Possible advantage: a more secure income, more life experience. Possible disadvantage: it can take longer to become pregnant, a higher risk of a miscarriage, an extra chromosome is more likely.",
 "The advantages depend on the person. The disadvantages are changes in risk.","A higher risk does not mean that the problem will happen.","Which statements are about biology? Which ones are about the parents’ lives?"),
n("f170-later-risk","3.3.3.pregnancy","apply","In an example set of data, 1 in 1200 pregnancies at age 25 has an extra chromosome. At age 40, it is 1 in 100. How many times higher is the risk at age 40?",12,"times",
 "Divide 1200 by 100. In 1200 pregnancies, there is 1 case at age 25 and there are 12 cases at age 40.",
 [[1100,"This is a difference. ‘How many times’ means that you divide."],[1.6,"Do not divide the ages. Use the two risks."],[100,"This is part of the risk at age 40. Compare it with the risk at age 25."]],
 "The risk is higher at age 40, but 99 of every 100 pregnancies do not have the extra chromosome.","How many cases would there be in 1200 pregnancies at age 40?"),

/* ---------- 4.1.1 The capsule ---------- */
order("f170-layers-order","4.1.1.capsule","core","Put the layers of this bacterium in order, from the outside to the inside.",["Capsule (slime layer)","Peptidoglycan cell wall","Cell surface membrane","Cytoplasm"],
 "Not all bacteria have a capsule. If there is one, it is the outermost layer.","The cell wall is outside the membrane, not inside it.","Which layer helps bacteria to stick to surfaces?")
]);
})();
