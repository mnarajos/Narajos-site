/* Photo flashcards: the photo is the clue and one short question follows it. Agreed by the owner on 24 December 2026.
   This file is data only. Rules: docs/flashcard-standard.md, "Photo cards". Check: scripts/check-flashcard-photos.mjs.

   One entry per card: {key, deck, clue, answer, also, photos}
   - key: short, letters and digits only. A student's saved progress uses it, so never change, reuse or delete one.
   - clue: the last sentence is the question; anything before it is the setting. It must need the photo.
   - also: extra accepted answers.
   - photos: one or more keys from PHOTOS. With several, the card shows a different one at each review.
   PHOTOS: key -> [file, width, height, description, credit]
   - description: what can be seen, without naming the answer. Credit: "own", "meade" or
     [title, link, creator, licence, licence link, changes]. It appears with the answer, because a title can name it. */
(function(root){
"use strict";
var BY4="https://creativecommons.org/licenses/by/4.0/",SA4="https://creativecommons.org/licenses/by-sa/4.0/",SA3="https://creativecommons.org/licenses/by-sa/3.0/",COMMONS="https://commons.wikimedia.org/wiki/File:";
var PHOTOS={
 lettuce:["/assets/micrographs/wellcome-lettuce-stoma-sem.webp",640,431,"Electron micrograph of a leaf surface. An oval opening lies between two curved cells.",["Open stoma on a lettuce leaf, Wellcome Collection","https://wellcomecollection.org/works/fdcy7brg","Debbie Marshall","CC BY 4.0",BY4,"resized, WebP"]],
 leafsurface:["/assets/own-photos/stomata-two-on-leaf-surface.webp",960,508,"Light microscope view of a leaf surface. Two small ovals, each with a thin slit in the middle, lie between dark bands.","own"],
 frame:["/assets/contributed-photos/quadrat-counting-on-grass.webp",792,393,"A person points into a square frame, divided by a grid, that lies on grass.","meade"],
 pondweed:["/assets/micrographs/elodea-leaf.webp",1074,800,"Light micrograph of rectangular plant cells with many small green ovals inside them.",["Chloroplasts, microscopic view of Elodea canadensis",COMMONS+"Chloroplasts_-_Microscopic_view_of_Elodea_canadensis.jpg","Juan Carlos Fonseca Mata","CC BY-SA 4.0",SA4,"cropped, WebP"]],
 discs:["/assets/catchup-photos/red-blood-cells-sem-close-up.webp",960,666,"Electron micrograph of disc-shaped cells with a shallow dip in the middle.",["Wellcome Collection","https://wellcomecollection.org/works/dzxq46ey","David Gregory and Debbie Marshall","CC BY 4.0",BY4,"resized, WebP"]],
 lobed:["/assets/micrographs/hb-wbc-neutrophil.webp",300,300,"Stained blood film. The cell in the middle has a purple nucleus with several lobes. Paler cells around it have no nucleus.",["Blood-neutrophil1",COMMONS+"Blood-neutrophil1.jpg","Echinaceapallida","CC BY-SA 4.0",SA4,"cropped, resized, WebP"]],
 horseshoe:["/assets/micrographs/hb-wbc-monocyte.webp",300,300,"Stained blood film. The large cell in the middle has a curved purple nucleus. Paler cells around it have no nucleus.",["Blood-monocyte",COMMONS+"Blood-monocyte.jpg","Echinaceapallida","CC BY-SA 4.0",SA4,"cropped, resized, WebP"]],
 roundnucleus:["/assets/micrographs/hb-wbc-lymphocyte.webp",300,300,"Stained blood film. The cell in the middle has one large, round purple nucleus that nearly fills it. Paler cells around it have no nucleus.",["Blood lymphocyte",COMMONS+"Blood-lymphocyte1.jpg","Echinaceapallida","CC BY-SA 4.0",SA4,"cropped, WebP"]],
 roundnucleus2:["/assets/micrographs/hb-blood-film-lymphocyte.webp",700,460,"Stained blood film. One cell has a dark purple, round nucleus that nearly fills it. Paler cells around it have no nucleus.",["Public Health Image Library","https://phil.cdc.gov/Details.aspx?pid=18862","CDC / Dr. Chandler Ballard","Public domain","https://phil.cdc.gov/Details.aspx?pid=18862","resized, WebP"]],
 hollows:["/assets/catchup-photos/air-sacs-in-a-lung-sem.webp",960,710,"Electron micrograph of many deep, rounded hollows with thin walls between them.",["Wellcome Collection","https://wellcomecollection.org/works/qk73a8yn","David Gregory and Debbie Marshall","CC BY 4.0",BY4,"resized, WebP"]],
 pairs:["/assets/catchup-photos/human-male-chromosomes-in-pairs.webp",960,835,"Dark, banded rods arranged in pairs. The pairs are numbered from 1 to 22, and the last two rods are labelled X and Y.",["Wellcome Collection","https://wellcomecollection.org/works/zd7rdetc","Wessex Reg. Genetics Centre","CC BY 4.0",BY4,"cropped, printed title removed, resized, WebP"]],
 branches:["/assets/catchup-photos/nerve-cell-lucifer-yellow.webp",960,698,"One glowing cell on a black background. Many thin branches spread from its centre and one long, thin fibre runs away from it.",["Wellcome Collection","https://wellcomecollection.org/works/xe8dphau","Richard Wingate","CC BY 4.0",BY4,"cropped, resized, WebP"]],
 seedling:["/assets/catchup-photos/root-hairs-on-seedling.webp",960,618,"A seed with a young root growing from it. The end of the root is covered in fine white threads.",["Limonium sinuatum 2021-02-25 4228",COMMONS+"Limonium_sinuatum_2021-02-25_4228.jpg","Salicyna","CC BY-SA 4.0",SA4,"cropped, resized, WebP"]],
 redwalls:["/assets/own-photos/xylem-cells-thick-red-walls.webp",720,960,"Light micrograph of a plant stem. Large, empty cells with thick red walls lie beside smaller blue-green cells.","own"],
 pencil:["/assets/catchup-photos/pencil-refraction-in-water.webp",750,1000,"A pencil standing in a glass of water. It looks broken at the surface of the water.",["Pencil in glass of water showing refraction",COMMONS+"Pencil_in_glass_of_water_showing_refraction.JPG","Meganbeckett27","CC BY-SA 3.0",SA3,"resized, WebP"]],
 dividing:["/assets/flashcard-photos/dividing-cell.webp",440,424,"A cell with blue chromosomes in two groups that are moving apart, and red fibres at each end.",["Human chromosomes at three stages of mitosis, Wellcome Collection","https://wellcomecollection.org/works/vg5fkerk","Laura Trinkle-Mulcahy","CC BY 4.0",BY4,"cropped to one cell, enlarged, WebP"]],
 folds:["/assets/keyword-pictures/mitochondrion.webp",640,456,"Electron micrograph. A long, rounded organelle with many folded membranes inside it runs across the centre.",["Mitochondria, TEM",COMMONS+"Mitochondria_-_TEM.jpg","Louisa Howard","Public domain",COMMONS+"Mitochondria_-_TEM.jpg","cropped, WebP"]],
 layers:["/assets/flashcard-photos/membranes-around-nucleus.webp",640,452,"Electron micrograph. Many parallel membranes, dotted with small dark particles, lie around a large nucleus.",["Mammalian pancreatic tissue, nuclear pores and rough endoplasmic reticulum",COMMONS+"Mammalian_pancreatic_tissue,_nuclear_pores_and_rough_endoplasmic_reticulum.jpg","Louisa Howard","Public domain",COMMONS+"Mammalian_pancreatic_tissue,_nuclear_pores_and_rough_endoplasmic_reticulum.jpg","cropped, WebP"]],
 swellings:["/assets/catchup-photos/root-nodules-medicago.webp",730,487,"A pale root with seven short, rounded, pink swellings.",["Medicago italica root nodules 2",COMMONS+"Medicago_italica_root_nodules_2.JPG","Ninjatacoshell","CC BY-SA 3.0",SA3,"cropped, WebP"]],
 feltedroots:["/assets/catchup-photos/mycorrhizal-root-tips.webp",600,446,"Short, swollen root tips covered in a pale layer of fungus.",["Mycorrhizal root tips (amanita)",COMMONS+"Mycorrhizal_root_tips_(amanita).jpg","Ellen Larsson","CC BY 2.5","https://creativecommons.org/licenses/by/2.5/","WebP"]],
 windowsill:["/assets/own-photos/succulent-bent-toward-window.webp",960,1280,"A plant in a pot on a windowsill. Its stem curves towards the window.","own"],
 bands:["/assets/micrographs/hb-gel-electrophoresis.webp",720,540,"Six vertical lanes of glowing pink bands on a purple background.",["Gel electrophoresis 2",COMMONS+"Gel_electrophoresis_2.jpg","Mnolf","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/","resized, WebP"]]
};
var CARDS={
 gcse:[
  {key:"chloroplast",deck:"b1",clue:"What are the small green structures inside these plant cells called?",answer:"Chloroplasts",also:["chloroplast"],photos:["pondweed"]},
  {key:"nervecell",deck:"b1",clue:"What type of specialised cell is this?",answer:"Nerve cell",also:["nerve cells","neurone","neurones","neuron","neurons"],photos:["branches"]},
  {key:"roothair",deck:"b1",clue:"This young root looks fuzzy at one end. Which specialised cells cause this?",answer:"Root hair cells",also:["root hair cell","root hairs","root hair"],photos:["seedling"]},
  {key:"chromosome",deck:"b1",clue:"These came from the nucleus of one human cell. What are they called?",answer:"Chromosomes",also:["chromosome"],photos:["pairs"]},
  {key:"stomata",deck:"b2",clue:"This is the surface of a leaf, seen with a microscope. What are openings like this called?",answer:"Stomata",also:["stoma","stomas"],photos:["lettuce","leafsurface"]},
  {key:"redblood",deck:"b2",clue:"What type of blood cell is this?",answer:"Red blood cell",also:["red blood cells","red cell","red cells"],photos:["discs"]},
  {key:"whiteblood",deck:"b2",clue:"Look at the cell with the purple nucleus. What type of blood cell is it?",answer:"White blood cell",also:["white blood cells","white cell","white cells"],photos:["lobed","roundnucleus2","horseshoe"]},
  {key:"alveoli",deck:"b2",clue:"This is lung tissue, seen with an electron microscope. What are the hollows called?",answer:"Alveoli",also:["alveolus","air sacs","air sac"],photos:["hollows"]},
  {key:"xylem",deck:"b2",clue:"Which plant tissue is made of the large, empty cells with red walls?",answer:"Xylem",also:["xylem tissue","xylem vessels","xylem vessel"],photos:["redwalls"]},
  {key:"quadrat",deck:"b7",clue:"What is this piece of equipment called?",answer:"Quadrat",also:["quadrats","a quadrat"],photos:["frame"]},
  {key:"refraction",deck:"p6",clue:"This pencil is straight. Which wave effect makes it look broken?",answer:"Refraction",also:["refraction of light"],photos:["pencil"]}
 ],
 alevel:[
  {key:"mitochond",deck:"a2",clue:"Which organelle runs across the centre of this electron micrograph?",answer:"mitochondrion",also:["mitochondria"],photos:["folds"]},
  {key:"rougher",deck:"a2",clue:"Which organelle forms the parallel membranes around this nucleus?",answer:"rough endoplasmic reticulum",also:["RER","rough ER"],photos:["layers"]},
  {key:"anaphase",deck:"a2",clue:"The chromosomes are blue and the spindle is red. Which stage of mitosis is shown?",answer:"anaphase",also:[],photos:["dividing"]},
  {key:"lymphocyte",deck:"a2",clue:"Look at the cell with the purple nucleus. What type of white blood cell is it?",answer:"lymphocyte",also:["lymphocytes"],photos:["roundnucleus","roundnucleus2"]},
  {key:"phagocyte",deck:"a2",clue:"Look at the cell with the purple nucleus. Is it a phagocyte or a lymphocyte?",answer:"phagocyte",also:["phagocytes","neutrophil","monocyte"],photos:["lobed","horseshoe"]},
  {key:"guardcells",deck:"a3",clue:"This is the surface of a leaf. What are the two curved cells around the opening called?",answer:"guard cells",also:["guard cell"],photos:["lettuce","leafsurface"]},
  {key:"homologous",deck:"a4",clue:"What name is given to the two chromosomes in each numbered pair?",answer:"homologous chromosomes",also:["homologous pair","homologous","homologous pairs"],photos:["pairs"]},
  {key:"rootnodule",deck:"a5",clue:"What are the pink swellings on this root called?",answer:"root nodules",also:["root nodule","nodules","nodule"],photos:["swellings"]},
  {key:"mycorrhiza",deck:"a5",clue:"A fungus is growing on these root tips. What is this association called?",answer:"mycorrhizae",also:["mycorrhiza","mycorrhizas"],photos:["feltedroots"]},
  {key:"phototrop",deck:"a6",clue:"What is the name of the growth response shown by this plant?",answer:"phototropism",also:["positive phototropism"],photos:["windowsill"]},
  {key:"quadrat",deck:"a7",clue:"What is this piece of equipment called?",answer:"quadrat",also:["quadrats","a quadrat"],photos:["frame"]},
  {key:"gel",deck:"a8",clue:"Which technique separated the DNA fragments shown here?",answer:"gel electrophoresis",also:["electrophoresis"],photos:["bands"]}
 ]
};
function cards(course){
 return (CARDS[course]||[]).map(function(c){
  return {key:c.key,deck:c.deck,front:c.clue,back:c.answer,aliases:c.also,photos:c.photos.map(function(k){var p=PHOTOS[k];return {src:p[0],width:p[1],height:p[2],alt:p[3],credit:p[4]};})};
 });
}
root.KeystoneFlashPhotos={cards:cards,PHOTOS:PHOTOS,CARDS:CARDS};
})(window);
