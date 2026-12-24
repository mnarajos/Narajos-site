import { applyNotices } from "./school-catchup-notices.js";
import { applyYear9Scaffolds, dissolvedIons, efficiencyExample, groupOneExamples, readings } from "./school-catchup-year9-scaffolds.js";
import { question } from "./school-catchup-journey.js";
import { photo } from "./catchup-photos.js";
import { enzymeHeated, enzymeMechanism, enzymeRateGraph, enzymeSpecific, alveoliSurface, maintainedGradient, osmosisQuestionDiagram, year9Visual } from "./school-catchup-visuals.js";

// A lesson animation placed after the written explanation of its section.
const animationFigure = name => () => {
  const animation = document.createElement("lesson-animation");
  animation.setAttribute("resource", name);
  return animation;
};
// The shell models come first. The full table stays available as optional reference.
function periodicTableFigure() {
  const visual = year9Visual("periodic-table");
  const table = visual.querySelector(".catchup-periodic-scroll")?.parentElement;
  if (table) {
    const reference = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Explore the full periodic table (optional)";
    table.replaceWith(reference);
    reference.append(summary, table);
  }
  return visual;
}

const lockAndKeyAnimation = animationFigure("enzyme-lock-and-key");
const figures = (...makers) => () => {
  const group = document.createElement("div");
  group.append(...makers.map(make => make()));
  return group;
};

const q = question;
const guided = (hint, task) => ({...task, hint});
const teach = (title, explanation, task) => ({...task, teach: [title, explanation]});
const lesson = (code, title, hook, notice, idea, visual, steps, retry) =>
  ({year: 9, code, title, hook, notice, idea, visual, steps, retry});

export const year9 = {
  "cell-structures": lesson("B1", "Cell structures",
    "Why do working muscle cells need lots of mitochondria?",
    "Find a mitochondrion in each cell, then find a chloroplast.",
    "A specialised cell has structures that help it do its job.",
    ["Structures in typical cells", ["Structure", "Job"], [
      ["Nucleus", "Contains genetic information"], ["Mitochondria", "Site of aerobic respiration"],
      ["Ribosomes", "Make proteins"], ["Chloroplasts in green plant cells", "Absorb light for photosynthesis"]]],
    [
      teach("Inside a cell", "The nucleus holds DNA. Ribosomes are tiny structures that build proteins. A diagram may show them as dots.", q("Which structure makes proteins?", "Ribosomes", "Ribosomes assemble proteins.", ["Chloroplasts", "Chloroplasts absorb light for photosynthesis. Ribosomes make proteins."], ["The cell wall", "The cell wall supports the cell. Ribosomes make proteins."])),
      teach("A working muscle", "Muscle cells need a steady supply of energy when they contract. Aerobic respiration **takes place in mitochondria**. Both plant and animal cells have them. The photo below shows real mitochondria.",
        guided("Think about how a muscle gets energy for contraction.", q("Which structure would a working muscle cell often need in large numbers?", "Mitochondria", "Aerobic respiration in mitochondria transfers energy for muscle contraction.", ["Chloroplasts", "Chloroplasts absorb light for photosynthesis. Muscle cells get energy for contraction through respiration."], ["Cell walls", "Cell walls support plant cells. Muscle cells are animal cells and need mitochondria for aerobic respiration."]))),
      teach("Jobs in a plant", "A leaf cell absorbs light. A root hair cell takes up water and mineral ions. The structures in each cell suit its job.", q("A root hair cell lacks chloroplasts. Which explanation is most useful?", "Its job is absorption, and it usually grows out of the light.", "Plant cells can be specialised for different jobs.", ["It is an animal cell, not a plant cell.", "Some plant cells, including root hair cells, do not have chloroplasts. Look for other features, such as a cell wall."], ["Every plant cell must contain chloroplasts.", "Chloroplasts help with photosynthesis. Many plant cells with other jobs, such as root hair cells, do not contain them."])),
      teach("Put it together", "To decide what kind of cell you are looking at, use the structures you can see. A cell wall suggests a plant cell. Chloroplasts are not the only sign, because many plant cells have none.",
  {...q("Which label gives the best evidence that this could be a plant cell?", "A", "A points to the cell wall. Plant cells can lack chloroplasts. The mitochondrion and nucleus are found in both plant and animal cells.", ["B", "B points to a mitochondrion. Both plant and animal cells contain mitochondria."], ["C", "C points to the nucleus. This is found in both plant and animal cells."]),
        image: ["/assets/ks3-diagrams/root-cell-check.svg", "Three labels on an unfamiliar cell. A points to its thick outer boundary. B points to a small oval with a folded line. C points to the large dark oval."]})
    ]),

  osmosis: lesson("B1", "Osmosis",
    "Why might a piece of potato gain mass in water?",
    "Trace the arrows through the membrane. Which way do more water molecules cross?",
    "Osmosis is the movement of water molecules through a partially permeable membrane from a higher water concentration (a more dilute solution) to a lower water concentration (a more concentrated solution). In pure water, net water movement into potato cells can increase the potato’s mass.",
    ["A simple membrane model", ["Side A", "Partially permeable membrane", "Side B"], [
      ["More dilute solution", "Water can cross in both directions", "More concentrated solution"],
      ["Net movement starts here", "Net water movement →", "Net movement is towards this side"]]],
    [
      teach("Check what you know first",
        "Osmosis is the movement of water, so first check what dilute and concentrated mean for the water in a solution. Answer this first, so that you can build on it.",
        q("A dilute sugar solution and a concentrated sugar solution have the same volume. Which has the higher water concentration?", "The dilute solution", "A dilute solution has less dissolved sugar, so more water molecules in the same volume.", ["The concentrated solution", "A concentrated solution has more dissolved sugar, so fewer water molecules in the same volume."], ["They have the same water concentration", "The amount of dissolved sugar is different, so the water concentration is different."])),
      teach("What osmosis is",
        "Osmosis is the movement of water through a partially permeable membrane **from a higher water concentration to a lower water concentration**. A dilute solution has a higher water concentration than a concentrated solution. The membrane lets small water molecules through, but not the larger dissolved particles.",
        q("What moves through the membrane by osmosis?", "Water molecules", "Osmosis is the movement of water through a partially permeable membrane.", ["Dissolved sugar", "Osmosis describes the movement of water, not of the dissolved substance."], "All particles in the solution")),
      {...teach("Which way water moves",
        "A dilute solution has more water molecules and fewer dissolved particles in the same volume. Water molecules cross the membrane in both directions, but more cross from the dilute side to the concentrated side. The overall difference is the net movement of water.",
        q("Which way is the net movement of water across the membrane in the diagram?", "From A to B", "Side A is more dilute, so more water molecules cross from A to B than from B to A.", ["From B to A", "B is the more concentrated side. The net movement of water is towards B."], ["There is no movement in either direction", "Water crosses both ways. The net direction shows which way more molecules cross."])),
        after: figures(osmosisQuestionDiagram, animationFigure("osmosis-utube"))},
      {...teach("Osmosis in a plant cell",
        "A plant cell has a partially permeable membrane. In concentrated salt solution, the solution is more concentrated than the cell contents, so water moves out of the cell by osmosis. In pure water, water moves into the cell.",
        q("A potato piece loses mass in a concentrated salt solution. What most directly explains the loss?", "Water moves out by osmosis.", "The solution outside is more concentrated than the cell contents, so there is net movement out.", ["Salt leaves the potato by osmosis.", "Osmosis describes the movement of water, not salt."], ["The potato cells burst.", "A potato cell losing water shrinks. It does not burst."])),
        after: animationFigure("osmosis-plant-cells")},
      teach("When there is no change in mass",
        "If the solution outside a potato cell has the same concentration as the cell contents, there is no net movement of water. Water still crosses the membrane in both directions, but the amounts are equal, so the mass stays the same. The photo below shows a potato piece on a balance.",
        q("A potato piece has the same mass before and after time in a sugar solution. What does this suggest?", "The solution had the same concentration as the potato cell contents.", "There was no net movement of water, so the mass did not change.", ["The membrane stopped water moving.", "Water still crosses in both directions. The amounts are equal."], ["The solution was pure water.", "In pure water the potato would gain mass."])),
      {...teach("Put it together",
        "To decide the direction, compare the solution outside the cells with the contents inside. Water moves net **from a higher to a lower water concentration**, which is from the more dilute side to the more concentrated side. Then say what this does to the mass or the shape of the cell.",
        q("A wilted leaf is put into pure water. Its cells gain water. Which way is the net movement?", "From the water into the leaf cells", "The water outside is more dilute than the cell contents, so water moves into the cells by osmosis.", "From the cells into the water", "There is no net movement")),
        worked: {title: "Decide the direction from the concentrations", lines: [
          "A potato piece is put into pure water. Pure water is more dilute than the cell contents.",
          "More water molecules move into the cells than move out.",
          "The net movement is into the potato, so its mass increases."], visual: () => year9Visual("osmosis")}}
    ]),

  "active-transport": lesson("B1", "Active transport",
    "How can a root cell take in mineral ions when their concentration is already higher inside?",
    "Find the lower ion concentration in the zoomed view, then trace an ion.",
    "Active transport can move substances against their concentration gradient. It requires energy from respiration.",
    ["Two ways of moving substances", ["Process", "Direction", "Energy from respiration needed?"], [
      ["Diffusion", "Higher to lower concentration overall", "No"],
      ["Active transport in this example", "Lower to higher concentration", "Yes"]]],
    [
      teach("Two possible directions", "In diffusion, particles spread from higher to lower concentration. A membrane can also move some substances from lower to higher concentration. This is active transport.", q("A root cell takes up ions from lower concentration outside to higher concentration inside. What process is this?", "Active transport", "The movement goes against the concentration gradient.", "Osmosis", "Diffusion")),
      teach("Where the energy comes from", "Moving ions against their concentration gradient takes energy. Respiration supplies this energy. The photo below shows root hairs, which take up mineral ions from the soil.",
        guided("Compare the direction of the ions with the concentration gradient.", q("Which change could reduce this uptake?", "A reduced energy supply from respiration", "Active transport requires energy.", "Keeping the membrane intact", "Keeping the soil wetter in every situation"))),
      teach("The same idea in the gut", "Gut cells absorb dissolved nutrients. Compare their concentration on each side of the cell membrane.", {
        ...q("Cells in the gut take up a dissolved nutrient when its concentration is lower in the gut than inside the cells. What is needed?", "Active transport using energy", "There is net movement against a concentration gradient.", "Diffusion down the gradient", "Water moving by osmosis"),
        image: ["/assets/ks3-diagrams/gut-transport-check.svg", "A dissolved nutrient moves from the gut, where its concentration is lower, into a gut cell, where its concentration is higher."]
      }),
      teach("Put it together", "To decide whether a substance is moving by active transport, compare the direction of movement with the concentration gradient. Movement from lower to higher concentration **needs energy from respiration**.",
        q("An aquatic plant takes up ions when their concentration is lower outside its cells. Which process allows this?", "Active transport", "The ions move against their concentration gradient. This requires energy.", "Diffusion", "Osmosis"))
    ]),

  mitosis: lesson("B1", "Mitosis",
    "How does each new cell get a full copy of the original cell’s DNA?",
    "Step through the pictures. Look for two nuclei inside one cell.",
    "The cell copies its DNA before mitosis. In mitosis, the copies separate into two nuclei. The cell then divides into two genetically identical cells.",
    ["From one cell to two", ["Stage", "What happens"], [
      ["Before mitosis", "The cell grows and copies its DNA"],
      ["Mitosis", "The chromosome copies separate into two nuclei"],
      ["Cell division", "The cell divides to form two cells"]]],
    [
      teach("A full set of instructions", "To make two new cells with the same genetic information, each cell needs its own full set of DNA.", q("What must happen to DNA before its copies separate?", "It must be copied.", "Both new nuclei need a complete set of genetic information.", "It must be halved without copying.", "It must leave both nuclei.")),
      teach("Copy, separate, divide", "The cell copies its DNA first. During mitosis the chromosome copies separate into two nuclei. The cell then divides.",
        guided("Find the step where the chromosome copies separate.", q("Which step is mitosis itself?", "Division of the nucleus", "During mitosis the chromosome copies are separated to form two nuclei.", "Absorption of water", "The cell growing larger"))),
      teach("Mitosis in living things", "Skin makes new cells to replace damaged ones. Plants make new cells as they grow. Each new cell needs the same genetic information as the original.", q("A plant makes new cells at a root tip. How do those cells normally receive the same genetic information as the original cell?", "DNA is copied, then copies separate before the cell divides.", "The copied DNA supplies a complete set of information to each nucleus.", "Each new cell receives half the genes.", "The new cells make different genes during growth.")),
      teach("Put it together", "Each new cell **needs a full set of DNA**. So the DNA is copied first, then the copies separate into two nuclei, and then the cell divides.",
  q("A skin cell copies its DNA before dividing as a cut heals. Why must the chromosome copies separate into two nuclei?", "So each new cell gets a full set of genetic information.", "Copying makes two sets. Separating puts one set in each nucleus.", "So each new nucleus gets only half of the genes.", "So the new cells no longer contain any DNA."))
    ]),

  "atomic-number": lesson("C1", "Atomic number and isotopes",
    "If a sodium atom loses an electron, is it still sodium?",
    "Find the 11 protons in each nucleus. Then see what changes when an electron is removed.",
    "The proton number identifies the element. Changing electrons makes an ion. Changing neutrons gives a different isotope of the same element.",
    ["Compare the particles in the examples", ["Example", "Protons", "Neutrons", "Electrons"], [
      ["Sodium atom", "11", "12", "11"], ["Sodium ion", "11", "12", "10"], ["Different sodium isotope", "11", "13", "11"]]],
    [
      {...teach("Protons identify the element",
        "An atom has a nucleus made of protons and neutrons, with electrons around it. The **number of protons is the atomic number**. It identifies the element: every sodium atom has 11 protons. The photo shows two pieces of sodium.",
        q("Which number tells you all three examples are sodium?", "11 protons", "Every sodium nucleus contains 11 protons.", "12 neutrons", "11 electrons")),
        after: () => year9Visual("atomic-number")},
      teach("Ions and charge",
        "A neutral atom has equal numbers of protons and electrons. Protons are positive and electrons are negative. If an atom gains or loses electrons it becomes an ion with an overall charge.",
        q("What is the charge if there are 11 protons and 10 electrons?", "+1", "There is one more positive charge than negative charge.", "−1", "0")),
      teach("Isotopes",
        "Isotopes are atoms of the same element with different numbers of neutrons. They have the same number of protons, so they are the same element.",
        q("Two neutral atoms have six protons. One has six neutrons and one has eight. What are they?", "Different isotopes of the same element", "They have the same proton number and different neutron numbers.", "Atoms of different elements", "Ions with different charges")),
      {...teach("Put it together",
        "To decide what a particle is, count the protons first: they give the element. Then compare electrons with protons for the charge, and neutrons for the isotope.",
        q("A magnesium atom starts with 12 protons, 12 neutrons and 12 electrons. It loses two electrons. Which result describes the new particle?", "A magnesium ion with charge +2", "Its 12 protons identify magnesium. +12 and −10 give charge +2.", ["A magnesium ion with charge −2", "Losing two negative electrons leaves two more positive charges than negative charges."], ["A different isotope of magnesium", "Isotopes differ in neutron number. Here only electron number changes."])),
        worked: {title: "Read the particle counts", lines: [
          "All sodium nuclei contain 11 protons. Changing protons would change the element.",
          "Sodium nuclei with 12 or 13 neutrons are different isotopes of sodium.",
          "The sodium ion has 10 electrons: +11 from the protons and −10 from the electrons gives a total of +1."], visual: () => year9Visual("atomic-number")},
        reference: readings("Three sodium examples", ["Example", "Protons", "Neutrons", "Electrons"], ["Atom", "11", "12", "11"], ["Ion", "11", "12", "10"], ["Isotope", "11", "13", "11"])}
    ]),

  "periodic-table": lesson("C1", "Groups in the periodic table",
    "Why do lithium and sodium react in similar ways?",
    "Find the marked electron in each outer shell. Compare the last number in each arrangement.",
    "Elements in the same group often react in similar ways because they have the same number of electrons in their outer shell.",
    ["Outer electrons of some Group 1 metals", ["Element", "Electrons in shells", "Outer-shell electrons"], [
      ["Lithium", "2, 1", "1"], ["Sodium", "2, 8, 1", "1"], ["Potassium", "2, 8, 8, 1", "1"]]],
    [
      {...teach("Outer electrons decide the group",
        "The electrons in an atom are arranged in shells. The last number in an electron arrangement is the number of electrons in the outer shell. Elements in the same group have **the same number of electrons in their outer shell**.",
        q("What do lithium and sodium have in common in the model?", "One outer-shell electron", "Their other shells differ. Both end with one electron in the outer shell.", "The same total number of electrons", "The same number of shells")),
        after: periodicTableFigure},
      teach("Reading an electron arrangement",
        "Read an arrangement from the inner shell outwards. In 2, 8, 8, 1 the last number is 1, so the atom has one outer-shell electron and is in Group 1.",
        q("An atom has the arrangement 2, 8, 8, 1. Which group is it likely to belong to?", "Group 1", "It has one outer-shell electron.", "Group 8", "A group decided by its total number of electrons")),
      teach("Why a group reacts in similar ways",
        "The outer-shell electrons are the ones involved in chemical reactions. Elements with the same number of outer-shell electrons therefore react in similar ways.",
        q("Two atoms have arrangements 2, 7 and 2, 8, 7. Why might their reactions be similar?", "Both have seven electrons in the outer shell.", "Their outer-shell electrons can be involved in the same kinds of reaction.", "Both have the same total number of electrons.", "Both have the same number of shells.")),
      {...teach("Put it together",
        "To predict whether two elements react similarly, compare the last number in each electron arrangement. The same last number means the same number of outer-shell electrons.",
        q("An unfamiliar metal has the electron arrangement 2, 8, 18, 8, 1. Which of these elements is most likely to react similarly?", "Potassium (2, 8, 8, 1)", "Both have one outer-shell electron. Their inner shells can differ.", ["Magnesium (2, 8, 2)", "Magnesium ends in 2 and the unfamiliar metal ends in 1."], ["Chlorine (2, 8, 7)", "Chlorine has seven outer-shell electrons, whereas the unfamiliar metal has one."])),
        worked: {title: "Read from the inner shell outwards", lines: [
          "Lithium is 2, 1. The last number tells us there is one electron in the outer shell.",
          "Sodium (2, 8, 1) and potassium (2, 8, 8, 1) also end in 1. That shared outer arrangement helps explain their similar reactions."], visual: groupOneExamples}}
    ]),

  "energy-stores": lesson("P1", "Energy stores and transfers",
    "A dropped ball stops on the ground. Where has its energy gone?",
    "Follow the energy before, during, and after the fall.",
    "Energy is conserved. It is transferred between stores and can spread to the surroundings, where less of it remains useful.",
    ["A ball is dropped and comes to rest", ["Moment", "Store or transfer to look for"], [
      ["Before release", "Gravitational potential store of the ball and Earth"],
      ["During the fall", "Energy is transferred into the kinetic store"],
      ["During and after impact", "Energy is transferred to thermal stores. Some is transferred by sound."]]],
    [
      teach("Stores during the fall", "Energy is stored in different ways. A raised ball has energy in a gravitational potential store. As it falls and speeds up, energy is transferred to its kinetic store.", q("Which store gains energy while the ball speeds up?", "Kinetic store", "A moving object has energy in its kinetic store.", "Chemical store", "Gravitational potential store")),
      teach("Energy after the impact", "When the ball stops, its kinetic store is empty, but the energy has not gone. It is transferred to the thermal stores of the ball and the surface, and some spreads out as sound.", guided("The final speed is zero. Look for transfers made during the impact.",
        q("Why can surfaces warm up when the ball stops?", "Energy has been transferred to thermal stores.", "A decrease in kinetic energy can be accounted for by transfers elsewhere.", "The ball creates extra energy on contact.", "Stopping destroys its energy."))),
      teach("Braking", "Brakes use friction to slow a bicycle. Friction transfers energy from the cyclist’s kinetic store to thermal stores in the brakes and the surroundings. The photo below shows this in a racing car.", q("A cyclist brakes until the bicycle stops. What happens to much of the energy from the kinetic store?", "It is transferred to thermal stores and spreads to the surroundings.", "Braking transfers energy as the bicycle slows. The brakes can warm up.", "It vanishes when the speed reaches zero.", "It is transferred to the brakes’ gravitational potential store.")),
      teach("Put it together", "**Energy is conserved**, but each transfer spreads some of it to the thermal stores of the surroundings, where less of it is useful. To explain a loss, name the stores the energy moved to.",
        q("Why does a bouncing ball reach a lower height each time?", "Some energy spreads to the surroundings at each bounce.", "Less energy returns to the ball’s kinetic and gravitational potential stores after each impact.", "Some energy is used up and lost at each bounce.", "Its weight falls after each bounce."))
    ]),

  "energy-transfer": lesson("P1", "Power and energy",
    "Can a more powerful device use less energy overall?",
    "Compare the height of one block, then reveal the total energy each device transfers.",
    "Power is energy transferred per second. Efficiency is the fraction of the input transferred usefully.",
    ["Compare two devices", ["Device", "Power", "Time", "Total transfer"], [
      ["A", "100 W", "2 s", "200 J"], ["B", "50 W", "10 s", "500 J"]]],
    [
      {...teach("Power",
        "Power is **the rate at which energy is transferred**. It is measured in watts. One watt is one joule transferred each second. The photo shows a meter that measures the power of an appliance.",
        q("Which device transfers energy faster?", "A, because its power is higher.", "Watts show joules transferred each second.", "B, because it runs for longer.", "They transfer energy at the same rate.")),
        after: () => year9Visual("energy-transfer")},
      teach("Total energy transferred",
        "The total energy transferred depends on the power and on how long the device runs. Energy transferred in joules equals power in watts multiplied by time in seconds.",
        q("Why does B transfer more energy overall?", "It runs for longer, enough to make up for its lower power.", "B transfers 50 J each second for 10 s, which gives 500 J. A transfers 100 J each second for 2 s, which gives 200 J.", "Its power is higher.", "It wastes less energy.")),
      teach("Efficiency",
        "Efficiency compares the useful energy transferred with the total energy supplied: efficiency = ⟦useful energy transferred by the device|total energy supplied to the device⟧. Multiply by 100 to give a percentage.",
        q("A device receives 200 J and transfers 70 J usefully. What is its efficiency?", "35%, because ⟦70|200⟧ = 0.35", "Efficiency = ⟦useful output|total input⟧ = ⟦70|200⟧ = 0.35.", "70%, because 70 J is useful.", "65%, because that is the fraction wasted.")),
      {...teach("Put it together",
        "To compare devices, work out the total energy from power × time. To compare how well they use that energy, calculate the efficiency from the useful output and the total input.",
        q("One lamp transfers 24 J of useful light from 60 J supplied. What fraction of its input was useful?", "0.4, or 40%", "Divide the useful 24 J by the total 60 J.", "0.6, or 60%", "2.5, or 250%")),
        worked: {title: "Calculate efficiency", lines: [
          "Efficiency = ⟦useful output|total input⟧. Use the same unit for both.",
          "A lamp transfers 30 J by useful light from 120 J supplied. Efficiency = ⟦useful output|total input⟧ = ⟦30|120⟧ = 0.25.",
          "0.25 is the decimal efficiency. Multiply by 100 to write it as 25%."], visual: efficiencyExample}}
    ]),

  "gas-exchange": lesson("B2", "Gas exchange",
    "Why does a lung have millions of tiny air sacs?",
    "Trace oxygen across the air-sac wall and through the bloodstream.",
    "Millions of tiny air sacs give the lungs a large surface area for diffusion. Gas exchange is faster over a short distance and when differences in concentration are maintained.",
    ["Follow oxygen from air to a muscle", ["Where", "What happens"], [
      ["Air sac in a lung", "Oxygen concentration is higher in the air than in nearby arriving blood"],
      ["Air-sac and capillary walls", "Oxygen diffuses across the thin barrier"],
      ["Bloodstream", "Blood carries oxygen via the heart to muscle capillaries"],
      ["Muscle capillaries", "Oxygen diffuses from blood into muscle cells"]]],
    [
      {...teach("What gas exchange is",
        "Gas exchange is the movement of oxygen into the blood and carbon dioxide out of it by diffusion across an exchange surface. In the lungs this happens in millions of tiny air sacs called alveoli. Each alveolus is surrounded by capillaries. The photo below shows real alveoli.",
        q("In the lungs, which way does oxygen diffuse across the wall of an alveolus?", "From the air in the alveolus into the blood", "The concentration of oxygen is higher in the alveolus than in the blood, so oxygen diffuses into the blood.", ["From the blood into the air in the alveolus", "Carbon dioxide moves in this direction. Oxygen moves into the blood."], ["It is pumped across by active transport", "Oxygen crosses by diffusion, which does not need energy from the cell."])),
        after: animationFigure("gas-exchange-alveolus")},
      {...teach("Why a large surface area helps",
        "A large surface area gives more places for gases to cross at the same time. Many small air spaces have a larger surface area than one large air space in the same space. The millions of alveoli give the lungs a very large surface area, so more oxygen can diffuse into the blood every second.",
        q("A lung has many tiny alveoli instead of one large air space of the same size. How does this affect gas exchange?", "There is more surface area for gases to cross at the same time.", "More alveoli give more boundary, so more oxygen can cross each second.", ["Each oxygen molecule has to travel through thicker walls.", "The number of alveoli changes the area. The walls can still be thin."], ["Diffusion no longer needs a concentration difference.", "Many alveoli change the area. Net diffusion still depends on a concentration difference."])),
        after: alveoliSurface},
      {...teach("Why thin walls help",
        "The walls of the alveoli and of the capillaries are very thin. This gives a short diffusion distance, so oxygen crosses into the blood faster. Look at what happens when the barrier is made thicker.",
        q("Why do thin walls help gas exchange?", "They make the diffusion distance short.", "Substances have less distance to travel.", "They turn oxygen into carbon dioxide.", "They stop all gases escaping.")),
        after: () => year9Visual("gas-exchange")},
      {...teach("Why blood flow and breathing help",
        "Diffusion is faster when there is **a bigger difference in concentration**. Breathing keeps the concentration of oxygen in the alveolus high. A good blood supply carries oxygen away, so the concentration in the blood stays lower.",
        q("Why does a good blood supply help gas exchange?", "It carries oxygen away, so a concentration difference is maintained.", "A steep concentration difference makes diffusion faster.", "It makes the walls of the alveoli thicker.", "It means oxygen no longer needs to diffuse.")),
        after: maintainedGradient},
      {...teach("Put it together",
        "To explain a change in gas exchange, name the feature that changed: surface area, thickness of the wall, or the concentration difference. Then say how that changes the distance or the number of places oxygen can cross.",
        q("An exchange surface is damaged and becomes thicker. With other conditions unchanged, what is likely to happen?", "Oxygen diffuses across it more slowly.", "A thicker barrier increases the diffusion distance.", "Oxygen diffuses faster because there is more wall.", "Oxygen can only move by active transport.")),
        worked: {title: "Explain why a thin wall helps", lines: [
          "Start with structure: the air-sac and capillary walls form a thin barrier.",
          "Link it to diffusion: oxygen travels a shorter distance into the blood.",
          "With the same surface area and concentration difference, oxygen enters the blood faster."], visual: () => year9Visual("gas-exchange")}}
    ]),

  enzymes: lesson("B2", "Enzymes and temperature",
    "How does temperature affect enzyme activity?",
    "Compare the active site before and after a high temperature.",
    "An enzyme is a biological catalyst. Increasing the temperature gives enzyme and substrate particles more kinetic energy, so there are more successful collisions. At a temperature above the optimum the active site can change shape, so fewer substrates bind and the reaction slows.",
    ["A model of enzyme action", ["State", "Active site", "Result"], [
      ["At a suitable temperature", "Shape is complementary to the substrate", "Substrates can bind and react"],
      ["After denaturation by high heat", "Shape has changed", "Fewer substrates can bind"]]],
    [
      {...teach("What an enzyme is",
        "Enzymes are proteins that act as biological catalysts. A catalyst speeds up a reaction and is not used up. A protein is a long chain of amino acids folded into a particular three-dimensional shape, and that shape decides what the enzyme can do. The photo below shows a reaction that enzymes speed up.",
        q("What are enzymes made of?", "Protein", "An enzyme is a protein folded into a particular shape.", "Carbohydrate", "Fat"))},
      {...teach("How the lock and key model works",
        "Each enzyme has an active site with a particular shape. A substrate with a complementary shape fits into it, like a key in a lock, and they form an enzyme–substrate complex. The reaction happens while the substrate is bound. Then the products are released, and the enzyme is unchanged, ready to be used again.",
        q("In the lock and key model, which part of the enzyme does the substrate fit into?", "The active site", "The substrate fits where the shapes are complementary.", "Any part of the enzyme", "The outside of the enzyme")),
        after: figures(enzymeMechanism, lockAndKeyAnimation)},
      {...teach("Why each enzyme works on only one substrate",
        "The shape of an active site is **specific to one shape of substrate**. A substrate with a different shape is not complementary, so it cannot fit and the enzyme cannot catalyse that reaction. For example, amylase breaks down starch but it cannot break down protein.",
        q("Why can amylase not break down protein?", "The shape of protein molecules is not complementary to the active site of amylase.", "Only a substrate that fits the active site can bind to the enzyme.",
          ["Protein molecules are too warm to be broken down.", "Temperature is not the reason. The shape of the substrate decides whether it can bind."],
          ["The amylase has been used up on the starch.", "An enzyme is not used up. It can be used again."])),
        after: enzymeSpecific},
      teach("Why increasing the temperature speeds up the reaction",
        "As the temperature increases, enzyme and substrate particles gain kinetic energy and move faster. There are more frequent collisions, and more of them are successful. So the rate of reaction increases, as long as the temperature is below the optimum.",
        q("The temperature of an enzyme-controlled reaction is increased, but stays below the optimum. Why does the rate increase?", "There are more successful collisions between enzyme and substrate.",
          "The particles have more kinetic energy and collide more often. The active site is unchanged, so enzyme–substrate complexes still form.",
          ["The enzyme has already denatured and stopped working.", "Denaturation changes the active site and can reduce binding. Here the substrate still fits."],
          ["Warming gives each enzyme extra active sites.", "Increasing the temperature changes the number of successful collisions. It does not add active sites."])),
      {...teach("Why a high temperature stops the reaction",
        "A protein is held in its shape by bonds. Heating well above the optimum can disrupt interactions that hold the enzyme in shape. **The active site changes shape**, so fewer substrates bind successfully. This is denaturation. Cooling may not restore the original shape or activity. The enzyme has not been killed, because enzymes are not alive.",
        q("Why does the rate fall at a temperature above the optimum?", "The active site changes shape and the substrate no longer fits.", "This change is called denaturation.", "The enzyme is used up as it reacts with the substrate.", "The heat makes more substrate for the enzyme.")),
        after: enzymeHeated},
      {...q("A digestive enzyme is heated until denatured, then cooled. Why can it stay inactive?", "Cooling need not restore the original active-site shape.", "If the shape remains changed, the substrate may still be unable to bind.", "Enzymes are alive and cannot come back to life.", "Cooling always restores every enzyme."), frame: true},
      {...teach("Reading the graph",
        "The rate of reaction rises with temperature up to the optimum temperature, where it is highest. Above the optimum, the rate falls steeply as the enzyme is denatured. At low temperatures the rate is low, but the enzyme is not denatured.",
        q("At which temperature is the rate of reaction highest on this graph?", "40 °C", "The curve reaches its peak at 40 °C. This is the optimum temperature.",
          ["20 °C", "The rate is still rising at 20 °C. The peak is further right."],
          ["60 °C", "At 60 °C the rate has fallen to about zero because the enzyme is denatured."])),
        after: enzymeRateGraph},
      {...teach("Put it together",
        "Each enzyme also has an optimum pH. A pH far from the optimum changes the shape of the active site, as a high temperature does, and the enzyme is denatured. Use what you know about the active site to decide what has changed.",
        q("A change in pH alters an enzyme’s active site. What can happen to the reaction?", "It may slow because fewer substrates fit.", "The active-site shape affects whether the enzyme and substrate can bind.", "It must speed up because there is more enzyme.", "The substrate changes into an enzyme.")),
        worked: {title: "Separate collision effects from shape changes", lines: [
          "When cool, enzyme and substrate particles move more slowly and collide successfully less often.",
          "Increasing the temperature below the optimum gives more successful collisions while the same substrate still fits.",
          "A temperature above the optimum can denature the enzyme. The active site changes, so fewer enzyme–substrate complexes form."]}}
    ]),

  "ionic-conduction": lesson("C2", "Ionic compounds and conductivity",
    "What changes about a salt when it melts and starts to conduct electricity?",
    "In which state can ions move through the salt?",
    "An ionic compound contains oppositely charged ions. An electric current can flow when the ions are able to move and carry charge.",
    ["The same ionic compound in two states", ["State", "Ions", "Conduction"], [
      ["Solid", "Held in fixed positions in a lattice", "No mobile ions to carry the current"],
      ["Molten", "Free to move past one another", "Mobile ions can carry the current"]]],
    [
      {...teach("What an ionic compound is",
        "An ionic compound is made of positive and negative ions. In a solid, the ions are held in a regular arrangement called a giant ionic lattice. Strong electrostatic forces act between oppositely charged ions.",
        q("What particles make up sodium chloride?", "Positive and negative ions", "An ionic compound is made of oppositely charged ions.", "Uncharged molecules", "Only loose electrons")),
        after: () => year9Visual("ionic-conduction")},
      {...teach("Why a solid does not conduct",
        "An electric current is a flow of charge. In a solid ionic compound the ions are charged, but they are held in fixed positions and can only vibrate. They cannot move through the solid, so it does not conduct.",
        q("Why does solid sodium chloride not conduct electricity?", "Its ions are held in fixed positions.", "A flow of charge needs charged particles that are free to move.", "Its ions have no charge while solid.", "The solid contains no particles.")),
        after: animationFigure("ionic-solid")},
      {...teach("Why a molten salt conducts",
        "When an ionic compound melts, the lattice breaks down. The ions are free to move through the liquid. Positive ions move towards the negative electrode and negative ions move towards the positive electrode. **The moving ions carry the charge**, so the molten compound conducts.",
        q("Which particles carry charge in molten sodium chloride?", "Moving ions", "Both positive and negative ions can move through the liquid.", "Uncharged salt molecules", "Only loose protons")),
        after: animationFigure("ionic-molten")},
      {...teach("Why a solution conducts",
        "When an ionic compound dissolves in water, its ions separate and spread through the solution. These ions are free to move, so the solution conducts too.",
        q("Magnesium chloride dissolves in water. Why can its solution conduct?", "Its ions are free to move in the solution.", "Mobile positive and negative ions can carry charge.", "It becomes a metal.", "All the ions lose their charge.")),
        after: dissolvedIons},
      {...teach("Put it together",
        "To explain conduction, say whether the ions are free to move. Then link that to the flow of charge. An ionic compound **conducts when it is molten or dissolved, but not when it is solid**.",
        q("A molten ionic compound solidifies. What explains the fall in conductivity?", "Its ions are now held in position in the lattice.", "The charges are still present, but they can no longer move through the solid.", "The liquid ions turn into neutral atoms.", "The electrons in each ion are all lost.")),
        worked: {title: "Explain why a molten salt conducts but a solid does not", lines: [
          "In both states the compound contains positive and negative ions.",
          "In the solid, the ions are held in fixed positions in the lattice, so no charge can flow.",
          "In the liquid, the ions are free to move, so they carry charge and the compound conducts."], visual: () => year9Visual("ionic-conduction")}}
    ]),

  "molecular-melting": lesson("C2", "Melting molecular substances",
    "Do the atoms in each water molecule separate when ice melts?",
    "Separate bonds within a molecule from attractions between molecules.",
    "When a simple molecular substance melts, attractions between molecules are overcome. The covalent bonds within each molecule remain intact.",
    ["Two types of attraction in a molecular substance", ["Where", "What to track"], [
      ["Within a molecule", "Strong covalent bonds join its atoms"],
      ["Between neighbouring molecules", "Attractions hold neighbouring molecules near each other"],
      ["When it melts", "Molecules can move past one another. Their atoms stay bonded."]]],
    [
      {...teach("Two kinds of attraction",
        "A simple molecular substance is made of small molecules. Strong covalent bonds join the atoms within each molecule. Much weaker attractions act between neighbouring molecules. The model shows water as ice and as a liquid.",
        q("Where are the covalent bonds in this model?", "Between atoms within one molecule", "Covalent bonds join atoms. Weaker attractions act between separate molecules.", "Only between whole molecules", "Only at the outside edge of the solid")),
        after: () => year9Visual("molecular-melting")},
      {...teach("What happens when it melts",
        "When a simple molecular substance melts, the attractions between its molecules are partly overcome. The molecules can then move past one another. **The covalent bonds inside each molecule do not break**, so each molecule stays the same.",
        q("What happens to a water molecule when ice melts?", "It remains a water molecule.", "The attractions between molecules are partly overcome as they move past each other.", "It breaks into hydrogen and oxygen atoms.", "It becomes an ionic compound.")),
        after: animationFigure("ice-melting")},
      {...teach("Why the melting point is low",
        "Only the weak attractions between molecules need to be overcome, not the covalent bonds. This needs relatively little energy, so many simple molecular substances have low melting and boiling points. The photo below shows an example.",
        q("Why do many simple molecular substances melt at relatively low temperatures?", "Relatively little energy is needed to overcome attractions between their molecules.", "Melting leaves the strong covalent bonds within the molecules intact.", "All the covalent bonds in their molecules are weak.", "Their molecules contain no particles to hold together."))},
      {...teach("Put it together",
        "To explain melting or boiling a molecular substance, say which attractions are overcome and which bonds stay. The attractions between molecules are overcome. The covalent bonds within molecules stay intact.",
        q("A simple molecular substance boils. What stays intact during this change of state?", "The covalent bonds within its molecules", "Boiling separates molecules from one another.", "The fixed positions of the molecules", "All attractions between neighbouring molecules")),
        worked: {title: "Compare ice and liquid water", lines: [
          "In ice, the molecules sit in a regular pattern and every molecule is held by attractions to its neighbours.",
          "On melting, enough of those attractions are overcome for whole molecules to move past one another.",
          "The bonds inside each molecule stay intact, so each molecule is still H2O."], visual: () => year9Visual("molecular-melting")}}
    ])
};

// Enzymes is the sample for the sectioned lesson layout: six short sections,
// each with its picture, its few words and its own question.
year9.enzymes.streamlined = true;
year9.enzymes.sectioned = true;
year9.osmosis.streamlined = true;
year9.osmosis.sectioned = true;
year9["gas-exchange"].streamlined = true;
year9["gas-exchange"].sectioned = true;
year9["ionic-conduction"].streamlined = true;
year9["ionic-conduction"].sectioned = true;
year9["molecular-melting"].streamlined = true;
year9["molecular-melting"].sectioned = true;
for (const id of ["cell-structures", "energy-stores", "atomic-number", "periodic-table", "energy-transfer"]) { year9[id].streamlined = true; year9[id].sectioned = true; }
for (const id of ["active-transport", "mitosis"]) { year9[id].streamlined = true; year9[id].sectioned = true; }
// The worked example shows the whole temperature range again, beside its three lines.
year9.enzymes.steps[7].worked.visual = enzymeRateGraph;

applyYear9Scaffolds(year9);
year9["energy-stores"].steps[0].after = () => year9Visual("energy-stores");
{
  const first = year9["cell-structures"].steps[0];
  first.after = figures(() => year9Visual("cell-structures"), first.after);
}
{
  const first = year9["active-transport"].steps[0];
  first.after = figures(() => animationFigure("diffusion-solute")(), first.after);
}
// Photographs of the real thing, after any drawing in the same section. The section's text refers to each one.
const realPhoto = (...entry) => () => {
  const figure = photo(...entry);
  figure.classList.add("ks3-real-photo");
  return figure;
};
for (const [id, index, ...entry] of [
  ["enzymes", 0, "browned-avocado-slices", "Enzymes at work in an avocado", "Parts of these avocado slices have turned brown. When an avocado is cut, its enzymes speed up a reaction with oxygen from the air. The reaction makes brown substances."],
  ["active-transport", 1, "root-hairs-on-seedling", "Root hairs on a seedling", "The brown part is the seed, and a root is growing out of it. Each white thread is a root hair."],
  ["cell-structures", 1, "mitochondria-in-a-cell-tem", "Real mitochondria", "Part of a cell seen with an electron microscope. Each oval structure with folds inside is a mitochondrion."],
  ["osmosis", 4, "potato-cylinder-balance", "Finding the mass of a potato piece", "This balance reads 6.70 g. It measures to 0.01 g, so it can detect a very small change in mass."],
  ["energy-stores", 2, "racing-car-hot-brakes", "Brakes hot enough to glow", "The red glow is the brake disc inside the front wheel of a racing car. Friction has made it very hot."],
  ["gas-exchange", 0, "air-sacs-in-a-lung-sem", "Alveoli in a lung", "Lung tissue seen with a scanning electron microscope. Each hollow is an alveolus. The colour is added by computer."],
  ["atomic-number", 0, "sodium-pieces-on-glass", "Two pieces of sodium", "Sodium is a soft metal. The shiny side was freshly cut. Each piece is made of a huge number of sodium atoms."],
  ["energy-transfer", 0, "plug-in-power-meter", "Measuring the power of an appliance", "An appliance is plugged into this meter. The display reads 10 watts, so the appliance transfers 10 joules of energy each second."],
  ["molecular-melting", 2, "dry-ice-turning-to-gas", "Dry ice in water", "Dry ice is solid carbon dioxide, a simple molecular substance. It turns into a gas far below 0 °C. The white fog is water vapour from the air that has condensed in the cold."]
]) {
  const step = year9[id].steps[index], build = realPhoto(...entry);
  step.after = step.after ? figures(step.after, build) : build;
}
applyNotices(year9);
