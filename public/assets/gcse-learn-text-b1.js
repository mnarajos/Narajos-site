// Learn text for unfinished GCSE Biology lessons, B1 Cell biology. Text only: diagrams and questions are added later.
// Each lesson: idea (one sentence), parts ([heading, paragraph]), watch (a common error) and take (three take home messages).
export const gcseLearnTextB1 = {
 "b1-culture": {"idea":"The effect of an antiseptic or antibiotic can be measured by the area where bacteria do not grow.","parts":[["Setting up the plate","Sterilise the Petri dish and agar before use, so no unwanted microorganisms are on them. Pass the inoculating loop through a flame. Spread the bacteria over the agar. Place small paper discs soaked in different antiseptics or antibiotics on the surface, with one disc soaked in sterile water as a control. Tape the lid on, but not all the way round, and incubate the dish upside down at 25 °C. The photo below shows a ring of antibiotic discs."],["The zone of inhibition","After incubation, a clear area around a disc shows where bacteria have been killed or have not grown. This is the zone of inhibition. Measure its diameter with a ruler, in two directions, and calculate a mean. A larger zone means the substance is more effective."],["Calculating the area","The area of a circle is πr², where π is about 3.14 and r is the radius. The radius is half the diameter. For a zone with a diameter of 20 mm, the radius is 10 mm, so the area is 3.14 × 10² = 314 mm². The same method gives the area of a bacterial colony."]],"watch":"The bacteria are on the agar, not on the disc. Say the zone is where bacteria did not grow.","take":["Use aseptic technique and incubate at 25 °C in school.","A bigger zone of inhibition means a more effective substance.","Area = πr², using the radius."]},
 "b1-pro": {
  idea: "Eukaryotic cells have their genetic material inside a nucleus. Prokaryotic cells do not, and they are much smaller.",
  parts: [
   ["Eukaryotic cells", "Animal and plant cells are eukaryotic cells. Each has a nucleus that contains the genetic material. Each also has cytoplasm, a cell membrane and mitochondria. Plant cells also have a cell wall, a permanent vacuole and chloroplasts."],
   ["Prokaryotic cells", "Bacteria are prokaryotic cells. Their genetic material is one loop of DNA that lies free in the cytoplasm, because there is no nucleus. They may also have small rings of DNA called plasmids. They have a cell wall and a cell membrane, as the diagram below shows. The photo below shows E. coli, a bacterium, as tiny rods."],
   ["Comparing size", "Prokaryotic cells are much smaller than eukaryotic cells. A bacterium is about 1 micrometre (µm) long. A micrometre is one millionth of a metre, which is 1 × 10⁻⁶ m. Most eukaryotic cells are between 10 and 100 µm across."],
   ["Units you need", "Milli means one thousandth. Micro means one millionth. Nano means one thousand millionth. Standard form, such as 1 × 10⁻⁶ m, keeps very small numbers short and easy to compare."]
  ],
  watch: "A bacterial cell does contain DNA. It is not inside a nucleus. Write that the DNA is free in the cytoplasm.",
  take: [
   "Eukaryotic cells (animal and plant) have a nucleus. Prokaryotic cells (bacteria) have no nucleus, and their DNA is a single loop in the cytoplasm.",
   "Prokaryotic cells are much smaller than eukaryotic cells: about 1 µm compared with about 10 to 100 µm.",
   "1 µm = 1 × 10⁻⁶ m, and 1 nm = 1 × 10⁻⁹ m, so one micrometre is one thousand nanometres."
  ]
 },
 "b1-micro": {
  idea: "A microscope makes a small object look bigger, so you can see structures that your eyes cannot see alone.",
  parts: [
   ["Two kinds of microscope", "A light microscope uses light and lenses. It shows cells and large structures such as the nucleus. An electron microscope uses a beam of electrons. It has a higher magnification and a higher resolving power, so it shows small structures such as mitochondria and ribosomes in detail. The photo below was taken through a light microscope. It shows stained cells, and a round, darker nucleus can be seen in each one."],
   ["Magnification and resolution", "Magnification is how many times bigger the image is than the real object. Resolution (resolving power) is the smallest distance between two points that you can still see as two separate points. A higher resolution gives a sharper, more detailed image. The photo below shows the objective lenses of a light microscope."],
   ["Why electron microscopes matter", "Electron microscopes let scientists see the internal structure of cells, such as the parts of a mitochondrion. This helped scientists understand how organelles work, which light microscopes could not show."],
   ["Required practical: preparing a slide", "To look at cells under a light microscope, put a thin piece of tissue on a clean slide. Add a drop of stain, such as the blue stain in the photo below, so that the parts of the cells are easier to see. Lower a cover slip on to the tissue at an angle, using a mounted needle, so that air bubbles are not trapped under it. Stains can be harmful, so wear eye protection and follow the safety instructions."],
   ["Required practical: viewing the slide and drawing", "Place the slide on the stage. Select the lowest-power objective lens. Look from the side as you lower the lens towards the slide, then look through the eyepiece and use the coarse focus knob to bring the cells into view. Sharpen the image with the fine focus knob. To see more detail, switch to a higher-power objective lens and focus again with the fine focus knob. Make a clear, labelled drawing in pencil, and write the magnification beneath it. The total magnification is the objective lens magnification multiplied by the eyepiece magnification."]
  ],
  watch: "Magnification and resolution are different. An image can be made bigger without showing more detail.",
  take: [
   "A light microscope shows cells and larger structures. An electron microscope has a higher magnification and a higher resolving power, so it shows smaller structures such as ribosomes and the inside of mitochondria.",
   "Magnification is how many times larger the image is than the object. Resolution is how well two close points can be told apart. Electron microscopes helped scientists to see cell structures in much more detail.",
   "When using a light microscope, start with the lowest-power objective lens. Total magnification uses both lenses.\ntotal magnification = objective lens magnification × eyepiece magnification"
  ]
 },
 "b1-micro2": {
  idea: "You can work out the real size of a cell from its image by using the magnification equation.",
  parts: [
   ["The equation", "Magnification compares image size with real size.\n[[equation:magnification]]"],
   ["Make the units match", "Measure the image with a ruler, usually in millimetres. Convert the image size to micrometres by multiplying by 1000. Then both sizes are in the same unit, and you can divide."],
   ["Worked example", "An image of a cell is 30 mm long. The magnification is × 600. What is the real length of the cell?\n[[recall:magnification]]\nRearrange: size of real object = ⟦size of image|magnification⟧\nsize of image = 30 × 1000 = 30 000 µm\nsize of real object = ⟦30 000|600⟧\nsize of real object = 50 µm\nThe diagram below shows the measurement. The photo below shows why you need to know the magnification."],
   ["Order of magnitude", "To compare sizes, find how many times larger one is than the other. Writing each size in standard form shows the difference in powers of ten. So you can say that one is about ten, one hundred or one thousand times bigger."]
  ],
  watch: "Do not divide until both lengths are in the same unit. Millimetres and micrometres are the most common mix-up.",
  take: [
   "Rearrange the magnification equation to find either length.\nmagnification = ⟦size of image|size of real object⟧",
   "Convert the units first: 1 mm = 1000 µm.",
   "Use standard form to compare very small sizes by their powers of ten."
  ]
 },
 "b1-spec": {
  idea: "Specialised cells have a structure that suits their job, so each type of cell does its job well.",
  parts: [
   ["Structure matches function", "In a multicellular organism, cells have different jobs. The structure of each type of cell is adapted to its function. Cell differentiation makes this possible, because a cell develops the structures that its job needs."],
   ["Three animal examples", "A sperm cell has a tail to swim, many mitochondria to release energy for swimming, and an acrosome with enzymes that digest proteins around the egg cell. A nerve cell is long, with branched endings, so it carries electrical impulses over a distance and connects with other nerve cells. A muscle cell contains protein filaments that slide past one another, allowing the cell to shorten, and many mitochondria to release the energy for contraction. The diagram shows the parts of a muscle cell, and the photo shows a nerve cell."],
   ["Three plant examples", "A root hair cell has a long extension that gives a large surface area for taking in water and mineral ions. A cell in a xylem tube is hollow when mature and is strengthened with lignin, so it carries water and mineral ions up the plant and gives support. A cell in a phloem tube has end walls with pores, so dissolved sugars can pass between the cells. The photo below shows root hairs on a young plant."]
  ],
  watch: "Name the feature and say how it helps. For example, write 'many mitochondria release energy for swimming', not just 'it has mitochondria'.",
  take: [
   "A specialised cell has a structure that suits its function, so it does its job well.",
   "Sperm cells have a tail, many mitochondria and an acrosome. Nerve cells are long and branched. Muscle cells contain protein filaments that slide past one another.",
   "Root hair cells have a large surface area for absorption. The cells in xylem tubes are hollow and strengthened with lignin. The cells in phloem tubes have pores in their end walls."
  ]
 },
 "b1-diff": {
  idea: "Differentiation is the process by which a cell changes to become specialised for its job.",
  parts: [
   ["What happens", "As an organism develops, cells differentiate. The cell gains the sub-cellular structures it needs for its job, such as the contractile fibres in a muscle cell. This changes the cell so that it is adapted to its function."],
   ["Animals and plants differ", "Most types of animal cell differentiate early in life. Many of them then lose the ability to change. In mature animals, cell division is mainly to repair and to replace cells. In plants, many types of cell can differentiate throughout life, because some plant cells can develop into any type of plant cell. The photo below shows plant tissue: the large cells with thick, red-stained walls are xylem cells, which are specialised to carry water."],
   ["Why it matters", "Differentiation makes tissues and organs possible. Cells of the same type group together as a tissue, and tissues work together as an organ."]
  ],
  watch: "Specialised cells in most animals usually cannot change into another type. Plant cells can keep differentiating through life.",
  take: [
   "Differentiation is the process by which a cell becomes specialised for a particular job.",
   "Most animal cells differentiate early in life. Many plant cells can differentiate throughout life.",
   "In mature animals, cell division is mainly for repair and replacement."
  ]
 },
 "b1-chrom": {
  idea: "Chromosomes carry genes in the nucleus, and a body cell divides by mitosis to make two identical cells.",
  parts: [
   ["Chromosomes", "The nucleus of a human body cell contains 23 pairs of chromosomes, which is 46 in total. A chromosome is a long molecule of DNA that carries many genes. A gene is a section of DNA that codes for a particular protein."],
   ["The cell cycle", "Cells divide in a series of stages called the cell cycle. First, the cell grows and increases the number of sub-cellular structures such as ribosomes and mitochondria. The DNA replicates to form two copies of each chromosome. In mitosis, one set of chromosomes is pulled to each end of the cell, and the nucleus divides. Last, the cytoplasm and cell membranes divide to form two identical daughter cells. The photo below shows human cells at three stages of mitosis, with the chromosomes in blue."],
   ["Why mitosis is needed", "Mitosis makes new cells for growth and development. It also repairs damaged tissue. Because the daughter cells have identical sets of chromosomes, they are genetically identical to the parent cell. The photo below shows cells in a growing root tip."]
  ],
  watch: "Mitosis gives two identical cells, each with the same number of chromosomes as the parent cell. Do not say that it halves the number.",
  take: [
   "A human body cell has 23 pairs of chromosomes. Each chromosome is a long DNA molecule that carries many genes.",
   "In the cell cycle, the cell grows, the DNA replicates, then mitosis divides the nucleus and the cytoplasm divides to make two identical cells.",
   "Mitosis is needed for growth, development and repair."
  ]
 },
 "b1-stem": {
  idea: "Stem cells are undifferentiated cells that can divide and then differentiate into specialised cells.",
  parts: [
   ["What a stem cell is", "A stem cell is an undifferentiated cell. It can divide to make more cells of the same kind. It can also differentiate to form different types of cell, depending on the instructions that it receives."],
   ["Where they come from", "Embryonic stem cells come from human embryos at an early stage of development. They can differentiate into most types of human cell. Adult stem cells are found in tissues such as bone marrow, and they can form only some types of cell, such as blood cells. The photo below shows nerve cells grown from embryonic stem cells. In plants, meristem tissue in the shoot and root tips makes stem cells. These can differentiate into any type of plant cell throughout the life of the plant. The photo below shows new growth on a cut tree."],
   ["Uses", "Stem cells from a person's bone marrow can be transplanted to replace faulty blood cells. Embryonic stem cells may be used to grow replacement tissue for diseases such as diabetes and paralysis. Therapeutic cloning makes an embryo with the same genes as the patient, so the stem cells would not be rejected by the patient's body. Plant stem cells are used to make clones of rare plants, and of crop plants with desired features such as disease resistance."],
   ["Risks and ethical issues", "There are practical risks, such as passing on a virus when the cells are put into the patient. There is also an ethical issue, which is a question about what is right or wrong. Collecting embryonic stem cells destroys the embryo, and some people believe that an embryo is a potential life. Other people say that the cells could treat many patients. To write about an ethical issue, say what some people object to, give the reason, then give the other view."]
  ],
  watch: "An ethical point needs its reason. “It is unethical” on its own gains no mark.",
  take: [
   "Stem cells are undifferentiated cells that can divide and then differentiate into specialised cells.",
   "Embryonic stem cells can become most types of cell. Adult stem cells, such as those in bone marrow, can become only some types. Meristem cells can become any plant cell.",
   "Stem cells could replace damaged tissue. One risk is passing on a virus. Some people object to using embryonic stem cells because the embryo is destroyed."
  ]
 },
 "b1-diffusion": {
  idea: "Diffusion is the spreading out of particles from a region of higher concentration to a region of lower concentration.",
  parts: [
   ["What diffusion is", "Particles in a gas or in a solution move randomly. They spread out until they are evenly mixed. The net movement is from where there are more particles to where there are fewer, which is down the concentration gradient. The diagram below shows this. Diffusion needs no energy from the cell."],
   ["Diffusion in living things", "Dissolved substances such as oxygen and carbon dioxide move into and out of cells by diffusion. Urea, a waste substance, diffuses from cells into the blood plasma, and the kidneys remove it from the blood in urine. Size matters too. Partially permeable tubing has very small holes. Small molecules such as glucose can diffuse through it, but large molecules such as starch cannot."],
   ["What changes the rate", "The rate of diffusion is faster when the concentration gradient is steeper. It is faster when the temperature is higher, because the particles have more kinetic energy. It is faster when the surface area of the membrane is larger."]
  ],
  watch: "Particles move in both directions. Diffusion is the net movement from high to low concentration.",
  take: [
   "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.",
   "Oxygen, carbon dioxide and urea move across cell membranes by diffusion.",
   "The rate of diffusion increases with a steeper concentration gradient, a higher temperature and a larger surface area."
  ]
 },
 "b1-sav": {
  idea: "Larger organisms need exchange surfaces and transport systems, because their surface area to volume ratio is small.",
  parts: [
   ["Calculating the ratio", "[[equation:sav]]\nA cube with sides of 1 cm has a surface area of 6 cm² and a volume of 1 cm³, so the ratio is 6 : 1. A cube with sides of 2 cm has a surface area of 24 cm² and a volume of 8 cm³, so the ratio is 3 : 1. As an object gets larger, the ratio gets smaller. The diagram below uses cubes of agar jelly to show why this matters."],
   ["Why it matters", "A single-celled organism, such as the amoeba in the photo below, has a large surface area compared with its volume. Enough oxygen and nutrients can diffuse in across its surface to reach the whole cell. A multicellular organism has a smaller ratio, so diffusion across the outside surface alone is too slow to supply every cell."],
   ["The solution", "Multicellular organisms have special exchange surfaces. A good exchange surface has a large surface area, a thin membrane, an efficient blood supply and, for gas exchange, ventilation. Examples are the villi in the small intestine, the alveoli in the lungs, the gills of fish, and the roots and leaves of plants. The photo below shows villi, which give the small intestine a large surface area. Multicellular organisms also have transport systems, such as the blood circulation, to move substances around the body."]
  ],
  watch: "A bigger object has a bigger surface area, but its volume grows faster, so the ratio falls.",
  take: [
   "Surface area to volume ratio = ⟦surface area|volume⟧, and the ratio gets smaller as an organism gets larger.",
   "A small organism can exchange substances across its surface. A large organism cannot, so it needs exchange surfaces and a transport system.",
   "A larger exchange surface area makes diffusion faster."
  ]
 },
 "b1-osmosis2": {
  idea: "You can find the concentration inside plant tissue by measuring the percentage change in mass in solutions of different concentrations.",
  parts: [
   ["The method", "Cut equal-sized pieces of potato and measure the mass of each piece. Put each piece in a different concentration of sugar solution, with one in pure water. Leave them for the same time at the same temperature. Blot each piece dry and measure its mass again. The photo below shows a piece of potato being weighed."],
   ["The calculation", "[[equation:masschange]]\nFor example, a piece starts at 5.0 g and ends at 5.5 g.\nchange in mass = final mass − starting mass\nchange in mass = 5.5 − 5.0 = 0.5 g\npercentage change = ⟦0.5|5.0⟧ × 100%\npercentage change = 10%\nA piece that gains mass has a positive change, because water moved into it by osmosis. A piece that loses mass has a negative change, because water moved out."],
   ["Reading the graph", "Plot the percentage change against the concentration of the solution. The line crosses zero where there is no change in mass. At that concentration, the solution has the same concentration as the inside of the potato cells, so there is no net movement of water. The graph below shows an example."],
   ["Variables", "The independent variable is the concentration of the solution. The dependent variable is the percentage change in mass. Control the size and shape of the pieces, the volume of solution, the time and the temperature."]
  ],
  watch: "Use the percentage change, not the plain change in mass, because the pieces may not start with exactly the same mass.",
  take: [
   "Percentage change in mass = ⟦final mass − starting mass|starting mass⟧ × 100.",
   "Where the graph crosses zero, the solution and the plant cells have the same concentration, so there is no net movement of water.",
   "Keep the size of the pieces, the volume of solution, the time and the temperature the same."
  ]
 },
 "b1-mitosis": {
  idea: "The cell cycle is a series of stages. It makes two genetically identical cells from one cell.",
  parts: [
   ["Three stages", "A cell divides in a series of stages called the cell cycle. First, the cell grows and copies its DNA. Next is mitosis, when the nucleus divides. Last, the cytoplasm and the cell membrane divide. The diagram below shows the three stages."],
   ["Getting ready to divide", "Before a cell can divide, it needs to grow. It makes more sub-cellular structures, such as ribosomes and mitochondria, so that each new cell has enough of them. The DNA replicates. This makes two copies of each chromosome."],
   ["Mitosis", "In mitosis, one set of chromosomes is pulled to each end of the cell. Then the nucleus divides. The photo below shows three human cells during mitosis and the start of the next stage. The chromosomes are blue."],
   ["Two identical cells", "In the last stage, the cytoplasm and the cell membrane divide. This makes two cells. Each cell has a full set of chromosomes, with the same genes as the original cell. So the two cells are genetically identical."],
   ["Why mitosis is important", "Mitosis makes new cells, so multicellular organisms can grow and develop. It also replaces cells that are damaged or worn out, so tissues are repaired. Some organisms use mitosis for asexual reproduction. The photo below shows garlic cloves set up to grow roots."]
  ],
  watch: "The DNA is copied before mitosis starts, not during mitosis. When you describe the new cells, write that they are ‘genetically identical’.",
  take: [
   "The cell cycle has three stages: growth and DNA replication, mitosis, then division of the cytoplasm and cell membrane.",
   "In mitosis, one set of chromosomes is pulled to each end of the cell and the nucleus divides.",
   "Mitosis makes genetically identical cells for growth, development and repair."
  ]
 },
 "b1-cells": {
  idea: "Animal cells and plant cells have five structures in common. Plant cells often have three more.",
  parts: [
   ["Nucleus, cytoplasm and cell membrane", "Most animal and plant cells have these three structures. The nucleus contains the genetic material, which controls the activities of the cell. The cytoplasm is where most of the chemical reactions take place. The cell membrane controls what enters and leaves the cell."],
   ["Mitochondria and ribosomes", "Both types of cell also have these two structures. Mitochondria are where aerobic respiration takes place, which releases energy for the cell. Ribosomes are where proteins are made. Both are too small to see clearly with a school microscope. The diagram below shows all five structures in an animal cell."],
   ["Extra structures in plant cells", "A plant cell also has a cell wall. It is made of cellulose and it strengthens the cell. Many plant cells have chloroplasts, which absorb light for photosynthesis. Many also have a permanent vacuole, which is filled with cell sap. The diagram below shows a plant cell. The photo below shows real plant cells."],
   ["Not every plant cell is green", "Chloroplasts are useful only where there is light. Root hair cells are underground, so they have no chloroplasts. They still have a cell wall and a permanent vacuole. So a plant cell without chloroplasts is still a plant cell."],
   ["Is it an animal cell or a plant cell?", "Animal and plant cells are eukaryotic cells, because their genetic material is inside a nucleus. To tell them apart, look for a cell wall, a permanent vacuole or chloroplasts. Mitochondria and ribosomes do not help you to decide, because both types of cell have them."]
  ],
  watch: "Do not mix up the cell membrane and the cell wall. All cells have a cell membrane, which controls what enters and leaves. Only the cell wall strengthens the cell, and animal cells do not have one.",
  take: [
   "Animal and plant cells have a nucleus, cytoplasm, a cell membrane, mitochondria and ribosomes.",
   "Plant cells also have a cell wall made of cellulose. They often have chloroplasts and a permanent vacuole.",
   "Link each structure to its job. For example, mitochondria are where aerobic respiration takes place."
  ]
 },
 "b1-osmosis": {
  idea: "Osmosis is the movement of water from a higher water concentration to a lower water concentration, through a partially permeable membrane.",
  parts: [
   ["What osmosis is", "Water can move into or out of a cell by osmosis. Water moves from a higher water concentration (a dilute solution) to a lower water concentration (a concentrated solution), through a partially permeable membrane. A partially permeable membrane lets water molecules through, but not larger molecules such as sugar."],
   ["Dilute and concentrated", "A dilute solution has a lot of water and only a little solute. So it has a high concentration of water. A concentrated solution has less water. Water moves from where its concentration is higher to where it is lower. The diagram below shows this."],
   ["Plant tissue in solutions", "Put a piece of potato into a concentrated sugar solution. Water moves out of the potato cells by osmosis, so the mass of the potato decreases. In water or a very dilute solution, water moves into the cells, so the mass increases."],
   ["The practical", "Cut potato cylinders to the same size. Blot each one dry and measure its mass. Put each cylinder into a different concentration of sugar solution. After a fixed time, take the cylinders out. Blot them dry again and measure the mass again. The photo below shows a piece of potato on a balance."],
   ["Percentage change in mass", "The cylinders do not all start with the same mass. So calculate the percentage change in mass for each one.\n[[equation:masschange]]\nFor example, a cylinder starts at 2.50 g and ends at 2.30 g.\nchange in mass = 2.30 − 2.50 = −0.20 g\npercentage change = ⟦−0.20|2.50⟧ × 100%\npercentage change = −8%"]
  ],
  watch: "Write that water moves by osmosis. Do not write that sugar or salt moves. And divide by the mass at the start, not the mass at the end.",
  take: [
   "Osmosis is the movement of water from a higher water concentration to a lower water concentration, through a partially permeable membrane.",
   "Plant tissue loses mass in a concentrated solution and gains mass in a dilute solution.",
   "percentage change in mass = change in mass ÷ initial mass × 100%"
  ]
 },
 "b1-active": {
  idea: "Active transport moves substances against a concentration gradient, using energy from respiration.",
  parts: [
   ["Against the gradient", "Diffusion moves particles from a higher concentration to a lower concentration. Active transport is the opposite. It moves substances from a more dilute solution to a more concentrated solution. This is against the concentration gradient."],
   ["It needs energy", "Active transport needs energy. The energy comes from respiration. Cells that carry out a lot of active transport have many mitochondria, because mitochondria are where aerobic respiration takes place."],
   ["Root hair cells", "The soil contains mineral ions in a very dilute solution. The concentration of the ions is higher inside a root hair cell. So the cell absorbs the ions by active transport. Plants need mineral ions for healthy growth. The diagram below shows this. The photo shows the roots of a plant that was grown without soil."],
   ["In the small intestine", "Sometimes the concentration of sugar in the gut is lower than the concentration in the blood. Active transport lets the sugar be absorbed into the blood against the gradient. The cells use the sugar for respiration."],
   ["Three ways to cross a membrane", "Diffusion and osmosis need no energy from the cell. Both go down a concentration gradient. Osmosis is for water only. Active transport goes against the gradient, and it needs energy from respiration."]
  ],
  watch: "Write that energy is released by respiration. Do not write that energy is made or produced. And say which way the substance moves: from a lower concentration to a higher concentration.",
  take: [
   "Active transport moves substances from a more dilute solution to a more concentrated solution.",
   "It needs energy from respiration.",
   "Root hair cells absorb mineral ions by active transport. The gut absorbs sugar in the same way."
  ]
 }
};
