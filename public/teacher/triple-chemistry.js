// Retrieval Questions: Triple-only topics, AQA GCSE Chemistry (8462).
// Shown only when a teacher chooses Triple for Years 9 to 11. Tiers follow the specification: HT = Higher tier only.
// Some wrong answers to watch for draw on AQA's reports on the examination (Papers 1 and 2, June 2023).
"use strict";
{
 const UNITS={
  atomic:{name:"Triple · Atomic structure and the periodic table",y:9,years:[9,10,11],after:["ca9","c1"]},
  bond:{name:"Triple · Bonding and structure",y:10,years:[10,11],after:"c2"},
  quant:{name:"Triple · Quantitative chemistry",y:11,years:[11],after:"c3"},
  change:{name:"Triple · Chemical changes",y:11,years:[11],after:"c4"},
  energy:{name:"Triple · Energy changes",y:11,years:[11],after:"c5"},
  organic:{name:"Triple · Organic chemistry",y:11,years:[11],after:"o3"},
  analysis:{name:"Triple · Chemical analysis",y:11,years:[11],after:"an3"},
  resources:{name:"Triple · Using resources",y:11,years:[11],after:"u3"}
 };
 const add=tripleBank("Chemistry",UNITS), steps=tripleSteps;

 // ---------- Atomic structure and the periodic table ----------
 add("tc-transition","atomic","Transition metals",["ca7","c1"],
  "Today: how transition metals differ from the metals in Group 1.",
  {key:"Transition metals are harder, denser and less reactive than Group 1 metals.",vis:steps("Higher melting points (except mercury)","Higher densities, stronger and harder","Much less reactive with oxygen, water and halogens","Ions with different charges, coloured compounds, catalysts"),say:"Compare iron with sodium for each point.",slip:"Pupils give a property of all metals, such as conducting electricity."},[
  ["R","short",1,"F","Where are the transition metals in the periodic table?","In the middle block, between Group 2 and Group 3"],
  ["R","short",1,"F","Name three transition metals.","Any three: chromium; manganese; iron; cobalt; nickel; copper","Magnesium or aluminium."],
  ["R","short",2,"F","Give three typical properties of transition metals and their compounds that Group 1 does not share.","Ions with different charges; coloured compounds; useful as catalysts","“They conduct electricity” – so does Group 1."],
  ["C","who",2,"F","Who is right? Ama: “Iron is less dense than sodium.” Ben: “Iron is denser than sodium.”","Ben – transition metals have higher densities than Group 1 metals"],
  ["C","error",2,"F","Find the error: “Transition metals react faster with water than Group 1 metals.”","faster → more slowly (or not at all)","","Transition metals are much less reactive than Group 1 metals."],
  ["A","short",3,"F","A metal is hard, melts at 1495 °C and forms pink compounds. Group 1 or transition metal? Give two reasons.","Transition metal; it has a high melting point; its compounds are coloured"],
  ["A","short",3,"F","Iron forms FeCl₂ and FeCl₃. Which property of transition metals does this show?","They form ions with different charges","","The ions are Fe²⁺ and Fe³⁺."]
 ]);

 // ---------- Bonding and structure ----------
 add("tc-nano","bond","Nanoparticles",["c2"],
  "Today: why very small particles behave differently from larger pieces of the same material.",
  {key:"Smaller particles have a larger surface area to volume ratio.",vis:steps("Nanoparticles: 1 to 100 nm across","Cube of side 10: 600 ÷ 1000 = 0.6","Cube of side 1: 6 ÷ 1 = 6","Side 10 times smaller → ratio 10 times bigger"),say:"Say “surface area to volume ratio”, not just “surface area”.",slip:"Pupils say nanoparticles have a larger surface area, with no mention of volume or the same mass."},[
  ["R","short",1,"F","What size are nanoparticles?","1 to 100 nm across"],
  ["R","short",2,"F","Write 1 nm in metres, in standard form.","1 × 10⁻⁹ m","1 × 10⁹ m."],
  ["R","short",2,"F","Give three uses of nanoparticles.","Any three: medicine; electronics; cosmetics; sun creams; deodorants; catalysts"],
  ["A","calc",2,"F","A cube has sides of 10 nm. Calculate its surface area to volume ratio.","0.6 : 1","0.1 : 1 – using one face, not six.","Surface area = 6 × 10 × 10 = 600 nm². Volume = 10 × 10 × 10 = 1000 nm³. 600 ÷ 1000 = 0.6."],
  ["C","short",2,"F","The sides of a cube become 10 times smaller. What happens to its surface area to volume ratio?","It becomes 10 times bigger","10 times smaller."],
  ["C","short",3,"F","Why is a smaller mass of a nanoparticle catalyst needed?","It has a larger surface area to volume ratio; so more particles are at the surface for the same mass","“It is cheaper” – this does not explain why."],
  ["A","short",3,"F","Give one benefit and one risk of nanoparticles in sun cream.","Benefit: better skin coverage; risk: they may enter cells and cause harm","","The long-term effects are not fully known, so more research is needed."]
 ]);

 // ---------- Quantitative chemistry ----------
 add("tc-yield","quant","Percentage yield",["c3"],
  "Today: how to compare the mass you made with the most you could have made.",
  {key:"Percentage yield = mass made ÷ maximum theoretical mass × 100%",vis:steps("Mass made = 8.0 g","Maximum theoretical mass = 10.0 g","8.0 ÷ 10.0 × 100% = 80%"),say:"Ask first: which number is the most we could make? That goes on the bottom.",slip:"Pupils divide the wrong way round and get more than 100%."},[
  ["R","short",1,"F","What is the yield of a reaction?","The amount of product obtained"],
  ["R","short",2,"F","Give three reasons why the yield may be less than expected.","The reaction is reversible; some product is lost when it is separated; side reactions happen","“Atoms are destroyed.”"],
  ["C","calc",2,"F","A reaction makes 8.0 g of product. The maximum theoretical mass is 10.0 g. Calculate the percentage yield.","80%","125% – dividing the wrong way round.","8.0 ÷ 10.0 × 100% = 80%."],
  ["C","who",2,"F","Who is right? Cy: “A pure, dry product can have a yield of 110%.” Di: “It cannot be more than 100%.”","Di – mass is conserved, so you cannot make more than the maximum"],
  ["A","calc",3,"F","The maximum theoretical mass is 25 g. The percentage yield is 60%. Calculate the mass made.","15 g","41.7 g – dividing by 0.60 instead of multiplying.","25 × 60 ÷ 100 = 15 g."],
  ["A","short",3,"F","A student filters a solid and scrapes it off the paper. Why is the yield below 100%?","Some solid stays on the paper or in the beaker"],
  ["A","calc",3,"HT","CaCO₃ → CaO + CO₂. Calculate the maximum mass of CaO from 50 g of CaCO₃. (Mr: CaCO₃ = 100, CaO = 56)","28 g","50 g – forgetting the mass of carbon dioxide.","50 ÷ 100 = 0.50 mol. The ratio is 1 : 1. 0.50 × 56 = 28 g."]
 ]);
 add("tc-atomec","quant","Atom economy",["c3","tc-yield"],
  "Today: how much of the starting materials ends up in the product we want.",
  {key:"Atom economy = Mr of desired product ÷ total Mr of all reactants × 100%",vis:steps("CaCO₃ → CaO + CO₂","Desired product: CaO, Mr = 56","Total of reactants: Mr = 100","56 ÷ 100 × 100% = 56%"),say:"Yield asks how much we got. Atom economy asks how much could ever be useful.",slip:"Pupils mix up atom economy and percentage yield, or forget the balancing numbers."},[
  ["R","short",1,"F","What does atom economy measure?","The amount of starting materials that end up as useful products","The mass of product made – that is yield."],
  ["C","short",2,"F","Why is a high atom economy important?","It is more sustainable: fewer raw materials are used; it costs less: there is less waste"],
  ["C","calc",2,"F","CaCO₃ → CaO + CO₂. Calculate the atom economy for making CaO. (Mr: CaCO₃ = 100, CaO = 56)","56%","127% – dividing CaO by CO₂.","56 ÷ 100 × 100% = 56%."],
  ["C","short",2,"F","C₂H₄ + H₂O → C₂H₅OH. What is the atom economy for ethanol? Give a reason.","100%; ethanol is the only product"],
  ["A","calc",3,"F","Fe₂O₃ + 3CO → 2Fe + 3CO₂. Calculate the atom economy for making iron. (Mr: Fe₂O₃ = 160, CO = 28; Ar: Fe = 56)","45.9%","29.8% – leaving out the balancing numbers.","2 × 56 = 112. 160 + (3 × 28) = 244. 112 ÷ 244 × 100% = 45.9%."],
  ["C","tf",2,"F","True or false: selling a by-product can make a process less wasteful. Correct it if false.","True – the by-product becomes a useful product"],
  ["A","short",3,"HT","Two routes make the same product. Besides atom economy, what should a company compare?","Any three: yield; rate; equilibrium position; usefulness of by-products"]
 ]);
 add("tc-molar","quant","Concentration in mol/dm³",["c3"],
  "Today: how to work out concentration from moles and volume.",
  {key:"Concentration (mol/dm³) = moles ÷ volume (dm³)",vis:steps("Volume: 250 cm³ ÷ 1000 = 0.250 dm³","Moles = 0.50","0.50 ÷ 0.250 = 2.0 mol/dm³"),say:"Change cm³ to dm³ before anything else.",slip:"Pupils forget to change cm³ to dm³."},[
  ["R","short",1,"HT","Give the equation for concentration in mol/dm³.","Concentration = moles ÷ volume in dm³"],
  ["R","short",1,"HT","How do you change cm³ to dm³?","Divide by 1000","Multiply by 1000."],
  ["C","calc",2,"HT","0.50 mol of solute is dissolved in 250 cm³ of solution. Calculate the concentration in mol/dm³.","2.0 mol/dm³","0.002 – not changing cm³ to dm³.","250 ÷ 1000 = 0.250 dm³. 0.50 ÷ 0.250 = 2.0 mol/dm³."],
  ["C","calc",2,"HT","How many moles are in 200 cm³ of a 0.10 mol/dm³ solution?","0.020 mol","20 mol – not changing cm³ to dm³.","200 ÷ 1000 = 0.200 dm³. 0.10 × 0.200 = 0.020 mol."],
  ["C","short",2,"HT","Water is added to a solution. What happens to the moles of solute, and to the concentration?","The moles stay the same; the concentration decreases"],
  ["A","calc",3,"HT","Calculate the mass of NaOH (Mr = 40) in 100 cm³ of a 0.50 mol/dm³ solution.","2.0 g","2000 g – not changing cm³ to dm³.","Moles = 0.50 × 0.100 = 0.050 mol. Mass = 0.050 × 40 = 2.0 g."],
  ["A","calc",3,"HT","A solution of HCl (Mr = 36.5) has a concentration of 7.3 g/dm³. What is this in mol/dm³?","0.20 mol/dm³","266 – multiplying by Mr.","7.3 ÷ 36.5 = 0.20 mol/dm³."]
 ]);
 add("tc-gasvol","quant","Volumes of gases",["c3","tc-molar"],
  "Today: why one mole of any gas takes up the same space.",
  {key:"At room temperature and pressure, 1 mol of any gas takes up 24 dm³.",vis:steps("Volume = moles × 24","4.4 g of CO₂: 4.4 ÷ 44 = 0.10 mol","0.10 × 24 = 2.4 dm³"),say:"Mass first to moles, then moles to volume.",slip:"Pupils multiply the mass by 24, or use 24 dm³ for a solution."},[
  ["R","short",1,"HT","What volume does 1 mole of any gas take up at room temperature and pressure?","24 dm³","24 cm³."],
  ["C","who",2,"HT","At the same temperature and pressure, who is right? Eve: “1 mol of CO₂ takes up more space than 1 mol of H₂.” Fin: “They take up the same space.”","Fin – equal moles of gases take up equal volumes","Pupils think heavier molecules take up more space."],
  ["C","calc",2,"HT","Calculate the volume of 0.25 mol of oxygen at room temperature and pressure.","6.0 dm³","96 – dividing by 0.25.","0.25 × 24 = 6.0 dm³."],
  ["C","calc",2,"HT","How many moles are in 12 dm³ of nitrogen at room temperature and pressure?","0.50 mol","288 – multiplying by 24.","12 ÷ 24 = 0.50 mol."],
  ["A","calc",3,"HT","Calculate the volume of 4.4 g of CO₂ (Mr = 44) at room temperature and pressure.","2.4 dm³","105.6 – multiplying the mass by 24.","4.4 ÷ 44 = 0.10 mol. 0.10 × 24 = 2.4 dm³."],
  ["A","calc",3,"HT","N₂ + 3H₂ → 2NH₃. What volume of hydrogen reacts with 20 cm³ of nitrogen? (same temperature and pressure)","60 cm³","20 cm³ – ignoring the balancing numbers.","The ratio is 1 : 3. 20 × 3 = 60 cm³."],
  ["C","error",2,"HT","Find the error: “1 mole of liquid water takes up 24 dm³ at room temperature.”","24 dm³ is only for gases – water is a liquid"]
 ]);

 // ---------- Chemical changes ----------
 add("tc-titr","change","Titrations",["c4"],
  "Today: how to find the exact volume of acid that neutralises an alkali.",
  {key:"A titration finds the exact volumes of acid and alkali that react.",vis:steps("Pipette: 25.0 cm³ of alkali into a conical flask","Add a few drops of indicator; stand on a white tile","Add acid from a burette, swirling","Add drop by drop near the end point","Stop when the colour changes; read the burette","Repeat until results are concordant"),say:"Ask what each piece of apparatus is for: pipette, burette, white tile.",slip:"Pupils reverse the colour change, or write “clear” instead of “colourless”."},[
  ["R","short",1,"F","Which piece of apparatus measures exactly 25.0 cm³ of alkali?","A pipette","A measuring cylinder."],
  ["R","short",1,"F","Which piece of apparatus adds the acid and measures its volume?","A burette","A pipette."],
  ["R","short",2,"F","Name a suitable indicator for a titration. What is its colour change when acid is added to alkali?","Any one: phenolphthalein, pink to colourless; methyl orange, yellow to red, orange or pink; litmus, blue to red","The colours in reverse, “clear” instead of “colourless”, or universal indicator.","Pupils need to recall one indicator, not all three."],
  ["C","short",2,"F","Why is the flask placed on a white tile?","To see the colour change clearly"],
  ["C","short",2,"F","Why is the acid added drop by drop near the end point?","So the exact volume is found; adding too much would go past the end point"],
  ["C","short",2,"F","Why is universal indicator not used in a titration?","It changes colour gradually; there is no single, sharp colour change"],
  ["A","calc",2,"F","Titres: 26.10 (rough), 24.90, 25.00 and 24.95 cm³. Calculate the mean titre.","24.95 cm³","25.24 cm³ – including the rough titre.","(24.90 + 25.00 + 24.95) ÷ 3 = 24.95 cm³."]
 ]);
 add("tc-titrcalc","change","Titration calculations",["tc-titr","c3"],
  "Today: how to use a titre to find an unknown concentration.",
  {key:"Moles of the known solution → ratio → concentration of the unknown.",vis:steps("Known: 0.100 × 0.0250 = 0.00250 mol NaOH","Ratio NaOH : HCl is 1 : 1, so 0.00250 mol HCl","Unknown: 0.00250 ÷ 0.0200 = 0.125 mol/dm³"),say:"Ask: which solution do we know two things about? Start there.",slip:"Pupils forget to change cm³ to dm³, or skip the ratio."},[
  ["R","short",1,"HT","Give the equation for moles from concentration and volume.","Moles = concentration (mol/dm³) × volume (dm³)"],
  ["R","short",2,"HT","Give the three steps of a titration calculation.","1. Moles of the known solution; 2. use the ratio in the equation; 3. concentration of the unknown"],
  ["C","calc",2,"HT","How many moles are in 25.0 cm³ of 0.100 mol/dm³ NaOH?","0.00250 mol","2.5 mol – not changing cm³ to dm³.","25.0 ÷ 1000 = 0.0250 dm³. 0.100 × 0.0250 = 0.00250 mol."],
  ["C","calc",2,"HT","H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. How many moles of H₂SO₄ react with 0.0060 mol of NaOH?","0.0030 mol","0.012 mol – using the ratio the wrong way round.","The ratio is 1 : 2. 0.0060 ÷ 2 = 0.0030 mol."],
  ["A","calc",3,"HT","NaOH + HCl → NaCl + H₂O. 25.0 cm³ of 0.100 mol/dm³ NaOH reacts with 20.0 cm³ of HCl. Calculate the concentration of the HCl.","0.125 mol/dm³","0.080 – multiplying by 20 ÷ 25 instead of 25 ÷ 20.","0.100 × 0.0250 = 0.00250 mol NaOH = 0.00250 mol HCl. 0.00250 ÷ 0.0200 = 0.125 mol/dm³."],
  ["A","calc",3,"HT","A solution of HCl (Mr = 36.5) is 0.200 mol/dm³. What is this in g/dm³?","7.30 g/dm³","0.0055 – dividing by Mr.","0.200 × 36.5 = 7.30 g/dm³."],
  ["C","error",2,"HT","Find the error: “20.0 cm³ = 0.200 dm³.”","0.200 → 0.0200 dm³","","20.0 ÷ 1000 = 0.0200."]
 ]);

 // ---------- Energy changes ----------
 add("tc-cells","energy","Chemical cells and batteries",["c5"],
  "Today: how two metals in a solution can make a voltage.",
  {key:"Two different metals in an electrolyte make a voltage.",vis:steps("Two different metals","Dip both in the same electrolyte","Connect them with a wire and voltmeter","Bigger difference in reactivity → bigger voltage"),say:"Ask what the voltage would be if both metals were copper.",slip:"Pupils say a more reactive metal always gives a bigger voltage. It is the difference that matters."},[
  ["R","short",1,"F","What two things are needed to make a simple cell?","Two different metals; an electrolyte"],
  ["R","short",1,"F","What is a battery?","Two or more cells connected in series","One cell."],
  ["R","short",2,"F","Give two factors that affect the voltage of a cell.","The type of electrodes (metals); the electrolyte"],
  ["C","short",2,"F","Two copper strips are used in a cell. What is the voltage, and why?","0 V; there is no difference in reactivity"],
  ["C","short",2,"F","Why does a non-rechargeable cell stop working?","One of the reactants has been used up","“It runs out of electricity.”"],
  ["C","short",2,"F","How does a rechargeable cell recharge?","An external electrical current is supplied; this reverses the chemical reactions"],
  ["A","short",3,"F","Which pair gives the bigger voltage: magnesium and copper, or iron and copper? Why?","Magnesium and copper; there is a bigger difference in reactivity"]
 ]);
 add("tc-fuel","energy","Fuel cells",["tc-cells","c5"],
  "Today: how hydrogen can power a car without being burned.",
  {key:"In a hydrogen fuel cell, hydrogen is oxidised to water and a voltage is made.",vis:steps("Hydrogen goes in on one side","Oxygen (or air) goes in on the other","Hydrogen is oxidised electrochemically","2H₂ + O₂ → 2H₂O"),say:"Ask what goes in and what comes out. Nothing burns.",slip:"Pupils say the hydrogen burns."},[
  ["R","short",1,"F","What two substances are supplied to a hydrogen fuel cell?","Hydrogen; oxygen (or air)"],
  ["R","short",1,"F","What is the only product of a hydrogen fuel cell?","Water","Carbon dioxide."],
  ["R","short",2,"F","Write the balanced equation for the overall reaction in a hydrogen fuel cell.","2H₂ + O₂ → 2H₂O","H₂ + O₂ → H₂O – not balanced."],
  ["C","tf",2,"F","True or false: hydrogen burns in a fuel cell. Correct it if false.","False – it is oxidised electrochemically, which makes a potential difference","True."],
  ["C","short",2,"F","Give one advantage of a fuel cell over a rechargeable battery.","Any one: it works for as long as fuel is supplied; it does not need to be recharged"],
  ["A","short",3,"F","Give one reason why hydrogen fuel cell cars may still cause carbon dioxide emissions.","Making the hydrogen can use fossil fuels","“Fuel cells give out carbon dioxide.”"],
  ["R","short",3,"HT","Write the half equation at the negative electrode of a hydrogen fuel cell.","H₂ → 2H⁺ + 2e⁻","Electrons on the wrong side.","Hydrogen is oxidised, so it loses electrons."],
  ["R","short",3,"HT","Complete the half equation at the positive electrode: O₂ + 4H⁺ + … → 2H₂O","4e⁻","","The charges must balance: 4+ and 4−."]
 ]);

 // ---------- Organic chemistry ----------
 add("tc-alkenes","organic","Alkenes and their reactions",["o2","o1"],
  "Today: what the C=C bond does when an alkene reacts.",
  {key:"In addition reactions the C=C becomes C–C and atoms add to both carbons.",vis:steps("Ethene + hydrogen → ethane","Ethene + steam → ethanol","Ethene + bromine → dibromoethane","Each time: C=C becomes C–C"),say:"Point to the C=C. That is where everything happens.",slip:"Pupils leave the double bond in the product."},[
  ["R","short",1,"F","Name the first four alkenes.","Ethene; propene; butene; pentene","Methene – an alkene needs at least two carbon atoms."],
  ["R","short",1,"F","What is the general formula for alkenes?","CₙH₂ₙ","CₙH₂ₙ₊₂ – this is alkanes."],
  ["R","short",2,"F","What is the functional group of an alkene?","C=C","The double bond without the carbon atoms."],
  ["C","short",2,"F","Why do alkenes burn in air with a smoky flame?","Combustion is incomplete; so carbon (soot) is made"],
  ["R","short",2,"F","What two conditions are needed for ethene to react with hydrogen, and what is made?","A catalyst and heat; ethane is made","","The catalyst is nickel, at about 150 °C."],
  ["C","short",2,"F","What does ethene react with to make ethanol?","Steam (water), at high temperature with a catalyst"],
  ["C","error",2,"F","Find the error: “Bromine adds to ethene and the product still has a C=C bond.”","C=C → C–C: the double bond becomes a single bond"],
  ["A","short",3,"F","Propene reacts with bromine. Give the molecular formula of the product.","C₃H₆Br₂","C₃H₅Br – swapping an atom instead of adding both."]
 ]);
 add("tc-alcohols","organic","Alcohols",["tc-alkenes","o1"],
  "Today: how alcohols react, and how ethanol is made from sugar.",
  {key:"Alcohols contain the –OH group.",vis:steps("Sodium: hydrogen gas is given off","Burning: carbon dioxide and water","Water: dissolves, neutral solution","Oxidising agent: a carboxylic acid"),say:"Name the reaction, then ask what is made.",slip:"Pupils say a solution of an alcohol is alkaline because it has –OH."},[
  ["R","short",1,"F","Name the first four alcohols.","Methanol; ethanol; propanol; butanol"],
  ["R","short",1,"F","What is the functional group of an alcohol?","–OH"],
  ["R","short",2,"F","What is made when ethanol reacts with sodium?","Hydrogen; sodium ethoxide","Oxygen."],
  ["R","short",2,"F","What conditions are needed for fermentation?","Yeast; a sugar solution; warm (about 35 °C); no oxygen"],
  ["C","tf",2,"F","True or false: ethanol dissolves in water to give an alkaline solution. Correct it if false.","False – the solution is neutral","True – pupils confuse –OH with OH⁻ ions."],
  ["C","short",2,"F","Why does fermentation stop if the mixture gets too hot?","Enzymes in the yeast are denatured"],
  ["A","short",3,"F","Balance the equation for burning ethanol: C₂H₅OH + …O₂ → …CO₂ + …H₂O","C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O","Forgetting the oxygen atom already in ethanol."],
  ["A","short",3,"F","A bottle of wine is left open and tastes of vinegar. What has happened to the ethanol?","It has been oxidised; to ethanoic acid"]
 ]);
 add("tc-carbox","organic","Carboxylic acids and esters",["tc-alcohols","c4"],
  "Today: how carboxylic acids react, and why they are weak acids.",
  {key:"Carboxylic acids contain the –COOH group.",vis:steps("With carbonates: carbon dioxide, water and a salt","With water: an acidic solution","With alcohols and an acid catalyst: an ester and water","Ethanoic acid + ethanol → ethyl ethanoate + water"),say:"Ask which reactant gives which part of the ester’s name.",slip:"Pupils mix up “weak” with “dilute”."},[
  ["R","short",1,"F","Name the first four carboxylic acids.","Methanoic acid; ethanoic acid; propanoic acid; butanoic acid"],
  ["R","short",1,"F","What is the functional group of a carboxylic acid?","–COOH","–OH."],
  ["R","short",2,"F","Which ester is made from ethanoic acid and ethanol?","Ethyl ethanoate","Ethanoic ethanol."],
  ["C","short",2,"F","What do you see when ethanoic acid is added to sodium carbonate, and why?","Fizzing; carbon dioxide is given off"],
  ["C","short",2,"F","What type of catalyst is used to make an ester?","An acid catalyst","","","sulfuric acid"],
  ["A","short",3,"F","How could you test whether a colourless liquid is ethanol or ethanoic acid?","Add a carbonate; only ethanoic acid fizzes"],
  ["C","short",3,"HT","Why is ethanoic acid a weak acid?","It is only partially ionised in water","“It is dilute.”"],
  ["A","short",3,"HT","Ethanoic acid and hydrochloric acid have the same concentration. Which has the higher pH, and why?","Ethanoic acid; it is only partially ionised, so it has a lower concentration of H⁺ ions","Hydrochloric acid – pupils think a strong acid has a high pH."]
 ]);
 add("tc-addpoly","organic","Addition polymers",["tc-alkenes","o2"],
  "Today: how small alkene molecules join to make a polymer.",
  {key:"Alkene monomers join when their C=C bonds open. Only the polymer is made.",vis:steps("Many alkene monomers","Each C=C opens to C–C","The monomers join in a long chain","The repeating unit has the same atoms as the monomer"),say:"Draw the monomer, change the double bond to a single bond, add the bonds at each end.",slip:"Pupils keep the double bond in the repeating unit."},[
  ["R","short",1,"F","What are the small molecules that make a polymer called?","Monomers"],
  ["R","short",1,"F","Name the polymer made from propene.","Poly(propene)"],
  ["R","short",2,"F","Which functional group must a monomer have to make an addition polymer?","C=C","–OH."],
  ["C","short",2,"F","How is the repeating unit different from the monomer?","The C=C is now C–C; there is a bond at each end to join the next unit"],
  ["C","error",2,"F","Find the error: “Making poly(ethene) also makes water.”","No other product is made – the polymer is the only product","Pupils mix this up with condensation polymers."],
  ["C","short",2,"F","What does the letter n mean when we draw a polymer?","A large number of repeating units"],
  ["A","short",3,"F","A polymer has the repeating unit –CH₂–CHCl–. Give the structure of its monomer.","CH₂=CHCl","CH₃–CH₂Cl – leaving out the double bond."]
 ]);
 add("tc-condpoly","organic","Condensation polymers",["tc-addpoly","tc-carbox"],
  "Today: how monomers with two functional groups join and lose water.",
  {key:"Each time two monomers join, a small molecule such as water is lost.",vis:steps("Diol: –OH at both ends","Dicarboxylic acid: –COOH at both ends","They join and lose water","The polymer is a polyester"),say:"Ask what is at each end of the monomer.",slip:"Pupils say only the polymer is made. That is addition polymerisation."},[
  ["R","short",1,"HT","How many functional groups must each monomer have for condensation polymerisation?","Two"],
  ["R","short",1,"HT","Which small molecule is usually lost in condensation polymerisation?","Water","Carbon dioxide."],
  ["R","short",2,"HT","What type of polymer is made from a diol and a dicarboxylic acid?","A polyester"],
  ["C","short",2,"HT","Give two differences between addition and condensation polymerisation.","Addition uses monomers with C=C, condensation uses monomers with two functional groups; addition makes only the polymer, condensation also makes a small molecule"],
  ["C","short",3,"HT","Why can ethanol not make a condensation polymer?","It has only one functional group; so the chain cannot continue"],
  ["A","short",3,"HT","Ethanediol and hexanedioic acid react. Name the functional group in each, and the type of polymer.","Ethanediol: –OH; hexanedioic acid: –COOH; the polymer is a polyester"],
  ["C","who",2,"HT","Who is right? Gus: “Making a polyester has a 100% atom economy.” Hana: “It is less than 100%.”","Hana – water is also made"]
 ]);
 add("tc-amino","organic","Amino acids",["tc-condpoly"],
  "Today: how amino acids join to make polypeptides and proteins.",
  {key:"An amino acid has two different functional groups, so one kind can join in a chain.",vis:steps("One end: –NH₂","Other end: –COOH","–COOH of one joins –NH₂ of the next, losing water","Long chain = polypeptide"),say:"Ask which two ends join, and what is lost.",slip:"Pupils say an amino acid has two of the same functional group."},[
  ["R","short",1,"HT","Name the two functional groups in an amino acid.","–NH₂ (amine); –COOH (carboxylic acid)"],
  ["R","short",1,"HT","What is made when many molecules of one amino acid join?","A polypeptide"],
  ["R","short",2,"HT","What type of polymerisation joins amino acids?","Condensation polymerisation","Addition polymerisation."],
  ["R","short",2,"HT","What is made when different amino acids join in the same chain?","A protein"],
  ["C","short",3,"HT","Why can glycine make a polymer on its own?","It has two different functional groups; the –NH₂ of one reacts with the –COOH of the next"],
  ["A","short",3,"HT","Four amino acids join in a chain. How many water molecules are lost?","Three","Four – there are only three joins.","One water molecule is lost at each join."],
  ["C","short",3,"HT","A polyester is usually made from two monomers. Why does a polypeptide need only one?","An amino acid has two different groups that react with each other; each monomer in a polyester has two of the same group"]
 ]);
 add("tc-natural","organic","DNA and natural polymers",["tc-addpoly","b2"],
  "Today: the polymers found in living things.",
  {key:"Match each natural polymer to its monomer.",vis:steps("DNA → nucleotides","Proteins → amino acids","Starch → glucose","Cellulose → glucose"),say:"Cover one side and ask for the other.",slip:"Pupils say DNA is made of amino acids."},[
  ["R","short",1,"F","What are the monomers of DNA?","Nucleotides","Amino acids."],
  ["R","short",1,"F","What are the monomers of proteins?","Amino acids"],
  ["R","short",1,"F","What is the monomer of starch and cellulose?","Glucose"],
  ["R","short",2,"F","Describe the structure of DNA.","Two polymer chains; made of four different nucleotides; in a double helix"],
  ["C","short",2,"F","What does DNA do in living organisms and viruses?","It carries the genetic instructions for growth and function"],
  ["C","error",2,"F","Find the error: “Starch is a polymer of amino acids.”","amino acids → glucose"],
  ["A","short",3,"F","A natural polymer breaks down to glucose only. Name two polymers it could be.","Starch; cellulose","Protein."]
 ]);

 // ---------- Chemical analysis ----------
 add("tc-cations","analysis","Identifying positive ions",["an3"],
  "Today: how flame colours and sodium hydroxide show which metal ion is present.",
  {key:"Use a flame test first, then sodium hydroxide solution.",vis:steps("Flame: lithium crimson, sodium yellow, potassium lilac","Flame: calcium orange-red, copper green","NaOH: aluminium, calcium, magnesium white","NaOH: copper(II) blue, iron(II) green, iron(III) brown"),say:"Ask for the test and the result together. One without the other is not enough.",slip:"Pupils name a colour without the test, or hold the wire above an unlit burner."},[
  ["R","short",1,"F","What colour flame does potassium give?","Lilac"],
  ["R","short",1,"F","What colour flame does lithium give?","Crimson"],
  ["R","short",1,"F","What colour precipitate do copper(II) ions give with sodium hydroxide?","Blue","Green – that is iron(II), or copper’s flame colour."],
  ["R","short",2,"F","Which ions give a green precipitate, and which give a brown one, with sodium hydroxide?","Green: iron(II); brown: iron(III)","The two swapped."],
  ["C","short",2,"F","How do you carry out a flame test?","Clean a nichrome wire; dip it in the sample; hold it in a blue Bunsen flame; note the colour","Using the yellow safety flame, or not putting the wire in the flame – both seen in the exam."],
  ["C","short",3,"F","Al³⁺, Ca²⁺ and Mg²⁺ all give a white precipitate. How do you pick out Al³⁺?","Add excess sodium hydroxide; only the aluminium hydroxide dissolves"],
  ["C","short",2,"F","Why can a flame test fail to identify the ions in a mixture?","One flame colour can hide (mask) another"],
  ["A","short",3,"F","A solution gives an orange-red flame and a white precipitate with sodium hydroxide. Which metal ion is present?","Calcium, Ca²⁺","Lithium – its flame is crimson, and it gives no precipitate."]
 ]);
 add("tc-anions","analysis","Identifying negative ions",["tc-cations","an3"],
  "Today: how to test for carbonates, halides and sulfates.",
  {key:"Each negative ion has its own acid and its own reagent.",vis:steps("Carbonate: dilute acid → gas turns limewater cloudy","Halide: dilute nitric acid, then silver nitrate","Chloride white, bromide cream, iodide yellow","Sulfate: dilute hydrochloric acid, then barium chloride → white"),say:"Link the names: silver nitrate goes with nitric acid; barium chloride goes with hydrochloric acid.",slip:"Pupils write “chlorine ions” or “bromine ions”, or use the wrong acid."},[
  ["R","short",1,"F","Which two chemicals test for halide ions?","Dilute nitric acid; silver nitrate solution"],
  ["R","short",1,"F","Which two chemicals test for sulfate ions?","Dilute hydrochloric acid; barium chloride solution"],
  ["R","short",2,"F","Give the colour of the silver nitrate precipitate for chloride, bromide and iodide ions.","Chloride: white; bromide: cream; iodide: yellow","“Cream solution” – it is a precipitate."],
  ["C","short",2,"F","How do you show that a solid contains carbonate ions?","Add dilute acid; bubble the gas through limewater; it turns cloudy","Stopping at “it fizzes”."],
  ["C","short",3,"F","Why is hydrochloric acid not used in the test for halide ions?","It contains chloride ions; these would give a white precipitate"],
  ["C","error",2,"F","Find the error: “A cream precipitate with silver nitrate shows bromine ions.”","bromine ions → bromide ions"],
  ["A","short",3,"F","A compound gives a lilac flame, and a yellow precipitate with silver nitrate. Name it.","Potassium iodide","Potassium iodine."],
  ["A","short",3,"F","You have sodium chloride and sodium sulfate in two unlabelled tubes. Give a test and result to tell them apart.","Add dilute hydrochloric acid and barium chloride; only sodium sulfate gives a white precipitate","A flame test – both contain sodium."]
 ]);
 add("tc-instr","analysis","Instrumental methods",["tc-cations"],
  "Today: how machines identify ions, and why they can be better than chemical tests.",
  {key:"Instrumental methods are accurate, sensitive and rapid.",vis:steps("Put the sample in a flame","Pass the light through a spectroscope","The line spectrum shows which metal ions are present","It can also measure their concentration"),say:"Match every line in a reference spectrum before you say an ion is present.",slip:"Pupils write “more precise”, or list faults of flame tests instead of an advantage."},[
  ["R","short",1,"F","Give three advantages of instrumental methods over chemical tests.","Accurate; sensitive; rapid","“More precise” – not credited in the exam."],
  ["R","short",1,"F","Name the instrumental method used to identify metal ions in solution.","Flame emission spectroscopy","F.E.S. – the full name is needed."],
  ["R","short",2,"F","What two things can flame emission spectroscopy tell you about metal ions?","Which ions are present; their concentration"],
  ["C","short",2,"F","What does “sensitive” mean for an instrumental method?","It works with very small amounts of a substance"],
  ["C","short",2,"F","How do you use a line spectrum to identify a metal ion?","Compare it with reference spectra; all the lines of that ion must match","Matching only one line."],
  ["A","short",3,"F","Give one advantage of flame emission spectroscopy over a flame test.","It is more accurate, more sensitive or faster; or it can measure the concentration of the ions","“It can identify more than one ion” alone – not enough in the exam."],
  ["A","short",3,"F","A river sample may contain a tiny amount of a metal ion. Why use an instrument?","It is sensitive; so it can detect very small amounts"]
 ]);

 // ---------- Using resources ----------
 add("tc-corrosion","resources","Corrosion and its prevention",["me8","u1"],
  "Today: why iron rusts, and how to stop it.",
  {key:"Iron needs both air and water to rust.",vis:steps("Barrier: grease, paint, electroplating","Keeps out air and water","Sacrificial: a more reactive metal corrodes instead","Galvanising: a zinc coating does both"),say:"Ask of each method: does it keep air and water out, or does it corrode instead?",slip:"Pupils say every metal rusts. Only iron and its alloys rust."},[
  ["R","short",1,"F","What is corrosion?","The destruction of materials by chemical reactions with substances in the environment"],
  ["R","short",1,"F","What two things are needed for iron to rust?","Air (oxygen); water"],
  ["R","short",2,"F","Give three coatings that prevent rusting by acting as a barrier.","Grease; paint; electroplating"],
  ["C","short",2,"F","Why does aluminium not corrode away in air?","It has an oxide coating; this protects the metal below","“It is unreactive.”"],
  ["C","short",3,"F","How does galvanising still protect iron when the zinc is scratched?","Zinc is more reactive than iron; so the zinc corrodes instead"],
  ["C","short",2,"F","Would copper blocks on a steel hull give sacrificial protection? Why?","No; copper is less reactive than iron"],
  ["A","short",3,"F","Nail A is in boiled water under oil. Nail B is in air with a drying agent. Nail C is in air and water. Which rusts, and what does this show?","Only nail C; both air and water are needed for rusting","","Boiling removes air from the water; oil keeps it out."]
 ]);
 add("tc-alloys","resources","Alloys",["c2","tc-corrosion"],
  "Today: which metals are in common alloys, and why each alloy is used.",
  {key:"An alloy is a mixture made to be more useful than the pure metal.",vis:steps("Bronze = copper + tin: statues","Brass = copper + zinc: taps","High carbon steel: strong but brittle","Low carbon steel: softer, easily shaped","Stainless steel (chromium, nickel): hard, resists corrosion"),say:"Give the use and ask for the property that suits it.",slip:"Pupils say alloys are compounds, or mix up bronze and brass."},[
  ["R","short",1,"F","Which two metals are in bronze?","Copper; tin","Copper and zinc – that is brass."],
  ["R","short",1,"F","Which two metals are in brass?","Copper; zinc","Copper and tin – that is bronze."],
  ["R","short",2,"F","Which two metals are added to steel to make stainless steel?","Chromium; nickel"],
  ["C","short",2,"F","Give one property of high carbon steel and one of low carbon steel.","High carbon: strong but brittle; low carbon: softer and more easily shaped"],
  ["A","calc",2,"F","18 carat gold is 75% gold. What mass of gold is in a 20 g ring?","15 g","18 g – using the carat number as the mass.","20 × 75 ÷ 100 = 15 g."],
  ["C","short",2,"F","Why is gold in jewellery mixed with other metals?","Pure gold is too soft; the alloy is harder"],
  ["A","short",3,"F","Why are aluminium alloys used to make aeroplanes?","They have a low density; so the aeroplane is lighter"]
 ]);
 add("tc-materials","resources","Ceramics, polymers and composites",["c2","tc-alloys"],
  "Today: how the structure of a material explains how it is used.",
  {key:"Thermosetting polymers have cross-links, so they do not melt.",vis:steps("Soda-lime glass: sand, sodium carbonate, limestone","Borosilicate glass: melts at a higher temperature","Thermosoftening: no cross-links, melts","Thermosetting: cross-links, does not melt","Composite: reinforcement held in a matrix"),say:"Ask what holds the chains together: weak forces or cross-links?",slip:"Pupils do not mention cross-links when they compare the two types of polymer."},[
  ["R","short",1,"F","What three raw materials make soda-lime glass?","Sand; sodium carbonate; limestone"],
  ["R","short",2,"F","How is borosilicate glass different from soda-lime glass?","It is made from sand and boron trioxide; it melts at a higher temperature"],
  ["R","short",1,"F","What are the two parts of a composite?","Matrix (binder); reinforcement (fibres or fragments)"],
  ["C","short",3,"F","Why do thermosetting polymers not melt when heated?","There are cross-links between the polymer chains; these are strong bonds","“They have stronger molecules.”"],
  ["C","short",3,"F","Why does low density poly(ethene) have a lower density than high density poly(ethene)?","Its chains are branched; so they cannot pack closely together"],
  ["C","short",2,"F","LD and HD poly(ethene) are both made from ethene. What is changed to make each one?","The conditions: the temperature, pressure and catalyst"],
  ["A","short",3,"F","Which type of polymer would you use for a frying pan handle? Why?","Thermosetting; it does not melt when it is heated"],
  ["A","short",3,"F","In concrete, stones are held in cement. Which is the matrix and which is the reinforcement?","Matrix: cement; reinforcement: stones"]
 ]);
 add("tc-haber","resources","The Haber process",["c6","tc-materials"],
  "Today: how nitrogen from the air is turned into ammonia.",
  {key:"N₂ + 3H₂ ⇌ 2NH₃",vis:steps("Nitrogen from air, hydrogen from natural gas","Pass over an iron catalyst","About 450 °C and 200 atmospheres","Cool the mixture: ammonia turns to liquid","Recycle the nitrogen and hydrogen left over"),say:"Ask for the source, the catalyst, the two conditions, then what happens to the gases left over.",slip:"Pupils say the catalyst increases the yield. It only increases the rate."},[
  ["R","short",1,"F","Which two gases react to make ammonia?","Nitrogen; hydrogen","Oxygen, because it is also in air."],
  ["R","short",2,"F","Give a source of the nitrogen and a source of the hydrogen.","Nitrogen: air; hydrogen: natural gas"],
  ["R","short",2,"F","Give the catalyst, temperature and pressure used in the Haber process.","Iron catalyst; about 450 °C; about 200 atmospheres"],
  ["C","short",2,"F","How is ammonia separated from the nitrogen and hydrogen?","The mixture is cooled; ammonia turns to a liquid and is removed"],
  ["C","short",2,"F","What happens to the nitrogen and hydrogen that do not react?","They are recycled","“They are released.”"],
  ["C","error",2,"F","Find the error: “The iron catalyst increases the yield of ammonia.”","yield → rate","Seen in the exam: pupils think a catalyst moves the equilibrium."],
  ["C","short",3,"HT","N₂ + 3H₂ ⇌ 2NH₃. Why does a high pressure increase the yield of ammonia?","There are fewer molecules of gas on the right; so the equilibrium moves to the right"],
  ["A","short",3,"HT","The forward reaction is exothermic. Why use 450 °C, not a lower temperature?","A lower temperature gives a higher yield; but the rate would be too slow; 450 °C is a compromise"]
 ]);
 add("tc-npk","resources","NPK fertilisers",["tc-haber","an1"],
  "Today: what is in a fertiliser, and where each part comes from.",
  {key:"NPK fertilisers are formulations that supply nitrogen, phosphorus and potassium.",vis:steps("N: ammonia → ammonium salts and nitric acid","P: phosphate rock is mined, then treated with acid","K: potassium chloride and potassium sulfate are mined"),say:"K is potassium. P is phosphorus.",slip:"Pupils think P is potassium."},[
  ["R","short",1,"F","Which three elements do NPK fertilisers supply?","Nitrogen; phosphorus; potassium","P for potassium – seen in the exam."],
  ["R","short",2,"F","Name two potassium salts that are mined for fertilisers.","Potassium chloride; potassium sulfate"],
  ["R","short",2,"F","What is phosphate rock treated with to make soluble salts?","Nitric acid or sulfuric acid","","","phosphoric acid"],
  ["C","short",2,"F","Why can phosphate rock not be used directly as a fertiliser?","It is insoluble; so plants cannot absorb the phosphorus"],
  ["C","short",2,"F","Why is an NPK fertiliser called a formulation?","It is a mixture; each salt is in a measured amount for a purpose"],
  ["R","short",3,"F","Phosphate rock is treated with nitric acid. Name the two products.","Calcium nitrate; phosphoric acid"],
  ["A","short",3,"F","Ammonia reacts with nitric acid. Name the salt, and the element it supplies to plants.","Ammonium nitrate; nitrogen"]
 ]);
}
