// Photographs of the real thing for KS3 lessons. Each sits after the numbered explanation (counted from 0) and after its diagram.
// The paragraph must refer to the photo. The note must claim only what the photo shows, and must not answer a question in the lesson.
import { photo } from "./catchup-photos.js";

const ks3Photos = {
  "states-of-matter": {1: ["melting-ice-at-zero", "Ice melting at 0 °C",
    "Solid ice and liquid water are in the glass together. The thermometer reads 0 °C."]},
  "the-body": {
    0: ["air-sacs-in-a-lung-sem", "Air sacs in a lung",
      "Lung tissue seen with a powerful microscope. Each hollow is an air sac. The colour is added by computer."],
    1: ["red-blood-cells-sem-close-up", "Red blood cells",
      "These cells carry oxygen in the blood. The picture was made with a powerful microscope, and the colour is added by computer."]},
  "health-and-lifestyle": {0: ["protein-lipid-carbohydrate-foods", "Three foods, three main nutrients",
    "A: chicken supplies a lot of protein. B: butter is mostly lipid. C: mango supplies carbohydrate, which is mainly sugars."]},
  reproduction: {0: ["insect-on-orange-flower", "An insect on a flower",
    "The insect is feeding at the centre of the flower. Pollen can stick to its body, and it may carry the pollen to another flower."],
    1: ["newly-fertilised-human-egg", "A human egg cell soon after a sperm cell entered it",
    "The two small round shapes in the middle are nuclei. One came from the egg cell and one came from the sperm cell. They have not joined yet."]},
  "light-and-sound": {2: ["straw-empty-and-with-water", "A straw before and after adding water",
    "Left: a metal straw in an empty beaker. Right: the beaker now has water in it. The straw is still in one piece, but it looks broken at the water."]},
  space: {0: ["earth-half-in-daylight", "Day and night on Earth",
    "A spacecraft called Galileo took this photo of Earth in 1992. The Sun is shining from the right. It is daytime on the bright half and night on the dark half."]},
  "periodic-table": {
    2: ["chlorine-bromine-iodine-bulbs", "Three elements from Group 7",
      "From left to right: chlorine, bromine and iodine. The glass bulbs are sealed because these elements are toxic."],
    3: ["noble-gases-glowing", "Five elements from Group 0",
      "Top row: helium, neon and argon. Bottom row: krypton and xenon. They glow here because a high voltage is applied to them. Normally they have no colour."]},
  "separating-techniques": {1: ["filtering-a-blue-liquid", "Filtering in the laboratory",
    "The filter paper is folded into a cone and sits in a funnel. The liquid that passes through the paper drips into the flask."]},
  "atoms-and-compounds": {0: ["sulfur-crystals", "Sulfur is an element",
    "Yellow crystals of sulfur from a mine in Bolivia. Sulfur is an element, so it has only one type of atom."],
    1: ["oil-and-vinegar-layers", "A mixture of two liquids",
    "Oil and vinegar are in the same bottle, but they are not chemically bonded to each other. The oil floats on top of the vinegar."]},
  forces: {0: ["outrigger-boats-floating", "Boats floating on the sea",
    "The weight of each boat acts downwards. The water pushes upwards on the boat with a force of the same size, so the boat floats."],
    1: ["space-shuttle-lift-off", "A resultant force at lift-off",
    "The Space Shuttle is leaving the ground. The upward force from its rockets is bigger than its weight, so the resultant force is upwards and it speeds up."]},
  "energy-transfers": {0: ["toaster-elements-glowing", "Energy transfers in a toaster",
    "The heating elements in this toaster glow red. They transfer energy by heating and by light. In a toaster, the useful transfer is heating, because the job is to toast bread."]},
  "chemical-reactions": {
    0: ["magnesium-in-hydrochloric-acid", "Bubbles of a new gas",
    "Magnesium metal is reacting with an acid. The bubbles are hydrogen, a gas that was not there before the reaction."],
    1: ["rusty-chain-on-grass", "Rust on an old chain",
      "This chain has been left outside. Its iron has reacted with oxygen from the air and with water. Rust is the new substance that formed."]},
  respiration: {1: ["germinating-conker", "A conker starting to grow",
    "A conker is the seed of a horse chestnut tree. This one has split open and grown a root. It has no leaves yet."]},
  photosynthesis: {0: ["seedlings-under-purple-lamp", "Seedlings growing under a lamp",
    "These seedlings are growing indoors under a purple lamp. The lamp transfers energy to them by light."],
    1: ["leaf-starch-iodine", "A leaf tested for starch",
    "The green colour was removed and iodine was added. The blue-black parts contain starch, a substance that the plant built from glucose."]},
  "acids-and-alkalis": {0: ["universal-indicator-colour-chart", "A colour chart for universal indicator",
    "Match the colour of the solution to the chart to read its pH. Each make of indicator has its own chart, so the colours can be slightly different."]},
  "work-done": {0: ["man-pushing-loaded-wheelbarrow", "Work done on a heavy load",
    "This man is pushing a loaded wheelbarrow along a road. His push moves the load forwards."]},
  electricity: {1: ["lifting-magnet-railway-rails", "A magnet at work",
    "A round magnet on the arm of this machine is lifting old steel railway rails. Electromagnets are used for this job."]},
  metals: {1: ["copper-on-iron-wire", "Copper on an iron wire",
    "An iron wire was put into a solution of a copper compound. Copper has formed all over the wire."]},
  "journey-speed": {0: ["average-speed-cameras-a9", "Average speed cameras",
    "These cameras record the time when each car passes. More cameras do the same further along the road. The distance between the cameras is known, so the average speed can be calculated."]},
  "balanced-moments": {1: ["tower-crane-counterweight", "Balancing a crane",
    "The heavy block hangs under the short arm of the crane. It helps to balance the long arm and the load that the crane lifts."]},
  "earth-structure": {0: [["shells-in-rock", "Shells in a sedimentary rock",
    "Shells were buried in sediment. The sediment later became rock, with the shells still inside it."],
    ["basalt-columns-causeway", "Columns of igneous rock",
    "These columns at the Giant's Causeway are basalt, an igneous rock. Lava cooled and shrank, and it cracked into columns."]],
    1: ["granite-and-gneiss", "Two rocks",
    "A: granite is an igneous rock. B: gneiss is a metamorphic rock. It has stripes that look like layers, but it is not a sedimentary rock."]}
};

export function ks3Photo(lessonId, index) {
  const entry = ks3Photos[lessonId]?.[index];
  if (!entry) return null;
  // A paragraph can have one photo or a list of photos.
  const figures = (Array.isArray(entry[0]) ? entry : [entry]).map(item => {
    const figure = photo(...item);
    figure.classList.add("ks3-real-photo");
    return figure;
  });
  if (figures.length === 1) return figures[0];
  const group = document.createDocumentFragment();
  group.append(...figures);
  return group;
}
