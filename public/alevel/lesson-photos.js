/* Photographs and micrographs in the A-level Learn pages.
 * `placements` puts a photograph in the notes, before the drawn figures of the same
 * note group (key: topic/concept/note group). `stepPhotos` in teaching-data.js puts one
 * in a step of a step-by-step lesson. Files are in /assets/clinical-photos/ unless `dir`
 * says otherwise. `max` limits the width (px) of a tall picture in the notes.
 */
(function () {
 "use strict";
 const photos = {
  "oil-on-vinegar": {
   dir: "own-photos", file: "oil-and-vinegar-layers", width: 394, height: 786, own: true, max: 200,
   alt: "A glass bottle labelled oil and vinegar. A pale yellow layer floats on a dark brown layer, with a sharp line between them.",
   caption: "Oil is made of triglycerides. Vinegar is mostly water. Triglycerides are insoluble in water, so the oil stays as a separate layer."
  },
  "lung-section": {
   dir: "own-photos", file: "lung-section-vessel-bronchiole", width: 960, height: 1280, own: true,
   alt: "A light-microscope view of a stained lung section with many small white spaces separated by thin walls. A marks a wide tube filled with red material and B marks a white tube with a folded lining.",
   caption: "A stained section of lung at low power. The many small white spaces are alveoli. A: a blood vessel, full of blood. B: a bronchiole with a folded lining."
  },
  "xylem-section": {
   dir: "own-photos", file: "xylem-cells-thick-red-walls", width: 720, height: 960, own: true,
   alt: "A light-microscope view of a stem section. Wide, empty cells with thick red walls lie among smaller cells with thin blue-green walls.",
   caption: "Xylem vessels cut across. They are wide and hollow. Their thick walls, stained red here, are strengthened by lignin."
  },
  "cactus": {
   dir: "own-photos", file: "potted-cactus-with-spines", width: 960, height: 960, own: true,
   alt: "A ribbed green cactus in a pot, covered in rows of long pale spines.",
   caption: "A cactus, a xerophyte. Its leaves are spines, which have a small surface area, so less water is lost by transpiration."
  },
  "seedlings-lamp": {
   dir: "own-photos", file: "seedlings-under-purple-lamp", width: 960, height: 1280, own: true, max: 220,
   alt: "Small green seedlings in a tray of dark compost, lit by purple light.",
   caption: "Seedlings growing under an artificial light. Extra light increases the rate of photosynthesis only while light intensity is the limiting factor."
  },
  "water-striders": {
   dir: "own-photos", file: "water-striders-on-pond", width: 908, height: 1280, own: true,
   alt: "More than twenty long-legged insects standing on the surface of green water.",
   caption: "Water striders on a pond. All the individuals of one species of water strider on this pond make up one population."
  },
  "rocky-shore": {
   dir: "own-photos", file: "rocky-shore-to-sea", width: 1280, height: 960, own: true,
   alt: "A wide, flat shore of dark, pitted rock that slopes gently away to the sea.",
   caption: "A rocky shore. Conditions, such as the time spent under water, change from the top of the shore to the sea. A transect samples along that change."
  },
  "sheep": {
   dir: "own-photos", file: "sheep-grazing-hillside", width: 960, height: 512, own: true,
   alt: "Three white sheep eating grass on a rocky hillside.",
   caption: "Sheep are primary consumers. For these sheep, I is the chemical energy in the plants they eat."
  },
  "oesophagus-section": {
   dir: "own-photos", file: "trachea-and-oesophagus-section", width: 960, height: 1280, own: true,
   alt: "A light-microscope view of stained tissue. A marks a curved purple band, B marks a folded lining and C marks a thick pink outer wall.",
   caption: "A section through the oesophagus and part of the trachea. A: cartilage in the wall of the trachea. B: the folded epithelium that lines the oesophagus. C: muscle in the wall of the oesophagus. Each organ is made of several tissues."
  },
  "root-tip-mitosis": {
   dir: "own-photos", file: "root-tip-cells-mitosis-stages", width: 960, height: 1280, own: true,
   alt: "A high-power microscope view of rows of cells in a stained root tip. Each cell has a dark-blue nucleus, and a few cells show dark chromosomes at different stages of mitosis instead of a round nucleus.",
   caption: "A stained root tip squash. Cells with a round nucleus are not dividing; cells with visible chromosomes are in mitosis."
  },
  "stomata-guard-cells": {
   dir: "own-photos", file: "stomata-guard-cells-light-microscope", width: 960, height: 1280, own: true,
   alt: "A light-microscope view of a leaf surface with parallel dark bands. Two oval stomata can be seen, each a slit between two guard cells.",
   caption: "Two stomata on a leaf surface. Each is a pore between two guard cells."
  },
  "kidney-cut": {
   dir: "own-photos", file: "kidney-cut-open-labelled", width: 830, height: 790, own: true,
   alt: "An animal kidney cut in half lengthways and laid open on paper. Labels point to the capsule, the thin outer skin; the cortex, the outer band of tissue; the medulla, the darker inner tissue around the pelvis; and the pale renal pelvis in the centre.",
   caption: "A kidney cut open lengthways. The nephrons lie in the cortex and medulla; urine drains into the pale renal pelvis."
  },
   "plaque-nerve-impulses": {
   dir: "own-photos", file: "plaque-nerve-impulses", width: 960, height: 536, own: true,
   alt: "A pale stone plaque on a brick wall. It says that E. D. Adrian first recorded impulses from single nerve fibres in this building, and that A. L. Hodgkin and A. F. Huxley determined the mechanism and principles of their conduction. Below the words is a line that rises to one sharp peak and falls again.",
   caption: "Adrian recorded impulses from single nerve fibres. Hodgkin and Huxley then worked out how they are conducted. The line at the bottom is a simple sketch of an action potential."
  },
   "dupilumab-syringe": {
   dir: "own-photos", file: "dupilumab-prefilled-syringe", width: 1280, height: 356, own: true,
   alt: "A hand holds a pre-filled syringe inside a white plastic case with a green cap marked with an arrow. It is labelled Dupixent 300 mg injection, dupilumab, and has a small viewing window.",
   caption: "Dupilumab is a monoclonal antibody used to treat some conditions, such as severe asthma. Its binding sites are complementary to part of a receptor for two cell-signalling proteins, interleukin-4 and interleukin-13. When it binds, these proteins cannot signal through the receptor, so there is less inflammation. It is a protein, so it is injected rather than swallowed and is kept in a fridge. It is made in hamster cells by recombinant DNA technology, not by hybridoma cells."
  },
   "lateral-flow": {
   dir: "own-photos", file: "lateral-flow-test-control-line-only", width: 960, height: 1280, own: true,
   alt: "A white plastic rapid test cassette lying on a wooden surface. Near the top is a small window with a single dark line beside the letter C. The space beside the letter T is empty. At the bottom is a round well marked S.",
   caption: "A lateral flow test, like a pregnancy test, uses antibodies to detect a target molecule. The control line (C) shows that the test worked. There is no line at T, so the target was not detected."
  },
  "streak-plate": {
   file: "streak-plate-aseptic", width: 800, height: 800,
   alt: "A scientist in gloves and safety glasses holds a Petri dish with the lid raised slightly and draws a sterile loop across the agar in a four-sector streak pattern. A Bunsen flame burns beside her. Labels name the lid, the loop, the streak pattern, flaming the loop between sectors and the disinfected bench.",
   caption: "Streaking a plate with aseptic technique: the lid is raised only a little and the loop is sterilised between sectors."
  },
  "vaccination-injection": {
   file: "vaccination-injection", width: 640, height: 640,
   alt: "A healthcare worker in blue gloves injects a syringe into the upper arm of a person seen from behind."
  },
  "pea-flowers": {
   file: "pea-flowers-purple-white", width: 800, height: 800,
   alt: "Two patches of garden pea plants side by side. The plants on the left have purple and blue-purple flowers. The plants on the right have white flowers. Green pods hang on both.",
   caption: "Two flower colours in garden peas: two phenotypes of one characteristic."
  },
  "lichen-rock": {
   file: "lichen-rock-succession", width: 800, height: 800,
   alt: "Cracked grey rock covered in orange and grey patches of lichen. Moss grows in the cracks and a single small green seedling grows from one crack."
  },
  "marked-snails": {
   file: "marked-snails", width: 800, height: 800,
   alt: "Three brown-shelled snails on a stone surface. Each has a small white dot stuck on its shell.",
   caption: "Marked individuals: each snail carries a small mark that does not harm it and stays visible."
  },
  "succulent-toward-window": {
   dir: "own-photos", file: "succulent-bent-toward-window", width: 960, height: 1280, own: true,
   alt: "A dark purple-green succulent in a terracotta pot on a windowsill. Its stem curves over towards the window, and the rosette of pointed leaves at the top faces the light.",
   caption: "A shoot growing towards the light from a window: positive phototropism. More IAA on the shaded side makes those cells elongate more."
  },
  "dcpip-solutions": {
   dir: "contributed-photos", file: "dcpip-and-isolation-medium", width: 1280, height: 960, credit: "Miss Gray, with permission",
   alt: "A white tray with a beaker of colourless liquid labelled isolation medium and a beaker of dark blue liquid, each with a glass rod.",
   caption: "Ready for the investigation: colourless isolation medium and DCPIP, which starts blue."
  },
  "respirometer-set-up": {
   dir: "contributed-photos", file: "respirometer-with-larvae-and-beans", width: 820, height: 900, credit: "Miss Gray, with permission",
   alt: "A clamped tube containing insect larvae, joined to a horizontal graduated capillary tube with red liquid near its end and to a syringe. Below are a beaker of larvae and a beaker of mung beans.",
   caption: "A simple respirometer. Movement of the liquid along the capillary tube shows the change in gas volume. The syringe resets it."
  },
  "woodlouse": {
   dir: "catchup-photos", file: "woodlouse-porcellio-scaber", width: 960, height: 720,
   credit: "<a href=\"https://www.inaturalist.org/observations/259880219\">Porcellio scaber</a> · Rupert Lees · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> · resized, WebP",
   alt: "A woodlouse on a piece of wood. Its body is oval and flattened, with overlapping grey and orange-brown plates, two antennae and several pairs of legs.",
   caption: "A common rough woodlouse. Woodlice lose water easily, so they are usually found in damp places such as under wood and stones."
  },
  "sarcomeres-tem": {
   dir: "micrographs", file: "skeletal-muscle-sarcomeres-tem", width: 960, height: 1046,
   credit: "<a href=\"https://wellcomecollection.org/works/vxx33fzm\">Relaxed skeletal muscle showing sarcomeres &amp; nucleus</a> · University of Edinburgh, Wellcome Collection · <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a> · resized, WebP",
   alt: "A transmission electron micrograph of skeletal muscle. Wide dark bands alternate with paler bands, and a thin, very dark line runs down the middle of each paler band. Part of a nucleus is at the top left.",
   caption: "Relaxed skeletal muscle from a guinea pig. Each thin, very dark line is a Z line. One sarcomere is the distance from one Z line to the next."
  },
  "tem-mitochondrion": {
   dir: "micrographs", file: "hb-lung-mitochondrion-tem", width: 640, height: 480,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Mitochondria_-_TEM.jpg\">Mitochondria - TEM</a> · Louisa Howard · <a href=\"https://commons.wikimedia.org/wiki/Template:PD-author\">Public domain</a> · WebP",
   alt: "A transmission electron micrograph of a thin section through a mitochondrion in a lung cell. The folded inner membranes are seen in section.",
   caption: "TEM: a thin section through a mitochondrion. The image is 2D and shows structures inside the cell."
  },
  "sem-blood-cells": {
   dir: "micrographs", file: "hb-blood-cells-sem", width: 500, height: 326,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Red_White_Blood_cells.jpg\">Red White Blood cells</a> · Electron Microscopy Facility, NCI-Frederick · <a href=\"https://commons.wikimedia.org/wiki/Template:PD-USGov\">Public domain</a> · WebP",
   alt: "A scanning electron micrograph of a red blood cell, a platelet and a white blood cell. Their surfaces look three-dimensional. Colour has been added.",
   caption: "SEM: the surfaces of three blood cells. The image looks 3D and shows no structures inside the cells. The colour was added afterwards."
  },
  "gel-uv": {
   dir: "micrographs", file: "hb-gel-electrophoresis", width: 720, height: 540,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Gel_electrophoresis_2.jpg\">Gel electrophoresis 2</a> · Mnolf · <a href=\"https://creativecommons.org/licenses/by-sa/2.0/\">CC BY-SA 2.0</a> · resized, WebP",
   alt: "A gel lit with ultraviolet light, with six vertical lanes of glowing pink DNA bands. The left lane has many evenly spaced bands. The other lanes have fewer bands at different positions.",
   caption: "A real gel under ultraviolet light. Each lane holds the DNA fragments from one sample. The left lane holds fragments of known lengths for comparison."
  },
  "mycorrhiza-section": {
   dir: "own-photos", file: "mycorrhiza-root-section", width: 972, height: 720, own: true,
   alt: "Two purple-stained views of a thin section through the edge of a root, lettered A and B. A, low power: large, pale, empty-looking root cells on the left, and a band of darker cells near the outer edge on the right. B, high power: the darker cells are packed with a tangle of very fine threads.",
   caption: "The edge of a root with a mycorrhiza, stained purple. A: low power. The darker cells near the outer edge contain the fungus. B: high power. These root cells are packed with tangled fungal hyphae."
  },
  "mycorrhiza-root-tips": {
   dir: "catchup-photos", file: "mycorrhizal-root-tips", width: 600, height: 446,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Mycorrhizal_root_tips_(amanita).jpg\">Mycorrhizal root tips (amanita)</a> · Ellen Larsson · <a href=\"https://creativecommons.org/licenses/by/2.5/\">CC BY 2.5</a> · WebP",
   alt: "A close-up of short, swollen root tips covered in a pale, felt-like layer of fungus. A few very fine threads spread out from the roots.",
   caption: "Root tips covered by a mycorrhizal fungus. The very fine threads are fungal hyphae, which increase the surface area for absorbing water and ions such as phosphate."
  },
  "algal-bloom": {
   dir: "catchup-photos", file: "algal-bloom-green-lake", width: 768, height: 720,
   credit: "<a href=\"https://www.flickr.com/photos/hennake/55523867535/\">Cyanobacteria</a> · Henna K. · <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a> · cropped, WebP",
   alt: "A lake with trees along its shore. The water is green, and a streaky green layer covers the surface.",
   caption: "An algal bloom of blue-green algae on a lake. The layer at the surface blocks light from the plants below."
  },
  "root-nodules": {
   dir: "catchup-photos", file: "root-nodules-medicago", width: 730, height: 487,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Medicago_italica_root_nodules_2.JPG\">Medicago italica root nodules 2</a> · Ninjatacoshell · <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a> · cropped, WebP",
   alt: "A close-up of a pale root against a black background. Seven short, rounded, pink nodules grow from it, and thin side roots branch off below.",
   caption: "Nodules (pink) on a root of <i>Medicago italica</i>, a legume. Nitrogen-fixing bacteria live inside the nodules."
  },
  "tuna-gills": {
   dir: "catchup-photos", file: "tuna-gills", width: 765, height: 629,
   credit: "<a href=\"https://commons.wikimedia.org/wiki/File:Tuna_Gills_in_Situ_cut.jpg\">Tuna Gills in Situ cut</a> · Chris 73 / Wikimedia Commons · <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a> · cropped, WebP",
   alt: "The gills of a tuna on a white background. On each side are several overlapping layers of dark red gills. Each layer is made of many thin strips side by side, attached along a pale bar.",
   caption: "The gills of a tuna, shown without the rest of the fish. Each thin strip is a gill filament. The lamellae on the filaments are too small to see here."
  },
  "cockroach-tracheae": {
   dir: "own-photos", file: "cockroach-tracheae-stained", width: 960, height: 791, own: true,
   alt: "Light microscope view of wide tubes that branch, stained blue. Fine parallel lines run across each tube.",
   caption: "Tracheae of a Madagascan hissing cockroach, stained blue. The fine lines are rings of chitin in the wall, which keep the tubes open. Tracheoles are much narrower than these tubes."
  },
  "potometer-ruler": {
   dir: "own-photos", file: "potometer-set-up-with-ruler", width: 960, height: 1280, own: true,
   alt: "A leafy cutting held to a wooden board with rubber bands. A bent glass tube with a water-filled reservoir runs from the cutting, with a clip on the tube and a metal ruler beside it for measuring the movement of an air bubble.",
   caption: "A potometer set up with a leafy cutting. The ruler measures how far the air bubble moves as the shoot takes up water."
  },
  "clinostat-side": {
   dir: "own-photos", file: "clinostat-seedlings-side-view", width: 960, height: 720, own: true,
   alt: "A clinostat on a laboratory bench, seen from the side: a grey motor box on a black base with a blue disc on its shaft, a cork block against the disc and a dish of watercress seedlings held by a rubber band. The seedlings point outwards, at right angles to the dish.",
   caption: "Rotating clinostat: a small motor turns the disc, so gravity acts on the seedlings from all sides in turn. The watercress seedlings grow outwards, at right angles to the dish, instead of upwards."
  },
  "clinostat-tap": {
   dir: "own-photos", file: "clinostat-seedlings-and-tap", width: 960, height: 720, own: true,
   alt: "The same clinostat from the other side, beside a laboratory sink. The disc is held still and the watercress seedlings on the dish point straight up, towards the ceiling.",
   caption: "Stationary clinostat: gravity always acts from one direction, so the watercress shoots grow straight up, away from the pull of gravity (negative gravitropism)."
  },
  "lichen-granite": {
   dir: "own-photos", file: "lichen-on-granite", width: 960, height: 1280, own: true,
   alt: "A wet grey granite boulder with pale, crusty patches of lichen spread over bare rock and a small cushion of moss. There is no soil.",
   caption: "Lichens growing on bare rock, with no soil."
  },
  "colorimeter-red-green": {
   dir: "own-photos", file: "colorimeter-red-and-green-readings", width: 1136, height: 720, own: true,
   alt: "Two views of one handheld colorimeter. On the left, red light shines on the sample and the screen shows R, 97.5 T. On the right, green light shines on the sample and the screen shows G, 74.0 T.",
   caption: "One sample of beetroot pigment, two colours of light. R is red, G is green, and T is the percentage of light that passes through."
  },
  "barley-and-meadow": {
   dir: "own-photos", file: "barley-field-and-meadow", width: 900, height: 1055, own: true,
   alt: "Two photographs. A: a field of barley, with ears of barley in front and the crop stretching away behind. B: a meadow with tall grasses, purple knapweed flowers and other plants growing together.",
   caption: "A: a barley field, where one species dominates. B: a meadow, where grasses, knapweed and other plants grow together. To find <i>d</i> for each, count the individuals of every species."
  },
  "goats-on-grassland": {
   dir: "own-photos", file: "goats-on-grassland", width: 970, height: 652, own: true,
   alt: "Two goats stand on short, rocky grassland. Behind them are taller grasses, shrubs and small trees.",
   caption: "Goats near Blagdon in Somerset, where grazing is used to hold back succession. This keeps the grassland open, but rare trees may need fencing to protect them from goats."
  },
  "heather-heathland": {
   dir: "own-photos", file: "heather-heathland-cliff-top", width: 610, height: 321, own: true,
   alt: "Low heather bushes in pink-brown flower beside a cliff-top path. More heather and grass cover the slopes beyond, above the sea.",
   caption: "Heathland with heather in flower, on the north Cornwall coast. In many places, heathland turns into scrub and then woodland if it is not managed."
  },
  "pasqueflowers": {
   dir: "catchup-photos", file: "pasqueflowers-on-grassland", width: 960, height: 720,
   credit: "<a href=\"https://www.inaturalist.org/observations/112519299\">Pulsatilla vulgaris</a> · Jonathan Hughes · <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\">CC0</a> · resized, WebP",
   alt: "Purple, bell-shaped pasqueflowers with hairy stems grow low down on an open, grassy slope. Trees stand in the distance.",
   caption: "Pasqueflowers, which are rare in Britain. They grow low to the ground and need short, open grassland."
  },
  "galapagos-mockingbirds": {
   dir: "catchup-photos", file: "galapagos-mockingbirds", width: 1092, height: 600,
   credit: "A: <a href=\"https://www.inaturalist.org/observations/301067891\">Mimus melanotis</a> · Alex Reynolds · <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>. B: <a href=\"https://www.inaturalist.org/observations/72890461\">Mimus macdonaldi</a> · William Hull · <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a> · cropped, WebP",
   alt: "Two mockingbirds side by side, both grey-brown and white with a dark patch around the eye. Bird A has a shorter beak. Bird B has a longer, more curved beak.",
   caption: "Two species of mockingbird. A lives only on San Cristóbal and B only on Española, two of the Galápagos Islands. The sea between the islands is a geographical barrier. B has a longer beak."
  },
  "elephant-seals": {
   dir: "catchup-photos", file: "elephant-seal-colony", width: 1000, height: 608,
   credit: "<a href=\"https://www.inaturalist.org/observations/117534137\">Mirounga angustirostris</a> · Max Roberts · <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a> · cropped, WebP",
   alt: "A large number of elephant seals lie packed closely together on a beach. Near the middle, two raise their heads.",
   caption: "Northern elephant seals. Hunting left only about 20 by 1892, and many alleles were lost by chance. There are now over 200,000 seals, but their genetic diversity is still low."
  },
  "ileum-villi-microvilli": {
   dir: "micrographs", file: "ileum-villi-and-microvilli", width: 960, height: 1544, max: 460,
   credit: "A: <a href=\"https://wellcomecollection.org/works/rmkkq4qs\">Inner surface of ileum</a> · Giorgio Gabella, Wellcome Collection · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>. B: <a href=\"https://wellcomecollection.org/works/khrr6mne\">Gut</a> · Kevin Mackenzie, University of Aberdeen, Wellcome Collection · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> · cropped, labels added, WebP",
   alt: "Two electron micrographs. A: many long, leaf-shaped villi standing close together. B: the tops of three cells side by side. A dense layer of thin, parallel microvilli covers the top of each cell, and many small, dark mitochondria lie below it. Labels mark one cell, the microvilli and a mitochondrion.",
   caption: "A (SEM): villi are folds of the ileum wall, covered by many epithelial cells. B (TEM): microvilli are folds of the cell-surface membrane of each epithelial cell. B is from a mouse and is magnified much more than A."
  },
  "oral-polio": {
   file: "oral-polio-vaccine", width: 640, height: 640,
   alt: "A health worker drops a vaccine from a dropper into the open mouth of a toddler held by his mother.",
   caption: "A vaccine can be given by injection or as oral drops."
  }
 };
 const placements = {
  "a1/lipids/1": ["oil-on-vinegar"],
  "a3/lungs/1": ["lung-section"],
  "a3/xylem/0": ["xylem-section"],
  "a3/leafgas/1": ["cactus"],
  "a5/limiting/1": ["seedlings-lamp"],
  "a4/aseptic/0": ["streak-plate"],
  "a2/hiv/2": ["lateral-flow", "dupilumab-syringe"],
  "a6/kidney/0": ["kidney-cut"],
  "a6/actionpot/0": ["plaque-nerve-impulses"],
  "a2/mitindex/1": ["root-tip-mitosis"],
  "a3/leafgas/0": ["stomata-guard-cells"],
  "a2/vaccines/0": ["vaccination-injection", "oral-polio"],
  "a7/genterms/0": ["pea-flowers"],
  "a7/succession/0": ["lichen-rock"],
  "a7/mrrc/0": ["marked-snails"],
  "a6/tropisms/0": ["succulent-toward-window"],
  "a3/insects/0": ["cockroach-tracheae"],
  "a3/xylem/1": ["potometer-ruler"],
  "a5/dcpip/1": ["dcpip-solutions"],
  "a8/fingerprint/1": ["gel-uv"],
  "a5/phosphorus/1": ["mycorrhiza-root-tips", "mycorrhiza-section"],
  "a5/fertil/1": ["algal-bloom"],
  "a5/nitrogen/1": ["root-nodules"],
  "a3/fish/0": ["tuna-gills"],
  "a3/absorption/2": ["ileum-villi-microvilli"],
  "a5/respiro/1": ["respirometer-set-up"],
  "a6/tropisms/1": ["clinostat-side", "clinostat-tap"]
 };
 function figure(name) {
  const p = photos[name];
  return `<figure class="kc-visual"><div class="kc-visual-art kc-visual-art-compact"><img src="/assets/${p.dir || "clinical-photos"}/${p.file}.webp" width="${p.width}" height="${p.height}" alt="${p.alt}" loading="lazy" decoding="async" style="display:block;max-width:min(320px,100%);height:auto;margin:0 auto;border-radius:8px"></div><figcaption>${p.caption ? p.caption + " " : ""}<small>${p.credit || `<a class="own-work-credit" href="/terms/">${p.own ? "Author\u2019s own photograph" : "Image generated by author"}</a>`}</small></figcaption></figure>`;
 }
 window.ALevelLessonPhotos = {
  // One photograph inside a step of a step-by-step lesson (`stepPhotos` in the lesson data).
  figure(name) { return photos[name] ? figure(name) : ""; },
  render(topic, concept, group) {
   const names = placements[topic + "/" + concept + "/" + group];
   return names ? names.map(name => figure(name).replace("max-width:min(320px,100%)",
    photos[name].max ? `max-width:min(${photos[name].max}px,100%)` : "max-width:100%")).join("") : "";
  }
 };
})();
