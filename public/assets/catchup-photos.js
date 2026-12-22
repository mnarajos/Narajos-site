import { node } from "./catchup-models.js";

// Source titles match the Commons file pages. Each web copy retains the stated licence.
const photos = {
  // Photographs by Mr R. Meade, a school science technician, supplied by Dr Narajos on 18 December 2026 with Mr Meade's permission.
  // Files are in /assets/contributed-photos/. Composites are labelled A, B and C in the corner of each panel.
  "separating-mixtures-filter-evaporate-crystals": ["", "", "meade", 960, 970,
    "Three photos labelled A to C. A: a blue liquid is poured from a beaker through filter paper in a funnel above a conical flask. B: a blue solution in a white evaporating dish stands on a wire gauze on a tripod. C: close view of a dish with a clump of deep blue crystals and a paler blue crust around it."],
  "paper-chromatography-setup-and-result": ["", "", "meade", 960, 401,
    "Two photos labelled A and B. A: a paper strip hangs in a beaker from a paper clip and a wooden splint, with four dark spots along a pencil line near the bottom. B: the dried strip with four colour trails labelled lime, grey, brown and black, each spread into blue, purple, red, orange or yellow."],
  "gas-syringe-rate-apparatus": ["", "", "meade", 960, 720,
    "A conical flask with a bung and a bent tube stands on a tile. The tube leads to a gas syringe held level in a clamp. A measuring cylinder, a large bottle and a digital stop-clock stand in front of a grey bench screen."],
  "disappearing-cross-clear-and-cloudy": ["", "", "meade", 960, 585,
    "Two photos labelled A and B. Each shows a small glass dish on a white tile in front of a digital stop-clock. A: a black cross on paper is clearly visible through the clear liquid. B: the liquid looks cloudy and no cross can be seen."],
  "universal-indicator-ph-tubes": ["", "", "meade", 720, 960,
    "Three test tubes in a wooden rack, labelled pH 2, pH 7 and pH 10. The liquids are pink-red, yellow and purple. A printed colour chart for an indicator lies below, with a colour for each pH from 1 to 14."],
  "electrolysis-copper-chloride-solution": ["", "", "meade", 720, 960,
    "A beaker of blue solution stands on a white tile with two electrodes dipping in. A red lead and a black lead join the electrodes to a red power supply. A bottle behind is labelled copper(II) chloride."],
  "melting-point-apparatus-panels": ["", "", "meade", 909, 662,
    "Four photos in a grid. The top two show white crystals on a watch glass on a heat mat. The bottom left shows a melting point apparatus, a blue metal box with a dial and a long thermometer. The bottom right shows a hand holding the thermometer against the open apparatus."],
  // Second batch from Mr Meade, 19 December 2026 (GCSE Physics required practicals).
  "specific-heat-capacity-block-and-heater": ["", "", "meade", 960, 960,
    "Three photos labelled A to C. A: a metal cylinder with two holes in its top stands on a black balance. B: a hand holds a dropper over the smaller hole of the cylinder, which sits in a thick brown insulating wrap. C: the cylinder in its wrap with a rod in the larger hole and a thermometer in the smaller one, with wires leading to a red power supply, a voltmeter, an ammeter and a digital stop-clock."],
  "spring-extension-apparatus-and-masses": ["", "", "meade", 960, 618,
    "Two photos labelled A and B. A: a spring hangs from a stand with a wooden splint pointer, beside a tall wooden rule held upright in a base. A small hooked mass stands on the bench. B: close view of the spring with a stack of slotted masses hanging from it, and the red tip of the splint level with a mark on the rule."],
  // Third batch from Mr Meade, 19 December 2026 (resistance of a wire). Composite of two photos from the bank (b2-013, b2-012).
  "resistance-wire-apparatus-and-clip": ["", "", "meade", 960, 724,
    "Two photos labelled A and B. A: a metre rule lies along the front of a bench. Behind it on a wooden board are a digital ammeter reading 0.00, a digital voltmeter reading 1.58 and a yellow power supply, joined by red and black leads. A black lead with a crocodile clip hangs loose at the right. A second lead with a clip is at the left end of the rule. B: close view of a thin wire stretched along the metre rule beside the markings. A crocodile clip grips the wire near the 10 cm mark, and a wooden toothpick lies across the rule."],
  // Food tests photos from Mr Meade, identified by Dr Narajos on 19 December 2026 (bank b3-047, b3-037).
  "food-tests-four-positive-results": ["", "", "meade", 960, 720,
    "Four test tubes in a wooden rack against a dark background. From left to right the liquids are blue-black, yellow-brown, purple and cloudy white."],
  "benedicts-glucose-series-0-to-10": ["", "", "meade", 750, 580,
    "Six test tubes in a wooden rack, numbered 0, 2, 4, 6, 8 and 10 from left to right. The liquids change from bright blue, through blue-green and green, to olive green."],
  // Microscopy practical photos from Mr Meade (bank b3-063, b3-131, b3-076).
  "toluidine-blue-drop-on-slide": ["", "", "meade", 960, 720,
    "A glass microscope slide on a white surface. A drop of blue stain lies on the slide. Behind it is a bottle labelled Toluidine Blue with hazard symbols, and a mounted needle lies in front."],
  "microscope-and-slide-on-stage": ["", "", "meade", 1089, 520,
    "Two photos labelled A and B. A: a light microscope with an eyepiece, objective lenses, a stage with a clip and focusing knobs. B: a glass slide with a square cover slip over a small blue spot, resting on the stage under an objective lens."],
  "ripple-tank-and-string-waves": ["", "", "meade", 960, 1292,
    "Two photos labelled A and B. A: a dark bar with a small motor fixed to it is hung by blue elastic bands over a shallow tank of water. B: a thin string is stretched along a bench from a vibration generator on a block of white foam to a support on the right, and its middle is blurred into loops where it vibrates. A wooden rule lies along the front of the bench."],
  // Dr Narajos' own photographs, added 18 December 2026. Shown with the credit "Author's own photograph", linked to the terms of use.
  // Files are in /assets/own-photos/. Location tags were removed; composites are labelled A, B and C in the corner of each panel.
  "potato-cylinder-balance": ["", "", "author", 720, 746,
    "A small rectangular piece of raw potato on the metal pan of a laboratory balance. The display reads 6.70 g."],
  "leaf-starch-iodine": ["", "", "author", 720, 672,
    "A leaf on a white tile after the starch test. Iodine has stained some parts of the leaf blue-black, while other parts have stayed yellow-brown."],
  "asexual-reproduction-plants": ["", "", "author", 960, 960,
    "Three photos labelled A to C. A: a thick leaf with a row of tiny plantlets along its edge. B: cut stems of basil standing in a jar of water. C: a large ribbed cactus with two smaller side shoots growing from its base."],
  "echinoderms-and-cnidarian": ["", "", "author", 960, 960,
    "Three photos labelled A to C. A: a five-armed sea star with dark knobs, on sand under shallow water. B: grey fossil-rich limestone containing ridged stem pieces of crinoids. C: a sea anemone in a rock pool with many soft tentacles."],
  "conifer-mixed-woodland-light": ["", "", "author", 720, 540,
    "A woodland edge. On the right, rows of dark conifer trees stand over bare brown ground. On the left, lighter broadleaved trees stand over a thick layer of green ground plants."],
  "bird-feet-lobed-webbed": ["", "", "author", 960, 564,
    "Two photos labelled A and B. A: a dark grey coot standing on a metal step, showing long grey toes with flat lobes along each toe. B: a greylag goose standing on concrete, showing pink feet with skin joining the toes."],
  "sheep-resting-in-shade": ["", "", "author", 960, 720,
    "A group of shorn ewes and lambs on dry grass beside a wire fence and a thick hedge. Most are lying down in the shade and a few are standing. Sunlight falls on the grass in the foreground. Some lambs have yellow or blue ear tags and blue marks on their backs."],
  "insect-and-wind-pollination": ["", "", "author", 960, 640,
    "Two photos labelled A and B. A: a hoverfly on the orange-red centre of a pink coneflower. B: oak twigs in spring against a blue sky, with new green leaves and small catkins opening."],
  "frog-on-hand": ["", "", "author", 720, 960,
    "A small yellow-orange frog with dark markings and a dark patch behind the eye, sitting on the back of a hand in front of green grass."],
  "steel-and-cast-iron-pans": ["", "", "author", 960, 640,
    "Two photos labelled A and B. A: a silver-grey stainless steel pan seen from above, with a patterned circle in the centre and a ring of slots around it. B: the inside of a black cast iron frying pan with a rough, matt surface and a pouring lip at the left."],
  "seedling-conditions-packet-and-bottle": ["", "", "author", 960, 640,
    "Two photos labelled A and B. A: the back of a basil seed packet lying on a grey worktop, with a sowing and harvest calendar, sowing instructions and a sow depth of 3 mm. B: a hand holds a cut plastic bottle upside down over a small pot with one seedling, under a purple grow light, with other pots and trays behind."],
  "yogurt-pot-nutrition-label": ["", "", "author", 960, 1280,
    "A hand holds a pot of natural yogurt with its nutrition table facing forward. The table lists energy, fat, carbohydrate, sugars, fibre, protein and salt, per 100 g and per quarter pot."],
  "garlic-bulb-with-shoots": ["", "", "author", 960, 1280,
    "A garlic bulb held in an open palm, split to show its cloves, with green shoots growing from the top."],
  "cacti-and-succulents-on-windowsill": ["", "", "author", 1280, 960,
    "A tray of small potted cacti and aloe-like plants with thick, fleshy stems and leaves on a sunny windowsill. Some cacti are covered in spines."],
  "carousel-horses-at-night": ["", "", "author", 1280, 960,
    "A lit carousel at night with golden horses on poles going round a circular platform. Riders sit on some of the horses and the picture is blurred by the movement."],
  "broccoli-and-peppers": ["", "", "author", 720, 960,
    "A hand holds a head of broccoli wrapped in clear film with a green and yellow label. Behind it on a black worktop are an orange pepper and a red pepper in a clear bag, with a lemon juice bottle and a kettle at the back."],
  "reduce-reuse-recycle-shelf": ["", "", "author", 960, 720,
    "A wooden shelf unit holding a green crate of bananas, a clear tray of satsumas, a basket of biscuits and a bin. A paper notice on the shelf is headed Reduce, Reuse, Recycle and asks people to reuse a bread bag and recycle it with soft plastics, under a Field Studies Council logo. A person with a face blurred holds a paper bag and a plastic bag at the right."],
  "shredded-cardboard-box": ["", "", "author", 720, 960,
    "A torn and flattened cardboard box with ripped corrugated edges lying on a pale wooden floor, with a strip of black packaging tape across it."],
  "kerbside-recycling-boxes": ["", "", "author", 960, 720,
    "Five red lidded boxes, two woven bags (one yellow, one blue) and a wheelie bin stacked beside a hedge at the edge of a road, ready for collection."],
  "snowy-drive-tyre-tracks": ["", "", "author", 960, 720,
    "A wet, dark road surface with many curved tyre tracks running through light snow on either side, in front of a large brick building and trees under a grey sky."],
  "snowy-street-with-motorbike": ["", "", "author", 720, 960,
    "A snowy residential street. A black motorbike with snow on its seat is parked at the left kerb in the foreground, a white van and a dark car with red lights are ahead, and the road surface is covered in slush and snow."],
  "hooked-fruits-dog-fur": ["", "", "author", 960, 960,
    "Three photos labelled A to C. A: wood avens plants with round, spiky fruit heads. B: two small green fruits on a palm, each with a long hooked tip. C: several of the same fruits caught in a dog's pale fur."],
  "bronze-lion-statue": ["", "", "author", 560, 793,
    "A large bronze statue of a lion outside a stone building. The metal surface is covered in a pale green layer."],
  sandstone: ["Sandstone sample, Vosges.jpg", "Coyau", "by-sa/3.0", 720, 480,
    "A close-up of sandstone with fine grains and visible layers."],
  granite: ["Granite closeup.jpg", "Andrea R Bair", "by-sa/4.0", 288, 288,
    "A granite hand sample showing interlocking pale, pink, and dark crystals."],
  gneiss: ["Hand rock sample of a typical gneis.jpg", "Thorben Amann", "by-sa/4.0", 720, 480,
    "A specimen of gneiss showing alternating bands of light and dark minerals."],
  "wholemeal-bread": ["Homemade wholemeal bread.png", "Marius Vassnes", "by-sa/4.0", 720, 540,
    "Three small wholemeal loaves on a wire rack."],
  lentils: ["Green Lentils.JPG", "Adiel lo", "by-sa/3.0", 720, 480,
    "A close-up of a pile of dried green lentils."],
  "sunflower-oil": ["Sunflower oil bottles in Dnipro 2.jpg", "Alex Blokha", "by-sa/4.0", 465, 620,
    "Bottles of golden sunflower oil."],
  lightning: ["Lightning over city.jpg", "Diegojaf22", "by/3.0", 720, 420,
    "A photograph of a lightning flash above a city at night."],
  "copper-deposit": ["Reaction of copper sulfate with iron.webm", "Hugo", "by/4.0", 640, 480,
    "A reddish copper coating on iron shavings immersed in copper sulfate solution."],
  "potassium-water": ["Potassium & water 39.jpg", "Ozone aurora / Philip Evans", "by-sa/3.0", 500, 622,
    "A small glass beaker of water turned pink by indicator. A lilac flame burns at the surface where a piece of potassium is reacting."],
  filament: ["Filament.jpg", "Lander777", "pd", 640, 454,
    "A close-up of a coiled tungsten filament from a light bulb, held at one end by a support wire."],
  "alpha-cloud-chamber": ["Alpha radiation in a cloud chamber.jpg", "Nuledo", "by-sa/4.0", 720, 405,
    "White tracks in a cloud chamber from an alpha source. Most tracks are short and thick."],
  "beta-cloud-chamber": ["Beta radiation in a cloud chamber.jpg", "Nuledo", "by-sa/4.0", 720, 405,
    "White tracks in a cloud chamber from a beta source. Many tracks are thin and long, and some curve."],
  "onion-root-mitosis": ["Onion root mitosis.jpg", "staticd", "by-sa/3.0", 640, 656,
    "A stained microscope view of many onion root tip cells. Most have a round nucleus. In some, dark chromosomes are visible as threads, lined up, or pulled apart."],
  "peppered-moth-morphs": ["Lichte en zwarte versie berkenspanner crop.jpg", "Martinowsky; Chiswick Chap", "by-sa/4.0", 500, 309,
    "Two peppered moths on a pale, lichen-covered birch trunk. The dark moth stands out clearly. The pale speckled moth below it is hard to see against the bark."],
  "quadrat-sampling": ["Botanist and students examining the species distribution using quadrat.jpg", "Jaisuvyas", "by-sa/4.0", 720, 478,
    "A group crouches around a square metal frame laid on grass. One person points at plants inside the frame while another writes on a recording sheet."],
  "black-ink-chromatography": ["BlackInkChromatography.jpg", "Oscar", "by-sa/3.0", 640, 480,
    "A strip of filter paper hangs over a glass of water. A spot of black ink has been carried up the paper and separated into red and green bands."],
  "nail-electromagnet": ["Homemade Electromagnet.jpg", "Gina Clifford", "by-sa/3.0", 500, 310,
    "Copper wire wound many times around a large iron nail, with both ends of the wire held against a 9 volt battery. A small nail lies on the table beside it."],
  "filter-beds-walthamstow": ["Filter Beds, Walthamstow - geograph.org.uk - 93320.jpg", "John Davies", "by-sa/2.0", 500, 375,
    "Long rectangular filter beds of water stretching into the distance at a water treatment works, with grass banks in front and a city skyline on the horizon."],
  // Images the site owner generated with Canva AI: no visible credit (diagram standard, generated images). Files are in /assets/clinical-photos/.
  "vaccination-injection": ["", "", "own", 640, 640,
    "A healthcare worker in blue gloves injects a syringe into the upper arm of a person seen from behind."],
  "oral-polio-vaccine": ["", "", "own", 640, 640,
    "A health worker drops a vaccine from a dropper into the open mouth of a toddler held by his mother."],
  "handwashing-scrub": ["", "", "own", 640, 640,
    "Three people in surgical scrubs, caps and masks wash their hands and forearms with soap under running taps at a long sink."],
  "molten-salt": ["Molten Flinak Salt.JPG", "Bckelleher", "by-sa/3.0", 480, 500,
    "A test tube held over a blue gas flame. The clear liquid inside glows orange: it is a salt that has melted."],
  // Added 14 December 2026 from Wikimedia Commons, Geograph and Wellcome Collection. A seventh item gives a source page that is not on Commons.
  "ammonite": ["Dactylioceras commune Ammonite Fossil from Yorkshire England.jpg", "James St. John", "by/2.0", 635, 640,
    "A fossil ammonite, a flat spiral shell with evenly spaced ribs, set in grey rock. The shell has a dull metallic sheen and a piece of the outer coil is broken away."],
  "diamond-graphite": ["Graphite-and-diamond-with-scale.jpg", "Robert M. Lavinsky", "by-sa/3.0", 720, 421,
    "A dark, shiny lump of graphite on the left and a small, clear, eight-faced diamond crystal on the right, with a 5 millimetre scale bar."],
  "neurons-from-embryonic-stem-cells": ["Neurons derived from ES cells", "Steven Pollard", "by/4.0", 640, 478,
    "Fluorescence micrograph on a black background. Many long, thin green threads branch and cross each other. Small round blue dots, the cell nuclei, are scattered between them.", {url: "https://wellcomecollection.org/works/wzqvaqqu", label: "Wellcome Collection"}],
  "villi-human-small-intestine": ["Villi from the small intestine", "S. Schuller", "by/4.0", 640, 663,
    "Coloured micrograph on a black background. Several tall, finger-shaped projections with blue edges point upwards, with gaps between them. Many small red nuclei fill the projections and the layer below.", {url: "https://wellcomecollection.org/works/s8aw7rxq", label: "Wellcome Collection"}],
  "astronaut-leaping-on-moon": ["AS16-113-18339", "NASA", "pd", 960, 720,
    "An astronaut in a white spacesuit and large backpack is off the ground, saluting beside a United States flag. Behind him are the lunar lander, a rover and grey hills under a black sky.", {url: "https://images.nasa.gov/details/as16-113-18339", label: "NASA"}],
  "volcano-eruption-from-space": ["ISS013-E-24184", "NASA", "pd", 960, 630,
    "View from space of a snow-streaked volcano on an island in a dark blue sea. A thick grey-brown cloud of ash spreads from its summit over the water.", {url: "https://images.nasa.gov/details/iss013e24184", label: "NASA"}],
  "haze-over-eastern-china": ["Haze over eastern China", "NASA", "pd", 800, 751,
    "Satellite view of land and coast. A broad grey haze hides most of the land in the centre, with brown hills showing at the upper left and white clouds at the edges.", {url: "https://images.nasa.gov/details/GSFC_20171208_Archive_e001269", label: "NASA"}],
  "space-shuttle-lift-off": ["STS065-S-049", "NASA", "pd", 900, 763,
    "A space shuttle rises from its launch pad on a column of bright flame. Large white clouds spread out on both sides at ground level, and the light is reflected in water in front.", {url: "https://images.nasa.gov/details/sts065-s-049", label: "NASA"}],
  "woodland-waterfall": ["", "", "author", 960, 720,
    "A wide waterfall drops over a rock ledge into a pool in a wood. A shallow river with many stones flows in front."],
  "toaster-elements-glowing": ["", "", "author", 720, 960,
    "Looking down into a toaster that is switched on. Thin metal heating strips glow red-orange behind wire guards."],
  "plant-stem-tissues-low-power": ["", "", "author", 720, 754,
    "Thin slice of a plant stem seen through a light microscope. Several round groups of small, thick-walled cells stained red are spread among larger, pale, thin-walled cells."],
  "one-mole-of-four-substances": ["Becher con una mole di diverse sostanze.jpg", "GloriaBo", "by-sa/4.0", 960, 543,
    "Four labelled glass beakers in a row. From left to right: a large beaker of white sucrose, a beaker of blue copper sulfate crystals, a small beaker of white sodium chloride, and a small beaker with a shallow layer of water. The amounts get smaller from left to right."],
  "potassium-under-oil": ["Potassium.jpg", "Jurii", "by/3.0", 960, 960,
    "A sealed glass tube of clear oil lies on a white surface. Inside are two shiny silver balls of metal and a few much smaller ones."],
  "chlorine-bromine-iodine-bulbs": ["Halogens.jpg", "W. Oelen", "by-sa/3.0", 800, 350,
    "Three sealed glass bulbs in a row. The left bulb holds a pale yellow-green gas. The middle bulb holds a small pool of very dark liquid and orange-brown vapour. The right bulb has dark grey solid on the glass and faint purple vapour."],
  "catalytic-converter-cut-open": ["Aufgeschnittener Metall Katalysator für ein Auto.jpg", "Stahlkocher", "by-sa/2.0", 640, 297,
    "A metal catalytic converter from a car, shaped like a wide tube, with a section of its case cut away. Inside is a honeycomb of many tiny metal channels."],
  "oil-refinery-columns": ["ShellMartinez-refi.jpg", "Leonard G.", "sa/1.0", 800, 480,
    "An oil refinery under a blue sky. Three very tall, plain chimneys stand above many shorter metal towers with pipes, ladders and platforms."],
  "lamb-heart-outside": ["", "", "meade", 750, 1000,
    "A whole dark red lamb heart on a white tray, wide at the top and pointed at the bottom. Pale fat covers part of the surface, with thin branching lines of blood vessels across it."],
  "lamb-heart-opened-valve": ["", "", "meade", 750, 1000,
    "A lamb heart cut open and held in blue gloves. Inside is a deep chamber with a thick, dark red wall. Thin white cords stretch from the wall to a pale, thin flap of tissue."],
  "heart-large-vessel-openings": ["", "", "meade", 750, 1000,
    "A lamb heart held in blue gloves, seen from above. Two large blood vessels are cut across at the top. Each opening is held open by a thick, pale wall."],
  "limewater-turned-cloudy": ["", "", "meade", 750, 1000,
    "Test tubes in a wooden rack. A tube labelled Na2CO3 has a bung and a delivery tube, which leads into a tube labelled limewater. The limewater is cloudy white."],
  "spring-stretched-by-masses": ["", "", "meade", 430, 571,
    "A coiled metal spring hangs from a clamp beside a wooden ruler. A stack of slotted masses hangs from the spring, and a wooden pointer marks a position on the ruler."],
  "transverse-wave-on-a-string": ["", "", "meade", 960, 720,
    "A thin yellow string stretched across a bench is vibrating. Its fast movement makes a blurred, twisted shape that is wide in some places and narrow in others."],
  "hydrochloric-acid-bottle-hazards": ["", "", "meade", 548, 620,
    "A plastic bottle of colourless liquid labelled hydrochloric acid 2M, with two red-bordered hazard symbols: one for corrosive and one with an exclamation mark."],
  "broccoli-in-plastic-film": ["", "", "author", 615, 563,
    "A head of broccoli held in a hand and wrapped in thin, clear plastic film."],
  "household-recycling-boxes": ["", "", "author", 960, 720,
    "Red recycling boxes, woven recycling bags and a black wheelie bin stand beside a hedge at the side of a road."],
  "coronary-artery-before-after-stent": ["LAD occlusion with successful percutaneous intervention", "Stefan Tigges (rID 179591)", "by-nc-sa/3.0", 704, 1286,
    "Two black and white X-ray images of arteries on the heart, with the blood vessels showing as dark lines. Image A, before treatment, has a label where one artery is blocked, and the area to its right has almost no vessels showing. Image B, after treatment, has a label at the stent, and long branching vessels now show in that area.",
    {url: "https://radiopaedia.org/cases/179591", label: "LAD occlusion with successful percutaneous intervention, Radiopaedia.org", change: "cropped, joined, labelled and converted to WebP"}],
  "noble-gases-glowing": ["Glowing noble gases.jpg", "Alchemist-hp and Jurii", "by/3.0", 960, 640,
    "Five sealed glass tubes on a black background, each glowing. The top row is labelled He, pale purple; Ne, orange-red; and Ar, violet. The bottom row is labelled Kr, white; and Xe, blue.",
    {url: "https://commons.wikimedia.org/wiki/File:Glowing_noble_gases.jpg", label: "Wikimedia Commons", change: "rearranged into two rows, resized and converted to WebP"}],
  "aluminium-smelter-pouring": ["Bratsk Aluminium Smelter (34145098244).jpg", "UC Rusal Photo Gallery", "by/2.0", 960, 641,
    "A worker in a red helmet, seen from behind, stands beside a very large metal container. Glowing orange molten metal pours from the container into a tank below."],
  "lifting-magnet-railway-rails": ["Loading Machine Scrap 01.jpg", "Zwergelstern", "by-sa/3.0", 960, 720,
    "A blue loading machine with a long arm. At the end of the arm, a flat round magnet holds several long steel rails above an open truck."],
  "skydivers-in-freefall": ["Group of Skydivers in Freefall Formation at Sunset.jpg", "Rstpch", "by-sa/4.0", 960, 1023,
    "Three skydivers falling through a clear sky with their parachutes still packed on their backs. One is upright with arms spread wide, and two are close together further away."],
  "water-treatment-sand-filters": ["Sand filter.jpg", "Alain Manceau", "by-sa/3.0", 960, 630,
    "Large rectangular outdoor tanks of water, separated by walls with walkways and railings. A tank at the back has no water covering its brown surface."],
  "e-coli-sem": ["E. coli Bacteria (7316101966).jpg", "NIAID", "pd", 720, 605,
    "A scanning electron micrograph of many rod-shaped E. coli bacteria lying across each other. The bar at the bottom reads 2 micrometres."],
  "activated-sludge-tank": ["Beckton STP, Activated Sludge Tank - geograph.org.uk - 1481906.jpg", "John Rostron", "by-sa/2.0", 494, 640,
    "A large open concrete tank of brown water churned into white foam at the surface at a sewage works, with pylons and buildings behind."],
  "offshore-wind-farm": ["Wind Turbines at Rhyl Flats", "David Dixon", "by-sa/2.0", 640, 480,
    "Several white wind turbines standing in the sea under a hazy blue sky, with more turbines faint in the distance.",
    {url: "https://www.geograph.org.uk/photo/4443736", label: "Wind Turbines at Rhyl Flats"}],
  "mitosis-three-stages": ["Human chromosomes at three stages of mitosis", "Laura Trinkle-Mulcahy", "by/4.0", 640, 212,
    "Three glowing human cells on a black background. The chromosomes are blue, clumped in the first cell, stretched into two groups in the second, and in two separate masses in the third, with red spindle fibres around them.",
    {url: "https://wellcomecollection.org/works/vg5fkerk", label: "Human chromosomes at three stages of mitosis, Wellcome Collection"}],
  "rondonia-deforestation": ["Deforestation, Rondonia, Brazil (STS046-103-053)", "NASA", "pd", 640, 640,
    "A view from space of dark green forest broken up by many reddish-brown patches of cleared land, with straight tracks and roads between them and a small town in the lower middle.",
    {url: "https://images.nasa.gov/details/sts046-103-053", label: "STS046-103-053, NASA Image and Video Library"}],
  "iron-filings-magnet": ["Bar magnet with iron filings", "MikeRun and Vera Wurmsdobler", "by-sa/4.0", 640, 352,
    "A bar magnet with a green south end and a red north end, labelled S and N, lying in a grey background of fine iron filings that curve from one end round to the other and crowd close together near the ends.",
    {url: "https://commons.wikimedia.org/wiki/File:Bar-magnet-iron-filings_max.jpg", label: "Bar-magnet-iron-filings max.jpg, Wikimedia Commons"}],
  "breast-cancer-spheroid-sem": ["Breast cancer cell spheroid, SEM", "Izzat Suffian, David McCarthy and Khuloud T. Al-Jamal", "by/4.0", 640, 516,
    "Two rounded lumps of cells on a black background, each a tight cluster of cancer cells with a bumpy surface. They are coloured blue and gold, with small red patches and round red bumps scattered over them.",
    {url: "https://wellcomecollection.org/works/bx4777dc", label: "Breast cancer cell spheroid, SEM, Wellcome Collection"}],
  "dna-double-helix-model": ["DNA double helix", "Peter Artymiuk", "by/4.0", 640, 495,
    "A computer model of a short piece of DNA lying sideways on a black background, made of many round balls packed tightly together in white, red, blue and purple. The two strands twist around each other along the length of the model.",
    {url: "https://wellcomecollection.org/works/xqjw3c8q", label: "DNA double helix, Wellcome Collection"}],
  "bunsen-burning-paper": ["", "", "author", 800, 450,
    "A hand holds a purple paper towel in a tall orange-yellow Bunsen burner flame. The paper is catching fire and flames are rising above it. The metal barrel of the burner and its orange gas tube stand on a blue-grey bench."],
  "bracket-fungus-on-tree-base": ["", "", "author", 720, 960,
    "The base of a large tree trunk with many brown fungi growing out of the bark in overlapping tiers. Green moss grows around the roots at the bottom."],
  "sea-lettuce-in-rocky-gully": ["", "", "author", 540, 960,
    "A narrow gully between wet grey rocks. Bright green, thin, crinkled seaweed called sea lettuce lines the sides of the gully."],
  "meadow-beside-new-houses": ["", "", "author", 960, 720,
    "A meadow of tall grasses with pink seed heads and purple thistle-like flowers. Red-brick houses stand beside it, and one is still a timber frame with scaffolding."],
  "cattle-field-with-hedgerows": ["", "", "author", 960, 720,
    "Three pale brown and white cattle stand on short grass in the foreground. Behind them, fields rise and fall, separated by hedgerows and lines of trees under a blue evening sky."],
  "moth-on-pebbledash-wall": ["", "", "author", 720, 960,
    "A moth with mottled dark brown wings folded over its back rests on a grey pebbledash wall. The wall is made of small stones set in cement, and the moth's colours are close to the wall's."],
  "stained-cells-light-microscope": ["", "", "author", 528, 742,
    "Pink-purple stained cells seen through a light microscope against a pale background. One cell has finger-like projections spreading out, and a round, darker nucleus can be seen in each cell. The tip of a dissecting needle points in from the right."],
  "plant-section-vascular-bundles": ["", "", "author", 720, 960,
    "A thin slice of plant tissue seen through a light microscope. Three bundles of small cells, each ringed in red and containing large round open vessels, sit in a field of large pale cells."],
  "xylem-cells-thick-red-walls": ["", "", "author", 720, 960,
    "Close view through a light microscope of large rounded cells with thick red-stained walls and empty centres, beside smaller blue-green cells. Some of the small cells contain a dark nucleus."],
  "painkiller-suspension-box": ["", "", "author", 960, 1280,
    "Back of a red box of Calpol SixPlus sugar free suspension, held in a hand. The label says it contains paracetamol, gives warnings, and states that each 5 ml contains 250 mg of paracetamol. Raised dots of braille run across the box."],
  "antibiotic-capsules-dispensing-label": ["", "", "author", 1362, 935,
    "A white box of lymecycline 408 mg hard capsules with two pharmacy labels. One reads 28 lymecycline capsules, one to be taken each day. The other says to space doses evenly through the day and take until the course is finished, unless told to stop. The patient name, dates, pharmacy branch and phone number and the signature are blurred."],
  "blood-film-neutrophil": ["Blood-neutrophil1.jpg", "Echinaceapallida", "by-sa/4.0", 300, 300,
    "A stained blood film. A large pale cell in the middle has a purple nucleus split into four lobes. Paler pink red blood cells, with lighter centres, surround it and have no purple nucleus."],
  "phagocytosis-tem": ["TEM of cell performing phagocytosis", "Dr Jeremy Skepper", "by/4.0", 640, 589,
    "A black and white electron micrograph of a large white blood cell. A round, dark cell sits inside a pocket at the lower right of its cytoplasm, where it is being digested.",
    {url: "https://wellcomecollection.org/works/tkvkaupc", label: "TEM of cell performing phagocytosis, Wellcome Collection"}]
};

function link(text, href) {
  const anchor = node("a", text);
  anchor.href = href;
  return anchor;
}

export function photo(id, title, note, tile = false) {
  const [source, author, licence, width, height, alt, origin] = photos[id];
  const figure = node("figure", "", "catchup-picture");
  const image = node("img", "", "catchup-photo" + (tile ? " catchup-photo-tile" : ""));
  image.src = (licence === "own" ? "/assets/clinical-photos/" : licence === "author" ? "/assets/own-photos/" : licence === "meade" ? "/assets/contributed-photos/" : "/assets/catchup-photos/") + id + ".webp";
  image.width = width;
  image.height = height;
  image.alt = alt;
  image.loading = "lazy";
  const caption = node("figcaption");
  if (licence === "own" || licence === "author") {
    const credit = node("small");
    const terms = link(licence === "own" ? "Image generated by author" : "Author's own photograph", "/terms/");
    terms.className = "own-work-credit";
    credit.append(terms);
    caption.append(node("strong", title), node("span", note), credit);
    figure.append(image, caption);
    return figure;
  }
  if (licence === "meade") {
    const credit = node("small", "Mr R Meade, with permission");
    caption.append(node("strong", title), node("span", note), credit);
    figure.append(image, caption);
    return figure;
  }
  const credit = node("small");
  const assetTitle = source.replace(/\.[^.]+$/, "");
  credit.append(origin ? link(origin.label, origin.url) : link(assetTitle, "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(source.replaceAll(" ", "_"))),
    " · " + author + " · ",
    licence === "pd" ? "Public domain" :
      link("CC " + licence.replace("/", " ").toUpperCase(), "https://creativecommons.org/licenses/" + licence + "/"),
    origin && origin.change ? " · " + origin.change :
    (id === "copper-deposit" ? " · still from the video, converted to WebP" :
      id === "granite" ? " · converted to WebP" : id === "blood-film-neutrophil" ? " · cropped to one cell, resized and converted to WebP" : id === "molten-salt" ? " · cropped, resized and converted to WebP" : " · resized and converted to WebP"));
  caption.append(node("strong", title), node("span", note), credit);
  figure.append(image, caption);
  return figure;
}
