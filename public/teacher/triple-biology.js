// Retrieval Questions: Triple-only topics, AQA GCSE Biology (8461).
// Shown only when a teacher chooses Triple for Years 9 to 11. Tiers follow the specification: HT = Higher tier only.
// Wrong answers to watch for draw on AQA's reports on the examination (Papers 1 and 2, 2018 to 2023) where a report covers the point.
"use strict";
{
 // Each question: [purpose, format, level, tier, question, answer, wrong answer to watch for, why, also accept]
 const UNITS={
  cell:{name:"Triple · Cell biology",y:9,years:[9,10,11],after:"b1"},
  inf:{name:"Triple · Infection and response",y:10,years:[10,11],after:"inf"},
  homeo:{name:"Triple · Homeostasis and response",y:11,years:[11],after:"b7"},
  inh:{name:"Triple · Inheritance, variation and evolution",y:11,years:[11],after:"b7"},
  eco:{name:"Triple · Ecology",y:11,years:[11],after:"b7"}
 };
 const add=(k,unit,name,needs,connect,card,rows)=>{
  const u=UNITS[unit];
  LESSONS.push({k,y:u.y,unit:u.name,name,sci:"Biology",today:true,triple:true,after:u.after,connect});
  NEEDS[k]=needs; RETEACH[k]=card; RT_DEFAULT[k]=k;
  rows.forEach(([ty,f,lv,t,q,a,w,why,acc],i)=>{
   const x={id:k+"_"+(i+1),l:k,ty,f,m:f==="who"?"q":"b",lv,t,idea:k+i,q,a};
   if(w)x.w=w; if(why)x.why=why; if(acc)x.acc=acc; QS.push(x);
  });
  for(const y of u.years)TODAY[y].push(k);
 };
 const steps=(...s)=>({t:"steps",steps:s});

 // ---------- Cell biology ----------
 add("tb-culture","cell","Culturing microorganisms",["b1"],
  "Today: how to grow bacteria without contamination, and how to compare antiseptics and antibiotics using clear zones.",
  {key:"Aseptic technique keeps unwanted microorganisms out. A clear zone shows where bacteria did not grow.",vis:steps("Sterilise the Petri dish and agar before use","Pass the inoculating loop through a flame","Spread the bacteria, then add the discs","Secure the lid with tape and store upside down","Incubate at a maximum of 25 °C","Area of a clear zone = πr²"),say:"For each step, ask: which microorganisms does this keep out, or keep in?",slip:"Pupils write “sterilise the equipment” without saying what, how or why."},[
  ["R","short",1,"F","What is the name of the simple cell division used by bacteria?","Binary fission","Mitosis – bacteria have no nucleus, so they do not divide by mitosis."],
  ["R","short",1,"F","Give two ways to grow bacteria in a laboratory.","In nutrient broth solution; as colonies on an agar gel plate"],
  ["R","short",2,"F","What is the maximum temperature for incubating cultures in a school laboratory?","25 °C","37 °C – the temperature used in hospital laboratories."],
  ["C","short",2,"F","Why are school cultures not incubated at 37 °C?","37 °C is human body temperature; bacteria that harm humans grow well at it","“It would kill the bacteria.”","At 25 °C, bacteria that harm humans are less likely to grow."],
  ["C","short",2,"F","Why is an inoculating loop passed through a flame before use?","To kill unwanted microorganisms on the loop","“To clean it” – too vague.","If the loop is not sterilised, other microorganisms get into the culture.","to sterilise it"],
  ["C","short",2,"F","Why is a Petri dish stored upside down?","So condensation does not drip onto the agar","“So the bacteria do not fall out.”"],
  ["A","calc",2,"F","A bacterium divides every 20 minutes. How many bacteria are there after 2 hours, starting with one?","64","12 – counting two for each division instead of doubling.","2 hours = 120 minutes. 120 ÷ 20 = 6 divisions. 2⁶ = 64."],
  ["A","calc",2,"F","A clear zone has a diameter of 20 mm. Calculate its area. Use π = 3.14.","314 mm²","1256 mm² – using the diameter instead of the radius.","r = 20 ÷ 2 = 10 mm. Area = πr² = 3.14 × 10² = 314 mm²."],
  ["A","calc",3,"HT","One bacterium divides every 30 minutes for 5 hours. How many bacteria are there? Give your answer in standard form to 2 significant figures.","1.0 × 10³","1024 – correct number, but not in standard form.","5 hours = 10 divisions. 2¹⁰ = 1024 = 1.0 × 10³ to 2 significant figures."]
 ]);

 // ---------- Infection and response ----------
 add("tb-mono","inf","Making monoclonal antibodies",["inf"],
  "Today: how scientists make large amounts of one identical antibody.",
  {key:"Lymphocytes make the antibody. Tumour cells keep dividing. A hybridoma does both.",vis:steps("Mouse lymphocytes are stimulated to make one antibody","Lymphocytes are combined with a tumour cell","This makes a hybridoma cell","A single hybridoma is cloned","The antibody is collected and purified"),say:"Ask what each cell can do alone, then what the hybridoma can do.",slip:"Pupils say the antibody or the lymphocyte is cloned. It is the hybridoma."},[
  ["R","short",1,"HT","What are monoclonal antibodies produced from?","A single clone of cells"],
  ["R","short",2,"HT","Which two types of cell are combined to make a hybridoma?","Mouse lymphocytes; tumour cells","Red blood cells, or any white blood cell."],
  ["R","short",2,"HT","Which cell is cloned to make monoclonal antibodies?","The hybridoma cell","The lymphocyte or the antibody – a common error in the exam."],
  ["C","short",2,"HT","Why is a lymphocyte combined with a tumour cell?","The lymphocyte makes the antibody; the tumour cell divides rapidly; the hybridoma can do both","“To cure the tumour.”"],
  ["C","error",2,"HT","Find the error: “A monoclonal antibody can bind to many different antigens.”","many different antigens → one binding site on one protein antigen","Pupils think one antibody works on every pathogen.","This is why one can be used to target a specific chemical or cell."],
  ["C","short",3,"HT","Why do all the cells from one hybridoma make the same antibody?","They are clones; they are genetically identical"],
  ["A","short",3,"HT","Put in order: purify the antibody, clone the hybridoma, stimulate mouse lymphocytes, combine with tumour cells.","1. Stimulate mouse lymphocytes; 2. combine with tumour cells; 3. clone the hybridoma; 4. purify the antibody","Cloning placed before the cells are combined."]
 ]);
 add("tb-monouse","inf","Uses of monoclonal antibodies",["tb-mono","inf"],
  "Today: how one specific antibody can find a hormone, a pathogen or a cancer cell.",
  {key:"The antibody finds and binds to its target. What is attached to it does the job.",vis:steps("Pregnancy test: binds to a hormone in urine","Laboratory: measures hormones or detects pathogens","Research: a fluorescent dye shows where a molecule is","Cancer: carries a drug or radioactive substance to the cancer cells"),say:"Ask two questions: what does it bind to, and what is attached to it?",slip:"Pupils explain how the antibody is made when the question asks how it is used."},[
  ["R","short",1,"HT","Name one use of monoclonal antibodies in diagnosis.","Pregnancy tests"],
  ["R","short",2,"HT","What is attached to a monoclonal antibody to locate a molecule in a cell or tissue?","A fluorescent dye"],
  ["R","short",2,"HT","What can be attached to a monoclonal antibody to treat cancer?","Any one: a radioactive substance; a toxic drug; a chemical that stops cells growing and dividing"],
  ["C","short",3,"HT","How do monoclonal antibodies treat cancer without harming other cells?","They bind only to antigens on cancer cells; so the drug is delivered only to cancer cells","“The antibody kills the cancer” – it carries the substance that does."],
  ["C","short",2,"HT","Why are monoclonal antibodies not used as widely as scientists hoped?","They cause more side effects than expected","“They do not work.”"],
  ["C","tf",2,"HT","True or false: a pregnancy test detects the baby’s cells. Correct it if false.","False – it detects a hormone in urine","True – pupils do not name the hormone as the target."],
  ["A","short",3,"HT","A test for a pathogen uses a monoclonal antibody. Why does it not give a positive result for other pathogens?","The antibody is specific; it binds only to the antigen on that pathogen","“It only fits” – say what binds to what.","Different pathogens have different antigens."]
 ]);
 add("tb-plantdis","inf","Plant diseases and mineral deficiencies",["inf","bio"],
  "Today: what makes plants unhealthy, and how to work out the cause.",
  {key:"Nitrate is needed to make protein for growth. Magnesium is needed to make chlorophyll.",vis:steps("No nitrate → less protein → stunted growth","No magnesium → less chlorophyll → yellow leaves (chlorosis)","Virus: tobacco mosaic virus","Fungus: rose black spot","Insects: aphids"),say:"Ask: is it a pathogen, an insect or a missing ion?",slip:"Pupils say chlorosis is caught from other plants. It is caused by a lack of magnesium."},[
  ["R","short",1,"F","What do plants need nitrate ions for?","To make proteins (for growth)","To make chlorophyll – that is magnesium."],
  ["R","short",1,"F","What do plants need magnesium ions for?","To make chlorophyll"],
  ["R","short",2,"F","What type of pathogen causes rose black spot?","A fungus","A virus or a bacterium."],
  ["R","short",2,"F","Name an insect that infests plants.","Aphids","","","greenfly"],
  ["C","short",2,"F","What causes chlorosis?","A lack of magnesium ions","“A lack of chlorophyll” or “a lack of light” – neither gains the mark.","Without magnesium, the plant cannot make enough chlorophyll, so leaves turn yellow."],
  ["C","error",2,"F","Find the error: “Chlorosis spreads from plant to plant.”","It does not spread – it is caused by a lack of magnesium ions","Pupils think every plant disease is caught.","No pathogen is involved."],
  ["A","short",3,"F","Why does a plant with too few nitrate ions have stunted growth?","It cannot make enough protein; so it cannot make enough new cells","“Nitrate is food for the plant.”"],
  ["R","short",2,"HT","Give three signs of plant disease.","Any three: stunted growth; spots on leaves; decay (rot); growths; malformed stems or leaves; discolouration; pests"],
  ["C","short",3,"HT","Give three ways to identify a plant disease.","Use a gardening manual or website; take the infected plant to a laboratory; use a testing kit with monoclonal antibodies"]
 ]);
 add("tb-plantdef","inf","Plant defences",["inf","b1"],
  "Today: how plants keep out pathogens and put off animals that eat them.",
  {key:"Plants defend themselves in three ways: physical, chemical and mechanical.",vis:steps("Physical: cellulose cell walls, waxy cuticle, bark","Chemical: antibacterial chemicals, poisons","Mechanical: thorns, hairs, drooping leaves, mimicry"),say:"Physical defences keep microorganisms out. Mechanical defences put animals off.",slip:"Pupils name a defence but do not say what it stops or how."},[
  ["R","short",1,"F","Name two physical defences that stop microorganisms getting into a plant.","Any two: cellulose cell walls; tough waxy cuticle; layers of dead cells (bark)","Thorns – these put off animals, not microorganisms."],
  ["R","short",1,"F","Name two chemical defences of plants.","Antibacterial chemicals; poisons"],
  ["R","short",2,"F","Name two mechanical defences of plants.","Any two: thorns; hairs; leaves that droop or curl when touched; mimicry"],
  ["C","short",2,"F","How do poisons help a plant to survive?","They deter herbivores; so less of the plant is eaten"],
  ["C","tf",2,"F","True or false: bark is a chemical defence. Correct it if false.","False – it is a physical defence","True.","Bark is layers of dead cells around the stem. They fall off, taking pathogens with them."],
  ["C","short",2,"F","How does the waxy cuticle protect a leaf from pathogens?","It is a tough barrier; so microorganisms cannot get in","“It stops water loss” – true, but not a defence against pathogens."],
  ["A","short",3,"F","Some leaves fold up when an insect lands. How does this protect the plant?","The insect falls off or is put off; so it does not eat the leaf"],
  ["A","short",3,"F","A harmless plant looks like a stinging nettle. How does this help it?","Animals mistake it for a nettle; so they do not eat it","“It stings them.”","This is mimicry."]
 ]);

 // ---------- Homeostasis and response ----------
 add("tb-brain","homeo","The brain",["b1","b2"],
  "Today: which parts of the brain do which jobs.",
  {key:"Different regions of the brain do different jobs.",vis:steps("Cerebral cortex: consciousness, intelligence, memory and language","Cerebellum: coordinates muscle activity and balance","Medulla: unconscious activities such as heart rate and breathing"),say:"Medulla: must keep going, even when you are asleep.",slip:"Pupils swap the cerebellum and the cerebral cortex."},[
  ["R","short",1,"F","What is the brain made of?","Billions of interconnected neurones"],
  ["R","short",1,"F","Which part of the brain controls memory and language?","The cerebral cortex","The cerebellum."],
  ["R","short",1,"F","Which part of the brain controls balance?","The cerebellum","The cerebral cortex."],
  ["R","short",2,"F","Name two activities controlled by the medulla.","Heart rate; breathing rate"],
  ["C","who",2,"F","Who is right? Ama: “The medulla works when you are asleep.” Ben: “The medulla only works when you are awake.”","Ama – it controls unconscious activities such as breathing","","Unconscious here means without thinking about it."],
  ["A","short",2,"F","After a head injury, a person cannot balance. Which part of the brain is damaged?","The cerebellum"],
  ["A","short",3,"F","Why can damage to the medulla be fatal?","It controls breathing and heart rate; these could stop"],
  ["R","short",2,"HT","Give three ways scientists have mapped regions of the brain to functions.","Studying patients with brain damage; electrically stimulating parts of the brain; MRI scanning","X-rays."],
  ["C","short",3,"HT","Why is it difficult to treat brain damage?","The brain is complex and delicate; treatment can damage other regions"]
 ]);
 add("tb-eye","homeo","The eye: focusing and light",["tb-brain","b1"],
  "Today: how the eye changes for bright light, dim light, and near and distant objects.",
  {key:"Iris muscles change the pupil. Ciliary muscles change the lens.",vis:steps("Near object: ciliary muscles contract","Suspensory ligaments loosen","Lens gets thicker and refracts light more","Distant object: all three are the opposite"),say:"Start with the ciliary muscles every time, then ligaments, then lens.",slip:"Pupils mix up iris muscles with ciliary muscles."},[
  ["R","short",1,"F","Which part of the eye contains cells sensitive to light?","The retina","The lens or the pupil."],
  ["R","short",1,"F","What does the optic nerve do?","Carries impulses from the retina to the brain","“Carries light to the brain.”"],
  ["R","short",2,"F","What is accommodation?","Changing the shape of the lens to focus on near or distant objects","Changing the size of the pupil."],
  ["R","short",2,"F","Which part of the eye controls the size of the pupil?","The iris","The ciliary muscles."],
  ["C","short",2,"F","What happens to the pupil in bright light, and why?","It gets smaller; so less light enters the eye; this protects the retina"],
  ["C","short",3,"F","How does the eye focus on a near object?","Ciliary muscles contract; suspensory ligaments loosen; the lens gets thicker; it refracts light rays more strongly","“The lens gets more concave” or “larger”.","","lens gets rounder, fatter or more convex"],
  ["C","error",2,"F","Find the error: “To focus on a distant object, the ciliary muscles contract.”","contract → relax","Pupils learn the near object only.","The ligaments are then pulled tight and the lens is pulled thin."],
  ["A","short",3,"F","You look up from your phone to a distant tree. What happens to the lens, and to how much it refracts light?","The lens gets thinner; it refracts light only slightly","“More light is reflected.”"]
 ]);
 add("tb-sight","homeo","Short sight and long sight",["tb-eye"],
  "Today: what goes wrong in short sight and long sight, and how lenses correct it.",
  {key:"The light must be focused on the retina. Each defect focuses it in the wrong place.",vis:steps("Short sight (myopia): focused in front of the retina","Corrected with a concave lens","Long sight (hyperopia): focused behind the retina","Corrected with a convex lens"),say:"Short sight: light stops short of the retina.",slip:"Pupils swap concave and convex."},[
  ["R","short",1,"F","What is the scientific name for short sight?","Myopia","Hyperopia."],
  ["R","short",1,"F","What is the scientific name for long sight?","Hyperopia","Myopia."],
  ["R","short",2,"F","Which type of lens corrects short sight?","A concave lens","Convex."],
  ["R","short",2,"F","Give two treatments for short or long sight, other than glasses.","Any two: contact lenses; laser surgery on the cornea; a replacement lens in the eye"],
  ["C","short",2,"F","In short sight, where are light rays from a distant object focused?","In front of the retina","Behind the retina, or on the lens."],
  ["C","who",2,"F","Who is right? Cy: “A short-sighted person sees near objects clearly.” Di: “A short-sighted person sees distant objects clearly.”","Cy – distant objects are blurred","","The name tells you which objects are clear."],
  ["A","short",3,"F","A person can read a road sign but not a book. Name the defect and the lens needed.","Long sight (hyperopia); a convex lens"],
  ["A","short",3,"F","How does a concave lens correct short sight?","It spreads out the light rays before they enter the eye; so they focus on the retina","“It makes things bigger.”"]
 ]);
 add("tb-temp","homeo","Control of body temperature",["tb-brain","b2"],
  "Today: how the body keeps its temperature close to 37 °C.",
  {key:"The thermoregulatory centre in the brain monitors blood temperature and sends nerve impulses to the skin and muscles.",vis:steps("Too hot: blood vessels dilate, sweat is produced","More energy is transferred to the surroundings","Too cold: blood vessels constrict, sweating stops, muscles shiver","Less energy is transferred; respiration releases more"),say:"Vessels get wider or narrower. They never move.",slip:"Pupils say blood vessels move closer to the skin, or that hormones carry the signal."},[
  ["R","short",1,"F","Which part of the brain controls body temperature?","The thermoregulatory centre"],
  ["R","short",1,"F","Give two changes in the skin when body temperature is too high.","Blood vessels dilate; sweat is produced"],
  ["R","short",2,"F","Give three changes when body temperature is too low.","Blood vessels constrict; sweating stops; muscles contract (shivering)"],
  ["R","short",2,"F","Receptors in the thermoregulatory centre are sensitive to the temperature of what?","The blood","The air or the skin – the skin has its own receptors."],
  ["C","error",2,"F","Find the error: “When you are hot, blood vessels move closer to the skin.”","move closer to the skin → dilate (get wider)","Pupils think the vessels move – examiners report this often.","More blood then flows near the surface."],
  ["C","tf",2,"F","True or false: hormones carry the signal from the thermoregulatory centre to the sweat glands. Correct it if false.","False – nerve impulses carry it","True – examiners call this a common misconception."],
  ["C","short",3,"HT","How does shivering raise body temperature?","Muscles contract; this needs respiration; respiration transfers energy to warm the body","“Moving makes heat” – name respiration."],
  ["A","short",3,"HT","How does sweating lower body temperature?","Water in sweat evaporates; energy is transferred from the skin to the environment","“Sweat is cold.”"]
 ]);
 add("tb-kidney","homeo","Water balance and the kidneys",["b1","b2"],
  "Today: how the kidneys keep the balance of water and ions right.",
  {key:"Kidneys filter the blood, then reabsorb what the body needs. The rest is urine.",vis:steps("Filter: small molecules leave the blood","Reabsorb: all the glucose, some ions, some water","Excrete: urea, excess ions and excess water in urine"),say:"Filter, reabsorb, excrete – in that order.",slip:"Pupils write absorption instead of reabsorption, or put the three stages in the wrong order."},[
  ["R","short",1,"F","Name three things removed from the body in urine.","Excess water; excess ions; urea","Glucose – a healthy kidney reabsorbs all of it."],
  ["R","short",1,"F","How is water lost from the lungs?","When we breathe out (exhalation)"],
  ["R","short",2,"F","Which three substances are lost in sweat?","Water; ions; urea"],
  ["R","short",2,"F","Name three substances that the kidneys reabsorb into the blood.","Glucose; some ions; some water","Urea."],
  ["C","short",2,"F","What happens to body cells if the blood is too dilute?","Water moves into the cells by osmosis; they do not function efficiently","“Water moves out.”","Too much water in cells is as harmful as too little."],
  ["C","short",3,"F","Why is there no glucose in the urine of a healthy person?","Glucose is filtered out of the blood; then all of it is reabsorbed","“Glucose is not filtered.”"],
  ["A","short",3,"F","On a hot day, a person sweats more but drinks the same amount. What happens to their urine?","There is less urine; it is more concentrated"],
  ["R","short",2,"HT","Where are excess amino acids broken down, and what is this called?","In the liver; deamination","In the kidneys – most students chose this in one exam paper."],
  ["C","short",3,"HT","Why is ammonia converted to urea?","Ammonia is toxic; urea can be excreted safely"]
 ]);
 add("tb-kidfail","homeo","Kidney failure and ADH",["tb-kidney","b1"],
  "Today: how dialysis and transplants treat kidney failure.",
  {key:"In dialysis, urea diffuses out of the blood because the dialysis fluid has none.",vis:steps("Blood flows past a partially permeable membrane","Dialysis fluid flows on the other side","Urea: high in blood, none in fluid → diffuses out","Glucose: the same in both → no net loss"),say:"Compare the two sides for each substance.",slip:"Pupils say the machine filters or sucks out urea. It leaves by diffusion."},[
  ["R","short",1,"F","Give two treatments for kidney failure.","Dialysis; a kidney transplant"],
  ["R","short",2,"F","By which process does urea leave the blood during dialysis?","Diffusion","Active transport or osmosis."],
  ["C","short",2,"F","Why does fresh dialysis fluid contain no urea?","To keep a concentration gradient; so urea diffuses out of the blood"],
  ["C","short",3,"F","Why does dialysis fluid contain the same concentration of glucose as healthy blood?","So there is no net movement of glucose; the patient does not lose glucose","“To feed the patient.”"],
  ["C","short",2,"F","Give one advantage and one disadvantage of a transplant compared with dialysis.","Advantage: no regular dialysis sessions; disadvantage: the kidney may be rejected","Not saying which treatment the point is about.","","risks of surgery, taking immunosuppressants, or waiting for a donor"],
  ["A","short",3,"F","Dialysis patients must limit the protein they eat. Why?","Excess amino acids are made into urea; urea builds up in the blood between sessions"],
  ["R","short",2,"HT","Which gland releases ADH?","The pituitary gland","The kidney or the adrenal gland."],
  ["C","short",3,"HT","How does more ADH change the kidney tubules?","They become more permeable to water; more water is reabsorbed into the blood","“Absorbed” – the word needed is reabsorbed."],
  ["A","short",3,"HT","A person drinks a lot of water. What happens to their ADH and their urine?","Less ADH is released; less water is reabsorbed; a large volume of dilute urine is made","Describing what ADH does without saying it falls."]
 ]);
 add("tb-tropism","homeo","Plant hormones and tropisms",["b1","bio"],
  "Today: why shoots grow towards light and roots grow down.",
  {key:"Auxin spreads unevenly, so one side grows faster and the plant bends.",vis:steps("Light comes from one side","More auxin on the shaded side of the shoot","Shaded side grows more","Shoot bends towards the light"),say:"Ask in order: where is the auxin, what does it do, which way does it bend?",slip:"Pupils say the side facing the light grows more. It is the shaded side."},[
  ["R","short",1,"F","What is a plant’s growth response to light called?","Phototropism","“Tropism” alone is not enough."],
  ["R","short",1,"F","What is a plant’s growth response to gravity called?","Gravitropism","","","geotropism"],
  ["R","short",1,"F","Name the hormone that controls tropisms.","Auxin"],
  ["C","short",2,"F","Light shines on one side of a shoot. Which side grows more?","The shaded side","The side facing the light – a common exam error.","There is more auxin on the shaded side."],
  ["C","who",2,"F","Who is right? Eve: “Auxin makes shoots and roots grow faster.” Fin: “Auxin makes shoots grow faster but slows root growth.”","Fin – it has opposite effects in shoots and roots"],
  ["A","short",3,"F","A seedling is laid on its side. Why does its root bend downwards?","Auxin collects on the lower side; it slows growth there; the upper side grows faster"],
  ["A","short",3,"F","In a seedling experiment, light is the independent variable. Name two control variables.","Any two: temperature; volume of water; type of seed; number of seeds","Light – it is the variable being changed."],
  ["R","short",2,"HT","What do gibberellins do in a seed?","Start germination"],
  ["R","short",2,"HT","Which plant hormone controls fruit ripening?","Ethene","Auxin."]
 ]);
 add("tb-planthorm","homeo","Uses of plant hormones",["tb-tropism"],
  "Today: how growers use plant hormones.",
  {key:"Three hormones, three sets of uses: auxins, ethene and gibberellins.",vis:steps("Auxins: weedkillers, rooting powders, tissue culture","Ethene: controls ripening in storage and transport","Gibberellins: end seed dormancy, promote flowering, increase fruit size"),say:"Cover the uses and ask pupils to give them from the hormone name.",slip:"Pupils swap ethene and gibberellins."},[
  ["R","short",1,"HT","Give two uses of auxins.","Any two: weedkillers; rooting powders; promoting growth in tissue culture"],
  ["R","short",1,"HT","What is ethene used for in the food industry?","To control the ripening of fruit during storage and transport"],
  ["R","short",2,"HT","Give three uses of gibberellins.","End seed dormancy; promote flowering; increase fruit size"],
  ["C","short",2,"HT","Why are bananas picked unripe and treated with ethene later?","Unripe fruit is less easily damaged in transport; ethene ripens it when it is needed"],
  ["C","error",2,"HT","Find the error: “A gardener dips cuttings in gibberellin to help roots grow.”","gibberellin → auxin","Pupils swap the hormones.","Rooting powders contain auxins."],
  ["A","short",3,"HT","A weedkiller kills the broad-leaved plants in a field. How could this reduce biodiversity?","There are fewer plant species; animals that feed on them lose food","“It pollutes the field.”"],
  ["A","short",3,"HT","A grower wants all the seeds to germinate at the same time. Which hormone should they use, and why?","Gibberellins; they end seed dormancy"]
 ]);

 // ---------- Inheritance, variation and evolution ----------
 add("tb-sexasex","inh","Sexual and asexual reproduction",["b1"],
  "Today: when each type of reproduction is an advantage.",
  {key:"Sexual reproduction gives variation. Asexual reproduction is fast and gives identical offspring.",vis:steps("Sexual: two parents, variation","Helps some survive if the environment changes","Asexual: one parent, no mate needed","Fast, many identical offspring when conditions are good"),say:"Ask: are conditions changing or staying good?",slip:"Pupils say sexual reproduction is always better."},[
  ["R","short",1,"F","How many parents are needed for asexual reproduction?","One"],
  ["R","short",1,"F","Which type of reproduction produces variation in the offspring?","Sexual reproduction"],
  ["R","short",2,"F","Give two advantages of asexual reproduction.","Any two: only one parent is needed; no time or energy is spent finding a mate; it is faster; many identical offspring when conditions are good"],
  ["R","short",2,"F","Where does the malaria parasite reproduce asexually, and where sexually?","Asexually in the human host; sexually in the mosquito","The two swapped."],
  ["C","short",2,"F","Why is variation an advantage if the environment changes?","Some offspring may be better adapted; they survive and reproduce","“They adapt to it” – individuals do not change their genes."],
  ["C","tf",2,"F","True or false: offspring made by asexual reproduction are all different. Correct it if false.","False – they are genetically identical","True."],
  ["A","short",3,"F","Strawberry plants reproduce using seeds and runners. Which offspring are identical to the parent, and why?","Those from runners; asexual reproduction, so there is only one parent","Those from seeds."],
  ["A","short",3,"F","A field of potatoes all came from one plant. Why could one new disease kill them all?","They are genetically identical; none may be resistant to the disease"]
 ]);
 add("tb-dna","inh","DNA structure and protein synthesis",["b1","b2"],
  "Today: what DNA is made of, and how its bases code for a protein.",
  {key:"DNA is a polymer of nucleotides. Three bases code for one amino acid.",vis:steps("Nucleotide = sugar + phosphate + base","Four bases: A, C, G and T","Three bases → one amino acid","Order of bases → order of amino acids → protein"),say:"Point to each part and ask for its name: sugar, phosphate, base.",slip:"Pupils call the bases amino acids or proteins."},[
  ["R","short",1,"F","Name the three parts of a nucleotide.","Sugar; phosphate; base","Amino acid."],
  ["R","short",1,"F","Give the letters of the four bases in DNA.","A, C, G and T"],
  ["R","short",1,"F","How many bases code for one amino acid?","Three","One, or four."],
  ["C","short",2,"F","Why is DNA called a polymer?","It is made of many repeating nucleotide units","“It has a double helix.”"],
  ["C","error",2,"F","Find the error: “A, C, G and T are the four amino acids in DNA.”","amino acids → bases","A common exam error: bases called amino acids, proteins or nucleotides."],
  ["A","calc",2,"F","A section of DNA codes for 50 amino acids. How many bases is that?","150","50, or 17 – dividing by 3 instead of multiplying.","50 × 3 = 150."],
  ["A","short",3,"F","Why does changing the order of the bases change the protein?","The order of bases controls the order of amino acids; a different order makes a different protein"],
  ["R","short",2,"HT","Which bases pair together in DNA?","C with G; A with T"],
  ["C","short",2,"HT","Where are proteins made, and what do carrier molecules do there?","On ribosomes; they bring specific amino acids in the correct order","In the nucleus."],
  ["A","short",3,"HT","A mutation changes the shape of an enzyme’s active site. What is the effect?","The substrate no longer fits; the enzyme does not work","“The enzyme dies” or “is denatured”."]
 ]);
 add("tb-clone","inh","Cloning",["tb-sexasex","b1"],
  "Today: four ways to make genetically identical plants and animals.",
  {key:"A clone is genetically identical to the organism that gave the nucleus or the cells.",vis:steps("Remove the nucleus from an unfertilised egg cell","Insert the nucleus from an adult body cell","An electric shock makes the egg cell divide","Embryo of the right size goes into the womb"),say:"Ask: whose DNA is in the nucleus? That is the animal the clone matches.",slip:"Pupils think the clone matches the egg donor or the surrogate mother."},[
  ["R","short",1,"F","Name two ways to clone plants.","Cuttings; tissue culture"],
  ["R","short",1,"F","Name two ways to clone animals.","Embryo transplants; adult cell cloning"],
  ["R","short",2,"F","In adult cell cloning, what makes the egg cell start to divide?","An electric shock","A sperm cell."],
  ["R","short",2,"F","What is grown in plant tissue culture?","Small groups of cells from part of a plant","“Tissue” – say cells."],
  ["C","short",2,"F","In embryo transplants, why are the cells split apart before they become specialised?","Each can then develop into a whole embryo"],
  ["C","who",2,"F","A nucleus from sheep A goes into an egg cell from sheep B. Sheep C gives birth. Who is right? Gus: “The lamb is a clone of A.” Hana: “The lamb is a clone of C.”","Gus – the genetic information came from the nucleus of A"],
  ["A","short",3,"F","Give one benefit and one risk of cloning a herd of cows.","Benefit: all have the same useful characteristic; risk: one disease could kill them all","","There is little variation, so none may be resistant."],
  ["A","short",3,"F","Why is tissue culture useful for a rare plant?","Many identical plants can be made from a few cells; so the species can be preserved"]
 ]);
 add("tb-darwin","inh","Darwin and the theory of evolution",["tb-sexasex"],
  "Today: how Darwin explained evolution, and why his theory was accepted slowly.",
  {key:"Individuals best suited to the environment survive, breed and pass on their characteristics.",vis:steps("Individuals of a species vary","Those best suited are more likely to survive","They breed","Their characteristics are passed on"),say:"Ask what is there first: the variation. The environment then selects.",slip:"Pupils say an individual changes itself to suit the environment."},[
  ["R","short",1,"F","Name the book Darwin published in 1859.","On the Origin of Species"],
  ["R","short",1,"F","What did Lamarck think could be inherited?","Changes that happen to an organism during its lifetime"],
  ["R","short",2,"F","What evidence did Darwin use for his theory?","Observations on a round-the-world expedition; years of experiments; new knowledge of geology and fossils"],
  ["C","short",2,"F","Give three reasons why Darwin’s theory was only gradually accepted.","It challenged the idea that God made all living things; there was not enough evidence; the mechanism of inheritance was not known"],
  ["C","error",2,"F","Find the error: “Giraffes stretched to reach leaves, so their calves were born with longer necks.”","A stretched neck is not passed on – giraffes born with longer necks survived and bred","Pupils agree with Lamarck."],
  ["C","who",2,"F","Who is right? Isla: “An individual evolves when its environment changes.” Jay: “A species evolves over many generations.”","Jay – evolution happens to a species, not to an individual"],
  ["A","short",3,"F","A bodybuilder has large muscles from training. Will this be inherited by their children? Give a reason.","No; training does not change the genes passed on"]
 ]);
 add("tb-speciation","inh","Wallace and speciation",["tb-darwin"],
  "Today: how one species can become two.",
  {key:"Separated populations are selected differently until they cannot interbreed to give fertile offspring.",vis:steps("A population is separated","There is variation in each group","Different characteristics are an advantage in each place","Those individuals survive and breed","In time the groups cannot interbreed to give fertile offspring"),say:"Start with separation. End with fertile offspring.",slip:"Pupils stop at “they look different”."},[
  ["R","short",1,"F","Who published joint writings with Darwin in 1858?","Alfred Russel Wallace"],
  ["R","short",2,"F","Give two things Wallace is best known for studying.","Warning colouration in animals; speciation"],
  ["R","short",2,"F","What is speciation?","The formation of a new species"],
  ["C","short",2,"F","How do scientists know that two populations are now different species?","They cannot interbreed to produce fertile offspring","“They look different.” or “They cannot breed” – fertile is needed."],
  ["C","short",3,"F","Why do two separated populations become different?","The environments are different; different characteristics are an advantage in each; so different alleles are passed on"],
  ["C","tf",2,"F","True or false: a horse and a donkey are the same species because they can produce a mule. Correct it if false. (Mules are infertile.)","False – the offspring are not fertile, so they are different species","True – pupils forget the word fertile."],
  ["A","short",3,"F","A river splits a population of beetles. Describe how two species could form.","The groups are separated; each has variation; different characteristics are selected on each side; in time they cannot interbreed to produce fertile offspring"]
 ]);
 add("tb-mendel","inh","Mendel and the understanding of genetics",["tb-dna"],
  "Today: how ideas about inheritance changed as new evidence was found.",
  {key:"Mendel’s units are now called genes, and they are on chromosomes.",vis:steps("Mid-19th century: Mendel’s units","Late 19th century: chromosomes seen in cell division","Early 20th century: units found to be on chromosomes","Mid-20th century: structure of DNA worked out"),say:"Ask what scientists knew at each date, and what they did not.",slip:"Pupils say Mendel discovered DNA or genes."},[
  ["R","short",1,"F","Which plants did Mendel use in his experiments?","Pea plants"],
  ["R","short",1,"F","What do we now call Mendel’s inherited units?","Genes","Chromosomes."],
  ["R","short",2,"F","What did scientists observe about chromosomes in the late 19th century?","How they behave during cell division"],
  ["C","short",2,"F","Why was Mendel’s work not recognised until after his death?","Chromosomes and genes had not been discovered; so nobody could explain his units","“Nobody liked him” or “he was a monk”."],
  ["C","tf",2,"F","True or false: Mendel discovered the structure of DNA. Correct it if false.","False – it was worked out in the mid-20th century, after his death","True."],
  ["C","short",3,"F","Why did scientists decide that Mendel’s units are on chromosomes?","Chromosomes and units behave in similar ways"],
  ["A","short",3,"F","Put in order: structure of DNA worked out, Mendel’s units, chromosomes seen in cell division.","1. Mendel’s units; 2. chromosomes seen in cell division; 3. structure of DNA worked out"]
 ]);

 // ---------- Ecology ----------
 add("tb-trophic","eco","Trophic levels and pyramids of biomass",["b7"],
  "Today: how to describe each level of a food chain, and draw the biomass at each one.",
  {key:"Trophic level 1 is always the producer. It goes at the bottom of the pyramid.",vis:steps("Level 1: producers (plants and algae)","Level 2: primary consumers (herbivores)","Level 3: secondary consumers","Level 4: tertiary consumers"),say:"Consumer number is always one less than the trophic level.",slip:"Pupils think “primary” means the top animal."},[
  ["R","short",1,"F","Which organisms are at trophic level 1?","Producers (plants and algae)"],
  ["R","short",1,"F","What is an apex predator?","A carnivore with no predators"],
  ["R","short",2,"F","How do decomposers break down dead matter?","They secrete enzymes; they absorb the small soluble food molecules","“They eat it.”"],
  ["R","short",2,"F","What does the width of each bar in a pyramid of biomass show?","The biomass at that trophic level","The number of organisms."],
  ["C","short",2,"F","Grass → rabbit → fox. Which is the primary consumer?","The rabbit","The fox – pupils think primary means top."],
  ["C","error",2,"F","Find the error: “A secondary consumer is at trophic level 2.”","level 2 → level 3","Pupils match “secondary” to 2.","Level 1 is the producer, so the primary consumer is at level 2."],
  ["A","short",3,"F","Biomass: seaweed 800 g, limpets 80 g, crabs 8 g. What scale would you use for bars on a grid 40 squares wide, and how wide is the limpet bar?","1 square = 20 g; 4 squares","Bars drawn without a scale."]
 ]);
 add("tb-biomass","eco","Transfer of biomass",["tb-trophic","bio"],
  "Today: why only about 10% of biomass reaches the next trophic level.",
  {key:"Only about 10% of biomass is transferred. The rest is lost in faeces, respiration and urine.",vis:steps("Not all of the food is eaten","Some is not absorbed: egested as faeces","Some glucose is used in respiration: carbon dioxide and water","Some is lost as urea and water in urine","Efficiency = biomass transferred ÷ biomass available × 100%"),say:"Follow one mouthful of food and ask where each part goes.",slip:"Pupils divide the lower level by the higher one."},[
  ["R","short",1,"F","About what percentage of biomass is transferred to the next trophic level?","About 10%","1% – this is the light energy producers use."],
  ["R","short",2,"F","About what percentage of the light energy that reaches producers is used in photosynthesis?","About 1%","10%."],
  ["R","short",2,"F","Give three ways biomass is lost between trophic levels.","Egested as faeces; carbon dioxide and water from respiration; urea and water in urine","“Lost as heat” – biomass is material, not energy."],
  ["C","short",2,"F","Why is not all the food an animal eats absorbed?","Some cannot be digested; so it is egested as faeces"],
  ["A","calc",2,"F","Plants have 500 kg of biomass. Caterpillars eating them gain 45 kg. Calculate the efficiency of the transfer.","9%","1111% – dividing the wrong way round.","45 ÷ 500 × 100% = 9%."],
  ["A","short",3,"F","Why are there usually fewer than five trophic levels in a food chain?","Biomass is lost at each level; there is too little left to support another level"],
  ["C","short",3,"F","Why are there usually fewer predators than prey?","Only some biomass is transferred to the next level; so it supports fewer animals"]
 ]);
 add("tb-foodsec","eco","Food security and farming",["tb-biomass"],
  "Today: what threatens our food supply, and how farmers increase food production.",
  {key:"Food security means having enough food to feed a population.",vis:steps("Limit movement → muscles respire less","Keep animals warm → less respiration to keep warm","So more biomass is used for growth","High-protein food also increases growth"),say:"Link every farming method back to respiration.",slip:"Pupils say warm animals “save energy” without naming respiration."},[
  ["R","short",1,"F","What is food security?","Having enough food to feed a population","Keeping food safe to eat."],
  ["R","short",2,"F","Give three threats to food security.","Any three: increasing birth rate; changing diets; new pests and pathogens; environmental changes such as failed rains; cost of farming; conflicts"],
  ["R","short",2,"F","Give two ways farmers reduce energy transfer from farm animals.","Limit their movement; control the temperature of their surroundings"],
  ["C","short",3,"F","How does keeping animals warm increase meat production?","They respire less to keep warm; so more biomass is used for growth","“They are happier.”"],
  ["C","short",2,"F","Why are some farm animals fed high-protein food?","To increase growth"],
  ["C","short",2,"F","Give one ethical objection to keeping animals in small pens.","They cannot behave naturally","“It costs a lot” – that is not ethical."],
  ["A","short",3,"F","Why does eating plants instead of beef feed more people from the same land?","There are fewer trophic levels; so less biomass is lost"]
 ]);
 add("tb-sustain","eco","Sustainable fisheries and biotechnology",["tb-foodsec"],
  "Today: how to keep fish stocks high enough, and how microorganisms can make food and medicine.",
  {key:"Fish stocks must stay high enough for breeding to continue.",vis:steps("Quotas limit how many fish are caught","Bigger mesh lets young fish escape","The fish left can breed","So the stock is maintained"),say:"Finish every fishing answer with: so they can breed.",slip:"Pupils say fewer fish are caught, but not that the rest must breed."},[
  ["R","short",1,"F","Give two ways to conserve fish stocks.","Control net size; introduce fishing quotas"],
  ["R","short",1,"F","Which fungus is used to make mycoprotein?","Fusarium"],
  ["R","short",2,"F","What does Fusarium need to make mycoprotein?","Glucose syrup; aerobic conditions (oxygen)"],
  ["R","short",2,"F","Name a medicine made by genetically modified bacteria.","Human insulin"],
  ["C","short",2,"F","How does a net with larger holes help fish stocks?","Young fish escape; they grow and breed","“Fewer fish are caught” – say why this keeps the stock up."],
  ["C","who",2,"F","Who is right? Kim: “A quota limits how many fish can be caught.” Lee: “A quota limits how many fish a person can buy.”","Kim – so enough fish are left to breed"],
  ["A","short",3,"F","How could golden rice improve people’s health?","It has improved nutritional value; so it can help people whose diet lacks a nutrient","","Golden rice is genetically modified."]
 ]);
 add("tb-decay","eco","Decomposition",["b7","b2"],
  "Today: what makes dead material decay faster or more slowly.",
  {key:"Decay is faster when it is warm and moist with plenty of oxygen.",vis:steps("Warm: enzymes work faster","Moist: microorganisms can digest and absorb food","Oxygen: aerobic respiration","Too hot: enzymes are denatured, so decay slows"),say:"For each factor, say what it does for the microorganisms.",slip:"Pupils say microorganisms “eat” dead material, or call worms microorganisms."},[
  ["R","short",1,"F","Name three factors that affect the rate of decay.","Temperature; water; oxygen"],
  ["R","short",1,"F","What do gardeners make from decayed plant material?","Compost (a natural fertiliser)"],
  ["R","short",2,"F","Which gas is produced by anaerobic decay in a biogas generator?","Methane","Carbon dioxide only, or oxygen."],
  ["C","short",2,"F","Why does food decay more slowly in a fridge?","Enzymes in the microorganisms work more slowly; so they digest the food more slowly","“The microorganisms are killed.”"],
  ["C","short",3,"F","Why do gardeners turn over a compost heap?","To let in oxygen; microorganisms can respire aerobically; decay is faster"],
  ["C","error",2,"F","Find the error: “As milk decays, its pH increases.”","increases → decreases","Seen in the exam even when the data showed a fall.","Fats in the milk are broken down to fatty acids, so the milk becomes more acidic."],
  ["A","calc",2,"F","The pH of milk falls from 8.6 to 7.1 in 5 minutes. Calculate the rate of change of pH.","0.3 per minute","1.5 – the change, not the rate.","8.6 − 7.1 = 1.5. 1.5 ÷ 5 = 0.3 per minute."],
  ["A","short",3,"F","In the milk practical, name the independent variable and the dependent variable.","Independent: temperature; dependent: time taken for the pH to change","Temperature given as the dependent variable."]
 ]);
 add("tb-envchange","eco","Environmental change",["b7"],
  "Today: how a change in the environment changes where species live.",
  {key:"A change in temperature, water or gases can change the distribution of a species.",vis:steps("What changed?","What happened to the species?","Why? Link it to survival, food or breeding"),say:"Distribution means where they are found, not how many there are.",slip:"Pupils give the change but not the reason it affects the species."},[
  ["R","short",1,"HT","What does the distribution of a species mean?","Where the organisms are found","How many there are."],
  ["R","short",2,"HT","Name three environmental changes that can affect the distribution of a species.","Temperature; availability of water; composition of atmospheric gases"],
  ["R","short",2,"HT","Environmental changes can be seasonal or geographic. Give the third cause.","Human interaction"],
  ["C","short",2,"HT","Why do some birds migrate in winter?","It is colder; there is less food; they move to where there is more"],
  ["C","error",3,"HT","Find the error: “More carbon dioxide in the air means animals cannot breathe, so they move away.”","cannot breathe → the climate gets warmer, so conditions no longer suit them","Pupils think rising carbon dioxide makes breathing harder.","The rise in carbon dioxide is small. Its main effect is through global warming."],
  ["A","short",3,"HT","A butterfly from southern England is now found further north. Suggest why.","The climate has become warmer; the north is now warm enough for it to survive and breed"],
  ["A","short",3,"HT","Lichens disappear near a new power station. Suggest why.","It releases sulfur dioxide; lichens cannot survive in polluted air","“Pollution” – name the pollutant."]
 ]);
}
