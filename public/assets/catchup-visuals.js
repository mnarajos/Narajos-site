/* Original teaching schematics and carefully matched internal simulation links.
   Supplementary to the key ideas, never exam artwork or assessed coursework evidence. */
(function(){
"use strict";
var palettes={teal:"#1d7469",blue:"#386ba8",orange:"#b66f24",purple:"#7657aa"};
function svg(description,inner,height,width){
 return '<svg viewBox="0 0 '+(width||480)+' '+height+'" role="img" aria-label="'+description+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
}
function box(x,y,w,h,fill){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+fill+'" stroke="#c3d2d2" stroke-width="1.6"/>';}
function text(x,y,string,size,weight,colour,anchor){
 return '<text x="'+x+'" y="'+y+'" font-family="system-ui, sans-serif" font-size="'+(size||17)+'" font-weight="'+(weight||600)+'" fill="'+(colour||"#233e4c")+'" text-anchor="'+(anchor||"middle")+'">'+string+'</text>';
}
function arrow(x1,y1,x2,y2,color){
 var dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,px=-uy,py=ux;
 var ax=(x2-9*ux+5*px).toFixed(1),ay=(y2-9*uy+5*py).toFixed(1);
 var bx=(x2-9*ux-5*px).toFixed(1),by=(y2-9*uy-5*py).toFixed(1);
 return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+(color||"#477184")+'" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M'+ax+' '+ay+' L'+x2+' '+y2+' L'+bx+' '+by+'" fill="none" stroke="'+(color||"#477184")+'" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>';
}
var diagrams={
 hiatus:{
  label:"Sliding hiatus hernia",
  caption:"In a sliding hiatus hernia the junction itself slides up through the opening in the diaphragm, and it can slide back down. In the other main type, a rolling hiatus hernia, the junction stays below the diaphragm and part of the stomach pushes up beside the oesophagus.",
  image:svg("Two front views compared. In the usual position the oesophagus passes through the diaphragm and the junction with the stomach is below it. In the sliding hiatus hernia the junction and the top of the stomach have slid above the diaphragm.",
   '<path d="M10 134Q37 116 77 116M107 116Q147 116 174 134" stroke="#b2515b" stroke-width="9" stroke-linecap="round" fill="none"/><path transform="translate(92 0)" d="M-9 34H9V140C20 120 60 116 72 148C84 185 70 232 30 244C5 252-20 246-36 232L-58 240L-64 224L-42 216C-26 211-12 204-10 190C-7 170-9 156-9 140Z" fill="#f7d4c4" stroke="#873d35" stroke-width="2.5" stroke-linejoin="round"/><path d="M83 140H101" stroke="#873d35" stroke-width="3.5"/><path d="M304 134Q331 116 356 116M416 116Q441 116 468 134" stroke="#b2515b" stroke-width="9" stroke-linecap="round" fill="none"/><path transform="translate(386 0)" d="M-9 34H9V82C24 68 48 78 45 98C43 110 30 110 25 119C60 122 78 150 70 185C66 222 44 240 20 244C-2 248-22 242-36 232L-58 240L-64 224L-42 216C-24 212-14 196-14 172C-14 150-22 134-24 119C-32 106-28 90-9 82Z" fill="#f7d4c4" stroke="#873d35" stroke-width="2.5" stroke-linejoin="round"/><path d="M377 82H395" stroke="#873d35" stroke-width="3.5"/><text x="92" y="22" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="#233e4c" text-anchor="middle">usual position</text><text x="378" y="22" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="#233e4c" text-anchor="middle">sliding hiatus hernia</text><text x="234" y="62" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">oesophagus</text><path d="M182 56H101" stroke="#111" stroke-width="1.3" fill="none"/><path d="M286 56H377" stroke="#111" stroke-width="1.3" fill="none"/><text x="244" y="104" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">junction</text><path d="M282 98L377 83" stroke="#111" stroke-width="1.3" fill="none"/><text x="36" y="180" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">junction</text><path d="M45 164L84 141" stroke="#111" stroke-width="1.3" fill="none"/><text x="236" y="158" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">diaphragm</text><path d="M190 148L170 133" stroke="#111" stroke-width="1.3" fill="none"/><path d="M284 148L308 133" stroke="#111" stroke-width="1.3" fill="none"/><text x="236" y="222" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">stomach</text><path d="M200 214L158 207" stroke="#111" stroke-width="1.3" fill="none"/><path d="M272 214L372 196" stroke="#111" stroke-width="1.3" fill="none"/>',262)
 },

 osmosis:{
  label:"Osmosis and water potential",
  caption:"At equal pressure, the solution with more dissolved solute has a lower water potential. Water moves in both directions; the net movement is towards the lower water potential.",
  image:svg("Two solutions at equal pressure separated by a partially permeable membrane; the left has fewer solute particles and higher water potential. Net water movement is left to right, towards lower water potential.",
   box(12,48,215,118,"#eaf5fb")+box(253,48,215,118,"#f8eaf4")+
   '<path d="M240 35V173" stroke="#45677c" stroke-width="7" stroke-dasharray="9 9"/>'+
   '<g fill="#7a56a6"><circle cx="77" cy="108" r="6"/><circle cx="138" cy="85" r="6"/><circle cx="175" cy="133" r="6"/>'+
   '<circle cx="290" cy="84" r="6"/><circle cx="317" cy="123" r="6"/><circle cx="350" cy="95" r="6"/><circle cx="395" cy="120" r="6"/><circle cx="420" cy="83" r="6"/><circle cx="436" cy="138" r="6"/></g>'+
   text(121,29,"Higher water potential",15,700)+text(364,29,"Lower water potential",15,700)+
   '<path d="M167 111H310" stroke="#15796f" stroke-width="4" stroke-linecap="round"/>'+arrow(285,111,310,111,palettes.teal)+
   text(240,194,"Net movement of water →",15,700,palettes.teal)+
   text(240,217,"Equal pressure; purple dots represent dissolved solute.",15,500),
   241)
 },
 chemiosmosis:{
  label:"Proton gradient and ATP synthase",
  caption:"H⁺ moves down its electrochemical gradient through ATP synthase, providing energy to make ATP from ADP and phosphate.",
  image:svg("A membrane separates a high proton concentration from a lower proton concentration. Protons move through ATP synthase; ADP and inorganic phosphate are converted to ATP.",
   box(16,13,448,78,"#e7f3fc")+box(16,137,448,79,"#edf6e8")+
   '<path d="M17 116H210M275 116H463" stroke="#a5aab3" stroke-width="10" stroke-linecap="round"/>'+
   '<rect x="208" y="96" width="69" height="40" rx="15" fill="#efd9ad" stroke="#b67b23" stroke-width="3"/>'+
   '<path d="M278 108L292 101" stroke="#344958" stroke-width="1.5"/>'+text(297,103,"ATP synthase",15,700,"#344958","start")+text(116,40,"High H⁺",18,800)+text(362,181,"Low H⁺",18,800)+
   '<g fill="#396da8"><circle cx="90" cy="69" r="7"/><circle cx="144" cy="69" r="7"/><circle cx="200" cy="61" r="7"/><circle cx="272" cy="65" r="7"/><circle cx="351" cy="64" r="7"/><circle cx="430" cy="67" r="7"/><circle cx="120" cy="187" r="7"/><circle cx="205" cy="191" r="7"/></g>'+
   arrow(242,78,242,149,palettes.blue)+text(240,239,"ADP + Pi → ATP",15,700,palettes.teal),
   256)
 },
 glucose:{
  label:"Blood-glucose negative feedback",
  compact:true,
  caption:"Insulin increases glucose uptake in some tissues and storage; glucagon promotes glucose release from the liver. As glucose returns towards its usual range, the stimulus for the hormone response decreases.",
  image:'<svg viewBox="0 0 300 490" role="img" aria-label="When blood glucose rises, pancreatic beta cells release insulin, increasing uptake and storage so blood glucose falls towards its usual range. When blood glucose falls, pancreatic alpha cells release glucagon, promoting glucose release by the liver so blood glucose rises towards its usual range." xmlns="http://www.w3.org/2000/svg">'+
   text(150,27,"Blood glucose rises",17,700)+arrow(150,35,150,49)+
   text(150,70,"Pancreatic β cells",17,700)+arrow(150,77,150,91)+
   text(150,112,"Insulin released",17,800,palettes.teal)+arrow(150,119,150,133)+
   text(150,154,"Uptake and storage increase",16,600)+arrow(150,161,150,175)+
   text(150,196,"Blood glucose falls",17,700)+text(150,219,"towards its usual range",15,500)+
   '<path d="M22 245H278" stroke="#d6e1de" stroke-width="2"/>'+
   text(150,273,"Blood glucose falls",17,700)+arrow(150,281,150,295)+
   text(150,316,"Pancreatic α cells",17,700)+arrow(150,323,150,337)+
   text(150,358,"Glucagon released",17,800,palettes.orange)+arrow(150,365,150,379)+
   text(150,400,"Liver releases glucose",16,600)+arrow(150,407,150,421)+
   text(150,442,"Blood glucose rises",17,700)+text(150,465,"towards its usual range",15,500)+'</svg>'
 },
 organisation:{
  label:"Levels of biological organisation",
  caption:"Cells form tissues; different tissues together form an organ. Organs cooperate in organ systems.",
  image:svg("Four levels of organisation in increasing order: cell, tissue, organ, organ system.",
   [14,134,254,374].map(function(x,i){return box(x,60,92,67,["#e5f3ec","#e9f1fc","#fff0df","#eee9f9"][i]);}).join("")+
   ["Cell","Tissue","Organ","System"].map(function(t,i){return text(60+120*i,99,t,16,700);}).join("")+
   arrow(107,93,130,93)+arrow(227,93,250,93)+arrow(347,93,370,93)+
   text(240,161,"A tissue is more than one cell;",15,500)+text(240,183,"an organ contains multiple tissue types.",15,500),
   203)
 },
 condensation:{
  label:"Condensation and hydrolysis",
  caption:"Condensation forms a covalent link and releases water; hydrolysis uses water to break that link.",
  image:svg("Condensation: A-OH and H-B form A-B and water. Hydrolysis reverses the reaction.",
   box(18,20,444,76,"#e4f2ed")+text(240,42,"CONDENSATION",15,800,palettes.teal)+text(240,76,"A–OH + H–B   →   A–B + H₂O",20,700)+
   box(18,109,444,76,"#fff0e0")+text(240,131,"HYDROLYSIS",15,800,palettes.orange)+text(240,165,"A–B + H₂O   →   A–OH + H–B",20,700),
   205)
 },
 enzyme:{
  label:"Substrate concentration and enzyme activity",
  caption:"At fixed enzyme concentration, the initial rate eventually levels off as enzyme active sites become saturated.",
  image:svg("Graph of initial reaction rate against substrate concentration. The curve begins at the origin: zero substrate gives zero reaction rate. The rate increases then approaches a plateau at high substrate concentration.",
   '<path d="M65 22V185H455" stroke="#344958" stroke-width="3" fill="none"/>'+
   '<path d="M65 185C118 112 168 76 217 62S335 46 436 45" stroke="'+palettes.teal+'" stroke-width="5" stroke-linecap="round" fill="none"/>'+
   '<path d="M260 45H439" stroke="'+palettes.orange+'" stroke-width="2" stroke-dasharray="5 5" fill="none"/>'+
   text(280,211,"Substrate concentration",16,600)+
   '<text x="23" y="118" transform="rotate(-90 23 118)" fill="#344958" font-family="system-ui" font-size="15" font-weight="600" text-anchor="middle">Initial rate</text>'+
   text(350,34,"Plateau",15,700,palettes.orange)+text(240,236,"Fixed enzyme concentration",15,500)+text(240,258,"Schematic, not experimental data",15,500),
   270)
 },
 dna:{
  label:"Semi-conservative DNA replication",
  compact:true,
  caption:"Each daughter DNA molecule contains one original template strand and one newly synthesised strand.",
  image:svg("Before replication there are two original strands. After replication there are two DNA molecules, each with one original and one newly made strand.",
   text(140,24,"Parent DNA",18,700)+
   '<path d="M130 43V104M150 43V104" stroke="'+palettes.blue+'" stroke-width="8" stroke-linecap="round"/>'+
   '<path d="M130 54h20M130 72h20M130 90h20" stroke="#a8b8bf" stroke-width="2"/>'+
   arrow(122,116,80,149)+arrow(158,116,200,149)+text(140,174,"Two daughter molecules",18,700)+
   '<path d="M60 188V250M220 188V250" stroke="'+palettes.blue+'" stroke-width="8" stroke-linecap="round"/>'+
   '<path d="M80 188V250M200 188V250" stroke="'+palettes.orange+'" stroke-width="2"/><path d="M80 188V250M200 188V250" stroke="'+palettes.orange+'" stroke-width="8" stroke-dasharray="8 6"/>'+
   '<path d="M60 200h20M60 218h20M60 236h20M200 200h20M200 218h20M200 236h20" stroke="#a8b8bf" stroke-width="2"/>'+
   '<path d="M58 280h27" stroke="'+palettes.blue+'" stroke-width="6"/>'+text(96,286,"Original strand",17,600,"#344958","start")+
   '<path d="M58 311h27" stroke="'+palettes.orange+'" stroke-width="2"/><path d="M58 311h27" stroke="'+palettes.orange+'" stroke-width="6" stroke-dasharray="8 6"/>'+text(96,317,"New strand",17,600,"#344958","start"),
   335,280)
 },
 expression:{
  label:"Gene expression in eukaryotes",
  caption:"A DNA template is transcribed into pre-mRNA, introns are removed to make mature mRNA, and ribosomes translate its codons.",
  image:svg("Eukaryotic gene expression: DNA is transcribed to pre-mRNA, which is spliced to mRNA, which is translated to a polypeptide.",
   box(10,55,102,57,"#e9effb")+box(135,55,102,57,"#e7f5ee")+box(260,55,102,57,"#f8ebf8")+box(385,55,85,57,"#fff0df")+
   text(61,89,"DNA",19,800)+text(186,89,"pre-mRNA",15,700)+text(311,89,"mRNA",19,800)+text(427,89,"Protein",16,700)+
   arrow(115,82,132,82)+arrow(240,82,257,82)+arrow(365,82,382,82)+
   text(125,40,"Transcription",15,500)+text(250,133,"Splicing",15,500)+text(389,40,"Translation",15,500)+
   text(235,177,"Eukaryotic cells: RNA processing occurs before translation.",15,500),
   201)
 },
 photosynthesis:{
  label:"Two stages of photosynthesis",
  caption:"Light-dependent reactions generate ATP and reduced NADP; these support carbon fixation in the Calvin cycle.",
  image:svg("Light and water support light-dependent reactions in the thylakoid membranes, generating oxygen, ATP, and reduced NADP. ATP and reduced NADP support the Calvin cycle in the stroma where carbon dioxide is fixed.",
   box(16,65,198,88,"#e4f1fa")+box(266,65,198,88,"#e9f4e4")+
   text(115,90,"Light-dependent",18,700)+text(115,113,"reactions",18,700)+text(115,138,"Thylakoid membranes",15,500)+
   text(365,92,"Calvin cycle",18,700)+text(365,117,"Stroma",15,500)+
   arrow(218,104,263,104)+text(240,27,"ATP +",15,600)+text(240,47,"reduced NADP",15,600)+
   text(113,47,"Light + H₂O in",15,600)+text(365,47,"CO₂ in",15,600)+
   text(113,186,"O₂ released",15,600,palettes.blue)+text(365,186,"Triose phosphate produced",15,600,palettes.teal),
   209)
 },
 respiration:{
  label:"Stages of aerobic respiration",
  caption:"Glycolysis occurs in the cytoplasm. The link reaction and Krebs cycle occur in the mitochondrial matrix; oxidative phosphorylation takes place at the inner membrane.",
  image:svg("Simplified sequence: glycolysis in cytoplasm, then link reaction and Krebs cycle in mitochondrial matrix, then oxidative phosphorylation at inner mitochondrial membrane.",
   box(11,55,141,91,"#eef3ff")+box(169,55,141,91,"#e7f5ee")+box(327,55,141,91,"#fff0df")+
   text(81,83,"Glycolysis",17,700)+text(81,110,"Cytoplasm",15,500)+
   text(239,79,"Link + Krebs",16,700)+text(239,106,"Matrix",15,500)+
   text(397,77,"Oxidative",16,700)+text(397,99,"phosphorylation",15,700)+text(397,124,"Inner membrane",15,500)+
   arrow(154,100,166,100)+arrow(312,100,324,100)+
   text(240,176,"O₂ is the final electron acceptor",15,500)+text(240,198,"in the electron transport chain.",15,500),
   212)
 },
 heart:{
  label:"The cardiac cycle",
  caption:"Atrial systole tops up ventricular filling; ventricular systole ejects blood. Ventricular diastole allows the ventricles to relax and fill. Atrial and ventricular relaxation overlap.",
  image:svg("Simplified cardiac-cycle sequence: atrial systole tops up ventricular filling; ventricular systole ejects blood; ventricular diastole allows ventricles to relax and fill. Atria and ventricles do not share identical contraction phases.",
   box(8,54,148,95,"#e6f3f0")+box(166,54,148,95,"#fce8eb")+box(324,54,148,95,"#ecedfa")+
   text(82,77,"Atrial",17,700)+text(82,97,"systole",17,700)+text(82,123,"Atria contract",15,500)+
   text(240,77,"Ventricular",17,700)+text(240,97,"systole",17,700)+text(240,123,"Blood ejected",15,500)+
   text(398,77,"Ventricular",16,700)+text(398,97,"diastole",16,700)+text(398,121,"Relax + fill",15,500)+
   text(240,184,"Valve opening depends on pressure differences.",15,600),
   205)
 },
 heartAnatomy:{
  label:"Heart chambers and septum",
  caption:"This is a front view, so the right side of the heart is on your left. The right side sends blood towards the lungs and the left side towards the body. The septum keeps the two sides apart: the interatrial septum between the atria and the interventricular septum between the ventricles.",
  image:svg("Front view of the heart, so its right side is on the left of the picture. Two atria sit above two ventricles. The interatrial septum is the wall between the atria and the interventricular septum is the wall between the ventricles.",
   '<g transform="translate(-20.5 -42) scale(1.8)"><path d="M45 122C54 119 76 120 112 120S191 124 219 134C241 146 250 171 248 205C255 245 226 285 180 320C103 298 39 248 45 199C36 165 40 130 45 122Z" fill="#eab9a4" stroke="#a35d24" stroke-width="2"/><g stroke="#a35d24" stroke-width="1"><path d="M58 135H135V190H57C50 171 51 144 58 135Z" fill="#dbe7f3"/><path d="M150 137H214C231 147 237 166 235 190H150Z" fill="#f6d6d6"/><path d="M55 208H137L139 279C97 260 66 236 55 208Z" fill="#dbe7f3"/><path d="M155 208H233C235 238 216 270 179 297C167 273 158 239 155 208Z" fill="#f6d6d6"/></g></g><text x="151" y="247" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">right</text><text x="151" y="269" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">atrium</text><text x="319" y="247" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">left</text><text x="319" y="269" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">atrium</text><text x="158" y="372" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">right</text><text x="158" y="394" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">ventricle</text><text x="330" y="372" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">left</text><text x="330" y="394" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#233e4c" text-anchor="middle">ventricle</text><text x="236" y="100" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">interatrial septum</text><path d="M236 108V232" stroke="#111" stroke-width="1.3" fill="none"/><text x="150" y="570" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">interventricular septum</text><path d="M190 550L256 470" stroke="#111" stroke-width="1.3" fill="none"/>',590)
 },
 systems:{
  label:"Organ systems work together",
  caption:"Respiratory exchange, digestive absorption and renal regulation are linked through blood circulation. This is a systems overview, not an anatomical illustration.",
  image:svg("Three organ systems are shown at the top: respiratory system exchanging oxygen and carbon dioxide, digestive system absorbing digested nutrients, and kidneys controlling water, ions, and waste. Lines connect each to the circulatory system below because blood transport links their functions.",
   box(9,33,146,89,"#e5f1fc")+box(167,33,146,89,"#f0ebf9")+box(325,33,146,89,"#e9f3ea")+
   text(82,59,"Respiratory",16,700)+text(82,79,"O₂ in / CO₂ out",15,500)+
   text(240,59,"Digestive",16,700)+text(240,79,"Nutrients",15,500)+
   text(398,59,"Renal",16,700)+text(398,79,"Water and waste",15,500)+
   '<path d="M82 122L190 168M240 122V161M398 122L290 168" stroke="#6c8795" stroke-width="3" fill="none" stroke-linecap="round"/>'+
   box(145,166,190,78,"#fff0df")+text(240,193,"Circulatory",18,700)+text(240,216,"Blood transport",15,600)+
   text(240,267,"Interacting functions, not separate isolated organs",15,500),
   285)
 },
 alveolus:{
  label:"From an alveolus to the blood",
  caption:"At the gas exchange surface, oxygen moves from alveolar air into the blood and carbon dioxide moves the other way. The diagram shows one alveolus and one nearby capillary.",
  image:svg("An alveolar air space lies beside a blood capillary. The gas exchange barrier is thin. Oxygen moves from air into blood and carbon dioxide moves from blood into air.",
   '<rect x="28" y="22" width="424" height="113" rx="22" fill="#e1f2f8" stroke="#5691a7" stroke-width="2"/>'+
   '<rect x="28" y="152" width="424" height="79" rx="22" fill="#fbe3e4" stroke="#ac6672" stroke-width="2"/>'+
   '<path d="M41 144H439" stroke="#6e828d" stroke-width="3" stroke-dasharray="7 4"/>'+
   text(240,53,"Air inside the alveolus",18,700)+text(240,204,"Blood in the capillary",18,700)+
   text(145,101,"Oxygen",16,650)+arrow(168,112,168,177,palettes.teal)+
   text(339,101,"Carbon dioxide",16,650)+arrow(316,177,316,110,palettes.purple),
   252)
 },
 reflex:{
  label:"Reflex arc",
  caption:"A reflex response follows a defined pathway from receptor to effector. Sensory and motor neurones communicate through the CNS.",
  image:svg("Reflex arc: stimulus detected by receptor; sensory neurone sends impulses into CNS where synaptic processing occurs; motor neurone carries impulses to effector.",
   box(12,52,100,76,"#edf3ff")+box(135,52,100,76,"#e7f4ef")+box(258,52,100,76,"#f2eafa")+box(381,52,87,76,"#fff0df")+
   text(62,81,"Receptor",16,700)+text(62,104,"detects",15,500)+
   text(185,76,"Sensory",16,700)+text(185,96,"neurone",16,700)+
   text(308,76,"CNS",16,700)+text(308,101,"synapse(s)",15,500)+
   text(424,77,"Motor",15,700)+text(424,99,"neurone",15,700)+
   arrow(114,89,132,89)+arrow(237,89,255,89)+arrow(360,89,378,89)+
   text(240,161,"Motor neurone then activates",15,600)+text(240,183,"an effector (muscle or gland).",15,600),
   203)
 },
 vaccines:{
  label:"Vaccination and immune memory",
  caption:"Different vaccines present antigens or instructions for producing them. The ensuing adaptive immune response can form memory cells.",
  image:svg("Vaccine antigen or genetic instructions lead to specific immune activation and memory B and T cells; later exposure may provoke a faster response.",
   box(12,55,137,83,"#e9f1fd")+box(171,55,137,83,"#e6f4ee")+box(330,55,138,83,"#f1ebfa")+
   text(80,81,"Vaccine",18,700)+text(80,105,"antigen /",15,500)+text(80,125,"instructions",15,500)+
   text(239,82,"Adaptive",17,700)+text(239,104,"response",17,700)+
   text(399,82,"Memory B",16,700)+text(399,103,"and T cells",16,700)+
   arrow(151,94,168,94)+arrow(310,94,327,94)+
   text(240,177,"Later exposure may trigger",15,600)+text(240,199,"a faster, specific response.",15,600),
   215)
 },
 reproduction:{
  label:"Female reproductive anatomy (schematic)",
  caption:"The oviducts open near the ovaries. The cervix is the lower part of the uterus, with a canal that opens into the vagina.",
  image:svg("Frontal section. The uterus opens into the central cervical canal. The cervix projects into the upper vagina. An oviduct curves from either side of the uterus as one continuous tube, open into the uterus at one end and ending in a fringed opening near an ovary at the other.",
   '<path d="M190 86C169 66 126 60 92 78M290 86C311 66 354 60 389 78" stroke="#aa617e" stroke-width="13" stroke-linecap="butt" fill="none"/>'+
   '<path d="M190 86C169 66 126 60 92 78M290 86C311 66 354 60 389 78" stroke="#fff3f7" stroke-width="5" stroke-linecap="butt" fill="none"/>'+
   '<path d="M93 72L82 65M92 78L80 79M93 84L83 92M388 72L399 65M389 78L401 79M388 84L398 92" stroke="#aa617e" stroke-width="3.5" stroke-linecap="round" fill="none"/>'+
   '<ellipse cx="77" cy="105" rx="20" ry="14" fill="#e9adcb" stroke="#a85d7e" stroke-width="3"/><ellipse cx="403" cy="105" rx="20" ry="14" fill="#e9adcb" stroke="#a85d7e" stroke-width="3"/>'+
   '<path d="M216 183Q190 192 202 223L207 274H273L278 223Q290 192 264 183Z" fill="#edc4d5" stroke="#a35a78" stroke-width="3"/>'+
   '<path d="M220 197Q200 193 214 220Q222 244 223 274H257Q258 244 266 220Q280 193 260 197Z" fill="#fff9fc" stroke="#bf7b99" stroke-width="2"/>'+
   '<path d="M183 82Q240 51 297 82Q305 114 271 164Q260 180 262 201Q271 227 247 230H233Q209 227 218 201Q220 180 209 164Q175 114 183 82Z" fill="#f2bfd1" stroke="#98476c" stroke-width="3.5"/>'+
   '<path d="M218 176Q240 183 262 176L262 201Q271 227 247 230H233Q209 227 218 201Z" fill="#de96b6" stroke="#aa5b81" stroke-width="2"/>'+
   '<path d="M191 85Q240 79 289 85Q263 110 251 145Q244 168 244 188Q247 203 243 216L248 229H232L237 216Q233 203 236 188Q236 168 229 145Q217 110 191 85Z" fill="#fff9fc" stroke="#ad6080" stroke-width="1.8"/>'+
   '<text x="45" y="40" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">ovary</text><path d="M51 48L72 93" stroke="#111" stroke-width="1.3" fill="none"/><text x="385" y="36" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">oviduct</text><path d="M372 45L349 70" stroke="#111" stroke-width="1.3" fill="none"/><text x="240" y="114" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#233e4c" text-anchor="middle">uterus</text><text x="350" y="190" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">cervix</text><path d="M314 184L265 190" stroke="#111" stroke-width="1.3" fill="none"/><text x="82" y="210" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">cervical canal</text><path d="M154 204L238 203" stroke="#111" stroke-width="1.3" fill="none"/><text x="350" y="251" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#233e4c" text-anchor="middle">vagina</text><path d="M314 245L271 243" stroke="#111" stroke-width="1.3" fill="none"/>',
   290)
 }
};
var simulations={
 kinetics:{name:"Enzyme kinetics",href:"/teaching/simulations/enzyme-kinetics/"},
 inhibition:{name:"Enzyme inhibition",href:"/teaching/simulations/enzyme-inhibition/"},
 fractionation:{name:"Cell fractionation simulation",href:"/teaching/simulations/cell-fractionation/"},
 molecular:{name:"Molecular biology simulation (opens on DNA replication; select a process)",href:"/teaching/simulations/molecular-biology/"},
 molTranscription:{name:"Transcription in the molecular biology simulation",href:"/teaching/simulations/molecular-biology/?tab=transcription"},
 molSplicing:{name:"Splicing in the molecular biology simulation",href:"/teaching/simulations/molecular-biology/?tab=splicing"},
 molTranslation:{name:"Translation in the molecular biology simulation",href:"/teaching/simulations/molecular-biology/?tab=translation"},
 mutY12:{name:"Gene mutations simulation",href:"/teaching/simulations/gene-expression-mutation/?tab=mutation&year=12"},
 mut13:{name:"Gene mutations simulation",href:"/teaching/simulations/gene-expression-mutation/"},
 cancerSim:{name:"Cancer simulation",href:"/teaching/simulations/gene-expression-mutation/?tab=cancer"},
 pcr:{name:"Polymerase chain reaction (PCR) simulation",href:"/teaching/simulations/gene-technologies/"},
 gel:{name:"Gel electrophoresis and genetic fingerprinting simulation",href:"/teaching/simulations/gene-technologies/?tab=gel"},
 rec:{name:"Recombinant DNA simulation",href:"/teaching/simulations/gene-technologies/?tab=rec"},
 probe:{name:"DNA probes and genetic screening simulation",href:"/teaching/simulations/gene-technologies/?tab=probe"},
 bioenergetics:{name:"Bioenergetics",href:"/teaching/simulations/bioenergetics/"},
 bioLdr:{name:"Light-dependent reaction in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#ldr"},
 bioCalvin:{name:"Calvin cycle in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#calvin"},
 bioGlycolysis:{name:"Glycolysis in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#glycolysis"},
 bioLink:{name:"Link reaction in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#link"},
 bioKrebs:{name:"Krebs cycle in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#krebs"},
 bioOxphos:{name:"Oxidative phosphorylation in the bioenergetics simulation",href:"/teaching/simulations/bioenergetics/#oxphos"},
 cardiac:{name:"Cardiac cycle",href:"/teaching/simulations/cardiac-cycle/"}
};
var curated={
 "a1/monopoly":{diagram:"condensation"},
 "a1/enzymes":{diagram:"enzyme",links:["kinetics"]},
 "a1/enzfactors":{diagram:"enzyme",links:["kinetics","inhibition"]},
 "a1/enzfactors2":{diagram:"enzyme",links:["inhibition"]},
 "a1/replication":{diagram:"dna",links:["molecular"]},
 "a2/fract":{links:["fractionation"]},
 "a2/osmosis":{diagram:"osmosis"},
 "a2/membrane":{diagram:"osmosis"},
 "a4/transcription":{diagram:"expression",links:["molTranscription","molSplicing"]},
 "a4/translation":{diagram:"expression",links:["molTranslation"]},
 "a4/mutation":{links:["mutY12"]},
 "a8/mut8":{links:["mut13"]},
 "a8/cancer":{links:["cancerSim"]},
 "a8/fragments":{links:["pcr"]},
 "a8/fingerprint":{links:["gel"]},
 "a8/invivo":{links:["rec"]},
 "a8/probes":{links:["probe"]},
 "a5/lightdep":{diagram:"photosynthesis",links:["bioLdr"]},
 "a5/calvin":{diagram:"photosynthesis",links:["bioCalvin"]},
 "a5/chemios":{diagram:"chemiosmosis",links:["bioLdr","bioOxphos"]},
 "a5/glycolysis":{diagram:"respiration",links:["bioGlycolysis"]},
 "a5/krebs":{diagram:"respiration",links:["bioLink","bioKrebs"]},
 "a5/oxphos":{diagram:"chemiosmosis",links:["bioOxphos"]},
 "a3/heart":{diagram:"heart",links:["cardiac"]},
 "a6/heartrate":{diagram:"heart",links:["cardiac"]},
 "a6/hrcontrol":{links:["cardiac"]},
 "a6/reflex":{diagram:"reflex"},
 "a6/glucose":{diagram:"glucose"},
 "a2/vaccines":{diagram:"vaccines"},
 "f170/1.1.2":{microscope:true},
 "f170/1.1.5":{diagram:"dna",links:["molecular"]},
 "f170/1.1.4":{diagram:"osmosis"},
 "f170/3.1.1":{diagram:"glucose"},
 "f170/1.2.1":{diagram:"organisation"},
 "f170/2.1.2":{diagram:"heartAnatomy",links:["cardiac"]},
 "f170/2.1.3":{diagram:"alveolus",check:["What if there is less alveolar surface area?","If other conditions are the same, less surface is available for diffusion at one time. Gas exchange can therefore be slower."]},
 "f170/2.2.1":{diagram:"systems"},
 "f170/3.2.1":{sequence:"reflex"},
 "f170/3.3.1":{diagram:"reproduction",outside:true},
 "f171/1.2.1.hiatus":{diagram:"hiatus"},
 "f171/a3":{diagram:"vaccines"},
 "f171/3.2.2":{diagram:"vaccines"},
 "f172/a1":{diagram:"dna"},
 "f175/a1":{}
};
const reflexSequence = `<details class="kc-visual-check">
 <summary>Trace a withdrawal reflex</summary>
 <science-sequence kind="reflex"></science-sequence>
 <details class="kc-visual-check">
  <summary>Predict what happens if the motor neurone fails to carry the impulse</summary>
  <p>The receptor and sensory neurone can still send a signal towards the spinal cord. The effector muscle would receive no impulse along this route, so this pathway would fail to trigger the withdrawal.</p>
 </details>
</details>`;

const microscopeFigure = (worked = false) => `<figure class="micrograph-single${worked ? " hb-worked-micrograph" : ""}">
  <div class="micrograph-measurement">
   <img src="/assets/micrographs/human-erythrocytes.jpg" width="386" height="404" loading="lazy" alt="Micrograph of fluorescently stained human red blood cells with a white scale bar at the lower right.">
   <svg viewBox="0 0 386 404" aria-hidden="true">
    <g class="hb-cell-length">
     <path d="M250 159H298M250 154v10m48-10v10" fill="none" stroke="#161c1b" stroke-width="4"/>
     <path d="M250 159H298M250 154v10m48-10v10" fill="none" stroke="#ffed9a" stroke-width="2"/>
    </g>
    ${worked ? '<rect class="hb-bar-length" x="240" y="356" width="130" height="22" rx="3" fill="none" stroke="#ffed9a" stroke-width="3"/>' : ""}
   </svg>
  </div>
  <figcaption>${worked ? "Marked width of one cell and the 20 µm scale bar at lower right." : ""}<small class="micrograph-credit"><a href="https://commons.wikimedia.org/wiki/File:Sedimented_red_blood_cells.jpg">MDougM</a> · public domain · measurement marks added</small></figcaption>
 </figure>`;
const microscopePractice = `<details class="kc-visual-check">
 <summary>Estimate the size of a red blood cell</summary>
 <p>Compare the marked width of one human red blood cell with the white <strong>20 µm scale bar</strong>. Estimate its actual width.</p>
 ${microscopeFigure()}
 <details class="kc-visual-check">
  <summary>Use measured lengths</summary>
  <p>On the original image, the marked cell width is 48 pixels and the scale bar is 122 pixels.</p>
 </details>
 <details class="kc-visual-check">
  <summary>Check the calculation</summary>
  <p>The marked width is about 0.4 times the white bar: 0.4 × 20 µm ≈ 8 µm. Both lengths change by the same factor when you resize the image, so the ratio stays the same.</p>
 </details>
</details>`;

const humanPractice = {
 "f170/1.2.2":"airway", "f170/2.1.3":"breathing", "f170/2.2.2":"breathing",
 "f171/a2":"cast", "f171/2.1":"cast", "f171/a3":"antibody",
 "f171/a4":["cuff","screening"], "f171/4.2.2":"cuff", "f171/4.2.1":"screening",
 "f170/3.1.1":"thermoregulation", "f170/3.3.2":"cycle"
};
const videos = {
 dna: {
  title:"Semi-conservative DNA replication", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=QNZmc5aJgSI",
  watch:"Track an original DNA strand. What is the other strand in each new DNA molecule?",
  answer:"Each new DNA molecule contains one original strand and one newly synthesised strand."
 },
 alveoli: {
  title:"Ventilation and gas exchange", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=Wyer9wvaxmM",
  watch:"Focus on the alveolus. Which features shorten the diffusion distance and keep the oxygen gradient steep?",
  answer:"The alveolar and capillary walls are thin. Ventilation and blood flow maintain a difference in oxygen concentration across them."
 },
 heart: {
  title:"The cardiac cycle", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=2iimVfz1RYI",
  watch:"Follow the ventricular pressure trace. What pressure difference opens the aortic valve?",
  answer:"The aortic valve opens when left ventricular pressure rises above aortic pressure."
 },
 bloodFlow: {
  title:"Blood flow through the heart", creator:"HHMI BioInteractive", url:"https://www.biointeractive.org/classroom-resources/heart-function",
  watch:"Trace blood from the right ventricle until it returns to the heart. Which chamber receives it?",
  answer:"It travels to the lungs in the pulmonary arteries, returns in the pulmonary veins and enters the left atrium."
 },
 phloem: {
  title:"Sucrose translocation", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=JmyD6G0tyXU",
  watch:"Trace what changes at the source after sucrose is loaded. What makes the sap flow towards the sink?",
  answer:"Sucrose loading lowers the water potential in the phloem. Water enters by osmosis, raising hydrostatic pressure. The pressure difference drives mass flow towards the sink."
 },
 light: {
  title:"The light-dependent reaction", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=vLcKRiE6sHE",
  watch:"Follow the electrons released when water is split. Which electrons do they replace, and what gas is released?",
  answer:"They replace electrons lost from photosystem II. Splitting water also releases oxygen and protons."
 },
 calvin: {
  title:"The Calvin cycle", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=KM61NKYvphQ",
  watch:"Find where carbon dioxide joins RuBP. Which two products of the light-dependent reaction help convert GP into triose phosphate?",
  answer:"ATP and reduced NADP are used to convert glycerate 3-phosphate into triose phosphate."
 },
 respiration: {
  title:"Oxidative phosphorylation", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=gh1GybbRcRU",
  watch:"Trace a proton from the intermembrane space back into the mitochondrial matrix. Which protein does it pass through?",
  answer:"The proton moves down its electrochemical gradient through ATP synthase, supplying energy to make ATP."
 },
 synapse: {
  title:"Synaptic transmission", creator:"Miss Estruch", url:"https://www.youtube.com/watch?v=DVqHoZTZedw&t=1872s",
  watch:"Watch the synapse section from 31:12 to 36:45. Which ion entering the presynaptic ending triggers neurotransmitter release?",
  answer:"Calcium ions enter through voltage-gated channels, causing vesicles to fuse with the presynaptic membrane."
 }
};

const videoByConcept = {
 "a1/replication":"dna",
 "a3/lungs":"alveoli",
 "a3/heart":"heart",
 "a3/phloem":"phloem",
 "a5/lightdep":"light",
 "a5/calvin":"calvin",
 "a5/oxphos":"respiration",
 "a6/synapse":"synapse",
 "f170/1.1.5":"dna",
 "f170/2.1.2":"bloodFlow",
 "f170/2.1.3":"alveoli"
};

function videoPractice(video) {
 return '<details class="kc-visual-check kc-video"><summary>Video · '+video.title+'</summary>'+
  '<p>'+video.watch+'</p>'+
  '<p><a href="'+video.url+'" target="_blank" rel="noopener noreferrer">Watch '+video.title+' · '+video.creator+' (new tab)</a></p>'+
  '<details class="kc-visual-check"><summary>Check your answer</summary><p>'+video.answer+'</p></details></details>';
}

const alevelPractice = {synapse:"synapse",phloem:"phloem",kidney:"nephron",muscle:"sarcomere",sliding:"sarcomere",sliding2:"sarcomere"};
let addedPracticeAssets = false;

function render(course,id,worked){
 var item=curated[course+"/"+id];
 var video=videos[videoByConcept[course+"/"+id]];
 var practice=humanPractice[course+"/"+id] || (/^a[1-8]$/.test(course) ? alevelPractice[id] : "");
 if(!item&&!practice&&!video)return "";
 item=item||{};
 if(practice&&!addedPracticeAssets&&/^a[1-8]$/.test(course)&&window.customElements&&!document.querySelector('script[src="/assets/diagram-practice.js"]')){
  const css=document.createElement("link"),script=document.createElement("script");
  css.rel="stylesheet";
  css.href="/assets/diagram-practice.css";
  script.type="module";
  script.src="/assets/diagram-practice.js";
  document.head.append(css,script);
  addedPracticeAssets=true;
 }
 var html='<aside class="kc-catchup-extra" aria-label="Visual explanations and related practice">';
 if(item.diagram){
  var d=diagrams[item.diagram];
  html+='<figure class="kc-visual"'+(course==="f170"&&item.diagram==="glucose"?' data-hb-assessment-sensitive':'')+'><div class="kc-visual-heading"><span class="kc-visual-icon" aria-hidden="true">◈</span><strong>'+d.label+'</strong></div><div class="kc-visual-art'+(d.compact?' kc-visual-art-compact':'')+'"'+'>'+d.image+'</div><figcaption>'+d.caption+'</figcaption></figure>';
 }
 if(item.sequence==="reflex")html+=reflexSequence;
 if(item.microscope)html+=worked?microscopeFigure(true):microscopePractice;
 if(item.check)html+='<details class="kc-visual-check"><summary>'+item.check[0]+'</summary><p>'+item.check[1]+'</p></details>';
 if(item.outside)html+='<details class="kc-visual-check"><summary>Compare with a real tissue section</summary><p>Open the ovary slides. Find a follicle and describe one feature that makes it recognisable. Return to the drawing to locate the tissue in the whole system.</p><p><a href="https://histologyguide.com/slidebox/18-female-reproductive-system.html" target="_blank" rel="noopener noreferrer">Open the virtual slides at Histology Guide (opens in a new tab)</a></p></details>';
 if(item.links&&item.links.length){
  html+='<div class="kc-simulation-links"><p>Explore this idea in a simulation</p><div class="kc-simulation-actions">';
  item.links.forEach(function(key){
   var sim=simulations[key];
   if(sim)html+='<a href="'+sim.href+'" target="_blank" rel="noopener noreferrer" class="kc-simulation-link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h11v11M19 5 6 18M5 9V5h6M5 14v5h5"/></svg>'+sim.name+'<span class="kc-visually-hidden"> (opens in a new tab)</span></a>';
  });
  html+='</div><small>The simulation opens in a new tab, so you can return to this key idea.</small></div>';
 }
 if(practice)for(const topic of [practice].flat())html+='<diagram-practice topic="'+topic+'"></diagram-practice>';
 if(video)html+=videoPractice(video);
 return html+'</aside>';
}
window.KeystoneCatchupVisuals={render:render,has:function(course,id){return !!curated[course+"/"+id];}};
})();
