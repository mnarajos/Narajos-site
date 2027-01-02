// Photographs for the written GCSE Learn pages. Each entry names a photo registered in catchup-photos.js and the part it follows.
// The lesson text must refer to the photo, and the note must claim only what the photo shows.
import { alphaScattering, aluminiumCell, rfDistances, sodiumShells, strongWeakAcid, twoAtomModels, catalystProfile, chainLengthTrends, firstAlkanes, greenhouseEffect, polymerForces, potableSteps, rustingTubes, crackingMolecules, ionicTransfer, threeBonds, weakForces, concentrationBeakers, gasVolumes, limitingParticles, massByRatio, moleRoutes, solutionMoles, concentrationCollisions, equilibriumRates, pressureEquilibrium, rateGraph, surfaceAreaCubes } from "./gcse-learn-chemistry-drawings.js";
import { antibodySpecific, outputOverTwoDays, phagocytosisStages, solarSystem } from "./gcse-learn-figures.js";
import { bloodVesselSections, coronaryNarrowed, doubleCirculation, extractionByReactivity, heartSection, heatingWaterAluminium, oxygenToCarbon, resistorsTwoWays, specificHeatApparatus, thermistorLdrGraphs, wireLengthGraph } from "./gcse-learn-figures.js";
import { alloyLayers, diamondStructure, graphiteLayers, groupOneShells, measureCellImage, metalStructure, plantCellLabelled, sodiumChlorideDotCross } from "./gcse-learn-figures.js";
import { chemistryStateChanges, ionBallStick, ionCountModel, agarCubes, alphaEquation, animalCellLabelled, aqueousRules, atomLithium, balancedMagnesium, ballStores, breedingLargerFlowers, cellCycleThree, chlorineIsotopes, coilForces, contraceptionSites, controlSystem, distanceTimeThree, endocrineGlands, exoEndoCups, formulaMassSum, fractionatingColumn, heatingIce, hydrogenChlorideDotCross, ionAttraction, ionChargeSteps, ionLattice, irradiationContamination, ivThreeGraphs, leafTissues, limitingOneLine, limitingTwoLines, malariaVector, mendeleevGaps, mosaicLeaf, motorEnergyFlow, muscleCell, neutralisationGraph, openSealedFlask, osmosisMassGraph, osmosisMembrane, pathogenDamage, penetrationThree, photosynthesisInOut, placeboCapsules, reactivityLadder, resistantStrain, respirationCompare, saltNames, saltThreeStages, sameCurrentLoop, selectionSteps, seriesParallelCompare, sexPunnettSquare, stateChanges, statesDensity, vapourGradient, voltmeterParallel } from "./gcse-learn-figures.js";
import { antibodyTwoResponses, directAlternating, energyUsefulWasted, enzymeTemperatureCurve, flemingDirections, gasCollisions, glucoseAfterMeal, halfLifeGraph, heartRateExercise, heatingTwoFlats, iodineSpottingTile, leadBromideCell, menstrualHormoneRoles, nationalGridFlow, powerTwoMotors, profileEndothermic, profileExothermic, punnettHeterozygous, threeCoreCable, velocityTimeThree } from "./gcse-learn-figures.js";
import { glucoseIntoCells, alveolusCapillary, bacterialCell, carbonCycle, enzymeDenatured, insulinGeneTransfer, meiosisStages, plantTransport, reflexArc, rootHairIons, synapseChemical, thyroxineFeedback } from "./gcse-learn-biology-drawings.js";
import { barMagnetField, solenoidField, wireField, addingForces, carFreeBody, emSpectrum, fallingForces, leslieCube, pushWall, refractionBlock, resolveForce, skydiverGraph, springGraph, stoppingBars, trolleyCollision, waveMeasurements, waveSpeed, waveTypes, weightEarthMoon, workDoneBox, accelerationGraph, balancedMotion, forceAndMass, distanceTimeGraph, rulerDrop, vectorArrows, trolleySetup, emHarm, emUses, rippleTank, stringWaves } from "./gcse-learn-physics-drawings.js";
import { stoppingGraph, stoppingTypicalBars } from "./gcse-learn-physics-triple-drawings.js";

// An entry with "build" is a drawn figure placed among a lesson's photographs.
import { gcseLearnFigures } from "./gcse-learn-figures.js";
export const gcseLearnPhotos = {
  "c1-atoms": {after: 1, id: "stalactite-in-cave", title: "A compound in a cave",
      note: "The rock hanging from the roof of this cave is a stalactite. It is mostly calcium carbonate, CaCO₃. This compound always has one calcium atom for every carbon atom and every three oxygen atoms."},
  "b5-bodytemp": [{after: 1, animation: "own-thermal-imaging-camera"}, ...[].concat(gcseLearnFigures["b5-bodytemp"])],
  "p5-stopgraphs": [{after: 0, build: stoppingTypicalBars}, {after: 2, build: stoppingGraph}],
  "p1-insulators": [
    {after: 0, id: "insulated-can-and-stop-clock", title: "Testing wool as an insulator",
      note: "The can is wrapped in wool. A thermometer and a stop-clock show how its temperature changes with time."}
  ],
  "p4-background": [
    {after: 0, id: "granite-and-gneiss", title: "Rocks",
      note: "Some rocks, such as granite (photo A), are a natural source of background radiation."}
  ],
  "p5-impulse": [
    {after: 1, id: "crash-test-belt-and-airbag", title: "An air bag in a crash test",
      note: "The air bag makes the change in momentum take longer, so the force on the dummy is smaller."}
  ],
  "p6-colour": [
    {after: 0, id: "rainbow-in-waterfall-spray", title: "A rainbow",
      note: "A rainbow shows the colours of visible light spread out. Red is at one end and violet at the other."}
  ],
  "p6-blackbody": [
    {after: 0, id: "infrared-camera-and-screen", title: "Seeing infrared radiation",
      note: "The camera at the top detects infrared radiation and the screen shows it as colours. The people's faces are hotter than the background, so they emit more infrared."}
  ],
  "c3-molar": [
    {after: 0, id: "hydrochloric-acid-bottle-hazards", title: "A labelled concentration",
      note: "The M on this label means mol/dm³, so the label tells you how many moles of acid are in each 1 dm³."}
  ],
  "c3-gasvol": [
    {after: 0, id: "gas-syringe-and-stop-clock", title: "Measuring a volume of gas",
      note: "A gas syringe measures the volume of gas made in a reaction. Here a stop-clock is used to time it too."}
  ],
  "c3-yield": [
    {after: 0, id: "filtering-under-reduced-pressure", title: "Filtering a product",
      note: "Some of a product can be left behind in a flask or on filter paper, so the yield is lower than the maximum."}
  ],
  "c4-titration": [
    {after: 1, id: "titration-flask-swirled-under-burette", title: "Swirling during a titration",
      note: "The flask is swirled over a white tile as liquid is added from the burette, so a colour change is easy to see."}
  ],
  "c4-titrcalc": [
    {after: 0, id: "pipette-filling-conical-flask", title: "A known volume",
      note: "This volumetric pipette measures 25 cm³ of solution. In the calculation, change cm³ into dm³ by dividing by 1000."}
  ],
  "c7-natural": [
    {after: 2, id: "leaf-starch-iodine", title: "Starch in a leaf",
      note: "Iodine has turned parts of this leaf blue-black. Those parts contain starch, a natural polymer of glucose."}
  ],
  "c8-anions": [
    {after: 1, id: "white-precipitate-in-a-test-tube", title: "A precipitate",
      note: "A precipitate is a solid that forms in a solution. This one is white. Its colour, and the reagents added, help you to name the ion."}
  ],
  "c10-corrosion": [
    {after: 0, id: "rusty-chain-on-grass", title: "A rusty chain",
      note: "This iron chain has been left outside, in the air and the rain. Both water and oxygen are needed for it to rust."}
  ],
  "c10-alloys": [
    {after: 0, id: "bronze-lion-statue", title: "A bronze statue",
      note: "This statue is made of bronze, an alloy of copper and tin. Its green surface has formed by reaction with substances in the air."}
  ],
  "b5-plants": [
    {after: 0, id: "succulent-leaning-to-window", title: "Growing towards the light",
      note: "This plant's stem has bent towards the window. Growth towards light is called phototropism."},
    {after: 1, id: "stem-bent-upwards", title: "A stem that turned upwards",
      note: "This stem leans over to one side, but the end has turned and grown upwards. Shoots grow against gravity and towards light."},
    {after: 2, id: "clinostat-with-cress-seedlings", title: "A clinostat",
      note: "A clinostat is used to investigate tropisms. It turns the seedlings slowly, so gravity or light from one side acts on all sides in turn. The shoots then do not bend in one direction. It is compared with seedlings that are not turned."}
  ],
  "b6-darwin": [
    {after: 0, id: "darwin-portrait-barraud", title: "Charles Darwin",
      note: "Darwin developed the idea of natural selection and published it in 1859."}
  ],
  "b6-speciation": [
    {after: 1, id: "darwin-finches-gould", title: "Finches from the Galápagos Islands",
      note: "These finches, collected on Darwin's voyage, have very different beaks. Populations living apart can change in different ways."}
  ],
  "b6-mendel": [
    {after: 0, id: "gregor-mendel-portrait", title: "Gregor Mendel",
      note: "Mendel was a monk who carried out breeding experiments with plants."}
  ],
  "b6-dnastructure": [
    {after: 0, id: "dna-double-helix-model", title: "A model of DNA",
      note: "A computer model of a short piece of DNA. Its two long strands twist round each other to form a double helix."}
  ],
  "b7-envchange": [
    {after: 1, id: "barn-swallow-in-flight", title: "A swallow",
      note: "Swallows spend the British summer here and fly to Africa before winter, so where they are found changes with the season."}
  ],
  "b6-sexasex": [
    {after: 1, id: "plantlets-on-leaf-edge", title: "Small plants on a leaf",
      note: "Tiny new plants are growing along the edge of this leaf. Only one parent is involved, so this is asexual reproduction."}
  ],
  "b6-cloning": [
    {after: 0, id: "cuttings-rooting-in-test-tubes", title: "Cuttings growing roots",
      note: "Cuttings from succulent plants are standing in water. Fine new roots have grown from the cut ends of some of them. Each new plant is a clone of its parent."}
  ],
  "b3-mabuses": [
    {after: 0, id: "lateral-flow-test-control-line-only", title: "A test strip with antibodies",
      note: "Pregnancy tests use a strip like this, with monoclonal antibodies on it. This is a different rapid test: only the control line (C) shows."},
    {after: 1, id: "dupilumab-prefilled-syringe", title: "A monoclonal antibody as a medicine",
      note: "This pre-filled syringe has a needle inside its plastic case. It injects dupilumab, a monoclonal antibody. It binds to a receptor on some cells and blocks signals that cause inflammation. It treats conditions such as severe eczema and asthma. It is a protein, so it is injected, not swallowed, and kept in a fridge so that it does not denature. Names ending in mab often show a monoclonal antibody."}
  ],
  "b3-plantdetect": [
    {after: 0, id: "leaf-miner-tracks", title: "Damage on a leaf",
      note: "Pale patches and tracks show where leaf tissue has been eaten from inside. A small larva, an insect pest, can be seen beside one patch."},
    {after: 0, id: "mealybugs-on-jade-stem", title: "Pests on a stem",
      note: "The white, cotton-like clumps on this jade plant are mealybugs. They are small insects that feed on sap. Seeing pests is one sign that a plant is unhealthy."}
  ],
  "b3-plantdefence": [
    {after: 1, id: "gorse-spines-close", title: "Gorse spines",
      note: "This gorse shoot is covered in sharp spines, which help to stop animals eating it."},
    {after: 1, id: "mimosa-stem-hairs-magnified", title: "Hairs on a stem",
      note: "Fine hairs cover this Mimosa stem, seen magnified. Hairs can deter animals from feeding on a plant."},
    {after: 1, animation: "own-mimosa-leaves-folding-when-touched"},
    {after: 1, id: "mimosa-leaflet-bases-magnified", title: "Where the leaf folds",
      note: "Mimosa leaflets, seen magnified. When a leaf is touched, water moves out of cells in the pale swellings at the base of each leaflet, so the leaflets fold."},
    {after: 2, id: "peace-lily-yellow-leaves", title: "Why have these leaves turned yellow?",
      note: "One possible cause is a lack of magnesium ions, which plants need to make chlorophyll. Old age or too much or too little water can also turn leaves yellow. How could a grower find out which it is?"}
  ],
  "b7-foodsecurity": [
    {after: 0, id: "barley-ears-in-field", title: "A barley field",
      note: "Food security depends on harvests like this barley. Failed rains, new pests and new pathogens can all make a harvest smaller."}
  ],
  "b7-decay": [
    {after: 0, id: "banana-with-mould", title: "A banana starting to decay",
      note: "The fuzzy growth on the black tip looks like mould. Mould is a fungus, one of the decomposers."},
    {after: 0, id: "pin-mould-on-twig", title: "Mould on a twig",
      note: "Mould is growing on this twig. The fine white threads are the fungus spreading over the wood. The tiny black spheres look like its spore cases. Mould is one of the decomposers."},
    {after: 0, id: "frosty-fallen-leaves", title: "Leaves in the frost",
      note: "These fallen leaves are covered in frost. In cold conditions the enzymes of decomposers work slowly, so the leaves decay slowly."}
  ],
  "b5-water": [
    {after: 1, id: "kidney-cut-open-labelled", title: "A kidney cut in half",
      note: "An animal kidney cut lengthways. The kidneys filter the blood, and urine collects in the renal pelvis before it leaves."}
  ],
  "b1-active": [
    {after: 2, build: rootHairIons},
    {after: 2, id: "lettuce-roots-hydroponics", title: "Lettuce roots",
      note: "This lettuce was grown in a plastic tube, not in soil. Water that contains mineral ions flows past its roots. The root hair cells absorb the ions."}
  ],
  "b2-enzymes": [
    {after: 1, build: enzymeDenatured},
    {after: 2, build: enzymeTemperatureCurve},
    {after: 3, id: "fried-egg-white-set", title: "Egg white after heating",
      note: "Egg white contains a lot of protein. Raw egg white is clear. The high temperature has changed the shape of the protein molecules, so the egg white is now white and solid. It does not change back when it cools."}
  ],
  "b2-enzymes2": [
    {after: 1, id: "iodine-spotting-tiles-and-stop-clock", title: "Equipment for this practical",
      note: "Each hollow in the two spotting tiles holds a drop of iodine solution. One drop has turned blue-black. The test tubes are in a rack. The stop-clock measures the time."},
    {after: 2, build: iodineSpottingTile}
  ],
  "b3-vaccination": [
    {after: 0, id: "vaccination-injection", title: "A vaccination",
      note: "A healthcare worker injects a vaccine into a person’s upper arm."},
    {after: 3, build: antibodyTwoResponses}
  ],
  "b4-exercise": [
    {after: 0, id: "oxygen-use-test-on-treadmill", title: "A fitness test",
      note: "This soldier is running on a treadmill. The mask is connected to equipment that measures how much oxygen her body uses as she runs."},
    {after: 1, build: heartRateExercise}
  ],
  "b5-nervous": [
    {after: 0, id: "brain-mri-side-view", title: "Part of the central nervous system",
      note: "This scan shows the inside of a head from the side. The face is on the left. The brain fills the skull. The top of the spinal cord goes down into the neck."},
    {after: 2, build: reflexArc},
    {after: 3, build: synapseChemical}
  ],
  "b5-glucose": [
    {after: 0, id: "blood-glucose-meter-reading", title: "Measuring the blood glucose concentration",
      note: "A drop of blood is put on a test strip. The meter measures the glucose concentration of the blood. This reading is 5.3 mmol/l."},
    {after: 1, build: glucoseIntoCells},
    {after: 2, build: glucoseAfterMeal}
  ],
  "b5-repro": [
    {after: 1, id: "ovary-follicles-rhesus-monkey", title: "Follicles in an ovary",
      note: "This is part of the ovary of a monkey, seen with a light microscope. The round shapes are follicles. A follicle is a small sac that holds one egg cell. The follicles are different sizes."},
    {after: 2, build: menstrualHormoneRoles}
  ],
  "b6-alleles": [
    {after: 2, id: "black-mouse-and-white-mouse", title: "Two phenotypes",
      note: "A: a mouse with black fur. B: a mouse with white fur. Fur colour is a phenotype, so you can see it. You cannot see the genotype."},
    {after: 3, build: punnettHeterozygous}
  ],
  "c4-electro": [
    {after: 3, build: leadBromideCell},
    {after: 3, id: "lead-and-bromine", title: "The two elements in lead bromide",
      note: "A: lead is a grey metal. B: bromine is a dark red-brown liquid, with orange-brown gas above it. The bromine is in a sealed tube because it is toxic."}
  ],
  "c5-profiles": [
    {after: 0, id: "match-catching-light", title: "A match as it lights",
      note: "A match does not light by itself at room temperature. When you rub it on the box, friction heats the head. Then the particles have enough energy to react."},
    {after: 2, build: profileExothermic},
    {after: 3, build: profileEndothermic}
  ],
  "p1-conserve": [
    {after: 2, build: energyUsefulWasted},
    {after: 3, id: "motorbike-chain-and-sprocket", title: "Moving parts on a motorbike",
      note: "The chain turns the back wheel. The links of the chain rub against each other and against the teeth of the wheel."}
  ],
  "p1-power": [
    {after: 1, id: "filament-lamp-60-watt", title: "The power of a lamp",
      note: "The marking on the glass includes 230 V and 60 W. So the power of this lamp is 60 W."},
    {after: 3, build: powerTwoMotors},
    {after: 5, id: "bay-with-height-labels", title: "Two heights above sea level",
      note: "The labels show the height of the beach and of the cliff-top path. The heights are example values for these questions."}
  ],
  "p2-mains": [
    {after: 0, build: directAlternating},
    {after: 1, id: "charger-input-label", title: "Mains differs between countries",
      note: "UK mains is about 230 V at 50 Hz. In the USA it is about 120 V at 60 Hz. This label lists an input of 110 to 220 V, so 230 V is above its range. Check the label before you plug in a device."},
    {after: 2, build: threeCoreCable},
    {after: 2, id: "uk-plug-wiring-inside", title: "Inside a plug",
      note: "The three wires of the cable go to different places in the plug. One of them is connected to the fuse, which is the small tube on the right."}
  ],
  "p2-grid": [
    {after: 0, build: nationalGridFlow},
    {after: 3, id: "pylon-leicestershire", title: "Transmission cables on a pylon",
      note: "This pylon is in Leicestershire. It holds the transmission cables high above the ground, because their potential difference is dangerous."},
    {after: 4, id: "substation-transformer", title: "A transformer",
      note: "This transformer is at a substation. The fence keeps people away from it."}
  ],
  "p3-latent": [
    {after: 0, build: heatingTwoFlats},
    {after: 1, id: "glass-kettle-boiling", title: "Water boiling in a kettle",
      note: "The bubbles are water vapour. The kettle is still supplying energy, but the temperature of the boiling water stays at about 100 °C."}
  ],
  "p3-gas": [
    {after: 3, build: gasCollisions},
    {after: 3, id: "spray-can-pressurised-label", title: "The label on a spray can",
      note: "The gas in a spray can is at a high pressure. Part of the label says ‘Do not expose to temperatures…’. The rest of the line is hidden, because the can is curved."}
  ],
  "p4-halflife": [
    {after: 1, id: "pet-scanner", title: "A PET scanner",
      note: "Before a PET scan, a small amount of a radioactive isotope is put into the patient’s blood. The isotope has a short half-life, so its activity falls quickly after the scan."},
    {after: 2, build: halfLifeGraph}
  ],
  "p5-vtgraph": [
    {after: 0, build: velocityTimeThree},
    {after: 1, id: "car-speedometer-53-mph", title: "A speedometer",
      note: "This speedometer shows the speed at one moment: 53 mph. A velocity–time graph shows how the velocity changes during the whole journey."}
  ],
  "p7-motor": [
    {after: 0, id: "simple-homopolar-motor", title: "A very simple motor",
      note: "A screw with a disc magnet on its head hangs from a battery. The wire completes the circuit. A current flows through the magnet and the screw. They are in a magnetic field, so there is a force on them and they spin."},
    {after: 1, build: flemingDirections}
  ],
  "b6-evolution": [
    {after: 1, build: selectionSteps},
    {after: 2, id: "peppered-moths-dark-and-pale", title: "Two forms of the peppered moth",
      note: "Two peppered moths found in England in 2025. They are the same species. This is variation. The dark form first appeared because of a mutation."}
  ],
  "b2-lungs": [
    {after: 1, build: alveolusCapillary},
    {after: 2, id: "lung-stitched-practice", title: "Lung tissue used to practise surgery",
      note: "This is part of an animal lung that was used to practise surgery. An edge of the lung has been closed with staples and blue stitches. The metal tool puts in the staples. Medical students and doctors practise like this before they operate on patients. Lung tissue is soft and spongy because it contains millions of alveoli."},
    {after: 4, id: "emphysema-lung-sem", title: "Lung tissue damaged by emphysema",
      note: "Lung tissue seen with a scanning electron microscope. The walls between the alveoli have broken down and left large spaces. So the surface area for gas exchange is smaller."}
  ],
  "b2-transpiration": [
    {after: 0, build: plantTransport},
    {after: 1, id: "xylem-cells-thick-red-walls", title: "Xylem cells in a plant",
      note: "The large cells with thick, red-stained walls and empty centres are xylem cells. The walls are strengthened with lignin."},
    {after: 3, animation: "own-aphids-and-ants-on-stem"}
  ],
  "p2-resistance": [
    {after: 2, build: voltmeterParallel},
    {after: 3, id: "resistance-wire-apparatus-and-clip", title: "Finding the resistance of a wire",
      note: "A: the ammeter, the voltmeter and the power supply are behind a metre rule. B: the wire lies along the rule. A crocodile clip grips the wire, and you move the clip to change the length."},
    {after: 4, build: wireLengthGraph}
  ],
  "p2-series": [
    {after: 2, build: seriesParallelCompare},
    {after: 2, id: "extension-lead-three-plugs", title: "Sockets in parallel",
      note: "The four sockets in this extension lead are connected in parallel. Three are in use. Each appliance that you plug in gets the full potential difference of the supply."},
    {after: 3, build: resistorsTwoWays}
  ],
  "p4-decay": [
    {after: 1, id: "geiger-counter-on-tree-chernobyl", title: "Measuring a count rate",
      note: "This detector uses a Geiger–Müller tube. It reads 2518 CPS, which means 2518 counts per second. The tree is near Chernobyl, where a nuclear reactor exploded in 1986."},
    {after: 3, build: penetrationThree},
    {after: 1, id: "school-geiger-counter", title: "A Geiger–Müller counter",
      note: "This counter has a Geiger–Müller tube inside its black case. The radiation goes in at the end of the tube."},
    {after: 3, id: "radiation-absorber-set", title: "Testing penetrating power",
      note: "These thin sheets are absorbers made of paper and aluminium, with space for lead. Place one between a source and a detector, then compare the count rate."}
  ],
  "p4-equations": [
    {after: 0, id: "smoke-detector-americium-241", title: "Americium-241 in a smoke detector",
      note: "Some smoke detectors contain a very small amount of americium-241. The number 241 is its mass number."},
    {after: 2, build: alphaEquation}
  ],
  "p5-dtgraph": [
    {after: 0, build: distanceTimeThree},
    {after: 3, id: "car-dashboard-stationary", title: "A stationary car",
      note: "The car is stationary, so its speed is 0 mph. Its total distance stays at 24 198 miles until it moves again."}
  ],
  "p7-motors": [
    {after: 1, build: coilForces},
    {after: 1, id: "toy-motor-horseshoe-magnet", title: "A toy motor, probably from about 1950",
      note: "The green part is the magnet. The copper coil is between its poles. The coil and the rod turn when there is a current in the coil."}
  ],
  "p2-components": [
    {after: 1, id: "filament", title: "The filament of a lamp",
      note: "The filament is a thin coil of wire. A current makes it so hot that it glows. Its resistance increases as its temperature increases."},
    {after: 1, build: ivThreeGraphs},
    {after: 4, build: thermistorLdrGraphs}
  ],
  "c2-ioniccmp": [
    {after: 0, build: ionLattice},
    {after: 5, build: ionCountModel},
    {after: 6, build: ionBallStick},
    {after: 1, id: "salt-crystals-cubes", title: "Crystals of sodium chloride",
      note: "Each crystal is close to a cube, with flat faces. The ions inside are in a regular pattern, which gives the crystal its shape."}
  ],
  "c3-gasmass": [
    {after: 1, id: "magnesium-ribbon-burning", title: "Magnesium burning in air",
      note: "The magnesium reacts with oxygen from the air and makes magnesium oxide, which is a white solid. The magnesium oxide has a greater mass than the magnesium."},
    {after: 4, build: openSealedFlask}
  ],
  "p5-speed": {after: 2, id: "carousel-horses-at-night", title: "Same speed, different velocities",
    note: "Horses on opposite sides of a turning carousel move in opposite directions. Even at the same speed, their velocities are different."},
  "b2-foodtests": [
    {after: 0, id: "benedicts-glucose-series-0-to-10", title: "Benedict’s test on a series of glucose solutions",
    note: "Six tubes after the Benedict’s test, numbered 0, 2, 4, 6, 8 and 10. The colour changes from bright blue in the first tube, through green, to olive green in the last. The glucose concentration increases from left to right, and the tube numbered 0 has no glucose."},
    {after: 3, id: "food-tests-four-positive-results", title: "Four positive food tests",
    note: "Four tubes, left to right: blue-black (iodine test for starch), yellow-brown (Benedict’s test), purple (biuret test for protein) and cloudy white (ethanol emulsion test for lipid)."}
  ],
  "b6-fossils": [
    {after: 0, id: "ammonite", title: "A fossil ammonite",
    note: "A coiled ammonite shell from Yorkshire. The hard shell was buried and preserved in rock, so its ribbed spiral shape can still be seen millions of years later."},
    {after: 0, id: "dinosaur-footprints-colorado", title: "Dinosaur footprints",
      note: "Footprints in rock in Colorado, USA. The ground was soft when the dinosaurs walked on it, and later it became rock. No part of a dinosaur is preserved here, only the marks that its feet made."},
    {after: 1, id: "fossil-fish-on-slab", title: "A fossil fish",
      note: "The dark shape in this rock is the outline of a fish, Cheiracanthus, which is now extinct. To leave a trace like this, a body has to be covered by mud or sand before it is eaten or rots away. That does not happen often, which is one reason the fossil record has gaps."}
  ],
  "c2-giantcov": [
    {after: 0, build: diamondStructure},
    {after: 1, build: graphiteLayers},
    {after: 1, id: "diamond-graphite", title: "Graphite and diamond",
    note: "Both are pure carbon. Graphite (left) is dark, shiny and soft. A diamond (right) is clear and very hard. The difference is in how the atoms are bonded."}
  ],
  "b2-blood": [
    {after: 1, id: "red-blood-cells-sem-close-up", title: "The shape of red blood cells",
      note: "Red blood cells seen with a scanning electron microscope. The colour is added by computer. Look for the dip in the middle of each cell. There is one on each side, and this makes the biconcave disc shape."},
    {after: 2, id: "blood-film-neutrophil", title: "A white blood cell among red blood cells",
    note: "A stained blood film. The white blood cell in the middle has a purple nucleus split into lobes. The paler pink red blood cells around it have no nucleus."}
  ],
  "b1-pro": [
    {after: 1, build: bacterialCell},
    {after: 1, id: "e-coli-sem", title: "A prokaryote: E. coli bacteria",
    note: "Each rod is one bacterial cell. The scale bar at the bottom is 2 micrometres, so these cells are very small."},
    {after: 2, id: "cheek-cell-with-bacteria", title: "Comparing sizes",
      note: "A is the nucleus of a human cheek cell. B marks some bacteria from the mouth. Each bacterium is far smaller than the cheek cell, and is not much bigger than a dot at this magnification."}
  ],
  "b1-stem": [
    {after: 1, id: "neurons-from-embryonic-stem-cells", title: "Nerve cells grown from stem cells",
    note: "These nerve cells were grown from embryonic stem cells. The green threads are parts of the nerve cells and the blue dots are nuclei. The colours come from fluorescent stains."},
    {after: 1, id: "pollarded-plane-new-shoots", title: "New shoots after pollarding",
      note: "This tree has been pollarded, which means that its branches were cut back to the same places. Many new shoots have grown from each knobbly end. Dividing cells in meristem tissue make the new growth."}
  ],
  "b1-sav": [
    {after: 0, build: agarCubes},
    {after: 1, id: "amoeba-proteus-pseudopodia", title: "A single-celled organism: an amoeba",
    note: "An amoeba is one cell, less than 1 mm long. Oxygen diffuses in across its cell membrane and reaches the whole cell."},
    {after: 2, id: "villi-human-small-intestine", title: "Villi in the human small intestine",
    note: "Each finger-shaped projection is a villus. Together, the villi give the small intestine a large surface area for absorbing food. The colours come from stains."}
  ],
  "b2-levels": {after: 0, id: "plant-stem-tissues-low-power", title: "Tissues in a plant stem",
    note: "A thin slice of a plant stem seen through a light microscope. The stem is an organ. The round groups of thick-walled cells and the larger, paler cells between them belong to different tissues."},
  "p5-weight": {after: 2, id: "astronaut-leaping-on-moon", title: "Jumping on the Moon",
    note: "Apollo 16 astronaut John Young jumps while he salutes, in 1972. His mass is the same as on Earth. His weight is smaller, because gravitational field strength is smaller on the Moon."},
  "c9-early": {after: 0, id: "volcano-eruption-from-space", title: "A volcano erupting",
    note: "The Cleveland Volcano in Alaska in 2006, seen from the International Space Station. The grey cloud is ash. Volcanoes also release gases, which cannot be seen here."},
  "c9-pollute": [
    {after: 1, id: "bunsen-flames-four-air-settings", title: "Bunsen flames with different amounts of air",
      note: "In flame 1, the air hole is closed. There is not enough oxygen, so the burning is incomplete, and hot soot makes the flame yellow. The air hole is opened further for each flame. In flame 4, it is fully open and the flame is blue."},
    {after: 2, id: "weathered-stone-lion", title: "A stone lion that has worn away",
      note: "The face of this carved lion has almost gone. Acid rain can cause damage like this, because it reacts with some types of stone, such as limestone and marble. Wind and ordinary rain also wear stone away."},
    {after: 3, id: "haze-over-eastern-china", title: "Haze over eastern China",
    note: "A satellite photo from December 2013. The grey haze contains particulates and hides much of the land below."}
  ],
  "p5-newton3": {after: 1, id: "space-shuttle-lift-off", title: "A rocket lifting off",
    note: "The rocket engines push hot gases downwards. The gases push the rocket upwards with a force of the same size."},
  "p1-gpe": [{after: 0, id: "person-on-stone-columns", title: "Standing higher up",
    note: "At the top of these stone columns, he has more energy in his gravitational potential store than he had at the bottom."},
    {after: 1, id: "staircase-from-above", title: "The height of a staircase",
      note: "To find the energy gained by climbing these stairs, use the vertical height from the bottom to the top. Do not use the distance along the stairs."},
    {after: 3, id: "stairs-climbed-in-a-week", title: "Flights of stairs climbed in one week",
      note: "A phone counted these flights of stairs. The bar for Saturday shows 109 flights."}
  ],
  "p6-infrared": [
    {after: 0, id: "toaster-elements-glowing", title: "Hot elements in a toaster",
    note: "The heating elements in this toaster are hot enough to glow. They also emit infrared radiation, which we cannot see. It heats the bread."},
    {after: 0, id: "thermal-camera-screen-neck", title: "A thermal camera picture",
      note: "A thermal camera detects the infrared radiation that skin emits and shows it as colours. The scale on the right links each colour to a temperature. Here the warmest skin looks white and red, and cooler skin looks yellow and green."}
  ],
  "c3-moles": {after: 1, id: "one-mole-of-four-substances", title: "One mole of four substances",
    note: "Each beaker holds one mole. From left: sucrose, labelled in Italian (342 g), copper sulfate, sodium chloride (58.5 g) and water (18 g). The number of moles is the same, but the masses and volumes differ. Blue copper sulfate crystals contain water, so their full formula is CuSO₄·5H₂O."},
  "c1-g1": [
    {after: 0, id: "potassium-under-oil", title: "Potassium stored in oil",
    note: "Small balls of potassium in a sealed tube of oil. The largest is about 0.5 cm across. The oil keeps the potassium away from air and water, because it reacts with both."},
    {after: 2, build: groupOneShells}
  ],
  "c1-g7": {after: 0, id: "chlorine-bromine-iodine-bulbs", title: "Chlorine, bromine and iodine",
    note: "From left: chlorine gas, bromine liquid with orange-brown vapour above it, and solid iodine with a little purple vapour. The bulbs are sealed because these substances are toxic."},
  "c6-catalysts": {after: 2, id: "catalytic-converter-cut-open", title: "Inside a catalytic converter",
    note: "A car's catalytic converter, cut open. The honeycomb gives a large surface area for a thin coating of catalyst. Harmful exhaust gases react there to form less harmful ones, and the catalyst is not used up."},
  "c7-fractional": [
    {after: 0, id: "oil-refinery-columns", title: "An oil refinery",
      note: "Most of the shorter towers with pipes and platforms are fractionating columns. The three tallest, plain towers are chimneys."},
    {after: 1, build: fractionatingColumn}
  ],
  "b3-pathogens": [
    {after: 1, build: pathogenDamage},
    {after: 3, id: "washing-hands-tippy-tap", title: "Washing hands to remove pathogens",
    note: "A tippy tap in Zimbabwe. It lets people wash their hands with only a little water in a place without running water."},
    {after: 2, id: "full-face-respirator", title: "A mask with filters",
      note: "This full face mask has a filter on each side. The filters trap very small particles, so that the wearer breathes in far fewer of them."}
  ],
  "b3-viral": [
    {after: 0, id: "measles-rash-on-skin", title: "The rash of measles",
    note: "Part of a person's back, from a medical book printed in 1908. The rash is red on pale skin. It can be harder to see on brown or black skin."},
    {after: 4, build: mosaicLeaf}
  ],
  "b3-bacterial": {after: 0, id: "salmonella-and-human-cell-sem", title: "Salmonella bacteria and a human cell",
    note: "Seen with an electron microscope. The colours are added by computer. Each red rod is one bacterium. The blue shape is part of one human cell, which is much larger."},
  "b3-fungprot": [
    {after: 0, id: "rose-black-spot-leaves", title: "Leaves of a rose with black spot",
    note: "Three leaves on the same plant. The dark patches are where the fungus is growing."},
    {after: 3, id: "anopheles-mosquito-feeding", title: "A mosquito feeding on blood",
    note: "An Anopheles mosquito on a person's skin in Australia. Its body is swollen and red with blood. Anopheles mosquitoes are the vectors of malaria in many warm countries."},
    {after: 4, build: malariaVector}
  ],
  "c1-particles": [
    {after: 0, build: atomLithium},
    {after: 2, id: "lithium-freshly-cut", title: "A piece of lithium",
      note: "This lithium is held in a gloved hand. The shiny side was freshly cut. The piece is made of a huge number of lithium atoms."}
  ],
  "c1-isotopes": [
    {after: 1, build: chlorineIsotopes},
    {after: 3, id: "chlorine-sample-and-relative-atomic-mass", title: "The relative atomic mass of chlorine",
      note: "The glass tube on the left holds chlorine gas. The pink tile gives the relative atomic mass of chlorine as 35.4527, which rounds to 35.5."}
  ],
  "c2-ionic2": [
    {after: 0, id: "sodium-and-chlorine", title: "A metal and a non-metal",
      note: "A: sodium, a metal. B: chlorine, a non-metal. It is a pale green gas, sealed in a glass tube. Sodium reacts with chlorine to make sodium chloride."},
    {after: 1, build: ionChargeSteps},
    {after: 3, build: ionAttraction},
    {after: 4, build: sodiumChlorideDotCross}
  ],
  "c3-conserve": [
    {after: 2, id: "lime-kilns-talybont", title: "Old lime kilns in Wales",
      note: "Limestone was heated in kilns like these. Limestone is mostly calcium carbonate. The calcium oxide that was made is also called lime."},
    {after: 3, build: balancedMagnesium}
  ],
  "c3-mr": [
    {after: 2, build: formulaMassSum},
    {after: 2, id: "carbon-dioxide-cylinder-label", title: "A cylinder of carbon dioxide",
      note: "This cylinder holds carbon dioxide for making fizzy drinks. The label gives the formula and the name."}
  ],
  "b4-rate": [
    {after: 1, build: limitingOneLine},
    {after: 3, id: "pondweed-lamp-near-and-far", title: "The pondweed practical",
      note: "A: the lamp is close to the tube. B: the lamp is further away, so the light intensity at the pondweed is lower. A ruler measures the distance, and the stop-clock times one minute."}
  ],
  "c4-solsalt": [
    {after: 2, build: saltThreeStages},
    {after: 3, id: "making-copper-sulfate-steps", title: "Making copper sulfate crystals",
      note: "A: warm sulfuric acid is stirred with black copper oxide. B: black solid stays in the filter paper, and a blue solution passes into the flask. C: the solution is heated over a beaker of hot water, which is a water bath. D: blue crystals of copper sulfate."}
  ],
  "c4-neutral": [
    {after: 1, id: "acid-base-and-copper-sulfate", title: "An acid, a base and the salt that they make",
      note: "A: sulfuric acid, which is colourless. B: copper oxide, which is a black base. C: blue crystals of copper sulfate, the salt that they make."},
    {after: 3, build: saltNames}
  ],
  "b5-endocrine": [
    {after: 0, id: "pancreas-insulin-stained", title: "Insulin in the pancreas",
      note: "A thin slice of a human pancreas, seen with a microscope. The insulin is stained red, so it shows which cells make this hormone. The cells around them do other jobs."},
    {after: 2, build: endocrineGlands}
  ],
  "b6-resist": [
    {after: 1, build: resistantStrain},
    {after: 2, id: "mrsa-bacteria-sem", title: "MRSA bacteria",
      note: "Clusters of MRSA bacteria, seen with an electron microscope. Each ball is one bacterium. The colours were added by computer."},
    {after: 3, id: "antibiotic-capsules-dispensing-label", title: "The label on a box of antibiotics",
      note: "Lymecycline is an antibiotic. The label tells the patient to take the capsules until the course is finished, unless they are told to stop."}
  ],
  "c1-ptable": [
    {after: 3, build: mendeleevGaps},
    {after: 4, id: "gallium-and-germanium", title: "Two elements that filled the gaps",
      note: "Gallium (left) is in the gap that Mendeleev left under aluminium. Germanium (right) is in the gap that he left under silicon."}
  ],
  "b3-drugs": [
    {after: 0, id: "penicillin-tubes-1940s", title: "Bacteria grown with different amounts of penicillin",
    note: "Six tubes of liquid from the 1940s, all with bacteria added. The tube on the far left contains the most penicillin. Each tube to its right contains less, and the last one contains none. Many bacteria make the liquid cloudy, which looks pale here."},
    {after: 2, build: resistantStrain},
    {after: 3, id: "painkiller-box-paracetamol", title: "A medicine that contains a painkiller",
    note: "The label says that the medicine contains paracetamol, and warns against taking anything else that contains it."}
  ],
  "b3-devel": [
    {after: 0, id: "white-foxglove-flowers", title: "A foxglove",
    note: "Digitalis was first extracted from foxgloves. The whole plant is poisonous, so the dose of the drug has to be exactly right."},
    {after: 1, id: "dupilumab-medicine-box", title: "What a new medicine can cost",
      note: "Developing and testing a new drug takes years and costs a great deal. Antibody medicines are also expensive to make, because they are produced by living cells. In 2026 the list price of this box of two pens was about £1,265."},
    {after: 4, build: placeboCapsules}
  ],
  "b2-lungs2": [
    {after: 0, id: "airways-3d-print", title: "A model of the airways in a person's lungs",
    note: "A 3D print made from hospital scans of one person. The trachea at the top divides into two bronchi, which divide into smaller and smaller tubes. The alveoli are too small to show."},
    {after: 2, build: alveolusCapillary}
  ],
  "b2-transpiration2": [
    {after: 1, id: "stomata-two-on-leaf-surface", title: "Two stomata on the surface of a leaf",
    note: "Seen through a light microscope. Each oval is a pair of guard cells with a narrow pore between them."},
    {after: 3, build: vapourGradient},
    {after: 4, id: "potometer-with-leafy-shoot", title: "A potometer",
    note: "The cut end of a leafy shoot is sealed into a tube of water. As the shoot takes up water, an air bubble moves along the thin tube. The distance it moves along the ruler shows how much water the shoot takes up."}
  ],
  "b2-heart": [
    {after: 0, build: doubleCirculation},
    {after: 1, build: heartSection},
    {after: 1, id: "lamb-heart-opened-valve", title: "Inside a heart",
    note: "A lamb heart cut open. The thin, pale flap is part of a valve, held by white cords. The cords stop the valve from being pushed the wrong way when the ventricle contracts."},
    {after: 2, id: "lamb-heart-outside", title: "The outside of a heart",
    note: "A whole lamb heart. Most of it is muscle. Blood vessels branch over the surface, and the pale areas are fat."}
  ],
  "b2-vessels": [
    {after: 0, id: "heart-large-vessel-openings", title: "Large blood vessels at the top of a heart",
      note: "Two large blood vessels, cut across where they join a lamb heart. Their walls are thick, so the openings stay open. Thick walls are a feature of arteries."},
    {after: 2, build: bloodVesselSections}
  ],
  "c8-gases": {after: 2, id: "limewater-turned-cloudy", title: "Limewater turning cloudy",
    note: "Gas from the middle tube, labelled Na₂CO₃ (sodium carbonate), passes through the delivery tube into limewater. The limewater has turned cloudy, so the gas is carbon dioxide."},
  "p1-epe": {after: 0, id: "spring-stretched-by-masses", title: "A stretched spring",
    note: "The weight of the masses stretches this spring. The stretched spring has energy in its elastic potential energy store."},
  "p6-types": {after: 1, id: "transverse-wave-on-a-string", title: "A wave on a string",
    note: "This string vibrates up and down so quickly that it looks blurred. The vibrations are at right angles to the length of the string, so the wave is transverse."},
  "c4-strong": [
    {after: 0, id: "hydrochloric-acid-bottle-hazards", title: "A strong acid",
    note: "Hydrochloric acid is a strong acid because it ionises completely in water. The label has two hazard symbols. The one on the left means corrosive."},
    {after: 4, id: "lake-with-ph-labels", title: "The pH of a lake",
      note: "The labels show the pH of the water in 1990 and today. They are example values, not measurements of this lake."}
  ],
  "c2-polymers": {after: 1, id: "broccoli-in-plastic-film", title: "A polymer we use every day",
    note: "The clear film around this broccoli is made of a polymer. Its very long molecules make it a solid at room temperature."},
  "c9-footprint": {after: 1, id: "household-recycling-boxes", title: "Recycling from a home",
    note: "Recycling cuts down on waste sent to landfill. It can also use less energy than making new materials, which reduces the carbon footprint."},
  "b2-chd": [
    {after: 0, build: coronaryNarrowed},
    {after: 1, id: "coronary-artery-before-after-stent", title: "Before and after a stent",
      note: "Coronary angiograms (X-ray images) of arteries in one patient's heart. A dye makes the blood show up dark. In A, one artery is blocked, so little dye reaches the area to the right. In B, a stent holds the artery open, and blood reaches that area again."}
  ],
  "c1-g0": {after: 0, id: "noble-gases-glowing", title: "Five noble gases",
    note: "Top row: helium, neon and argon. Bottom row: krypton and xenon. Each gas is in a sealed glass tube. The gases glow because a high voltage is applied to them. Normally, all five gases are colourless."},
  "c4-alu": {after: 1, id: "aluminium-smelter-pouring", title: "Molten metal at an aluminium smelter",
    note: "Molten metal is poured at an aluminium smelter. The electrolysis itself takes place in separate cells, which are not shown here."},
  "p7-electro": {after: 1, id: "lifting-magnet-railway-rails", title: "Lifting steel with a magnet",
    note: "A magnet on the arm of this machine lifts old steel railway rails. An electromagnet is useful for this job. When the current is switched off, the load drops."},
  "p5-terminal": [
    {after: 2, id: "skydivers-in-freefall", title: "Skydivers before their parachutes open",
    note: "Weight pulls each skydiver down, and air resistance pushes up. A photo cannot show whether they have reached terminal velocity, because it does not show their speed."},
    {after: 3, id: "orion-capsule-three-parachutes", title: "A spacecraft under three parachutes",
      note: "A test of the parachutes for NASA's Orion spacecraft. The three wide parachutes make the air resistance very large, so the capsule reaches a small terminal velocity and lands more slowly."}
  ],
  "c10-potable": {after: 1, id: "water-treatment-sand-filters", title: "Filter beds at a water treatment plant",
    note: "In these large beds, water passes through sand, which removes solid particles. The water still has to be sterilised to kill microbes."},
  "c2-ionic": [{after: 4, id: "salt-crystals-cubes", title: "Salt crystals",
    note: "Natural crystals of sodium chloride, each about 1 to 2 cm across. The ions are in a regular pattern, which gives the crystals flat faces and straight edges. In these solid crystals, the ions cannot move from place to place."},
   {after: 4, id: "salt-conducts-only-in-solution", title: "Does salt conduct electricity?",
    note: "A: solid salt. The bulb is off, because the ions are in fixed positions. B: salt solution. The bulb lights, because the ions are free to move and carry the charge. Bubbles of gas form on the black rods."},
   {after: 4, id: "molten-salt", title: "A salt that has melted",
    note: "This salt has been heated in a gas flame until it melted. The ions can now move past each other, so the liquid conducts electricity."}],
  "c2-covalent2": {after: 1, id: "dry-ice-turning-to-gas", title: "Solid carbon dioxide turning into a gas",
    note: "This bowl contains water and dry ice, which is solid carbon dioxide. Only weak forces hold its small molecules together, so it turns into a gas far below 0 °C. The white fog is water vapour from the air that has condensed in the cold."},
  "c3-eqmoles": {after: 0, id: "magnesium-ribbon-burning", title: "Magnesium burning",
    note: "This is the reaction in the equation 2Mg + O₂ → 2MgO. The magnesium reacts with oxygen from the air, and white magnesium oxide forms. Do not look directly at burning magnesium, because the light can damage your eyes."},
  "c4-oxides": [
    {after: 1, build: oxygenToCarbon},
    {after: 2, id: "thermite-reaction", title: "Aluminium taking oxygen from iron oxide",
      note: "Aluminium + iron oxide → aluminium oxide + iron. The aluminium gains oxygen, so it is oxidised. The iron oxide loses oxygen, so it is reduced. The reaction gets so hot that the iron is molten, and the sparks are drops of it."}
  ],
  "c4-redoxe": {after: 1, id: "copper-on-iron-wire", title: "Iron displacing copper",
    note: "An iron wire in copper chloride solution. The copper ions gain electrons from the iron and become copper metal, which coats the wire. The ionic equation is the same as for copper sulfate: Fe + Cu²⁺ → Fe²⁺ + Cu."},
  "c1-model": {after: 1, id: "gold-leaf-on-a-frame", title: "Gold leaf",
    note: "Gold can be beaten into very thin sheets, here used to decorate a frame. Rutherford's experiment used thin gold foil because the alpha particles would then pass through only a thin layer of atoms."},
  "c6-reversible": {after: 0, id: "copper-sulfate-water-added", title: "Adding water to white copper sulfate",
    note: "The white powder is anhydrous copper sulfate. It turns blue where water has been added, because hydrated copper sulfate forms. Heating the blue solid drives off the water and gives the white powder again."},
  "c6-lechat": {after: 2, id: "nitrogen-dioxide-five-temperatures", title: "One mixture at five temperatures",
    note: "The same sealed tube at −196, 0, 23, 35 and 50 °C, from left to right. At −196 °C it is frozen. It contains brown NO₂ and colourless N₂O₄ in equilibrium: N₂O₄ ⇌ 2NO₂. Making NO₂ is endothermic, so heating moves the equilibrium towards NO₂, and the colour gets darker."},
  "p5-work": {after: 3, id: "racing-car-hot-brakes", title: "Brakes hot enough to glow",
    note: "The red glow is the brake disc inside the wheel. When the car brakes, work is done against friction. Energy is transferred from the kinetic energy store of the car to the thermal energy store of the brakes."},
  "p5-momentum": {after: 2, id: "newtons-cradle", title: "Newton's cradle",
    note: "One ball is about to hit the others. After the collision, the ball at the other end swings out, and the ball that was moving almost stops. The momentum is passed along the row."},
  "p5-newton": {after: 4, id: "motorcyclist-with-helmet", title: "Helmet and motorcycle",
    note: "The rider is wearing a helmet. If the helmet hits something, its padding squashes, so the rider's head takes longer to stop and the force on it is smaller."},
  "p5-newton1": [{after: 0, id: "motorcycle-lying-still", title: "A motorcycle that is not moving",
    note: "The motorcycle is lying still. Its weight acts downwards, and the ground pushes upwards on it with an equal force. The resultant force is zero, so it stays stationary."},
    {after: 2, id: "crash-test-belt-and-airbag", title: "Dummies in a crash test",
    note: "The car stopped suddenly in a crash at 40 km/h. The dummies tend to keep moving forward. The seat belts and the airbag provide the force that slows them down."}],
  "p7-poles": {after: 0, id: "ring-magnets-repelling", title: "Like poles repelling",
    note: "The two ring magnets have like poles facing each other. The hand is pushing the top magnet down, but the magnets repel, so there is still a gap between them. They do not touch, so this is a non-contact force."},
  "p6-hazards": [{after: 0, id: "sunburn-on-legs-sock-line", title: "Sunburn after a day of hiking",
    note: "Ultraviolet waves have burnt the skin on the calves. The ankles were covered by socks, so they are not burnt."}, {after: 3, id: "sunscreen-in-ultraviolet", title: "Sun cream in visible light and ultraviolet",
    note: "Left: a normal photo. Right: a photo taken with ultraviolet. A sun was drawn on the skin with sun cream. It looks dark on the right because the sun cream absorbs ultraviolet, so less reaches the skin."}],
  "p6-emprops": [
    {after: 1, animation: "own-spoon-in-glass-filling-with-water"},
    {after: 1, id: "spoon-empty-and-full-glass", title: "Air in the glass, then water",
    note: "The yellow lines follow one edge of the handle. Left: with air in the glass, there is only a very small step where light passes through the glass. Right: with water in the glass, light goes from water, through glass, into air. It changes direction, mostly where it leaves the glass for the air, so the handle below the water seems to be somewhere else."}
  ],
  "p6-lenses": [
    {after: 0, id: "straw-wider-under-water", title: "Water in a beaker acting as a lens",
    note: "Seen from the front, the straw looks wider below the water. The beaker is round, so the water in it is thicker in the middle than at the sides. It acts like a convex lens and makes the straw look wider."},
    ...[].concat(gcseLearnFigures["p6-lenses"])
  ],
  "b6-geneng": [
    {after: 1, build: insulinGeneTransfer},
    {after: 2, id: "human-insulin-vial", title: "Human insulin made by bacteria",
    note: "A bottle of human insulin for injection. The human insulin gene was put into bacteria, and the bacteria make the insulin. The label is in Czech."}
  ],
  "b7-chains2": [
    {after: 0, id: "quadrat-counting-on-grass", title: "Counting in a quadrat",
    note: "The frame is a quadrat. You count the chosen organism inside it, then repeat this in other places. The small squares help you to keep track of what you have counted."},
    {after: 2, id: "light-and-temperature-meter", title: "Measuring the conditions",
    note: "This meter measures light intensity and temperature. Along a transect, you can take a reading at each quadrat and compare it with the organisms that you find there."}
  ],
  "c9-greenhouse": {after: 1, id: "rice-terraces-in-valley", title: "Rice fields",
    note: "Rice is often grown in flooded fields. Microorganisms in the wet soil make methane, which is a greenhouse gas."},
  "c10-resources": {after: 1, id: "ewes-with-and-without-fleece", title: "Wool is a renewable resource",
    note: "The ewe that is standing has been shorn, which means that her wool has been cut off. The wool grows back, so it can be used again and again. Many synthetic fibres that replace wool are made from crude oil, which is finite."},
  "b1-micro2": [
    {after: 2, build: measureCellImage},
    {after: 2, id: "root-tip-cells-no-scale", title: "Cells seen through a microscope",
    note: "These are cells from a root tip. You can measure a cell in this image with a ruler, but you cannot work out its real size, because the magnification is not given. Always record the magnification with your image."}
  ],
  "p6-em": {after: 2, id: "rainbow-in-waterfall-spray", title: "Visible light in the spray of a waterfall",
    note: "Drops of water have spread sunlight into the colours of visible light. Red light has the longest wavelength and violet light has the shortest. The rest of the electromagnetic spectrum cannot be seen."},
  "c2-covalent": [
    {after: 1, build: hydrogenChlorideDotCross},
    {after: 4, id: "chlorine-bromine-iodine-bulbs", title: "Three substances made of small molecules",
    note: "From left: chlorine is a gas, bromine is a liquid with some orange-brown vapour above it, and iodine is a solid. All three are at room temperature. The bulbs are sealed because these substances are toxic."}
  ],
  "c4-series": [
    {after: 0, build: reactivityLadder},
    {after: 2, id: "potassium-water", title: "Potassium reacting with water",
    note: "Potassium reacts quickly with cold water. The hydrogen that it makes burns with a lilac flame. The water contains an indicator, which has turned pink because potassium hydroxide solution is alkaline."}
  ],
  "b4-resp": [
    {after: 3, id: "wholemeal-bread", title: "Bread made with yeast",
    note: "Carbon dioxide from the yeast made the dough rise before these loaves were baked. The ethanol that the yeast made evaporates in the hot oven."},
    {after: 4, build: respirationCompare}
  ],
  "b1-mitosis": [
    {after: 0, build: cellCycleThree},
    {after: 2, id: "mitosis-three-stages", title: "Three human cells",
      note: "The chromosomes are blue. In the first cell, mitosis has begun. In the second cell, one set of chromosomes is being pulled to each end. The third cell has two separate sets, and the cell is starting to divide."},
    {after: 4, id: "garlic-cloves-on-water-tubes", title: "Growing roots from garlic",
      note: "Each clove rests on a test tube of water. Roots can grow from the base of a clove. New cells for the roots are made by mitosis."}
  ],
  "b4-photo": [
    {after: 1, id: "oxalis-leaves-spread-out", title: "Leaves that absorb light",
      note: "This plant is a type of Oxalis. It has many thin, flat leaves on long stalks. The leaves spread out, so together they have a large surface area for absorbing light."},
    {after: 1, id: "chloroplasts-in-leaf-cells", title: "Chloroplasts inside a leaf",
      note: "Each large, rounded shape is a cell. The small dots inside it are chloroplasts. This image shows them in red, but chloroplasts are green."},
    {after: 2, build: photosynthesisInOut}
  ],
  "b1-osmosis": [
    {after: 1, build: osmosisMembrane},
    {after: 3, id: "potato-cylinder-balance", title: "Measuring the mass of a piece of potato",
      note: "The balance reads 6.70 g. Measure the mass before the potato goes into the solution, and again afterwards."}
  ],
  "b1-cells": [
    {after: 0, id: "cheek-cells-labelled", title: "Human cheek cells",
      note: "These cells came from the lining of a cheek and have been stained. A is a nucleus, B is cytoplasm and C is the cell membrane. There is no cell wall."},
    {after: 1, build: animalCellLabelled},
    {after: 2, build: plantCellLabelled},
    {after: 2, id: "plant-cells-stained", title: "Plant cells under a light microscope",
      note: "The green lines are cell walls. The red ovals are nuclei, which have been stained. The small green shapes are chloroplasts. The large pale space inside each cell is the permanent vacuole."}
  ],
  "p1-stores": [
    {after: 2, build: ballStores},
    {after: 3, id: "racing-car-hot-brakes", title: "Hot brakes",
      note: "The driver has just braked. The brake disc inside the wheel is so hot that it glows red. The energy came from the kinetic store of the car."}
  ],
  "c5-exoendo": [
    {after: 1, id: "bunsen-burning-paper", title: "Burning transfers energy to the surroundings",
      note: "A paper towel is burning in the flame of a Bunsen burner. Combustion is an exothermic reaction: energy is transferred to the surroundings by heating and by light."},
    {after: 1, animation: "own-combustion-wood-stove"},
    {after: 2, build: exoEndoCups}
  ],
  "b4-limitht": [
    {after: 1, build: limitingTwoLines},
    {after: 3, id: "greenhouses-almeria-from-space", title: "Greenhouses seen from space",
      note: "This is part of the coast of Spain. The large pale area is covered with greenhouses. Tomatoes, cucumbers and peppers are grown there. The colours are not the real ones."}
  ],
  "p2-current": [
    {after: 3, id: "circuit-with-ammeter-and-lamp", title: "An ammeter in series with a lamp",
      note: "The ammeter (A), the lamp and the green variable resistor are in one loop with the power supply. Part of the loop is out of view on the left. The voltmeter (V) is connected across the lamp."},
    {after: 4, build: sameCurrentLoop}
  ],
  "c4-aqueous": [
    {after: 2, build: aqueousRules},
    {after: 3, id: "electrolysis-two-solutions", title: "Two solutions",
      note: "A is sodium chloride solution. It makes hydrogen at the cathode and chlorine at the anode. B is copper chloride solution. It makes copper at the cathode and chlorine at the anode."}
  ],
  "b5-homeo": [
    {after: 1, id: "ear-thermometer-screen", title: "Measuring body temperature",
    note: "This ear thermometer shows 37.9 °C. The usual temperature inside the body is about 37 °C, so this reading is a little too high."},
    {after: 4, build: controlSystem}
  ],
  "p1-efficiency": [
    {after: 0, build: motorEnergyFlow},
    {after: 4, id: "lorry-in-wind-tunnel", title: "Testing the shape of a lorry",
    note: "Air is blown towards the lorry, and the white smoke shows how the air moves. It flows smoothly over the curved roof, so there is less air resistance. The engine wastes less energy, so the lorry uses less fuel."}
  ],
  "p2-power": [
    {after: 0, id: "toaster-elements-glowing", title: "Inside a toaster",
    note: "A current heats the metal strips until they glow. Energy is transferred from the mains to the thermal store of the strips, and then to the bread."},
    {after: 1, id: "microscope-power-label", title: "A label on a microscope",
    note: "The label reads DC 7.5 V and 1000 mA. Change 1000 mA into 1.0 A, then use these values to work out the power."}
  ],
  "p3-density": [
    {after: 3, build: statesDensity},
    {after: 4, id: "density-equipment-and-objects", title: "Equipment for measuring density",
    note: "The box holds small cubes. They are regular solids, so you can measure them with the ruler. The stones and the shell are irregular, so you find their volume with water. At the back are three measuring cylinders and a displacement can."},
    {after: 5, id: "density-by-displacement-steps", title: "Finding the density of a rubber stopper",
    note: "A: the can is filled with water up to the spout. B: the stopper is lowered in, and the tub collects the water that is pushed out. C: the water is poured into a measuring cylinder and its volume is read. D: the mass of the stopper is measured with a balance."}
  ],
  "p3-states": [
    {after: 0, build: stateChanges},
    {after: 4, id: "icicles-on-a-chain", title: "Water that has frozen",
    note: "Water ran along this metal chain in cold weather in Florida and froze. The ice is the same substance as the liquid water, so this is a physical change."}
  ],
  "p3-internal": [
    {after: 1, id: "melting-ice-at-zero", title: "Ice melting at 0 °C",
    note: "This glass contains ice and liquid water. The room is warmer than the ice, so energy is transferred to the ice. The energy changes the state of the ice, so the temperature does not rise."},
    {after: 3, build: heatingIce}
  ],
  "p4-contam": [
    {after: 1, build: irradiationContamination},
    {after: 3, id: "hot-laboratory-manipulator-arms", title: "Handling radioactive materials from a distance",
    note: "This room is in a building that held a NASA nuclear reactor. Radioactive materials were kept behind the thick wall. Workers stood on this side, looked through the dark windows and moved the metal arms. Matching arms on the other side of the wall handled the materials."},
    {after: 3, id: "lead-thyroid-collar-ecmo", title: "A lead collar protects the thyroid",
    note: "This doctor is working with an ECMO machine, which takes blood out of a patient, adds oxygen to it and returns it. X-rays are used to help guide the tubes into place. The patterned collar contains lead, which absorbs much of the radiation before it reaches his thyroid gland. X-rays are not nuclear radiation, but shielding lowers the dose in the same way."}
  ],
  "p4-model": {after: 2, id: "alpha-cloud-chamber", title: "Tracks left by alpha particles",
    note: "This is a cloud chamber, a container of cold vapour. Each short, thick white streak is a trail of tiny droplets left by an alpha particle. The particles are too small to see, so scientists study the evidence that they leave. This is not the gold foil experiment."},
  "c1-shells": {after: 2, id: "potassium-water", title: "Potassium reacting with water",
    note: "Potassium (2,8,8,1) has one electron in its outer shell, and so does sodium (2,8,1). This is why both metals react with water in a similar way. The water contains an indicator, which has turned pink because the solution is alkaline."},
  "c7-crude": {after: 0, id: "crude-oil-samples", title: "Crude oil",
    note: "Crude oil in a bottle and a beaker. It looks black where it is deep, and brown where it is a thin layer. It is a mixture of many different compounds, and most of them are hydrocarbons."},
  "c3-conc": {after: 0, id: "potassium-permanganate-concentrations", title: "One solute at different concentrations",
    note: "Solutions of potassium permanganate. The concentration increases from left to right. The volumes are about the same, so the tube on the right has the most solute, and its colour is the deepest."},
  "c10-metals": [
    {after: 0, id: "open-pit-copper-mine", title: "A copper mine from the air",
    note: "Part of the Chuquicamata copper mine in Chile. The steps are cut so that rock can be dug out from deeper and deeper. The piles around the pit show how much rock is moved."},
    {after: 1, id: "alpine-penny-cress-lead-spoil", title: "A plant growing on mine waste",
      note: "Alpine penny-cress growing on waste from an old lead mine in Derbyshire. It absorbs zinc compounds from the soil, and zinc builds up in its leaves. Phytomining for copper uses plants that absorb copper compounds in the same way."}
  ],
  "c2-states": [
    {after: 2, id: "melting-ice-at-zero", title: "Ice melting at 0 °C",
    note: "This glass holds solid and liquid water at the same time. The thermometer reads 0 °C, which is the melting point of ice. While the ice melts, energy is used to overcome the forces between the particles."},
    {after: 2, id: "fogged-glasses-condensation", title: "Fogged glasses",
      note: "Warm breath escapes from the top of the mask. The water vapour in it condenses on the cooler lenses. Condensing is the change from a gas to a liquid."}
  ],
  "c4-acidmetal": [{after: 0, id: "magnesium-in-hydrochloric-acid", title: "Magnesium reacting with hydrochloric acid",
    note: "The bubbles are hydrogen gas. They form so quickly that they fill the tube with foam. The other product is a salt, magnesium chloride, which is dissolved in the liquid."},
   {after: 3, id: "iron-and-copper-in-acid", title: "Iron and copper in the same acid",
    note: "A: an iron paper clip in ethanoic acid. Bubbles of hydrogen form on it. B: copper in the same acid. No bubbles form, because copper is less reactive than hydrogen."}],
  "b7-warming": [
    {after: 1, id: "upsala-glacier-from-space", title: "A glacier that is getting shorter",
    note: "The Upsala Glacier in Argentina, seen from the International Space Station in 2013. The glacier is the white mass on the left. It ends at a lake, where blocks of ice break off. NASA reports that the end of the glacier moved back by about 3.6 km between 2002 and 2013."},
    {after: 1, id: "comma-butterfly-wales", title: "A butterfly that has spread north",
      note: "A comma butterfly in Wales. Since the 1970s, this species has spread north through Britain and into Scotland. Scientists think that the warmer climate is one of the reasons."},
    {after: 1, id: "snowdrops-in-early-january", title: "Snowdrops in early January",
      note: "These snowdrops were already in bud on 2 January 2027. In the UK, snowdrops first flower on 25 January on average (Woodland Trust records, 2001 to 2025). Temperature affects when they flower. One early year does not show climate change, but records over many years can."}
  ],
  "p1-ke": {after: 3, id: "meteor-crater-from-space", title: "Meteor Crater, Arizona",
    note: "Seen from the International Space Station in 2026. The crater is about 1.2 km across. A meteorite made it about 50,000 years ago."},
  "p5-accel": [{after: 0, id: "rocket-sled-demonstration-1956", title: "A rocket sled demonstration in 1956",
    note: "A volunteer sits on a small version of a rocket sled. Rocket sleds were used to study how the human body copes with very large accelerations and decelerations."},
    {after: 2, animation: "own-car-slowing-with-speed-shown"}],
  "b4-metab": {after: 2, id: "mitochondria-in-a-cell-tem", title: "Mitochondria in a cell",
    note: "Part of a cell seen with an electron microscope. Each oval structure with folds inside is a mitochondrion."},
  "p6-props": {after: 0, id: "ripples-on-still-water", title: "Ripples on still water",
    note: "Ripples spread out in circles on the water in a cave in Greece. The distance from one ripple to the next is the wavelength."},
  "c7-props": {after: 0, id: "workers-spreading-asphalt", title: "Spreading a road surface",
    note: "Road workers spread hot asphalt, which contains bitumen. Flat metal soles under their boots let them walk on the hot, soft surface."},
  "p5-vectors": {after: 1, id: "tug-of-war-team-pulling", title: "A tug of war team",
    note: "Part of a team at the Kirkmichael Highland Games in 2006. There is tension in the rope, and there is friction between the ground and their boots. Both are contact forces."},
  "c1-metals": {after: 2, id: "sulfur-crystals", title: "Sulfur, a non-metal",
    note: "Yellow crystals of sulfur from a mine in Bolivia. Sulfur is brittle and does not conduct electricity."},
  "b5-contra": [
    {after: 0, id: "contraceptive-pill-packs", title: "Packs of contraceptive pills",
    note: "Each pill contains hormones. The days printed on the blue pack help the user to take one pill every day."},
    {after: 2, build: contraceptionSites}
  ],
  "b5-fertility": [
    {after: 1, id: "ivf-embryo-eight-cells", title: "A human embryo made by IVF",
      note: "Seen through a light microscope. The embryo has eight cells inside a clear outer layer."},
    {after: 1, id: "plaque-ivf-first-fertilisation", title: "Where it began",
      note: "This plaque records that Bob Edwards fertilised a human egg in vitro, which means outside the body. The drawing of a sperm and an egg is not to scale."}
  ],
  "b6-disorders": [
    {after: 2, id: "human-male-chromosomes-in-pairs", title: "The chromosomes from a human male",
    note: "The chromosomes from one body cell, arranged in pairs. Pairs 1 to 22 are numbered. The last pair is the sex chromosomes: a long X and a short Y."},
    {after: 3, build: sexPunnettSquare}
  ],
  "b6-breeding": [
    {after: 0, id: "cut-flowers-different-shapes", title: "Flowers bred by people",
    note: "Growers have bred plants like these for flowers with different colours, sizes and petal shapes."},
    {after: 1, build: breedingLargerFlowers}
  ],
  "b6-meiosis": [
    {after: 0, build: meiosisStages},
    {after: 2, id: "newly-fertilised-human-egg", title: "A human egg soon after fertilisation",
    note: "Seen through a light microscope. The two round shapes in the middle are the nuclei from the egg and the sperm. They have not joined yet."}
  ],
  "c9-today": {after: 0, id: "atmosphere-thin-layer-from-orbit", title: "The atmosphere seen from orbit",
    note: "A photo from the Space Shuttle in 1995, just after sunset. The thin band of colour along the edge of the Earth is the atmosphere."},
  "b1-spec": [{after: 1, build: muscleCell}, {after: 1, id: "nerve-cell-lucifer-yellow", title: "A nerve cell under the microscope",
    note: "One nerve cell from the eye of a hamster, filled with a dye that glows. Thin branches spread out from the cell body and connect with other nerve cells. The long fibre at the bottom left carries impulses towards the brain."},
    {after: 2, id: "root-hairs-on-seedling", title: "Root hairs on a seedling",
      note: "The brown part is the seed, and a root is growing out of it. Each white thread is the long extension of a root hair cell. There are many of them, so the root has a large surface area for taking in water and mineral ions."}],
  "b2-health": {after: 1, id: "emphysema-lung-sem", title: "Lung tissue damaged by emphysema",
    note: "Lung tissue seen with a scanning electron microscope. Emphysema is a lung disease, and smoking is a risk factor for it. The walls between the air sacs break down and leave large spaces, so there is less surface for gas exchange."},
  "b5-feedback": [
    {after: 1, build: thyroxineFeedback},
    {after: 2, id: "impala-running", title: "Muscles working at full speed",
    note: "Two impala running in Namibia. The photographer thought that these two were running for fun. If a lion came near, adrenaline would increase their heart rate, and their muscles would get more oxygen and glucose for running like this."}
  ],
  "p5-freebody": {after: 0, id: "aircraft-in-level-flight", title: "Four forces on an aircraft",
    note: "Weight acts down and lift acts up. Thrust from the engines acts forwards and air resistance acts backwards. When an aircraft flies level at a steady speed, lift equals weight and thrust equals air resistance, so the resultant force is zero."},
  "b3-defence": [
    {after: 0, id: "trotter-closed-cut-practice", title: "A closed cut in skin",
      note: "This pig's trotter was used to practise closing a wound. The skin was cut and then stitched, so its edges meet in a thin line. Medical students and doctors practise like this before they treat patients. A cut lets pathogens get past the skin. Closing it helps to keep them out while the skin heals."},
    {after: 1, build: phagocytosisStages},
    {after: 1, id: "phagocytosis-tem", title: "Phagocytosis in a white blood cell",
      note: "A white blood cell has taken in another cell. The dark cell sits inside the cytoplasm, where it will be broken down."},
    {after: 2, build: antibodySpecific}
  ],
  "c10-recycle": [
    {after: 1, id: "reduce-reuse-recycle-shelf", title: "Reduce, reuse, recycle",
    note: "At the Field Studies Council centre at Slapton Ley nature reserve, there were no plastic bags. People were encouraged to bring their own, or use paper bags. The notice asks them to reuse a bread bag for their lunch and then recycle it with soft plastics."},
    {after: 1, animation: "own-paper-recycling-bin"},
    {after: 2, id: "kerbside-recycling-boxes", title: "Recycling left for collection",
    note: "Boxes and bags of recycling at the kerb. It takes energy to collect, sort and transport the materials."}
  ],
  "c10-lca": {after: 0, id: "shredded-cardboard-box", title: "Packaging",
    note: "A cardboard box used as packaging. An LCA includes the materials, energy and transport needed to make and use the packaging."},
  "p5-braking": [
    {after: 1, id: "snowy-street-with-motorbike", title: "Ice and friction",
    note: "The rider had to stop because the ice made the road too slippery to ride on. Less friction between the tyres and the road makes the braking distance longer."},
    {after: 1, id: "snowy-drive-tyre-tracks", title: "Tyre tracks on snow",
    note: "Tyre tracks on a snowy drive. Snow and ice reduce the friction between tyres and the road."}
  ],
  "p5-stopping": {after: 3, animation: "own-snowy-road-at-dusk"},
  "c10-waste": {after: 1, id: "activated-sludge-tank", title: "Aerobic treatment of effluent",
    note: "Air is mixed into a tank of effluent so that microbes can break down the organic matter. The churned, foamy surface shows the mixing."},
  "p1-resources": [
    {after: 1, id: "offshore-wind-farm", title: "An offshore wind farm",
    note: "Turbines at sea off the coast of North Wales. They generate electricity without burning fuel, but only while the wind blows."},
    {after: 2, build: outputOverTwoDays},
    {after: 2, id: "solar-panels-florida", title: "Solar panels in Florida",
      note: "Solar panels generate electricity only when light falls on them. They generate none at night and less on a cloudy day, so they are not a reliable energy resource."}
  ],
  "b1-chrom": [
    {after: 1, id: "mitosis-three-stages", title: "Human cells during mitosis",
    note: "Three human cells caught at different stages of mitosis. The chromosomes are stained blue and the spindle fibres red. From left to right, the chromosomes line up, are pulled apart, and end up in two separate groups."},
    {after: 2, id: "root-tip-cells-mitosis-stages", title: "Cells in a growing root tip",
      note: "A root tip seen through a light microscope. New cells form here by mitosis, and this helps the root to grow. Most of the cells have a round, dark nucleus. In a few cells you can see chromosomes, because the cell is dividing."}
  ],
  "b7-land": [
    {after: 0, id: "town-and-fields-from-above", title: "Land use seen from above",
      note: "Much of this land is used for buildings, roads and mown fields. Land used in these ways leaves less habitat for wild plants and animals."},
    {after: 1, id: "bog-moss-isle-of-skye", title: "Bog moss on the Isle of Skye",
      note: "The red mound beside the pool is bog moss, which grows in wet ground. There is little oxygen in the wet ground, so dead moss only partly decays. Over thousands of years it builds up as peat."},
    {after: 2, id: "rondonia-deforestation", title: "Forest clearance seen from space",
    note: "Rondônia in western Brazil in 1992. The dark areas are forest. The brown patches are cleared land, many of them in blocks beside roads and around the town."}
  ],
  "b2-cancer": [{after: 1, id: "melanoma-with-ruler", title: "A melanoma on the skin",
    note: "Melanoma is a type of skin cancer. This one has an uneven edge and more than one shade of brown. A ruler shows its size. UV exposure is a risk factor for skin cancer."}, {after: 0, id: "breast-cancer-spheroid-sem", title: "Clusters of breast cancer cells grown in a laboratory",
    note: "Two clusters of breast cancer cells grown in a laboratory, seen with a scanning electron microscope. The colours are added by computer. Scientists use clusters like these as a model of a tumour."}],
  "b6-dna": {after: 0, id: "dna-double-helix-model", title: "A computer model of DNA",
    note: "A computer model of a short piece of DNA, made from X-ray diffraction data. Each ball is an atom: carbon is white, nitrogen blue, oxygen red and phosphorus purple. The two strands twist around each other."},
  "c5-exoendo2": [
    {after: 0, id: "temperature-change-equipment", title: "Equipment for the practical",
      note: "A: the polystyrene cup and its lid, the acid, the alkali, two measuring cylinders, a beaker and a thermometer. B: the cup stands inside the beaker, so that it does not fall over. The thermometer goes through the lid, and a solution is being poured in from a measuring cylinder."},
    {after: 2, build: neutralisationGraph}
  ],
  "p1-shc": [
    {after: 0, build: heatingWaterAluminium},
    {after: 3, build: specificHeatApparatus},
    {after: 3, id: "specific-heat-capacity-block-and-heater", title: "Apparatus for the specific heat capacity practical",
      note: "A: the metal block stands on a balance. B: a dropper is held over the smaller hole. C: the block stands in thick insulation, with a rod in the larger hole and a thermometer in the smaller one. A voltmeter, an ammeter and a stop-clock are beside it."},
    {after: 4, id: "boulder-with-temperature-labels", title: "A boulder on a sunny day",
      note: "Boulders at the Giant's Causeway. The mass and the temperatures are example values for these questions."}
  ],
  "p8-solar": [{after: 0, build: solarSystem}, {after: 1, id: "night-sky-orion-jupiter", title: "The night sky",
    note: "Almost every point of light here is a star in our galaxy, the Milky Way. The three in a short row, low on the left, are Orion’s Belt. The brightest point, right of centre, is not a star. It is the planet Jupiter, which we see because it reflects light from the Sun."}],
  "p5-springs": {after: 4, id: "spring-extension-apparatus-and-masses", title: "Measuring the extension of a spring",
    note: "A: the spring hangs from a stand next to an upright rule, with the masses on the bench. B: with a stack of masses hanging from the spring, the pointer on the spring shows its position on the rule."},
  "p6-waverp": {after: 2, id: "ripple-tank-and-string-waves", title: "Two ways to measure wave speed",
    note: "A: a motor fixed to a bar makes waves in a shallow tank of water. B: a vibration generator at the left end of a stretched string makes it vibrate in loops. A rule lies along the bench so that distances can be measured."},
  "c4-extraction": [
    {after: 0, id: "haematite-kidney-ore-in-hand", title: "Haematite, an ore of iron",
      note: "This piece of haematite has rounded bulges on its surface. It looks almost black, but it leaves a reddish-brown mark when scraped on unglazed china. Haematite is a form of iron oxide. It contains enough iron to make the metal worth extracting."},
    {after: 3, build: extractionByReactivity}
  ],
  "p4-atom": [
    {after: 0, id: "silicon-atoms-stm", title: "Real silicon atoms",
    note: "Silicon atoms on the surface of a crystal, seen with a scanning tunnelling microscope. Each bright spot is an atom. Atoms are far too small to see with a light microscope. The colour is added by computer, and the nucleus cannot be seen."},
    {after: 1, build: atomLithium}
  ],
  "c3-measure": {after: 0, id: "burette-meniscus-at-20", title: "One reading on a burette",
    note: "Read the scale at the bottom of the curved surface, which is called the meniscus. Your eye must be level with it. This reading is 20.0 cm³. The numbers get bigger down the burette, because it measures the volume that has run out."},
  "p7-fields": [
    {after: 0, id: "iron-filings-magnet", title: "Iron filings around a bar magnet",
    note: "Iron filings sprinkled around a bar magnet line up along its field. They crowd closest together at the two ends, the poles, where the field is strongest. The letters S and N are on the original photo."},
    {after: 1, id: "bar-magnet-on-compass-board", title: "Many small compasses around a magnet",
      note: "Each thin, dark line is a small magnetic needle that can turn, like a plotting compass. Each needle lines up with the field at that point. Together they show the shape of the field around the magnet."}
  ],
  "b1-osmosis2": [
    {after: 0, id: "potato-cylinder-balance", title: "Weighing a piece of potato",
      note: "The balance reads to two decimal places, 6.70 g here, so it can detect small changes in mass. Weigh each piece before and after it has been in the solution."},
    {after: 2, build: osmosisMassGraph}
  ],
  "b4-glucose": {after: 2, id: "leaf-starch-iodine", title: "A leaf tested for starch",
    note: "The green colour has been removed so that the iodine colour shows. Blue-black areas contain starch. The yellow-brown areas contain little or no starch."},
  "b6-repro": [
    {after: 0, id: "insect-and-wind-pollination", title: "Two ways pollen is moved",
    note: "A: a hoverfly on a coneflower. Insects visit flowers and can carry pollen on their bodies. B: oak twigs in spring with small catkins opening among new leaves. Oak flowers are wind-pollinated, so the wind carries the pollen from flower to flower."},
    {after: 0, id: "passion-flower-labelled", title: "Parts of a flower",
    note: "A passion flower. A is one of its three stigmas, B is one of its five anthers and C is the ovary."},
    {after: 0, id: "swallowtails-mating", title: "Butterflies mating",
    note: "These two swallowtail butterflies are mating. The male passes sperm to the female. When a sperm fuses with an egg, the offspring gets genes from both parents."},
    {after: 1, id: "asexual-reproduction-plants", title: "Three ways plants make clones",
    note: "A: plantlets grow along the edge of a leaf, then drop off and grow into new plants. B: cut stems stood in water can grow roots and become new plants; gardeners use this method. C: side shoots grow from the base of a cactus. In each case, the new plants have the same genes as the parent."},
    {after: 1, id: "garlic-bulb-with-shoots", title: "A sprouting garlic bulb",
    note: "Shoots are growing from the cloves of this garlic bulb. A clove planted in soil can grow into a new plant that is a clone of its parent."}
  ],
  "b6-classify": {after: 0, id: "echinoderms-and-cnidarian", title: "Same phylum or different?",
    note: "The sea star (A) and the fossil crinoids (B) belong to the same phylum, the echinoderms, even though crinoids look rather like plants. The sea anemone (C) belongs to a different phylum, the cnidarians."},
  "b7-factors": [
    {after: 0, id: "conifer-mixed-woodland-light", title: "Light at ground level",
    note: "Under the dense evergreen conifers on the right, the ground is bare. On the left, under lighter trees, many plants grow on the ground. This suggests that light intensity is affecting where the ground plants grow."},
    {after: 2, id: "seedling-conditions-packet-and-bottle", title: "Controlling conditions for seedlings",
    note: "A: the seed packet gives a sowing temperature of about 15 °C and says to keep the compost damp. B: a cut plastic bottle placed over a seedling keeps moist air around it."},
    {after: 3, id: "fish-tank-with-water-labels", title: "Conditions in a fish tank",
      note: "The labels show the temperature, the pH and the dissolved oxygen of the water. They are example values for these questions."}
  ],
  "b7-adapt": [
    {after: 0, id: "bird-feet-lobed-webbed", title: "Two feet for swimming",
      note: "The coot (A) has a flat lobe along each toe. The goose (B) has skin joining its toes. Both make the foot a wider paddle that pushes against the water: two different structural adaptations for the same job."},
    {after: 0, id: "sheep-resting-in-shade", title: "Sheep resting in the shade",
      note: "Shorn sheep and lambs rest together in the shade of a hedge, with sunshine on the grass beyond. Staying in the shade helps animals to avoid overheating."},
    {after: 1, id: "pink-salt-lake-melbourne", title: "A pink lake that is very salty",
      note: "This salt lake is in Melbourne, Australia. Few organisms can survive in water this salty. One that can is a single-celled alga, and its red pigment helps to turn the water pink. The alga is an extremophile."},
    {after: 2, id: "cacti-and-succulents-on-windowsill", title: "Plants adapted to dry places",
    note: "Cacti and other succulents. Their thick, fleshy stems or leaves store water, which helps them survive where water is scarce."},
    {after: 2, id: "owl-butterfly-eyespot", title: "A spot that looks like an eye",
    note: "This owl butterfly has a large spot on its wing that looks like an eye. This may make a predator hesitate, giving the butterfly a better chance to survive and breed. It is a structural adaptation."}
  ],
  "p1-kegpe": [
    {after: 0, animation: "own-zip-wire-ride"},
    {after: 1, animation: "own-rope-lift-and-swing-by-net"},
    {after: 5, id: "waterfall-with-height-labels", title: "The height of a waterfall",
      note: "A waterfall in Wales. The labels show the height of the top and of the pool. The heights are example values for these questions."}
  ],
  "p6-uses": [
    {after: 1, id: "goldstone-dish-antenna", title: "A dish that sends and receives microwaves",
      note: "This NASA dish in California uses microwaves to communicate with spacecraft. Satellite dishes on houses also receive microwaves, but they are much smaller."},
    {after: 2, id: "infrared-camera-and-screen", title: "An infrared camera and its screen",
      note: "The infrared camera is the black box at the top. The screen shows the infrared radiation that it detects, turned into colours. The people's faces emit more infrared than the cooler background, so they look red and the background looks blue."},
    {after: 4, animation: "own-uv-torch-fluorescence-in-tub"},
    {after: 5, id: "rontgen-hand-x-ray-1895", title: "One of the first X-ray pictures",
      note: "Wilhelm Röntgen made this X-ray of a hand in 1895. The bones and the ring absorb X-rays, but most of the X-rays pass through the soft tissue. On this old print the bones look dark. On a hospital X-ray they look white."}
  ],
  "p5-resultant": [
    {after: 1, animation: "own-slinky-drop"},
    {after: 1, animation: "own-drone-hovering-and-descending"}
  ],
  "b7-communities": [
    {after: 0, animation: "own-view-across-upland-fields"},
    {after: 1, id: "water-birds-crowding", title: "Different species in the same place",
      note: "Swans, gulls and other water birds are crowding into the same place. When different species need the same food, they compete for it."},
    {after: 1, id: "coots-fighting", title: "Competition between two coots",
      note: "Two coots fighting on the water in London. They are the same species, so they need the same food, mates and territory."},
    {after: 1, animation: "own-pigeons-feeding-on-ground"},
    {after: 2, id: "hooked-fruits-dog-fur", title: "Seeds carried by an animal",
    note: "Wood avens fruits (A) have hooked tips (B) that catch in fur (C). The animal carries the seeds away from the parent plant, so the seedlings do not compete with it for light, water and mineral ions."},
    {after: 2, animation: "own-bumblebee-on-blossom"},
    {after: 2, id: "butterflies-feeding-on-flowers", title: "Butterflies visiting flowers",
    note: "A, B and C are butterflies feeding on different flowers. The butterfly gets food from the flower. As it moves from flower to flower, it can carry pollen with it. This is interdependence."}
  ],
  "c2-metallic": [
    {after: 0, build: metalStructure},
    {after: 2, build: alloyLayers},
    {after: 2, id: "bronze-lion-statue", title: "A bronze statue",
    note: "Bronze is an alloy, mostly copper with some tin, and is harder than pure copper. The green surface layer formed slowly as the copper reacted with the air and rain."},
    {after: 2, id: "steel-and-cast-iron-pans", title: "Two pans made from iron alloys",
    note: "A: a stainless steel pan, which is an alloy of iron with other elements such as chromium. B: a cast iron pan, which is iron with a lot of carbon. Both are alloys that are harder than pure iron."}
  ],
  "c1-mixtures": {after: 1, id: "separating-mixtures-filter-evaporate-crystals", title: "Three stages of separating a solid from a solution",
    note: "A blue liquid is poured through filter paper in a funnel (A). A blue solution sits in an evaporating dish on a tripod and gauze (B). Blue crystals have formed in a dish (C)."},
  "c8-chroma": {after: 0, id: "paper-chromatography-setup-and-result", title: "Paper chromatography",
    note: "A paper strip hangs in a beaker with four spots on a pencil line (A). The finished chromatogram shows that the spots have separated into different colours (B)."},
  "c6-rate": {after: 0, id: "gas-syringe-rate-apparatus", title: "Collecting a gas to measure the rate",
    note: "A conical flask is joined by a tube to a gas syringe. A stop-clock beside it records the time, so the volume of gas can be read at different times."},
  "c6-factors": {after: 2, id: "disappearing-cross-clear-and-cloudy", title: "The disappearing cross",
    note: "In A the cross under the dish can be seen. In B the liquid has turned cloudy and the cross cannot be seen. A stop-clock is shown in each photograph."},
  "c4-ph": {after: 1, id: "universal-indicator-ph-tubes", title: "Colours at different pH values",
    note: "Three tubes are labelled pH 2, pH 7 and pH 10. Each holds a solution of a different colour. A printed colour chart below them lists a colour for each pH."},
  "c4-halfeq": {after: 0, id: "electrolysis-copper-chloride-solution", title: "A cell for electrolysis",
    note: "Leads join a power supply to two electrodes that dip into a blue solution. The bottle behind is labelled copper(II) chloride."},
  "c8-pure": {after: 1, id: "melting-point-apparatus-panels", title: "Testing a solid with a melting point apparatus",
    note: "White crystals sit on a watch glass (upper photographs). The lower photographs show a melting point apparatus with a thermometer. A pure solid melts at one sharp temperature."},
  "b7-cycles": [
    {after: 0, build: carbonCycle},
    {after: 1, id: "bracket-fungus-on-tree-base", title: "Fungi on a tree trunk",
    note: "Brown fungi grow in tiers up the base of a tree trunk, with moss around its roots. Many fungi break down dead organisms, which returns carbon dioxide and mineral ions to the environment."},
    {after: 1, id: "millipedes-held-in-hand", title: "Millipedes",
      note: "Millipedes feed on dead leaves and rotting wood. They break it into small pieces, which gives microorganisms a larger surface area to work on."}
  ],
  "b7-chains": [{after: 0, id: "sea-lettuce-in-rocky-gully", title: "A producer on the shore",
    note: "Sea lettuce, a green seaweed, lines a gully between wet rocks. It is an alga, so it makes glucose by photosynthesis."},
    {after: 1, id: "ladybird-among-aphids", title: "A predator and its prey",
    note: "A seven-spot ladybird on a stem covered in aphids, photographed in Spain. Ladybirds are predators, and aphids are their prey."},
    {after: 0, id: "bull-grazing-on-hillside", title: "A consumer eating a producer",
      note: "A bull eats grass on a hillside. The grass is the producer and the bull is a primary consumer: grass → cattle."}
  ],
  "b7-biodiv": [
    {after: 0, id: "meadow-beside-new-houses", title: "A meadow beside new houses",
      note: "Tall grasses and flowering plants grow together in a meadow. Houses stand beside it, and one is still being built."},
    {after: 1, id: "landfill-compactor-on-waste", title: "A landfill site",
      note: "Waste is dumped and buried at a landfill site. This machine pushes the waste and squashes it down."},
    {after: 0, id: "solitary-bee-on-cherry-blossom", title: "A bee on blossom",
      note: "A bee visits cherry blossom. The bee gets food from the flower, and it can carry pollen to other flowers. The two species depend on each other."}
  ],
  "b7-maintain": [
    {after: 0, id: "cattle-field-with-hedgerows", title: "Hedgerows between fields",
    note: "Cattle graze in a field. The fields beyond are separated by hedgerows and lines of trees."},
    {after: 0, id: "one-crop-and-many-species", title: "One crop, or many species",
    note: "A: a field planted with one crop, lavender. B: many kinds of flowering plant and grass growing together."},
    {after: 0, id: "echidna-skeleton-red-list-label", title: "An endangered species",
      note: "This skeleton is from a western long-beaked echidna, an egg-laying mammal from New Guinea. The label says that it is Critically Endangered, which means it is at extremely high risk of dying out."},
    {after: 1, id: "hedge-cut-back-two-views", title: "Trimming a hedge",
    note: "A: a hedge beside a path. B: split branch ends where the hedge has been cut back. Trimming removes some food, shelter and nesting places for a while, but the plants stay rooted and can grow again. Deforestation removes whole trees and the land is often used for something else, so habitats are lost for much longer."}
  ],
  "b6-variation": [
    {after: 0, id: "frog-on-hand", title: "A yellow-orange frog",
    note: "A small frog with yellow-orange skin and dark markings. Frogs of the same species can differ in colour, partly because of the genes they inherit. A frog can also lighten or darken its skin to match its background."},
    {after: 1, id: "harlequin-ladybirds-three-patterns", title: "One species, different patterns",
    note: "A, B and C are all harlequin ladybirds. They belong to the same species, but the number of spots varies from none to many. Differences between members of a species are called variation."},
    {after: 2, id: "moth-on-pebbledash-wall", title: "A moth against a wall",
    note: "A moth with mottled brown wings rests on a pebbledash wall. Its colours are close to those of the wall, so it is hard to see."},
    {after: 2, id: "peppered-moths-dark-and-pale", title: "Two forms of the peppered moth",
    note: "Two peppered moths found in England in 2025. They are the same species. The dark form first appeared because of a mutation."}
  ],
  "b1-culture": [
    {after: 0, id: "antibiotic-disc-ring", title: "A ring of antibiotic discs",
      note: "Each coloured disc on this ring holds a different antibiotic, shown by its letters. PG is penicillin. The ring is placed on agar covered with bacteria."},
    ...[].concat(gcseLearnFigures["b1-culture"])
  ],
  "p6-reflection": [
    {after: 0, id: "canal-water-reflection", title: "Reflection in still water",
      note: "Light from the trees reflects off the water and reaches your eyes. The water is very still, so its surface is smooth and the reflection is clear."},
    ...[].concat(gcseLearnFigures["p6-reflection"] || [])
  ],
  "b1-micro": [
    {after: 0, id: "stained-cells-light-microscope", title: "Cells seen through a light microscope",
    note: "Stained cells seen through a light microscope. A round, darker nucleus can be seen in each cell. A dissecting needle points in from the right."},
    {after: 3, id: "toluidine-blue-drop-on-slide", title: "A drop of stain on a slide",
    note: "A drop of blue stain on a glass slide, with the bottle of stain behind and a mounted needle in front. The bottle carries hazard symbols, so wear eye protection."},
    {after: 4, id: "microscope-and-slide-on-stage", title: "The microscope and a slide on the stage",
    note: "A: a light microscope. B: a slide with a cover slip resting on the stage under an objective lens."},
    {after: 4, animation: "own-tardigrade-under-microscope"},
    {after: 1, id: "microscope-objective-lenses", title: "Objective lenses",
      note: "This light microscope has objective lenses marked 4, 10 and 40. Turning to a lens with a higher number gives a larger magnification."}
  ],
  "b1-diff": {after: 1, id: "xylem-cells-thick-red-walls", title: "Specialised plant cells",
    note: "The large cells with thick, red-stained walls and empty centres are xylem cells. Smaller cells beside them have a dark nucleus."},
  "b2-ptissues": [
    {after: 0, build: leafTissues},
    {after: 1, id: "plant-section-vascular-bundles", title: "A slice across a plant",
      note: "A thin slice of plant tissue seen through a light microscope. Each ring of small cells contains large round vessels with red walls. These bundles carry water, mineral ions and sugars."}
  ],
};

// Forces and waves drawings. Each goes before any photograph that follows the same part.
const rateDrawings = {
  "c1-model": [{after: 1, build: alphaScattering}, {after: 1, build: twoAtomModels}],
  "c1-shells": [{after: 1, build: sodiumShells}],
  "c4-strong": [{after: 2, build: strongWeakAcid}],
  "c4-alu": [{after: 1, build: aluminiumCell}],
  "c8-chroma": [{after: 3, build: rfDistances}],
  "c7-crude": [{after: 2, build: firstAlkanes}],
  "c7-props": [{after: 0, build: chainLengthTrends}],
  "c2-polymers": [{after: 1, build: polymerForces}],
  "c9-greenhouse": [{after: 0, build: greenhouseEffect}],
  "c10-corrosion": [{after: 0, build: rustingTubes}],
  "c10-potable": [{after: 1, build: potableSteps}],
  "c2-bonds": [{after: 3, build: threeBonds}],
  "c2-ionic": [{after: 0, build: ionicTransfer}],
  "c2-states": [{after: 0, build: chemistryStateChanges}],
  "c2-covalent2": [{after: 1, build: weakForces}],
  "c7-cracking": [{after: 1, build: crackingMolecules}],
  "c3-gasvol": [{after: 0, build: gasVolumes}],
  "c3-molar": [{after: 1, build: solutionMoles}],
  "c3-moles": [{after: 2, build: moleRoutes}],
  "c3-eqmoles": [{after: 2, build: massByRatio}],
  "c3-limiting": [{after: 2, build: limitingParticles}],
  "c3-conc": [
    {after: 2, build: concentrationBeakers},
    {after: 4, id: "pool-with-chlorine-labels", title: "A swimming pool",
      note: "The labels show the volume of the water and the concentration of chlorine that is needed. The volume is an example value for these questions."}
  ],
  "c6-rate": [{after: 2, build: rateGraph}],
  "c6-factors": [{after: 1, build: surfaceAreaCubes}],
  "c6-collision": [{after: 0, animation: "collision-energy"}, {after: 2, build: concentrationCollisions}],
  "c6-catalysts": [{after: 1, build: catalystProfile}],
  "c6-reversible": [{after: 2, build: equilibriumRates}],
  "c6-lechat": [{after: 3, build: pressureEquilibrium}]
};
const physicsDrawings = {
  "p4-model": [{after: 2, build: alphaScattering}, {after: 2, build: twoAtomModels}],
  "p7-fields": [{after: 0, build: barMagnetField}],
  "p7-electro": [{after: 0, build: wireField}, {after: 1, build: solenoidField}],
  "p5-freebody": [{after: 0, build: carFreeBody}, {after: 2, build: resolveForce}],
  "p5-terminal": [{after: 1, build: fallingForces}, {after: 3, build: skydiverGraph}],
  "p5-springs": [{after: 3, build: springGraph}],
  "p5-braking": [{after: 3, build: stoppingBars}],
  "p5-newton3": [{after: 1, build: pushWall}],
  "p5-momentum": [{after: 3, build: trolleyCollision}],
  "p6-types": [{after: 2, build: waveTypes}],
  "p6-props": [{after: 0, build: waveMeasurements}],
  "p6-emprops": [{after: 1, build: refractionBlock}],
  "p6-em": [{after: 0, build: emSpectrum}],
  "p5-resultant": [{after: 0, build: addingForces}],
  "p5-weight": [
    {after: 0, id: "newton-apple-tree", title: "Newton's apple tree",
      note: "This tree stands outside Trinity College, Cambridge, where Newton studied. It was grown from the apple tree at Isaac Newton's family home. It is said that a falling apple there made Newton think about gravity. An apple falls because of its weight, the force of gravity on it."},
    {after: 3, build: weightEarthMoon}
  ],
  "p5-work": [{after: 2, build: workDoneBox}],
  "p6-infrared": [{after: 2, build: leslieCube}],
  "p6-wavespeed": [
    {after: 1, build: waveSpeed},
    {after: 4, id: "bay-waves-with-wavelength-label", title: "Waves coming into a bay",
      note: "The arrow goes from one wave to the next. This distance is the wavelength. The value is an example for these questions."}
  ],
  "p5-accel": [{after: 4, build: accelerationGraph}],
  "p5-newton1": [{after: 0, build: balancedMotion}],
  "p5-newton": [{after: 2, build: forceAndMass}],
  "p5-speed": [
    {after: 3, build: distanceTimeGraph},
    {after: 5, id: "hill-path-with-distance-labels", title: "A path up a hill",
      note: "The labels show the distance along the path. The distances are example values for these questions."}
  ],
  "p5-stopping": [{after: 2, build: rulerDrop}],
  "p5-vectors": [{after: 0, build: vectorArrows}],
  "p5-accelrp": [{after: 0, build: trolleySetup}],
  "p6-hazards": [{after: 1, build: emHarm}],
  "p6-uses": [{after: 0, build: emUses}],
  "p6-waverp": [{after: 0, build: rippleTank}, {after: 2, build: stringWaves}]
};
for (const [lesson, drawings] of Object.entries(rateDrawings)) gcseLearnPhotos[lesson] = [...drawings, ...[].concat(gcseLearnPhotos[lesson] || [])];
for (const [lesson, drawings] of Object.entries(physicsDrawings)) gcseLearnPhotos[lesson] = [...drawings, ...[].concat(gcseLearnPhotos[lesson] || [])];
