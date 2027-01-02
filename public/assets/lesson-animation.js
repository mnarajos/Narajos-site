// Looping lesson animations: a silent MP4 shown as a still image until the
// learner taps or clicks it, then looping until they tap or click it again.
// The picture is one real button, so the keyboard and screen readers can use
// it too. Each has a short caption and a text equivalent. The video file is
// not fetched until the first tap. The still image stays if the video cannot
// load.
(() => {
  const base = "/assets/animations/";

  // width and height match the video, so the page does not jump as it loads.
  const animations = {
    // Clips filmed by the author (files in the own-photos video bank). They carry the credit "Author's own video".
    "own-seedlings-turning-timelapse": {
      own: true, file: "/assets/own-photos/video-bank/own-seedlings-turning-timelapse.mp4", poster: "/assets/own-photos/video-bank/own-seedlings-turning-timelapse-poster.webp",
      width: 720, height: 1280,
      title: "Seedlings turning in a time-lapse",
      caption: "A time-lapse of a pot of seedlings. The shoots change direction as they grow, which is a growth response to a directional stimulus.",
      description: "A pot of young seedlings with thin green stems and small leaves, filmed from the side against a white wall. In the sped-up video the shoots lean in one direction and then straighten, and the leaves lift, over about eleven seconds."
    },
    "own-tardigrade-under-microscope": {
      own: true, file: "/assets/own-photos/video-bank/own-tardigrade-under-microscope.mp4", poster: "/assets/own-photos/video-bank/own-tardigrade-under-microscope-poster.webp",
      width: 720, height: 960,
      title: "A tardigrade under a light microscope",
      caption: "A living tardigrade, or water bear, seen through a light microscope. This tiny animal has short, stubby legs with claws. A light microscope can be used to watch living things move. The dark pointed line is not part of the animal.",
      description: "A see-through animal with a rounded, plump body and short legs moves across a bright circle of light. Part of its body is yellow-green. It bends and turns over about eleven seconds, and goes in and out of focus."
    },
    "own-aphids-and-ants-on-stem": {
      own: true, file: "/assets/own-photos/video-bank/own-aphids-and-ants-on-stem.mp4", poster: "/assets/own-photos/video-bank/own-aphids-and-ants-on-stem-poster.webp",
      width: 720, height: 1280,
      title: "Aphids feeding on a stem",
      caption: "Aphids are small insects that push their mouthparts into phloem and feed on the sugary sap. The ants among them collect a sweet liquid that the aphids give out.",
      description: "A plant stem densely covered in small dark aphids, with ants moving over them. The camera moves closer and then back."
    },
    "own-thermal-imaging-camera": {
      own: true, file: "/assets/own-photos/video-bank/own-thermal-imaging-camera.mp4", poster: "/assets/own-photos/video-bank/own-thermal-imaging-camera-poster.webp",
      width: 720, height: 1280,
      title: "A thermal imaging camera at work",
      caption: "A thermal imaging camera shows surface temperature in colour. The face and hands are warmer than the cooler surroundings, because a mammal keeps its core temperature above that of the air.",
      description: "A screen showing a thermal image of two people. Their faces and hands show as red, orange and yellow, and the background is blue. They wave, and the warm colours move with them."
    },
    "own-locust-on-glass-underside": {
      own: true, file: "/assets/own-photos/video-bank/own-locust-on-glass-underside.mp4", poster: "/assets/own-photos/video-bank/own-locust-on-glass-underside-poster.webp",
      width: 720, height: 1280,
      title: "A locust on glass, seen from below",
      caption: "A locust seen from below as it clings to glass. Its abdomen can be seen moving, which helps to move air through its tracheae.",
      description: "A yellow-green locust clings upright to a pane of glass, filmed from the underside. Its legs shift and its body moves slightly as it breathes."
    },
    "own-fallow-deer-rut-new-forest": {
      own: true, file: "/assets/own-photos/video-bank/own-fallow-deer-rut-new-forest.mp4", poster: "/assets/own-photos/video-bank/own-fallow-deer-rut-new-forest-poster.webp",
      width: 960, height: 540,
      title: "Fallow deer in the autumn rut",
      caption: "Fallow deer in autumn, their breeding season. A stag with broad antlers stands among other deer. Behaviour before mating helps animals find a mate of their own species.",
      description: "A meadow in autumn. A fallow deer stag with broad, flat antlers stands among several other deer, some of them grazing, filmed over about fifteen seconds."
    },
    "own-spoon-in-glass-filling-with-water": {
      own: true, file: "/assets/own-photos/video-bank/own-spoon-in-glass-filling-with-water.mp4", poster: "/assets/own-photos/video-bank/own-spoon-in-glass-filling-with-water-poster.webp",
      width: 720, height: 1280,
      title: "A spoon in a glass as water is poured in",
      caption: "At first there is only air in the glass and the handle looks almost straight. As water is poured in, the part seen through the water seems to move. Light from that part changes direction as it leaves the water and glass and goes into the air.",
      description: "A metal spoon leans in a clear, empty glass on a kitchen worktop. A thin stream of water fills the glass. As the water rises, the handle appears broken at the water line and the bowl of the spoon is seen through the water."
    },
    "own-drone-hovering-and-descending": {
      own: true, file: "/assets/own-photos/video-bank/own-drone-hovering-and-descending.mp4", poster: "/assets/own-photos/video-bank/own-drone-hovering-and-descending-poster.webp",
      width: 720, height: 1280,
      title: "A drone hovering and descending",
      caption: "A drone hovers above a person, then comes down towards their raised hands. While it hovers, its weight and the upward force from its propellers are equal. To start descending, the upward force has to become smaller for a while.",
      description: "A small drone hovers in an evening sky above a field. A person seen from behind stands below with both arms raised. The drone stays at one height and then comes down towards the raised hands."
    },
    "own-bumblebee-on-blossom": {
      own: true, file: "/assets/own-photos/video-bank/own-bumblebee-on-blossom.mp4", poster: "/assets/own-photos/video-bank/own-bumblebee-on-blossom-poster.webp",
      width: 720, height: 1280,
      title: "A bumblebee on blossom",
      caption: "A bumblebee moves over clusters of white blossom. Insects that visit flowers can carry pollen from one flower to another, which is pollination.",
      description: "A large dark bumblebee crawls and hovers around clusters of small white flowers on a branch against a cloudy sky."
    },
    "own-combustion-wood-stove": {
      own: true, file: "/assets/own-photos/video-bank/own-combustion-wood-stove.mp4", poster: "/assets/own-photos/video-bank/own-combustion-wood-stove-poster.webp",
      width: 720, height: 1280,
      title: "Logs burning in a stove",
      caption: "Logs burning in a wood stove. Burning is combustion, which transfers energy to the surroundings as heat and light.",
      description: "Orange and yellow flames rise and flicker above a stack of burning logs, with glowing ash below them."
    },
    "own-cartesian-diver-bottle": {
      own: true, file: "/assets/own-photos/video-bank/own-cartesian-diver-bottle.mp4", poster: "/assets/own-photos/video-bank/own-cartesian-diver-bottle-poster.webp",
      width: 720, height: 1280,
      title: "A sauce sachet that sinks when a bottle is squeezed",
      caption: "A hand squeezes a bottle of water. The sauce sachet with a bubble of air in it sinks, then rises again when the hand lets go.",
      description: "A full plastic bottle of water with a small sauce sachet floating near the top. When a hand squeezes the bottle the sachet sinks to the bottom. When the hand lets go the sachet rises again."
    },
    "own-marmore-falls-rainbow-valley": {
      own: true, file: "/assets/own-photos/video-bank/own-marmore-falls-rainbow-valley.mp4", poster: "/assets/own-photos/video-bank/own-marmore-falls-rainbow-valley-poster.webp",
      width: 960, height: 540,
      title: "A rainbow in the spray of a waterfall",
      caption: "A rainbow in the spray at the foot of a waterfall. Sunlight is refracted and reflected inside tiny water droplets, and the colours spread out.",
      description: "A wide view of a tall waterfall falling down a wooded hillside above a valley. In the mist beside the waterfall a faint arc shows the colours of a rainbow, from red on the outside to violet on the inside."
    },
    "own-slinky-drop": {
      own: true, file: "/assets/own-photos/video-bank/own-slinky-drop.mp4", poster: "/assets/own-photos/video-bank/own-slinky-drop-poster.webp",
      width: 720, height: 1280,
      title: "A Slinky let go from a balcony",
      caption: "A Slinky hangs from a balcony and is let go. At first the bottom stays almost where it is while the top part collapses towards it. The forces on the bottom are balanced: its weight acts down and the pull of the stretched coils above it acts up.",
      description: "A tall metal spring hangs down a brick wall from a balcony where a man stands. When he lets go, the top of the spring collapses downwards, and the bottom end stays almost where it was for the first few seconds."
    },
    "own-car-slowing-with-speed-shown": {
      own: true, file: "/assets/own-photos/video-bank/own-car-slowing-with-speed-shown.mp4", poster: "/assets/own-photos/video-bank/own-car-slowing-with-speed-shown-poster.webp",
      width: 960, height: 540,
      title: "A car slowing down",
      caption: "The view from a car. The speed in the corner falls from about 50 mph to 30 mph (about 22 m/s to 13 m/s), so the car is decelerating.",
      description: "A car drives along a country road between trees and hedges. The speed shown in the corner stays near 50 miles per hour, then falls to 44, 33 and 30 miles per hour. A white car passes in the other direction."
    },
    "own-snowy-road-at-dusk": {
      own: true, file: "/assets/own-photos/video-bank/own-snowy-road-at-dusk.mp4", poster: "/assets/own-photos/video-bank/own-snowy-road-at-dusk-poster.webp",
      width: 720, height: 1280,
      title: "Snow falling on a road at dusk",
      caption: "Snow falls at dusk on a road that bends away. Snow has settled on the pavement and on a parked car, while the road surface is dark and wet.",
      description: "A residential road curves away at dusk. Snow is falling. It has settled on the pavement, the grass and the roof of a parked car, and the road surface is dark and wet."
    },
    "own-pigeons-feeding-on-ground": {
      own: true, file: "/assets/own-photos/video-bank/own-pigeons-feeding-on-ground.mp4", poster: "/assets/own-photos/video-bank/own-pigeons-feeding-on-ground-poster.webp",
      width: 720, height: 920,
      title: "Pigeons feeding on the same ground",
      caption: "Many pigeons feed on the same patch of ground. They are the same species, so they compete with each other for food.",
      description: "Many pigeons walk and peck on bare ground under trees, near a wooden bench."
    },
    "own-paper-recycling-bin": {
      own: true, file: "/assets/own-photos/video-bank/own-paper-recycling-bin.mp4", poster: "/assets/own-photos/video-bank/own-paper-recycling-bin-poster.webp",
      width: 720, height: 1280,
      title: "A paper recycling bin",
      caption: "A grey bin with a blue lid and a label that says recycle paper here. Sheets of paper have been put into it.",
      description: "A grey bin with a blue lid stands beside a desk. A label on the front says recycle paper here, and sheets of paper stick out of the slot in the lid."
    },
    "own-view-across-upland-fields": {
      own: true, file: "/assets/own-photos/video-bank/own-view-across-upland-fields.mp4", poster: "/assets/own-photos/video-bank/own-view-across-upland-fields-poster.webp",
      width: 1280, height: 720,
      title: "An ecosystem on a hillside",
      caption: "The grasses, bracken and other living things here form a community. With the rocks, soil, water and weather around them, they make up an ecosystem.",
      description: "The view turns slowly across a hillside of rough grass and brown bracken. Beyond it are green fields divided by walls, groups of trees, a few buildings and distant hills under a cloudy sky."
    },
    "own-mimosa-leaves-folding-when-touched": {
      own: true, file: "/assets/own-photos/video-bank/own-mimosa-leaves-folding-when-touched.mp4", poster: "/assets/own-photos/video-bank/own-mimosa-leaves-folding-when-touched-poster.webp",
      width: 720, height: 1280,
      title: "Leaves that fold when touched",
      caption: "A finger touches the leaves of a Mimosa, or sensitive plant. The leaflets fold together. This is a mechanical adaptation that may deter animals from feeding.",
      description: "A small potted plant with leaves made of many tiny leaflets. A finger taps several leaves in turn. The pairs of leaflets on a touched leaf close up together, so the leaf looks much narrower."
    },
    "own-zip-wire-ride": {
      own: true, file: "/assets/own-photos/video-bank/own-zip-wire-ride.mp4", poster: "/assets/own-photos/video-bank/own-zip-wire-ride-poster.webp",
      width: 720, height: 1280,
      title: "A person riding a zip wire",
      caption: "A person sets off from a high platform on a zip wire. They speed up as they lose height, then slow down near the end of the wire.",
      description: "In a forest, a person in a harness leaves a tree platform and slides down a steel cable. They move faster as they go down and are close to the ground, slowing, as they reach the end of the cable."
    },
    "own-rope-lift-and-swing-by-net": {
      own: true, file: "/assets/own-photos/video-bank/own-rope-lift-and-swing-by-net.mp4", poster: "/assets/own-photos/video-bank/own-rope-lift-and-swing-by-net-poster.webp",
      width: 720, height: 1280,
      title: "A person swinging on a rope into a net",
      caption: "A person swings on a rope into a net. They slow down as they swing upwards, because energy is transferred from their kinetic store to their gravitational potential store. The net also helps to stop them.",
      description: "In a forest, a person holds on to a long rope and swings away from the camera, upwards into a large rope net with a yellow flag. The net bulges as they reach it. They swing back down towards the camera and then forwards and upwards again, a little less high each time."
    },
    "own-fireworks-display": {
      own: true, sound: true, file: "/assets/own-photos/video-bank/own-fireworks-display.mp4", poster: "/assets/own-photos/video-bank/own-fireworks-display-poster.webp",
      width: 720, height: 1280,
      title: "Fireworks going off close by",
      caption: "Fireworks give out light and sound. The video starts silent; press the speaker button to hear the bangs.",
      description: "Fireworks burst in the dark above a garden table, with bright sparks, red and white flashes and smoke. The bangs can be heard if the sound is turned on."
    },
    "own-uv-torch-fluorescence-in-tub": {
      own: true, file: "/assets/own-photos/video-bank/own-uv-torch-fluorescence-in-tub.mp4", poster: "/assets/own-photos/video-bank/own-uv-torch-fluorescence-in-tub-poster.webp",
      width: 720, height: 1280,
      title: "A small animal glowing under an ultraviolet torch",
      caption: "A UV torch is shone into a clear tub. A small animal that looks like a scorpion glows blue-green, although the torch light itself is invisible. Some materials absorb ultraviolet and give out visible light. This is fluorescence.",
      description: "A child's hand holds a black torch above a clear plastic tub held by an adult. The tub is lit purple. A small pale animal and some objects in it glow blue-green while the torch is shone on them."
    },
    "own-crowd-shadows-stage-lights": {
      own: true, file: "/assets/own-photos/video-bank/own-crowd-shadows-stage-lights.mp4", poster: "/assets/own-photos/video-bank/own-crowd-shadows-stage-lights-poster.webp",
      width: 960, height: 540,
      title: "Shadows of a crowd from several lights",
      caption: "Many people stand in front of bright lights. Each person blocks the light, so each makes a dark shadow behind them. Light travels in straight lines, so the shadows are the same shape as the people.",
      description: "A dim, misty hall seen from above and behind. A large crowd stands on a floor lit by bright lamps. Long dark shadows of the people stretch across the floor in several directions, overlapping each other."
    },
    "own-fish-tank-surface-reflection": {
      own: true, file: "/assets/own-photos/video-bank/own-fish-tank-surface-reflection.mp4", poster: "/assets/own-photos/video-bank/own-fish-tank-surface-reflection-poster.webp",
      width: 720, height: 1280,
      title: "The underside of the water surface in a fish tank",
      caption: "Seen from the side through the glass, the underside of the water surface in a fish tank acts like a mirror and shows an upside-down reflection of the room. Light travelling in water reflects back from the surface at a shallow angle. This is total internal reflection.",
      description: "A tall fish tank with green plants, a mossy rock and small orange fish. Near the top of the picture, the underside of the water shows a reflection of the laboratory above it, upside down."
    },
    "collision-energy": {
      width: 640, height: 650,
      title: "Not every collision causes a reaction",
      caption: "Particles with too little energy bounce apart. Particles with at least the activation energy move faster, collide and react, and a new bond joins them.",
      description: "Two collisions, one above the other. In the top one, two slow particles meet and bounce apart. In the bottom one, two faster particles meet, there is a flash, and they stay together joined by a bond."
    },
    "diffusion-gas": {
      width: 800, height: 450,
      title: "Diffusion of a gas",
      caption: "Gas particles move randomly. Overall, more move from the higher concentration to the lower concentration, until the gas is evenly spread.",
      description: "A box of gas particles. At the start, most particles are on the left, where the concentration is higher. The particles move randomly, and more of them move to the right than to the left. A label shows the net movement from left to right. At the end the particles are evenly spread and the label says equilibrium reached."
    },
    "diffusion-solute": {
      width: 800, height: 450,
      title: "Diffusion of a dissolved substance",
      caption: "Dissolved particles move randomly among the water molecules. Overall, more move from the higher concentration to the lower concentration, until they are evenly spread.",
      description: "A tank of water molecules with dissolved particles. At the start, most dissolved particles are on the left, where the concentration is higher. They move randomly, and more move to the right than to the left. At the end the dissolved particles are evenly spread and the label says equilibrium reached."
    },
    "diffusion-oxygen-cell": {
      width: 800, height: 450,
      title: "Oxygen diffusing out of a plant cell",
      caption: "In the light, chloroplasts release oxygen faster than mitochondria use it. Oxygen diffuses out of the cell, from a higher to a lower concentration.",
      description: "A labelled plant cell with a cell wall, cell membrane, chloroplasts and mitochondria. Oxygen particles are made by the chloroplasts, so the concentration inside the cell is higher than outside. Oxygen particles move out through the cell membrane and the cell wall. Arrows show the net movement out of the cell."
    },
    "gas-exchange-alveolus": {
      width: 720, height: 648,
      title: "Gas exchange in an alveolus",
      caption: "Breathing keeps oxygen high and carbon dioxide low in the alveolus. So oxygen diffuses into the blood and carbon dioxide diffuses out. Nitrogen is not shown.",
      description: "An alveolus at the end of a bronchiole, touching a capillary. Air containing oxygen flows in and air containing carbon dioxide flows out as the person breathes. Oxygen moves from the alveolus into the blood and is taken up by red blood cells. Carbon dioxide moves from the blood into the alveolus."
    },
    "osmosis-utube": {
      width: 800, height: 450,
      title: "Osmosis across a partially permeable membrane",
      caption: "Water moves both ways through the partially permeable membrane, but more moves from the higher to the lower water concentration. Solute particles cannot pass through.",
      description: "A U-tube with a partially permeable membrane across the bottom. A dilute solution is on the left and a more concentrated solution is on the right. Water molecules cross the membrane in both directions, with more moving from left to right. The liquid level falls on the left and rises on the right until equilibrium is reached."
    },
    "osmosis-red-blood-cells": {
      width: 800, height: 450,
      title: "Red blood cells in three solutions",
      caption: "Water moves across the cell membrane by osmosis. A red blood cell shrinks in a lower water concentration and bursts in a higher one, because animal cells have no cell wall.",
      description: "Three beakers each contain a red blood cell. In the left beaker the water concentration outside is lower, so water leaves and the cell shrinks and becomes spiky. In the middle beaker the concentrations are equal and nothing changes. In the right beaker the water concentration outside is higher, so water enters and the cell swells and bursts."
    },
    "osmosis-plant-cells": {
      width: 800, height: 450,
      title: "Plant cells in three solutions",
      caption: "In a lower water concentration, a plant cell loses water and the membrane pulls away from the cell wall. In a higher one, it gains water and becomes firm. The cell wall stops it bursting.",
      description: "Three beakers each contain a plant cell with a cell wall. In the left beaker the water concentration outside is lower, so water leaves, the cell goes soft and the membrane pulls away from the wall. In the middle beaker the concentrations are equal and nothing changes. In the right beaker the water concentration outside is higher, so water enters and the cell becomes firm. The cell wall stops it bursting."
    },
    "current-metal-wire": {
      width: 800, height: 450,
      title: "Electrons in a metal wire",
      caption: "A metal has delocalised electrons that move randomly between positive ions. With a potential difference, more electrons move towards the positive end. This flow of charge is an electric current.",
      description: "A close-up of a metal wire showing positive metal ions in a regular pattern with delocalised electrons moving randomly between them. First there is no potential difference, so there is no net flow. Then a potential difference is applied, and more electrons move towards the positive end, which is a net flow of charge. Then the potential difference is reversed and the net flow reverses."
    },
    "ionic-solid": {
      width: 800, height: 450,
      title: "Solid salt between two electrodes",
      caption: "The ions in a solid are held in a regular lattice. They vibrate about fixed positions and cannot move through the solid, so there is no flow of charge.",
      description: "A solid ionic compound between a negative electrode on the left and a positive electrode on the right. Positive and negative ions alternate in a regular lattice. Every ion vibrates a little about its own position and none moves across the crystal. A label says there is no current."
    },
    "ionic-molten": {
      width: 800, height: 450,
      title: "Molten salt between two electrodes",
      caption: "In the liquid the ions are free to move. Positive ions move towards the negative electrode and negative ions towards the positive electrode. The moving ions carry the charge.",
      description: "A molten ionic compound between a negative electrode on the left and a positive electrode on the right. Positive and negative ions are spread through the liquid and jostle as they move. Overall, the positive ions move left towards the negative electrode and the negative ions move right towards the positive electrode. A label says this net flow of ions is a current."
    },
    "ice-melting": {
      width: 800, height: 450,
      title: "Ice melting",
      caption: "In ice, molecules vibrate in fixed positions and attractions hold each one to its neighbours. On melting, some attractions are overcome and molecules move past one another. The bonds inside each molecule stay.",
      description: "Ten water molecules, each an oxygen atom joined by two bonds to two hydrogen atoms. In ice they sit in a regular pattern of hexagons, joined to their neighbours by dashed lines that show attractions between molecules, and they vibrate in place. Energy is transferred in, the molecules vibrate more, and then the pattern breaks up. In the liquid the molecules move past one another and only a few dashed lines remain. Each molecule is still H2O. Cooling reverses the change and the molecules settle back into the pattern."
    },
    "circuit-single": {
      width: 800, height: 450,
      title: "A simple circuit with a switch",
      caption: "When the switch is closed, charge flows round the whole circuit at once. Energy from the cell's store is transferred to the lamp. When it is open, no current flows.",
      description: "A circuit with a cell, a lamp and a switch, and a small circuit diagram of the same circuit. With the switch closed, charges move round the whole loop at the same time and the lamp lights. The bar showing the cell's energy store goes down. With the switch open, the charges stop, the lamp is off and the bar stays the same."
    },
    "circuit-series": {
      width: 800, height: 500,
      title: "One lamp compared with two lamps in series",
      caption: "Two lamps in series make the current smaller than with one lamp. The same current flows through both, so they are dimmer and the cell's energy store empties more slowly.",
      description: "Two circuits side by side with identical cells. The left circuit has one lamp. The right circuit has two lamps in series. With the switches closed, the charges in the right circuit move more slowly and both lamps are dimmer. The cell's energy store bar goes down more slowly on the right. With the switches open, no current flows in either circuit."
    },
    "circuit-parallel": {
      width: 800, height: 612,
      title: "One lamp compared with two lamps in parallel",
      caption: "Each lamp in parallel has its own branch and is as bright as a single lamp. The cell supplies a larger current, so its energy store empties faster.",
      description: "Two circuits side by side with identical cells. The left circuit has one lamp. The right circuit has two lamps in parallel, each on its own branch. With the switches closed, both lamps on the right are as bright as the single lamp, and the main wire carries a larger current. The cell's energy store bar goes down faster on the right. With the switches open, no current flows in either circuit."
    },
    "enzyme-binding": {
      width: 960, height: 540,
      title: "How a substrate binds to an enzyme",
      caption: "Lock and key: the active site already has the shape of the substrate. Induced fit: the active site changes shape slightly as the substrate binds. In both models the substrate becomes products, the products leave, and the enzyme can act again.",
      description: "Two blue enzyme molecules side by side. The left one is labelled Lock and key and the right one Induced fit. An orange substrate molecule approaches the active site of each. In the lock and key enzyme the active site has the same shape as the substrate. In the induced fit enzyme the active site is a different, rounder shape that changes as the substrate binds. The substrate sits in the active site and is converted into two green product molecules. The products move away from each enzyme, and each active site is empty and ready for another substrate."
    },
    // GCSE and Year 9 to 11 catch-up: lock and key only (induced fit is A-level).
    "enzyme-lock-and-key": {
      width: 464, height: 540,
      title: "How a substrate fits an enzyme",
      caption: "Lock and key: the active site already has the shape of the substrate. The substrate fits into the active site and becomes products. The products leave, and the enzyme can act again.",
      description: "A blue enzyme molecule labelled Lock and key. An orange substrate molecule approaches the active site. The active site has the same shape as the substrate. The substrate sits in the active site and is converted into two green product molecules. The products move away from the enzyme, and the active site is empty and ready for another substrate."
    },
    "greenhouse-steps": {
      width: 800, height: 500,
      title: "The greenhouse effect in steps",
      caption: "Sunlight warms the surface. The surface gives off infrared radiation. Greenhouse gases absorb some of it and re-emit it in all directions, so the atmosphere and the surface warm up.",
      description: "The Sun above an atmosphere containing greenhouse gas molecules and other gas molecules, above the Earth's surface. Step by step: sunlight passes through the atmosphere, the surface absorbs it and warms, the warm surface gives off infrared radiation, greenhouse gas molecules absorb some of the infrared, and they re-emit it in all directions. Some returns to the surface. The atmosphere and the surface warm up."
    },
    "greenhouse-compare": {
      width: 800, height: 500,
      title: "Earth with and without greenhouse gases",
      caption: "With greenhouse gases, more of the infrared from the surface is absorbed and re-emitted. So the temperature rises further than without them.",
      description: "Two side-by-side models share one Sun. The left has greenhouse gases in the air. The right has only other gases. Sunlight reaches the surface in both and the surface gives off infrared. On the left, greenhouse gases absorb and re-emit much of the infrared, so the thermometer keeps rising. On the right, most infrared escapes, so the thermometer rises a little and then stops."
    },
    "membrane-simple-diffusion": {
      width: 800, height: 416,
      title: "Simple diffusion through a phospholipid bilayer",
      caption: "The video starts on a still that names each particle. Then the particles move.\n\nOxygen is small and non-polar, and fatty acids are lipid-soluble, so both pass between the phospholipids from the higher to the lower concentration.\n\nSodium ions are charged and glucose is polar, so they cannot pass through the hydrophobic tails.",
      description: "A phospholipid bilayer separates the outside of the cell on the left, where the concentration is higher, from the inside of the cell on the right, where it is lower. For the first three seconds nothing moves, and a label with a label line names one particle of each kind: oxygen, fatty acid, sodium ion and glucose. The labels fade and the particles move randomly. Oxygen molecules and fatty acids pass between the phospholipids, with more crossing from left to right than from right to left. Sodium ions and glucose molecules turn away from the membrane and never cross. A label shows the net movement of oxygen and fatty acid. At the end they are evenly spread on both sides and the label says equilibrium reached. The sodium ions and glucose are still all on the left."
    },
    "membrane-channel-protein": {
      width: 800, height: 416,
      title: "Sodium ions through channel proteins",
      caption: "The video starts on a still that names the particles. Then the particles move.\n\nEach Na⁺ channel protein has a water-filled pore that is only just wide enough for one sodium ion. Sodium ions are charged. They pass through the pore one at a time, from the higher to the lower concentration.\n\nGlucose is polar and does not fit this channel, so it cannot enter.\n\nNo ATP is needed.",
      description: "A phospholipid bilayer contains two sodium ion channel proteins. Each has a water-filled pore only just wide enough for one sodium ion, and a label beside the upper one reads Na⁺ channel protein. The outside of the cell on the left has a higher concentration of sodium ions than the inside of the cell on the right. For the first three seconds nothing moves, and a label with a label line names one sodium ion and one glucose molecule. The labels fade and the particles move randomly. When a sodium ion reaches a free channel it passes through the pore, and only one ion is in a pore at a time. More ions cross from left to right than from right to left. Glucose molecules never enter a channel. A label shows the net movement of sodium ions. At the end the sodium ions are evenly spread and the label says equilibrium reached. The glucose is still all on the left."
    },
    "membrane-glucose-carrier": {
      width: 640, height: 420,
      title: "Facilitated diffusion of glucose through carrier proteins",
      caption: "Glucose (g) binds to a specific binding site on the carrier protein. The protein then changes shape and releases the glucose on the other side of the membrane. The net movement of glucose is down its concentration gradient, from outside to inside the cell, until the concentrations are equal. Glucose then moves both ways at the same rate, so there is no net movement. No ATP is needed.",
      description: "A cell-surface membrane contains two identical green glucose carrier proteins. Glucose molecules are purple hexagons marked g. At first there are twelve outside the cell, labelled high glucose concentration, and two inside the cell, labelled low glucose concentration. A glucose molecule enters a carrier that is open to the outside and fits into a binding site of the same shape; a label on the carrier says glucose binds. After a pause the label says carrier changes shape: the carrier closes to the outside and then opens to the inside. The label then says glucose released and the glucose moves into the cell. The empty carrier changes back. This repeats until there are seven glucose molecules on each side and both labels say equal glucose concentration. After that, one carrier moves a glucose molecule in while the other moves a different one out, so the concentrations stay equal. No glucose molecule crosses the membrane more than once and no ATP is shown."
    },
    "membrane-active-transport": {
      width: 680, height: 420,
      title: "Active transport of sodium ions through carrier proteins",
      caption: "Sodium ions (Na⁺) are moved out of the cell, against their concentration gradient, by carrier proteins. A sodium ion binds to the carrier protein and ATP binds to its own binding site. ATP is hydrolysed to ADP and inorganic phosphate (Pᵢ), which releases energy. The carrier protein changes shape and releases the sodium ion outside the cell, where the concentration is already higher. Potassium ions are not shown.",
      description: "A cell-surface membrane contains two identical green sodium ion carrier proteins. Sodium ions are teal circles marked Na⁺. There are seven inside the cell, labelled low Na⁺ concentration, and ten outside the cell, labelled high Na⁺ concentration. Orange ATP molecules drift through the cell. Labels on the carrier name each step in turn: Na⁺ binds; ATP binds, at a separate site facing into the cell; ATP hydrolysed, releases energy, as Pᵢ splits off and leaves ADP; carrier changes shape, closing to the inside and then opening to the outside; Na⁺ released. ADP leaves and the empty carrier changes back. The first cycle runs on its own, then both carriers work. By the end there are two sodium ions inside and fifteen outside, so the difference in concentration has become larger."
    },
    "membrane-sodium-potassium-pump": {
      width: 760, height: 420,
      title: "The sodium–potassium pump (Na⁺/K⁺ ATPase)",
      caption: "For each ATP hydrolysed, the sodium–potassium pump moves 3 Na⁺ out of the cell and 2 K⁺ in. This is active transport, because both ions move against their concentration gradients. The pump creates these two gradients: more Na⁺ outside the cell and more K⁺ inside. Ions slowly diffuse back across the membrane, so the pump must keep working to maintain both gradients. The resting potential of an axon depends on them.",
      description: "A cell-surface membrane contains one large green protein labelled Na⁺/K⁺ ATPase, sodium–potassium pump. Sodium ions are teal circles marked Na⁺ and potassium ions are pink circles marked K⁺. Inside the cell is labelled low Na⁺ concentration and high K⁺ concentration. Outside the cell is labelled high Na⁺ concentration and low K⁺ concentration. Labels on the pump name each step: 3 Na⁺ bind, from inside the cell; ATP binds; ATP hydrolysed, releases energy, as ADP leaves and Pᵢ stays attached to the pump; pump changes shape, closing to the inside and opening to the outside; 3 Na⁺ released outside the cell; 2 K⁺ bind, from outside the cell; Pᵢ released; pump changes back; 2 K⁺ released inside the cell. This happens twice. Sodium ions inside fall from eight to two, and potassium ions inside rise from ten to fourteen, so both concentration gradients become steeper."
    },
    "axon-resting-potential": {
      width: 720, height: 674,
      title: "How the resting potential is established and maintained",
      caption: "First, watch the pump. Na⁺ becomes crowded outside the axon and K⁺ becomes crowded inside, but the membrane potential hardly changes. Next, watch the K⁺ channel, which is always open. K⁺ spreads out of the axon, so positive charge builds up outside and the inside is left negative. Last, watch both together. K⁺ keeps diffusing through its channel while the pump keeps the two gradients in place. The animation shows these one at a time, but in a real axon they happen together.",
      description: "An axon membrane has the outside of the axon above it and the inside below it. A green sodium–potassium pump is on the left and a pink K⁺ channel, which is open throughout, is on the right. The membrane potential is written inside the axon, under the channel. The part that is not in use is blurred. At first the K⁺ channel is blurred. Sodium ions, teal circles, and potassium ions, pink circles, are spread evenly on both sides, and the membrane potential is 0 millivolts. The pump moves three sodium ions out, using ATP, which becomes ADP and Pᵢ, and then moves two potassium ions in. It does this three times. Most sodium ions are now outside and most potassium ions are inside, and labels say high Na⁺ outside and high K⁺ inside. The membrane potential has only reached about minus 3 millivolts. Next the pump is blurred and the K⁺ channel is sharp. Potassium ions diffuse out through the channel. Plus signs build up along the outside of the membrane and minus signs along the inside, and the membrane potential falls, quickly and then more slowly, to minus 70 millivolts. Some potassium ions move back in. The label changes from membrane potential to resting potential. Finally both proteins are sharp. The pump works again while potassium ions move through the channel, and the resting potential stays at minus 70 millivolts."
    },
    "axon-voltage-gated-channels": {
      width: 720, height: 752,
      title: "Voltage-gated sodium and potassium ion channels in an axon membrane",
      caption: "Sodium ions diffusing along the inside of the axon make the membrane potential less negative. At the threshold, voltage-gated sodium ion channels open and sodium ions diffuse in. The threshold also triggers the voltage-gated potassium ion channels, but they open later (the hourglass shows the delay). Potassium ions then diffuse out and the sodium ion channels close. The animation stops when the potassium ion channels close.",
      description: "The top half shows an axon membrane with the outside of the axon above it, labelled high Na⁺ concentration, and the inside below it, labelled high K⁺ concentration. A teal voltage-gated Na⁺ channel is on the left and a pink voltage-gated K⁺ channel is on the right. Each is drawn as two blocks with a narrow pore, closed by a long yellow gate lying across the top. The bottom half is a graph of membrane potential against time, which is drawn as the animation plays. At first both channels are closed and the graph is at the resting potential, minus 70 millivolts. Sodium ions then arrive from the left along the inside of the axon and spread past both channels, and the graph rises to the threshold, minus 55 millivolts. At the threshold the gate of the Na⁺ channel lifts, a label on the graph says Na⁺ channels open, and many sodium ions diffuse in through the pore and spread out inside the axon. A small hourglass beside the K⁺ channel turns over at the same moment. The graph rises to plus 40 millivolts. When the sand in the hourglass has run out, the Na⁺ channel closes and the K⁺ channel opens; labels on the graph say K⁺ channels open and Na⁺ channels close. Many potassium ions diffuse out and the graph falls to below minus 70 millivolts. The K⁺ channel then closes and the animation ends."
    },
    "axon-action-potential-propagation": {
      width: 720, height: 752,
      title: "An action potential moving along a non-myelinated axon",
      caption: "When one voltage-gated sodium ion channel opens, sodium ions diffuse in and the inside becomes more positive, so more channels open: positive feedback. The longer view shows these sodium ions moving along the inside of the axon and depolarising the next section to the threshold. This axon has no myelin, so depolarisation happens along its whole length, and the action potential travels at about 1 metre per second. Only length is to scale: real channels are far smaller and much closer together.",
      description: "The animation has two parts. In the first part, an axon membrane has the outside of the axon above it, labelled high Na⁺ concentration, and the inside below it. Three teal voltage-gated Na⁺ channels sit in the membrane, each closed by a long yellow gate. Below is a graph of membrane potential against time. Sodium ions arrive from the left along the inside of the axon and the graph rises slowly from the resting potential, minus 70 millivolts, to the threshold, minus 55 millivolts. The left channel then opens and sodium ions diffuse in through it. The middle channel opens next, and then the right channel. The graph gets steeper each time and reaches plus 40 millivolts. In the second part, the view changes to a long piece of axon with a membrane above and below a cream-coloured cytoplasm. A box at the left marks the size of the piece seen before. Sodium ions are small teal dots, crowded outside the axon and very few inside. Small closed channels are spaced along both membranes. The channels open in one section after another from left to right, and the open section is red. Sodium ions flow in there, stay inside the axon and are pushed along it, ahead of the open section. Behind it the channels close again. A timer runs from 0 to 6.7 milliseconds as the action potential reaches the right-hand end, and a scale bar shows 1 millimetre. Sodium ions are still more crowded outside the axon than inside at the end."
    },
    "axon-conduction-side-by-side": {
      width: 720, height: 540,
      title: "Conduction along a non-myelinated and a myelinated axon",
      caption: "Red shows where the membrane is depolarised. When the action potential reaches the right-hand side, the view moves on to the next part of the axon. Watch how often each view moves on. Without myelin, every part of the membrane is depolarised in turn. With myelin, depolarisation happens only at the nodes of Ranvier, so the action potential travels further in the same time. The real difference in speed is much greater than shown. In a real myelinated axon, several nodes are depolarised at the same time.",
      description: "Two axons are shown side by side, each with a membrane above and below a cream-coloured cytoplasm. The left one is labelled non-myelinated and the right one myelinated. Sodium ions are small teal dots, crowded outside both axons and few inside. The non-myelinated axon has small voltage-gated sodium ion channels all along both membranes. The myelinated axon has blue blocks of myelin along both membranes, with channels only in the gaps, the nodes of Ranvier; three nodes are in view. In the non-myelinated axon, a red band moves slowly and steadily from left to right as the channels open one after another. Sodium ions diffuse in where the band is and spread out inside. In the myelinated axon, a red band appears at the first node, then at the second, then at the third, and never under the myelin. Sodium ions diffuse in at each node and spread along inside the axon, some further and faster than others. Each time the action potential reaches the right-hand side, that view slides on to the next part of the axon. The myelinated view moves on six times while the non-myelinated view moves on once."
    },
    "axon-myelin-insulation": {
      width: 720, height: 680,
      title: "Why myelination increases the speed of conduction",
      caption: "Red shows where the membrane is depolarised. In the non-myelinated axon, watch the wave of depolarisation pass through one section after another, along the whole length. In the myelinated axon, watch Na⁺ enter at one node and diffuse along inside the axon. Some reach the next node, which is then depolarised. Myelin is an electrical insulator, so the membrane under it is not depolarised, and conduction is faster. The real difference in speed is much greater than shown, and real channels are far smaller and closer together.",
      description: "The animation has two scenes. Both show an axon membrane with the outside of the axon above it, labelled high Na⁺, and the inside below it. Sodium ions are teal dots, crowded outside and few inside. The first scene is titled non-myelinated axon. Sixteen voltage-gated sodium ion channels are spaced evenly along the membrane, with phospholipids between them, above a scale bar of 1 millimetre. The channels open one after another from left to right, sodium ions diffuse in, and a red area with the words wave of depolarisation moves along the membrane. Text says slow: one section at a time. The second scene is titled myelinated axon. A block labelled myelin: insulator covers the membrane between two nodes, which are 1 millimetre apart, and channels are found only at the nodes. Numbered text names three steps. One: sodium ions enter at a node, which is red. Two: sodium ions diffuse along inside the axon, some faster and further than others. Three: the next node is depolarised and turns red. The view then moves on to the next part of the axon and the same thing happens at each node in turn. The membrane under the myelin is never red. Text says fast: only at the nodes. Crossing 1 millimetre takes about half as long as in the first scene."
    },
    "axon-refractory-period": {
      width: 720, height: 540,
      title: "The refractory period: one direction and a maximum frequency",
      caption: "Red shows an action potential: membrane that is depolarised.\nPale violet shows refractory membrane, just behind it. Here the sodium ion channels cannot open, so another action potential cannot be produced yet.\nCream shows resting membrane, which can be depolarised.\n\nSodium ions diffuse both ways inside the axon. Only the resting membrane ahead can be depolarised, so the impulse travels one way.\n\nIn the second part, impulses arrive at the cell body more and more often. Watch the counter. Each action potential is separate (discrete).\n\nThe refractory period here is about 3 ms, so action potentials must be at least 3 ms apart.\n1 second = 1000 ms.\n1000 ms ÷ 3 ms = 333.\nSo this axon carries at most about 333 impulses per second, however often impulses arrive.\n\nOne second of video is one millisecond.\n\nSizes are not to scale.",
      description: "The animation has two parts. The first part is headed impulses travel one way. It shows a length of non-myelinated axon, with a membrane above and below a cream-coloured cytoplasm and small voltage-gated sodium ion channels along both membranes. Sodium ions are small teal dots, crowded outside the axon and few inside. A red region with the words action potential moves from left to right. In it the channels are open and sodium ions diffuse in, then spread both ways inside the axon. Just behind the red region is a pale violet region with the word refractory, where the channels stay closed. Behind that the membrane is cream again, with the word resting. The view then zooms out and moves left along the axon to the cell body of the neurone, which has a nucleus and five branching dendrites. The second part is headed the frequency of impulses is limited. Six axons of other neurones end in cup-shaped terminals beside the dendrites and the cell body, each with a small gap. Labels name the axon, a synapse and the axon of another neurone. A red pulse travels along one of the other axons to its terminal, the dendrite and the cell body turn red for a moment, and a red action potential followed by a pale violet refractory region leaves along the axon. A counter in the top corner reads 67 impulses per second. Impulses arrive more and more often and the counter rises to 125, 200, 278 and then 333, where the word maximum appears. From then on an impulse arrives about every millisecond and the cell body turns red each time, but the start of the axon is still pale violet for two of every three, so only every third impulse starts an action potential. At the end the pale violet fades and the evenly spaced red regions in the axon are labelled action potentials."
    },
    "axon-refractory-mechanism": {
      width: 720, height: 506,
      title: "The refractory period: sodium ion channels cannot open",
      caption: "The same wave of depolarisation reaches this part of the axon membrane three times.\n\n1. The membrane is resting. The voltage-gated sodium ion channel opens. Sodium ions diffuse in and there is an action potential.\n2. The membrane is in its refractory period. The sodium ion channel cannot open (padlock), so no action potential is possible. Potassium ions are still diffusing out.\n3. The membrane is resting again. The sodium ion channel opens and there is another action potential.\n\nRed shows depolarised membrane. Pale violet shows refractory membrane.\n\nYou need to know that the sodium ion channels cannot open for a short time. The specification does not ask you to explain why. The Beyond Spec button below does.\n\nThe sodium-potassium pump is not shown. It maintains the concentration gradients over a longer time. It does not end the refractory period.\n\nSizes and numbers of ions are not to scale.",
      description: "The animation shows one part of an axon membrane, with the outside of the axon above it and the inside below. Sodium ions are teal circles, crowded outside. Potassium ions are dark pink circles, crowded inside. Two channel proteins cross the membrane, each with a gate: a voltage-gated sodium ion channel on the left and a voltage-gated potassium ion channel on the right. A heading at the top names each stage. Stage one, resting: both channels are closed. A red wave labelled depolarisation moves in from the left along the membrane and the inside of the axon. When it reaches the sodium ion channel, the gate lifts, sodium ions diffuse in, and the heading changes to action potential. Stage two, refractory period: the sodium ion channel gate closes, turns violet and a small padlock holds its tip shut; its label reads cannot open. The membrane and the inside turn pale violet. The potassium ion channel opens and potassium ions diffuse out. A second red wave of depolarisation arrives and passes the sodium ion channel, but the gate stays shut. A label reads no action potential possible, and the wave fades. Stage three, resting again: the potassium ion channel closes, the padlock disappears and the gate returns to its usual colour. A third red wave arrives, the sodium ion channel opens, sodium ions diffuse in and the heading reads action potential."
    },
    "lipid-structures-in-water": {
      width: 720, height: 820,
      title: "Phospholipids, triglycerides and micelles in water",
      caption: "Gold parts are hydrophilic and olive parts are hydrophobic. In water, molecules arrange themselves so that hydrophobic parts are kept away from the water. A phospholipid has a hydrophilic phosphate group and two hydrophobic fatty acid tails, so phospholipids form a bilayer. A triglyceride is only hydrophobic (non-polar), so triglycerides form droplets. Fatty acids and monoglycerides have one hydrophobic tail and form micelles with bile salts. Shapes are simplified and not to scale.",
      description: "Three panels, one above another, each with a heading, a labelled molecule on the left and a box of water on the right. In the first panel, headed phospholipids, the molecule has a round gold head labelled phosphate group, hydrophilic, and two olive tails labelled fatty acid tails, hydrophobic. Scattered phospholipids in the water come together into a bilayer: two rows with the heads facing the water and the tails facing each other. In the second panel, headed triglycerides, the molecule is all olive: a bar labelled glycerol with three tails labelled 3 fatty acids, and the words only hydrophobic. Scattered triglycerides gather into a round droplet. In the third panel, headed fatty acids and monoglycerides, a fatty acid has a small round gold head and one olive tail, a monoglyceride has a small gold rectangle as its head and one olive tail, and a bile salt is a green bar. These join one at a time into a micelle: a ring with the gold heads and green bile salts on the outside, touching, and the olive tails pointing to the centre."
    },
    "lipid-digestion-micelle-formation": {
      width: 720, height: 820,
      title: "Digestion of lipids and the formation of a micelle",
      caption: "Bile salts emulsify lipids: a large droplet becomes many small droplets. This gives a larger surface area for lipase. Lipase hydrolyses ester bonds in triglycerides, which uses water, to form monoglycerides and fatty acids. These stay associated with bile salts and form micelles. Shapes are simplified and not to scale.",
      description: "Three panels, one above another. In the first, headed bile salts emulsify lipids, a large droplet of olive triglycerides sits in water among scattered green bile salts. The bile salts gather on the droplet and it breaks into five small droplets, each coated in bile salts. The words larger surface area appear. In the second, headed lipase hydrolyses triglycerides, a triglyceride labelled with its ester bonds moves into the active site of a grey-blue enzyme labelled lipase. The two outer fatty acids leave one after the other, then the remaining monoglyceride. Their heads turn gold, showing that each now has a hydrophilic part. They are labelled fatty acid, monoglyceride and fatty acid. In the third, headed a micelle forms, scattered fatty acids, monoglycerides and bile salts join one at a time into a ring: heads and bile salts on the outside, touching, and tails pointing to the centre."
    },
    "micelle-lipid-absorption": {
      width: 720, height: 640,
      title: "The role of micelles in the absorption of lipids",
      caption: "Micelles make fatty acids and monoglycerides more soluble in water and carry them to the cells lining the ileum. The micelle breaks down close to the cell-surface membrane. This keeps the concentration of fatty acids and monoglycerides high there, so they diffuse through the phospholipid bilayer into the cell. The micelle itself is not absorbed. Shapes are simplified and not to scale.",
      description: "The lumen of the ileum is on the left and an epithelial cell on the right, separated by a phospholipid bilayer drawn as two columns of phospholipids. Two micelles are in the lumen. Each is a ring of fatty acids, with round gold heads, and monoglycerides, with rectangular gold heads, with their olive tails pointing inwards and green bile salts between the heads. The heading reads micelle moves to the cell as the first micelle moves to the bilayer. The heading changes to micelle breaks down, and then to simple diffusion into the cell. The fatty acids and monoglycerides leave the micelle one at a time, pass between the phospholipids and move away into the cell. The bile salts drift back into the lumen, and the words bile salts stay in the lumen appear. The second micelle then does the same."
    },
    "lipid-absorption-lacteal": {
      width: 720, height: 640,
      title: "From the epithelial cell to the lacteal",
      caption: "Inside the epithelial cell, fatty acids and monoglycerides are joined by ester bonds to re-form triglycerides in the smooth endoplasmic reticulum. This keeps their concentration in the cell low, so more diffuse in. Vesicles carry the triglycerides to the Golgi apparatus, which combines them with proteins to form chylomicrons and packages them into vesicles. These vesicles move to the cell-surface membrane and the chylomicrons leave by exocytosis. Chylomicrons are too large to enter a blood capillary. They enter a lacteal, a lymph vessel, through gaps between the cells of its wall. Glucose and amino acids enter the capillary. Not to scale: in a real villus, all of these are absorbed on both sides.",
      description: "An epithelial cell of the ileum, with microvilli facing the lumen on the left. Inside are a purple nucleus, curved sacs round it labelled smooth endoplasmic reticulum, and a stack of curved sacs with small vesicles labelled Golgi apparatus. To the right of the cell are a pink capillary, drawn as a tube, and a pale yellow lacteal with a rounded end and small gaps in its wall. Under the heading triglycerides re-form in the smooth ER, fatty acids and monoglycerides enter from the lumen and join on the smooth endoplasmic reticulum to make four triglycerides, beside the words ester bonds form. A vesicle carries them to the Golgi apparatus. Under the heading Golgi adds proteins: chylomicron, grey-blue proteins join the triglycerides to make a round chylomicron. Under the heading exocytosis, then into the lacteal, a vesicle carries the chylomicron to the cell-surface membrane and joins it, and the chylomicron leaves the cell, passes behind the capillary and enters the lacteal through a gap. Under the last heading, into the blood or the lymph, the view pulls out to a whole villus with labels for the lumen of the ileum, microvilli, villus, capillary and lacteal. Glucose, shown as purple hexagons, and amino acids, shown as blue diamonds, cross the epithelium into the capillary. Fatty acids and monoglycerides cross the epithelium on the other side and appear as chylomicrons in the lacteal."
    },
    "synapse-calcium-channels": {
      width: 720, height: 684,
      title: "Voltage-gated calcium ion channels at a cholinergic synapse",
      caption: "An action potential arrives and depolarises the presynaptic membrane. Voltage-gated calcium ion channels open and calcium ions diffuse into the synaptic knob. The calcium ions cause vesicles to fuse with the presynaptic membrane and release acetylcholine. Acetylcholine diffuses across the synaptic cleft and binds to receptors on the postsynaptic membrane.",
      description: "A synaptic knob at the end of an axon sits above a synaptic cleft and a postsynaptic neurone with four green receptors. Inside the knob are four vesicles of acetylcholine, each holding blue molecules that move about at random; two of the vesicles are docked at the presynaptic membrane. Two teal voltage-gated Ca²⁺ channels sit in the presynaptic membrane, each closed by a long yellow gate on the cleft side. Calcium ions are small green diamonds: there are many in the cleft, labelled high Ca²⁺, and almost none in the knob, labelled low Ca²⁺ inside. A red band moves down the membrane of the axon and knob to show the action potential arriving. The gates swing open, the label says open, and many calcium ions flood into the knob through the two channels. Some reach the two docked vesicles. These vesicles then fuse with the presynaptic membrane and release their acetylcholine into the cleft, while the channels close. The acetylcholine molecules diffuse across the cleft and four of them bind to the receptors."
    },
    "membrane-cotransport-ileum": {
      width: 800, height: 420,
      title: "Co-transport of sodium ions and glucose in the ileum",
      caption: "1. The Na\u207a/K\u207a ATPase uses ATP to actively transport sodium ions (Na\u207a) out of the cell into the blood, so the Na\u207a concentration inside the cell stays low. 2. Na\u207a moves from the lumen into the cell through the Na\u207a/glucose co-transporter, down its concentration gradient, and glucose (g) enters with it against its concentration gradient. 3. Glucose moves into the blood through the glucose carrier by facilitated diffusion. The blood is flowing, so it carries glucose away and the glucose concentration in the blood stays low. Potassium ions are not shown.",
      description: "Three compartments are shown from left to right, each labelled inside the picture: the lumen of the ileum, the intracellular space of an epithelial cell and the blood, separated by two cell-surface membranes. Sodium ions are teal circles marked Na+ and glucose molecules are purple hexagons marked g. The lumen has many sodium ions and a few glucose molecules. Three green carrier proteins carry their number and name: 1 the sodium–potassium ATPase and 3 the glucose carrier in the membrane next to the blood, and 2 the sodium–glucose co-transporter in the membrane next to the lumen. The ATPase has a separate ATP binding site on its side facing the cell. Orange ATP rises from the bottom edge of the cell; pale ADP and Pᵢ, and any ATP not used, drift up and leave at the top edge. The blood flows upwards: sodium ions arrive from below, and sodium ions and glucose are carried away at the top, so there is always little glucose in the blood. Each step is first shown on its own, with the rest of the picture blurred, and then all three run together; the three compartment labels stay sharp throughout. Step 1, labelled active transport: a sodium ion from the cell binds to the ATPase, ATP binds at its binding site and is hydrolysed, and Pᵢ is seen splitting off to leave ADP, the protein changes shape and the sodium ion is released into the blood. A label says low sodium ion concentration in the cell. Step 2, labelled co-transport: a sodium ion and a glucose molecule bind to the co-transporter, one after the other and in either order; only when both are bound does the protein change shape, and both are released into the cell together. Step 3, labelled facilitated diffusion: a glucose molecule from the cell binds to the glucose carrier, which changes shape and releases it into the blood. No ATP is used in steps 2 and 3. By the end most of the glucose has left the lumen."
    },
    "osmosis-utube-ks5": {
      width: 800, height: 450,
      title: "Osmosis across a partially permeable membrane",
      caption: "Water molecules move both ways through the partially permeable membrane, but more move from the higher water potential to the lower water potential. Solute particles are too big to pass through.",
      description: "A U-tube with a partially permeable membrane across the bottom. A dilute solution with a higher water potential is on the left and a more concentrated solution with a lower water potential is on the right. Water molecules cross the membrane in both directions, with more moving from left to right. The liquid level falls on the left and rises on the right until equilibrium is reached."
    },
    "osmosis-red-blood-cells-ks5": {
      width: 800, height: 450,
      title: "Red blood cells in three solutions",
      caption: "Water moves across the cell membrane by osmosis. With a lower water potential outside, a red blood cell shrinks and becomes crenated. With a higher water potential outside, it lyses, because animal cells have no cell wall.",
      description: "Three beakers each contain a red blood cell. In the left beaker the water potential outside is lower, so water leaves by osmosis and the cell shrinks and becomes crenated. In the middle beaker the water potentials are equal and nothing changes. In the right beaker the water potential outside is higher, so water enters, the cell swells and it lyses."
    },
    "osmosis-plant-cells-ks5": {
      width: 800, height: 450,
      title: "Plant cells in three solutions",
      caption: "With a lower water potential outside, a plant cell loses water, becomes flaccid and then plasmolysed as the membrane pulls away from the cell wall. With a higher water potential outside it gains water and becomes turgid. The cell wall stops it bursting.",
      description: "Three beakers each contain a plant cell with a cell wall. In the left beaker the water potential outside is lower, so water leaves, the cell becomes flaccid and then plasmolysed as the membrane pulls away from the wall. In the middle beaker the water potentials are equal and nothing changes. In the right beaker the water potential outside is higher, so water enters and the cell becomes turgid. The cell wall stops it bursting."
    }
  };

  let counter = 0;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  customElements.define("lesson-animation", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      const name = this.getAttribute("resource");
      const info = animations[name];
      if (info && info.own && info.height > info.width) this.setAttribute("data-portrait", "");
      if (!info) return;
      const id = "lesson-animation-" + (++counter);
      const file = info.file || base + name + ".mp4";

      const figure = make("figure", "lesson-animation");

      // The whole picture is one button: tap or click to play, again to pause.
      // Nothing else is needed, and pinch zoom on a phone is not intercepted.
      const picture = make("button", "lesson-animation-picture");
      picture.type = "button";
      picture.setAttribute("aria-describedby", id + "-description");
      picture.style.aspectRatio = info.width + " / " + info.height;

      // The video is decoration. The button's name and description carry the text.
      const video = make("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.width = info.width;
      video.height = info.height;
      video.poster = info.poster || base + name + "-poster.png";
      video.setAttribute("aria-hidden", "true");
      video.disablePictureInPicture = true;
      video.disableRemotePlayback = true;

      // A play mark on the still image, so it is clear that it can be started.
      const badge = make("span", "lesson-animation-badge");
      badge.setAttribute("aria-hidden", "true");
      picture.append(video, badge);

      const description = make("span", "", info.description);
      description.id = id + "-description";
      description.hidden = true;
      const caption = make("figcaption", "", info.caption);
      if (info.own) {
        const credit = make("small", "own-work-credit-line");
        const link = make("a", "own-work-credit", "Author\u2019s own video");
        link.href = "/terms/";
        credit.append(" ", link);
        caption.append(credit);
      }
      // A clip with info.sound has an audio track. It starts muted. A speaker button sits on the
      // corner of the picture, as on an ordinary video player, and switches the sound on or off.
      if (info.sound) {
        const stage = make("div", "lesson-animation-stage");
        const sound = make("button", "lesson-animation-sound");
        sound.type = "button";
        const speaker = (on) => '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/>' +
          (on ? '<path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
              : '<path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>') + '</svg>';
        const showSound = () => {
          sound.innerHTML = speaker(!video.muted);
          sound.setAttribute("aria-label", video.muted ? "Sound on" : "Sound off");
          sound.setAttribute("aria-pressed", String(!video.muted));
        };
        sound.addEventListener("click", () => {
          video.muted = !video.muted;
          showSound();
        });
        showSound();
        stage.append(picture, sound);
        figure.append(stage, description, caption);
      } else {
        figure.append(picture, description, caption);
      }
      this.append(figure);

      let failed = false;

      const show = () => {
        const playing = !video.paused;
        picture.setAttribute("aria-label", (playing ? "Pause animation: " : "Play animation: ") + info.title);
        figure.classList.toggle("is-playing", playing);
      };
      // The file is fetched only when the learner first asks to see it move.
      const start = () => {
        if (failed) return;
        if (!video.getAttribute("src")) {
          video.preload = "metadata";
          video.src = file;
        }
        const promise = video.play();
        if (promise) promise.catch(show);
      };

      picture.addEventListener("click", () => {
        if (video.paused) start();
        else video.pause();
        show();
      });
      video.addEventListener("play", show);
      video.addEventListener("pause", show);
      video.addEventListener("error", () => {
        failed = true;
        figure.classList.add("is-still");
        picture.disabled = true;
        picture.setAttribute("aria-label", info.title + " (animation unavailable)");
      });
      show();
    }

    disconnectedCallback() {
      this.querySelector("video")?.pause();
    }
  });
})();
