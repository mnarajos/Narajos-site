/* GCSE Milestones: Chemistry (AQA Combined Science: Trilogy 8464). Format: see milestone-biology.js.
   cras: demand of each question, 1 low to 3 high, for Complexity, Resources, Abstractness, Strategy
   (Cambridge Assessment's CRAS framework). One rater's judgement; used to order a set from easier to harder
   and to raise demand a step at a time.
   Sources: AQA 8464 specification 5.1.1.7, 5.2.1.2, 5.2.1.3 and 5.2.2.3. Wrong options follow errors named in AQA's reports:
   'atoms sharing electrons to form ionic bonds' and 'metal ions losing electrons' (Paper 1F and 1H, June 2023),
   why solid sodium chloride does not conduct (Paper 1F, June 2018), and 'intermolecular forces' used for ions (2025).
   This block has no Higher-only content, so both tiers sit the same questions. */
window.GcseMilestoneData=Object.assign(window.GcseMilestoneData||{},{
"c2-ionic":{
 title:"Ions and ionic bonding",topic:"c2",
 /* AQA's own insert for 8462, 8464 and 8465: the whole periodic table, as given in the exam. */
 sheet:["Periodic table","https://filestore.aqa.org.uk/resources/science/AQA-8462-8464-8465-INS-PT.PDF"],
 stretch:[["#lesson-c5-ctxp1","New contexts: Chemistry Paper 1","ideas you know, in situations you have not met"],["#lesson-c2-traps","Exam traps: Bonding, structure, and the properties of matter","where marks are often lost"]],
 lessons:[["ionic","Ionic bonding (part 1)"],["ionic2","Ionic bonding (part 2)"],["ioniccmp","Properties of ionic compounds"]],
 sets:[{id:"A",q:[
 {id:"a1",l:"ionic",cras:[1,1,1,1],tip:"For Groups 1 to 7, the group number is the number of outer electrons.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"Sodium is in Group 1.\nHow many electrons are in the outer shell of a sodium atom?",fixed:true,
   opts:["1","7","8","11"],a:0,
   fb:[null,"Group 7 atoms have 7 outer electrons. Sodium is in Group 1.","A full outer shell of 8 belongs to Group 0. Sodium is in Group 1.","11 is the total number of electrons in a sodium atom. Only 1 is in the outer shell."]}]},
 {id:"a2",l:"ionic",cras:[1,2,1,1],tip:"Fill the shells in order: 2, then 8, then 8.",parts:[
  {t:"word",skill:"recall",ao:2,q:"A magnesium atom has 12 electrons.\nGive its electronic structure.",how:"Type it with commas, like 2,8,1.",
   a:["2,8,2","2.8.2"],slips:{"2,8,8":"That is 18 electrons. Magnesium has 12: 2, then 8, then 2.","2,10":"The second shell holds up to 8 electrons, so the last 2 go in the third shell.","2,2,8":"The first shell fills first with 2, then the second with 8."},
   why:"The first shell holds 2 electrons and the second holds 8. The last 2 go in the third shell: 2,8,2."}]},
 {id:"a3",l:"ionic",cras:[1,2,1,1],tip:"Metal atoms lose electrons. Say atoms lose electrons, not ions.",parts:[
  {t:"gap",skill:"recall",ao:1,marks:3,q:"Complete the sentences.",
   text:"Metal atoms [0] electrons\nto form [1] ions.\nThe ions have the electronic structure of a [2] gas.",a:["lose","positive","noble"],
   why:"Metal atoms lose electrons to form positive ions with the electronic structure of a noble gas."}]},
 {id:"a4",l:"ionic",cras:[1,2,1,1],tip:"Lose electrons: positive ion. The number lost is the size of the charge.",parts:[
  {t:"word",skill:"recall",ao:1,q:"Magnesium is in Group 2.\nGive the charge on a magnesium ion.",how:"Type the charge, like 1+ or 1-.",
   a:["2+","+2"],slips:{"2-":"Losing negative electrons leaves the ion positive.","-2":"Losing negative electrons leaves the ion positive.","2":"Give the sign as well as the number.","1+":"A Group 2 atom loses both of its outer electrons.","+1":"A Group 2 atom loses both of its outer electrons."},
   why:"A Group 2 atom loses its 2 outer electrons, so the ion has a 2+ charge."}]},
 {id:"a5",l:"ionic",cras:[1,2,1,1],tip:"Ionic: attraction between ions. Covalent: shared pairs of electrons.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"What is an ionic bond?",
   opts:["Strong electrostatic attraction between oppositely charged ions","A shared pair of electrons between two atoms of non-metals","Attraction between positive ions and delocalised electrons","A weak force of attraction between neighbouring molecules"],a:0,
   fb:[null,"A shared pair of electrons is a covalent bond.","That describes metallic bonding.","Those are intermolecular forces. Ionic compounds are made of ions, not molecules."]}]},
 {id:"a6",l:"ionic",cras:[1,2,2,1],tip:"Ionic compounds form when a metal reacts with a non-metal.",parts:[
  {t:"mcq",skill:"apply",ao:2,q:"Which pair of elements react to form an ionic compound?",
   opts:["Sodium and chlorine","Carbon and oxygen","Hydrogen and chlorine","Copper and zinc"],a:0,
   fb:[null,"Carbon and oxygen are both non-metals, so they share electrons.","Hydrogen and chlorine are both non-metals, so they share electrons.","Copper and zinc are both metals. An ionic compound needs a metal and a non-metal."]}]},
 {id:"a7",l:"ionic",stem:"A chlorine atom has the electronic structure 2,8,7. It gains one electron to form a chloride ion.",cras:[2,2,1,1],
  tip:"Gain electrons: negative ion.",parts:[
  {t:"word",skill:"apply",ao:2,q:"Give the electronic structure of the chloride ion.",how:"Type it with commas, like 2,8,1.",
   a:["2,8,8","2.8.8"],slips:{"2,8,7":"That is the atom. The ion has one more electron.","2,8,6":"The atom gains an electron. It does not lose one."},
   why:"The atom gains one electron, so the outer shell goes from 7 to 8: 2,8,8."},
  {t:"word",skill:"apply",ao:2,q:"Give the charge on the chloride ion.",how:"Type the charge, like 1+ or 1-.",
   a:["1-","-1","-"],slips:{"1+":"Gaining a negative electron makes the ion negative.","+1":"Gaining a negative electron makes the ion negative.","+":"Gaining a negative electron makes the ion negative.","7-":"The charge is the number of electrons gained, which is 1.","-7":"The charge is the number of electrons gained, which is 1."},
   why:"The ion has one more electron than protons, so its charge is 1−."}]},
 {id:"a8",l:"ionic2",stem:"Calcium reacts with oxygen. Use the periodic table to find the group of each element.",cras:[2,3,1,2],
  tip:"Say which atom loses or gains electrons, and how many.",parts:[
  {t:"mcq",skill:"apply",ao:2,q:"What happens to each calcium atom?",
   opts:["It loses two electrons","It gains two electrons","It loses one electron","It shares two electrons"],a:0,
   fb:[null,"Metal atoms lose electrons. The oxygen atom gains them.","Calcium is in Group 2, so each atom has two outer electrons and loses both.","Sharing electrons is covalent bonding. Here electrons are transferred."]},
  {t:"word",skill:"apply",ao:2,q:"Give the charge on the oxide ion that forms.",how:"Type the charge, like 1+ or 1-.",
   a:["2-","-2"],slips:{"2+":"The oxygen atom gains electrons, so its ion is negative.","+2":"The oxygen atom gains electrons, so its ion is negative.","6-":"A Group 6 atom gains 2 electrons to fill its outer shell, not 6.","-6":"A Group 6 atom gains 2 electrons to fill its outer shell, not 6."},
   why:"Oxygen is in Group 6. Its atom gains 2 electrons to fill its outer shell, so the oxide ion is 2−."}]},
 {id:"a9",l:"ioniccmp",cras:[1,2,2,1],tip:"Giant structure, electrostatic forces, in all directions.",parts:[
  {t:"gap",skill:"recall",ao:1,marks:2,q:"Complete the sentence.",
   text:"An ionic compound is a giant [0] of ions,\nheld together by strong [1] forces.",a:["structure","electrostatic"],alt:{structure:["lattice"]},
   why:"An ionic compound is a giant structure of ions held together by strong electrostatic forces of attraction."}]},
 {id:"a10",l:"ioniccmp",cras:[2,1,2,1],tip:"Ionic compounds have no molecules, so never write ‘intermolecular forces’ for them.",parts:[
  {t:"mcq",skill:"recall",ao:1,q:"Sodium chloride has a high melting point.\nWhich explanation is correct?",
   opts:["A lot of energy is needed to break the many strong bonds","A lot of energy is needed to break intermolecular forces","A lot of energy is needed to break the covalent bonds","A lot of energy is needed to separate the molecules"],a:0,
   fb:[null,"Intermolecular forces act between molecules. Sodium chloride is made of ions.","Sodium chloride has ionic bonds, not covalent bonds.","Sodium chloride is made of ions, not molecules."]}]},
 {id:"a11",l:"ioniccmp",stem:"Solid sodium chloride does not conduct electricity. Molten sodium chloride does.",cras:[2,2,2,1],
  tip:"In ionic compounds the ions carry the charge, and only when they are free to move.",parts:[
  {t:"word",skill:"recall",ao:1,q:"Name the particles that carry the charge through molten sodium chloride.",
   a:["ions","ion"],slips:{"electrons":"Electrons carry the charge in metals. In an ionic compound the ions carry it.","electron":"Electrons carry the charge in metals. In an ionic compound the ions carry it.","atoms":"Atoms have no overall charge. The charged particles are ions.","molecules":"Sodium chloride is made of ions, not molecules."},
   why:"When sodium chloride is molten, the ions are free to move and carry the charge."},
  {t:"mcq",skill:"recall",ao:1,q:"Why does solid sodium chloride not conduct electricity?",
   opts:["The ions are in fixed positions and cannot move","The solid does not contain any charged particles","The electrons are held too tightly by the ions","The ions only become charged when the solid melts"],a:0,
   fb:[null,"The solid is made of charged ions. They cannot move.","Electrons do not carry the charge here. The ions do, and in the solid they cannot move.","The ions are always charged. Melting lets them move."]}]},
 {id:"a12",l:"ioniccmp",cras:[2,2,2,2],tip:"The charges must add up to zero. Write symbols with the right capital letters.",parts:[
  {t:"word",cs:true,skill:"apply",ao:2,q:"Magnesium ions are Mg^2+. Chloride ions are Cl^-.\nGive the formula of magnesium chloride.",how:"Type small numbers as ordinary numbers, like H2O.",
   a:["MgCl2"],slips:{"MgCl":"One Mg^2+ ion needs two Cl^- ions to balance its charge.","Mg2Cl":"The 2 belongs to the chloride: one Mg^2+ needs two Cl^-.","MgCl3":"One Mg^2+ ion needs two Cl^- ions, not three."},
   why:"One Mg^2+ ion (2+) is balanced by two Cl^- ions (2 × 1−). The formula is MgCl_2."},
  {t:"word",cs:true,skill:"apply",ao:2,q:"Aluminium ions are Al^3+. Oxide ions are O^2-.\nGive the formula of aluminium oxide.",how:"Type small numbers as ordinary numbers, like H2O.",
   a:["Al2O3"],slips:{"AlO":"3+ and 2− do not balance. Two Al^3+ (6+) balance three O^2- (6−).","Al3O2":"The numbers are the wrong way round. Two Al^3+ (6+) balance three O^2- (6−).","AlO2":"One Al^3+ (3+) does not balance two O^2- (4−)."},
   why:"Two Al^3+ ions (6+) are balanced by three O^2- ions (6−). The formula is Al_2O_3."}]},
 {id:"a13",l:"ionic2",stem:"Lithium reacts with fluorine. Use the periodic table to find the group of each element.",cras:[2,3,2,2],
  tip:"Describe the transfer: which atom, lose or gain, how many electrons.",parts:[
  {t:"gap",skill:"apply",ao:2,marks:1,link:true,q:"Complete the sentence. Both words must be right for the mark.",
   text:"Each lithium atom [0] (loses or gains) [1] (how many) electron(s).",a:["loses","one"],alt:{one:["1"]},
   why:"Lithium is in Group 1, so each atom loses its one outer electron."},
  {t:"word",cs:true,skill:"apply",ao:2,q:"Give the formula of the ion that a fluorine atom forms.",how:"Type the symbol, then the charge, like Na+.",
   a:["F-","F1-"],slips:{"F+":"A fluorine atom gains an electron, so its ion is negative.","F":"Add the charge. The ion is negative because it gained an electron.","Fl-":"The symbol for fluorine is F."},
   why:"Fluorine is in Group 7. Its atom gains one electron to form the fluoride ion, F^-."}]},
 {id:"a14",l:"ioniccmp",cras:[2,2,3,2],tip:"A model shows some things well and others badly. Say what it gets wrong.",parts:[
  {t:"mcq",skill:"apply",ao:3,q:"A ball and stick model of sodium chloride shows sticks between the ions.\nWhy is this a limitation of the model?",
   opts:["The forces act in all directions, not along sticks","Sodium chloride is made of atoms and not of ions","The sticks are really shared pairs of electrons","The ions in a solid are free to move around"],a:0,
   fb:[null,"Sodium chloride is made of ions. The limitation is the sticks.","Shared pairs of electrons are covalent bonds. Sodium chloride is ionic.","In a solid the ions are in fixed positions."]},
  {t:"word",cs:true,skill:"apply",ao:2,q:"Part of an ionic compound contains 6 potassium ions, K^+, and 3 oxide ions, O^2-.\nGive the formula of the compound.",how:"Type small numbers as ordinary numbers, like H2O.",
   a:["K2O"],slips:{"K6O3":"Give the simplest whole-number ratio: 6 to 3 is 2 to 1.","KO2":"There are twice as many potassium ions as oxide ions.","KO":"There are twice as many potassium ions as oxide ions."},
   why:"6 potassium ions to 3 oxide ions is a ratio of 2 to 1, so the formula is K_2O."}]},
 {id:"a15",l:"ioniccmp",stem:"The table shows some properties of four substances.",cras:[3,2,2,2],
  fig:{type:"table",head:["Substance","Melting point in °C","Conducts when solid","Conducts when molten"],rows:[["W","1085","yes","yes"],["X","801","no","yes"],["Y","−95","no","no"],["Z","1710","no","no"]]},
  tip:"Ionic: high melting point, conducts when molten or dissolved, not when solid.",parts:[
  {t:"mcq",skill:"apply",ao:3,q:"Which substance is an ionic compound?",fixed:true,opts:["W","X","Y","Z"],a:1,
   fb:["W conducts when solid, so it is a metal.",null,"Y has a low melting point and never conducts. It is made of small molecules.","Z has a high melting point but never conducts. It is a giant covalent structure."]},
  {t:"mcq",skill:"apply",ao:3,q:"Which evidence from the table shows this?",
   opts:["High melting point; conducts only when molten","High melting point; conducts when it is solid","Low melting point; does not conduct at all","High melting point; does not conduct at all"],a:0,
   fb:[null,"Conducting when solid is a property of metals.","That describes a substance made of small molecules.","That describes a giant covalent structure."]}]},
 {id:"a16",l:"ioniccmp",stem:"The table shows the ions in three ionic compounds and their melting points.",cras:[3,2,2,3],
  fig:{type:"table",head:["Compound","Ions","Melting point in °C"],rows:[["sodium fluoride","Na⁺ and F⁻","993"],["sodium chloride","Na⁺ and Cl⁻","801"],["magnesium oxide","Mg²⁺ and O²⁻","2852"]]},
  tip:"Greater charges on the ions mean stronger attraction, so more energy is needed to melt.",parts:[
  {t:"mcq",skill:"apply",ao:3,q:"Which conclusion do the data support?",
   opts:["Ions with greater charges attract each other more strongly","Compounds of sodium always have the highest melting points","Oxides are covalent, so they are much harder to melt","The melting point depends only on the mass of the ions"],a:0,
   fb:[null,"The two sodium compounds have the lowest melting points in the table.","Magnesium oxide is ionic: the table shows its ions.","The table gives no masses. It shows that the compound with 2+ and 2− ions melts at a much higher temperature."]},
  {t:"mcq",skill:"apply",ao:3,q:"Calcium oxide contains Ca^2+ and O^2- ions.\nPredict its melting point.",fixed:true,
   opts:["About 25 °C","About 100 °C","About 800 °C","About 2600 °C"],a:3,
   fb:["Ionic compounds are solids with high melting points.","Ionic compounds have high melting points. Its ions have 2+ and 2− charges, like magnesium oxide.","That is close to the compounds with 1+ and 1− ions. Calcium oxide has 2+ and 2− ions, like magnesium oxide.",null]}]},
 {id:"a17",l:"ionic",cras:[2,2,3,2],tip:"Charge = number of protons − number of electrons.",parts:[
  {t:"word",skill:"apply",ao:2,q:"An ion has 13 protons. Its electronic structure is 2,8.\nGive the charge on the ion.",how:"Type the charge, like 1+ or 1-.",
   a:["3+","+3"],slips:{"3-":"There are more protons than electrons, so the ion is positive.","-3":"There are more protons than electrons, so the ion is positive.","13+":"Compare the protons with the electrons: 13 − 10 = 3.","+13":"Compare the protons with the electrons: 13 − 10 = 3."},
   why:"13 protons and 10 electrons: three more positive charges than negative, so the charge is 3+."}]},
 {id:"a18",l:"ionic2",stem:"Element X is in Group 2. Element Y is in Group 7. X reacts with Y to form an ionic compound.",cras:[3,3,3,3],
  tip:"With unknown elements, use the group numbers to find each charge, then balance the charges.",parts:[
  {t:"word",skill:"apply",ao:2,q:"How many electrons does each atom of X lose?",a:["2","two"],slips:{"1":"A Group 2 atom has two outer electrons and loses both.","one":"A Group 2 atom has two outer electrons and loses both.","7":"7 is the group of Y. X is in Group 2."},
   why:"A Group 2 atom loses its 2 outer electrons."},
  {t:"word",cs:true,skill:"apply",ao:2,q:"Give the formula of the compound. Use the symbols X and Y.",how:"Type small numbers as ordinary numbers, like H2O.",
   a:["XY2"],slips:{"XY":"X forms a 2+ ion and Y forms a 1− ion, so one X needs two Y.","X2Y":"The 2 belongs to Y: one X^2+ needs two Y^-.","X2Y7":"Use the charges, not the group numbers: X^2+ and Y^-."},
   why:"X forms X^2+ and Y forms Y^-. One X^2+ is balanced by two Y^-, so the formula is XY_2."}]}
 ]}]
}
});
