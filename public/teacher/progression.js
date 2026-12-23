// Authored classroom sequences. Order is a teaching judgement, not a measured difficulty score.
const FQ_SEQUENCES={};
function addSequence(k,y,name,rows){
 LESSONS.push({k,y,unit:y>=12?'AQA A-level Biology': 'Chemistry Paper 1',name,sci:y>=12?'Biology':'Chemistry'});
 FQ_SEQUENCES[k]=rows.map(([q,a],i)=>({id:k+'-step-'+i,l:k,ty:i<2?'R':i<4?'C':'A',f:'short',m:'b',lv:i<2?1:i<4?2:3,t:'F',idea:k+i,q,a,step:i}));
 QS.push(...FQ_SEQUENCES[k]);
}
addSequence('fq-bond',11,'Bonding, structure and dot and cross diagrams',[
 ['Sodium has electron arrangement 2,8,1. How many outer-shell electrons does it have?','1.'],
 ['Chlorine has arrangement 2,8,7. How many electrons does it need to gain for a full outer shell?','1.'],
 ['A sodium atom loses one electron. Write the charge on the ion.','+1 (Na⁺).'],
 ['A chlorine atom gains one electron. Write the ion symbol and charge.','Cl⁻.'],
 ['Use dots for chlorine electrons and a cross for the transferred electron. Draw the outer shell of a chloride ion, with brackets and charge.','Eight outer electrons: seven dots and one cross, in brackets labelled −.'],
 ['Draw an outer-shell dot and cross diagram for sodium chloride. Show both ions, brackets and charges.','[Na]⁺ and [Cl]⁻; chloride has eight outer electrons, including one from sodium. Sodium’s now-full outer shell may also be shown.'],
 ['Magnesium has arrangement 2,8,2. How many electrons does it lose and what ion forms?','Loses two; Mg²⁺.'],
 ['Draw the ions in magnesium chloride using outer-shell dots and crosses. Include the correct number of chloride ions.','One Mg²⁺ and two Cl⁻ ions; each chloride has seven dots and one cross, with brackets and charges.'],
 ['An ionic bond is an electrostatic attraction. Between which particles?','Oppositely charged ions.'],
 ['Complete: an ionic solid has a giant ___ of oppositely charged ___.','Lattice; ions.'],
 ['Why does sodium chloride have a high melting point? Link structure, attractions and energy.','Strong electrostatic attractions between oppositely charged ions throughout a giant lattice require much energy to overcome.'],
 ['Why does solid sodium chloride not conduct, but molten sodium chloride does?','In the solid the ions are fixed; in the melt ions move and carry charge.'],
 ['Each hydrogen atom supplies one electron. Draw an outer-shell dot and cross diagram for H₂.','One shared pair, one dot and one cross, between the two H atoms.'],
 ['Oxygen has six outer electrons. Draw the outer-shell dot and cross diagram for H₂O, including lone pairs.','Two O–H shared pairs, each containing one electron from O and one from H; two lone pairs on O.'],
 ['Draw an outer-shell dot and cross diagram for methane without a template.','Central C with four H atoms; each C–H bond has one dot and one cross; no lone pairs on carbon.'],
 ['Draw an outer-shell dot and cross diagram for CO₂.','O=C=O; two shared pairs in each double bond and two lone pairs on each oxygen. Distinguish C electrons from O electrons.'],
 ['A student says water boils because its covalent bonds break. Correct the explanation.','Boiling overcomes intermolecular forces between water molecules; O–H covalent bonds within molecules remain intact.'],
 ['Diamond and graphite both contain strong covalent bonds. Explain why graphite conducts electricity and diamond does not.','Graphite has a delocalised electron per carbon that can move; diamond’s four outer electrons per carbon are in covalent bonds, with no mobile charge carriers.'],
 ['A substance melts at 800 °C, does not conduct as a solid and conducts when molten. Suggest its structure and justify it.','Giant ionic lattice: strong attractions give high melting point; ions are fixed in the solid and mobile in the melt.'],
 ['Silicon dioxide has a high melting point but carbon dioxide has a low boiling point. Explain using both structures and the forces overcome.','SiO₂ is a giant covalent network: many strong covalent bonds must be broken. CO₂ consists of small molecules: only weak intermolecular forces are overcome when it boils.']
]);
addSequence('fq-cp1',11,'Chemistry Paper 1 — mixed topics',[
 ['An atom has six protons. What is its atomic number?','6.'],
 ['An atom has six protons and eight neutrons. Use mass number = protons + neutrons to find its mass number.','14.'],
 ['An atom has arrangement 2,8,1. Give its period and group.','Period 3, Group 1.'],
 ['Define isotopes in terms of subatomic particles.','Atoms of the same element with the same number of protons but different numbers of neutrons.'],
 ['Draw an outer-shell dot and cross diagram for HCl. Chlorine has seven outer electrons.','One shared pair, one electron from each atom; chlorine has three lone pairs.'],
 ['Draw the ions in magnesium oxide, including outer-shell electrons and charges. Mg: 2,8,2; O: 2,6.','Mg²⁺ and O²⁻ in brackets; oxygen has six original electrons and two transferred electrons.'],
 ['Why does an ionic compound conduct when molten?','Its ions can move and carry charge.'],
 ['Balance: Mg + O₂ → MgO.','2Mg + O₂ → 2MgO.'],
 ['Use relative formula mass = sum of relative atomic masses to find Mᵣ of CaCO₃. Ca=40, C=12, O=16.','40 + 12 + 3×16 = 100.'],
 ['Find the amount in moles in 5.0 g of CaCO₃ (Mᵣ=100). Use n=m/Mᵣ.','0.050 mol.'],
 ['Calcium carbonate loses carbon dioxide in an open container when heated. Explain the measured mass decrease.','CO₂ gas escapes; total mass including escaped gas is conserved.'],
 ['Calculate the mass of MgO formed from 2.4 g Mg in excess oxygen. 2Mg + O₂ → 2MgO; Aᵣ Mg=24, O=16.','0.10 mol Mg gives 0.10 mol MgO; mass = 0.10×40 = 4.0 g.'],
 ['Write the word equation for hydrochloric acid reacting with magnesium.','Magnesium + hydrochloric acid → magnesium chloride + hydrogen.'],
 ['Choose a way to make copper sulfate crystals from dilute sulfuric acid and insoluble copper oxide. Give the first two steps.','Warm acid gently; add copper oxide in excess until no more reacts.'],
 ['Why filter before crystallising copper sulfate solution in that preparation?','Remove excess insoluble copper oxide; dissolved copper sulfate passes through.'],
 ['Predict the products at inert electrodes during electrolysis of molten lead bromide. Explain the cathode product.','Lead at cathode: Pb²⁺ gains electrons. Bromine at anode: bromide ions lose electrons.'],
 ['Copper is below hydrogen in the reactivity series. Predict the cathode product when aqueous copper sulfate is electrolysed with inert electrodes.','Copper; copper is less reactive than hydrogen, so copper ions are discharged.'],
 ['A reaction mixture warms its surroundings. State the sign of its energy change and compare reactant and product energy levels.','Negative energy change; exothermic, with products at lower energy than reactants.'],
 ['For H₂ + Cl₂ → 2HCl, calculate the energy change. Bond energies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol.','Bonds broken − bonds formed = 436+243−2×432 = −185 kJ/mol.'],
 ['A student claims every reaction with bond breaking is endothermic. Evaluate the claim.','Bond breaking requires energy, but bond formation releases energy. The overall change depends on the balance; a reaction is exothermic when formation releases more than breaking requires.']
]);
addSequence('fq-a1',12,'Biological molecules',[
 ['Glucose is a monosaccharide. What type of molecule forms when two monosaccharides join?','A disaccharide.'],
 ['Complete: condensation forms a bond and releases ___.','Water.'],
 ['Starch contains α-glucose. Name the monomer in cellulose.','β-glucose.'],
 ['A triglyceride contains glycerol. Name its other components and the bonds that join them.','Three fatty acids joined to glycerol by ester bonds.'],
 ['Why is cellulose suited to strengthening plant cell walls?','Straight chains form hydrogen bonds with neighbouring chains, forming strong microfibrils that resist tension.'],
 ['Heating an enzyme reduces its activity. Explain why adding more substrate may not restore the rate.','Heat can disrupt bonds maintaining tertiary structure, altering active-site shape; substrate no longer forms enzyme–substrate complexes effectively.']
]);
addSequence('fq-a2',12,'Cells and membranes',[
 ['Which organelle contains most DNA in a eukaryotic cell?','Nucleus.'],
 ['Use magnification = image size ÷ actual size: image 20 mm, actual 0.02 mm. Find magnification.','×1000.'],
 ['Describe the orientation of phospholipids in a bilayer.','Hydrophilic heads face aqueous surroundings; hydrophobic tails face inward.'],
 ['Oxygen crosses a membrane down its concentration gradient. Does this require ATP? Explain.','No; simple diffusion is passive.'],
 ['Why can increasing carrier concentration increase the maximum rate of facilitated diffusion?','More carrier proteins can transport molecules at the same time; saturation occurs at a higher total rate.'],
 ['A drug stops ATP production in intestinal epithelial cells. Predict its effect on sodium–glucose cotransport and explain.','The sodium pump loses its ATP supply, so the sodium gradient declines and sodium–glucose cotransport decreases.']
]);
addSequence('fq-a3',12,'Exchange and transport',[
 ['Name the oxygen-carrying protein in red blood cells.','Haemoglobin.'],
 ['Complete: diffusion is faster with a larger surface area and a shorter diffusion ___.','Distance.'],
 ['Explain how ventilation maintains oxygen uptake at an alveolus.','Replaces alveolar air, maintaining a higher oxygen concentration than in incoming blood.'],
 ['In fish gills, water and blood flow in opposite directions. Explain how this supports diffusion along the lamella.','Blood meets water with a higher oxygen concentration throughout, maintaining a diffusion gradient.'],
 ['At respiring tissue, carbon dioxide concentration rises. Predict the change in haemoglobin affinity for oxygen.','Affinity decreases; the dissociation curve shifts right and more oxygen is released (Bohr effect).'],
 ['A plant wilts even though its soil is wet after a large fertiliser addition. Suggest a water-potential explanation.','Dissolved ions lower soil water potential; the gradient into root cells decreases or reverses, reducing water uptake or causing water loss.']
]);
addSequence('fq-a4',12,'Genetic information, variation and relationships',[
 ['Name the sugar in DNA.','Deoxyribose.'],
 ['Complete the complementary DNA sequence to ATGC.','TACG.'],
 ['Distinguish transcription from translation.','Transcription makes RNA from a DNA template; translation uses mRNA to assemble a polypeptide at a ribosome.'],
 ['Why does meiosis halve chromosome number before fertilisation?','Fertilisation restores the diploid number; without halving, chromosome number would double each generation.'],
 ['Explain how crossing over generates variation.','Non-sister chromatids of homologous chromosomes exchange DNA, creating new combinations of alleles.'],
 ['A base substitution leaves the amino-acid sequence unchanged. Explain why this is possible and why a protein-sequence comparison may miss it.','The genetic code is degenerate: different codons can encode the same amino acid. DNA differs but the protein sequence does not.']
]);
addSequence('fq-a5',13,'Energy transfers',[
 ['Which organelle carries out photosynthesis?','Chloroplast.'],
 ['Complete: oxidation is loss of ___; reduction is gain of ___.','Electrons; electrons.'],
 ['What is the role of chlorophyll in the light-dependent reaction?','Absorbs light energy, exciting electrons.'],
 ['Name the two products of the light-dependent reaction used in the Calvin cycle.','ATP and reduced NADP.'],
 ['Explain how a proton gradient enables ATP synthesis in mitochondria.','Protons flow down their electrochemical gradient through ATP synthase, driving phosphorylation of ADP.'],
 ['A substance makes the inner mitochondrial membrane permeable to protons. Predict ATP production and explain.','Oxidative phosphorylation decreases because the proton gradient dissipates without protons passing through ATP synthase.']
]);
addSequence('fq-a6',13,'Responses and homeostasis',[
 ['Name the hormone that lowers blood glucose concentration.','Insulin.'],
 ['Complete: a receptor detects a stimulus; an ___ produces a response.','Effector.'],
 ['Explain negative feedback when a regulated variable rises above its normal range.','A response opposes the rise, returning the variable towards its normal range and reducing the corrective response.'],
 ['Why does opening voltage-gated sodium channels depolarise an axon membrane?','Na⁺ enters down its electrochemical gradient, making the inside less negative.'],
 ['Why does an action potential normally travel in one direction along an axon?','The region behind it is refractory: sodium channels are inactivated, preventing immediate re-excitation.'],
 ['A person produces ADH but their kidney collecting ducts do not respond. Predict urine volume and concentration and explain.','Large volume of dilute urine: fewer aquaporins are inserted, so less water is reabsorbed by osmosis.']
]);
addSequence('fq-a7',13,'Genetics, populations and ecosystems',[
 ['Define an allele.','An alternative form of a gene.'],
 ['For Aa × Aa, use a genetic cross to find the probability of aa offspring.','¼; gametes A and a from each parent give AA, Aa, Aa, aa.'],
 ['In Hardy–Weinberg notation, q² = 0.09. Find q.','0.3.'],
 ['Use p + q = 1 and 2pq to find heterozygote frequency if q = 0.3.','p = 0.7; 2pq = 0.42.'],
 ['Explain how antibiotic use can increase the frequency of a resistance allele.','Resistant bacteria survive and reproduce more successfully in the presence of the antibiotic, passing on resistance; allele frequency increases.'],
 ['Two populations have different allele frequencies. Explain why that alone does not show they are different species.','Allele frequencies can differ within a species; reproductive isolation and inability to produce fertile offspring would support separation under the biological species concept.']
]);
addSequence('fq-a8',13,'Control of gene expression',[
 ['Name the enzyme that joins DNA fragments.','DNA ligase.'],
 ['Complete: a transcription factor binds DNA and can affect the rate of ___.','Transcription.'],
 ['Why can cells with the same genome make different proteins?','Different genes are expressed; transcription and translation differ between cell types.'],
 ['Explain how DNA methylation can reduce transcription.','It can inhibit transcription-factor binding and recruit proteins that condense chromatin, reducing access to DNA.'],
 ['Why are complementary primers needed in PCR?','They anneal to opposite strands at the boundaries of the target and provide starting points for DNA polymerase.'],
 ['PCR detects a disease-associated allele. Explain why this alone may not predict whether a person develops the disease.','Risk may depend on penetrance, other genes and environmental factors; detecting the allele does not establish the phenotype in every carrier.']
]);
for(const y of [12,13]){
 const keys=LESSONS.filter(l=>l.y===y).map(l=>l.k);
 // A-level Biology draws only on biology: GCSE biology topics, then the A-level topics.
 SEQ[y]=y===13?[...LESSONS.filter(l=>l.y===12).map(l=>l.k),...keys]:["b1","b2","inf","bio",...keys];
 TODAY[y]=keys;
}
// Taught lessons first; whole-topic and revision sets after them.
TODAY[11]=[...TODAY[11],'c1','c2','c3','c4','c5','fq-bond','fq-cp1'];
SEQ[11].push('fq-bond','fq-cp1');
// Step by step: sequences that build one hard idea. Every step carries a first step for a pupil who cannot start,
// the wrong answer to look for, a line to say when reteaching, and a second question to check the reteach worked.
// Each begins with questions every pupil can answer. Sources for the errors: AQA Combined Science: Trilogy
// Chemistry Paper 1 reports (June 2023 Foundation and Higher; Higher 2025), listed in docs/focused-questions-progression.md.
function addSteps(k,name,rows,opt={}){
 const sci=opt.sci||'Chemistry';
 LESSONS.push({k,y:11,unit:'Step by step · '+(opt.unit||sci),name,sci,steps:true});
 FQ_SEQUENCES[k]=rows.map((r,i)=>({id:k+'-step-'+i,l:k,ty:i<3?'R':'C',f:'short',m:'q',lv:i<3?1:2,t:r.ht?'HT':'F',idea:k+i,q:r.q,a:r.a,step:i,first:r.first,w:r.w,say:r.say,why:r.say,again:r.again}));
 QS.push(...FQ_SEQUENCES[k]);
 for(const y of opt.years||[10,11]){TODAY[y].push(k);SEQ[y].push(k);}
}
addSteps('fs-ions','Ions: how they form, their charges and formulae',[
 {q:'What is the charge on an electron?',a:'Negative',first:'Protons are positive. What about electrons?',w:'“Positive”.',say:'Protons are positive, electrons are negative, and neutrons have no charge.',again:['What is the charge on a proton?','Positive']},
 {q:'A sodium atom has 11 protons. How many electrons does it have?',a:'11',first:'An atom has no overall charge.',w:'“12” or “23”, taken from the mass number.',say:'In an atom, the number of electrons equals the number of protons.',again:['A magnesium atom has 12 protons. How many electrons does it have?','12']},
 {q:'Sodium is in Group 1. How many electrons are in its outer shell?',a:'1',first:'Look at the group number.',w:'“11”: the total, not the outer shell.',say:'The group number is the number of electrons in the outer shell.',again:['Chlorine is in Group 7. How many electrons are in its outer shell?','7']},
 {q:'A sodium atom loses its outer electron. Does it now have more protons or more electrons?',a:'More protons',first:'It had 11 of each. It lost one electron.',w:'“More electrons”.',say:'It now has 11 protons and 10 electrons: one more positive than negative.',again:['A magnesium atom loses two electrons. Does it now have more protons or more electrons?','More protons']},
 {q:'So what is the charge on a sodium ion?',a:'1+',first:'It has one more proton than electrons.',w:'“1−”: losing sounds negative.',say:'Losing a negative electron leaves the ion positive.',again:['A lithium atom loses one electron. What is the charge on the ion?','1+']},
 {q:'Chlorine is in Group 7. To get a full outer shell, does a chlorine atom gain or lose electrons?',a:'It gains one electron',first:'It has 7 outer electrons. A full shell has 8.',w:'“Loses 7”.',say:'Gaining one electron takes less than losing seven.',again:['Oxygen is in Group 6. How many electrons does an oxygen atom gain?','2']},
 {q:'What is the charge on a chloride ion?',a:'1−',first:'It gained one negative electron.',w:'“1+”.',say:'Gaining a negative electron makes the ion negative.',again:['A fluorine atom gains one electron. What is the charge on the ion?','1−']},
 {q:'Magnesium is in Group 2. What is the charge on a magnesium ion?',a:'2+',first:'How many outer electrons does it lose?',w:'“2−”.',say:'Metals lose their outer electrons: Group 1 forms 1+ ions and Group 2 forms 2+ ions.',again:['Calcium is in Group 2. What is the charge on a calcium ion?','2+']},
 {q:'Oxygen is in Group 6. What is the charge on an oxide ion?',a:'2−',first:'It gains two electrons to fill its outer shell.',w:'“6−” or “2+”.',say:'Non-metals gain electrons: Group 7 forms 1− ions and Group 6 forms 2− ions.',again:['Sulfur is in Group 6. What is the charge on a sulfide ion?','2−']},
 {q:'Do metals form positive ions or negative ions?',a:'Positive ions',first:'Do metal atoms lose electrons or gain them?',w:'“Negative”.',say:'Metal atoms lose electrons, so metal ions are positive. Non-metal atoms gain electrons, so their ions are negative.',again:['Do non-metals form positive ions or negative ions?','Negative ions']},
 {q:'What is the ion formed by chlorine called?',a:'A chloride ion',first:'The ending of the name changes.',w:'“Chlorine ion”.',say:'The name of a non-metal ion ends in -ide: chloride, oxide, bromide.',again:['What is the ion formed by oxygen called?','An oxide ion']},
 {q:'Sodium chloride contains Na⁺ and Cl⁻ ions. What is its formula?',a:'NaCl',first:'One 1+ charge balances one 1− charge.',w:'“Na⁺Cl⁻” or “NaCl₂”.',say:'The charges in a formula add up to zero, and the charges are not written in it.',again:['Potassium bromide contains K⁺ and Br⁻ ions. What is its formula?','KBr']},
 {q:'How many chloride ions, Cl⁻, balance one magnesium ion, Mg²⁺?',a:'Two',first:'A 2+ charge needs two lots of 1−.',w:'“One”.',say:'The total positive charge must equal the total negative charge.',again:['How many bromide ions, Br⁻, balance one calcium ion, Ca²⁺?','Two']},
 {q:'So what is the formula of magnesium chloride?',a:'MgCl₂',first:'One Mg²⁺ ion and two Cl⁻ ions.',w:'“Mg₂Cl”: the 2 put after the wrong ion.',say:'The small number goes after the ion there is more than one of.',again:['Copper bromide contains Cu²⁺ and Br⁻ ions. What is its formula?','CuBr₂']},
 {q:'Magnesium oxide contains Mg²⁺ and O²⁻ ions. What is its formula?',a:'MgO',first:'2+ and 2− already balance.',w:'“Mg₂O₂”.',say:'Use the smallest whole numbers that balance the charges.',again:['Calcium sulfide contains Ca²⁺ and S²⁻ ions. What is its formula?','CaS']},
 {q:'In ionic bonding, are electrons transferred or shared?',a:'Transferred',first:'The metal atom loses electrons. Where do they go?',w:'“Shared”: that is covalent bonding.',say:'Ionic bonding: electrons are transferred from the metal atom to the non-metal atom. Covalent bonding: electrons are shared.',again:['In covalent bonding, are electrons transferred or shared?','Shared']},
 {q:'Sodium reacts with chlorine. Describe what happens to the electrons.',a:'Each sodium atom loses one electron and each chlorine atom gains one, forming Na⁺ and Cl⁻ ions',first:'Start with: “Each sodium atom loses…”',w:'“Sodium ions lose electrons” or “the atoms share electrons”.',say:'Say atom before the transfer and ion after it.',again:['Lithium reacts with fluorine. Describe what happens to the electrons.','Each lithium atom loses one electron and each fluorine atom gains one, forming Li⁺ and F⁻ ions']}
]);
addSteps('fs-react','The reactivity series: which metal wins',[
 {q:'Which is more reactive: sodium or copper?',a:'Sodium',first:'Think about what each one does in water.',w:'“Copper”.',say:'Sodium reacts violently with water. Copper does not react with water at all.',again:['Which is more reactive: potassium or iron?','Potassium']},
 {q:'What does a reactive metal do more easily: lose electrons or gain electrons?',a:'Lose electrons',first:'Metals form positive ions.',w:'“Gain electrons”.',say:'The more easily a metal loses electrons to form positive ions, the more reactive it is.',again:['Do metals form positive ions or negative ions?','Positive ions']},
 {q:'Put these in order, most reactive first: copper, magnesium, sodium.',a:'Sodium, magnesium, copper',first:'Which one reacts with cold water?',w:'The order reversed.',say:'Sodium reacts with cold water, magnesium reacts with acid, copper reacts with neither.',again:['Put these in order, most reactive first: zinc, potassium, copper.','Potassium, zinc, copper']},
 {q:'Magnesium reacts with dilute hydrochloric acid. Which gas is made?',a:'Hydrogen',first:'Metal + acid → salt + ?',w:'“Carbon dioxide” or “oxygen”.',say:'Metal + acid → salt + hydrogen.',again:['Zinc reacts with dilute sulfuric acid. Which gas is made?','Hydrogen']},
 {q:'Copper does not react with dilute acid. Is copper more reactive or less reactive than hydrogen?',a:'Less reactive',first:'Only a metal more reactive than hydrogen reacts with a dilute acid.',w:'“More reactive”.',say:'Metals less reactive than hydrogen, such as copper, silver and gold, do not react with dilute acids.',again:['Zinc reacts with dilute acid. Is zinc more reactive or less reactive than hydrogen?','More reactive']},
 {q:'In a displacement reaction, which metal takes the place of the other: the more reactive or the less reactive?',a:'The more reactive metal',first:'Displace means push out.',w:'“The less reactive metal”.',say:'A more reactive metal displaces a less reactive metal from its compound.',again:['What is the name for a reaction where one metal takes the place of another in a compound?','Displacement']},
 {q:'Magnesium is added to copper sulfate solution. Does a reaction happen? Give the reason.',a:'Yes: magnesium is more reactive than copper',first:'Compare magnesium with copper.',w:'“Yes” with no reason, or “no”.',say:'Compare the metal added with the metal in the compound. The more reactive one ends up in the compound.',again:['Copper is added to magnesium sulfate solution. Does a reaction happen? Give the reason.','No: copper is less reactive than magnesium']},
 {q:'Complete the word equation: magnesium + copper sulfate → ? + ?',a:'Magnesium sulfate + copper',first:'Magnesium takes copper’s place.',w:'“Magnesium copper + sulfate”.',say:'The more reactive metal joins the sulfate. The less reactive metal is left on its own.',again:['Complete the word equation: zinc + copper sulfate → ? + ?','Zinc sulfate + copper']},
 {q:'Iron is added to zinc sulfate solution. Does a reaction happen? Give the reason.',a:'No: iron is less reactive than zinc',first:'Compare iron with zinc.',w:'“Yes”: pupils assume the added metal always reacts.',say:'A less reactive metal cannot displace a more reactive one.',again:['Zinc is added to iron sulfate solution. Does a reaction happen? Give the reason.','Yes: zinc is more reactive than iron']},
 {q:'Sodium chloride solution is electrolysed. Sodium is more reactive than hydrogen. Which one forms at the negative electrode?',a:'Hydrogen',first:'The more reactive one stays as ions.',w:'“Sodium”.',say:'The ions of the less reactive element are discharged. Sodium ions stay in the solution.',again:['Copper sulfate solution is electrolysed. Copper is less reactive than hydrogen. Which one forms at the negative electrode?','Copper']},
 {q:'Iron is less reactive than carbon. How is iron extracted from iron oxide?',a:'By reduction with carbon',first:'Carbon can take the oxygen from iron oxide.',w:'“Electrolysis”.',say:'A metal less reactive than carbon is extracted by reduction with carbon. A metal more reactive than carbon needs electrolysis.',again:['Aluminium is more reactive than carbon. How is aluminium extracted?','By electrolysis']}
]);
addSteps('fs-acid','Acids, alkalis and making a salt',[
 {q:'A solution has pH 2. Is it acidic, neutral or alkaline?',a:'Acidic',first:'pH 7 is neutral.',w:'“Alkaline”.',say:'Below pH 7 is acidic, pH 7 is neutral, above pH 7 is alkaline.',again:['A solution has pH 12. Is it acidic, neutral or alkaline?','Alkaline']},
 {q:'Which ion do all acids produce in aqueous solution?',a:'Hydrogen ions, H⁺',first:'Look at the formulae: HCl, H₂SO₄, HNO₃.',w:'“Carbon”, or “hydroxide”.',say:'Acids produce hydrogen ions, H⁺, in aqueous solution.',again:['Hydrochloric acid is HCl. Which ion makes it acidic?','The hydrogen ion, H⁺']},
 {q:'Which ion do all alkalis produce in aqueous solution?',a:'Hydroxide ions, OH⁻',first:'Look at the formulae: NaOH, KOH.',w:'“Oxide”, or “hydrogen”.',say:'Alkalis produce hydroxide ions, OH⁻, in aqueous solution.',again:['Sodium hydroxide is NaOH. Which ion makes it alkaline?','The hydroxide ion, OH⁻']},
 {q:'An acid reacts with an alkali. What is this reaction called?',a:'Neutralisation',first:'The acid and the alkali cancel each other out.',w:'“Displacement”.',say:'Acid + alkali is neutralisation. Displacement is one metal taking the place of another.',again:['What is the pH of a neutral solution?','7']},
 {q:'In neutralisation, H⁺ ions react with OH⁻ ions. What do they make?',a:'Water',first:'H⁺ + OH⁻ → ?',w:'“Hydrogen”, or “a salt”.',say:'H⁺ + OH⁻ → H₂O. The hydrogen ions and hydroxide ions make water.',again:['Write the ionic equation for neutralisation.','H⁺ + OH⁻ → H₂O']},
 {q:'Complete: acid + alkali → ? + water',a:'A salt',first:'Sodium chloride is one example.',w:'“Hydrogen”.',say:'Acid + alkali → salt + water.',again:['Complete: acid + metal → salt + ?','Hydrogen']},
 {q:'Which acid makes chloride salts?',a:'Hydrochloric acid',first:'The acid’s name gives the end of the salt’s name.',w:'“Chlorine”, or “sulfuric acid”.',say:'Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates.',again:['Which acid makes sulfate salts?','Sulfuric acid']},
 {q:'Name the salt made from sodium hydroxide and hydrochloric acid.',a:'Sodium chloride',first:'First word: the metal. Second word: from the acid.',w:'“Sodium hydrochloride”.',say:'The first word is the metal. The second word comes from the acid.',again:['Name the salt made from potassium hydroxide and nitric acid.','Potassium nitrate']},
 {q:'Name the salt made from copper oxide and sulfuric acid.',a:'Copper sulfate',first:'First word: the metal. Second word: from the acid.',w:'“Copper oxide sulfate”, or “copper sulfuric”.',say:'The oxide does not appear in the salt’s name: its oxygen ends up in the water.',again:['Name the salt made from magnesium oxide and hydrochloric acid.','Magnesium chloride']},
 {q:'Complete: acid + metal carbonate → salt + water + ?',a:'Carbon dioxide',first:'A carbonate contains carbon and oxygen.',w:'“Hydrogen”.',say:'Acid + metal carbonate → salt + water + carbon dioxide.',again:['Which gas is made when an acid reacts with a metal?','Hydrogen']},
 {q:'To make copper sulfate, copper oxide is added to warm sulfuric acid until no more reacts. Why is the copper oxide added in excess?',a:'To make sure all the acid has reacted',first:'What would be left in the solution if too little was added?',w:'“To make more salt”, or “to speed it up”.',say:'Excess solid means no acid is left in the solution.',again:['How can you see that the copper oxide is in excess?','Some solid is left that has not reacted']},
 {q:'How is the excess copper oxide removed?',a:'By filtering',first:'Copper oxide is an insoluble solid.',w:'“Evaporate it”: the filter step missed.',say:'Filter first. The excess solid stays in the filter paper and the salt solution passes through.',again:['After filtering, what is in the filtrate?','Copper sulfate solution']},
 {q:'How are crystals obtained from the copper sulfate solution?',a:'Heat it to evaporate some of the water, then leave it to cool',first:'The salt is dissolved. Some of the water has to go.',w:'“Filter it again”.',say:'Heat gently to evaporate some of the water, then leave the solution to cool so crystals form.',again:['What forms as the solution cools?','Crystals of copper sulfate']},
 {q:'Describe how to make pure, dry crystals of copper sulfate from copper oxide and sulfuric acid.',a:'Add excess copper oxide to warm sulfuric acid; filter; heat the solution to evaporate some water; leave to crystallise; pat the crystals dry',first:'Start with: “Add copper oxide to warm sulfuric acid until…”',w:'The filter step left out.',say:'Four stages: react with excess, filter, evaporate, crystallise.',again:['Describe how to make pure, dry crystals of magnesium chloride from magnesium oxide and hydrochloric acid.','Add excess magnesium oxide to warm hydrochloric acid; filter; heat the solution to evaporate some water; leave to crystallise; pat the crystals dry']}
]);
addSteps('fs-elec','Electrolysis: what forms at each electrode and why',[
 {q:'Sodium chloride is an ionic compound. Which two ions does it contain?',a:'Na⁺ and Cl⁻',first:'Metal ions are positive. Non-metal ions are negative.',w:'“Sodium and chlorine” with no charges: pupils think of atoms.',say:'Metals lose electrons and form positive ions. Non-metals gain electrons and form negative ions.',again:['Which two ions does copper bromide contain?','Cu²⁺ and Br⁻']},
 {q:'Why can solid sodium chloride not conduct electricity?',a:'The ions are not free to move',first:'What carries the charge in an ionic compound?',w:'“No delocalised electrons”: that is how metals conduct.',say:'In an ionic compound the ions carry the charge. In a solid they are held in place.',again:['Why can molten sodium chloride conduct electricity?','The ions are free to move']},
 {q:'Give the two ways to let the ions in an ionic compound move.',a:'Melt it, or dissolve it in water',first:'One way uses heat. One way uses water.',w:'“Liquid and molten”: the same thing twice.',say:'Molten means melted, with no water. A solution means dissolved in water.',again:['What does (aq) after a formula mean?','Dissolved in water']},
 {q:'Which electrode do positive ions move to?',a:'The negative electrode (cathode)',first:'Opposite charges attract.',w:'“Positive”: pupils match the signs.',say:'Opposite charges attract, so positive ions move to the negative electrode.',again:['Which electrode do negative ions move to?','The positive electrode (anode)']},
 {q:'Copper bromide is electrolysed. Explain why copper ions move to the negative electrode.',a:'Copper ions are positive, so they are attracted to the negative electrode',first:'Start with: “Copper ions are positive, so…”',w:'“Opposites attract” with no charges named.',say:'Say the charge on the ion and the charge on the electrode.',again:['Explain why bromide ions move to the positive electrode.','Bromide ions are negative, so they are attracted to the positive electrode']},
 {q:'What happens to an ion when it reaches an electrode?',a:'It is discharged: it gains or loses electrons',first:'It gains or loses something. What?',w:'“It dissolves” or “it reacts with the electrode”.',say:'At the negative electrode positive ions gain electrons. At the positive electrode negative ions lose electrons.',again:['At the negative electrode, do positive ions gain electrons or lose them?','Gain electrons']},
 {q:'Molten lead bromide is electrolysed. What forms at each electrode?',a:'Negative electrode: lead. Positive electrode: bromine',first:'The lead ion is positive. Which electrode does it go to?',w:'“Bromide” at the positive electrode: the ion’s name used for the element.',say:'The bromide ion is discharged and becomes bromine. The name changes from -ide to -ine.',again:['Molten zinc chloride is electrolysed. What forms at each electrode?','Negative electrode: zinc. Positive electrode: chlorine']},
 {q:'In a solution, water also gives ions. Which two?',a:'Hydrogen ions, H⁺, and hydroxide ions, OH⁻',first:'Water is H₂O. Split it into two ions.',w:'“Oxide” for OH⁻.',say:'OH⁻ is the hydroxide ion: oxygen and hydrogen together. The oxide ion is O²⁻.',again:['What is the OH⁻ ion called?','The hydroxide ion']},
 {q:'Name the four ions in sodium chloride solution.',a:'Na⁺, Cl⁻, H⁺ and OH⁻',first:'Two come from the compound and two from the water.',w:'Only Na⁺ and Cl⁻.',say:'A solution has two ions from the compound and two from the water.',again:['Name the four ions in copper sulfate solution.','Cu²⁺, SO₄²⁻, H⁺ and OH⁻']},
 {q:'Sodium chloride solution is electrolysed. What forms at the negative electrode?',a:'Hydrogen',first:'Is sodium more reactive than hydrogen?',w:'“Sodium”.',say:'Sodium is more reactive than hydrogen, so sodium ions stay in the solution and hydrogen ions are discharged.',again:['Potassium bromide solution is electrolysed. What forms at the negative electrode?','Hydrogen']},
 {q:'Copper sulfate solution is electrolysed. What forms at the negative electrode?',a:'Copper',first:'Is copper more reactive than hydrogen?',w:'“Hydrogen”: the last rule used everywhere.',say:'Copper is less reactive than hydrogen, so copper ions are discharged.',again:['Silver nitrate solution is electrolysed. What forms at the negative electrode?','Silver']},
 {q:'Sodium chloride solution is electrolysed. What forms at the positive electrode?',a:'Chlorine',first:'Is there a halide ion: chloride, bromide or iodide?',w:'“Hydrogen” or “chloride”.',say:'If the solution contains a halide ion, the halogen forms at the positive electrode.',again:['Potassium bromide solution is electrolysed. What forms at the positive electrode?','Bromine']},
 {q:'Copper sulfate solution is electrolysed. What forms at the positive electrode?',a:'Oxygen',first:'There is no halide ion. Which ion from the water is negative?',w:'“Sulfur” or “sulfate”.',say:'With no halide ion, hydroxide ions are discharged and oxygen forms.',again:['Sodium nitrate solution is electrolysed. What forms at the positive electrode?','Oxygen']},
 {q:'Sodium chloride solution is electrolysed. Explain why hydrogen, not sodium, forms at the negative electrode.',a:'Hydrogen ions from the water are attracted to the negative electrode and discharged, because sodium is more reactive than hydrogen',first:'Start with: “Hydrogen ions are attracted to…”',w:'“Hydrogen is more reactive”, or the reactivity with no mention of ions.',say:'Give three parts: where the hydrogen ions come from, where they go, and why sodium ions are not discharged.',again:['Potassium bromide solution is electrolysed. Explain why hydrogen, not potassium, forms at the negative electrode.','Hydrogen ions from the water are attracted to the negative electrode and discharged, because potassium is more reactive than hydrogen']},
 {ht:1,q:'At the negative electrode, ions gain electrons. Is this oxidation or reduction?',a:'Reduction',first:'Reduction is gain of electrons.',w:'“Oxidation”.',say:'Oxidation is loss of electrons. Reduction is gain of electrons.',again:['At the positive electrode, ions lose electrons. Is this oxidation or reduction?','Oxidation']},
 {ht:1,q:'Write the half equation for copper ions, Cu²⁺, at the negative electrode.',a:'Cu²⁺ + 2e⁻ → Cu',first:'How many electrons does a 2+ ion need?',w:'e with no minus sign, one electron, or electrons on the right.',say:'A 2+ ion needs two electrons to become an atom. An electron is written e⁻.',again:['Write the half equation for lead ions, Pb²⁺, at the negative electrode.','Pb²⁺ + 2e⁻ → Pb']},
 {ht:1,q:'Write the half equation for chloride ions, Cl⁻, at the positive electrode.',a:'2Cl⁻ → Cl₂ + 2e⁻',first:'Chlorine gas is Cl₂. How many chloride ions make one molecule?',w:'“Cl⁻ → Cl + e⁻”: chlorine not written as Cl₂.',say:'Halogens are molecules of two atoms, so two chloride ions are needed.',again:['Write the half equation for bromide ions, Br⁻, at the positive electrode.','2Br⁻ → Br₂ + 2e⁻']}
]);
addSteps('fs-calc','Starting a calculation: equation, numbers, units',[
 {q:'A block has a mass of 20 g and a volume of 10 cm³. Which number is the mass?',a:'20 g',first:'Mass is measured in grams or kilograms.',w:'“10”: a number picked without reading its unit.',say:'The unit tells you what each number is.',again:['A liquid has a volume of 50 cm³ and a mass of 40 g. Which number is the volume?','50 cm³']},
 {q:'A question gives a mass and a volume and asks for the density. Which equation do you need: density = mass ÷ volume, or speed = distance ÷ time?',a:'Density = mass ÷ volume',first:'Match the words in the question to the words in the equation.',w:'The other equation.',say:'Choose the equation that contains the things you are given and the thing you are asked for.',again:['A question gives a distance and a time and asks for the speed. Which equation do you need?','Speed = distance ÷ time']},
 {q:'Density = mass ÷ volume. Mass = 20 g. Volume = 10 cm³. Write the equation with the numbers in.',a:'Density = 20 ÷ 10',first:'Write the equation. Then swap each word for its number.',w:'“10 ÷ 20”: the numbers in the order they were read.',say:'Put each number where its word is in the equation.',again:['Density = mass ÷ volume. Mass = 60 g. Volume = 20 cm³. Write the equation with the numbers in.','Density = 60 ÷ 20']},
 {q:'Now work it out: 20 ÷ 10.',a:'2',first:'Use your calculator. Type the first number first.',w:'“0.5”.',say:'20 ÷ 10: type the numbers in the order they are written.',again:['Work out 60 ÷ 20.','3']},
 {q:'The mass was in g and the volume was in cm³. What is the unit of the density?',a:'g/cm³',first:'Grams divided by cubic centimetres.',w:'No unit, or “g”.',say:'The unit follows the equation: g ÷ cm³ is written g/cm³.',again:['A mass is in kg and a volume is in m³. What is the unit of the density?','kg/m³']},
 {q:'A full calculation has three lines. What are they?',a:'The equation; the numbers put in; the answer with its unit',first:'Line 1 is the equation.',w:'Only the answer.',say:'Equation, numbers, answer with unit. The first two lines can earn marks even if the answer is wrong.',again:['Your final answer is wrong. Which line can still earn a mark?','The equation with the numbers put in']},
 {q:'Speed = distance ÷ time. A car travels 100 m in 20 s. Write all three lines.',a:'Speed = distance ÷ time; speed = 100 ÷ 20; speed = 5 m/s',first:'Line 1: copy the equation.',w:'“5” alone, or 5 with no unit.',say:'Equation, numbers, answer with unit.',again:['Speed = distance ÷ time. A runner travels 240 m in 60 s. Write all three lines.','Speed = distance ÷ time; speed = 240 ÷ 60; speed = 4 m/s']},
 {q:'Weight = mass × gravitational field strength. Mass = 3 kg. Gravitational field strength = 9.8 N/kg. Write all three lines.',a:'Weight = mass × gravitational field strength; weight = 3 × 9.8; weight = 29.4 N',first:'Look at the sign in the equation.',w:'“3 ÷ 9.8”: dividing from habit.',say:'Use the sign that is in the equation.',again:['Weight = mass × gravitational field strength. Mass = 5 kg. Gravitational field strength = 9.8 N/kg. Write all three lines.','Weight = mass × gravitational field strength; weight = 5 × 9.8; weight = 49 N']},
 {q:'A mass is given as 500 g. The equation needs kg. What do you do first?',a:'Convert: 500 g = 0.5 kg',first:'1000 g = 1 kg.',w:'The 500 is used as it is.',say:'Check the units before you put the numbers in.',again:['A time is given as 2 minutes. The equation needs seconds. What do you do first?','Convert: 2 minutes = 120 s']},
 {q:'Density = mass ÷ volume. Density = 2 g/cm³. Volume = 30 cm³. Put the numbers in. Do not rearrange yet.',a:'2 = mass ÷ 30',first:'Swap each word you know for its number.',w:'“2 ÷ 30”.',say:'Put the numbers in first. Then rearrange the numbers, not the words.',again:['Speed = distance ÷ time. Speed = 4 m/s. Time = 10 s. Put the numbers in. Do not rearrange yet.','4 = distance ÷ 10']},
 {q:'2 = mass ÷ 30. What is the mass?',a:'60 g',first:'The mass is divided by 30. Do the opposite to both sides.',w:'“0.067”, from 2 ÷ 30.',say:'To undo ÷ 30, multiply both sides by 30: mass = 2 × 30.',again:['4 = distance ÷ 10. What is the distance?','40 m']},
 {q:'Efficiency = useful output energy transfer ÷ total input energy transfer. A motor is supplied with 200 J and transfers 50 J usefully. Calculate its efficiency. Write all three lines.',a:'Efficiency = useful output ÷ total input; efficiency = 50 ÷ 200; efficiency = 0.25',first:'Which number is the useful output?',w:'“200 ÷ 50 = 4”.',say:'Efficiency can never be more than 1. The useful output goes first.',again:['A lamp is supplied with 300 J and transfers 60 J usefully. Calculate its efficiency. Write all three lines.','Efficiency = useful output ÷ total input; efficiency = 60 ÷ 300; efficiency = 0.2']}
],{sci:'Physics',unit:'All sciences',years:[9,10,11]});
addSteps('fs-units','Unit conversions',[
 {q:'How many grams are in 1 kilogram?',a:'1000',first:'Kilo means a thousand.',w:'“100”.',say:'Kilo means × 1000: 1 kg = 1000 g.',again:['How many metres are in 1 kilometre?','1000']},
 {q:'Convert 3 kg to g.',a:'3000 g',first:'Each kilogram is 1000 g.',w:'“0.003”.',say:'Going to a smaller unit, the number gets bigger: multiply.',again:['Convert 2.5 kg to g.','2500 g']},
 {q:'Convert 4000 g to kg.',a:'4 kg',first:'How many lots of 1000 g?',w:'“4 000 000”.',say:'Going to a bigger unit, the number gets smaller: divide.',again:['Convert 500 g to kg.','0.5 kg']},
 {q:'What does the prefix milli mean?',a:'One thousandth',first:'A millimetre is one thousandth of a metre.',w:'“One hundredth”, or “a million”.',say:'Milli means ÷ 1000: 1000 mA = 1 A.',again:['What does the prefix kilo mean?','A thousand']},
 {q:'Convert 250 mA to A.',a:'0.25 A',first:'1000 mA = 1 A, so divide by 1000.',w:'“2.5”, from ÷ 100.',say:'Milli always means divide by 1000 to get to the base unit.',again:['Convert 40 mA to A.','0.04 A']},
 {q:'Convert 2 kW to W.',a:'2000 W',first:'1 kW = 1000 W.',w:'“0.002”.',say:'Kilo means × 1000 to get to the base unit.',again:['Convert 1.5 kW to W.','1500 W']},
 {q:'How many cm³ are in 1 dm³?',a:'1000',first:'1 dm³ is the same as 1 litre.',w:'“10” or “100”.',say:'1 dm³ = 1000 cm³.',again:['How many cm³ are in 2 dm³?','2000']},
 {q:'Convert 250 cm³ to dm³.',a:'0.25 dm³',first:'Divide by 1000.',w:'“0.025” or “2.5”: ÷ 10 000 or ÷ 100.',say:'cm³ to dm³: divide by 1000.',again:['Convert 25 cm³ to dm³.','0.025 dm³']},
 {q:'Convert 5 minutes to seconds.',a:'300 s',first:'There are 60 seconds in a minute.',w:'“500”, from × 100.',say:'Minutes to seconds: multiply by 60.',again:['Convert 3 minutes to seconds.','180 s']},
 {q:'Convert 50 cm to m.',a:'0.5 m',first:'100 cm = 1 m.',w:'“0.05” or “5000”.',say:'Centi means one hundredth: divide by 100.',again:['Convert 20 cm to m.','0.2 m']},
 {q:'A solution contains 5 g of solute in 250 cm³ of solution. Calculate its concentration in g/dm³.',a:'250 cm³ = 0.25 dm³; concentration = 5 ÷ 0.25 = 20 g/dm³',first:'Convert the volume to dm³ first.',w:'“0.02”, from 5 ÷ 250, or “1250”, from 5 × 250.',say:'Convert first. Then concentration = mass ÷ volume.',again:['A solution contains 10 g of solute in 500 cm³ of solution. Calculate its concentration in g/dm³.','500 cm³ = 0.5 dm³; concentration = 10 ÷ 0.5 = 20 g/dm³']}
],{sci:'Physics',unit:'All sciences',years:[9,10,11]});

function courseOf(y){return y<=8?'KS3':y<=11?'GCSE':'A-level Biology';}
// The chosen topic first, then the rest of the course in year order.
function sourceOptions(){const rest=LESSONS.filter(l=>courseOf(l.y)===courseOf(S.year)).map((l,i)=>[l,i]).sort((a,b)=>a[0].y-b[0].y||a[1]-b[1]).map(x=>x[0].k);return [...new Set([S.lesson,...rest])].filter(k=>lessonOf(k)&&QS.some(q=>q.l===k&&modeOK(q)));}
function chosenSourceKeys(){const allowed=sourceOptions();const keys=Array.isArray(S.sources)?S.sources.filter(k=>allowed.includes(k)):[];return keys.length?[...new Set(keys)]:[S.lesson];}
function relatedSourceKeys(){
 const chosen=chosenSourceKeys(),available=sourceOptions();
 const mapping={'fq-bond':['c1'],'c2':['c1']};
 return [...new Set(chosen.flatMap(k=>[...(mapping[k]||[]),...(NEEDS[k]||[]).map(x=>x.split(':')[0])]))].filter(k=>available.includes(k)&&!chosen.includes(k));
}
function quizSourceKeys(){return [...chosenSourceKeys(),...(S.related?relatedSourceKeys():[])];}
function sourceBank(key){
 const authored=FQ_SEQUENCES[key];
 const bank=(authored||QS.filter(q=>q.l===key&&modeOK(q))).filter(q=>S.types.includes(q.ty));
 return authored?bank:bank.slice().sort((a,b)=>(a.lv||2)-(b.lv||2)||'RPCA'.indexOf(a.ty)-'RPCA'.indexOf(b.ty));
}
function filterSources(){
 const query=$('#source-search').value.trim().toLowerCase();
 document.querySelectorAll('#source-list label').forEach(label=>{label.hidden=!label.textContent.toLowerCase().includes(query);});
}
function renderSources(){
 const selected=chosenSourceKeys();
 $("#include-related").checked=!!S.related;
 const related=relatedSourceKeys();$("#related-help").textContent=related.length?"From: "+related.map(k=>lessonOf(k).name).join(", ")+".":"";$("#include-related").parentElement.hidden=!related.length&&!S.related;
 $('#source-count').textContent=selected.length>1?'· '+selected.length+' chosen':'';
 const box=$('#source-list');box.replaceChildren();
 for(const key of sourceOptions()){
  const lesson=lessonOf(key), label=document.createElement('label'),input=document.createElement('input');
  input.type='checkbox';input.checked=selected.includes(key);input.value=key;
  const used=sugg.filter(q=>q.l===key).length;
  const text=document.createElement('span');text.textContent=`Year ${lesson.y} · ${lesson.sci} · ${lesson.name}`;
  input.addEventListener('change',()=>{
   const keys=chosenSourceKeys();
   if(!input.checked&&keys.length===1){input.checked=true;toast('Keep at least one question source.');return;}
   S.sources=input.checked?[...keys,key]:keys.filter(k=>k!==key);
   // Keep focus in the source list after rebuilding it.
   regen();[...box.querySelectorAll('input')].find(x=>x.value===key)?.focus();
  });
  label.append(input,text);box.append(label);
 }
 filterSources();
}
// Prioritise endpoints, then split the widest remaining gap. A longer selection
// retains earlier questions; each source gets a turn before another is repeated.
function sourcePriority(bank){
 const indices=bank.length?[0]:[];
 if(bank.length>1)indices.push(bank.length-1);
 while(indices.length<bank.length){
  const sorted=indices.slice().sort((a,b)=>a-b);let left=0,gap=0;
  for(let i=1;i<sorted.length;i++)if(sorted[i]-sorted[i-1]>gap){left=sorted[i-1];gap=sorted[i]-left;}
  indices.push(left+Math.floor(gap/2));
 }
 return indices;
}
function generateQuiz(){
 const keys=quizSourceKeys(),banks=keys.map(sourceBank),priorities=banks.map(sourcePriority);
 const selected=[];const seen=new Set();
 for(let round=0;selected.length<S.count&&priorities.some(p=>p.length>round);round++){
  for(let source=0;source<keys.length&&selected.length<S.count;source++){
   const index=priorities[source][round];if(index===undefined)continue;
   const q=banks[source][index],text=q.q.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
   if(seen.has(text))continue;seen.add(text);selected.push({q,index,source});
  }
 }
 selected.sort((a,b)=>keys.length===1?a.index-b.index:(a.q.lv||2)-(b.q.lv||2)||a.source-b.source||a.index-b.index);
 return selected.map(({q})=>({...q,on:true,slot:'recent',reason:keys.length===1?'':(S.related&&relatedSourceKeys().includes(q.l)?'Prerequisite · ':'')+lessonOf(q.l).name}));
}
