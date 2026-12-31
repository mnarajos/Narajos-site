/* F170 lessons for OCR v8 statements that had questions but no Learn teaching (added 22 December 2026).
   1.1.5 inheritance; 1.2.2 nervous tissue and blood; 2.1.2 blood vessels, liver, gut, kidney, airways, muscle and bone;
   2.1.4 artificial organs; 2.2.2 blood and lymphatic systems; 2.2.3 measuring tools; 3.2.1 divisions of the nervous system;
   4.1.4 cultures and safety records. Scope follows the specification's "to include" and "does not include" notes.
   Drafts for teacher review. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, C = window.KeystoneGapCommonsPhoto, mic = "/assets/micrographs/", hb = "/human-biology/", bank = "/assets/diagram-bank/", clin = "/assets/clinical-photos/";
  window.KeystoneGapLessons([
    { k: "f170/1.1.5.inheritance", p: false, t: "How are characteristics inherited?",
      g: "Use alleles, genotype and phenotype to predict offspring with a Punnett square, and explain mitochondrial inheritance.",
      h: ["Genotype is the alleles a person has; phenotype is the characteristic that results.",
          "A recessive allele shows only when both alleles are recessive.",
          "Mitochondrial DNA is inherited from the mother only."],
      s: [
        ["i", "alleles", "Alleles, genotype and phenotype", [
          "A gene is a length of DNA that codes for a protein. Different versions of the same gene are called alleles. A person inherits one allele of each gene from each parent. The genotype is the pair of alleles a person has, such as Ff. The phenotype is the characteristic that results.",
          "A dominant allele shows in the phenotype even when only one copy is present. A recessive allele shows only when both alleles are recessive. Cystic fibrosis is caused by a recessive allele, f. A person with the genotype Ff does not have cystic fibrosis but can pass the f allele on: they are a carrier."]],
        ["c", "carrier", "A person has the genotype Ff, where f is the recessive allele for cystic fibrosis. What is their phenotype?", "No cystic fibrosis, but a carrier.",
          [["Cystic fibrosis, as f is present.", "A recessive allele shows only when both alleles are recessive."], ["Mild cystic fibrosis in half the cells.", "The dominant allele F is present in every cell, so the condition does not show."], ["It cannot be predicted from Ff.", "With one dominant allele, the phenotype is the dominant one."]],
          "One dominant allele F is enough for the phenotype without cystic fibrosis. The person carries f.", "Which allele shows when the two alleles are different?"],
        ["i", "punnett", "A monohybrid cross", [
          "A monohybrid cross follows one gene. In the Punnett square below both parents are Rr. Each parent's gametes carry R or r. Each box combines one gamete from each parent, and the four boxes are equally likely: 1 RR, 2 Rr and 1 rr.",
          "So 3 in 4 offspring are expected to show the dominant characteristic and 1 in 4 the recessive one, a 3 : 1 ratio. These are probabilities for each child, not a promise about a family of four."],
          [F(hb + "punnett-cross.svg", 280, 300, "A Punnett square for a cross between two Rr parents. One parent's gametes, R and r, are along the top and the other's down the side. The four boxes read RR, Rr, Rr and rr. R is dominant in this example.", "Each box combines one gamete from each parent.")]],
        ["c", "chance", "Both parents are carriers of cystic fibrosis (Ff). What is the chance that a child has cystic fibrosis?", "1 in 4, with genotype ff.",
          [["1 in 2, with genotype Ff.", "Ff children are carriers and do not have the condition."], ["3 in 4, with genotype FF.", "3 in 4 is the chance of not having the condition."], ["0, as both parents are healthy.", "Each carrier parent can pass on f, so ff is possible."]],
          "The cross Ff × Ff gives 1 FF, 2 Ff and 1 ff, so 1 in 4 are ff.", "Draw the Punnett square for Ff × Ff."],
        ["i", "dihybrid", "A dihybrid cross", [
          "A dihybrid cross follows two genes at once. If the genes are on different chromosomes they are inherited independently. A parent with the genotype AaBb makes four kinds of gamete in equal numbers: AB, Ab, aB and ab. Each gamete has one allele of each gene."]],
        ["c", "gametes", "Which gametes can a parent with the genotype AaBb make?", "AB, Ab, aB and ab.",
          [["Aa and Bb, and no others.", "A gamete carries one allele of each gene, not both alleles of one gene."], ["AB and ab only.", "Independent inheritance also gives Ab and aB."], ["A, a, B and b.", "Each gamete needs one allele of each of the two genes."]],
          "Each gamete receives one allele of each gene, in every combination.", "How many alleles of each gene does a gamete carry?"],
        ["i", "dihybrid-square", "Reading a dihybrid Punnett square", [
          "Albinism and cystic fibrosis are both caused by recessive alleles, a and f, and the two genes are on different chromosomes. In the square below both parents are AaFf, so they are carriers of both conditions. Each parent makes four kinds of gamete, so there are 4 × 4 = 16 boxes, and the 16 boxes are equally likely.",
          "To read a box, take one gene at a time. For example, the box Aaff has one A, so the child does not have albinism. The same box has two f alleles, so the child has cystic fibrosis. Counting the boxes gives the expected ratio of phenotypes: 9 with neither condition, 3 with cystic fibrosis only, 3 with albinism only and 1 with both, or 9 : 3 : 3 : 1."],
          [F(hb + "dihybrid-cross-reading.svg", 360, 500, "A Punnett square with 16 boxes for two parents who are both AaFf. The gametes AF, Af, aF and af are along the top and down the side. Nine boxes have at least one A and one F. Three boxes, AAff, Aaff and Aaff, have two f alleles and at least one A. Three boxes, aaFF, aaFf and aaFf, have two a alleles and at least one F. One box is aaff.", "A dihybrid cross, AaFf × AaFf. The marks in the boxes show the phenotype.")]],
        ["c", "dihybrid-read", "Use the Punnett square for AaFf × AaFf. What is the chance that a child has cystic fibrosis but not albinism?", "3 in 16, the boxes AAff, Aaff and Aaff.",
          [["1 in 16, the box aaff.", "A child who is aaff has both conditions."], ["4 in 16, every box with ff.", "One of these four boxes is aaff, and that child also has albinism."], ["9 in 16, the boxes with A and F.", "These children have neither condition."]],
          "The child must have two f alleles and at least one A. Three of the 16 boxes fit: AAff, Aaff and Aaff.", "Which boxes have two f alleles? Which of those also have at least one A?"],
        ["i", "mito", "Mitochondrial inheritance", [
          "Mitochondria contain a small amount of their own DNA, called mtDNA. The mitochondria of an embryo come from the egg, so mtDNA is inherited from the mother only. An advantage is that mtDNA can be used to trace the mother's line of a family. A disadvantage is that a mother with faulty mtDNA can pass a mitochondrial disease to all her children.",
          "In mitochondrial replacement therapy, the nuclear DNA of the parents is placed into a donor egg that has healthy mitochondria and has had its own nucleus removed. The child has nuclear DNA from the mother and the father and mtDNA from the donor, so the child has three biological parents."]],
        ["c", "father", "A father has a disease caused by faulty mtDNA. The mother's mitochondria are healthy. Which of their children could inherit the disease?", "None of their children.",
          [["All of their sons.", "The embryo's mitochondria come from the egg, not the sperm."], ["All of their daughters.", "The embryo's mitochondria come from the egg, not the sperm."], ["Half of all their children.", "mtDNA does not follow the 1 in 2 pattern of nuclear alleles."]],
          "mtDNA is passed on in the egg, so a father does not pass on his mtDNA.", "Which gamete supplies the embryo's mitochondria?"],
        ["w", "three-parents", "Explain why a child born after mitochondrial replacement therapy is said to have three biological parents.",
          ["Nuclear DNA comes from the mother and the father.", "Mitochondrial DNA comes from the donor of the egg.", "So the child has DNA from three people."],
          "The child's nuclear DNA comes from the mother and the father. The mitochondria, with their mtDNA, come from the donor egg. The child therefore has DNA from three people.", "Where does each kind of DNA come from?"]
      ] },
    { k: "f170/1.2.2.nervousblood", p: false, t: "How are bone, nervous tissue and blood organised?",
      g: "Explain why bone and cartilage are special connective tissues, why sensory, relay and motor neurones differ, and why blood is a special tissue.",
      h: ["Bone and cartilage are special connective tissues: both have cells in a matrix that contains fibres.",
          "Sensory neurones carry impulses to the CNS, relay neurones link neurones in it, motor neurones carry impulses to effectors.",
          "Blood is a tissue: red cells, white cells and platelets carried in plasma."],
      s: [
        ["i", "connective", "Bone and cartilage: special connective tissues", [
          "Connective tissue holds the body together. All connective tissue has cells, and the cells sit in a material called the matrix. The matrix contains fibres, such as collagen and elastin.",
          "Bone and cartilage have these same three parts, so they are connective tissues. They are special types because each has its own cells and its own kind of matrix. The table compares them.",
          "In an exam, name the cells, the matrix or the fibres. A function, such as ‘bone is strong’, does not say why the tissue is special."],
          null, { caption: "Bone and cartilage compared", head: ["Feature", "Bone", "Cartilage"], rows: [
            ["Cells", "Osteocytes", "Chondrocytes"],
            ["Matrix", "Hardened with calcium (calcified)", "Firm, like a stiff gel (gelatinous)"],
            ["Fibres", "Collagen", "Collagen, and elastin in some types"]] }],
        ["c", "bone-special", "Which statement explains why bone is a type of connective tissue?", "It has cells in a matrix that contains fibres.",
          [["It is strong and it supports the body.", "These are functions. The question is about what the tissue is made of."], ["It contracts to pull on tendons.", "Muscle contracts. Bone does not."], ["It has a sheet of cells on a basement membrane.", "This describes epithelial tissue."]],
          "All connective tissue has cells, a matrix and fibres. Bone has osteocytes in a matrix with collagen fibres, hardened by calcium.", "Look for the three parts that every connective tissue has."],
        ["i", "nervous", "Nervous tissue", [
          "A cell is the smallest unit that can carry out the processes of life. A tissue is a group of similar cells that work together. Nervous tissue is made of neurones (nerve cells), which carry electrical impulses, and supporting cells that protect and insulate them.",
          "A sensory neurone carries impulses from a receptor towards the central nervous system (the brain and spinal cord). A relay neurone lies inside the central nervous system and links neurones together. A motor neurone carries impulses from the central nervous system to an effector, which is a muscle or a gland."],
          [F(hb + "reflex-pathway.svg", 300, 330, "A withdrawal reflex arc. A flame is the stimulus below a fingertip, where a receptor sits at the end of a sensory neurone. The sensory neurone runs to the spinal cord, where it meets a relay neurone at a synapse. The relay neurone meets a motor neurone at a second synapse, and the motor neurone runs out to a muscle, the effector. Each neurone and its name share a colour.", "Sensory, relay and motor neurones in a withdrawal reflex.")]],
        ["c", "motor", "Which neurone carries impulses from the spinal cord to a muscle?", "A motor neurone.",
          [["A sensory neurone.", "A sensory neurone carries impulses from a receptor towards the central nervous system."], ["A relay neurone.", "A relay neurone links neurones inside the central nervous system."], ["A receptor cell.", "A receptor detects a stimulus. It does not carry impulses to a muscle."]],
          "Motor neurones carry impulses out of the central nervous system to effectors.", "Which neurone ends at an effector?"],
        ["i", "neurone-build", "Why the three neurones look different", [
          "Every neurone has a cell body, which contains the nucleus, and fibres that carry impulses. A long fibre that carries impulses away from the cell body is called an axon. A layer called the myelin sheath insulates many long fibres, so impulses travel faster. The three types differ because their functions differ."],
          [F(hb + "neurone-types.svg", 360, 492, "Three neurones, drawn from left to right in the direction of the impulse. The sensory neurone has a long fibre, with its cell body on a short stalk above the middle. The relay neurone is short and has many branches on both sides of its cell body. The motor neurone has a cell body with short dendrites on the left, then one long axon covered by sections of myelin sheath, which ends in several branches on the right.", "The three types of neurone. They are not drawn to the same scale. The arrows show the direction of the impulse.")],
          { caption: "How the structure of each neurone suits its function", head: ["Neurone", "Structure and reason"], rows: [
            ["Sensory", "One long fibre brings impulses from the receptor. It continues into the CNS. So impulses can travel a long way, for example from the skin."],
            ["Relay", "It is short and has many branches. So it can connect with many other neurones close to it in the CNS."],
            ["Motor", "Many short dendrites receive impulses from other neurones. One long axon carries impulses all the way to a muscle or a gland."]] }],
        ["c", "motor-build", "Which feature lets a motor neurone carry an impulse from the spinal cord to a muscle in the foot?", "It has one long axon.",
          [["It has many short dendrites.", "Dendrites receive impulses from other neurones. They are short."], ["It has a receptor at one end.", "Receptors pass impulses to sensory neurones."], ["Its whole length is in the CNS.", "That describes a relay neurone."]],
          "The axon of a motor neurone is long, so it can reach a muscle that is far from the spinal cord.", "How far is it from the spinal cord to the foot?"],
        ["i", "blood", "Blood as a tissue", [
          "Blood is a special form of tissue. In most tissues the cells stay in place. In blood they are carried in a watery liquid, the plasma. Red blood cells carry oxygen. White blood cells defend the body against infection. Platelets help blood to clot.",
          "Plasma is mostly water. It carries dissolved molecules and ions, such as glucose, amino acids, urea, hormones, antibodies and mineral ions."]],
        ["c", "plasma", "Which part of blood carries dissolved glucose, hormones and ions?", "The plasma.",
          [["The platelets.", "Platelets help blood to clot."], ["The red blood cells.", "Red blood cells carry oxygen."], ["The white blood cells.", "White blood cells defend against infection."]],
          "Plasma is the liquid part of blood and carries dissolved substances.", "Which part of blood is a liquid?"],
        ["w", "blood-tissue", "Explain why blood is described as a tissue.",
          ["A tissue is a group of cells that work together for a function.", "Blood contains red blood cells, white blood cells and platelets in plasma.", "Together they transport substances and defend the body."],
          "A tissue is a group of cells that work together. Blood contains red blood cells, white blood cells and platelets carried in plasma, and together they transport substances and defend the body.", "Start with what a tissue is."]
      ] },
    { k: "f170/2.1.2.vessels", p: false, t: "How does the structure of a blood vessel suit its function?",
      g: "Compare arteries, veins and capillaries, link each structure to its function, and explain why each organ has its own artery and vein.",
      h: ["Arteries: thick, elastic walls for blood at high pressure.", "Veins: thin walls, wide lumen and valves for blood at low pressure.", "Capillaries: walls one cell thick for exchange."],
      s: [
        ["i", "three", "Three types of vessel", [
          "Arteries carry blood away from the heart at high pressure. Their walls are thick, with smooth muscle and elastic tissue. The wall stretches as blood surges through and then recoils. The smooth muscle contracts or relaxes to control the flow of blood to each organ.",
          "Veins carry blood back to the heart at low pressure. Their walls are thinner, the lumen (the space inside) is wider, and valves stop blood flowing backwards.",
          "Capillaries are tiny vessels with walls one cell thick, so substances diffuse only a short distance between the blood and the tissues."],
          [F(bank + "blood-vessels-compared.svg", 374, 296, "Cross-sections of three blood vessels. The artery has a thick wall and a small lumen. The vein has a thin wall and a wide lumen. The capillary is tiny, with a wall one cell thick.", "Not to scale: a capillary is far smaller than an artery or a vein.")]],
        ["c", "valves", "Which feature helps a vein return blood to the heart at low pressure?", "Valves that stop backflow.",
          [["A wall one cell thick.", "That describes a capillary."], ["Thick layers of elastic tissue.", "That describes an artery."], ["A very narrow lumen.", "A vein has a wide lumen."]],
          "Blood in veins is at low pressure, so valves keep it moving one way.", "What stops blood flowing backwards?"],
        ["c", "thin", "Why are capillary walls one cell thick?", "To give a short diffusion distance.",
          [["To withstand very high pressure.", "Thick walls, not thin ones, withstand high pressure."], ["To stop blood flowing backwards.", "Valves in veins do that."], ["To pump blood along the vessel.", "The heart pumps the blood."]],
          "Exchange between blood and tissues is by diffusion, which is faster over a short distance.", "What happens at capillaries?"],
        ["i", "own", "Why each organ has its own artery and vein", [
          "Each organ has its own route for blood. An artery brings blood to the organ and a vein takes blood away. For example, the renal artery brings blood to the kidney, and the renal vein takes blood away from it.",
          "The cells in every organ need oxygen and glucose for respiration, and they make waste such as carbon dioxide. Because an organ has its own artery, it receives blood that has not already given up its oxygen to another organ. The vein takes away the waste, with any hormones that the organ has made. The flow to one organ can also change on its own. During exercise, for example, more blood goes to the muscles.",
          "There are two special cases. The liver also receives blood from the gut. The pulmonary artery takes blood with little oxygen to the lungs, and the pulmonary veins bring blood with plenty of oxygen back to the heart."]],
        ["c", "thyroid-vein", "The thyroid gland releases a hormone into the blood. What carries the hormone away from the gland?", "The vein that leaves the gland.",
          [["The artery that enters the gland.", "An artery brings blood to an organ. The hormone has not been added yet."], ["A nerve that leaves the gland.", "Nerves carry impulses, not hormones."], ["A duct that leaves the gland.", "Endocrine glands such as the thyroid have no ducts. They release hormones into the blood."]],
          "Blood leaves an organ in a vein, so the vein takes away the hormones that the organ has released.", "Does blood leave an organ in an artery or in a vein?"],
        ["w", "own-supply", "Explain why each organ needs its own artery and its own vein.",
          ["The artery brings oxygen and glucose, which the cells need for respiration.", "This blood has not already given up its oxygen to another organ.", "The vein takes away carbon dioxide and other waste."],
          "The artery brings blood with oxygen and glucose, which the cells of the organ need for respiration. This blood has not already given up its oxygen to another organ. The vein takes away carbon dioxide and other waste.", "What do the cells need? What do they need to lose?"],
        ["w", "artery", "Explain how the structure of an artery suits its function.",
          ["An artery carries blood away from the heart at high pressure.", "The thick wall withstands the pressure.", "Elastic tissue stretches and recoils, which keeps the blood flowing."],
          "An artery carries blood away from the heart at high pressure. Its thick wall withstands this pressure, and its elastic tissue stretches and then recoils, which helps to keep the blood flowing.", "Think about pressure."]
      ] },
    { k: "f170/2.1.2.liver", p: false, t: "How is the liver built to process blood?",
      g: "Describe the liver's two blood supplies and how hepatocytes are arranged around sinusoids and canaliculi.",
      h: ["Hepatic artery: oxygen for respiration. Hepatic portal vein: absorbed substances from the gut.", "Blood flows through sinusoids past hepatocytes.", "Bile leaves in canaliculi, separate from the blood."],
      s: [
        ["i", "supply", "Two blood supplies", [
          "The liver has a double blood supply. The hepatic artery brings oxygenated blood from the aorta. The hepatic portal vein brings blood from the gut, rich in absorbed products of digestion such as glucose and amino acids. Blood leaves the liver in the hepatic vein.",
          "The liver needs both supplies. Its cells are very active, so they need a lot of oxygen for aerobic respiration. Portal blood still supplies oxygen after passing through the gut. It also brings newly absorbed substances to the liver for storage or processing."]],
        ["c", "portal", "Which vessel carries absorbed glucose from the gut to the liver?", "The hepatic portal vein.",
          [["The hepatic artery alone.", "The hepatic artery brings oxygenated blood from the aorta."], ["The hepatic vein.", "The hepatic vein carries blood away from the liver."], ["The bile duct.", "The bile duct carries bile, not blood."]],
          "Blood from the gut reaches the liver first, in the hepatic portal vein.", "Which vessel links the gut to the liver?"],
        ["i", "cells", "Hepatocytes, sinusoids and canaliculi", [
          "Inside the liver, blood from both supplies flows through wide channels called sinusoids (sinuses). Plates of liver cells, called hepatocytes, lie beside the sinusoids. Hepatocytes take up, store and change substances from the blood. For example, they store glucose as glycogen and break down toxins such as alcohol. They also change ammonia, which is very toxic, into urea, which is less toxic. The blood carries the urea to the kidneys, which excrete it.",
          "Hepatocytes also make bile. They release it into tiny channels between adjacent hepatocytes. These channels, called canaliculi, drain into the bile ducts. Blood and bile flow in separate channels, in opposite directions."],
          [F(bank + "liver-sinusoid-canaliculus.svg", 364, 226, "Blood flows right along a wide sinusoid beside hepatocytes. Bile flows left along a narrow canaliculus between adjacent hepatocytes.", "Blood in a sinusoid and bile in a canaliculus flow in opposite directions.")]],
        ["c", "bile", "Into which channels do hepatocytes release bile?", "The canaliculi.",
          [["The sinusoids.", "Sinusoids carry blood."], ["The hepatic artery.", "The hepatic artery brings blood to the liver."], ["The portal vein.", "The portal vein brings blood from the gut."]],
          "Bile drains through canaliculi to the bile ducts.", "Which channel does not carry blood?"],
        ["w", "double-supply", "Explain why the liver has a double blood supply.",
          ["The hepatic artery brings oxygen, which hepatocytes need for aerobic respiration.", "The hepatic portal vein brings absorbed substances, such as glucose, straight from the gut.", "So hepatocytes can store or change these substances before the blood reaches the rest of the body."],
          "The hepatic artery brings blood with plenty of oxygen, which the active hepatocytes need for aerobic respiration. The hepatic portal vein brings absorbed substances such as glucose from the gut. Hepatocytes can store them, or break down toxins, before the blood reaches the rest of the body.", "Name the two vessels. Where does each vessel come from? How does its blood support the liver?"]
      ] },
    { k: "f170/2.1.2.gut", p: false, t: "What happens in each part of the gut?",
      g: "Give the order of the parts of the gastrointestinal system and link the structure of the stomach and intestines to their functions.",
      h: ["Order: buccal cavity, oesophagus, stomach, small intestine, large intestine.", "Stomach: cardiac sphincter at the top, pyloric sphincter at the bottom; secretions reach the stomach through gastric pits.", "The ileum absorbs digested food. The colon reabsorbs water and forms faeces."],
      s: [
        ["i", "route", "From the buccal cavity to the stomach", [
          "Food moves through the gastrointestinal system in this order: buccal cavity (mouth), oesophagus, stomach, small intestine, large intestine. In the buccal cavity, teeth break food up and saliva starts to digest starch. Smooth muscle in the wall of the oesophagus contracts in waves, called peristalsis, and pushes food to the stomach."]],
        ["i", "stomach", "The stomach", [
          "The stomach has a ring of muscle, called a sphincter, at each end, so it can be closed while food is digested. The cardiac sphincter, at the top, stops the acid contents moving back into the oesophagus. The pyloric sphincter, at the bottom, lets food through to the small intestine a little at a time.",
          "Gastric pits are openings in the stomach lining. Glands opening into them release hydrochloric acid and an inactive enzyme that becomes pepsin in acidic conditions. Pepsin digests protein. Mucus helps protect the lining from acid and enzymes. A little absorption happens in the stomach, for example of alcohol, but most happens in the small intestine."]],
        ["c", "sphincter", "What is the function of the pyloric sphincter, at the bottom of the stomach?", "It controls food entering the small intestine.",
          [["It makes the acid that kills microbes.", "Glands opening into the gastric pits secrete acid."], ["It absorbs most of the digested food.", "Most nutrient absorption happens in the small intestine."], ["It stops acid moving back into the oesophagus.", "That is the function of the cardiac sphincter, at the top of the stomach."]],
          "The pyloric sphincter releases food to the small intestine a little at a time.", "Where does food go after the stomach?"],
        ["i", "small", "The small intestine", [
          "Food enters the duodenum, where it mixes with pancreatic enzymes and bile. It then passes through the jejunum to the ileum. Villi give the small intestine a large surface area for absorption. Glucose and amino acids enter blood capillaries in the villi."]],
        ["c", "ileum", "Which of these regions has villi that absorb digested nutrients?", "The ileum.",
          [["The stomach.", "Little is absorbed in the stomach."], ["The colon.", "The colon mainly reabsorbs water."], ["The oesophagus.", "The oesophagus only moves food to the stomach."]],
          "The ileum has villi, which give a large surface area for absorption.", "Which part has villi?"],
        ["i", "large", "The large intestine", [
          "Material from the small intestine enters the caecum, then the colon. The appendix is a narrow pouch attached to the caecum. The colon reabsorbs water, so the remaining material becomes more solid faeces.",
          "Bacteria living in the colon are part of the gut biome. They break down some fibre, make some vitamins and make it harder for disease-causing bacteria to grow.",
          "Faeces are stored in the rectum and leave the body through the anus. This is called egestion. It is not excretion. Excretion is the removal of waste that the body’s cells have made, such as urea and carbon dioxide. Most of the material in faeces was never inside the body’s cells."],
          [F(hb + "f170-colon-water.svg", 280, 256, "A schematic section of colon lining shows net water movement from the intestinal contents across the lining, through tissue fluid and into a blood capillary.", "Water is reabsorbed across the colon lining into the blood.")]],
        ["c", "colon", "What is the main function of the colon?", "Reabsorbing water to form faeces.",
          [["Starting protein digestion with pepsin.", "Pepsin acts in the acidic stomach."], ["Absorbing most digested nutrients.", "Most nutrient absorption takes place in the small intestine."], ["Making bile to digest fats.", "The liver makes bile."]],
          "The colon reabsorbs water, so faeces become more solid.", "What changes about the contents as they pass along the colon?"],
        ["c", "excretion", "Which of these is an example of excretion?", "Urea leaves the body in urine.",
          [["Faeces leave the body at the anus.", "This is egestion. Most of the material in faeces was never inside the body’s cells."], ["Water is reabsorbed in the colon.", "This water returns to the blood. It does not leave the body."], ["Glucose is absorbed in the ileum.", "This glucose enters the blood. It is a nutrient, not a waste product."]],
          "Excretion removes waste that the body’s cells have made. Liver cells make urea, and the kidneys remove it from the blood.", "Which substance is a waste product that cells have made?"],
        ["w", "villi", "Explain how the structure of the ileum helps absorption.",
          ["The lining is folded into villi, which give a large surface area.", "The lining is thin, so the diffusion distance is short.", "A good blood supply carries absorbed food away."],
          "The lining of the ileum is folded into villi, which give a large surface area. The lining is thin, so substances move only a short distance, and a good blood supply carries the absorbed food away.", "Think about surface area, distance and blood supply."]
      ] },
    { k: "f170/2.1.2.kidney", p: false, t: "How does a kidney make urine?",
      g: "Name the parts of the kidney, explain ultrafiltration, reabsorption and the action of ADH, and explain the effects of kidney failure.",
      h: ["Cortex filters blood; medulla (renal pyramids) reabsorbs much water; calyces and renal pelvis collect urine.", "Ultrafiltration forces small molecules out of the blood; useful ones are reabsorbed.", "The renal artery brings blood in; the renal vein takes blood, and hormones made in the kidney, out."],
      s: [
        ["i", "layers", "The layers of the kidney", [
          "A tough outer capsule surrounds the kidney. Under it is the cortex, where blood is filtered. Inside the cortex is the medulla, where much of the water is reabsorbed. The medulla is made of cone-shaped renal pyramids.", "Urine drains from the tip of each pyramid into a cup-shaped calyx. The calyces join to form the renal pelvis. From there, urine passes down the ureter to the bladder. The renal artery brings blood to the kidney. The renal vein takes blood away, with any hormones that the kidney has made."],
          [F(bank + "kidney-section-regions.svg", 572, 410, "A kidney cut lengthways. A thin capsule surrounds the outer cortex. Inside it, five cone-shaped renal pyramids make up the medulla, with their tips pointing inwards. Each tip fits into a cup-shaped calyx. The calyces join to form the renal pelvis, which leads to the ureter. The renal artery and the renal vein enter on the same side as the ureter leaves. Arrows show blood flowing in through the artery and out through the vein. Their branches inside the kidney are not shown.", "A kidney cut lengthways. The medulla is made of the renal pyramids. The arrows show the direction of blood flow.")]],
        ["c", "urine-route", "Which is the correct route for urine leaving the kidney?", "Renal pyramid, calyx, renal pelvis, ureter.",
          [["Calyx, renal pyramid, ureter, renal pelvis.", "Urine drains from the renal pyramids into the calyces, not the other way round."], ["Renal pelvis, calyx, renal pyramid, ureter.", "The calyces drain into the renal pelvis, so the calyx comes first."], ["Renal pyramid, ureter, calyx, renal pelvis.", "The ureter comes last. It carries urine to the bladder."]],
          "Urine drains from the tips of the renal pyramids into the calyces. These join to form the renal pelvis, which leads to the ureter.", "Follow the pale tubes in the diagram from the inside of the kidney outwards."],
        ["i", "nephron", "Ultrafiltration and reabsorption", [
          "Each kidney has about a million tiny tubes called nephrons. At the start of each nephron, blood passes through a knot of capillaries, called the glomerulus, at high pressure. Water and small molecules, such as glucose, urea and ions, are forced out of the blood into the nephron. This is ultrafiltration. Blood cells and large proteins are too big to pass, so they stay in the blood.",
          "As the filtered liquid flows along the nephron, all of the glucose and most of the water and useful ions are taken back into the blood. This is reabsorption. The rest passes into a collecting duct, which runs down through the medulla. What is left at the end, water, urea and excess ions, is urine."],
          [F(hb + "f170-nephron-overview.svg", 280, 425, "Blood reaches a glomerulus inside the capsule at the start of the nephron, where water and small solutes are filtered into the nephron. Along the tubule some water and ions are reabsorbed into blood capillaries. The last part of the tube is the collecting duct. The remaining fluid and wastes continue as urine.", "A nephron filters the blood and then reabsorbs useful substances.")]],
        ["c", "glucose", "Which substance is filtered out of the blood and then all reabsorbed in a healthy kidney?", "Glucose.",
          [["Urea.", "Much of the urea stays in the urine to be excreted."], ["Large proteins.", "Large proteins are too big to be filtered."], ["Red blood cells.", "Blood cells are too big to be filtered."]],
          "Glucose is small enough to be filtered, and all of it is reabsorbed.", "Which substance is useful and small?"],
        ["c", "nephron-sites", "Where in a nephron do ultrafiltration and reabsorption happen?", "Ultrafiltration at the glomerulus, then reabsorption along the tubule.",
          [["Reabsorption at the glomerulus, then ultrafiltration along the tubule.", "Blood is filtered first. The useful substances can be reabsorbed only after they have been filtered."], ["Ultrafiltration along the tubule, then reabsorption in the ureter.", "The ureter carries urine to the bladder. Nothing is reabsorbed there."], ["Ultrafiltration and reabsorption both at the glomerulus.", "The glomerulus filters the blood. Useful substances are taken back further along."]],
          "Blood is filtered at the glomerulus, at the start of the nephron. Useful substances are then taken back into the blood along the tubule.", "Follow the nephron in the diagram from the top. What happens first?"],
        ["i", "adh", "Water balance and excretion", [
          "The hormone ADH acts on the collecting ducts in the medulla. When there is too little water in the blood, more ADH is released. It makes the walls of the collecting ducts more permeable to water, so more water is reabsorbed into the blood.",
          "The kidneys are part of the excretory system: they excrete urea. The lungs excrete carbon dioxide, and sweat glands in the skin excrete water, ions and a little urea."]],
        ["i", "failure", "Kidney failure", [
          "In kidney failure the kidneys filter too little blood. Urea and excess ions build up in the blood. The body cannot control its water balance, so fluid collects in the tissues and blood pressure can rise. The cortex also makes less of the hormone erythropoietin, so fewer red blood cells are made. Treatment is dialysis, in which a machine filters the blood, or a kidney transplant."]],
        ["c", "urea", "Why does urea build up in the blood in kidney failure?", "Less blood is filtered.",
          [["The liver stops making urea.", "The liver still makes urea; the kidneys remove less of it."], ["The lungs reabsorb more urea.", "The lungs do not reabsorb urea."], ["Plasma can no longer carry urea.", "Urea is still carried in the plasma, which is why its concentration rises."]],
          "Urea is removed by filtration, so less filtration leaves more urea in the blood.", "How does urea normally leave the blood?"],
        ["w", "protein", "Explain why protein is not normally found in urine.",
          ["Proteins are too large to pass out of the blood during ultrafiltration.", "So they stay in the blood.", "Protein in urine suggests that the filter is damaged."],
          "Proteins are too large to be forced out of the blood during ultrafiltration, so they stay in the blood. Protein in the urine suggests that the filter has been damaged.", "Think about the size of protein molecules."]
      ] },
    { k: "f170/2.1.2.airways", p: false, t: "How does air reach the alveoli?",
      g: "Trace the route of air to the alveoli, and explain gas exchange, inspiration, expiration and why breathing rate increases during exercise.",
      h: ["Route: trachea, bronchi, bronchioles, alveoli.", "Inspiration: diaphragm and intercostal muscles contract, volume rises, pressure falls, air enters.", "Oxygen diffuses from the alveoli into the blood. Carbon dioxide diffuses the other way."],
      s: [
        ["i", "route", "The route of air", [
          "The function of the respiratory system is to bring oxygen into the body and to remove carbon dioxide. Air enters through the nose or mouth and passes down the trachea. The trachea divides into two bronchi, one to each lung. Each bronchus branches into smaller and smaller bronchioles, which end in tiny air sacs called alveoli. The millions of alveoli give a very large surface area for gas exchange. The right lung has three lobes and the left lung has two."],
          [F(hb + "f171-airways-to-alveoli.svg", 300, 290, "A simplified airway branches from the trachea into two bronchi, then into smaller bronchioles that end in clusters of alveoli. Only a few branches and alveoli are drawn.", "Follow air from the trachea into each bronchus, through smaller bronchioles and into the alveoli (air sacs). Only a few of the many branches and air sacs are shown.")]],
        ["c", "order", "Which is the correct route for air entering the lungs?", "Trachea, bronchi, bronchioles, alveoli.",
          [["Trachea, bronchioles, bronchi, alveoli.", "The bronchi come before the smaller bronchioles."], ["Bronchi, trachea, alveoli, bronchioles.", "Air passes down the trachea first."], ["Trachea, alveoli, bronchi, bronchioles.", "The alveoli are at the end of the route."]],
          "The tubes get smaller along the route and end at the alveoli.", "Which tube is the widest?"],
        ["i", "exchange", "Gas exchange at the alveoli", [
          "The wall of an alveolus is one cell thick. So is the wall of the capillary that touches it. Gases therefore diffuse only a short distance.",
          "Oxygen diffuses from the air in the alveolus into the blood, because the concentration of oxygen is higher in the alveolus. Carbon dioxide diffuses the other way, from the blood into the alveolus. Breathing brings in fresh air and the blood keeps flowing, so these differences in concentration are maintained."]],
        ["c", "oxygen-in", "Why does oxygen move from an alveolus into the blood?", "Its concentration is higher in the alveolus.",
          [["Its concentration is higher in the blood.", "Oxygen would then diffuse out of the blood."], ["The alveolus contracts and pushes it out.", "Alveoli do not contract. Oxygen moves by diffusion."], ["The red blood cells pull it through the wall.", "Red blood cells carry oxygen after it has diffused into the blood."]],
          "Oxygen diffuses from a higher concentration to a lower concentration, so it moves from the alveolus into the blood.", "In which direction do substances diffuse?"],
        ["i", "breathing", "Inspiration and expiration", [
          "Inspiration is breathing in. The diaphragm contracts and flattens. The external intercostal muscles lift the ribs up and out. As the chest and lungs expand, air pressure in the alveoli falls below atmospheric pressure and air flows in.",
          "Expiration is breathing out. At rest, these muscles relax. The lungs recoil and their volume decreases. Air pressure in the alveoli rises above atmospheric pressure, so air flows out through the airways."]],
        ["c", "diaphragm", "What happens to the diaphragm during inspiration?", "It contracts and flattens.",
          [["It relaxes and domes upwards.", "That happens during expiration."], ["It contracts and domes upwards.", "A contracting diaphragm flattens."], ["It relaxes and flattens.", "The diaphragm flattens because it contracts."]],
          "A contracting diaphragm flattens, which increases the volume of the chest.", "Does contracting raise or lower the diaphragm?"],
        ["i", "exercise", "Why breathing rate increases during exercise", [
          "During exercise, muscles contract more often, so muscle cells respire faster. They need more oxygen and they make more carbon dioxide.",
          "Receptors detect the carbon dioxide in the blood. The medulla of the brain then sends more impulses to the diaphragm and the intercostal muscles, so breathing becomes faster and deeper. This brings more oxygen into the blood and removes the extra carbon dioxide."]],
        ["c", "trigger", "Which substance in the blood acts as a signal to increase the breathing rate during exercise?", "Carbon dioxide.",
          [["Glucose.", "The blood glucose level does not control the breathing rate."], ["Insulin.", "Insulin controls the blood glucose level, not breathing."], ["Urea.", "Urea is a waste product. The kidneys excrete it."]],
          "Muscles that respire faster make more carbon dioxide. Receptors detect it, and the medulla increases the breathing rate.", "Which gas do respiring cells make?"],
        ["w", "pressure", "Explain how contraction of the diaphragm and intercostal muscles causes air to enter the lungs.",
          ["The volume of the chest increases.", "The pressure in the lungs falls below the pressure outside.", "Air moves in, from higher pressure to lower pressure."],
          "When these muscles contract, the volume of the chest increases. The pressure in the lungs falls below the pressure outside, so air moves into the lungs.", "Link volume to pressure."]
      ] },
    { k: "f170/2.1.2.bonemuscle", p: false, t: "How do muscle and bone work as organs?",
      g: "Describe muscle and bone as organs, explain how bone repairs, and explain the effects of muscle deterioration.",
      h: ["A muscle is an organ; tendons attach it to bone.", "Repair cells enter the break. Osteoblasts form bone matrix. Blood supplies calcium ions and glucose.", "Deteriorating muscle makes less force."],
      s: [
        ["i", "organs", "Muscle and bone as organs", [
          "A muscle is an organ. It contains muscle tissue, connective tissue that wraps the fibres, nerves, and blood vessels lined with epithelial tissue. Tendons, made of tough connective tissue, attach muscle to bone. Ligaments join one bone to another. When the muscle contracts it pulls on the bone, which gives movement and helps balance.",
          "A bone is an organ too, and bone tissue is living. Cells called osteoblasts build a hard, calcified matrix, which contains collagen fibres and calcium salts. When the matrix surrounds an osteoblast, the cell becomes an osteocyte, which helps to maintain the bone. A whole bone also contains blood vessels and marrow. Its mineralised tissue supports the body and stores calcium. Red marrow makes blood cells."],
          [F(hb + "bone-functions.svg", 280, 350, "A schematic long bone is attached to muscle by a tendon. A cutaway shows red marrow inside the bone. A note says that calcium moves between bone and blood and that red marrow makes blood cells.", "A tendon attaches muscle to bone. Bone stores calcium and its marrow makes blood cells.")]],
        ["i", "repair", "How a broken bone repairs", [
          "When a bone breaks, a blood clot forms at the break. Repair cells move into the damaged area. Fibre-forming cells produce collagen that helps bridge the break. Osteoblasts lay down new bone matrix. Some become surrounded by this matrix and mature into osteocytes, which maintain it.",
          "The new bone needs calcium ions to form its hard matrix. The cells also need a lot of energy, so they need glucose and oxygen for aerobic respiration. The blood brings all of these, so a healing bone needs a good blood supply."]],
        ["c", "fibrocytes", "How do fibre-forming cells help repair a broken bone?", "They lay down fibres across the break.",
          [["They carry calcium ions to the break.", "The blood brings the calcium ions."], ["They contract to pull the bone together.", "Muscle cells contract. Fibrocytes do not."], ["They carry oxygen to the bone cells.", "Red blood cells carry oxygen."]],
          "Fibrocytes are relatively inactive connective-tissue cells. During repair, active fibroblasts produce collagen. Osteoblasts form new bone matrix.", "What forms the early framework at the break?"],
        ["c", "supply", "Why does a healing bone need a good blood supply?", "It brings calcium and glucose.",
          [["It brings red blood cells to harden the bone.", "Calcium hardens the bone. Red blood cells carry oxygen."], ["It carries impulses to the bone.", "Nerves, not blood, carry impulses."], ["It makes the bone matrix softer.", "Repair makes new bone harder as calcium is added."]],
          "The repairing cells need calcium to harden bone and glucose for energy.", "What do the repairing cells need?"],
        ["i", "weak", "When muscle deteriorates", [
          "Muscle deterioration means that muscle fibres get smaller or are lost, for example through ageing, lack of use or some diseases. The muscle makes less force, so movement, balance and even breathing can be affected. In osteoporosis, bone loses mineral and becomes less dense, so it breaks more easily."]],
        ["c", "bed", "A person's leg muscles deteriorate during weeks of bed rest. What is the most likely effect?", "Less force, so walking is harder.",
          [["More force, so walking is easier.", "Smaller fibres make less force."], ["Denser bones that break less.", "Lack of use tends to weaken bone as well."], ["Faster nerve impulses to the legs.", "Muscle deterioration does not speed up impulses."]],
          "Smaller or fewer muscle fibres make less force.", "What happens to unused muscle fibres?"],
        ["w", "tendon", "Explain how a tendon allows a muscle to move a bone.",
          ["The tendon attaches the muscle to the bone.", "The muscle contracts and shortens.", "This pulls on the tendon, which pulls the bone."],
          "A tendon attaches the muscle to the bone. When the muscle contracts it shortens and pulls on the tendon, and the tendon pulls the bone.", "What joins muscle to bone?"]
      ] },
    { k: "f170/2.1.4.artificial", p: false, t: "What can artificial organs and corrective surgery do?",
      g: "Give examples of repair, support and replacement for failing organs and compare artificial organs with transplants.",
      h: ["A failing organ may be repaired, supported by a device or replaced.", "Devices avoid rejection but usually do only part of the organ's job.", "Transplants can restore function but can be rejected."],
      s: [
        ["i", "examples", "Repair, support or replace", [
          "When an organ fails it may be repaired, supported by a device or replaced. A faulty heart valve can be replaced with a mechanical valve, and a pump can support a weak ventricle. Dialysis filters the blood in kidney failure. A ventilator supports failing lungs. A broken bone can be held with a metal plate, and a worn hip joint can be replaced with an artificial one.",
          "An artificial pancreas helps some people with type 1 diabetes. A sensor on the body measures the glucose level. A pump then delivers the insulin that is needed, so the person does not have to inject it.",
          "A diseased part of the stomach or intestine can be removed by surgery. There is no long-term artificial liver, so liver failure needs a transplant. Part of a liver from a living donor can be used, because liver tissue regrows. The kidney, heart, lungs, pancreas and intestine can also be transplanted."],
          [C(mic + "hb-mechanical-heart-valves.webp", 720, 764, "Nine artificial heart valves of different designs laid out on purple cloth. Each has a pale fabric ring around a ball, disc or flap that opens and closes.", "Mechanical heart valves of several designs. Each lets blood through in one direction only.", "Mechanical_heart_valves.jpg", "Z22", ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"], "Resized and converted to WebP"),
           F(clin + "haemodialysis.webp", 640, 640, "A man sits in a reclining chair under a white blanket beside a haemodialysis machine. Tubing carries blood from his arm to the machine. A nurse in blue scrubs and gloves stands by the machine.", "Image: haemodialysis. A machine filters the blood and returns it to the body.")]],
        ["i", "compare", "Comparing artificial organs with transplants", [
          "Advantages of artificial organs and devices: there is no wait for a donor, and the immune system does not reject them in the way it rejects a donor organ, so immunosuppressant drugs are not needed.",
          "Devices also have disadvantages. A disadvantage matters because of its effect on the patient, so the table gives both.",
          "A transplant can restore full function. But donors are scarce, and the organ can be rejected: the patient’s immune system recognises the antigens on the donor organ as foreign and attacks it. Immunosuppressant drugs reduce this, but they raise the risk of infection."],
          null, { caption: "Disadvantages of artificial organs and devices", head: ["Disadvantage", "Effect on the patient"], rows: [
            ["It does only part of the organ’s job", "The patient may still need medicines. Dialysis, for example, makes no hormones."],
            ["Blood clots can form", "A clot can block a blood vessel, which can be life-threatening."],
            ["It can wear out or fail", "The patient may need another operation to replace it."],
            ["Microbes can enter the body around it", "The patient may get a serious infection."],
            ["It may need a power supply or regular hospital visits", "The patient has less freedom in daily life."]] }],
        ["c", "pancreas", "What is one advantage of an artificial pancreas for a person with type 1 diabetes?", "The pump delivers insulin, so the person does not need to inject it.",
          [["It makes new insulin, so the pump never needs to be refilled.", "The pump holds insulin. It cannot make it."], ["It cures the diabetes, so the person no longer needs insulin.", "The person still needs insulin. The pump delivers it."], ["It is donor tissue, so the pancreas works normally again.", "It is a device: a sensor and a pump. It is not donor tissue."]],
          "The sensor measures the glucose level and the pump delivers insulin, so the person does not have to inject it.", "What do the sensor and the pump do for the person?"],
        ["c", "valve", "Which is an advantage of a mechanical heart valve over a heart transplant?", "No immune rejection of a donor organ.",
          [["It can never cause blood clots.", "Clots can form on a mechanical valve."], ["It needs no surgery to be fitted.", "Fitting a valve needs surgery."], ["It does every job of the heart.", "A valve replaces only one part of the heart."]],
          "A mechanical valve is not donor tissue, so it is not rejected in the same way.", "What is the main problem with donor organs?"],
        ["c", "dialysis", "Why does dialysis not fully replace a kidney?", "It filters blood but makes no hormones.",
          [["It filters the blood all day and night.", "Dialysis usually happens in sessions, not all the time."], ["It is rejected by the immune system.", "A machine is not rejected like a donor organ."], ["It removes all the glucose in blood.", "Dialysis does not remove all the glucose."]],
          "A kidney also makes hormones, such as erythropoietin. Dialysis only filters.", "What else does a kidney do besides filtering?"],
        ["w", "compare-kidney", "Compare a kidney transplant with dialysis. Give one advantage of each.",
          ["Transplant: restores full kidney function, with no regular sessions.", "Dialysis: no wait for a donor, or no rejection and no immunosuppressant drugs."],
          "A transplant restores full kidney function, so the person no longer needs regular sessions on a machine. Dialysis does not need a donor and cannot be rejected, so immunosuppressant drugs are not needed.", "Think about function and rejection."]
      ] },
    { k: "f170/2.2.2.transport", p: false, t: "How do the blood and lymphatic systems serve the body?",
      g: "Say what the blood circulatory system transports, how it and the nervous system support other systems, and how the structure and the functions of the lymphatic system differ.",
      h: ["Blood transports cells, gases, glucose, hormones and antibodies, and helps control temperature.", "The nervous system coordinates other systems with fast impulses.", "The lymphatic system returns fluid to the blood, defends the body and absorbs fats. It has no pump."],
      s: [
        ["i", "blood", "The blood circulatory system", [
          "The blood circulatory system transports red blood cells, white blood cells and platelets. It also transports oxygen and carbon dioxide, glucose, amino acids, hormones, antibodies and urea. It also helps to control body temperature: more blood flows near the surface of the skin to lose heat.",
          "Every other system depends on it. For example, it carries hormones from glands to their target organs and carries urea to the kidneys. The nervous system also supports other systems. It detects changes and sends fast impulses that coordinate organs, such as changing the heart rate and breathing rate during exercise."]],
        ["c", "hormone", "How does a hormone made in the pituitary gland reach the kidney?", "It is carried in the blood.",
          [["It passes along a nerve.", "Nerves carry impulses, not hormones."], ["It moves through lymph vessels.", "Hormones are released into the blood."], ["It diffuses from cell to cell.", "Diffusion alone is far too slow over this distance."]],
          "Hormones are released into the blood, which carries them to their target organs.", "What do glands release hormones into?"],
        ["i", "lymph", "The lymphatic system", [
          "The lymphatic system is a second set of vessels. Some fluid leaks out of blood capillaries into the tissues. Lymph vessels collect this fluid, now called lymph, and return it to the blood near the heart.",
          "Unlike the blood system, it has no pump. Lymph is moved by the squeezing of nearby muscles, and valves keep it flowing one way. Its vessels begin as closed-ended tubes in the tissues, so lymph flows in one direction and does not go round in a circuit. Lymph contains white blood cells but no red blood cells. Lymph nodes along the vessels filter the lymph, and white blood cells respond to infection there."],
          [F(bank + "blood-circuit-and-lymph-return.svg", 380, 344, "Blood is pumped from the heart along an artery to capillaries in a tissue and returns along a vein, in a circuit. A lymph vessel starts with a closed end in the tissue, passes through a lymph node and joins the vein near the heart, so lymph flows one way.", "Blood flows round a circuit. Lymph flows one way, from the tissues back to the blood.")]],
        ["c", "difference", "Which statement is true of the lymphatic system but not of the blood circulatory system?", "It has no pump of its own.",
          [["Some vessels have valves.", "Veins in the blood system have valves too."], ["It carries white blood cells.", "Blood carries white blood cells too."], ["It carries red blood cells.", "Lymph does not contain red blood cells."]],
          "The heart pumps blood. Lymph is moved by the squeezing of nearby muscles.", "What moves each fluid?"],
        ["i", "lymph-functions", "Functions of the lymphatic system", [
          "The lymphatic system has three main functions. It returns fluid from the tissues to the blood, which helps to keep the balance of water. It helps to defend the body, because white blood cells in the lymph nodes destroy pathogens. It also absorbs fats from the small intestine and carries them to the blood."],
          null, { caption: "Comparing the two systems", head: ["Feature", "Blood circulatory system", "Lymphatic system"], rows: [
            ["Pump", "The heart", "None"],
            ["Route", "A circuit", "One way, from the tissues to the blood"],
            ["Red blood cells", "Yes", "No"],
            ["Main functions", "Transports oxygen, glucose, hormones and waste", "Returns fluid, defends against infection and absorbs fats"]] }],
        ["c", "lymph-function", "Which of these is a function of the lymphatic system?", "Returning fluid from the tissues to the blood.",
          [["Pumping blood from the heart to the lungs.", "The heart does this. The lymphatic system has no pump."], ["Carrying oxygen to the tissues in red blood cells.", "Lymph does not contain red blood cells."], ["Releasing hormones that control other organs.", "Endocrine glands do this."]],
          "Lymph vessels collect fluid from the tissues and return it to the blood.", "Where does lymph come from, and where does it go?"],
        ["w", "two-differences", "Give two differences between the lymphatic system and the blood circulatory system.",
          ["The lymphatic system has no pump; the blood system has the heart.", "Lymph flows one way, from the tissues; blood flows round a circuit.", "Lymph has no red blood cells; blood has them."],
          "The blood system has a pump, the heart, and the lymphatic system has none. Blood flows round a circuit, but lymph flows one way from the tissues back to the blood.", "Compare the pump and the direction of flow."]
      ] },
    { k: "f170/2.2.3.heartchecks", p: false, t: "What do blood pressure and an ECG show?",
      g: "Describe how a sphygmomanometer and an ECG are used, what each shows, and a benefit and a limit of each, and calculate heart rate from an ECG.",
      h: ["Systolic: ventricles contract. Diastolic: heart relaxes.", "An ECG records the heart's electrical activity, not blood flow.", "Repeat readings at rest before drawing a conclusion."],
      s: [
        ["i", "bp", "Measuring blood pressure", [
          "A sphygmomanometer measures blood pressure. The person sits and rests for about five minutes. A cuff is then wrapped round the upper arm at the level of the heart and inflated. At least two readings are taken. The reading has two numbers, in mmHg. Systolic pressure, the higher number, is the pressure when the ventricles contract. Diastolic pressure, the lower number, is the pressure when the heart relaxes between beats.",
          "Blood pressure that stays high (hypertension) raises the risk of heart disease and stroke. It usually has no symptoms, so the main benefit of the test is that it can find the problem early. It is also non-invasive, which means that no instrument enters the body or breaks the skin. But one reading can mislead: exercise, stress, caffeine or the wrong size of cuff all change it, so readings are repeated."],
          [F(hb + "f171-blood-pressure-reading.svg", 280, 320, "A fictional cuff reading of 128 over 76 millimetres of mercury is shown with a schematic pressure pulse. The first number is systolic pressure, as the ventricles contract. The second is diastolic pressure, between contractions.", "A fictional reading: 128 is the systolic pressure and 76 is the diastolic pressure.")]],
        ["c", "diastolic", "A reading is 128/76 mmHg. What does the 76 show?", "Pressure while the heart relaxes.",
          [["Pressure as the ventricles contract.", "That is the systolic pressure, 128."], ["The number of beats per minute.", "Blood pressure is not a count of beats."], ["The oxygen content of the blood.", "A cuff does not measure oxygen."]],
          "The lower number is the diastolic pressure, between beats.", "Which number is lower, and when is pressure lowest?"],
        ["i", "ecg", "Recording an ECG", [
          "An electrocardiogram (ECG) records the electrical activity of the heart through electrodes stuck on the skin. In each heartbeat, an impulse starts at the sinoatrial node (SAN), spreads across the atria and then reaches the ventricles. The trace shows the heart rate and rhythm, and an unusual shape can point to damage, such as after a heart attack. The benefit is that it finds problems with rhythm that a pulse reading can miss, and it is non-invasive.",
          "An ECG records electrical activity only. It does not show blood flow or the structure of the valves, and a problem that comes and goes can be missed in a short recording."],
          [F(hb + "f171-ecg-electrical.svg", 280, 355, "Electrodes on the skin connect to a recorder. The recorder displays a schematic ECG trace of the electrical activity associated with heartbeats.", "An ECG records electrical activity. It is not a direct measure of blood flow.")]],
        ["c", "records", "What does an ECG record?", "The heart's electrical activity.",
          [["The pressure of blood in arteries.", "A sphygmomanometer measures blood pressure."], ["The flow of blood through valves.", "An ECG does not show blood flow."], ["The volume of air in the lungs.", "A spirometer measures air volumes."]],
          "Electrodes on the skin detect the electrical activity of the heart.", "What do the electrodes detect?"],
        ["i", "ecg-rate-method", "Calculating heart rate from an ECG", [
          "Each heartbeat makes the same pattern on the trace, with one tall peak. Count the beats in a known time. Then use this equation to find the number of beats in one minute.",
          "Heart rate = ⟦number of beats|time in seconds⟧ × 60",
          "For example, 5 beats in 4 seconds is ⟦5|4⟧ × 60 = 75 beats per minute."]],
        ["c", "ecg-rate", "The trace shows 5 seconds of an ECG. What is the heart rate?", "84 beats per minute.",
          [["35 beats per minute.", "This is 7 × 5. Divide the number of beats by the time, then multiply by 60."], ["43 beats per minute.", "This divides the time by the number of beats. Divide the beats by the time."], ["1.4 beats per minute.", "This is the number of beats in one second. Multiply it by 60."]],
          "There are 7 beats in 5 seconds. ⟦7|5⟧ × 60 = 84 beats per minute.", "Count the tall peaks first.",
          F(hb + "ecg-five-seconds.svg", 360, 250, "An ECG trace on a time axis from 0 to 5 seconds. The same pattern of a small bump, a tall narrow peak and a wider bump repeats seven times at almost equal intervals.", "Example data. Each tall peak is one heartbeat.")],
        ["w", "repeat", "Explain why blood pressure is measured more than once before high blood pressure is diagnosed.",
          ["A single reading can be raised by stress, exercise or caffeine.", "Repeated readings at rest show whether the pressure stays high.", "This makes the conclusion more reliable."],
          "One reading can be raised by stress, exercise or caffeine. Repeated readings taken at rest show whether the pressure stays high, so the diagnosis is more reliable.", "What can change a single reading?"]
      ] },
    { k: "f170/2.2.3.othertests", p: false, t: "What can ultrasound, urinalysis, spirometry and a FeNO test show?",
      g: "Say what each tool shows, how it helps diagnosis, and give a benefit and a limitation that would gain a mark.",
      h: ["Ultrasound: images from echoes, no ionising radiation.", "Urinalysis: one strip screens for several substances, but the result needs confirming.", "Spirometry measures volumes of air; FeNO points to inflamed airways."],
      s: [
        ["i", "ultrasound", "Ultrasound", [
          "Ultrasound uses sound of very high frequency. A probe sends pulses of sound into the body and detects the echoes from the boundaries between tissues to build an image. It shows soft organs, a fetus or the flow of blood, as it happens. It is non-invasive and uses no ionising radiation. It is not known to harm a fetus, so it can be repeated.",
          "In pregnancy it shows the growth and the position of the fetus, the heartbeat and some abnormalities, and it helps to estimate the date of birth.",
          "Limits: the image is less detailed than some other scans, and sound does not pass well through bone or gas, so the lungs and the adult brain are hard to see."],
          [F(hb + "f175-ultrasound-echo.svg", 280, 330, "An ultrasound probe sends sound pulses into the body. Some sound reflects at a tissue boundary and returns to the probe. A scanner uses the returning echoes to form an image.", "Echoes from tissue boundaries are used to form the image.")]],
        ["c", "fetus", "Why is ultrasound chosen to scan a fetus?", "It uses no ionising radiation.",
          [["It gives the most detailed image.", "Some other scans give more detail."], ["It passes easily through bone.", "Sound does not pass well through bone."], ["It measures the blood glucose.", "Ultrasound makes images; it does not measure glucose."]],
          "Ultrasound does not use ionising radiation, so it is safe to repeat.", "What risk do X-rays carry?"],
        ["i", "urine", "Urinalysis", [
          "Urinalysis tests a sample of urine. A reagent strip is dipped in, and its pads change colour for substances such as glucose, protein, ketones and blood, and for pH. Glucose can point to diabetes, protein to kidney damage, and white blood cells to a urinary infection.",
          "The benefits are that one strip tests for several substances at once, that it can find a problem before there are symptoms, and that no needle is needed. But a strip is a screening test: the colours are judged by eye, and a result needs confirming with a blood test or a laboratory test."],
          [F(clin + "urine-test-strip.webp", 640, 640, "A gloved hand holds a test strip with coloured pads over a clear cup of urine. A tub with a colour chart stands in the background.", "Image: a urine test strip. The pad colours are compared with a chart.")]],
        ["c", "next", "Urinalysis shows glucose in a urine sample. What is the best next step?", "A blood glucose test to confirm.",
          [["Diagnose diabetes straight away.", "A strip is a screening test, so the result needs confirming."], ["Start insulin treatment that day.", "A strip is only a screening test. The result must be confirmed before any treatment starts."], ["Ignore it, as strips are never right.", "A positive screen should be followed up."]],
          "A screening result is confirmed with a more accurate test.", "Is a strip a screen or a diagnosis?"],
        ["i", "breathing", "Spirometry and the FeNO test", [
          "A spirometer measures the volume of air breathed in and out, and how fast it moves. Tidal volume is the volume of one normal breath. Narrowed airways, as in asthma or COPD, lower the volume of air that can be forced out in one second. The result depends on effort and good technique.",
          "A FeNO test measures nitric oxide in the breath out. A high level suggests inflammation in the airways, which supports a diagnosis of asthma. The benefit is that it detects inflammation, which a spirometer cannot do. But smoking, some foods and steroid inhalers change the result, and not all asthma gives a high reading."],
          [F(clin + "spirometry-handheld.webp", 640, 640, "A seated woman breathes out through a mouthpiece on a white handheld spirometer with a small screen. A nurse in blue scrubs stands beside her.", "Image: spirometry. The person breathes out through a mouthpiece and the device records volume and flow.")]],
        ["c", "feno", "What does a high FeNO reading suggest?", "Inflamed airways.",
          [["A low tidal volume at rest.", "A spirometer measures tidal volume."], ["A slow heart rate.", "FeNO is a breath test, not a heart test."], ["Protein in the urine.", "Urinalysis tests for protein."]],
          "Inflamed airways release more nitric oxide.", "What gas does the test measure, and where does it come from?"],
        ["w", "spirometer", "Give one benefit and one limitation of using a spirometer.",
          ["Benefit: it measures air volumes and flow without harm, which helps to diagnose or monitor asthma or COPD.", "Limitation: the result depends on effort and technique, or it does not show the cause on its own."],
          "A spirometer measures volumes and flow of air without harm, which helps to diagnose and monitor asthma or COPD. However, the result depends on the person's effort and technique.", "Think about what it measures and what the person must do."]
      ] },
    { k: "f170/3.2.1.divisions", p: false, t: "How is the nervous system organised, and how does it differ from hormonal control?",
      g: "Relate the central and autonomic nervous systems, name what each type of motor neurone controls, and compare nervous with hormonal control.",
      h: ["Autonomic nervous system: sympathetic neurones speed up the heart; parasympathetic neurones slow it down.", "Nervous control is fast and short-lived; hormonal control is slower and longer-lasting.", "Both use receptors, a coordination centre and effectors."],
      s: [
        ["i", "divisions", "Central and autonomic nervous systems", [
          "The central nervous system (CNS) is the brain and spinal cord. Nerves outside the CNS carry impulses to it and away from it. The autonomic nervous system (ANS) is the part that controls actions we do not consciously control, such as heart rate, digestion and sweating.",
          "The two are linked. Centres in the brain, such as the medulla, receive information from receptors and send impulses along autonomic nerves to organs. For example, during exercise the medulla sends impulses that speed up the heart."],
          [F(bank + "nervous-system-divisions.svg", 380, 246, "A branching chart. The nervous system divides into the central nervous system, CNS, and the nerves outside the CNS. The CNS divides into the brain and the spinal cord. The nerves outside the CNS include the autonomic nervous system, ANS.", "The autonomic nervous system is made of nerves outside the CNS, but centres in the brain control it.")]],
        ["c", "autonomic", "Which part of the nervous system changes the heart rate without conscious thought?", "The autonomic nervous system.",
          [["The sensory neurones alone.", "Sensory neurones carry information in; they do not control the heart."], ["The spinal reflex arc only.", "A spinal reflex arc controls actions such as withdrawing a hand."], ["The motor neurones to skeletal muscles.", "These control movements that we choose to make, not the heart rate."]],
          "The autonomic nervous system controls organs without conscious thought.", "Do you decide your own heart rate?"],
        ["i", "two-parts", "Motor neurones and their effectors", [
          "Motor neurones that control skeletal muscles are called somatic motor neurones. They control movements that we choose to make. Motor neurones of the autonomic nervous system control glands, heart muscle and smooth muscle, such as the muscle in the wall of the gut.",
          "The autonomic nervous system has two parts, which often have opposite effects. Sympathetic neurones speed up the heart, for example during exercise. Parasympathetic neurones slow it down at rest."]],
        ["c", "slow-heart", "A runner stops and rests. Which neurones carry the impulses that slow the heart?", "Parasympathetic neurones.",
          [["Sympathetic neurones.", "These neurones speed up the heart."], ["Somatic motor neurones.", "These neurones control skeletal muscles."], ["Sensory neurones.", "These neurones carry impulses to the CNS."]],
          "Parasympathetic neurones slow the heart. Sympathetic neurones speed it up.", "Which part of the autonomic nervous system acts at rest?"],
        ["i", "compare", "Nervous and hormonal control", [
          "A nerve impulse is electrical. It travels along neurones, arrives in a fraction of a second, acts on a precise place and has a short-lived effect. A hormone is a chemical carried in the blood. It is slower, it reaches the whole body but affects only target cells, and its effect usually lasts longer.",
          "In both, a receptor detects a change, a coordination centre such as the brain decides on the response, and an effector, which is a muscle or a gland, carries it out."]],
        ["c", "hormonal", "Which is a feature of hormonal control compared with nervous control?", "Slower, with longer-lasting effects.",
          [["Faster, with shorter effects.", "That describes nervous control."], ["Electrical signals along neurones.", "Hormones are chemicals carried in the blood."], ["Effects on one precise muscle only.", "Hormones reach the whole body and affect target cells."]],
          "Hormones travel in the blood, so they are slower, and their effects usually last longer.", "How does a hormone travel?"],
        ["w", "adrenaline", "Adrenaline and nerve impulses can both speed up the heart. Describe two differences in how these signals reach the heart.",
          ["Adrenaline is a chemical; an impulse is electrical.", "Adrenaline is carried in the blood; an impulse travels along a neurone.", "Adrenaline arrives more slowly than an impulse."],
          "Adrenaline is a chemical carried in the blood, so it arrives more slowly. A nerve impulse is electrical and travels along a neurone, so it arrives in a fraction of a second.", "Compare the type of signal and how it travels."]
      ] },
    { k: "f170/4.1.4.cultures", p: false, t: "What can plates and broths show, and how is the work kept safe?",
      g: "Recognise bacterial shapes, describe the features of cultures on agar and in broth, and give a reason for each step of aseptic technique.",
      h: ["Cocci are spherical, bacilli are rods, spirilla are spirals.", "A colony grows from one cell; a cloudy broth shows growth but not how many kinds.", "Aseptic technique keeps other microbes out of the culture, and the culture away from people."],
      s: [
        ["i", "shapes", "Shapes of bacteria", [
          "Bacteria are grouped partly by shape. Cocci are spherical, bacilli are rod-shaped and spirilla are spiral. The shape is seen with a light microscope after staining and, with the result of the Gram stain, helps to narrow down which bacterium is present."]],
        ["c", "rods", "A stained slide shows rod-shaped bacteria. What are they called?", "Bacilli.",
          [["Cocci.", "Cocci are spherical bacteria, not rods."], ["Spirilla.", "Spirilla are spiral bacteria, not rods."], ["Hyphae.", "Hyphae are the threads of a fungus."]],
          "Rod-shaped bacteria are bacilli.", "Which word means rod-shaped?"],
        ["i", "growth", "Agar plates and nutrient broths", [
          "Bacteria can be grown on solid agar in a plate or in a liquid nutrient broth. Agar suits culturing because it is a firm jelly that holds the nutrients and that most bacteria cannot digest. On a plate, each visible colony has grown from one cell or a small group, so colonies can be counted. Only bacteria that can grow on that agar and at that temperature appear, and colonies that merge are hard to count.",
          "In a broth, growth makes the liquid cloudy. Cloudiness shows that growth has happened and roughly how much. It does not show how many kinds of bacteria are present, and dead cells still make the broth cloudy."],
          [C(mic + "hb-agar-plate-colonies.webp", 720, 557, "An agar plate seen from above on a dark bench. Many small, pale, round colonies are dotted across the clear agar. Handwriting on the base of the dish shows through.", "Each pale dot is a colony. Where colonies are separate they can be counted.", "Colonies_of_Escherichia_coli_on_agar_plate.jpg", "Gaurav", ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"], "Cropped, resized and converted to WebP"),
           C(mic + "hb-broth-cultures-cloudy.webp", 620, 660, "Five glass tubes in a metal rack, each plugged with cotton wool. The liquid in the bottom of every tube is cloudy and pale.", "Liquid cultures in tubes plugged with cotton wool. The liquid is cloudy, which shows that microbes have grown in it.", "Turbidity_of_bacteria_in_Peptone_water.jpg", "Ajay Kumar Chaurasiya", ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"], "Cropped and converted to WebP")]],
        ["c", "cloudy", "A nutrient broth turns cloudy after two days. What can be concluded?", "Microbes have grown in it.",
          [["Only one species is present.", "Cloudiness does not show how many kinds are present."], ["All the cells are still alive.", "Dead cells also make a broth cloudy."], ["The exact number of cells.", "Cloudiness gives only a rough idea of how much growth there is."]],
          "A cloudy broth shows that growth has happened, and little more.", "What makes the liquid cloudy?"],
        ["i", "aseptic", "The steps of aseptic technique", [
          "Aseptic technique has two aims. It keeps unwanted microbes out of the culture, and it keeps the microbes in the culture away from people.",
          "The benefits are that the person is less likely to be infected and that the results come from the intended bacteria. The limitation is that it lowers the risk but cannot remove it: it depends on how carefully each step is done, and an unknown sample may still contain harmful microbes."],
          null, { caption: "Steps in aseptic technique and the reason for each", head: ["Step", "Reason"], rows: [
            ["Wipe the bench with disinfectant", "Kills microbes on the surface"],
            ["Heat glassware, agar and broth in an autoclave before use", "High-pressure steam kills all the microbes in and on them"],
            ["Pass liquids that heat would damage through a sterile filter", "The pores are too small for bacteria to pass through"],
            ["Flame the metal loop until it glows, then let it cool", "Kills microbes on the loop. A hot loop would also kill the sample"],
            ["Work near a flame or in an air-flow cabinet, and lift the lid only a little", "Fewer microbes from the air land on the agar"],
            ["Streak the loop across the agar in several directions", "Spreads the cells out, so that separate colonies grow"],
            ["Tape the lid in a few places, not all the way round", "The lid cannot fall off, but oxygen can still get in"]] }],
        ["c", "loop", "Why is a metal loop heated in a flame before it touches the sample?", "To kill any microbes on the loop.",
          [["To warm the sample so that it grows faster.", "The loop is left to cool first. A hot loop would kill the sample."], ["To make the bacteria stick to the loop.", "Heating kills bacteria. It does not make them stick."], ["To melt the agar so that it can be streaked.", "The agar should stay firm, so that colonies form on its surface."]],
          "Heat kills the microbes already on the loop, so they are not carried into the culture.", "What could already be on the loop before you use it?"],
        ["i", "safety", "Incubation and safety records", [
          "In schools, plates are incubated at 25 °C. This is well below body temperature (37 °C), so microbes that cause disease in humans are less likely to grow. Plates are not opened after incubation.",
          "A health and safety record is kept for the work. It lists each hazard, the risk it carries, the control measure used, and how the cultures are destroyed afterwards, usually by heating under pressure in an autoclave. The record shows that the work was planned safely and helps to trace what went wrong if a plate is contaminated."]],
        ["c", "record", "What should a health and safety record for culturing bacteria include?", "Hazards, risks and control measures.",
          [["Only the results of the experiment.", "Results belong in the report, not the safety record."], ["The number of colonies on each plate.", "Colony counts are results. They do not say how the work is kept safe."], ["The Gram stain result for each species.", "A Gram stain helps to identify bacteria. It is not a control measure."]],
          "The record lists what could cause harm, how likely it is and how it is controlled.", "What is a safety record for?"],
        ["w", "incubate-closed", "Explain why a school plate is incubated at 25 °C, and why its lid is held on with tape.",
          ["25 °C is well below body temperature, so microbes that cause disease in humans are less likely to grow.", "The tape stops the lid coming off, so microbes in the culture do not reach people.", "It also stops microbes from the air landing on the agar."],
          "At 25 °C, which is well below body temperature, microbes that cause disease in humans are less likely to grow. The tape stops the lid coming off, so microbes in the culture do not reach people and microbes from the air do not land on the agar.", "Compare 25 °C with body temperature. Then think about microbes moving out of the plate, and into it."]
      ] }
,
    { k: "f170/3.3.2.timing", p: false, t: "Why is ovulation periodic but sperm production continuous?",
      g: "Explain how hormones make ovulation happen about once a cycle while sperm are made all the time, and suggest why this evolved.",
      h: ["Ovulation needs a surge of LH, which happens about once in each menstrual cycle.", "After ovulation the corpus luteum makes progesterone. Progesterone and oestrogen hold FSH and LH down.", "In males FSH, LH and testosterone stay fairly steady, so sperm are made continuously."],
      s: [
        ["i", "periodic", "Ovulation is periodic", [
          "In females, the levels of FSH, LH, oestrogen and progesterone rise and fall in a cycle of about 28 days. One egg is usually released in each cycle, so ovulation is periodic. The table follows one cycle in order.",
          "After ovulation, the empty follicle becomes the corpus luteum. LH stimulates it to make progesterone. Progesterone and oestrogen hold FSH and LH down, so no new follicle matures until their levels fall again."],
          null, { caption: "Hormones in one 28-day cycle", head: ["Time", "What the hormones do"], rows: [
            ["About days 1 to 13", "FSH makes a follicle grow. The follicle makes oestrogen."],
            ["About day 14", "High oestrogen causes a surge of LH. The LH surge causes ovulation: an egg is released."],
            ["About days 15 to 28", "The corpus luteum makes progesterone. FSH and LH stay low."],
            ["End of the cycle", "The corpus luteum breaks down, so progesterone falls. FSH can rise, and a new cycle starts."]] }],
        ["c", "surge", "Which event directly causes ovulation?", "A surge of LH.",
          [["A steady level of testosterone.", "Testosterone supports sperm production in males."], ["A fall in the level of FSH.", "FSH makes a follicle grow; it is not the trigger for release."], ["The start of menstruation.", "Menstruation is the loss of the lining, about two weeks before ovulation."]],
          "High oestrogen triggers a surge of LH, and the LH surge causes the egg to be released.", "Which hormone rises sharply at mid-cycle?"],
        ["i", "continuous", "Sperm production is continuous", [
          "In the testes, FSH supports sperm production and LH makes cells in the testes release testosterone, which is also needed to make sperm. Testosterone feeds back on the pituitary gland so that FSH and LH stay at fairly steady levels, with no monthly surge.",
          "Because the hormone levels stay steady, sperm are made all the time from puberty onwards. Sperm production is continuous."],
          [F("/assets/contributed-photos/lh-pattern-female-and-male.webp", 740, 580, "A graph of the concentration of LH in blood against the day of a 28-day cycle. The line for a female is low except for one sharp peak at about day 14, labelled ovulation follows. The dashed line for a male stays at a fairly steady level.", "A sketch, not measured data: LH surges once in a cycle in a female and stays fairly steady in a male.", "drawn")]],
        ["c", "steady", "Why is sperm production continuous?", "FSH, LH and testosterone stay fairly steady.",
          [["An LH surge happens once a month.", "A monthly LH surge is the pattern in females."], ["Progesterone blocks FSH for two weeks.", "That happens in the menstrual cycle, not in males."], ["Sperm are all made before birth.", "Sperm are made from puberty onwards."]],
          "With no cycle of rising and falling hormones, sperm are made all the time.", "Do male hormone levels cycle each month?"],
        ["i", "evolved", "Why might these patterns have evolved?", [
          "An egg is a large cell with stores of nutrients for an early embryo, and a pregnancy lasts about nine months. If one egg is released at a time, when the lining of the uterus is ready, each pregnancy is more likely to succeed. Several eggs at once could start several pregnancies, which is a greater risk for the mother and the babies.",
          "A sperm is small and has few stores. Most sperm never reach an egg. A male who made very large numbers all the time was more likely to have offspring and to pass on his alleles. These are likely explanations, but they are difficult to test directly."]],
        ["c", "one-egg", "What is a likely advantage of releasing only one egg in each cycle?", "Each pregnancy is more likely to succeed.",
          [["The egg can be fertilised on any day.", "An egg survives for only about a day after ovulation."], ["More of the sperm can reach the egg.", "The number of eggs does not change how many sperm survive the journey."], ["New eggs can be made every month.", "The cells that become eggs form before birth. One usually matures in each cycle."]],
          "With one egg, there is usually one pregnancy at a time. The mother’s body can support one fetus better than several.", "What would happen if several eggs were fertilised at once?"],
        ["w", "timing-written", "Explain why a woman usually releases one egg in each cycle, but a man makes sperm all the time.",
          ["Ovulation needs an LH surge, which happens about once in each cycle.", "After ovulation, progesterone and oestrogen hold FSH and LH down, so no other follicle matures until the next cycle.", "In men, FSH, LH and testosterone stay at fairly steady levels, so sperm production does not stop and start."],
          "Ovulation needs a surge of LH, which happens about once in each cycle. Afterwards progesterone and oestrogen hold FSH and LH down until the next cycle. In men, FSH, LH and testosterone stay fairly steady, so sperm are made all the time.", "Compare how the hormone levels change over a month."]
      ] }
  ]);
})();
