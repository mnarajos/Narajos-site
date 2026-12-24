// Learn text for unfinished GCSE Chemistry lessons, C3 Quantitative chemistry and C4 Chemical changes. Text only: diagrams and questions are added later.
export const gcseLearnTextC3 = {
 "c3-measure": {
  idea: "Every measurement has an uncertainty, and repeating a measurement shows you how precise the results are.",
  parts: [
   ["Repeat and take a mean", "Repeat a measurement and work out the mean. The mean is the total of the readings divided by the number of readings. Look for any anomalous result, which is a result that does not fit the pattern. Check it, and repeat it if you can. If you cannot find a reason to keep it, leave it out of the mean and say why. The photo below shows how to take one reading."],
   ["Range and uncertainty", "The range is the largest value minus the smallest value. On this course, the uncertainty in the mean is taken as half the range. You write it as mean ± uncertainty. For example, readings of 24.0, 24.4 and 24.2 cm³ have a range of 0.4 cm³, a mean of 24.2 cm³, and an uncertainty of ± 0.2 cm³."],
   ["Accuracy and precision", "A result is accurate if it is close to the true value. Results are precise if they are close to each other. A small range shows that the repeat results are precise. Results can be precise but still not accurate."],
   ["Using the uncertainty", "The uncertainty shows how far the readings spread either side of the mean. A smaller uncertainty means the results are more precise. For example, 18.4 ± 0.1 cm³ is more precise than 18.4 ± 0.3 cm³. It does not show that either mean is accurate."]
  ],
  watch: "Do not average an anomalous result without checking it. Repeat it if you can, and say why you left it out.",
  take: [
   "Mean = ⟦total of readings|number of readings⟧, and range = largest − smallest.",
   "On this course, the uncertainty in a mean is taken as half the range, and you write it as mean ± uncertainty.",
   "Accurate means close to the true value. Precise means that repeat results are close to each other."
  ]
 },
 "c3-moles": {
  idea: "A mole is a fixed number of particles, and you can convert between mass and moles using the relative formula mass. This is Higher tier content.",
  parts: [
   ["What a mole is", "Particles are far too small to count one by one, so chemists count them in moles. A dozen always means 12. In the same way, one mole always means 6.02 × 10²³ particles. This number is the Avogadro constant. The particles may be atoms, molecules, ions or electrons. The symbol for the unit is mol."],
   ["Link to mass", "The mass of one mole, in grams, is the same number as the relative atomic mass (Aᵣ) or the relative formula mass (Mᵣ). The Aᵣ of carbon is 12, so one mole of carbon atoms has a mass of 12 g. Two moles have a mass of 24 g. The Mᵣ of carbon dioxide is 12 + 16 + 16 = 44, so one mole of CO₂ has a mass of 44 g. The photo below shows one mole of four different substances."],
   ["The equation", "number of moles = ⟦mass (g)|relative formula mass (Mᵣ)⟧\nRearranged: mass = number of moles × Mᵣ."],
   ["Worked example", "How many moles are there in 4.4 g of carbon dioxide?\nMoles = ⟦mass|Mᵣ⟧\nMᵣ of CO₂ = 12 + 16 + 16 = 44\nMoles = ⟦4.4|44⟧\nMoles = 0.1 mol\nTo find the number of molecules, multiply by the Avogadro constant: 0.1 × 6.02 × 10²³ = 6.02 × 10²² molecules."]
  ],
  watch: "Work out the relative formula mass of the whole formula first. Add up the relative atomic masses of every atom in it.",
  take: [
   "One mole contains 6.02 × 10²³ particles, which is the Avogadro constant.",
   "number of moles = ⟦mass in g|Mᵣ⟧.",
   "The relative formula mass in grams is the mass of one mole."
  ]
 },
 "c3-eqmoles": {
  idea: "The numbers in a balanced equation show the ratio of moles of each substance, so you can use them to work out masses. This is Higher tier content.",
  parts: [
   ["Reading the equation", "In a balanced equation, the big numbers in front of the formulae show the ratio of moles. In 2Mg + O₂ → 2MgO, 2 moles of magnesium react with 1 mole of oxygen to make 2 moles of magnesium oxide. The photo below shows this reaction."],
   ["Method", "Step 1: work out the moles of the substance you know, using moles = ⟦mass|Mᵣ⟧. Step 2: use the ratio in the equation to find the moles of the substance you want. Step 3: convert those moles to a mass, using mass = moles × Mᵣ."],
   ["Worked example", "What mass of magnesium oxide forms from 12 g of magnesium?\nMoles = ⟦mass|Mᵣ⟧\nMoles of Mg = ⟦12|24⟧ = 0.5 mol\nThe ratio of Mg to MgO is 2 : 2, so 0.5 mol of MgO forms.\nMr of MgO = 24 + 16 = 40\nRearrange: mass = moles × Mᵣ\nMass of MgO = 0.5 × 40 = 20 g."],
   ["Balancing from masses", "If you know the masses of the reactants and products, work out the moles of each. Divide all the numbers by the smallest number to get the simplest ratio. The ratio gives the numbers to use in the balanced equation."]
  ],
  watch: "Use the ratio from the balanced equation. Do not assume that the ratio is 1 : 1.",
  take: [
   "The numbers in a balanced equation show the ratio of moles of reactants and products.",
   "Method: moles of the known substance, then the ratio from the equation, then mass of the wanted substance.",
   "mass = moles × Mᵣ, and moles = ⟦mass|Mᵣ⟧."
  ]
 },
 "c3-limiting": {
  idea: "The limiting reactant is the reactant that is used up first, so it decides how much product forms. This is Higher tier content.",
  parts: [
   ["Excess and limiting", "In many reactions, one reactant is used in excess so that all of the other reactant is used up. The reactant that is completely used up is the limiting reactant. It limits the amount of product that can form."],
   ["Finding the limiting reactant", "Work out the moles of each reactant. Compare them with the ratio in the balanced equation. The reactant that runs out first, relative to the ratio, is the limiting reactant."],
   ["Worked example", "12 g of magnesium (0.5 mol) reacts with 0.5 mol of oxygen molecules, O₂. The equation is 2Mg + O₂ → 2MgO. 0.5 mol of Mg needs 0.25 mol of O₂. There is 0.5 mol of O₂, so the oxygen is in excess and magnesium is the limiting reactant. The amount of MgO formed depends on the magnesium."],
   ["Why it matters", "The amount of product depends on the limiting reactant, so if you use more of the limiting reactant, you get more product. Using an excess of a cheap reactant makes sure that all of an expensive reactant is used."]
  ],
  watch: "The limiting reactant is not the one with the smaller mass. You have to compare moles with the ratio in the equation.",
  take: [
   "The limiting reactant is the reactant that is completely used up, and it limits the amount of product.",
   "To find it, calculate the moles of each reactant and compare them with the ratio in the equation.",
   "The reactant that is not used up is in excess."
  ]
 },
 "c3-conc": {
  idea: "Concentration tells you how much solute is dissolved in a given volume of solution.",
  parts: [
   ["Meaning", "In a more concentrated solution, there is more solute in the same volume. The solute is the substance that dissolves, and the solvent is the liquid that it dissolves in. The photo below shows one solute at different concentrations."],
   ["The equation", "concentration (g/dm³) = ⟦mass of solute (g)|volume of solution (dm³)⟧\nThe volume in a question is often in cm³. Change it to dm³ first. 1 dm³ = 1000 cm³, so divide by 1000."],
   ["Worked example", "25 g of sugar is dissolved to make 500 cm³ of solution. What is the concentration?\nconcentration = ⟦mass|volume⟧\nVolume = ⟦500|1000⟧ = 0.5 dm³\nConcentration = ⟦25|0.5⟧\nConcentration = 50 g/dm³"],
   ["Rearranging", "mass = concentration × volume, and volume = ⟦mass|concentration⟧. A solution with a concentration of 50 g/dm³ has 50 g of solute in each dm³."]
  ],
  watch: "A volume in cm³ has to be changed to dm³ before you use the equation.",
  take: [
   "concentration (g/dm³) = ⟦mass of solute (g)|volume (dm³)⟧",
   "1 dm³ = 1000 cm³, so divide a volume in cm³ by 1000 to get dm³.",
   "A more concentrated solution has more solute in the same volume."
  ]
 },
 "c4-series": {
  idea: "The reactivity series puts metals in order, from the most reactive to the least reactive. The order comes from the way that the metals react.",
  parts: [
   ["The order", "The diagram below shows the reactivity series. Potassium is the most reactive metal in it, and copper is the least reactive. Carbon and hydrogen are not metals. They are included so that you can compare them with the metals."],
   ["Why some metals are more reactive", "When a metal reacts, its atoms lose electrons and form positive ions. Some metals do this more easily than others. The greater the tendency of a metal to form positive ions, the more reactive it is."],
   ["Reactions with water and acid", "Potassium, sodium, lithium and calcium react with cold water. They make a metal hydroxide and hydrogen. The photo below shows potassium. Magnesium, zinc and iron react very slowly with cold water, but they react with dilute acids. Copper does not react with water or with dilute acids."],
   ["Displacement", "A more reactive metal can displace a less reactive metal from its compound. For example, iron is more reactive than copper. If you put iron into copper sulfate solution, a brown solid forms on the iron. The word equation is: iron + copper sulfate → iron sulfate + copper. If you put copper into iron sulfate solution, there is no reaction."],
   ["Comparing metals in an experiment", "Add each metal to dilute hydrochloric acid and measure the highest temperature. Use the same volume of acid and the same mass of metal each time. The most reactive metal gives the largest rise in temperature."]
  ],
  watch: "Compare the two metals. A metal displaces another metal only if it is more reactive. If a question asks for an observation, write what you can see, such as a brown solid on the iron.",
  take: [
   "Most to least reactive: potassium, sodium, lithium, calcium, magnesium, (carbon), zinc, iron, (hydrogen), copper.",
   "The greater the tendency of a metal to form positive ions, the more reactive it is.",
   "A more reactive metal displaces a less reactive metal from its compound."
  ]
 },
 "c4-oxides": {
  idea: "Oxidation is the gain of oxygen and reduction is the loss of oxygen.",
  parts: [
   ["Oxidation", "Metals react with oxygen to form metal oxides. The metal is oxidised, because it gains oxygen. Magnesium + oxygen → magnesium oxide, or 2Mg + O₂ → 2MgO."],
   ["Reduction", "A metal oxide is reduced when it loses oxygen. Iron oxide + carbon → iron + carbon dioxide. The iron oxide is reduced, because it loses oxygen. The carbon is oxidised, because it gains oxygen. The diagram below shows the same type of change with copper oxide."],
   ["Two changes together", "Oxidation and reduction happen at the same time in a reaction. When one substance gains oxygen, another substance loses it. The photo below shows a reaction where both happen."]
  ],
  watch: "In a reaction, say which substance is oxidised and which is reduced. Give the evidence: gain or loss of oxygen.",
  take: [
   "Oxidation is the gain of oxygen. Reduction is the loss of oxygen.",
   "When a metal reacts with oxygen, it is oxidised and forms a metal oxide.",
   "Oxidation and reduction happen together in the same reaction."
  ]
 },
 "c4-extraction": {
  idea: "How a metal is extracted from its ore depends on its position in the reactivity series.",
  parts: [
   ["Ores", "A few unreactive metals, such as gold, are found as the metal itself. Most metals are found as compounds in ores. An ore is a rock that contains enough metal to make it worth extracting. The photo below shows an ore of iron."],
   ["The reactivity series", "The reactivity series lists metals in order of their reactivity: potassium, sodium, calcium, magnesium, aluminium, then carbon, zinc, iron, hydrogen, copper, silver and gold. A more reactive metal can displace a less reactive metal from its compound."],
   ["Using carbon", "Metals that are less reactive than carbon can be extracted by reduction with carbon. The carbon takes the oxygen from the metal oxide. For example, iron oxide + carbon → iron + carbon dioxide."],
   ["More reactive than carbon", "Metals that are more reactive than carbon, such as aluminium, cannot be extracted with carbon. They are extracted by electrolysis, which needs a lot of energy and is expensive. The diagram below shows how the metals are sorted."]
  ],
  watch: "Carbon can only remove oxygen from metals that are below it in the reactivity series.",
  take: [
   "An ore is a rock that contains enough metal to make it worth extracting.",
   "Metals that are less reactive than carbon are extracted by reduction with carbon.",
   "Metals that are more reactive than carbon are extracted by electrolysis."
  ]
 },
 "c4-redoxe": {
  idea: "Oxidation is the loss of electrons and reduction is the gain of electrons. This is Higher tier content.",
  parts: [
   ["OIL RIG", "Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain of electrons. When a metal atom forms a positive ion, it loses electrons, so it is oxidised."],
   ["Displacement", "In a displacement reaction, a more reactive metal displaces a less reactive metal from a solution of its compound. Iron + copper sulfate → iron sulfate + copper. The ionic equation is Fe + Cu²⁺ → Fe²⁺ + Cu. The photo below shows iron displacing copper from a different copper compound."],
   ["Reading the ionic equation", "Fe → Fe²⁺: the iron atoms lose two electrons, so iron is oxidised. Cu²⁺ → Cu: the copper ions gain two electrons, so they are reduced. The sulfate ions do not change. They are spectator ions, and they are left out of the ionic equation."],
   ["Reactivity", "A more reactive metal has a greater tendency to form positive ions. This is why it displaces a less reactive metal."]
  ],
  watch: "Oxidation can be loss of electrons or gain of oxygen. Use the definition that fits the equation you are given.",
  take: [
   "Oxidation is loss of electrons. Reduction is gain of electrons.",
   "In Fe + Cu²⁺ → Fe²⁺ + Cu, iron is oxidised and copper ions are reduced.",
   "Spectator ions do not change, so they are left out of an ionic equation."
  ]
 },
 "c4-acidmetal": {
  idea: "Acids react with metals to make a salt and hydrogen.",
  parts: [
   ["The reaction", "metal + acid → salt + hydrogen. For example, magnesium + sulfuric acid → magnesium sulfate + hydrogen. The reaction happens with metals that are more reactive than hydrogen. Copper does not react. The photo below shows magnesium reacting with a different acid."],
   ["Naming the salt", "The salt takes its name from the metal and the acid. Hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates."],
   ["Test for hydrogen", "Hold a lit splint at the mouth of the test tube. Hydrogen burns with a squeaky pop."],
   ["Reactivity", "The more reactive the metal, the faster the bubbles of hydrogen form. This can be used to put metals in order of reactivity. The ionic equation is metal + hydrogen ions → metal ions + hydrogen, so the metal atoms lose electrons, and they are oxidised. The photo below compares two metals."]
  ],
  watch: "Sulfuric acid makes sulfates. A common mistake is to write sulfides or sulfites.",
  take: [
   "metal + acid → salt + hydrogen.",
   "Hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates.",
   "Hydrogen is tested with a lit splint, which gives a squeaky pop."
  ]
 },
 "c4-ph": {
  idea: "The pH scale measures how acidic or alkaline a solution is, and neutralisation happens when acid and alkali react to make a salt and water.",
  parts: [
   ["Acids and alkalis", "Acids produce hydrogen ions, H⁺, when they dissolve in water. Alkalis produce hydroxide ions, OH⁻. The pH scale runs from 0 to 14. A solution with a pH below 7 is acidic, 7 is neutral, and above 7 is alkaline."],
   ["Measuring pH", "Universal indicator changes colour with pH, and it gives a rough value. A pH probe gives a more precise reading. In the photograph, three tubes labelled pH 2, pH 7 and pH 10 hold solutions of different colours, with a printed colour chart below them."],
   ["Neutralisation", "In neutralisation, an acid reacts with an alkali or base to make a salt and water. The hydrogen ions and hydroxide ions combine to form water: H⁺ + OH⁻ → H₂O. An acid also reacts with a metal carbonate to make a salt, water and carbon dioxide."],
   ["Result", "When the right amounts are mixed, the pH of the solution becomes 7."]
  ],
  watch: "Hydrogen ions make a solution acidic. Hydroxide ions make it alkaline.",
  take: [
   "Acids form H⁺ ions in water. Alkalis form OH⁻ ions.",
   "pH below 7 is acidic, pH 7 is neutral and pH above 7 is alkaline.",
   "Neutralisation: acid + alkali → salt + water, and H⁺ + OH⁻ → H₂O."
  ]
 },
 "c4-strong": {
  idea: "Strong acids ionise completely in water. Weak acids ionise only partly.",
  parts: [
   ["Strong acids", "Hydrochloric, nitric and sulfuric acids are strong acids. They ionise completely in water, so every molecule releases its hydrogen ion. The photo below shows a bottle of hydrochloric acid."],
   ["Weak acids", "Ethanoic, citric and carbonic acids are weak acids. They only partly ionise in solution, so most of the molecules stay as molecules. The reaction is reversible, which is shown by the equilibrium arrow ⇌."],
   ["Strength and concentration", "Strength is about the amount of ionisation. Concentration is the amount of acid in a given volume. You can have a dilute solution of a strong acid or a concentrated solution of a weak acid."],
   ["Higher tier: pH and hydrogen ions", "The lower the pH, the higher the concentration of hydrogen ions. When the pH of a solution decreases by one unit, the hydrogen ion concentration increases by a factor of 10."]
  ],
  watch: "Strong does not mean concentrated, and weak does not mean dilute.",
  take: [
   "A strong acid ionises completely in water. A weak acid ionises only partly, in a reversible reaction.",
   "Strength is the degree of ionisation. Concentration is the amount of acid in a given volume.",
   "Higher tier: one pH unit lower means ten times the hydrogen ion concentration."
  ]
 },
 "c4-alu": {
  idea: "Aluminium is extracted from aluminium oxide by electrolysis, because aluminium is more reactive than carbon.",
  parts: [
   ["The process", "Aluminium oxide is ionic, and it has a very high melting point. It is dissolved in molten cryolite, which lowers the temperature that is needed and saves energy. The mixture is melted so that the ions can move, and an electric current is passed through it."],
   ["At the electrodes", "Positive aluminium ions move to the negative electrode, where aluminium forms. Negative oxide ions move to the positive electrode, where oxygen forms. The photo below was taken at a factory that produces aluminium."],
   ["Carbon electrodes", "The electrodes are made of carbon. The oxygen reacts with the carbon of the positive electrodes to form carbon dioxide. So the positive electrodes wear away, and they have to be replaced regularly."]
  ],
  watch: "The role of cryolite is to lower the melting temperature, not to take part in the products.",
  take: [
   "Aluminium oxide is dissolved in molten cryolite to lower the temperature that is needed.",
   "Aluminium forms at the negative electrode and oxygen forms at the positive electrode.",
   "The carbon positive electrodes react with oxygen to form carbon dioxide, so they are replaced regularly."
  ]
 },
 "c4-halfeq": {
  idea: "A half equation shows what happens at one electrode, with electrons included. This is Higher tier content.",
  parts: [
   ["At the negative electrode", "Positive ions are attracted to the negative electrode. They gain electrons, so they are reduced. For example, Al³⁺ + 3e⁻ → Al, and 2H⁺ + 2e⁻ → H₂. In the photograph, leads join a power supply to two electrodes that dip into a blue solution."],
   ["At the positive electrode", "Negative ions are attracted to the positive electrode. They lose electrons, so they are oxidised. For example, 2Cl⁻ → Cl₂ + 2e⁻, and 2O²⁻ → O₂ + 4e⁻."],
   ["Balancing", "A half equation must balance in atoms and in charge. Write the electrons on the side where they are needed to balance the charge. The total charge on the left must equal the total charge on the right."],
   ["Remember", "Reduction happens at the negative electrode, and oxidation happens at the positive electrode. OIL RIG: Oxidation Is Loss, Reduction Is Gain."]
  ],
  watch: "Electrons appear on the left for the negative electrode and on the right for the positive electrode.",
  take: [
   "At the negative electrode, positive ions gain electrons (reduction), for example Al³⁺ + 3e⁻ → Al.",
   "At the positive electrode, negative ions lose electrons (oxidation), for example 2Cl⁻ → Cl₂ + 2e⁻.",
   "A half equation must balance in atoms and in charge."
  ]
 },
 "c4-aqueous": {
  idea: "In a solution, the water also supplies ions. So the products of electrolysis may not be the two elements in the compound.",
  parts: [
   ["Four types of ion", "An aqueous solution is a solution in water. Some water molecules break down to make hydrogen ions (H⁺) and hydroxide ions (OH⁻). So sodium chloride solution contains four types of ion: Na⁺, Cl⁻, H⁺ and OH⁻."],
   ["At the cathode", "The cathode is the negative electrode, so it attracts positive ions. If the metal is more reactive than hydrogen, hydrogen is produced. If the metal is less reactive than hydrogen, the metal is produced. For example, sodium chloride solution makes hydrogen, but copper sulfate solution makes copper. Here is a full answer for calcium chloride solution: ‘Water breaks down to make hydrogen ions. Calcium is more reactive than hydrogen, so hydrogen is produced at the cathode.’"],
   ["At the anode", "The anode is the positive electrode, so it attracts negative ions. If the solution contains halide ions, the halogen is produced. Halide ions are chloride, bromide and iodide. If there are no halide ions, oxygen is produced from the hydroxide ions. The diagram below shows both rules."],
   ["Using the rules", "Example: copper chloride solution. At the cathode, copper is less reactive than hydrogen, so copper is produced. At the anode, chloride is a halide ion, so chlorine is produced. The photos below show the electrolysis of two solutions."],
   ["The practical", "Use inert electrodes, such as graphite. Inert means that they do not react. Test the gases. Hydrogen burns with a squeaky pop when you use a burning splint. Oxygen relights a glowing splint. Chlorine bleaches damp litmus paper. Copper is a brown solid that forms on the cathode."]
  ],
  watch: "Hydrogen comes from the water, not from the salt. It is produced because the metal is more reactive than hydrogen. Read the question to see if the compound is molten or in solution. Molten sodium chloride makes sodium, but sodium chloride solution makes hydrogen.",
  take: [
   "A solution also contains hydrogen ions and hydroxide ions from the water.",
   "Cathode: hydrogen is produced if the metal is more reactive than hydrogen. If it is not, the metal is produced.",
   "Anode: a halogen is produced if there are halide ions. If there are none, oxygen is produced."
  ]
 },
 "c4-neutral": {
  idea: "An acid reacts with an alkali, a base or a metal carbonate to make a salt and water.",
  parts: [
   ["Bases and alkalis", "A base is a substance that neutralises an acid. Metal oxides and metal hydroxides are bases. An alkali is a base that dissolves in water. For example, copper oxide is a base, but it does not dissolve. Sodium hydroxide does dissolve, so it is an alkali."],
   ["Acids with bases and alkalis", "The general equation is: acid + base → salt + water. An alkali reacts in the same way. This type of reaction is called neutralisation. For example: hydrochloric acid + sodium hydroxide → sodium chloride + water. The salt is sodium chloride, which is the salt that people put on food. There are many other salts. The photos below show how one of them, copper sulfate, is made from an acid and a base."],
   ["Acids with metal carbonates", "The general equation is: acid + metal carbonate → salt + water + carbon dioxide. For example: sulfuric acid + copper carbonate → copper sulfate + water + carbon dioxide. You can see bubbles, because carbon dioxide is a gas."],
   ["Naming the salt", "A salt has two parts to its name. The first part is the metal from the base, alkali or carbonate. The second part comes from the acid. The diagram below shows the three acids that you need to know."],
   ["The formula of a salt", "The charges in a salt must balance. Sodium ions are Na⁺ and sulfate ions are SO₄²⁻. Two sodium ions balance one sulfate ion, so the formula is Na₂SO₄. Magnesium ions are Mg²⁺ and chloride ions are Cl⁻. Two chloride ions balance one magnesium ion, so the formula is MgCl₂."]
  ],
  watch: "Check what reacts with the acid. A carbonate makes carbon dioxide as well as water. A metal is different: it makes hydrogen, not water.",
  take: [
   "acid + base → salt + water. An alkali is a base that dissolves in water.",
   "acid + metal carbonate → salt + water + carbon dioxide",
   "Hydrochloric acid makes chlorides, nitric acid makes nitrates and sulfuric acid makes sulfates."
  ]
 },
 "c3-conserve": {
  idea: "In a chemical reaction, no atoms are lost or made. So the total mass stays the same.",
  parts: [
   ["The law of conservation of mass", "In a chemical reaction, the atoms are rearranged. No atoms are lost and no atoms are made. So the mass of the products equals the mass of the reactants. This is the law of conservation of mass."],
   ["Using the law", "You can use the law to find a mass that is missing. For example, 12 g of magnesium reacts with 8 g of oxygen. Magnesium oxide is the only product. Its mass must be 12 + 8 = 20 g."],
   ["Subtracting", "Sometimes you need to subtract. 100 g of calcium carbonate breaks down. It makes 56 g of calcium oxide and some carbon dioxide. The mass of carbon dioxide is 100 − 56 = 44 g. The photo below shows where this reaction used to be done."],
   ["Balanced equations", "A balanced symbol equation shows the same number of atoms of each element on both sides. An example is 2Mg + O₂ → 2MgO. There are two magnesium atoms and two oxygen atoms on each side. The diagram below shows this."],
   ["How to balance an equation", "Count the atoms of each element on each side. Then change the large numbers in front of the formulae. Never change the small numbers inside a formula. H₂O is water, but H₂O₂ is a different substance."]
  ],
  watch: "To balance an equation, change only the large numbers in front of the formulae. If you change a small number, you change the substance.",
  take: [
   "No atoms are lost or made in a chemical reaction.",
   "The mass of the products equals the mass of the reactants.",
   "A balanced equation has the same number of atoms of each element on both sides."
  ]
 },
 "c3-mr": {
  idea: "The relative formula mass of a compound is the sum of the relative atomic masses of the atoms in its formula.",
  parts: [
   ["What relative formula mass is", "Each element has a relative atomic mass (Aᵣ). You can find it in the periodic table. The relative formula mass (Mᵣ) of a compound is the sum of the relative atomic masses of all the atoms in its formula. It has no unit."],
   ["A simple example", "The formula of water is H₂O. It has two hydrogen atoms and one oxygen atom. The Aᵣ of hydrogen is 1 and the Aᵣ of oxygen is 16. Work out each element, then add.\nHydrogen: 2 × 1 = 2\nOxygen: 1 × 16 = 16\nMᵣ of water = 2 + 16 = 18"],
   ["Small numbers", "A small number in a formula multiplies only the atom just before it. Carbon dioxide is CO₂. It has one carbon atom and two oxygen atoms. Its Mᵣ is 12 + (2 × 16) = 44. The diagram below shows this. The photo shows a cylinder of carbon dioxide."],
   ["Brackets", "A small number after a bracket multiplies everything inside the bracket. Calcium hydroxide is Ca(OH)₂. It has one calcium atom, two oxygen atoms and two hydrogen atoms.\nCalcium: 1 × 40 = 40\nOxygen: 2 × 16 = 32\nHydrogen: 2 × 1 = 2\nMᵣ of Ca(OH)₂ = 40 + 32 + 2 = 74"],
   ["Percentage by mass", "The percentage by mass tells you how much of the mass of a compound comes from one element. What is the percentage by mass of oxygen in calcium carbonate, CaCO₃?\nPercentage by mass = ⟦Aᵣ × number of atoms|Mᵣ of the compound⟧ × 100%\nMᵣ of CaCO₃ = 40 + 12 + (3 × 16) = 100\nPercentage by mass = ⟦16 × 3|100⟧ × 100%\nPercentage by mass = 48%"],
   ["In an equation", "In a balanced equation, the sum of the relative formula masses of the reactants equals the sum of the relative formula masses of the products. Remember to use the large numbers. In 2Mg + O₂ → 2MgO, the reactants are (2 × 24) + 32 = 80. The products are 2 × 40 = 80."]
  ],
  watch: "Use the relative atomic mass, which is the larger number for each element in the periodic table. Do not use the atomic number.",
  take: [
   "Relative formula mass (Mᵣ) is the sum of the relative atomic masses of the atoms in the formula.",
   "A small number multiplies the atom before it. After a bracket, it multiplies everything in the bracket.",
   "In a balanced equation, the total Mᵣ of the reactants equals the total Mᵣ of the products."
  ]
 },
 "c3-gasmass": {
  idea: "The mass in an open container can seem to change during a reaction, because a gas enters or escapes.",
  parts: [
   ["Mass seems to change", "Mass is always conserved in a chemical reaction. But the reading on a balance can change if the container is open. This happens when one of the reactants or one of the products is a gas."],
   ["When a gas is a reactant", "Magnesium is heated in an open crucible. It reacts with oxygen from the air and makes magnesium oxide. The mass of the solid increases, because oxygen atoms have been added to the magnesium. The photo below shows magnesium burning."],
   ["When a gas is a product", "Calcium carbonate reacts with acid in an open flask. One of the products is carbon dioxide, which is a gas. The gas escapes into the air, so the mass in the flask decreases."],
   ["When the reaction ends", "You can plot the mass of the flask against time. At first, the mass decreases quickly. Then it decreases more slowly. When the line becomes flat, the reaction has finished, because no more gas is being made."],
   ["A sealed container", "If the container is sealed, no gas can enter or escape. The reading on the balance stays the same. This shows that mass is conserved. The diagram below compares an open flask with a sealed flask."]
  ],
  watch: "Do not write that mass was lost or made. Say that a gas escaped, or that a gas from the air was added. Name the gas if you can.",
  take: [
   "If a gas is a reactant, the mass of the solid increases. For example, a metal gains oxygen from the air.",
   "If a gas is a product, the mass in an open container decreases as the gas escapes.",
   "In a sealed container, the mass stays the same."
  ]
 },
 "c4-solsalt": {
  idea: "A soluble salt can be made by reacting an acid with an insoluble solid, then filtering and crystallising.",
  parts: [
   ["Choosing the reactants", "A soluble salt is a salt that dissolves in water. You can make one by reacting an acid with a solid that does not dissolve. The solid can be a metal, a metal oxide, a metal hydroxide or a metal carbonate. For example, copper oxide and dilute sulfuric acid make copper sulfate."],
   ["Adding the solid in excess", "Warm the acid gently, so that the reaction is faster. Add the solid a little at a time and stir. Keep adding it until no more reacts. Some solid is then left over, which means that it is in excess. This shows that all of the acid has reacted."],
   ["Filtering", "Filter the mixture. The excess solid stays in the filter paper. The salt solution passes through, and it is collected in an evaporating basin. The solution now contains only the salt and water. The diagram below shows the three stages."],
   ["Crystallising", "Heat the solution gently with a water bath or an electric heater. Stop when crystals start to form at the edge. Then leave the solution to cool. More crystals form as the water slowly evaporates. Do not boil the solution until it is dry. The photos below show the method so far."],
   ["Drying the crystals", "Pour away any solution that is left. Pat the crystals dry between two pieces of filter paper, or leave them in a warm place. You now have a pure, dry sample of the salt."]
  ],
  watch: "The solid is added in excess to make sure that all of the acid reacts. Then you must filter to remove the excess solid. If you miss out the filtering, the salt is not pure.",
  take: [
   "Add the insoluble solid to warm acid until it is in excess, so that all of the acid reacts.",
   "Filter to remove the excess solid.",
   "Heat the solution gently to start crystallisation, leave it to cool, and dry the crystals."
  ]
 },
 "c4-electro": {
  idea: "Electrolysis uses an electric current to break down a molten ionic compound into its elements.",
  parts: [
   ["Electrolytes", "In a solid ionic compound, the ions cannot move. When the compound is melted or dissolved in water, the ions are free to move. The liquid or solution can then conduct electricity. It is called an electrolyte. A full answer about a solid is: ‘The ions are held in fixed positions, so they cannot move and carry the charge.’"],
   ["Electrodes", "Two electrodes are put into the electrolyte and connected to a power supply. The negative electrode is called the cathode. The positive electrode is called the anode."],
   ["Which way the ions move", "Opposite charges attract. Positive ions move to the negative electrode, the cathode. Negative ions move to the positive electrode, the anode. In an answer, give both charges. For example: ‘Zinc ions are positive, so they are attracted to the negative electrode.’ At the electrodes, the ions are discharged, which means that they lose their charge. They become elements. This process is called electrolysis."],
   ["Molten lead bromide", "Molten lead bromide contains lead ions, Pb²⁺, and bromide ions, Br⁻. The lead ions move to the cathode, where lead is produced. The bromide ions move to the anode, where bromine is produced. The diagram below shows this. The photos show the two elements."],
   ["Predicting the products", "For a molten compound of two elements, the metal is produced at the cathode. The non-metal is produced at the anode. For example, molten zinc chloride produces zinc at the cathode and chlorine at the anode."]
  ],
  watch: "Write that the ions move. Do not write that electrons move through the electrolyte. And name the element that is produced: ‘bromine’, not ‘bromide’.",
  take: [
   "An electrolyte is a molten or dissolved ionic compound. Its ions are free to move.",
   "Positive ions move to the cathode (negative). Negative ions move to the anode (positive).",
   "In a molten compound, the metal is produced at the cathode and the non-metal at the anode."
  ]
 },
 "c5-profiles": {
  idea: "A reaction profile shows the energy of the reactants and the products, and the activation energy.",
  parts: [
   ["Activation energy", "Particles can react only when they collide with enough energy. The minimum amount of energy that particles must have to react is called the activation energy. The photo below shows a match as it starts to react."],
   ["What a reaction profile shows", "A reaction profile is a diagram. It shows the energy of the reactants and the energy of the products. A curved line joins them. The curve rises to a peak, and then it falls to the products."],
   ["Exothermic reactions", "In an exothermic reaction, energy is transferred to the surroundings. So the products have less energy than the reactants. On the profile, the products are lower than the reactants. The diagram below shows this."],
   ["Endothermic reactions", "In an endothermic reaction, energy is taken in from the surroundings. So the products have more energy than the reactants. On the profile, the products are higher than the reactants. The diagram below shows this."],
   ["Reading the values", "The activation energy is the difference between the energy of the reactants and the top of the curve. The overall energy change is the difference between the reactants and the products. For example, the reactants are at 50 kJ and the top of the curve is at 120 kJ. The activation energy is 120 − 50 = 70 kJ."]
  ],
  watch: "Measure the activation energy from the reactants up to the top of the curve. Do not measure it from the products, or from zero.",
  take: [
   "Activation energy is the minimum energy that particles need to react.",
   "Exothermic: the products are lower than the reactants. Endothermic: the products are higher.",
   "The activation energy is measured from the reactants to the top of the curve."
  ]
 }
};
